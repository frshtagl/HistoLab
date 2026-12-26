import {atlasSections,atlasModules,findAtlasModule} from './atlas-catalogue.js';
import {epitheliumGraphic} from './modules/epithelium-graphics.js';
import {skinGraphic} from './modules/skin-graphics.js';
import {stomachGraphic} from './modules/stomach-graphics.js';
import {salivaryGraphic} from './modules/salivary-graphics.js';
import {airwayGraphic} from './modules/airway-graphics.js';
import {bloodGraphic} from './modules/blood-graphics.js';
import {testisGraphic} from './modules/testis-graphics.js';
import {ovaryGraphic} from './modules/ovary-graphics.js';
import {kidneyGraphic} from './modules/kidney-graphics.js';
import {vesselGraphic} from './modules/vessel-graphics.js';
import {nervousGraphic} from './modules/nervous-graphics.js';
import {muscleGraphic} from './modules/muscle-graphics.js';
import {connectiveGraphic} from './modules/connective-graphics.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=(url,title)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(title)+' ↗</a>';
const head=(k,t,d)=>'<div class="eyebrow">'+esc(k)+'</div><h1>'+esc(t)+'</h1><p class="lead">'+esc(d)+'</p>';
const $=s=>document.querySelector(s);
export function atlasHome(page,stats){
 const available=atlasModules.length+1;
 page.innerHTML='<div class="atlas-hero card"><div><span class="pill">HUMAN HISTOLOGY · ATLAS</span><h1>See the body.<br>Understand the tissue.</h1><p class="lead">A growing visual learning atlas, from the four basic tissues to the human organ systems.</p><div class="row"><a class="primary-link" href="#atlas/practice">Start mixed practice →</a><a class="primary-link secondary-link" href="#atlas/spotter">Visual spotter →</a><a class="primary-link secondary-link" href="#atlas/compare">Compare tissues →</a><a class="primary-link secondary-link" href="#atlas/listen">Visual listening tours →</a><a class="primary-link secondary-link" href="#atlas/epithelium">Explore epithelium →</a><a class="primary-link secondary-link" href="#atlas/connective">Connective tissue →</a><a class="primary-link secondary-link" href="#atlas/muscle">Muscle tissue →</a><a class="primary-link secondary-link" href="#atlas/nervous">Nervous tissue →</a><a class="primary-link secondary-link" href="#learn">Open thyroid studio →</a></div><p class="muted">Only available modules contain lessons. Planned modules are the roadmap, not completed content.</p></div><div class="atlas-hero-visual">'+epitheliumGraphic('pseudo')+'<img src="assets/3d/follicle.jpg" alt="Original 3D thyroid follicle cutaway"><span>Original schematics · actual specimens linked in the lessons</span></div></div>'+
 '<div class="grid three dashboard-stats"><section class="card"><span class="eyebrow">TEACHING UNITS</span><div class="big">'+available+'</div><small>Across basic tissues and organs</small></section><section class="card"><span class="eyebrow">TOTAL PRACTICE QUESTIONS</span><div class="big">'+(stats.questions+atlasModules.reduce((n,m)=>n+m.questions.length,0))+'</div><a href="#atlas/practice">Practice across the atlas →</a></section><section class="card"><span class="eyebrow">ATLAS VISUAL PATTERNS</span><div class="big">'+atlasModules.reduce((n,m)=>n+m.patterns.length,0)+'</div><a href="#atlas/epithelium">Start core classification →</a></section></div>'+
 atlasSections.map(section=>'<section class="section"><div class="section-heading"><div><h2>'+esc(section.title)+'</h2><p class="muted">'+esc(section.description)+'</p></div></div><div class="atlas-catalogue-grid">'+section.items.map(item=>item.status==='available'?'<a class="card atlas-module available" href="'+item.href+'"><span class="pill">AVAILABLE</span>'+(item.id==='epithelium'?epitheliumGraphic('columnar'):item.id==='connective'?connectiveGraphic('loose'):item.id==='muscle'?muscleGraphic('cardiac-long'):item.id==='nervous'?nervousGraphic('cord'):item.id==='integument'?skinGraphic('thin'):item.id==='digestive'?stomachGraphic('fundus'):item.id==='accessory-digestive'?salivaryGraphic('submandibular'):item.id==='respiratory'?airwayGraphic('trachea'):item.id==='cardiovascular'?vesselGraphic('elastic'):item.id==='blood-immune'?bloodGraphic('neutrophil'):item.id==='urinary'?kidneyGraphic('architecture'):item.id==='male'?testisGraphic('lobule'):item.id==='female'?ovaryGraphic('architecture'):(item.id==='thyroid'?'<img src="assets/low.jpg" alt="Authentic thyroid H&E field">':(findAtlasModule(item.href.split('/')[1])?.graphic(findAtlasModule(item.href.split('/')[1]).patterns[0].id)||'')))+'<h3>'+esc(item.title)+'</h3><p>'+esc(item.desc)+'</p><span class="atlas-module-link">Open module →</span></a>':'<article class="card atlas-module planned"><span class="pill">PLANNED</span><h3>'+esc(item.title)+'</h3><p>'+esc(item.desc)+'</p></article>').join('')+'</div></section>').join('')+
 '<section class="card section"><h2>Explore individual teaching units</h2><div class="row atlas-module-nav">'+atlasModules.map(m=>'<a href="#atlas/'+esc(m.id)+'">'+esc(m.title)+' →</a>').join('')+'</div></section>'+
 '<p class="muted section">Private textbook resources remain in the authorized thyroid studio. The public-safe edition contains original and separately licensed assets only.</p>';
}
export function renderAtlasModule(page,moduleId,sectionId,state,save,setDispose){
 const m=findAtlasModule(moduleId);if(!m){page.innerHTML=head('ATLAS','Module not available yet','Only modules marked available have complete teaching material.')+'<a class="primary-link" href="#atlas">Return to atlas →</a>';return}
 const getRecord=()=>state.atlasProgress?.[m.id]||{reviewed:[],attempts:0,best:0,last:0};
 const ensure=()=>{state.atlasProgress??={};state.atlasProgress[m.id]??={reviewed:[],attempts:0,best:0,last:0};return state.atlasProgress[m.id]};
 const back='<a href="#atlas" class="back-link">← Atlas catalogue</a>';
 const tabs=active=>'<div class="row atlas-module-nav"><a href="#atlas/'+m.id+'" '+(active==='read'?'aria-current="page"':'')+'>Read & identify</a><a href="#atlas/'+m.id+'/quiz" '+(active==='quiz'?'aria-current="page"':'')+'>Practice questions</a><a href="#atlas/listen/'+esc(m.id)+'">Listen to this unit →</a><a href="#atlas/compare/'+esc(m.id)+'/'+esc(m.patterns[0].id)+'">Compare tissues →</a>'+(m.related||[]).map(([label,link])=>'<a href="'+esc(link)+'">'+esc(label)+' →</a>').join('')+'<a href="#learn">Thyroid studio →</a></div>';
 if(sectionId==='quiz'){
  let index=0,score=0,answered=null;
  function show(){
   if(index===m.questions.length){
    const record=ensure();record.attempts++;record.last=score;record.best=Math.max(record.best,score);save();
    page.innerHTML=back+head(m.quizLabel+' · RESULT','Practice complete.',score+' of '+m.questions.length+' questions correct.')+tabs('quiz')+'<section class="card"><div class="big">'+score+'/'+m.questions.length+'</div><p>Best: '+record.best+'/'+m.questions.length+' · '+record.attempts+' completed attempts. Saved locally.</p><div class="row"><button class="primary" id="atlasQuizRetry">Try again</button><a href="#atlas/'+m.id+'">Review patterns →</a></div></section>';
    $('#atlasQuizRetry').onclick=()=>{index=0;score=0;answered=null;show()};return;
   }
   const q=m.questions[index];
   page.innerHTML=back+head(m.quizLabel+' · PRACTICE','Check your identification.', 'Question '+(index+1)+' of '+m.questions.length+' · Score '+score)+tabs('quiz')+'<section class="card atlas-quiz"><div class="bar"><span style="width:'+100*index/m.questions.length+'%"></span></div><h2 class="section">'+esc(q.q)+'</h2>'+q.options.map((o,i)=>'<button class="answer '+(answered!==null&&i===q.correct?'correct':i===answered?'incorrect':'')+'" data-atlas-answer="'+i+'" '+(answered!==null?'disabled':'')+'>'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join('')+(answered===null?'':'<div class="feedback" role="status"><h3>'+(answered===q.correct?'Correct':'Reconsider the tissue evidence')+'</h3><p>'+esc(q.why[answered])+'</p>'+(answered!==q.correct?'<p><strong>Best answer:</strong> '+esc(q.why[q.correct])+'</p>':'')+'<details><summary>All option rationales</summary><ol type="A">'+q.why.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details><p><a href="#atlas/'+m.id+'/'+q.pattern+'" target="_blank" rel="noopener">Related pattern ↗</a></p></div><button class="primary section" id="atlasQuizNext">'+(index===m.questions.length-1?'See result':'Next question →')+'</button>')+'</section>';
   document.querySelectorAll('[data-atlas-answer]').forEach(b=>b.onclick=()=>{if(answered!==null)return;answered=Number(b.dataset.atlasAnswer);if(answered===q.correct)score++;show();$('#atlasQuizNext').focus({preventScroll:true})});
   if($('#atlasQuizNext'))$('#atlasQuizNext').onclick=()=>{index++;answered=null;show()};
  }show();return;
 }
 let pattern=m.patterns.find(p=>p.id===sectionId)||m.patterns[0];
 const rec=getRecord();
 page.innerHTML=back+head(m.group+' · '+m.stage,m.title,m.description)+tabs('read')+
 '<section class="card module-intro"><span class="eyebrow">'+esc(m.unit)+'</span><h2>Learning objectives</h2><ul>'+m.objectives.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="bar"><span style="width:'+100*rec.reviewed.length/m.patterns.length+'%"></span></div><p class="muted">'+rec.reviewed.length+' of '+m.patterns.length+' patterns reviewed on this device.</p></section>'+
 '<section class="section"><h2>Core reading · '+esc(m.title)+'</h2><div class="atlas-reading-grid">'+m.reading.map(([title,text])=>'<article class="card"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p></article>').join('')+'</div></section>'+
 '<section class="card section"><div class="row"><span class="pill">EDITABLE PLANTUML</span><h2>'+esc(m.diagram.title)+'</h2></div><div class="atlas-flowchart"><img src="'+esc(m.diagram.file)+'" alt="'+esc(m.diagram.alt)+'"></div><div class="row"><a href="'+esc(m.diagram.file)+'" target="_blank" rel="noopener">View full SVG ↗</a><a href="'+esc(m.diagram.source)+'" download>Download PlantUML source ↓</a></div></section>'+
 (m.models?'<section class="card section" id="atlas-3d-models"><span class="pill">ORIGINAL BLENDER CUTAWAYS</span><h2>'+esc(m.models.title)+'</h2><p class="muted">'+esc(m.models.note)+'</p><div class="atlas-model-grid">'+m.models.items.map(v=>'<figure class="atlas-model"><a href="'+esc(v.file)+'" target="_blank" rel="noopener"><img loading="lazy" width="800" height="680" src="'+esc(v.file)+'" alt="'+esc(v.alt)+'"></a><figcaption><h3>'+esc(v.title)+'</h3><p>'+esc(v.caption)+'</p><a href="#atlas/'+esc(m.id)+'/'+esc(v.pattern)+'">Open identification station →</a></figcaption></figure>').join('')+'</div></section>':'')+
 '<section class="section" id="epi-patterns"><h2>'+esc(m.patternsLabel)+'</h2><p class="muted">'+esc(m.patternNote)+'</p><div class="epi-picker">'+m.patterns.map(p=>'<button class="epi-tab" data-epi="'+p.id+'" aria-pressed="'+(pattern.id===p.id)+'">'+m.graphic(p.id)+'<span>'+esc(p.title)+'</span><small>'+esc(p.tag)+(rec.reviewed.includes(p.id)?' · Reviewed ✓':'')+'</small></button>').join('')+'</div><section class="card section epi-detail" id="epiDetail"></section></section>'+
 '<section class="card section"><h2>Sources and scope</h2><div class="reading-links">'+m.sources.map(([title,url])=>href(url,title)).join('')+'</div><p class="muted">The linked specimen viewers are institution-hosted and may reveal the tissue identity; they are guided observation resources, not a secured exam.'+(m.next.length?' Additional units planned: '+m.next.map(esc).join('; ')+'.':'')+'</p><a class="primary-link" href="#atlas/'+m.id+'/quiz">'+m.questions.length+'-question practice →</a></section>';
 let utterance=null,readToken=0;
 const synth=window.speechSynthesis;
 const voice=()=>synth&&window.SpeechSynthesisUtterance?synth.getVoices().find(v=>v.localService&&/^en(?:[-_]|$)/i.test(v.lang)):null;
 const stop=()=>{readToken++;if(utterance&&synth)synth.cancel();utterance=null};
 let refresh=()=>{const btn=$('#epiSpeak');if(btn)btn.disabled=!voice()};
 function draw(){
  stop();const p=pattern;
  $('#epiDetail').innerHTML='<div class="epi-large">'+m.graphic(p.id)+'<p class="muted">'+esc(m.graphicCaption)+'</p></div><div><span class="eyebrow">'+esc(p.tag)+'</span><h2>'+esc(p.title)+'</h2><p>'+esc(p.role)+'</p><p><strong>Typical sites:</strong> '+esc(p.sites)+'</p><h3>Identification points</h3><ul>'+p.points.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="feedback"><strong>Interpretation trap</strong><p>'+esc(p.trap)+'</p></div><p><strong>Authentic specimen:</strong> '+href(p.url,p.specimen)+'</p><p><a href="#atlas/compare/'+esc(m.id)+'/'+esc(p.id)+'">Compare this station →</a></p><div class="row"><button id="epiSpeak">Read ID points aloud</button><button id="epiStop" disabled>Stop</button><button id="epiReviewed">'+(getRecord().reviewed.includes(p.id)?'Reviewed ✓':'Mark pattern reviewed')+'</button></div><p id="epiSpeechStatus" class="muted" role="status">Text always available; local English voice required for read-aloud.</p></div>';
  refresh();$('#epiSpeak').onclick=()=>{stop();const v=voice();if(!v)return;let mine=++readToken;utterance=new SpeechSynthesisUtterance([p.title,p.role,'Identification points',...p.points,'Interpretation trap',p.trap].join('. '));utterance.voice=v;utterance.onend=utterance.onerror=()=>{if(mine===readToken&&$('#epiSpeak')){$('#epiSpeak').disabled=!voice();$('#epiStop').disabled=true;$('#epiSpeechStatus').textContent='Read-aloud ended.'}};$('#epiSpeak').disabled=true;$('#epiStop').disabled=false;$('#epiSpeechStatus').textContent='Reading on this device.';synth.speak(utterance)};
  $('#epiStop').onclick=()=>{stop();refresh();$('#epiStop').disabled=true;$('#epiSpeechStatus').textContent='Stopped.'};
  $('#epiReviewed').onclick=()=>{const r=ensure();if(!r.reviewed.includes(p.id))r.reviewed.push(p.id);save();$('#epiReviewed').textContent='Reviewed ✓';const t=document.querySelector('[data-epi="'+p.id+'"] small');if(!t.textContent.includes('Reviewed'))t.textContent+=' · Reviewed ✓';$('.module-intro .bar span').style.width=100*r.reviewed.length/m.patterns.length+'%';$('.module-intro p.muted').textContent=r.reviewed.length+' of '+m.patterns.length+' patterns reviewed on this device.'};
  document.querySelectorAll('[data-epi]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.epi===p.id)));
 }
 document.querySelectorAll('[data-epi]').forEach(b=>b.onclick=()=>{pattern=m.patterns.find(p=>p.id===b.dataset.epi);draw();$('#epiDetail').scrollIntoView({block:'nearest'})});
 if(synth)synth.addEventListener('voiceschanged',refresh);
 setDispose(()=>{stop();if(synth)synth.removeEventListener('voiceschanged',refresh)});
 draw();
 if(sectionId&&m.patterns.some(p=>p.id===sectionId))requestAnimationFrame(()=>$('#epi-patterns')?.scrollIntoView({block:'start'}));
}
