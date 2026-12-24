// Original teaching schematic; locations projected by scripts/render-parathyroid.py.
// No quantitative cell ratios or specimen-derived geometry.
export const paraLandmarks=[
 {id:'chief',name:'Chief (principal) cells',x:27.7,y:58.5,color:'#9bc7df',description:'Small endocrine cells make up much of the gland. Their solid grouping differs from a layer enclosing colloid. Chief cells are the characteristic PTH-producing population.'},
 {id:'oxyphil',name:'Oxyphil cell group',x:57.5,y:43.4,color:'#e98079',description:'A group of relatively large cells. Oxyphils have abundant mitochondria and generally intensely eosinophilic, granular cytoplasm in H&E. The coral color here is illustrative, not an immunostain.'},
 {id:'adipocyte',name:'Stromal adipocyte',x:16.5,y:42.7,color:'#f5dfa1',description:'A large unilocular lipid compartment displaces the nucleus to the periphery. In routine H&E preparation most lipid is extracted and the profile appears empty. Adult parathyroid fat content varies.'},
 {id:'capillary',name:'Intercord capillary',x:38.9,y:54.4,color:'#e35462',description:'The vascular network is interposed among the solid endocrine groups. Secretory products reach the circulation; the red channel is not a duct or colloid reservoir.'}
];
export const paraChecks=[
 {prompt:'What architecture differentiates this teaching block from the thyroid follicle model?',options:['Solid cell cords with intervening vascular spaces','A single epithelial ring containing colloid','Stratified epithelium surrounding an excretory duct'],correct:0,why:'Solid endocrine groups and their vascular stroma contrast with the usual thyroid pattern of epithelial rings enclosing colloid.'},
 {prompt:'Why do the yellow adipocytes appear pale or empty in a routine H&E section?',options:['The cells are empty because they secrete colloid','Most lipid is extracted during routine processing','The cells are vascular lumina'],correct:1,why:'Processing dissolves most neutral lipid, leaving the cytoplasmic rim and displaced nucleus. Staining appearance is not the same as the intact three-dimensional cell.'}
];
