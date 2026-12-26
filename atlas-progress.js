// A read-only view of existing local unit records. No mastery prediction or new storage.
const labels={epithelium:'Epithelium',connective:'Connective tissue',muscle:'Muscle tissue',nervous:'Nervous system',integument:'Integument',musculoskeletal:'Musculoskeletal',cardiovascular:'Cardiovascular',blood:'Blood and lymphoid',respiratory:'Respiratory',digestive:'Digestive',urinary:'Urinary',endocrine:'Endocrine',male:'Male reproductive',female:'Female reproductive',sensory:'Special senses'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bound=(x,max)=>Number.isSafeInteger(x)?Math.max(0,Math.min(x,max)):0;
const ratio=(a,b)=>b?Math.round(100*a/b):0;
export function atlasProgressRows(modules,state={}){
 return modules.map(m=>{
  const old=state.atlasProgress?.[m.id]||{},known=new Set(m.patterns.map(p=>p.id));
  const reviewed=new Set(Array.isArray(old.reviewed)?old.reviewed.filter(id=>known.has(id)):[]);
  const attempts=bound(old.attempts,1e9),best=attempts?bound(old.best,m.questions.length):0,last=attempts?bound(old.last,best):0;
  const next=m.patterns.find(p=>!reviewed.has(p.id));
  const status=reviewed.size===m.patterns.length&&attempts?'complete':reviewed.size||attempts?'started':'new';
  return {id:m.id,title:m.title,group:labels[m.id.split('-')[0]]||m.group,reviewed:reviewed.size,patterns:m.patterns.length,attempts,best,last,questions:m.questions.length,status,next:next?{title:next.title,href:'#atlas/'+m.id+'/'+next.id}:null,href:'#atlas/'+m.id,quiz:'#atlas/'+m.id+'/quiz'};
 });
}
export function atlasProgressSummary(rows){
 return {units:rows.length,started:rows.filter(r=>r.status!=='new').length,complete:rows.filter(r=>r.status==='complete').length,reviewed:rows.reduce((a,r)=>a+r.reviewed,0),patterns:rows.reduce((a,r)=>a+r.patterns,0),quizzed:rows.filter(r=>r.attempts).length,attempts:rows.reduce((a,r)=>a+r.attempts,0)};
}
export function atlasProgressGroups(rows){
 return [...new Set(rows.map(r=>r.group))].sort().map(name=>({name,...atlasProgressSummary(rows.filter(r=>r.group===name))}));
}
export function atlasProgressFilter(rows,{group='all',status='all',query='',sort='curriculum'}={}){
 const q=String(query).trim().toLowerCase();let out=rows.filter(r=>(group==='all'||r.group===group)&&(status==='all'||status===r.status||(status==='quiz-review'&&r.attempts&&r.last<r.questions))&&(!q||[r.title,r.group,r.next?.title||''].some(x=>x.toLowerCase().includes(q))));
 if(sort==='coverage')out.sort((a,b)=>a.reviewed/a.patterns-b.reviewed/b.patterns||a.title.localeCompare(b.title));
 if(sort==='quiz')out.sort((a,b)=>(a.attempts?a.last/a.questions:2)-(b.attempts?b.last/b.questions:2)||a.title.localeCompare(b.title));
 if(sort==='name')out.sort((a,b)=>a.title.localeCompare(b.title));return out;
}
export function studySuggestions(rows){
 const selected=[],used=new Set();
 const take=(r,kind,why,title,href)=>{if(r&&!used.has(r.id)){used.add(r.id);selected.push({id:r.id,unit:r.title,kind,why,title,href})}};
 const review=rows.filter(r=>r.attempts&&r.last<r.questions).sort((a,b)=>a.last/a.questions-b.last/b.questions)[0];
 take(review,'Review a quiz',review?'Latest result '+review.last+'/'+review.questions+'. Re-read relevant identification points before trying again.':'','Retry unit quiz',review?.quiz);
 const started=rows.find(r=>r.status==='started'&&r.next&&!used.has(r.id));
 take(started,'Continue a unit',started?'Next unreviewed station: '+started.next.title+'.':'','Open next station',started?.next?.href);
 const untested=rows.find(r=>r.reviewed===r.patterns&&!r.attempts&&!used.has(r.id));
 take(untested,'Check recall','All diagrams marked reviewed; no completed unit quiz yet.','Start unit quiz',untested?.quiz);
 const newUnit=rows.find(r=>r.status==='new'&&!used.has(r.id));
 take(newUnit,'Explore a new unit','No recorded unit progress on this device.','Start lesson',newUnit?.href);
 for(const r of rows.filter(r=>r.status==='started'&&r.next)){if(selected.length>=3)break;take(r,'Continue a unit','Next unreviewed station: '+r.next.title+'.','Open next station',r.next.href)}
 return selected.slice(0,3);
}
export function progressReport(rows){
 const csv=x=>'"'+String(x).replace(/"/g,'""')+'"';
 const table=[['Unit','System','Stations reviewed','Stations available','Completed quiz attempts','Latest score','Best score','Questions available','Coverage status'],...rows.map(r=>[r.title,r.group,r.reviewed,r.patterns,r.attempts,r.attempts?r.last:'Not attempted',r.attempts?r.best:'Not attempted',r.questions,r.status])];
 return table.map(row=>row.map(csv).join(',')).join('\r\n')+'\r\n';
}
export function renderAtlasProgress(page,modules,state,setDispose=()=>{}){
 const rows=atlasProgressRows(modules,state),summary=atlasProgressSummary(rows),groups=atlasProgressGroups(rows),suggestions=studySuggestions(rows);
 let opts={group:'all',status:'all',query:'',sort:'curriculum'},downloadUrl=null;
 const bar=(n,d,label)=>'<div class="bar" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="'+d+'" aria-valuenow="'+n+'"><span style="width:'+ratio(n,d)+'%"></span></div>';
 const card=(label,top,sub)=>'<section class="card"><span class="eyebrow">'+esc(label)+'</span><div class="big">'+esc(top)+'</div><small>'+esc(sub)+'</small></section>';
 const groupCards=groups.map(g=>'<button class="atlas-progress-group" data-group="'+esc(g.name)+'" aria-pressed="false"><strong>'+esc(g.name)+'</strong><small>'+g.reviewed+' / '+g.patterns+' stations</small>'+bar(g.reviewed,g.patterns,g.name+' stations reviewed')+'<span>'+g.quizzed+' / '+g.units+' units quizzed</span></button>').join('');
 page.innerHTML='<a href="#atlas" class="back-link">← Atlas catalogue</a><div class="eyebrow">ATLAS · STUDY DASHBOARD</div><h1>Your learning record.</h1><p class="lead">See what you have marked reviewed, what you have practised, and where to continue. These are activity measures, not a mastery or predicted exam score.</p>'+
 '<div class="grid three dashboard-stats">'+card('VISUAL COVERAGE',summary.reviewed+'/'+summary.patterns,ratio(summary.reviewed,summary.patterns)+'% of atlas stations marked reviewed')+card('UNIT QUIZZES',summary.quizzed+'/'+summary.units,summary.attempts+' completed unit quiz attempts')+card('UNIT COVERAGE',summary.complete+'/'+summary.units,'All stations marked reviewed and at least one quiz completed')+'</div>'+
 '<section class="section"><div class="section-heading"><div><h2>Suggested next steps</h2><p class="muted">Based only on your recorded unit activity.</p></div></div><div class="atlas-progress-next">'+(suggestions.length?suggestions.map(s=>'<article class="card"><span class="pill">'+esc(s.kind)+'</span><h3>'+esc(s.unit)+'</h3><p>'+esc(s.why)+'</p><a href="'+esc(s.href)+'" class="primary-link">'+esc(s.title)+' →</a></article>').join(''):'<article class="card"><h3>Keep practising</h3><p>All current units have complete visual coverage and full latest quiz scores. Mixed practice and visual spotters can help maintain recall.</p><a class="primary-link" href="#atlas/practice">Mixed practice →</a></article>')+'</div></section>'+
 '<section class="card section"><h2>Coverage by system</h2><p class="muted">Select a system to filter the unit list below.</p><div class="atlas-progress-groups">'+groupCards+'</div></section>'+
 '<section class="card section" id="atlasProgressUnitList"><h2>Individual units</h2><div class="atlas-progress-controls"><label>Find a unit<input id="apSearch" type="search" placeholder="e.g. stomach" maxlength="100"></label><label>System<select id="apGroup"><option value="all">All systems</option>'+groups.map(g=>'<option value="'+esc(g.name)+'">'+esc(g.name)+'</option>').join('')+'</select></label><label>Coverage<select id="apStatus"><option value="all">All units</option><option value="new">Not started</option><option value="started">In progress</option><option value="complete">Coverage complete</option><option value="quiz-review">Latest quiz below full score</option></select></label><label>Sort<select id="apSort"><option value="curriculum">Curriculum order</option><option value="coverage">Lowest visual coverage</option><option value="quiz">Lowest latest quiz score</option><option value="name">Unit name</option></select></label></div><p class="muted" id="apCount" role="status"></p><div id="apResults" class="atlas-progress-list"></div><p class="muted">Quizzes are marked as not attempted until a complete unit quiz has been submitted. A coverage-complete unit can still have incorrect quiz answers.</p></section>'+
 '<section class="card section"><h2>Take your record with you</h2><p>Download a readable CSV for your revision planner, or export the full JSON study backup to restore your learning activity on another browser. No data is sent to an external server.</p><div class="row"><a id="apCsv" class="primary-link" download="HistoLab-atlas-coverage.csv">Download coverage CSV ↓</a><a href="#learn/progress">Full study backup →</a><a href="#atlas/recall">Spaced visual recall &amp; separate recall backup →</a><a href="#learn">Thyroid studio →</a></div><p class="muted section">This view covers the '+summary.units+' general atlas units. The separate thyroid studio retains its own detailed record. Mixed practice and spotter sessions are not counted in these unit statistics.</p></section>';
 const $=id=>page.querySelector('#'+id);
 const draw=()=>{const out=atlasProgressFilter(rows,opts);$('apCount').textContent=out.length+' of '+rows.length+' units';$('apResults').innerHTML=out.length?out.map(r=>'<article class="atlas-progress-unit"><div><span class="eyebrow">'+esc(r.group)+'</span><h3><a href="'+esc(r.href)+'">'+esc(r.title)+'</a></h3><small>'+({new:'Not started',started:'In progress',complete:'Coverage complete'}[r.status])+'</small></div><div><strong>'+r.reviewed+' / '+r.patterns+' stations</strong>'+bar(r.reviewed,r.patterns,r.title+' reviewed stations')+'</div><div><strong>'+(r.attempts?'Latest '+r.last+' / '+r.questions:'Quiz not attempted')+'</strong><small>'+(r.attempts?'Best '+r.best+' / '+r.questions+' · '+r.attempts+(r.attempts===1?' attempt':' attempts'):r.questions+' questions available')+'</small></div><div class="row atlas-progress-links"><a href="'+esc(r.next?.href||r.href)+'">'+(r.next?'Next station':'Review lesson')+' →</a><a href="'+esc(r.quiz)+'">Unit quiz →</a></div></article>').join(''):'<p class="empty">No matching units. Change the filters to see more.</p>';page.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===opts.group)))};
 $('apSearch').oninput=e=>{opts.query=e.target.value;draw()};for(const [id,key] of [['apGroup','group'],['apStatus','status'],['apSort','sort']])$(id).onchange=e=>{opts[key]=e.target.value;draw()};
 page.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{opts.group=opts.group===b.dataset.group?'all':b.dataset.group;$('apGroup').value=opts.group;draw();$('atlasProgressUnitList').scrollIntoView({block:'start'})});
 downloadUrl=URL.createObjectURL(new Blob([progressReport(rows)],{type:'text/csv;charset=utf-8'}));$('apCsv').href=downloadUrl;setDispose(()=>{if(downloadUrl)URL.revokeObjectURL(downloadUrl);downloadUrl=null});draw();
}
