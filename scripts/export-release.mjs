// Source+assets handoff, no deployment or credential access. Requires Linux zip.
import {readFile,readdir,lstat,mkdir,mkdtemp,copyFile,writeFile,rm,realpath} from 'node:fs/promises';
import {resolve,dirname,join,basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {runtimeAssets} from './runtime-assets.mjs';
import {privateFigures} from '../private-figures.js';
const sourceRoot=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2);
const edition=args[0];
const output=args[1];
if(!['public','private'].includes(edition)||!output||args.length!==2||!output.endsWith('.zip'))throw Error('Usage: node scripts/export-release.mjs public|private /absolute/path/to/edition.zip');
const target=resolve(output);
const pkg=JSON.parse(await readFile(join(sourceRoot,'package.json'),'utf8'));
const expectedPrivate=Object.keys(privateFigures);
const privateDir=join(sourceRoot,'assets/private-figures');
let actualPrivate=[];
try{actualPrivate=await readdir(privateDir)}catch(e){if(e.code!=='ENOENT')throw e;}
if(edition==='public'&&(expectedPrivate.length||actualPrivate.length))throw Error('Refused public export: private textbook assets or map present. Use the public-safe source checkout.');
if(edition==='private'&&!expectedPrivate.length)throw Error('Refused private export: no mapped private images. Use the owner-only source checkout.');
if(edition==='private'){
 const expected=expectedPrivate.map(x=>x+'.jpg').sort();
 if(JSON.stringify(actualPrivate.sort())!==JSON.stringify(expected))throw Error('Refused private export: figure map does not exactly match assets.');
}
const assets=await runtimeAssets(sourceRoot,privateFigures);
const sourceFiles=['package.json','README.md','MIGRATION.md','worker.js','server.mjs','.env.example','.gitignore','scripts/build.mjs','scripts/runtime-assets.mjs','scripts/export-release.mjs','scripts/verify-release.mjs','scripts/export-static.mjs','scripts/verify-static.mjs','scripts/export-listening.mjs','scripts/render-follicle.py','scripts/render-parathyroid.py','scripts/render-tg-retention.py','scripts/render-folliculogenesis.py','scripts/render-vascular-walls.py','scripts/render-lymphatic-valves.py','scripts/validate-lymphatic-valves.py','masters/HistoLab-lymphatic-cutaways.blend','masters/README-lymphatic.md','scripts/render-endometrial-network.py','scripts/test.mjs'];
sourceFiles.push('scripts/render-sensory-corpuscles.py','scripts/validate-sensory-corpuscles.py','masters/HistoLab-sensory-corpuscles.blend','masters/README-sensory.md','masters/sensory-qa.json');
sourceFiles.push('microscopy-sources/large-intestine-colon.jpg','microscopy-sources/large-intestine-appendix.jpg');
sourceFiles.push('microscopy-sources/intestinal-duodenum.jpg','microscopy-sources/intestinal-ileum.jpg','microscopy-sources/gastric-fundic.png','microscopy-sources/gastric-antral.png','microscopy-sources/README.md');
sourceFiles.push('scripts/recover-blender-masters.py','scripts/validate-recovered-master.py','masters/README-recovered.md','masters/recovery-report.json');
// Editable legacy master checkpoints are deliberately excluded from runtime.
// A fresh source clone includes all checkpoint binaries; fail if any is missing.
for(const f of ['thyroid-follicle.blend','parathyroid.blend','folliculogenesis.blend','tg-secretory-pathway.blend','vascular-wall-cutaways.blend','endometrial-gland-network.blend']){
 sourceFiles.push('masters/'+f)
}
if(edition==='public')sourceFiles.push('.nojekyll');
const files=[...new Set([...assets,...sourceFiles])].sort();
// Keep real secrets, host-specific deployment credentials, Git metadata, build artifacts and learner records out.
const env=await readFile(join(sourceRoot,'.env.example'),'utf8');
if(!/^GEMINI_API_KEY=\s*$/m.test(env))throw Error('Refused export: example environment contains a key.');
const stage=await mkdtemp(join(tmpdir(),'histolab-release-'));
const folder='HistoLab-v'+pkg.version+'-'+edition;
const root=join(stage,folder);
try{
 await mkdir(root);
 const checksums=[];
 for(const file of files){
  const input=resolve(sourceRoot,file),outputPath=join(root,file),st=await lstat(input);
  if(!st.isFile()||st.isSymbolicLink()||await realpath(input)!==input)throw Error('Refused export: non-regular or linked source file '+file);
  await mkdir(dirname(outputPath),{recursive:true});await copyFile(input,outputPath);
  const data=await readFile(outputPath);checksums.push({path:file,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')});
 }
 const manifest={app:'HistoLab',version:pkg.version,edition,privateFigureCount:expectedPrivate.length,files:checksums,excludes:['Git metadata','real environment secrets','host-specific deployment configuration','build output','learner data','linked third-party scans/models','full textbook PDFs']};
 await writeFile(join(root,'RELEASE-MANIFEST.json'),JSON.stringify(manifest,null,2)+'\n');
 await writeFile(join(root,'EDITION.txt'),edition==='private'?'PRIVATE OWNER-ONLY EDITION\nIncludes private textbook image crops. Do not use GitHub Pages or public repositories. See MIGRATION.md.\n':'PUBLIC-SAFE EDITION\nNo private textbook crops or secrets. See MIGRATION.md.\n');
 await mkdir(dirname(target),{recursive:true});try{await lstat(target);throw Error('Refused to overwrite existing archive: '+basename(target))}catch(e){if(e.code!=='ENOENT')throw e;}
 const zipped=spawnSync('zip',['-q','-X','-r',target,folder],{cwd:stage,encoding:'utf8'});
 if(zipped.status!==0){await rm(target,{force:true});throw Error(zipped.stderr||zipped.error?.message||'ZIP creation failed');}
 const checked=spawnSync('unzip',['-tq',target],{encoding:'utf8'});if(checked.status!==0){await rm(target,{force:true});throw Error(checked.stderr||'ZIP integrity check failed');}
 console.log(JSON.stringify({archive:target,edition,version:pkg.version,files:files.length+2,privateFigureCount:expectedPrivate.length}));
}finally{await rm(stage,{recursive:true,force:true})}
