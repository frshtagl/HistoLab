// Original, qualitative IHC teaching schematic. No patient images or quantitative intensities.
// The panels are illustrative normal lineage reference fields, not a validated diagnostic panel.
export const stainModes=[
 {id:'he',name:'H&E morphology',location:'Architecture first',explanation:'Compare an epithelial follicle with extracellular colloid, a parafollicular cell focus, and solid parathyroid cords. H&E alone cannot reliably identify individual C cells.',sources:['leeds','ccells']},
 {id:'tg',name:'Thyroglobulin',location:'Follicular cytoplasm and colloid',explanation:'Tg expression and deposited luminal protein support follicular differentiation in the appropriate context. Extracellular material adjacent to a different cell is not proof that the cell produced it.',sources:['ihc','microanatomy']},
 {id:'calcitonin',name:'Calcitonin',location:'C-cell cytoplasm',explanation:'C-cell identity is supported by cytoplasmic calcitonin. This diagram shows idealized normal staining, not criteria for diagnosing medullary carcinoma or C-cell hyperplasia.',sources:['ccells','medullary-amyloid']},
 {id:'pth',name:'PTH',location:'Parathyroid cytoplasm',explanation:'PTH immunoreactivity supports parathyroid differentiation. Expression can vary in lesions, so absence or intensity alone is insufficient to determine lineage or behavior.',sources:['para-pth']},
 {id:'gata',name:'GATA3',location:'Parathyroid nuclei',explanation:'GATA3 is a transcription factor demonstrated in nuclei in parathyroid tissue. Its nuclear localization is distinct from cytoplasmic PTH; it is not specific to parathyroid across all organs.',sources:['para-gata','para-pth']}
];
export const stainFields=[
 {id:'thyroid',title:'Follicular reference',detail:'A closed epithelial ring and colloid-containing lumen.'},
 {id:'ccell',title:'Parafollicular reference',detail:'A small group beside the follicular basal surface, without luminal contact.'},
 {id:'para',title:'Parathyroid reference',detail:'Solid endocrine cell cords separated by stroma and a small vessel.'}
];
const ink='#9a5929',nuc='#66558c',cyto='#d6bfdb';
const bright=(mode,valid,marker)=>valid&&mode===marker;
function cell(x,y,rx,ry,body,nucleus,rot=0){
 return '<g transform="translate('+x+' '+y+') rotate('+rot+')"><ellipse rx="'+rx+'" ry="'+ry+'" fill="'+body+'" stroke="#947c9e" stroke-width="1.1"/><ellipse rx="'+(rx*.42)+'" ry="'+(ry*.43)+'" fill="'+nucleus+'"/></g>';
}
export function stainGraphic(fieldId,modeId,valid=true){
 const f=stainFields.find(x=>x.id===fieldId),m=stainModes.find(x=>x.id===modeId);if(!f||!m)throw Error('Unknown stain field or mode');
 const he=modeId==='he',body=he?'#e1a8b9':cyto,tg=bright(modeId,valid,'tg'),cal=bright(modeId,valid,'calcitonin'),pth=bright(modeId,valid,'pth'),gata=bright(modeId,valid,'gata');
 let morph='',caption='';
 if(fieldId==='thyroid'||fieldId==='ccell'){
  const cx=fieldId==='ccell'?86:115,cy=101;
  morph+='<circle cx="'+cx+'" cy="'+cy+'" r="62" fill="'+(tg?ink:he?'#f2b6b4':'#f4e6db')+'" stroke="#b8908b" stroke-width="1.4"/>';
  for(let i=0;i<20;i++){let a=i*Math.PI/10;morph+=cell((cx+68*Math.cos(a)).toFixed(2),(cy+68*Math.sin(a)).toFixed(2),15,11,tg?'#b27a51':body,nuc,a*180/Math.PI);}
  morph+='<circle cx="'+cx+'" cy="'+cy+'" r="80" fill="none" stroke="#7c6b91" stroke-width="1.8"/>';
  if(fieldId==='ccell'){
   for(const [x,y] of [[174,85],[191,102],[174,118],[190,134]])morph+=cell(x,y,11,13,cal?ink:'#c7bed9',nuc,-20);
  }
  caption=modeId==='he'?'Colloid and single epithelial wall':tg?'Brown follicular cytoplasm + luminal protein':fieldId==='ccell'&&cal?'Brown parafollicular cytoplasm':'No modeled target signal in this field';
 }else{
  morph+='<path d="M20 85 Q80 50 116 75 T210 79 L210 111 Q152 100 118 119 T20 122Z" fill="#f4d7de" stroke="#c39fac"/><path d="M27 102 Q77 78 120 97 T204 96" stroke="#c94352" stroke-width="7" stroke-linecap="round" fill="none"/>';
  for(const [x,y] of [[38,40],[62,41],[86,38],[110,43],[134,45],[158,40],[182,44],[48,63],[73,64],[99,61],[126,65],[152,61],[180,65],[39,146],[65,145],[91,148],[116,144],[143,148],[170,146],[194,144],[50,173],[77,172],[102,173],[128,173],[154,174],[182,171]])morph+=cell(x,y,12,12,pth?ink:body,gata?ink:nuc);
  caption=he?'Solid endocrine cords and capillary':pth?'Brown parathyroid cytoplasm':gata?'Brown parathyroid nuclei':'No modeled target signal in this field';
 }
 if(!valid&&!he)caption='No target color · positive control failed';
 return '<svg viewBox="0 0 230 224" role="img" aria-label="'+f.title+'; '+caption+'"><rect width="230" height="224" rx="12" fill="#f7eff6"/>'+morph+'<text x="115" y="214" text-anchor="middle" font-size="9.8" font-weight="600" fill="#514263">'+caption+'</text></svg>';
}
export function controlResult(modeId,valid=true){
 if(!stainModes.some(m=>m.id===modeId))throw Error('Unknown stain');
 if(modeId==='he')return {state:'not-applicable',title:'H&E comparator',body:'This morphology reference is not an antibody stain.'};
 return valid?{state:'pass',title:'Positive control reacts',body:'In this idealized run the expected antigen is detected. Interpret the tissue distribution and localization, not just brown color.'}:{state:'fail',title:'Positive control fails',body:'The simulated positive control has no expected signal. A negative-looking field cannot be interpreted as absence of antigen; the run needs investigation and appropriate repeat testing.'};
}
export const stainChallenges=[
 {id:'location',question:'Switch between PTH and GATA3. In the parathyroid reference, what changes?',mode:'gata',valid:true,options:['The same cytoplasmic signal remains','The illustrated signal shifts from cytoplasm to nuclei','The field gains colloid'],answer:1,why:'PTH is illustrated in the cytoplasm; GATA3 is illustrated in the nucleus. Expected subcellular localization is part of evaluating the stain.'},
 {id:'control',question:'With the failed positive control selected, both follicular and parafollicular references lack brown signal. What can you conclude?',mode:'calcitonin',valid:false,options:['Both tissues truly lack calcitonin','All thyroid tissue is absent','The negative-looking field is uninterpretable for target absence'],answer:2,why:'A failed expected positive control raises concern for an ineffective run. Absence of color cannot be equated with absence of antigen.'},
 {id:'colloid',question:'The Tg panel shows brown extracellular colloid adjacent to unstained parafollicular cells. Does proximity establish Tg production by those cells?',mode:'tg',valid:true,options:['No; determine which cellular compartment actually contains the signal','Yes; neighboring colloid proves cellular expression','Yes; all cells near the lumen are the same lineage'],answer:0,why:'Localize the signal to cells or extracellular material. Nearby deposited protein does not establish expression by every adjacent cell.'}
];
