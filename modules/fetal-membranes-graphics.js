// Original nonquantitative schematic vector geometry; not patient micrographs.
export function membraneGraphic(id){
const bg='#fcf7f2',ink='#354654',nuc='#67467e',epi='#b8789e',st='#f1d8de',mus='#be829a',dec='#e6aaa2',white='#fffdf8',gold='#edd193',blue='#b2d6e5',red='#c36e83',pink='#f0b9bd',teal='#83bcb7',lav='#d9cbe9',matrix='#deeced';
const P=(d,c,s=ink,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const E=(x,y,rx,ry,c=nuc,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const R=(x,y,w,h,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${s}" stroke-width=".8"/>`;
const T=(x,y,t,z=10)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="600" font-size="${z}" fill="${ink}">${t}</text>`;
const L=(x,y,X,Y,c=ink,w=.8)=>P(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x);return L(x,y,X,Y,c,1.5)+P(`M${X} ${Y}l${-6*Math.cos(a-.5)} ${-6*Math.sin(a-.5)}L${X-6*Math.cos(a+.5)} ${Y-6*Math.sin(a+.5)}z`,c,c,.5)};
const dots=(x,y,w,h,n=25,c=nuc)=>Array.from({length:n},(_,i)=>E(x+(i*23.71+3)%w,y+(i*19.33+2)%h,1.7,1,c)).join('');
const strands=(x,y,w,h,n=25,c=epi)=>Array.from({length:n},(_,i)=>{let X=x+(i*19.7+3)%(w-15),Y=y+(i*13.2+2)%h;return P(`M${X} ${Y}q7 -4 15 0`,'none',c,1.2)}).join('');
const cells=(x,y,w,n=12,h=16)=>Array.from({length:n},(_,i)=>R(x+i*w/n,y,w/n,h,lav,epi)+E(x+(i+.5)*w/n,y+h*.52,2.4,3.3,nuc)).join('');
const star=(x,y,r=7)=>P(`M${x-r} ${y}l${r*.65} -${r*.3} ${r*.35} -${r*.7} ${r*.3} ${r*.7} ${r*.75} ${r*.2} -${r*.75} ${r*.4} -${r*.3} ${r*.7} -${r*.3} -${r*.65}Z`,teal,epi,.6)+E(x,y,2,1.7,nuc);
function vessel(x,y,rx,ry,isA,closed=false){let f=E(x,y,rx,ry,mus,epi,1.1)+E(x,y,rx*(isA?.67:.84),ry*(isA?.67:.8),isA?gold:st,epi,.8);
for(let i=0;i<13;i++){let a=i*Math.PI*2/13;f+=E(x+(rx*.89)*Math.cos(a),y+(ry*.89)*Math.sin(a),Math.min(rx*.13,3.4),1.1,nuc)}
if(closed){let r=rx*.22;f+=P(`M${x} ${y-r}l${r*.2} ${r*.8} ${r*.8} ${r*.2} -${r*.8} ${r*.2} -${r*.2} ${r*.8} -${r*.2} -${r*.8} -${r*.8} -${r*.2} ${r*.8} -${r*.2}Z`,blue,ink,1.1);}
else f+=E(x,y,rx*(isA?.40:.65),ry*(isA?.37:.60),isA?blue:pink,ink,1.3);return f;}
const neut=(x,y)=>E(x,y,5,5,white,epi,.5)+E(x-1.9,y,1.7,1.8,nuc)+E(x+1,y-1.6,1.8,1.7,nuc)+E(x+1.9,y+1.8,1.7,1.8,nuc);
function layers(x,y,w,weak=false){let f=cells(x,y,w,14,12)+R(x,y+12,w,3,epi)+R(x,y+15,w,weak?18:13,gold)+R(x,y+(weak?33:28),w,weak?21:16,st)+R(x,y+(weak?54:44),w,weak?22:17,matrix)+R(x,y+(weak?76:61),w,15,st)+R(x,y+(weak?91:76),w,weak?8:17,epi)+R(x,y+(weak?99:93),w,weak?9:15,dec);
f+=strands(x+2,y+18,w-4,weak?12:8,weak?7:22,epi)+dots(x+3,y+(weak?36:31),w-6,weak?15:10,weak?5:15)+strands(x+3,y+(weak?79:64),w-5,9,weak?6:14,epi)+dots(x+3,y+(weak?94:79),w-6,weak?3:12,weak?7:22,white)+dots(x+3,y+(weak?102:96),w-6,weak?5:11,weak?5:12);
return f;}
let s='';
switch(id){
case 'cord':
s=E(102,81,87,70,epi,ink,1)+E(102,81,82,65,matrix,epi,.7);
for(let i=0;i<26;i++){let a=i*2.4,r=18+(i%6)*10;let x=102+r*Math.cos(a),y=81+r*.77*Math.sin(a);s+=star(x,y,4)}
s+=vessel(83,100,37,29,false)+vessel(57,52,21,19,true)+vessel(132,50,22,20,true);
s+=T(202,23,'Amniotic lining')+L(199,25,159,26)+T(202,52,'Two arteries')+L(199,53,152,50)+T(202,93,'One vein')+L(199,96,116,101)+T(202,132,'Wharton’s jelly')+L(199,134,154,121);break;
case 'artery':
s=vessel(81,80,60,48,true)+vessel(237,80,60,48,false)+T(23,20,'Umbilical artery')+T(194,20,'Umbilical vein')+T(11,140,'Thick muscular wall')+T(173,140,'Wider lumen')+T(174,152,'Muscular wall persists',9)+L(80,130,80,110)+L(237,130,237,104);break;
case 'closure':
s=vessel(76,77,56,47,true)+vessel(242,77,56,47,true,true)+T(20,18,'Patent artery')+T(180,18,'Contracted artery')+arrow(137,77,181,77,red);
for(let i=0;i<6;i++){let a=i*Math.PI/3;s+=arrow(242+48*Math.cos(a),77+38*Math.sin(a),242+22*Math.cos(a),77+17*Math.sin(a),ink)}
s+=T(13,140,'Hydrated inner layer')+T(173,140,'Inward buckling')+T(173,152,'Schematic lumen closure',9);break;
case 'jelly':
s=R(12,20,184,130,matrix,epi);
for(let i=0;i<20;i++){let X=19+(i*31)%151,Y=27+(i*19)%115;s+=P(`M${X} ${Y}q15 -10 21 1`,'none',epi,1.2)}
for(let i=0;i<12;i++)s+=star(26+(i*37)%151,33+(i*29)%101,10);
s+=T(207,32,'Hydrated matrix')+L(203,34,179,35)+T(207,76,'Stellate stromal')+T(207,88,'cells')+L(203,78,155,68)+T(207,122,'Collagen fibers')+L(203,123,178,113);break;
case 'regions':
s=E(101,79,84,66,epi,ink)+E(101,79,78,60,lav,epi)+E(101,79,66,47,matrix,'none')+E(100,96,40,26,teal,'none')+E(59,51,26,22,teal,'none')+E(142,51,25,22,teal,'none')+vessel(100,96,29,17,false)+vessel(59,51,18,15,true)+vessel(142,51,18,15,true);
s+=T(202,24,'Subamniotic')+L(198,26,152,24)+T(202,63,'Perivascular')+L(198,65,166,52)+T(202,110,'Intervascular')+L(198,111,102,66)+T(202,138,'Diffuse matrix')+L(198,140,141,129);break;
case 'remnants':
s=R(11,32,138,109,matrix,epi)+R(170,32,138,109,matrix,epi)+E(80,85,32,27,lav,epi)+E(80,85,22,15,white,epi)+E(239,85,32,27,st,epi)+E(239,85,21,15,white,epi);
for(let i=0;i<12;i++){let a=i*Math.PI/6;s+=E(80+26*Math.cos(a),85+20*Math.sin(a),3.5,2.2,nuc)+E(239+26*Math.cos(a),85+20*Math.sin(a),2,4,nuc)}
s+=T(18,17,'Allantoic-type')+T(180,17,'Vitelline-type')+T(23,150,'Small epithelial duct',9)+T(179,150,'Intestinal-like lining',9);break;
case 'cysts':
s=R(11,28,140,119,matrix,epi)+R(169,28,140,119,matrix,epi)+vessel(36,118,15,12,true)+vessel(126,118,18,12,false)+E(81,73,40,29,epi,ink)+E(81,73,34,23,white,epi);
for(let i=0;i<12;i++){let a=i*Math.PI/6;s+=E(81+37*Math.cos(a),73+26*Math.sin(a),2,1.3,nuc)}
s+=vessel(193,118,15,12,true)+vessel(283,118,18,12,false)+P('M202 62Q225 40 262 50Q284 62 275 93Q238 117 204 95Q191 82 202 62Z',white,teal,1.3);
s+=T(31,17,'True cyst')+T(191,17,'Pseudocyst')+T(14,157,'Epithelial lining',9)+T(173,157,'No epithelial lining',9);break;
case 'layers':
s=layers(13,20,184);
s+=T(206,18,'Amniotic fluid')+L(203,20,184,13)+T(206,33,'Amniotic lining')+L(203,35,193,26)+T(206,50,'Compact layer')+L(203,52,193,41)+T(206,65,'Fibroblast layer')+L(203,67,193,58)+T(206,82,'Spongy layer')+L(203,84,193,72)+T(206,98,'Chorionic stroma')+L(203,100,193,88)+T(206,116,'Trophoblast')+L(203,118,193,104)+T(206,135,'Decidua')+L(203,137,193,123);break;
case 'amnion':
s=R(14,16,184,14,blue)+cells(14,30,184,12,25)+R(14,55,184,4,epi)+R(14,59,184,28,gold)+strands(16,61,180,22,36,epi)+R(14,87,184,26,st)+dots(17,91,178,18,18)+R(14,113,184,35,matrix)+strands(18,117,170,27,9,epi);
s+=T(209,22,'Fluid')+T(209,42,'Epithelium')+L(205,44,195,42)+T(209,58,'Basement mem.',9)+L(205,60,194,57)+T(209,79,'Compact layer')+L(205,81,194,73)+T(209,105,'Fibroblast layer')+L(205,107,193,99)+T(209,136,'Spongy layer')+L(205,138,192,132);break;
case 'twins':
for(let i=0;i<2;i++){let x=11+158*i;s+=R(x,28,139,27,blue)+cells(x,55,139,10,10)+R(x,65,139,7,gold);let y=72;if(i===1){s+=R(x,y,139,17,st,epi)+R(x,y+17,139,17,st,epi)+P(`M${x} ${y+17}h139`,'none',epi,1.5);y+=34;}s+=R(x,y,139,7,gold)+cells(x,y+7,139,10,10)+R(x,y+17,139,i===1?14:27,blue)}
s+=T(13,17,'Monochorionic diamniotic',8.5)+T(171,17,'Dichorionic diamniotic',8.5)+T(13,140,'Two apposed amnia',9)+T(172,150,'Two amnia / two chorions',9)+T(28,43,'Amniotic fluid',9)+T(189,43,'Amniotic fluid',9)+T(184,87,'Apposed chorions',9);break;
case 'rupture':
s=layers(13,26,134)+layers(173,26,134,true)+T(15,17,'Reference membrane')+T(175,17,'Remodeled region')+T(15,150,'Dense compact collagen',9)+T(175,150,'Swollen, altered matrix',9);break;
case 'inflammation':
s=layers(12,20,133)+vessel(243,85,62,48,true);
for(let i=0;i<18;i++)s+=neut(18+(i*19)%118,91+(i*7)%34);
for(let i=0;i<12;i++){let a=i*Math.PI/7.4;s+=neut(243+46*Math.cos(a),85+35*Math.sin(a))}
s+=T(15,14,'Maternal response')+T(179,14,'Fetal response')+T(17,143,'Chorioamnionitis',9)+T(180,143,'Umbilical vasculitis',9)+T(180,154,'May extend into jelly',9);break;
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original umbilical cord and fetal membrane schematic: '+id+'"><rect width="320" height="162" rx="12" fill="'+bg+'"/>'+s+'</svg>';
}
