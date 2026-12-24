// Source-backed guided sequences built from existing reviewed learning resources.
// Existing progress records are read, not modified or duplicated.
export const studyPaths=[
 {id:'foundation',title:'Normal thyroid foundations',badge:'START HERE',summary:'Recognize the follicle, distinguish its wall from colloid and compare endocrine tissue architecture.',minutes:14,steps:[
  {id:'unit',kind:'Read',title:'Recognize normal thyroid',action:'Read the architectural unit, then mark it reviewed.',href:'#learn/architecture',minutes:5,track:{kind:'unit',id:'architecture'}},
  {id:'visual',kind:'Inspect',title:'Explore the cutaway and H&E',action:'Trace the epithelial ring and extracellular reservoir, then open the linked real micrograph.',href:'#slide/3d',minutes:4},
  {id:'diagram',kind:'Map',title:'Review the architecture concept map',action:'Connect follicular cells, C cells, stroma and blood vessels.',href:'#mind/architecture',minutes:2,track:{kind:'map',id:'architecture'}},
  {id:'quiz',kind:'Retrieve',title:'Four focused architecture questions',action:'Answer without opening notes; reveal the option rationales.',href:'#quiz/path/foundation',minutes:3,track:{kind:'questions',ids:['t01','t07','t38','t57']}}
 ]},
 {id:'function',title:'From microanatomy to hormone release',badge:'MECHANISM',summary:'Follow apical/basal polarity, organification, retrieval and controlled export across cellular compartments.',minutes:22,steps:[
  {id:'unit',kind:'Read',title:'Structure meets function',action:'Establish the apical and basal pathways before following the cargo.',href:'#learn/polarity',minutes:6,track:{kind:'unit',id:'polarity'}},
  {id:'visual',kind:'Inspect',title:'Follow the hormone-transport graphic',action:'Use the six stages; contrast iodide entry with thyroid hormone efflux.',href:'#slide/transport-motion',minutes:5},
  {id:'diagram',kind:'Map',title:'Study the sorting flowchart',action:'Compare lysosomal degradation with experimentally demonstrated intact Tg routes.',href:'#mind/atlas/tg-sorting',minutes:4,track:{kind:'diagram',id:'tg-sorting'}},
  {id:'quiz',kind:'Retrieve',title:'Six mechanism questions',action:'Apply the compartments and evidence limitations rather than memorizing arrows.',href:'#quiz/path/function',minutes:7,track:{kind:'questions',ids:['t12','t42','t51','t61','t67','t69']}}
 ]},
 {id:'clinical',title:'Clinical morphology and evidence',badge:'PRACTICAL',summary:'Identify architecture, interpret lineage stains and distinguish an uncertain interface from unequivocal invasion.',minutes:25,steps:[
  {id:'unit',kind:'Read',title:'Neoplasia and diagnostic reasoning',action:'Review morphologic patterns and the limitations of cytology.',href:'#learn/neoplasia',minutes:7,track:{kind:'unit',id:'neoplasia'}},
  {id:'visual',kind:'Inspect',title:'Read the tumor interface',action:'Compare serial planes in the four hypothetical interface stations.',href:'#slide/interface-lab',minutes:5},
  {id:'case',kind:'Apply',title:'A solid nest at the thyroid margin',action:'Work through the case and distinguish evidence of lineage from behavior.',href:'#quiz/cases/intrathyroid-parathyroid',minutes:6,track:{kind:'case',id:'intrathyroid-parathyroid'}},
  {id:'quiz',kind:'Retrieve',title:'Six diagnostic reasoning questions',action:'Test sampling, immunostains and pathology interpretation.',href:'#quiz/path/clinical',minutes:7,track:{kind:'questions',ids:['t25','t39','t45','t70','t72','t73']}}
 ]},
 {id:'development',title:'Development and lineage',badge:'EMBRYOLOGY',summary:'Connect origin, folliculogenesis and ectopic tissue localization to the mature microscopic arrangement.',minutes:18,steps:[
  {id:'unit',kind:'Read',title:'Developmental histology and lineage',action:'Separate human developmental observations from model-organism lineage evidence.',href:'#learn/development',minutes:6,track:{kind:'unit',id:'development'}},
  {id:'diagram',kind:'Map',title:'Visualize thyroid development',action:'Follow the developmental sequence, thyroid migration and lineage caveats.',href:'#mind/atlas/development',minutes:3,track:{kind:'diagram',id:'development'}},
  {id:'case',kind:'Apply',title:'A thyroid pattern in an unexpected place',action:'Use the location and histological findings to evaluate the fictional case.',href:'#quiz/cases/ectopic-follicles',minutes:5,track:{kind:'case',id:'ectopic-follicles'}},
  {id:'quiz',kind:'Retrieve',title:'Four developmental questions',action:'Test germ-layer evidence, maturation, function and ectopic localization.',href:'#quiz/path/development',minutes:4,track:{kind:'questions',ids:['t47','t48','t49','t50']}}
 ]}
];
export function findStudyPath(id){return studyPaths.find(p=>p.id===id)}
export function stepProgress(step,state={}){
 const t=step.track;
 if(!t)return {tracked:false,done:false,label:'Self-guided'};
 if(t.kind==='questions'){
  const total=t.ids.length,attempted=t.ids.filter(id=>(state.questionProgress?.[id]?.attempts||0)>0).length;
  const correct=t.ids.filter(id=>state.questionProgress?.[id]?.lastCorrect===true).length;
  return {tracked:true,done:attempted===total,label:attempted+'/'+total+' attempted · '+correct+'/'+total+' latest correct'};
 }
 const done=t.kind==='unit'?state.unitsReviewed?.includes(t.id):t.kind==='map'?state.mapsDone?.includes(t.id):t.kind==='diagram'?state.diagramsReviewed?.includes(t.id):t.kind==='case'?!!state.casesCompleted?.[t.id]:false;
 return {tracked:true,done:!!done,label:done?'Recorded ✓':'Not yet recorded'};
}
export function pathProgress(path,state={}){
 const steps=path.steps.map(s=>({...s,progress:stepProgress(s,state)}));
 const tracked=steps.filter(s=>s.progress.tracked),complete=tracked.filter(s=>s.progress.done).length;
 return {steps,complete,total:tracked.length,untracked:steps.length-tracked.length,next:tracked.find(s=>!s.progress.done)||null};
}
export function pathQuestions(path,allQuestions){let q=path?.steps.find(s=>s.track?.kind==='questions')?.track.ids||[];return q.map(id=>allQuestions.find(row=>row[0]===id)).filter(Boolean);}
