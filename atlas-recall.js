// Self-rated, due-date visual recall; separate from scored spotters and unit records.
const key='histolab.atlas-recall.v1', day=86400000, minute=60000;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const object=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const validTime=n=>Number.isSafeInteger(n)&&n>=0&&n<=8640000000000000;
export function recallDelay(prior,rating){
 if(rating==='again')return 10*minute;
 if(rating==='hard')return day;
 if(rating==='good')return Math.min(30*day,Math.max(2*day,(prior?.interval||0)*2));
 throw Error('Unknown rating');
}
export function rateRecall(prior,rating,now=Date.now()){
 const interval=recallDelay(prior,rating);
 if(!validTime(now)||!validTime(now+interval))throw Error('Invalid clock');
 return {ratedAt:now,dueAt:now+interval,interval,rating,reviews:Math.min(1000000,(prior?.reviews||0)+1)};
}
export function parseRecall(input,bank){
 const data=typeof input==='string'?JSON.parse(input):input;
 if(!object(data)||data.v!==1||!object(data.records)||Object.keys(data).some(k=>!['v','records'].includes(k)))throw Error('Invalid visual recall backup');
 const ids=new Set(bank.map(q=>q.id));
 const records={};
 for(const [id,r] of Object.entries(data.records)){
  if(!ids.has(id)||!object(r)||Object.keys(r).length!==5||!validTime(r.ratedAt)||!validTime(r.dueAt)||!Number.isSafeInteger(r.interval)||r.dueAt-r.ratedAt!==r.interval||!Number.isSafeInteger(r.reviews)||r.reviews<1||r.reviews>1000000||!['again','hard','good'].includes(r.rating))throw Error('Invalid visual recall record');
  if((r.rating==='again'&&r.interval!==10*minute)||(r.rating==='hard'&&r.interval!==day)||(r.rating==='good'&&(r.interval<2*day||r.interval>30*day)))throw Error('Invalid review interval');
  records[id]={ratedAt:r.ratedAt,dueAt:r.dueAt,interval:r.interval,rating:r.rating,reviews:r.reviews};
 }
 return {v:1,records};
}
export function mergeRecall(current,incoming,bank){
 const a=parseRecall(current,bank),b=parseRecall(incoming,bank);
 for(const [id,r] of Object.entries(b.records))if(!a.records[id]||r.ratedAt>a.records[id].ratedAt)a.records[id]=r;
 return a;
}
export function recallPool(bank,records,group='all',now=Date.now()){
 const all=bank.filter(q=>group==='all'||q.group===group);
 const due=all.filter(q=>records[q.id]&&records[q.id].dueAt<=now).sort((a,b)=>records[a.id].dueAt-records[b.id].dueAt||a.id.localeCompare(b.id));
 const fresh=all.filter(q=>!records[q.id]);
 const later=all.filter(q=>records[q.id]?.dueAt>now).sort((a,b)=>records[a.id].dueAt-records[b.id].dueAt);
 return {due,fresh,later};
}
export function recallQueue(bank,records,{group='all',size=8,newCards=true,now=Date.now()}={}){
 if(!Number.isInteger(size)||size<1||size>bank.length)throw Error('Invalid session length');
 const {due,fresh}=recallPool(bank,records,group,now);
 return [...due,...(newCards?fresh:[])].slice(0,size);
}
const label=ms=>ms<day?Math.round(ms/minute)+' min':Math.round(ms/day)+(ms===day?' day':' days');
export function renderAtlasRecall(page,bank){
 let data={v:1,records:{}},blocked=false,group='all',size=8,newCards=true,queue=[],index=0,revealed=false,ratings=[],status='';
 const groups=[...new Set(bank.map(q=>q.group))],$=id=>page.querySelector('#'+id);
 function read(){
  const raw=localStorage.getItem(key);return raw?parseRecall(raw,bank):{v:1,records:{}};
 }
 try{data=read()}catch{blocked=true;status='Existing recall storage is unavailable or invalid. It has not been overwritten.'}
 function persist(next){
  if(blocked)throw Error('Storage unavailable');
  const merged=mergeRecall(read(),next,bank);localStorage.setItem(key,JSON.stringify(merged));data=merged;
 }
 const header=(title,lead)=>'<a class="back-link" href="#atlas">← Atlas catalogue</a><div class="eyebrow">ATLAS · SPACED VISUAL RECALL</div><h1>'+esc(title)+'</h1><p class="lead">'+esc(lead)+'</p>';
 const backup=()=>'<section class="card section"><h2>Your recall record stays on this device</h2><p>Export or import this separate JSON record to move scheduled reviews. Import keeps the most recent rating per card, never erases unseen cards, and does not change unit quiz scores.</p><div class="row"><button id="arExport">Download recall backup ↓</button><label class="ar-import">Merge recall backup<input id="arImport" type="file" accept=".json,application/json" '+(blocked?'disabled':'')+'></label></div><p id="arStatus" role="status" class="muted">'+esc(status)+'</p></section>';
 function setup(){
  if(!blocked){try{data=read()}catch{blocked=true;status='Recall storage could not be read. No existing data was replaced.'}}
  const pool=recallPool(bank,data.records,'all');
  page.innerHTML=header('Keep recognition fresh.','Recall the tissue and three identification points before revealing a labelled teaching diagram. Self-rate your recall to schedule its next appearance.')+
   '<div class="grid three dashboard-stats"><section class="card"><span class="eyebrow">DUE NOW</span><div class="big">'+pool.due.length+'</div><small>Ready to review</small></section><section class="card"><span class="eyebrow">NEW</span><div class="big">'+pool.fresh.length+'</div><small>Not yet rated</small></section><section class="card"><span class="eyebrow">SCHEDULED</span><div class="big">'+pool.later.length+'</div><small>Next review '+(pool.later.length?esc(new Date(data.records[pool.later[0].id].dueAt).toLocaleString()):'not set')+'</small></section></div>'+
   '<section class="card mixed-setup section"><div><span class="pill">'+bank.length+' VISUAL CARDS</span><h2>Today’s review</h2><p>Due cards are selected first, then new cards if enabled. Again = 10 minutes, Hard = 1 day, Good = 2 days initially, then doubles the previous interval up to 30 days. This simple practice schedule is not a validated mastery estimate.</p><p>These are original unlabelled schematics, not patient slides. Review authentic microscopy through each card’s source link.</p></div><form id="arForm"><label>Visual pool<select id="arGroup"><option value="all">All tissues</option>'+groups.map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join('')+'</select></label><label>Review limit<select id="arSize"><option>4</option><option>8</option><option>12</option><option>20</option></select></label><label class="restore-consent"><input type="checkbox" id="arNew"> Include new cards after due cards</label><p id="arEstimate" role="status" class="muted"></p><button id="arStart" class="primary" '+(blocked?'disabled':'')+'>Start recall session</button></form></section>'+backup();
  $('arGroup').value=group;$('arSize').value=String(size);$('arNew').checked=newCards;
  const estimate=()=>{group=$('arGroup').value;size=Number($('arSize').value);newCards=$('arNew').checked;const p=recallPool(bank,data.records,group);const n=recallQueue(bank,data.records,{group,size,newCards}).length;$('arEstimate').textContent=p.due.length+' due · '+p.fresh.length+' new · '+p.later.length+' scheduled · '+n+' in session';$('arStart').disabled=blocked||n===0};
  $('arGroup').onchange=$('arSize').onchange=$('arNew').onchange=estimate;estimate();
  $('arForm').onsubmit=e=>{e.preventDefault();if(blocked)return;try{data=read();queue=recallQueue(bank,data.records,{group,size,newCards});index=0;revealed=false;ratings=[];if(queue.length)draw();else setup()}catch{blocked=true;status='Storage unavailable; no progress changed.';setup()}};
  $('arExport').onclick=()=>{if(blocked){$('arStatus').textContent='Recall storage is unavailable; no replacement backup was created.';return}try{data=read();const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='HistoLab-visual-recall.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('arStatus').textContent='Recall backup downloaded.'}catch{$('arStatus').textContent='Could not export recall backup.'}};
  $('arImport').onchange=async()=>{const file=$('arImport').files[0];if(!file)return;try{if(file.size>65536)throw Error('Large file');const incoming=parseRecall(await file.text(),bank);if(!page.querySelector('#arImport'))return;persist(incoming);status='Recall backup merged. Existing newer ratings and other learning records are unchanged.';setup()}catch{if($('arStatus'))$('arStatus').textContent='Invalid backup or storage unavailable. Existing ratings have not been replaced.'}};
 }
 function draw(){
  if(index>=queue.length){page.innerHTML=header('Review complete.',ratings.length+' cards rated and saved. Your next session will select cards that are due.')+'<section class="card"><div class="grid three">'+['again','hard','good'].map(r=>'<div><span class="eyebrow">'+esc(r.toUpperCase())+'</span><div class="big">'+ratings.filter(x=>x===r).length+'</div></div>').join('')+'</div><button id="arReturn" class="primary">Return to schedule</button></section>';$('arReturn').onclick=setup;return}
  const q=queue[index],prior=data.records[q.id];
  page.innerHTML=header('Card '+(index+1)+' of '+queue.length,'Name the tissue, then recall three identifying features. No answer choices are provided.')+'<section class="card ar-card"><div class="row"><span class="pill">'+(prior?'DUE REVIEW':'NEW CARD')+'</span><small>'+index+' rated · '+queue.length+' selected</small></div><div class="bar"><span style="width:'+100*index/queue.length+'%"></span></div><div class="spotter-image">'+(revealed?q.labelled:q.picture)+'</div>'+(revealed?'<div class="feedback"><h2>'+esc(q.title)+'</h2><ul>'+q.points.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p><strong>Trap:</strong> '+esc(q.trap)+'</p><div class="row"><a href="'+esc(q.review)+'">Atlas teaching station →</a><a href="'+esc(q.source)+'" target="_blank" rel="noopener noreferrer">'+esc(q.specimen)+' ↗</a></div></div><h3>How well did you recall it?</h3><div class="ar-ratings">'+['again','hard','good'].map(r=>'<button data-ar-rate="'+r+'" '+(r==='good'?'class="primary"':'')+'><strong>'+r[0].toUpperCase()+r.slice(1)+'</strong><small>'+label(recallDelay(prior,r))+'</small></button>').join('')+'</div><p class="muted">Again: missed identification · Hard: needed help or missed points · Good: recalled identity and points.</p>':'<button class="primary" id="arReveal">Reveal identification &amp; points</button>')+'<p role="status" id="arCardStatus" class="muted"></p><button id="arExit">End session · keep rated cards</button></section>';
  if(!revealed)$('arReveal').onclick=()=>{revealed=true;draw();page.querySelector('[data-ar-rate]')?.focus({preventScroll:true})};
  else page.querySelectorAll('[data-ar-rate]').forEach(b=>b.onclick=()=>{try{const rating=b.dataset.arRate;const latest=read();const r=rateRecall(latest.records[q.id],rating);persist({v:1,records:{[q.id]:r}});ratings.push(rating);index++;revealed=false;draw();window.scrollTo(0,0)}catch{$('arCardStatus').textContent='Could not save this rating. Please retry; the card has not advanced.'}});
  $('arExit').onclick=setup;
 }
 setup();
}
