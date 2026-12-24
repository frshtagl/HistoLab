// Source-verified linked whole-slide study. No scan, screenshot, tiles or third-party embeds.
export const wholeSlideLinks={
 challenge:'https://histologyguide.com/slideview/look-alike-24/21-slide-1.html',
 annotated:'https://histologyguide.com/slideview/MHS-209-thyroid-parathyroid-thymus/13-slide-1.html',
 thyroid:'https://histologyguide.com/slideview/MH-151-thyroid/13-slide-1.html',
 parathyroid:'https://www.histologyguide.com/slideview/MH-154-parathyroid/13-slide-1.html',
 thymus:'https://www.histologyguide.com/slideview/MH-079-thymus/10-slide-1.html'
};
export const wholeSlideSteps=[
 {id:'left-id',field:'Left section',prompt:'Which paired tissue identities best fit the left half of Look Alike 24?',options:['Thyroid and thymus','Thyroid and parathyroid','Parathyroid and lymph node'],correct:1,why:'The provider identifies the left section as thyroid next to an embedded parathyroid. The distinction is supported by the luminal follicular organization versus compact epithelial endocrine cells.'},
 {id:'left-evidence',field:'Left section',prompt:'Which low-to-high-power observation most strongly supports your left-section interpretation?',options:['Two equally eosinophilic fields with similar staining intensity','A field containing densely packed lymphocytes and concentric medullary whorls','Repeated epithelial rings around colloid changing to nonfollicular endocrine groups'],correct:2,why:'Trace the actual change in organization across the boundary. A colloid-bearing epithelial lumen is different from a compact cellular endocrine field; staining intensity alone is not sufficient.'},
 {id:'right-id',field:'Right section',prompt:'Identify the pair of tissues shown in the right half.',options:['Thyroid and thymus','Parathyroid and thymus','Thyroid and lymph node'],correct:0,why:'The provider identifies the right section as thyroid and thymus. Locate the colloid-bearing tissue first; the neighboring lymphocyte-rich region is thymic.'},
 {id:'right-evidence',field:'Right section',prompt:'How would you strengthen the interpretation of the dense lymphocyte-rich field rather than classifying it from nuclear crowding alone?',options:['Estimate the amount of colloid within lymphocytes','Seek a lobular cortex–medulla relationship and medullary Hassall corpuscles where present','Count every dark nucleus to diagnose the tissue'],correct:1,why:'A cortex rich in small lymphocytes, a relatively paler medulla and concentric Hassall corpuscles can support thymic architecture. A particular field may not include every feature; use the dedicated thymus reference if needed.'},
 {id:'association',field:'Integrated reasoning',prompt:'What is the safest interpretation of this unusual composite specimen?',options:['It depicts the obligatory arrangement of all three organs after normal migration','The adjacency alone establishes the precise timing and mechanism of failed migration','It demonstrates an unusual tissue association; embryological migration explains why ectopic or associated tissues can occur, but the slide cannot reconstruct the exact developmental events'],correct:2,why:'The annotated source describes an atypical spatial association. The normal thyroid, parathyroids and thymus have distinct developmental paths. A static section cannot establish a unique lineage or precise causal sequence.'}
];
export const wholeSlideFallback=[
 {name:'Left field — descriptive practice only',text:'Imagine a low-power H&E field with epithelial rings containing homogeneous pink material next to a compact nonfollicular group of endocrine cells. On higher power, the group is composed of closely packed small cells and intervening vessels. Identify the two architectures.'},
 {name:'Right field — descriptive practice only',text:'Imagine a similar colloid-containing epithelial field next to a densely lymphocyte-rich area. In a separate reference, look for a dark cortex, relatively pale medulla and characteristic concentric epithelial corpuscles if visible. Identify the two tissues without relying on stain color alone.'}
];
export function wholeSlideScore(answers){
 if(!answers||typeof answers!=='object')return {answered:0,correct:0,total:wholeSlideSteps.length};
 let answered=0,correct=0;
 for(const q of wholeSlideSteps){const a=answers[q.id];if(Number.isInteger(a)&&a>=0&&a<q.options.length){answered++;if(a===q.correct)correct++}}
 return {answered,correct,total:wholeSlideSteps.length};
}
