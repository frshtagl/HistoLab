import {atlasModules} from './atlas-catalogue.js';
import {tgComparison} from './tg-retention.js';
import {fetalStages} from './fetal-follicle.js';
import {emStations} from './em-atlas.js';
import {studyPaths} from './study-paths.js';
// Local search index. Source content only: never indexes learner records,
// tutor conversations, answer keys, quiz options or case outcomes.
export function normalizeStudyText(value){
 return String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
}
const categories=['Atlas modules','Reading','Diagrams','Textbook figures','Microscopy','3D and motion','Comparisons','Listening','MCQs','Cases','Sources'];
export const studyCategories=categories;
export function buildStudyIndex(c){
 const rows=[];
 const add=(id,category,title,context,preview,terms,href,external=false)=>{
  rows.push({id,category,title,context,preview,href,external,fields:[normalizeStudyText(title),normalizeStudyText(context),normalizeStudyText(preview),normalizeStudyText(terms)]});
 };
 atlasModules.forEach(m=>{add('atlas:'+m.id,'Atlas modules',m.title,m.stage,m.description,m.objectives.join(' '),'#atlas/'+m.id);m.patterns.forEach(p=>add('atlas:'+m.id+':'+p.id,'Atlas modules',p.title,m.title+' · '+p.tag,p.role,p.sites+' '+p.points.join(' '),'#atlas/'+m.id+'/'+p.id));});
 studyPaths.forEach(p=>add('path:'+p.id,'Reading',p.title,'Guided study path · '+p.minutes+' min suggested',p.summary,p.steps.map(s=>s.title).join(' '),'#learn/paths/'+p.id));
 c.courseUnits.forEach(u=>u.sections.forEach(([title,body],i)=>add('unit:'+u.id+':'+i,'Reading',title,u.title,body,u.objectives.join(' '),'#learn/'+u.id+'/'+i)));
 c.maps.forEach(m=>add('map:'+m.id,'Diagrams',m.title,'Interactive concept map',m.summary,m.nodes.map(n=>n.slice(1,3).join(' ')).join(' '),'#mind/'+m.id));
 c.diagramAtlas.forEach(d=>add('diagram:'+d.id,'Diagrams',d.title,'PlantUML · '+d.kind,d.desc,d.points.join(' '),'#mind/atlas/'+d.id));
 c.textbookFigures.forEach(f=>{
  const b=c.figureBooks.find(b=>b.id===f.book);
  add('figure:'+f.id,'Textbook figures',f.title,b.title+' · '+b.edition+' · '+f.figure+' · p. '+f.page,f.description,f.clue+' '+f.type,'#mind/figures/'+f.id)
 });
 add('lab:sectioning','Microscopy','Interactive sectioning lab','Original geometric simulation','Move a cutting plane through an idealized thyroid follicle. Compare lumen-bearing and tangential profiles and test a processing retraction artifact.','section plane tangential cutting colloid geometry artifact histology','#slide/section-lab');
 add('lab:stain','Microscopy','Immunostain localization lab','Original interactive schematic','Switch morphology and antibody reference diagrams; compare nuclear, cytoplasmic and extracellular staining and a failed positive control.','PTH GATA3 calcitonin thyroglobulin IHC positive control antibody immunohistochemistry','#slide/stain-lab');
 add('lab:whole-slide','Microscopy','Whole-slide tissue boundary practical','Linked H&E visual assessment','Explore two source-hosted sections, identify the tissue architectures and verify your evidence after committing to five responses.','whole slide virtual microscope H&E Histology Guide low power boundary look alike 24','#slide/whole-slide');
 add('lab:interface','Microscopy','Tumor interface serial-section lab','Original interactive schematic','Move across hypothetical section planes and compare capsular and vascular relationships; practice evaluating evidence and sampling limitations.','capsular invasion vascular angioinvasion follicular neoplasm thrombus artifact pseudoinvasion serial sections','#slide/interface-lab');
 emStations.forEach(s=>add('em:'+s.id,'Microscopy',s.title,s.mode+' · '+s.code+' · '+s.specimen,s.target,s.tasks.map(t=>t[0]).join(' ')+' TEM SEM electron microscopy','#slide/em-atlas/'+s.id));
 c.slides.forEach(s=>add('slide:'+s.id,'Microscopy',s.title,'Authentic H&E image · '+s.mag,s.desc,s.spots.map(p=>p.slice(2).join(' ')).join(' '),'#slide/'+s.id));
 c.slideComparisons.forEach(s=>{const src=c.sources.find(r=>r[0]===s.id);if(src)add('compare:'+s.id,'Microscopy',s.title,s.group+' · '+s.type,s.task,src[1],src[2],true)});
 // Navigable learning experiences added after the original search index.
 add('lab:blender-follicle','3D and motion','Blender thyroid follicle cutaway','Original 3D anatomy studio','Explore a schematic thyroid follicle with five labeled structures, an annotated still and a silent camera orbit.','colloid cuboidal thyrocyte nucleus basal lamina capillary blender 3d render animation','#slide/3d');
 add('lab:blender-parathyroid','3D and motion','Blender parathyroid tissue block','Original 3D anatomy studio','Study solid endocrine cell cords, an oxyphil group, adipocytes and intercord vessels, then compare with an actual H&E specimen.','chief cells parathyroid oxyphil adipocyte capillary histology blender 3d render','#slide/3d/parathyroid');
 add('lab:tg-retention','3D and motion',tgComparison.title,'Original matched Blender cutaways',tgComparison.description,'thyroglobulin rough endoplasmic reticulum Tg retention secretion dyshormonogenesis Golgi','#slide/3d/tg');
 fetalStages.forEach(s=>add('fetal:'+s.id,'3D and motion',s.title,'Original Blender development · '+s.interval,s.description,'fetal folliculogenesis thyroid precursor colloid 3d render','#slide/3d/fetal/'+s.id));
 (c.transportStages||[]).forEach(s=>add('motion:'+s.id,'3D and motion',s.title,'Thyroid hormone motion graphic · '+s.tag,s.description,'animation transport polarity '+s.token+' '+s.routes.map(r=>r.label).join(' '),'#slide/transport-motion/'+s.id));
 (c.sketchfabModels||[]).forEach(m=>add('sketchfab:'+m.id,'3D and motion',m.title,'Sketchfab · '+m.kind+' · '+m.author,m.summary,'model interactive 3d viewer '+m.tasks.join(' '),'#slide/sketchfab/'+m.id));
 (c.figureComparisons||[]).forEach(p=>{const figures=[p.left,p.right].map(id=>c.textbookFigures.find(f=>f.id===id)).filter(Boolean);add('figure-compare:'+p.id,'Comparisons',p.title,'Cross-edition comparative practical',p.prompt,figures.map(f=>f.figure+' '+f.title+' '+f.type).join(' '),'#mind/figure-compare/'+p.id)});
 c.listeningLessons.forEach(l=>l.parts.forEach(([title,text],i)=>{
  const v=c.listeningVisuals[l.id]?.[i];add('listen:'+l.id+':'+i,'Listening',title,l.title+' · section '+(i+1),text,v?.[2]||'','#listen/'+l.id+'/'+i)
 }));
 c.questions.forEach(q=>{let set=c.questionSets.find(s=>s.id!=='all'&&s.questions.some(row=>row[0]===q[0]));add('question:'+q[0],'MCQs',q[1],set?.title||'Question bank','Practice this question without revealing the answer.','','#quiz/question/'+q[0])});
 c.clinicalCases.forEach(k=>add('case:'+k.id,'Cases',k.title,k.category,k.objective,'','#quiz/cases/'+k.id));
 c.sources.forEach(([id,title,href])=>add('source:'+id,'Sources',title,'Scientific reference','Open the original source or bibliographic record.','',href,true));
 return rows;
}
export function findStudyItems(index,query,category='all'){
 let norm=normalizeStudyText(String(query??'').slice(0,150));
 // Join common anatomical variants without broadening a term into an unrelated one.
 const aliases={'hurthle':'oncocytic','hurtle':'oncocytic','thyrotropin':'tsh','calcitonin cells':'c cells'};
 const words=norm.split(' ').filter(Boolean);
 if(!words.length)return [];
 const alternatives=[norm];
 for(const [a,b] of Object.entries(aliases)){if(norm.includes(a))alternatives.push(norm.replace(a,b));if(norm.includes(b))alternatives.push(norm.replace(b,a))}
 const contains=(field,token)=>token.length<=2?field.split(' ').includes(token):field.includes(token);
 const result=[];
 for(const row of index){
  if(category!=='all'&&row.category!==category)continue;
  let best=0;
  for(const alt of new Set(alternatives)){
   const tokens=alt.split(' ').filter(Boolean),[title,context,preview,terms]=row.fields;
   if(!tokens.every(t=>[title,context,preview,terms].some(f=>contains(f,t))))continue;
   let score=tokens.reduce((sum,t)=>sum+(contains(title,t)?12:contains(context,t)?6:contains(preview,t)?3:1),0);
   score+=(title===alt?35:title.includes(alt)?17:context.includes(alt)?8:preview.includes(alt)?4:0);
   if(alt===norm)score+=2;
   best=Math.max(best,score)
  }
  if(best)result.push({...row,score:best});
 }
 return result.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,'en')||a.id.localeCompare(b.id,'en'))
}
export function studySnippet(row,query,limit=190){
 const body=row.preview||'',q=normalizeStudyText(query).split(' ').filter(Boolean);if(body.length<=limit)return body;
 const tokens=body.match(/\S+/g)||[];
 let at=tokens.findIndex(t=>q.some(x=>normalizeStudyText(t).includes(x)));if(at<0)at=0;
 let start=Math.max(0,at-7),end=start,chars=0;while(end<tokens.length&&chars+tokens[end].length+1<=limit){chars+=tokens[end].length+1;end++}
 if(end===start)return body.slice(0,limit)+'…';
 return (start?'…':'')+tokens.slice(start,end).join(' ')+(end<tokens.length?'…':'');
}
