// Curated schematic-recall stations; not patient specimens or a secure exam.
// Only diagrams whose diagnostic architecture is recognizable without labels are used.
import {shuffled} from './progress.js';
const groups=[
 ['Covering epithelium',['epithelium/squamous','epithelium/cuboidal','epithelium/columnar','epithelium/pseudo']],
 ['Connective tissue',['connective/regular','connective/irregular','connective/white','connective/brown']],
 ['Skeletal tissues',['connective-cartilage/hyaline','connective-cartilage/elastic','connective-cartilage/fibro','connective-bone/osteon']],
 ['Muscle and nerve',['muscle/skeletal-long','muscle/cardiac-long','muscle/smooth-long','nervous/nerve-cross']],
 ['Skin appendages',['integument/hair','integument/pacini','integument-glands/apocrine','integument-glands/sebocyte']],
 ['Digestive organs',['digestive-small-intestine/duodenum','digestive-small-intestine/ileum','digestive-large-intestine/colon','digestive-large-intestine/appendix']],
 ['Glandular organs',['digestive-salivary/parotid','digestive-salivary/sublingual','digestive-pancreas/lobule','digestive-liver/lobule']],
 ['Respiratory architecture',['respiratory-airways/trachea','respiratory-airways/bronchus','respiratory-airways/bronchiole','respiratory-alveoli/acinus']],
 ['Vascular morphology',['cardiovascular-vessels/elastic','cardiovascular-vessels/muscular','cardiovascular-vessels/medium-vein','cardiovascular-vessels/valve']],
 ['Blood and lymphoid',['blood-lymph-node/architecture','blood-spleen/architecture','blood-thymus/lobules','blood-malt/palatine']],
 ['Urinary and male genital tract',['urinary-glomerulus/poles','urinary-tract/ureter','male-ducts/vas','male-testis/tubule']],
 ['Ovarian follicles',['female-ovary/primordial','female-ovary/primary','female-ovary/multilayer','female-ovary/early-antral']],
 ['Neural and sensory organs',['nervous-cerebellum/folium','nervous-spinal-cord/orientation','sensory-cochlea/corti','sensory-anterior-eye/layers']],
 ['Endocrine and reproductive glands',['endocrine-adrenal/overview','endocrine-pituitary/whole','female-placenta/terminal','female-mammary/tdlu']],
 ["Gastric architecture",["digestive-stomach/fundus","digestive-stomach/pylorus","digestive-stomach/wall","digestive-stomach/junction-es"]],
 ["Lingual papillae",["digestive-oral/filiform","digestive-oral/fungiform","digestive-oral/vallate","digestive-oral/foliate"]],
 ["Renal architecture",["urinary-kidney/cortex","urinary-kidney/ray","urinary-kidney/medulla","urinary-kidney/papilla"]],
 ["Nephron segments",["urinary-nephron/pct","urinary-nephron/dct","urinary-nephron/collecting","urinary-nephron/thin"]],
 ["Glomerular interfaces",["urinary-glomerulus/mesangium","urinary-glomerulus/barrier","urinary-glomerulus/pedicels","urinary-glomerulus/jga"]],
 ["Peripheral blood leukocytes",["blood-erythrocytes-granulocytes/neutrophil","blood-erythrocytes-granulocytes/eosinophil","blood-erythrocytes-granulocytes/basophil","blood-marrow/monocyte"]],
 ["Lymphoid microanatomy",["blood-thymus/hassall","blood-lymph-node/germinal","blood-lymph-node/hev-route","blood-spleen/red-pulp"]],
 ["Male excurrent ducts",["male-ducts/recti","male-ducts/rete","male-ducts/efferent","male-ducts/epididymis"]],
 ["Male accessory organs",["male-glands/vesicle","male-glands/acini","male-glands/cowper","male-glands/trabeculae"]],
 ["Ovarian cycle",["female-ovarian-cycle/rupture","female-ovarian-cycle/hemorrhagicum","female-ovarian-cycle/luteal-architecture","female-ovarian-cycle/albicans"]],
 ["Uterine tube regions",["female-uterine-tube/fimbriae","female-uterine-tube/ampulla","female-uterine-tube/isthmus","female-uterine-tube/intramural"]],
 ["Endometrial states",["female-uterus/proliferative","female-uterus/vacuoles","female-uterus/midsecretory","female-uterus/menstrual"]],
 ["Cervix and vagina",["female-cervix-vagina/orientation","female-cervix-vagina/crypts","female-cervix-vagina/junction","female-cervix-vagina/vagwall"]],
 ["Musculoskeletal interfaces",["musculoskeletal-joint/joint","musculoskeletal-joint/meniscus","musculoskeletal-joint/enthesis","musculoskeletal-joint/bursa"]]
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function blindSVG(svg){
 if(!/^<svg\b/i.test(svg))throw Error('Unsupported visual station');
 // Remove text, metadata and accessible labels. Leader lines remain as pointers;
 // no hidden answer labels, tooltips, original SVG title or aria-label remain.
 return svg.replace(/<(?:text|title|desc|metadata|foreignObject)\b[^>]*>[\s\S]*?<\/(?:text|title|desc|metadata|foreignObject)\s*>/gi,'').replace(/\s(?:aria-label|aria-labelledby|aria-describedby|title|data-[\w-]+)=(?:"[^"]*"|'[^']*')/gi,'').replace(/<svg\b([^>]*)>/i,(_,attrs)=>'<svg'+attrs.replace(/\srole=(?:"[^"]*"|'[^']*')/gi,'')+' role="img" aria-label="Unlabelled teaching diagram">');
}
export function buildSpotterBank(modules){
 const lookup=new Map(modules.map(m=>[m.id,m])),bank=[];
 for(const [group,ids] of groups){
  const entries=ids.map(id=>{const [mid,pid]=id.split('/'),m=lookup.get(mid),p=m?.patterns.find(p=>p.id===pid);if(!p)throw Error('Missing spotter station '+id);return{id,m,p,answerTitle:id==='cardiovascular-vessels/medium-vein'?'Muscular artery compared with medium vein':p.title}});
  for(const {id,m,p,answerTitle} of entries)bank.push({id,group,title:answerTitle,options:entries.map(e=>e.answerTitle),correct:entries.findIndex(e=>e.id===id),picture:blindSVG(m.graphic(p.id)),labelled:m.graphic(p.id),points:p.points,trap:p.trap,review:'#atlas/'+id,source:p.url,specimen:p.specimen});
 }
 return bank;
}
export function createSpotterSession(bank,{group='all',size=12,mode='study'}={},random=Math.random){
 if(!Number.isInteger(size)||size<1||size>bank.length||!['study','exam'].includes(mode))throw Error('Invalid settings');
 const pool=bank.filter(q=>group==='all'||q.group===group);if(!pool.length)throw Error('No stations');
 const queues=shuffled([...new Set(pool.map(q=>q.group))],random).map(g=>shuffled(pool.filter(q=>q.group===g),random)),selected=[];
 while(selected.length<Math.min(size,pool.length))for(const q of queues){if(selected.length>=Math.min(size,pool.length))break;if(q.length)selected.push(q.shift())}
 return {v:1,group,mode,index:0,finished:false,items:shuffled(selected,random).map(q=>({id:q.id,order:shuffled([0,1,2,3],random),answer:null}))};
}
export function validSpotterSession(s,bank){
 if(!s||s.v!==1||!['study','exam'].includes(s.mode)||typeof s.group!=='string'||typeof s.finished!=='boolean'||!Array.isArray(s.items)||!s.items.length||s.items.length>bank.length||!Number.isInteger(s.index)||s.index<0||s.index>=s.items.length)return false;
 const map=new Map(bank.map(q=>[q.id,q]));
 return new Set(s.items.map(i=>i?.id)).size===s.items.length&&s.items.every(i=>map.has(i?.id)&&(s.group==='all'||map.get(i.id).group===s.group)&&Array.isArray(i.order)&&i.order.length===4&&[0,1,2,3].every(n=>i.order.includes(n))&&(i.answer===null||Number.isInteger(i.answer)&&i.answer>=0&&i.answer<4));
}
export function scoreSpotter(s,bank){if(!validSpotterSession(s,bank))throw Error('Invalid session');const map=new Map(bank.map(q=>[q.id,q]));let rows=s.items.map(i=>({...i,q:map.get(i.id),correct:i.answer===map.get(i.id).correct}));return{rows,correct:rows.filter(r=>r.correct).length,total:rows.length,blank:rows.filter(r=>r.answer===null).length}}
export function retrySpotter(s,bank,random=Math.random){let rows=scoreSpotter(s,bank).rows.filter(r=>!r.correct);if(!rows.length)return null;return{v:1,group:s.group,mode:'study',index:0,finished:false,items:shuffled(rows,random).map(r=>({id:r.id,order:shuffled([0,1,2,3],random),answer:null}))}}
const storageKey='histolab.spotter.v1';
export function renderVisualSpotter(page,bank){
 const $=id=>page.querySelector('#'+id),lookup=new Map(bank.map(q=>[q.id,q])),groups=[...new Set(bank.map(q=>q.group))];
 let session=null;try{let s=JSON.parse(sessionStorage.getItem(storageKey));if(validSpotterSession(s,bank))session=s}catch{}
 const save=()=>{try{if(session)sessionStorage.setItem(storageKey,JSON.stringify(session))}catch{}};
 const head=(k,t,d)=>'<a class="back-link" href="#atlas">← Atlas catalogue</a><div class="eyebrow">'+esc(k)+'</div><h1>'+esc(t)+'</h1><p class="lead">'+esc(d)+'</p>';
 const goTop=()=>window.scrollTo(0,0);
 function setup(){
 page.innerHTML=head('VISUAL SPOTTER · SCHEMATIC RECALL','Identify before you reveal.','A practical-style exercise using selected original diagrams with their labels removed. These are not stained patient samples.')+'<p><a href="#atlas/micrographs">Try real gastric H&amp;E →</a> · <a href="#atlas/micrographs/intestine">Small intestinal microscopy →</a> · <a href="#atlas/micrographs/large-intestine">Colon &amp; appendix microscopy →</a> · <a href="#atlas/workbook">Printable blind workbook →</a></p><section class="card mixed-setup"><div><span class="pill">CURATED VISUAL BANK</span><h2>'+bank.length+' unlabelled stations</h2><p>Pick a focused practical group or mix all groups. For a comprehensive exam, choose all eligible stations. The answer options remain matched to each station’s own group. Study mode reveals the labelled diagram, identification points and authentic specimen after each answer. Exam mode hides the answers until submission.</p></div><form id="spotForm"><label>Visual pool<select id="spotGroup"><option value="all">All tissues</option>'+groups.map(g=>'<option value="'+esc(g)+'">'+esc(g)+' · '+bank.filter(q=>q.group===g).length+'</option>').join('')+'</select></label><label>Station count<select id="spotSize"><option>4</option><option>12</option><option>20</option><option>40</option><option>60</option><option value="'+bank.length+'">All eligible stations</option></select></label><label>Mode<select id="spotMode"><option value="study">Study · immediate feedback</option><option value="exam">Exam · deferred feedback</option></select></label><p id="spotEstimate" class="muted"></p><button class="primary">Start visual spotter</button></form></section>'+(session?'<section class="card section"><h2>Previous session</h2><p>'+(session.finished?'Completed session available.':session.items.filter(i=>i.answer!==null).length+' of '+session.items.length+' answered.')+'</p><button id="spotResume">'+(session.finished?'View results':'Resume session')+' →</button></section>':'');
 const estimate=()=>{let pool=bank.filter(q=>$('spotGroup').value==='all'||q.group===$('spotGroup').value).length;$('spotEstimate').textContent=Math.min(pool,Number($('spotSize').value))+' actual stations · '+pool+' eligible'};
 $('spotSize').value='12';$('spotSize').onchange=$('spotGroup').onchange=estimate;estimate();
 $('spotForm').onsubmit=e=>{e.preventDefault();session=createSpotterSession(bank,{group:$('spotGroup').value,size:Number($('spotSize').value),mode:$('spotMode').value});save();draw();goTop()};
 if($('spotResume'))$('spotResume').onclick=()=>{draw();goTop()};
 }
 const feedback=(q,item)=>'<div class="feedback"><h3>'+(item.answer===q.correct?'Correct identification':item.answer===null?'Unanswered':'Review this identification')+'</h3><h3>'+esc(q.title)+'</h3><div class="spotter-image">'+q.labelled+'</div><h4>Identification points</h4><ul>'+q.points.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p><strong>Interpretation trap:</strong> '+esc(q.trap)+'</p><div class="row"><a href="'+esc(q.review)+'">Open atlas lesson →</a><a href="'+esc(q.source)+'" target="_blank" rel="noopener">'+esc(q.specimen)+' ↗</a></div></div>';
 function results(){
 const r=scoreSpotter(session,bank);page.innerHTML=head('VISUAL SPOTTER · RESULTS','Review the evidence.',r.correct+' of '+r.total+' correct · '+r.blank+' unanswered.')+'<section class="card"><div class="big">'+Math.round(100*r.correct/r.total)+'%</div><p>Results are saved for this browser tab only. Module study records are unchanged.</p><div class="row">'+(r.correct<r.total?'<button class="primary" id="spotRetry">Retry missed or blank</button>':'')+'<button id="spotNew">New session</button></div></section><section class="section"><h2>Station review</h2>'+r.rows.map((i,n)=>'<details class="card section"><summary>'+Number(n+1)+'. '+(i.correct?'Correct':'Review')+' · '+esc(i.q.title)+'</summary>'+feedback(i.q,i)+'</details>').join('')+'</section>';
 if($('spotRetry'))$('spotRetry').onclick=()=>{session=retrySpotter(session,bank);save();draw();goTop()};$('spotNew').onclick=()=>{setup();goTop()};
 }
 function draw(){if(!session){setup();return}if(session.finished){results();return}
 const i=session.items[session.index],q=lookup.get(i.id),study=session.mode==='study',reveal=study&&i.answer!==null,done=session.items.filter(x=>x.answer!==null).length;
 page.innerHTML=head('VISUAL '+(study?'STUDY':'EXAM'),'Station '+(session.index+1)+' of '+session.items.length,'Identify the illustrated tissue or structure by its architecture.')+'<div class="mixed-shell"><section class="card mixed-question"><div class="row"><span class="pill">UNLABELLED SCHEMATIC</span><small>'+done+'/'+session.items.length+' answered</small></div><div class="bar"><span style="width:'+100*done/session.items.length+'%"></span></div><div class="spotter-image" id="spotBlind">'+q.picture+'</div><h2>What is the best identification?</h2>'+i.order.map((o,n)=>'<button class="answer '+(reveal&&o===q.correct?'correct':reveal&&o===i.answer?'incorrect':'')+'" data-spot-answer="'+o+'" aria-pressed="'+(i.answer===o)+'" '+(reveal?'disabled':'')+'>'+String.fromCharCode(65+n)+'. '+esc(q.options[o])+'</button>').join('')+(reveal?feedback(q,i):'')+'<div class="row mixed-actions"><button id="spotPrev" '+(session.index===0?'disabled':'')+'>← Previous</button><button id="spotNext" class="primary">'+(session.index===session.items.length-1?'Finish session':'Next station →')+'</button></div></section><aside class="card mixed-nav"><h2>Station navigator</h2><div class="exam-palette">'+session.items.map((x,n)=>'<button data-spot-index="'+n+'" aria-label="Station '+(n+1)+(x.answer!==null?', answered':'')+'" aria-current="'+(session.index===n?'step':'false')+'" class="'+(x.answer!==null?'answered':'')+'">'+(n+1)+'</button>').join('')+'</div><div class="row"><button id="spotFinish">Finish & review</button><button id="spotSetup">Session setup</button></div></aside></div>';
 const go=n=>{session.index=n;save();draw();goTop()};
 page.querySelectorAll('[data-spot-answer]').forEach(b=>b.onclick=()=>{if(reveal)return;i.answer=Number(b.dataset.spotAnswer);save();draw();(study?$('spotNext'):page.querySelector('[data-spot-answer="'+i.answer+'"]')).focus({preventScroll:true})});
 page.querySelectorAll('[data-spot-index]').forEach(b=>b.onclick=()=>go(Number(b.dataset.spotIndex)));$('spotPrev').onclick=()=>go(session.index-1);
 const confirm=()=>{page.innerHTML=head('FINAL REVIEW','Submit this visual session?',done+' of '+session.items.length+' stations answered.')+'<section class="card"><p>Unanswered stations are counted as blank.</p><div class="row"><button id="spotBack">Return to stations</button><button id="spotSubmit" class="primary">Submit & review results</button></div></section>';$('spotBack').onclick=draw;$('spotSubmit').onclick=()=>{session.finished=true;save();results();goTop()}};
 $('spotNext').onclick=()=>session.index===session.items.length-1?confirm():go(session.index+1);$('spotFinish').onclick=confirm;$('spotSetup').onclick=()=>{setup();goTop()};
 }
 setup();
}
