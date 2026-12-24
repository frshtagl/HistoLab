import {tgComparison} from './tg-retention.js';
import {fetalStages} from './fetal-follicle.js';
import {emStations} from './em-atlas.js';
// Browse by educational format; no external requests or private figure paths.
// Thumbnails reference only reviewed locally hosted originals / licensed H&E.
export const atlasCategories=[
 ['microscopy','Microscopy','Authentic H&E fields and whole-slide practicals'],
 ['diagrams','Diagrams','Editable PlantUML and interactive diagrams'],
 ['models','3D & motion','Blender, motion and optional Sketchfab'],
 ['textbooks','Book figures','Edition-specific figure references'],
 ['comparisons','Comparisons','Cross-edition guided study']
];
export function buildVisualAtlas(c){
 const rows=[];
 const add=(id,category,title,tag,description,href,image=null,format='')=>rows.push({id,category,title,tag,description,href,image,format});
 add('lab:whole-slide','microscopy','Find the tissue boundary','Linked whole-slide H&E practical','Investigate paired sections from Histology Guide; record your interpretation before viewing the annotated specimen.','#slide/whole-slide',null,'Source-hosted visual practical');
 emStations.forEach(s=>add('em:'+s.id,'microscopy',s.title,s.mode+' · '+s.code,s.target,'#slide/em-atlas/'+s.id,null,'Source-hosted electron micrograph'));
 c.slides.forEach(x=>add('slide:'+x.id,'microscopy',x.title,x.mag,x.desc,'#slide/'+x.id,x.file,'Authentic H&E'));
 add('lab:stain','diagrams','Immunostain localization lab','Interactive teaching schematic','Compare nuclear, cytoplasmic and extracellular staining and simulate a failed positive control.','#slide/stain-lab',null,'Interactive diagram');
 add('lab:interface','diagrams','Tumor interface serial-section lab','Interactive teaching schematic','Compare four hypothetical interface patterns across multiple planes.','#slide/interface-lab',null,'Interactive diagram');
 c.diagramAtlas.forEach(x=>add('diagram:'+x.id,'diagrams',x.title,x.kind,x.desc,'#mind/atlas/'+x.id,'diagrams/'+x.id+'.svg','Original diagram'));
 add('lab:follicle','models','One follicle in three dimensions','Original Blender','Inspect cutaway architecture with toggleable landmarks and a silent camera-orbit study.','#slide/3d','assets/3d/follicle.jpg','3D teaching render');
 add('lab:parathyroid','models','Solid cords, not follicles','Original Blender','Explore chief cells, oxyphils, adipocytes and vessels, then compare the maquette with genuine parathyroid H&E.','#slide/3d/parathyroid','assets/3d/parathyroid.jpg','3D teaching render');
 add('lab:section','models','Sectioning and retraction lab','Interactive geometric schematic','Move a simulated cutting plane and investigate a processing artifact.','#slide/section-lab',null,'Interactive lab');
 add('lab:tg-retention','models',tgComparison.title,'Original Blender · comparison',tgComparison.description,'#slide/3d/tg',tgComparison.files[1],'Paired 3D histology render');
 fetalStages.forEach(s=>add('fetal:'+s.id,'models',s.title,'Original Blender · '+s.interval,s.description,'#slide/3d/fetal/'+s.id,s.file,'3D developmental render'));
 c.transportStages.forEach(x=>add('motion:'+x.id,'models',x.title,x.tag,x.description,'#slide/transport-motion/'+x.id,null,'Silent motion graphic'));
 c.sketchfabModels.forEach(x=>add('sketchfab:'+x.id,'models',x.title,x.kind+' · '+x.author,x.summary,'#slide/sketchfab/'+x.id,null,'Optional external viewer'));
 c.textbookFigures.forEach(x=>{let b=c.figureBooks.find(b=>b.id===x.book);add('book:'+x.id,'textbooks',x.title,b.title+' · '+b.edition+' · '+x.figure+' · p. '+x.page,x.description,'#mind/figures/'+x.id,null,x.type)});
 c.figureComparisons.forEach(x=>add('pair:'+x.id,'comparisons',x.title,'Guided cross-edition comparison',x.prompt,'#mind/figure-compare/'+x.id,null,'Comparison practical'));
 return rows;
}
const highlightIds=['slide:low','lab:follicle','diagram:hormone-synthesis','lab:parathyroid','book:m2020a','pair:species-comparison'];
export const atlasViews=['highlights',...atlasCategories.map(x=>x[0])];
export function visibleAtlas(rows,view='highlights'){
 if(view==='highlights'||!atlasViews.includes(view))return highlightIds.map(id=>rows.find(x=>x.id===id)).filter(Boolean);
 return rows.filter(x=>x.category===view);
}
