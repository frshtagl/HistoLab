// One runtime inventory shared by builds and source handoff archives.
import {readdir,lstat} from 'node:fs/promises';
import {resolve} from 'node:path';
export const coreAssets=Object.freeze(['atlas-view.js','atlas-catalogue.js','modules/connective-tissue.js','modules/connective-graphics.js','modules/cartilage.js','modules/cartilage-graphics.js','modules/microcirculation.js','modules/microvascular-graphics.js','modules/vessels.js','modules/vessel-graphics.js','modules/alveoli.js','modules/alveolar-graphics.js','modules/airways.js','modules/airway-graphics.js','modules/pancreas.js','modules/pancreatic-graphics.js','modules/liver.js','modules/liver-graphics.js','modules/salivary.js','modules/salivary-graphics.js','modules/large-intestine.js','modules/colonic-graphics.js','modules/small-intestine.js','modules/intestinal-graphics.js','modules/oral.js','modules/oral-graphics.js','modules/esophagus.js','modules/esophagus-graphics.js','modules/stomach.js','modules/stomach-graphics.js','modules/skin.js','modules/skin-graphics.js','modules/nervous.js','modules/nervous-graphics.js','modules/muscle.js','modules/muscle-graphics.js','modules/bone.js','modules/bone-graphics.js','modules/epithelial-ultrastructure.js','modules/junction-graphics.js','modules/glandular-epithelium.js','modules/gland-graphics.js','modules/epithelium.js','modules/epithelium-graphics.js','index.html','styles.css','app.js','content.js','progress.js','search.js','section-lab.js','textbook-viewer.js','private-figures.js','figure-viva.js','figure-compare.js','transport-motion.js','sketchfab-models.js','worksheet.js','visual-atlas.js','para-anatomy.js','stain-lab.js','whole-slide.js','interface-lab.js','study-paths.js','em-atlas.js','recall-studio.js','tg-retention.js','assets/3d/tg-normal.jpg','assets/3d/tg-retention.jpg','fetal-follicle.js','assets/3d/fetal-pre-colloid.jpg','assets/3d/fetal-cleft.jpg','assets/3d/fetal-colloid.jpg','assets/3d/parathyroid.jpg','assets/3d/follicle.jpg','assets/3d/follicle.mp4','assets/low.jpg','assets/high.jpg','assets/scallop.jpg','assets/capsule.jpg','assets/para100.jpg','assets/para400.jpg','resources/thyroid-listening-transcripts.txt']);
export async function runtimeAssets(root,privateFigures){
 const files=[...coreAssets];
 files.push(...(await readdir(resolve(root,'diagrams'))).filter(f=>/^[a-z-]+\.(svg|puml)$/.test(f)).sort().map(f=>'diagrams/'+f));
 for(const [id,a] of Object.entries(privateFigures)){
  if(!/^[a-z0-9]+$/.test(id)||a.file!=='assets/private-figures/'+id+'.jpg')throw Error('invalid private figure path');
  files.push(a.file);
 }
 for(const file of files){const info=await lstat(resolve(root,file));if(!info.isFile()||info.isSymbolicLink())throw Error('Non-regular asset: '+file);}
 return files;
}
