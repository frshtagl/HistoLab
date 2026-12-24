// Original schematic comparison, motivated by human ultrastructural and functional studies.
// Neither image is a specimen reconstruction, quantitative assay or diagnostic sign.
export const tgComparison={
 id:'tg-retention',title:'A precursor that cannot reach colloid',
 description:'Matched Blender cutaways compare an ordinary polarized thyrocyte secretory pathway with a representative thyroglobulin retention phenotype.',
 files:['assets/3d/tg-normal.jpg','assets/3d/tg-retention.jpg'],
 sources:['dh-er','dh-er-morph','dh-retention','guide-em-rd219'],
 fields:[
 {title:'A · Ordinary secretory route',caption:'Flattened rough-ER cisternae, Golgi, apical vesicles and luminal precursor.',alt:'Open-faced polarized cell. Teal narrow ER cisternae flank a purple nucleus; orange Golgi and vesicles lie nearer the pink extracellular lumen with gold symbolic precursor.'},
 {title:'B · Representative ER retention',caption:'Prominently expanded ER cisternae contain retained precursor; gold cargo is reduced in the luminal compartment.',alt:'Matched cell cutaway with expanded turquoise ER cisternae containing many symbolic gold precursor particles. The pink extracellular lumen contains fewer particles; the nucleus and Golgi remain distinguishable.'}
 ],
 legend:[['#28a6a3','Rough ER and its cut cisternae'],['#1c3551','Ribosomes (outside the cisternal lumen)'],['#a071ca','Nucleus'],['#f4a542','Golgi and illustrative transport vesicles'],['#e8c348','Symbolic Tg cargo'],['#dc6681','Extracellular follicular lumen']],
 question:'What does the expanded ER with retained precursor suggest when independently confirmed by localization and secretion studies?',
 options:['A defect in the secretory pathway before luminal storage','Absence of all thyroglobulin synthesis','Proof of one specific pathogenic variant from ER shape alone'],
 correct:0,
 why:'Human studies show that some variant thyroglobulins accumulate within distended rough endoplasmic reticulum and fail to reach luminal colloid efficiently. ER dilation alone is nonspecific; the location of precursor and functional evidence are essential.'
};
