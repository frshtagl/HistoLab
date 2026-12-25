// Original, diagrammatic blood-film and ultrastructure teaching assets; not micrographs.
export function bloodGraphic(id){
const bg='#faf7f2',pink='#db788b',edge='#b15268',pallor='#fae0d9',blue='#8f91b5',nuc='#65436d',cyt='#e3ccdc',orange='#d56442',violet='#644783',ink='#344551';
const e=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="10" font-weight="600" fill="${ink}">${s}</text>`;
const line=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`,ink,1);
const rbc=(x,y,r=18,pale=.34)=>e(x,y,r,r,pink,edge,1)+e(x,y,r*pale,r*pale,pallor);
const gran=(x,y,r,n,color,size,ex=[])=>Array.from({length:n},(_,i)=>{
 const th=i*2.399963,rr=r*.87*Math.sqrt((i+.5)/n);let X=x+rr*Math.cos(th),Y=y+rr*Math.sin(th);
 return ex.some(([a,b,c])=>Math.hypot(X-a,Y-b)<c+size)?'':e(X,Y,size*(.82+.18*Math.sin(i)),size,color);
}).filter(Boolean).slice(0,n).join('');
const cell=(x,y,r)=>e(x,y,r,r,cyt,'#b393b0',1.6);
const segmented=(x,y,r,variant='normal')=>{
 let locs=variant==='hyper'?[[-.46,-.29],[-.10,-.48],[.38,-.24],[.48,.18],[.08,.49],[-.40,.35]]:[[-.37,-.30],[.35,-.15],[.10,.42]],s=cell(x,y,r);
 if(variant==='band')return s+gran(x,y,r,42,'#ad89b3',1.5)+p(`M${x-r*.48} ${y-r*.37}Q${x-r*.64} ${y+r*.58} ${x+r*.05} ${y+r*.52}Q${x+r*.55} ${y+r*.4} ${x+r*.47} ${y-r*.28}`,nuc,r*.38);
 const pts=locs.map(([a,b])=>[x+a*r,y+b*r,r*(variant==='hyper'?.24:.32)]);
 for(let i=0;i<pts.length-1;i++)s+=p(`M${pts[i][0]} ${pts[i][1]}L${pts[i+1][0]} ${pts[i+1][1]}`,nuc,Math.max(2,r*.10));
 s+=pts.map(([a,b,c])=>e(a,b,c,c*.82,nuc,'#523054',1)).join('');
 return s+gran(x,y,r,64,'#ad89b3',Math.max(1,r*.035),pts);
};
let v='';
if(id==='film-zone'){
 v=f('M17 21H303V104Q210 112 17 140Z','#f0d7d4','#ba9ea4');
 for(let j=0;j<5;j++)for(let i=0;i<7;i++){let x=29+i*13,y=35+j*17+(i%2)*4;if(y<125)v+=rbc(x,y,9,.32)}
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){let x=129+i*23,y=43+j*22+(i%2)*4;if(y<111)v+=rbc(x,y,9,.32)}
 for(let i=0;i<6;i++){let x=231+(i%3)*28,y=44+Math.floor(i/3)*34+(i%2)*4;v+=rbc(x,y,9,.32)}
 v+=p('M117 18V124M218 18V112',ink,1.2)+t(25,17,'Thick head')+t(129,17,'Monolayer')+t(227,17,'Feather edge')+t(18,153,'Compare cells where they just separate');
}
if(id==='diskocyte'){v=rbc(88,76,48,.34)+f('M177 70Q192 50 212 65Q237 79 260 65Q278 51 293 70V83Q278 101 260 87Q237 74 212 87Q192 101 177 83Z',pink,edge,1.5)+line(88,76,135,31)+t(137,29,'Central pallor')+t(54,143,'En face')+t(201,115,'Side profile')+t(19,16,'Mature erythrocyte · no nucleus')+t(182,131,'Biconcave disc');}
if(id==='reticulocyte'){v=rbc(51,73,29)+e(155,73,32,32,'#c5a4be',edge,1)+e(256,73,32,32,'#c5c2d6','#a69bb7');v+=p('M239 54l8 6 8 -7 9 7 -3 9 8 9M247 60l-5 10 8 8 2 13M250 78l14 4 7 7M242 70l-7 8M261 69l10 -4',violet,2.1)+e(239,54,2.3,2.3,violet)+e(255,53,2.6,2.6,violet)+e(269,78,2.4,2.4,violet)+e(232,90,1.8,1.8,violet)+t(18,121,'Mature RBC')+t(110,121,'Polychromasia')+t(222,121,'Supravital RNA')+t(19,17,'Residual RNA: different staining methods');}
if(id==='size-color'){v=rbc(51,76,27,.34)+rbc(155,76,20,.61)+e(254,76,30,40,pink,edge)+e(254,76,10,12,pallor)+t(24,128,'Normal')+t(117,115,'Microcytic')+t(118,129,'Hypochromic')+t(219,128,'Macro-ovalocyte')+t(16,16,'Compare size and central pallor separately');}
if(id==='shape'){v=rbc(37,77,24)+e(116,77,20,20,edge,'#953b50')+rbc(196,77,25,.62)+e(196,77,8,8,pink)+f('M262 53L299 77L274 101L257 83L268 74Z',pink,edge,1.7)+t(16,124,'Normal')+t(88,124,'Spherocyte')+t(171,124,'Target cell')+t(253,124,'Fragment')+t(16,17,'Shape clues · compare several fields');}
if(id==='neutrophil'){v=segmented(119,79,58)+rbc(36,116,26)+line(148,70,189,29)+t(195,32,'Nuclear lobes')+line(118,66,190,57)+t(193,60,'Thin bridges')+line(160,96,190,103)+t(193,106,'Fine granules')+t(16,155,'RBC comparator')+t(19,15,'Segmented neutrophil');}
if(id==='nuclear'){v=segmented(56,74,41,'band')+segmented(160,74,43)+segmented(261,74,43,'hyper')+t(37,133,'Band')+t(125,133,'Segmented')+t(228,133,'Hypersegmented')+t(18,16,'Assess chromatin and nuclear segmentation');}
if(id==='neutrophil-granules'){v=cell(80,78,56)+e(64,74,21,20,nuc)+e(103,82,21,20,nuc)+p('M77 77L90 81',nuc,5)+gran(80,78,55,65,'#aa809f',2.1,[[64,74,23],[103,82,23]])+e(175,38,12,12,nuc)+t(195,42,'Primary · MPO')+e(175,71,9,9,'#ba889a')+t(195,74,'Specific · LF')+e(175,101,6.5,6.5,'#d2a3bd')+t(195,104,'Gelatinase · MMP9')+e(175,131,5,5,bg,violet,1.6)+t(195,134,'Secretory vesicle')+t(15,15,'Granule classes · symbolic inset');}
if(id==='eosinophil'){let x=89,y=76,r=57;v=cell(x,y,r)+p('M67 65L110 84',nuc,7)+e(63,61,22,27,nuc)+e(113,87,22,27,nuc)+gran(x,y,r,75,orange,3.4,[[63,61,27],[113,87,27]])+e(249,79,49,32,'#df967b',orange,2)+f('M210 80L232 73L286 78L270 87L210 85Z','#704659')+line(250,79,250,37)+t(206,31,'Crystalloid core')+t(190,121,'Granule · TEM inset')+t(19,15,'Eosinophil');}
if(id==='basophil'){let x=100,y=76,r=57;v=cell(x,y,r)+p('M72 49C114 23 144 67 96 76S56 114 116 114',nuc,24)+gran(x,y,r,70,violet,5)+rbc(28,125,24)+line(132,48,195,29)+t(200,32,'Coarse granules')+line(111,100,194,103)+t(198,106,'Lobulated nucleus')+t(197,120,'may be obscured')+t(17,16,'Basophil');}
return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Blood teaching diagram: ${id}"><rect width="320" height="162" rx="12" fill="${bg}"/>${v}</svg>`;
}
