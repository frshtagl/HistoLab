// Public-safe standalone web staging for later local packaging. No Android build or deployment.
import {readFile,readdir,lstat,mkdir,copyFile,writeFile,realpath} from 'node:fs/promises';
import {resolve,dirname,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {runtimeAssets} from './runtime-assets.mjs';
import {privateFigures} from '../private-figures.js';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
const args=process.argv.slice(2);
if(args.length>1)throw Error('Usage: node scripts/export-static.mjs [new-output-directory]');
const dest=resolve(args[0]||resolve(root,'dist/android-web'));
const sha256=data=>createHash('sha256').update(data).digest('hex');
const pkg=JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));
if(Object.keys(privateFigures).length)throw Error('Refused static export: private figure map present. Use public-safe source.');
try{const st=await lstat(resolve(root,'assets/private-figures'));if(st.isSymbolicLink()||!st.isDirectory()||(await readdir(resolve(root,'assets/private-figures'))).length)throw Error('Refused static export: private asset directory present or not empty.')}catch(e){if(e.code!=='ENOENT')throw e;}
if(dest===root||!relative(root,dest))throw Error('Refused to overwrite source.');
try{await lstat(dest);throw Error('Refused to overwrite existing directory. Choose a new output directory.')}catch(e){if(e.code!=='ENOENT')throw e;}
const files=(await runtimeAssets(root,{})).sort();
const sourceHashes=[],outHashes=[];
for(const file of files){
 if(file.startsWith('assets/private-figures/')||file.includes('..')||file.startsWith('/'))throw Error('Unsafe asset path: '+file);
 const source=resolve(root,file);
 if(await realpath(source)!==source)throw Error('Refused linked source file: '+file);
 const original=await readFile(source);
 sourceHashes.push({path:file,bytes:original.length,sha256:sha256(original)});
}
await mkdir(dest,{recursive:true});
for(const file of files){
 const source=resolve(root,file),target=resolve(dest,file);await mkdir(dirname(target),{recursive:true});
 if(file==='index.html'){
  const html=await readFile(source,'utf8');
  if(!html.includes('<head>')||html.includes('name="histolab-static"'))throw Error('Unexpected source index.');
  const head='<head><meta name="histolab-static" content="offline"><meta http-equiv="Content-Security-Policy" content="default-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\'; script-src \'self\'; connect-src \'none\'; frame-src \'self\' blob: https://sketchfab.com; object-src \'none\'; base-uri \'none\'">';
  await writeFile(target,html.replace('<head>',head));
 }else await copyFile(source,target);
 const data=await readFile(target);outHashes.push({path:file,bytes:data.length,sha256:sha256(data)});
}
const sourceFingerprint=sha256(JSON.stringify(sourceHashes));
// The fingerprint identifies the input asset tree even from an extracted ZIP with no Git metadata.
const manifest={app:'HistoLab',version:pkg.version,edition:'public-static',privateFigureCount:0,sourceFingerprint,sourceAssets:sourceHashes,assets:outHashes,limitations:['External specimens and opt-in model embeds need an internet connection.','Local tutor only; no Gemini requests.','TTS depends on the host WebView/browser installed voices.','Progress remains origin-local; transfer by JSON backup after compatibility tests.','Not an APK or a Play Store release.']};
await writeFile(resolve(dest,'STATIC-MANIFEST.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({directory:dest,version:pkg.version,assets:outHashes.length,sourceFingerprint,privateFigureCount:0}));
