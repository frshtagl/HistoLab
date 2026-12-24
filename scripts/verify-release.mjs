// Run from a freshly extracted release root before creating dist or .git.
import {readFile,readdir,lstat,realpath} from 'node:fs/promises';
import {resolve,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {runtimeAssets} from './runtime-assets.mjs';
import {privateFigures} from '../private-figures.js';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const manifest=JSON.parse(await readFile(resolve(root,'RELEASE-MANIFEST.json'),'utf8'));
const pkg=JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));
if(manifest.version!==pkg.version||!['public','private'].includes(manifest.edition))throw Error('Release edition/version mismatch');
if(manifest.privateFigureCount!==Object.keys(privateFigures).length||manifest.edition==='public'&&manifest.privateFigureCount!==0||manifest.edition==='private'&&manifest.privateFigureCount===0)throw Error('Private figure edition mismatch');
const seen=new Set();
for(const f of manifest.files){
 if(typeof f.path!=='string'||!f.path||f.path.startsWith('/')||f.path.split('/').some(p=>!p||p==='..'||p==='.')||seen.has(f.path))throw Error('Invalid or repeated manifest path');
 seen.add(f.path);const p=resolve(root,f.path),st=await lstat(p);if(!st.isFile()||st.isSymbolicLink()||await realpath(p)!==p)throw Error('Invalid source file type: '+f.path);
 const data=await readFile(p),hash=createHash('sha256').update(data).digest('hex');
 if(f.bytes!==data.length||f.sha256!==hash)throw Error('Checksum mismatch: '+f.path);
}
for(const f of await runtimeAssets(root,privateFigures))if(!seen.has(f))throw Error('Runtime asset missing from manifest: '+f);
if(manifest.edition==='private'&&seen.has('.nojekyll'))throw Error('Private edition has Pages marker');
if(manifest.edition==='public'&&!seen.has('.nojekyll'))throw Error('Public edition missing Pages marker');
const all=[];
async function walk(path){for(const f of await readdir(path,{withFileTypes:true})){const p=resolve(path,f.name);if(f.isDirectory())await walk(p);else if(f.isFile()&&!f.isSymbolicLink())all.push(relative(root,p));else throw Error('Unexpected non-regular file: '+relative(root,p));}}
await walk(root);for(const f of all)if(!seen.has(f)&&!['EDITION.txt','RELEASE-MANIFEST.json'].includes(f))throw Error('Unexpected file (verify fresh extraction before build): '+f);
console.log('Verified '+seen.size+' files · '+manifest.edition+' · '+manifest.privateFigureCount+' mapped private figures.');
