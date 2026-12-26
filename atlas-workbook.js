// Offline printable practice sheets derived only from the reviewed original atlas assets.
import {buildSpotterBank} from './visual-spotter.js';
import {shuffled} from './progress.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function workbookPools(modules){
 const blind=buildSpotterBank(modules).map(q=>({...q,caption:'Original unlabelled schematic'}));
 const guided=modules.flatMap(m=>m.patterns.map(p=>({id:m.id+'/'+p.id,group:m.title,groupId:m.id,title:p.title,picture:m.graphic(p.id),labelled:m.graphic(p.id),points:p.points,trap:p.trap,source:p.url,specimen:p.specimen,caption:'Original labelled teaching schematic'})));
 return {blind,guided};
}
export function workbookSelect(pools,mode,group,size,random=Math.random){
 if(!['blind','guided'].includes(mode)||!Number.isInteger(size)||size<1||size>12)throw Error('Invalid workbook settings');
 const pool=pools[mode].filter(q=>group==='all'||(mode==='blind'?q.group:q.groupId)===group);
 if(!pool.length)throw Error('No stations');
 return shuffled(pool,random).slice(0,Math.min(pool.length,size));
}
// Stable non-secret form identifier: answer key can be matched to exactly this order.
export function workbookCode(rows,mode){
 let hash=2166136261;for(const c of mode+'|'+rows.map(q=>q.id).join('|'))hash=Math.imul(hash^c.charCodeAt(0),16777619);
 return (hash>>>0).toString(16).toUpperCase().padStart(8,'0');
}
export function workbookMarkup(rows,mode,key=false){
 const code=workbookCode(rows,mode),kind=mode==='blind'?'Blind identification':'Guided sketching';
 return rows.map((q,i)=>{
 const no=String(i+1).padStart(2,'0');
 const visual=key?q.labelled:q.picture;
 return '<article class="wb-page"><div class="wb-top"><strong>HistoLab · '+esc(kind)+'</strong><span>'+esc(code)+' · '+no+'/'+rows.length+'</span></div><div class="wb-eyebrow">'+(key?'ANSWER KEY':'STUDENT WORKSHEET')+' · STATION '+no+'</div><h2>'+(key||mode==='guided'?esc(q.title):'Identify this structure')+'</h2><div class="wb-art">'+visual+'</div><p class="wb-caption">'+esc(key?'Original labelled teaching schematic':q.caption)+' · Not a measured micrograph</p>'+(key?'<h3>Identification points</h3><ol>'+q.points.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol><p><strong>Interpretation trap:</strong> '+esc(q.trap)+'</p><p class="wb-source"><strong>Source / authentic specimen:</strong> <a href="'+esc(q.source)+'">'+esc(q.specimen||'Linked specimen or evidence')+'</a><br>'+esc(q.source)+'</p><p class="wb-caption">'+(mode==='blind'?'Mark 1 for identification and 1 for each supported point (up to 4 per station). Equivalent observable descriptions are acceptable.':'Self-check the sketch and identification points; equivalent observable descriptions are acceptable.')+'</p>':'<p class="wb-name">Name: _____________________________ &nbsp; Date: ______________</p>'+(mode==='blind'?'<p><strong>1. Identification (1 mark):</strong> __________________________________</p>':'<p><strong>1. Trace the organization of the named tissue.</strong></p>')+'<p><strong>2. Write three identification points'+(mode==='blind'?' (3 marks)':'')+':</strong></p><div class="wb-lines"><div>1.</div><div>2.</div><div>3.</div></div><p><strong>3. Draw and label the main visible features.</strong> Sketch space (self-check).</p><div class="wb-sketch" aria-label="Blank sketch space"></div><p class="wb-caption">Use the separate matching key for feedback. Do not infer stain, exact scale or diagnosis from this model.</p>')+'</article>';
 }).join('');
}
export const workbookPrintCSS=`
:root{color-scheme:light}
body{margin:0;font:15px/1.45 system-ui,Arial,sans-serif;color:#20242c;background:#eceff3}
.wb-output{max-width:820px;margin:20px auto}
.wb-page{background:white;color:#20242c;padding:25px 30px;margin:0 0 16px;border:1px solid #d5dae1;border-radius:12px;box-sizing:border-box;overflow-wrap:anywhere}
.wb-top{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;border-bottom:1px solid #cbd5e1;padding-bottom:9px;font-size:12px}
.wb-eyebrow{font-size:11px;color:#425778;font-weight:700;letter-spacing:.08em;margin-top:12px}
.wb-page h2{font-size:25px;line-height:1.14;margin:6px 0 12px}.wb-page h3{font-size:17px;margin:15px 0 7px}
.wb-page p,.wb-page li{font-size:14px;color:#303844;margin:7px 0}
.wb-page .wb-caption{font-size:11px;color:#545e6d}.wb-page .wb-source{font-size:12px;overflow-wrap:anywhere}
.wb-art>svg{display:block;width:100%;max-height:220px;height:auto;min-width:0}.wb-art{max-width:580px;margin:0 auto}
.wb-lines>div{height:28px;border-bottom:1px solid #aab6c5;margin:4px 0}.wb-sketch{border:1px dashed #aab6c5;min-height:140px;border-radius:8px;margin:8px 0;background:white}
.wb-page a{color:#164d85;text-decoration:underline}
@media print{@page{size:A4;margin:12mm}body{background:#fff}.wb-output{margin:0;max-width:none}.wb-page{border:0;border-radius:0;margin:0;padding:0;break-after:page;break-inside:avoid;page-break-after:always;page-break-inside:avoid}.wb-page:last-child{break-after:auto;page-break-after:auto}.wb-art>svg{max-height:55mm}.wb-sketch{min-height:48mm}.wb-page h2{font-size:20pt}.wb-page *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
export function workbookDocument(rows,mode,key=false){return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HistoLab '+(key?'answer key':'workbook')+' '+workbookCode(rows,mode)+'</title><style>'+workbookPrintCSS+'</style></head><body><main class="wb-output">'+workbookMarkup(rows,mode,key)+'</main></body></html>'}
export function renderAtlasWorkbook(page,modules,initial=''){
 const pools=workbookPools(modules);let mode=modules.some(m=>m.id===initial)?'guided':'blind',group=mode==='guided'?initial:'all',size=4,rows=workbookSelect(pools,mode,group,size),key=false;
 const $=id=>page.querySelector('#'+id);
 const groups=()=>mode==='blind'?[...new Set(pools.blind.map(q=>q.group))].map(x=>[x,x]):modules.map(m=>[m.id,m.title]).sort((a,b)=>a[1].localeCompare(b[1]));
 const filtered=()=>pools[mode].filter(q=>group==='all'||(mode==='blind'?q.group:q.groupId)===group);
 const sync=()=>{$('wbGroup').innerHTML='<option value="all">All eligible stations</option>'+groups().map(([id,t])=>'<option value="'+esc(id)+'">'+esc(t)+'</option>').join('');$('wbGroup').value=group;$('wbEstimate').textContent=filtered().length+' eligible · '+Math.min(filtered().length,size)+' pages when generated';};
 function preview(){
 $('wbCode').textContent=workbookCode(rows,mode)+' · '+rows.length+' station pages'+(mode==='blind'?' · '+4*rows.length+' marks':'');
 $('wbPreview').innerHTML=workbookMarkup(rows,mode,key);
 $('wbQuestion').setAttribute('aria-pressed',!key);$('wbKey').setAttribute('aria-pressed',key);
 $('wbPrint').textContent=key?'Print answer key':'Print student worksheet';
 }
 function download(asKey){const name='HistoLab-'+workbookCode(rows,mode)+(asKey?'-ANSWER-KEY':'-WORKSHEET')+'.html';let blob=new Blob([workbookDocument(rows,mode,asKey)],{type:'text/html;charset=utf-8'});let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 page.innerHTML='<a class="back-link" href="#atlas">← Atlas catalogue</a><div class="eyebrow">PRINTABLE TEACHING WORKBOOK</div><h1>Sketch. Label. Recall.</h1><p class="lead">Create a print-ready practice booklet from original teaching diagrams. Generate a matching answer key, keep it separate, and use the workbook offline.</p><section class="card wb-controls"><div class="row"><span class="pill">'+pools.blind.length+' reviewed blind stations</span><span class="pill">'+pools.guided.length+' guided diagrams</span></div><label for="wbMode">Worksheet type</label><select id="wbMode"><option value="blind">Blind identification · four marks / station</option><option value="guided">Guided sketching · labelled reference</option></select><label for="wbGroup">Filter by topic</label><select id="wbGroup"></select><label for="wbSize">Station pages</label><select id="wbSize">'+[2,4,6,8,10,12].map(n=>'<option value="'+n+'">'+n+'</option>').join('')+'</select><p id="wbEstimate" class="muted"></p><button class="primary" id="wbGenerate">Generate new worksheet</button><p class="muted">Changes apply on generation. These are educational schematic exercises, not authentic slide tests. <a href="#atlas/micrographs">Try real microscopy →</a></p></section><section class="card section wb-controls"><span class="eyebrow">MATCHED WORKSHEET AND KEY</span><h2 id="wbCode"></h2><div class="row"><button id="wbQuestion" aria-pressed="true">Student preview</button><button id="wbKey" aria-pressed="false">Answer preview</button><button id="wbPrint">Print student worksheet</button></div><div class="row section"><button id="wbDownload">Download worksheet HTML</button><button id="wbDownloadKey">Download answer key HTML</button></div><p class="muted">Download separate self-contained HTML files. Open locally, then use Print / Save as PDF. No Internet connection is necessary for the drawings; source links are optional. Match the code on both documents.</p></section><section class="wb-output" id="wbPreview" aria-label="Workbook preview"></section>';
 $('wbMode').value=mode;$('wbSize').value=String(size);sync();preview();
 $('wbMode').onchange=()=>{mode=$('wbMode').value;group='all';sync();};
 $('wbGroup').onchange=()=>{group=$('wbGroup').value;sync();};
 $('wbSize').onchange=()=>{size=Number($('wbSize').value);sync();};
 // Preview settings and generated settings are intentionally independent until Generate is clicked.
 let currentMode=mode;const origPreview=preview;
 $('wbGenerate').onclick=()=>{rows=workbookSelect(pools,mode,group,size);currentMode=mode;key=false;origPreview();};
 const useCurrent=fn=>{const pending=mode;mode=currentMode;try{return fn()}finally{mode=pending}};
 $('wbQuestion').onclick=()=>{key=false;useCurrent(preview)};
 $('wbKey').onclick=()=>{key=true;useCurrent(preview)};
 $('wbDownload').onclick=()=>useCurrent(()=>download(false));$('wbDownloadKey').onclick=()=>useCurrent(()=>download(true));
 $('wbPrint').onclick=()=>window.print();
}
