// Exact intersections of idealized concentric spheres and a zero-thickness plane.
// Dimensionless teaching geometry, not calibrated tissue dimensions.
export function follicleSection(z,outer=1,inner=0.8){
 if(![z,outer,inner].every(Number.isFinite)||outer<=0||inner<=0||inner>=outer)throw new Error('Invalid teaching geometry');
 const d=Math.abs(z);const epithelialRadius=d<outer?Math.sqrt((outer-d)*(outer+d)):0;
 const lumenRadius=d<inner?Math.sqrt((inner-d)*(inner+d)):0;
 return {epithelialRadius,lumenRadius,appearance:epithelialRadius===0?'miss':lumenRadius===0?'solid':'lumen'};
}
// Non-overlapping schematic follicle centres; different depth offsets illustrate
// multiple section appearances within a single plane.
export const sampleFollicles=[
 {id:'A',x:77,y:71,depth:-0.35,outer:0.85,inner:0.65},
 {id:'B',x:203,y:77,depth:0.08,outer:1.00,inner:0.8},
 {id:'C',x:322,y:69,depth:0.55,outer:0.72,inner:0.55},
 {id:'D',x:135,y:193,depth:0.45,outer:0.95,inner:0.73},
 {id:'E',x:273,y:190,depth:-0.5,outer:0.81,inner:0.62}
];
export function fieldSections(z){return sampleFollicles.map(f=>({...f,...follicleSection(z-f.depth,f.outer,f.inner)}))}
export const sectionLabChallenges=[
 {id:'central',z:0,artifact:false,question:'Which plane relationship explains this large colloid-bearing profile?',options:['The plane crosses the follicular lumen.','The plane lies entirely outside the follicle.','The structure must be a blood vessel.'],correct:0,why:'The cutting plane intersects both the outer epithelial shell and the central lumen. A central section through a sphere has the largest circular profile.'},
 {id:'tangent',z:0.89,artifact:false,question:'What can explain a compact epithelial profile with no visible lumen?',options:['The follicle must have lost all colloid biologically.','A peripheral cut crosses the epithelial shell but misses the lumen.','A C-cell cluster is proven.'],correct:1,why:'The plane lies between the inner and outer radii. It intersects only the epithelial shell, so the center appears solid. Nearby or serial sections may reveal the lumen; this does not establish a second cell lineage.'},
 {id:'retraction',z:0,artifact:true,question:'A clear space separates the shrunken colloid from the epithelial edge in this model. What is the safest interpretation?',options:['This proves increased circulating TSH.','This proves invasion of a capsule.','This could represent a preparation artifact; additional context is needed.'],correct:2,why:'The diagram holds geometry constant and retracts only the luminal material. A gap can result from tissue processing, and its presence alone cannot diagnose active resorption or disease.'}
];
