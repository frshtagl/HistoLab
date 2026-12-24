import {readFile,mkdir,writeFile,readdir} from 'node:fs/promises';
const files=['index.html','styles.css','app.js','content.js','progress.js','search.js','section-lab.js','textbook-viewer.js','private-figures.js','figure-viva.js','figure-compare.js','transport-motion.js','sketchfab-models.js','worksheet.js','visual-atlas.js','para-anatomy.js','stain-lab.js','whole-slide.js','assets/3d/parathyroid.jpg','assets/3d/follicle.jpg','assets/3d/follicle.mp4','assets/low.jpg','assets/high.jpg','assets/scallop.jpg','assets/capsule.jpg','assets/para100.jpg','assets/para400.jpg','resources/thyroid-listening-transcripts.txt'];
files.push(...(await readdir('diagrams')).filter(f=>/^[a-z-]+\.(svg|puml)$/.test(f)).sort().map(f=>'diagrams/'+f));
const {privateFigures}=await import('../private-figures.js');
for(const [id,a] of Object.entries(privateFigures)){if(!/^[a-z0-9]+$/.test(id)||a.file!=='assets/private-figures/'+id+'.jpg')throw Error('invalid private figure path');files.push(a.file)}
const mimes={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',jpg:'image/jpeg',mp4:'video/mp4',svg:'image/svg+xml',puml:'text/plain; charset=utf-8',txt:'text/plain; charset=utf-8'};
let map={};for(const f of files){let ext=f.split('.').pop(),data=await readFile(f);map['/'+f]={type:mimes[ext],...(['jpg','mp4'].includes(ext)?{b64:data.toString('base64')}:{text:data.toString('utf8')})}}
await mkdir('dist/server',{recursive:true});await writeFile('dist/server/index.js',(await readFile('worker.js','utf8')).replace('/*ASSET_TABLE*/ {}',JSON.stringify(map)));
try{let manifest=await readFile('.openai/hosting.json');await mkdir('dist/.openai',{recursive:true});await writeFile('dist/.openai/hosting.json',manifest)}catch{}
console.log('Built HistoLab worker: '+files.length+' assets');
