// Original paired-field exercises. All image files are CC0 microscopy or
// HistoLab's own render. No textbook crops, external embeds, or learner data.
export const worksheetStations=[
 {id:'architecture',title:'Compare the two fields',images:['low','para100'],intro:'Examine both fields before naming either tissue. Ignore the absolute digital magnification.',tasks:[
  ['Identify the distinguishing architecture in Field A and Field B.','A: thyroid-type follicular lumina with epithelial rims; B: compact parathyroid endocrine groups without typical thyroid-type colloid-filled follicles.'],
  ['Choose the strongest architectural clue, not merely a difference in stain intensity.','The presence of a true epithelial-lined colloid-containing lumen favors thyroid. A consistent solid endocrine arrangement favors parathyroid.'],
  ['Why should an isolated compact profile in Field A be interpreted cautiously?','A peripheral or tangential cut can miss the lumen of an otherwise follicular unit; inspect the surrounding profiles.']
 ],refs:['guide','para-lab']},
 {id:'section',title:'Translate a 3D structure into a section',images:['model','high'],intro:'Field A is an original schematic cutaway; Field B is authentic H&E. Colors and relative sizes are not comparable.',tasks:[
  ['In both views, sketch the boundary between follicular epithelium and the luminal contents.','The epithelial ring meets colloid along its apical surface; the boundary should not be placed at the basal lamina.'],
  ['Draw a second arrow from lumen-facing surface through the follicular cell toward vascular connective tissue. Name the two poles.','The arrow runs from apical/luminal toward basal or basolateral/stromal interface. Nearby capillaries are outside the epithelium.'],
  ['Explain why a follicular cross-section does not show an excretory duct connecting to another organ.','The luminal colloid is an extracellular storage compartment in a ductless endocrine gland. Hormone released after processing reaches blood.']
 ],refs:['guide','microanatomy','endotext']},
 {id:'border',title:'Separate external and internal boundaries',images:['capsule','scallop'],intro:'Compare the pale structures at tissue boundaries and at the edge of individual lumina.',tasks:[
  ['Trace where a connective-tissue partition meets a group of epithelial-lined profiles in Field A.','Accept a correctly drawn septum separating groups of follicles, not a line around the lumen of a single follicle.'],
  ['Describe the shape at the colloid boundary in Field B, using observation-only language.','Irregular, scalloped or indented margin; do not label the observed pattern as a confirmed disease.'],
  ['State one additional type of evidence required to distinguish functional stimulation from processing effects.','Accept tissue preservation and multiple-field comparison, or appropriate functional/biochemical evidence. Morphology alone does not resolve the mechanism.']
 ],refs:['leeds','graves']},
 {id:'stroma',title:'Relate two magnifications of endocrine tissue',images:['para100','para400'],intro:'The photographs are separate fields and have different source magnifications; do not treat them as a registered zoom.',tasks:[
  ['In the survey, describe how pale stromal spaces are distributed relative to the dense endocrine cells.','Interspersed large pale profiles interrupt the compact endocrine groups. The distribution is not the usual repeated colloid-filled follicle pattern.'],
  ['Using the detailed field, explain how a large pale stromal cell differs from a blood vessel or thyroid follicle.','A typical adipocyte has a large lipid-extracted compartment and a thin cytoplasmic rim; it lacks a lining of follicular epithelial cells, and is not a vascular channel.'],
  ['Why can H&E alone not determine the amount of PTH any individual endocrine cell is releasing?','Functional secretion is not directly measured by nuclear or cytoplasmic appearance; biochemical or appropriate additional evidence is required.']
 ],refs:['para-lab','parathyroid']}
];
export function worksheetImage(id,slides){
 if(id==='model')return {file:'assets/3d/follicle.jpg',caption:'Original Blender schematic',credit:'HistoLab original',kind:'schematic'};
 const s=slides.find(s=>s.id===id);if(!s)throw Error('Unknown worksheet image');
 return {file:s.file,caption:'Authentic H&E · '+s.mag,credit:'Berkshire Community College · CC0 · image '+s.ref,kind:'microscopy'};
}
