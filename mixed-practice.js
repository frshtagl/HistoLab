// Atlas-wide retrieval: no duplicate content, no network, no changes to module-level records.
import {shuffled} from './progress.js';
const names={epithelium:'Epithelium',connective:'Connective tissue',muscle:'Muscle tissue',nervous:'Nervous system',integument:'Integument',musculoskeletal:'Musculoskeletal',cardiovascular:'Cardiovascular',blood:'Blood and lymphoid',respiratory:'Respiratory',digestive:'Digestive',urinary:'Urinary',endocrine:'Endocrine',male:'Male reproductive',female:'Female reproductive',sensory:'Special senses'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function buildMixedBank(modules,thyroid,sources=[]){
 const map=new Map(sources.map(s=>[s[0],s[2]]));
 const rows=modules.flatMap(m=>m.questions.map(q=>({id:m.id+':'+q.id,module:m.id,title:m.title,group:names[m.id.split('-')[0]]||m.group,question:q.q,options:q.options,correct:q.correct,why:q.why,review:'#atlas/'+m.id+'/'+q.pattern})));
 rows.push(...thyroid.map(q=>({id:'thyroid:'+q[0],module:'thyroid',title:'Thyroid gland',group:'Endocrine',question:q[1],options:q[2],correct:q[3],why:q[6],review:'#quiz/question/'+q[0],source:map.get(q[5])})));
 return rows;
}
export function mixedGroups(bank){return [...new Set(bank.map(q=>q.group))].sort().map(name=>({name,count:bank.filter(q=>q.group===name).length,modules:new Set(bank.filter(q=>q.group===name).map(q=>q.module)).size}));}
export function createMixedSession(bank,{group='all',size=20,mode='study'}={},random=Math.random){
 if(!Number.isInteger(size)||size<1||size>50||!['study','exam'].includes(mode))throw Error('Invalid practice settings');
 const pool=bank.filter(q=>group==='all'||q.group===group);
 if(!pool.length)throw Error('No eligible questions');
 const byGroup=new Map();
 for(const q of pool){if(!byGroup.has(q.group))byGroup.set(q.group,new Map());const m=byGroup.get(q.group);if(!m.has(q.module))m.set(q.module,[]);m.get(q.module).push(q);}
 const groups=shuffled([...byGroup.values()],random).map(m=>({queues:shuffled([...m.values()],random).map(v=>shuffled(v,random)),offset:0}));
 const selected=[];
 while(selected.length<Math.min(size,pool.length)){
  for(const group of groups){if(selected.length>=Math.min(size,pool.length))break;for(let i=0;i<group.queues.length;i++){let j=(group.offset+i)%group.queues.length;if(group.queues[j].length){selected.push(group.queues[j].shift());group.offset=(j+1)%group.queues.length;break}}}
 }
 return {v:1,group,mode,index:0,finished:false,items:shuffled(selected,random).map(q=>({id:q.id,order:shuffled([0,1,2,3],random),answer:null}))};
}
export function validMixedSession(session,bank){
 if(!session||session.v!==1||!['study','exam'].includes(session.mode)||typeof session.group!=='string'||typeof session.finished!=='boolean'||!Array.isArray(session.items)||!session.items.length||session.items.length>50||!Number.isInteger(session.index)||session.index<0||session.index>=session.items.length)return false;
 const lookup=new Map(bank.map(q=>[q.id,q]));
 return new Set(session.items.map(x=>x?.id)).size===session.items.length&&session.items.every(x=>lookup.has(x?.id)&&(session.group==='all'||session.group===lookup.get(x.id).group)&&Array.isArray(x.order)&&x.order.length===4&&[0,1,2,3].every(i=>x.order.includes(i))&&(x.answer===null||(Number.isInteger(x.answer)&&x.answer>=0&&x.answer<4)));
}
export function mixedSummary(session,bank){
 if(!validMixedSession(session,bank))throw Error('Invalid session');
 const lookup=new Map(bank.map(q=>[q.id,q])),rows=session.items.map(item=>{let q=lookup.get(item.id);return{...item,q,outcome:item.answer===null?'blank':item.answer===q.correct?'correct':'incorrect'}});
 const groups=mixedGroups(rows.map(r=>r.q)).map(g=>({name:g.name,total:g.count,correct:rows.filter(r=>r.q.group===g.name&&r.outcome==='correct').length}));
 const correct=rows.filter(r=>r.outcome==='correct').length,answered=rows.filter(r=>r.outcome!=='blank').length;
 return{correct,answered,total:rows.length,percent:Math.round(correct/rows.length*100),groups,rows};
}
export function retryMixed(session,bank,random=Math.random){
 const review=mixedSummary(session,bank).rows.filter(r=>r.outcome!=='correct');
 if(!review.length)return null;
 return{v:1,group:session.group,mode:'study',index:0,finished:false,items:shuffled(review,random).map(r=>({id:r.id,order:shuffled([0,1,2,3],random),answer:null}))};
}
const storageKey='histolab.mixed.session.v1';
export function renderMixedPractice(page,bank){
 const $=id=>page.querySelector('#'+id),groupList=mixedGroups(bank),lookup=new Map(bank.map(q=>[q.id,q]));
 let session=null;try{let s=JSON.parse(sessionStorage.getItem(storageKey));if(validMixedSession(s,bank))session=s}catch{}
 function save(){try{if(session)sessionStorage.setItem(storageKey,JSON.stringify(session));else sessionStorage.removeItem(storageKey)}catch{}}
 const head=(k,t,d)=>'<a class="back-link" href="#atlas">← Atlas catalogue</a><div class="eyebrow">'+esc(k)+'</div><h1>'+esc(t)+'</h1><p class="lead">'+esc(d)+'</p>';
 function setup(){
 page.innerHTML=head('ATLAS-WIDE PRACTICE','Test across histology.','Mix any organ system, or interleave the entire atlas without repeating questions within a session.')+
 '<section class="card mixed-setup"><div class="mixed-intro"><span class="pill">MIXED RETRIEVAL</span><h2>'+bank.length.toLocaleString()+' explained questions</h2><p>Every item comes from an existing teaching unit. Answer order is shuffled; sessions distribute questions across systems and units where possible.</p></div><form id="mixedForm"><label>Question pool<select id="mixedGroup"><option value="all">All systems · '+bank.length+'</option>'+groupList.map(g=>'<option value="'+esc(g.name)+'">'+esc(g.name)+' · '+g.count+'</option>').join('')+'</select></label><label>Session length<select id="mixedSize">'+[10,20,30,50].map(n=>'<option value="'+n+'" '+(n===20?'selected':'')+'>'+n+' questions</option>').join('')+'</select></label><label>Learning mode<select id="mixedMode"><option value="study">Study · explain each answer</option><option value="exam">Exam · review after submission</option></select></label><div class="row"><button class="primary" type="submit">Start mixed practice →</button><p id="mixedEstimate" class="muted" role="status"></p></div></form></section><p class="muted">This session is kept in your current browser tab, separate from saved module scores and thyroid progress. No data leaves your device.</p>'+
 (session?'<section class="card section"><h2>Previous mixed session</h2><p>'+ (session.finished?'Completed session available.':session.items.filter(i=>i.answer!==null).length+' of '+session.items.length+' answered.')+'</p><button id="mixedResume">'+(session.finished?'View results':'Resume session')+' →</button></section>':'');
 const estimate=()=>{const g=$('mixedGroup').value,p=g==='all'?bank.length:groupList.find(x=>x.name===g).count;const n=Math.min(p,Number($('mixedSize').value));$('mixedEstimate').textContent=n+' actual questions · '+p+' eligible.'};
 $('mixedGroup').onchange=$('mixedSize').onchange=estimate;estimate();
 $('mixedForm').onsubmit=e=>{e.preventDefault();session=createMixedSession(bank,{group:$('mixedGroup').value,size:Number($('mixedSize').value),mode:$('mixedMode').value});save();draw();window.scrollTo(0,0)};
 if($('mixedResume'))$('mixedResume').onclick=()=>draw();
 }
 function result(){
 const s=mixedSummary(session,bank);
 page.innerHTML=head('MIXED PRACTICE · RESULT','See where to focus.',s.correct+' of '+s.total+' correct · '+s.answered+' answered · '+s.percent+'%.')+
 '<section class="card mixed-result"><div class="mixed-score"><span class="eyebrow">SESSION SCORE</span><strong>'+s.percent+'%</strong><p>'+s.correct+' correct · '+(s.total-s.answered)+' unanswered</p></div><div><h2>Performance by system</h2>'+s.groups.map(g=>'<div class="mixed-group-row"><div class="row"><strong>'+esc(g.name)+'</strong><span>'+g.correct+'/'+g.total+'</span></div><div class="bar"><span style="width:'+100*g.correct/g.total+'%"></span></div></div>').join('')+'</div></section><div class="row section">'+(s.correct<s.total?'<button id="mixedRetry" class="primary">Review missed or blank questions →</button>':'')+'<button id="mixedNew">Set up a new session</button></div><section class="section"><h2>Answer review</h2><div class="mixed-review-list">'+s.rows.map((r,i)=>'<details class="card mixed-review"><summary><span class="pill '+(r.outcome==='correct'?'mixed-ok':'mixed-needs')+'">'+esc(r.outcome)+'</span> <strong>'+ (i+1)+'. '+esc(r.q.question)+'</strong></summary><p class="muted">'+esc(r.q.title)+'</p><p><strong>Your answer:</strong> '+(r.answer===null?'Unanswered':esc(r.q.options[r.answer]))+'</p><p><strong>Best answer:</strong> '+esc(r.q.options[r.q.correct])+'</p><p>'+esc(r.q.why[r.q.correct])+'</p><a href="'+esc(r.q.review)+'" target="_blank" rel="noopener">Review linked lesson ↗</a></details>').join('')+'</div></section>';
 if($('mixedRetry'))$('mixedRetry').onclick=()=>{session=retryMixed(session,bank);save();draw();window.scrollTo(0,0)};
 $('mixedNew').onclick=()=>{setup();window.scrollTo(0,0)};
 }
 function draw(){
 if(!session){setup();return}if(session.finished){result();return}
 const item=session.items[session.index],q=lookup.get(item.id),study=session.mode==='study',revealed=study&&item.answer!==null,done=session.items.filter(i=>i.answer!==null).length;
 page.innerHTML=head('MIXED '+(study?'STUDY':'EXAM'),'Question '+(session.index+1)+' of '+session.items.length,(study?'Answer first; then read the explanation.':'Use the navigator to review answers before submitting.'))+
 '<div class="mixed-shell"><section class="card mixed-question"><div class="row"><span class="pill">'+esc(q.group)+'</span><small>'+done+'/'+session.items.length+' answered</small></div><div class="bar"><span style="width:'+100*done/session.items.length+'%"></span></div><h2>'+esc(q.question)+'</h2>'+item.order.map((o,i)=>'<button class="answer '+(revealed&&o===q.correct?'correct':revealed&&o===item.answer?'incorrect':o===item.answer?'selected':'')+'" data-choice="'+o+'" aria-pressed="'+(o===item.answer)+'" '+(revealed?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+esc(q.options[o])+'</button>').join('')+
 (revealed?'<div class="feedback" role="status"><h3>'+(item.answer===q.correct?'Correct':'Review the best answer')+'</h3><p>'+esc(q.why[item.answer])+'</p>'+(item.answer!==q.correct?'<p><strong>Best answer:</strong> '+esc(q.options[q.correct])+'. '+esc(q.why[q.correct])+'</p>':'')+'<details><summary>All option rationales</summary><ol type="A">'+item.order.map(o=>'<li>'+esc(q.why[o])+'</li>').join('')+'</ol></details><p><a href="'+esc(q.review)+'" target="_blank" rel="noopener">Review related lesson ↗</a></p></div>':'')+
 '<div class="row mixed-actions"><button id="mixedPrev" '+(session.index===0?'disabled':'')+'>← Previous</button><button id="mixedNext" class="primary" '+(study&&item.answer===null?'disabled':'')+'>'+(session.index===session.items.length-1?'Finish session':'Next question →')+'</button></div></section><aside class="card mixed-nav"><h2>Question navigator</h2><div class="exam-palette">'+session.items.map((i,j)=>'<button data-index="'+j+'" class="exam-index '+(i.answer!==null?'answered ':'')+(j===session.index?'current':'')+'" aria-label="Question '+(j+1)+', '+(i.answer===null?'unanswered':'answered')+'" '+(j===session.index?'aria-current="step"':'')+'>'+(j+1)+'</button>').join('')+'</div><button id="mixedFinish">Review &amp; submit</button><button id="mixedSetup">Save &amp; leave session</button><p class="muted">Session only · original module progress unchanged.</p></aside></div>';
 const go=i=>{session.index=i;save();draw();window.scrollTo(0,0)};
 page.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(revealed)return;item.answer=Number(b.dataset.choice);save();draw();if(study)$('mixedNext').focus({preventScroll:true});else page.querySelector('[data-choice="'+item.answer+'"]').focus({preventScroll:true})});
 page.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>go(Number(b.dataset.index)));$('mixedPrev').onclick=()=>go(session.index-1);
 function confirm(){page.innerHTML=head('FINAL REVIEW','Ready to submit?',done+' of '+session.items.length+' questions answered.')+'<section class="card"><p>Unanswered questions count as blank. You can revisit them before submitting.</p><div class="row"><button id="mixedBack">Return to questions</button><button id="mixedSubmit" class="primary">Submit and review results</button></div></section>';$('mixedBack').onclick=()=>draw();$('mixedSubmit').onclick=()=>{session.finished=true;save();result();window.scrollTo(0,0)};window.scrollTo(0,0)}
 $('mixedNext').onclick=()=>session.index===session.items.length-1?confirm():go(session.index+1);$('mixedFinish').onclick=confirm;$('mixedSetup').onclick=()=>{setup();window.scrollTo(0,0)};
 }
 if(session&&!session.finished)draw();else if(session?.finished)result();else setup();
}
