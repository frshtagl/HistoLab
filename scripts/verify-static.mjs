import {readFile,readdir,lstat,realpath} from 'node:fs/promises';
import {resolve,relative,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]||'dist/android-web');
const manifest=JSON.parse(await readFile(resolve(root,'STATIC-MANIFEST.json'),'utf8'));
const hash=b=>createHash('sha256').update(b).digest('hex');
if(manifest.edition!=='public-static'||manifest.privateFigureCount!==0||hash(JSON.stringify(manifest.sourceAssets))!==manifest.sourceFingerprint)throw Error('Invalid public static manifest.');
const inventory=new Set();
for(const a of manifest.assets){
 if(typeof a.path!=='string'||a.path.startsWith('/')||a.path.split('/').some(x=>!x||x==='.'||x==='..')||a.path.startsWith('assets/private-figures/')||inventory.has(a.path))throw Error('Unsafe or duplicate asset');
 const file=resolve(root,a.path),st=await lstat(file),b=await readFile(file);
 if(!st.isFile()||st.isSymbolicLink()||await realpath(file)!==file||b.length!==a.bytes||hash(b)!==a.sha256)throw Error('Asset mismatch: '+a.path);
 inventory.add(a.path);
}
const actual=[];
async function walk(dir){for(const item of await readdir(dir,{withFileTypes:true})){const p=resolve(dir,item.name);if(item.isDirectory())await walk(p);else if(item.isFile())actual.push(relative(root,p));else throw Error('Unexpected linked/nonregular artifact');}}
await walk(root);
if(actual.some(f=>f!=='STATIC-MANIFEST.json'&&!inventory.has(f))||actual.length!==inventory.size+1)throw Error('Unexpected static artifact.');
const html=await readFile(resolve(root,'index.html'),'utf8');
if(!html.includes('name="histolab-static" content="offline"')||!html.includes("connect-src 'none'"))throw Error('Offline tutor flag/CSP absent.');
const {privateFigures}=await import(pathToFileURL(resolve(root,'private-figures.js')).href);
if(Object.keys(privateFigures).length)throw Error('Private map in static export.');
function ensure(path,from){const dest=relative(root,resolve(root,dirname(from),path));if(!inventory.has(dest))throw Error('Missing local dependency '+from+' → '+path);}
for(const f of inventory){
 if(f.endsWith('.js')){const js=await readFile(resolve(root,f),'utf8');for(const match of js.matchAll(/(?:from\s*|import\s*\(\s*|import\s*)['"](\.\.?\/[^'"]+)['"]/g))ensure(match[1],f);}
 if(f==='index.html'){for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g))if(!m[1].includes('://'))ensure(m[1],f);}
}
console.log('PASS: verified standalone assets, checksums, relative ES module graph, no private crops or unexpected files, offline AI gate.');
