// Original geometric diagrams for reasoning about a tumor interface in serial planes.
// The levels represent hypothetical section geometry, not recorded specimens or biological growth.
export const interfaceScenarios=[
 {id:'partial',title:'Station 1 · Capsular interface A',kind:'capsule',observations:['A rounded tumor protrusion extends into the fibrous zone. The outer border remains visible.','The protrusion deepens locally, but a residual fibrous boundary remains external to it.','The adjacent plane shows a continuous outer fibrous boundary.'],question:'What does this set of illustrated sections establish?',options:['Unequivocal extension beyond the capsule','A suspicious or incomplete capsular relationship; no unequivocal full-thickness penetration shown','Vascular invasion without a vessel'],correct:1,why:'The illustrated focus does not cross the outer fibrous boundary. Additional levels, complete peripheral assessment and prior biopsy history matter. Experts differ about some incomplete penetration patterns.',sourceIds:['cap-thyroid','pseudo-invasion']},
 {id:'breach',title:'Station 2 · Capsular interface B',kind:'capsule',observations:['The initial level shows only a focal inward-border protrusion.','The central level demonstrates a continuous tumor projection through the fibrous boundary into surrounding tissue.','An adjacent plane shows the protrusion within the capsule; complete breach is not visible in this plane.'],question:'Which observation is strongest evidence of capsular invasion in this hypothetical setting?',options:['A crowded cluster of nuclei without a capsule','The first level alone, because any contour bulge is invasion','A continuous tumor extension beyond the outer capsule at the central level'],correct:2,why:'Here the central plane shows the spatial relationship missing from the neighboring levels. Unequivocal extension outside a tumor capsule is strong morphological evidence; one plane cannot establish the status of the entire lesion.',sourceIds:['cap-thyroid','capsule-3d']},
 {id:'fragment',title:'Station 3 · Vascular interface A',kind:'vessel',observations:['A small irregular cluster lies in the lumen of a vessel near the tumor capsule. No attachment or thrombus is illustrated.','The cluster is absent at the next level; the endothelial boundary is continuous.','The adjacent plane also shows no demonstrable tumor–wall connection.'],question:'What is the most appropriate interpretation of this isolated fragment?',options:['Free material alone does not establish significant vascular invasion; consider displacement or sectioning artifact','Any cluster within any lumen proves invasion','An absent cluster proves the entire lesion benign'],correct:0,why:'Loose intraluminal material can mimic invasion. Distinguish the vessel location and its endothelial boundary, attachment, invasion through the wall and associated thrombus. Absence of these in the depicted planes is not a complete-lesion exclusion.',sourceIds:['cap-thyroid','pseudo-invasion','vascular-criteria']},
 {id:'wall',title:'Station 4 · Vascular interface B',kind:'vessel',observations:['The first plane shows a tumor mass abutting the wall of a capsular or extracapsular vessel.','The central level illustrates a continuous projection into the lumen with an associated adherent thrombotic component.','An adjacent level shows a smaller connected projection and thrombotic material.'],question:'Which combination gives the strongest support for unequivocal angioinvasion here?',options:['Nuclear density alone','Tumor crossing the vessel boundary with associated adherent thrombus','A vessel indentation with no intraluminal material'],correct:1,why:'The combination illustrates the stringent pattern supported by pathology research and CAP discussion. Endothelialized foci without obvious thrombus can be contentious; not all true events look identical, and additional histological assessment is needed.',sourceIds:['cap-thyroid','vascular-criteria']}
];
export function findInterface(id){return interfaceScenarios.find(c=>c.id===id)||interfaceScenarios[0]}
export function interfaceGraphic(id,level=0,labels=true){
 const c=interfaceScenarios.find(x=>x.id===id);if(!c||!Number.isInteger(level)||level<0||level>2)throw Error('Invalid station/level');
 const backdrop='<rect width="420" height="240" rx="16" fill="#faf4ee"/>';
 let structures='',legend='';
 if(c.kind==='capsule'){
  // Exterior tissue on the right; a patch of the capsule rather than an entire nodule.
  structures='<rect x="150" y="20" width="90" height="198" rx="2" fill="#e8cf9c"/><g stroke="#b89260" opacity=".75">'+[164,179,194,209,224,238].map(x=>'<path d="M'+x+' 25 Q'+(x-9)+' 87 '+x+' 124 T'+x+' 214" fill="none" stroke-width="2"/>').join('')+'</g><path d="M20 20 H150 V218 H20Z" fill="#867abc"/>';
  const end=c.id==='partial'?[191,213,176][level]:[190,280,204][level];
  const neck=level===1?36:24;
  structures+='<path d="M143 '+(119-neck)+' Q175 '+(119-neck-7)+' '+end+' 119 Q175 '+(119+neck+7)+' 143 '+(119+neck)+'Z" fill="#867abc" stroke="#61568b" stroke-width="1.8"/>';
  // Surrounding tissue landmarks, schematic rather than pathologic specimen.
  structures+='<g fill="#f2b6b0" stroke="#b67c78" stroke-width="3">'+[[320,53,22],[364,103,26],[308,173,20],[376,191,15]].map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('')+'</g>';
  if(labels)legend='<g fill="#392f49" font-size="11" font-weight="650"><text x="60" y="235">Tumor</text><text x="170" y="235">Fibrous capsule</text><text x="302" y="235">Adjacent tissue</text></g>';
 }else{
  structures='<path d="M20 22 H124 V217 H20Z" fill="#867abc"/><rect x="124" y="22" width="47" height="195" fill="#e8cf9c"/><ellipse cx="286" cy="119" rx="98" ry="69" fill="#d9a3a7" stroke="#8e555c" stroke-width="2"/><ellipse cx="286" cy="119" rx="83" ry="55" fill="#f9dbd8" stroke="#478b93" stroke-width="4"/>';
  structures+='<g fill="#c16d75" opacity=".7">'+[[300,89],[331,126],[278,142],[252,83],[314,151],[350,106]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="7" ry="4"/>').join('')+'</g>';
  if(c.id==='fragment'&&level===0)structures+='<path d="M263 111 l14 -9 14 8 5 13 -13 9 -19 -5 -6 -7Z" fill="#867abc" stroke="#61568b" stroke-width="2"/>';
  if(c.id==='wall'){
    if(level===0)structures+='<path d="M120 94 Q157 88 192 107 L190 129 Q153 150 120 143Z" fill="#867abc" stroke="#61568b" stroke-width="1.8"/>';
    else{
      const e=level===1?270:244, h=level===1?25:14;
      structures+='<path d="M120 '+(119-h-7)+' Q178 '+(119-h-3)+' 202 '+(119-h)+' Q'+e+' '+(119-h)+' '+e+' 119 Q'+e+' '+(119+h)+' 202 '+(119+h)+' Q178 '+(119+h+3)+' 120 '+(119+h+7)+' Z" fill="#867abc" stroke="#61568b" stroke-width="1.8"/>';
      structures+='<path d="M208 '+(119+h-1)+' Q'+(e+14)+' '+(119+h-5)+' '+(e+12)+' '+(119+h+10)+' Q'+(e-7)+' '+(119+h+24)+' 211 '+(119+h+13)+' Z" fill="#ad4843" stroke="#823b3a" stroke-width="1.5"/>';
    }
  }
  if(labels)legend='<g fill="#392f49" font-size="11" font-weight="650"><text x="55" y="235">Tumor</text><text x="126" y="235">Capsule</text><text x="248" y="235">Blood vessel</text></g>';
 }
 return '<svg viewBox="0 0 420 240" role="img" aria-label="Original hypothetical section '+(level+1)+': '+c.observations[level]+'">'+backdrop+structures+legend+'</svg>';
}
