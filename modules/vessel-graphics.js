// Original schematic vascular teaching graphics; not histological images.
export function vesselGraphic(id){
const bg='#faf7f1',adv='#e2c3a4',med='#d68591',el='#75659b',int='#82c2ba',lumen='#fffaf5',ink='#344551',blood='#b34c61',gold='#e6c15e';
const e=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const f=(d,c,s='none')=>`<path d="${d}" fill="${c}" stroke="${s}"/>`;
const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="10" font-weight="600" fill="${ink}">${s}</text>`;
const line=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`,ink,1);
const ring=(x,y,r,ry=r,c=el,w=2)=>e(x,y,r,ry,'none',c,w);
const nuclei=(x,y,r,ry,n=16)=>Array.from({length:n},(_,i)=>{let a=i*Math.PI*2/n;return `<ellipse cx="${x+r*Math.cos(a)}" cy="${y+ry*Math.sin(a)}" rx="6" ry="2" fill="#965366" transform="rotate(${a*180/Math.PI+90} ${x+r*Math.cos(a)} ${y+ry*Math.sin(a)})"/>`}).join('');
const artery=(x,y,R,kind='muscular')=>{let v=e(x,y,R,R,adv)+e(x,y,R*.85,R*.85,med);if(kind==='elastic'){for(let i=0;i<6;i++)v+=ring(x,y,R*(.46+i*.072),R*(.46+i*.072));}else {v+=ring(x,y,R*.83,R*.83,el,2)+ring(x,y,R*.46,R*.46,el,3)+nuclei(x,y,R*.61,R*.61,16)+nuclei(x,y,R*.75,R*.75,19)}return v+e(x,y,R*.44,R*.44,int)+e(x,y,R*.37,R*.37,lumen)};
const vein=(x,y,R,large=false)=>{let v=e(x,y,R,R*.67,adv)+e(x,y,R*.77,R*.47,med)+e(x,y,R*.67,R*.38,int)+e(x,y,R*.60,R*.31,lumen);v+=nuclei(x,y,R*.72,R*.43,12);if(large)for(let i=0;i<13;i++){let a=i*Math.PI*2/13;v+=e(x+R*.87*Math.cos(a),y+R*.55*Math.sin(a),3.1,3.3,med,el,.5)}return v};
let v='';
if(id==='tunics')v=artery(83,81,65)+line(108,68,170,31)+t(175,34,'Intima')+line(128,82,170,68)+t(175,71,'Media')+line(147,94,171,119)+t(175,122,'Adventitia');
if(id==='elastic')v=artery(83,82,66,'elastic')+line(128,66,174,35)+t(179,38,'Elastic lamellae')+line(126,88,173,86)+t(178,89,'Smooth muscle')+line(147,102,174,129)+t(179,132,'Outer support');
if(id==='muscular')v=artery(83,82,65)+line(107,67,173,32)+t(178,35,'Internal elastic')+t(178,47,'lamina')+line(126,89,173,82)+t(178,85,'Muscle layers')+line(135,108,173,130)+t(178,133,'External lamina');
if(id==='arteriole')v=e(74,82,39,39,adv)+e(74,82,32,32,med)+nuclei(74,82,26,26,11)+e(74,82,20,20,int)+e(74,82,16,16,lumen)+line(105,82,164,52)+t(170,55,'1–2 muscle layers')+line(88,81,164,98)+t(170,101,'Small lumen')+t(170,126,'Resistance vessel');
if(id==='medium-vein')v=artery(70,80,48)+vein(217,80,76)+t(37,147,'Companion artery')+t(188,147,'Medium vein')+'';
if(id==='large-vein')v=vein(93,80,78,true)+line(142,111,180,122)+t(184,119,'Longitudinal')+t(184,131,'muscle bundles')+line(143,80,180,60)+t(184,63,'Thin media');
if(id==='valve')v=f('M44 15H276V147H44Z',adv)+f('M58 15H262V147H58Z',med)+f('M68 15H252V147H68Z',lumen)+p('M70 15V147M250 15V147',int,4)+f('M70 114Q112 111 159 48Q125 100 70 96Z',adv,int)+f('M250 114Q208 111 161 48Q195 100 250 96Z',adv,int)+p('M160 16V39M154 32L160 39L166 32',blood,2)+t(84,29,'Reflux')+t(110,153,'Closed cusps');
if(id==='vasa'){v=artery(93,81,67,'elastic');for(let i=0;i<5;i++){let a=(i-2)*.43;v+=e(93+61*Math.cos(a),81+61*Math.sin(a),5.5,4,int)+e(93+61*Math.cos(a),81+61*Math.sin(a),3.3,2.2,blood)}v+=line(154,81,186,47)+t(191,43,'Vasa vasorum')+t(191,55,'Outer wall')+line(181,111,154,111)+t(186,114,'Adventitia')}
if(id==='stain')v=e(80,74,57,57,med)+e(80,74,18,18,lumen)+Array.from({length:7},(_,i)=>ring(80,74,22+i*4.8,22+i*4.8,'#35313c',2)).join('')+e(237,74,57,57,med)+e(237,74,24,24,lumen)+ring(237,74,26,26,'#35313c',3)+ring(237,74,53,53,'#35313c',2)+t(42,146,'Elastic artery')+t(198,146,'Muscular artery');
if(id==='plaque')v=e(90,81,67,67,adv)+e(90,81,57,57,med)+e(90,81,44,44,int)+e(90,81,40,40,lumen)+f('M64 47Q122 28 132 76Q133 105 112 116Q103 80 64 47Z',gold)+p('M64 47Q103 80 112 116',el,5)+e(107,71,5,4,'#b79758')+e(120,84,4,5,'#b79758')+line(85,71,174,38)+t(179,41,'Fibrous cap')+line(119,81,174,79)+t(179,82,'Lipid-rich core')+line(144,107,174,128)+t(179,131,'Underlying media');
return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Vascular histology teaching diagram: ${id}"><rect width="320" height="162" rx="12" fill="${bg}"/>${v}</svg>`;
}
