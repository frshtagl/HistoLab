// Original nonquantitative ovarian cycle teaching schematics.
export function ovarianCycleGraphic(id){
const bg='#faf7f1',ink='#344551',lav='#d9cbe6',purple='#9d83b4',pink='#e4a4b5',rose='#b56e8a',gold='#e8c786',amber='#c28d57',teal='#91c7bd',dark='#507d76',nuc='#6e5285',blue='#a1c9df',red='#a34e65',clot='#b56a79',cream='#f4e8cc',w='#fffdf7';
const e=(x,y,rx,ry,c=nuc,s='none',sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
const f=(d,c,s=ink,sw=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const p=(d,c=ink,sw=1)=>f(d,'none',c,sw);
const t=(x,y,s,size=10)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="${size}" fill="${ink}" font-weight="600">${s}</text>`;
const l=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`);
const box=(x,y,W,H,c,s=ink)=>f(`M${x} ${y}h${W}v${H}h-${W}Z`,c,s,.7);
const cell=(x,y,r,c=pink)=>f('M'+(x-r*.86)+' '+(y-r*.5)+' Q'+(x-r*.42)+' '+(y-r*.95)+' '+(x+r*.15)+' '+(y-r*.87)+' L'+(x+r*.86)+' '+(y-r*.4)+' Q'+(x+r*1.03)+' '+(y+r*.14)+' '+(x+r*.58)+' '+(y+r*.72)+' L'+(x-r*.3)+' '+(y+r*.86)+' Q'+(x-r)+' '+(y+r*.38)+' '+(x-r*.86)+' '+(y-r*.5)+'Z',c,rose,.7)+e(x-r*.11,y+r*.07,r*.33,r*.31,nuc);
const irregular=(x,y,rx,ry,n=80,amp=.1,phase=0)=>Array.from({length:n},(_,i)=>{let q=2*Math.PI*i/n,v=1+amp*Math.sin(7*q+phase)+amp*.35*Math.cos(11*q);return (i?'L':'M')+(x+rx*v*Math.cos(q)).toFixed(1)+' '+(y+ry*v*Math.sin(q)).toFixed(1)}).join('')+'Z';
const ring=(x,y,r,ry,n,rad,c,phase=0)=>Array.from({length:n},(_,i)=>{let q=(i+.5)*2*Math.PI/n+phase;return cell(x+r*Math.cos(q),y+ry*Math.sin(q),rad,c)}).join('');
const folded=(x,y,rx,ry,core=clot)=>f(irregular(x,y,rx,ry,80,.055),gold,amber)+f(irregular(x,y,rx*.87,ry*.84,80,.08,1),pink,rose)+f(irregular(x,y,rx*.44,ry*.43,70,.21,2),core,red,.8)+ring(x,y,rx*.91,ry*.88,28,Math.max(2,ry*.072),gold)+ring(x,y,rx*.68,ry*.63,21,Math.max(2,ry*.1),pink);
const scar=(x,y,rx,ry)=>f(irregular(x,y,rx,ry,68,.19,2),cream,purple,1.5)+p(`M${x-rx*.8} ${y}Q${x-rx*.4} ${y-ry*.7} ${x} ${y}T${x+rx*.75} ${y}`,amber,1.7)+p(`M${x-rx*.5} ${y+ry*.5}Q${x} ${y-ry*.1} ${x+rx*.5} ${y+ry*.4}`,amber,1.4);
let s='';
switch(id){
case 'rupture':{
s=f('M18 57Q70 49 106 53Q137 52 146 38L149 53Q110 70 105 98Q108 128 158 139Q217 135 227 103Q227 71 169 50L173 37Q187 52 215 52Q265 44 302 55V145H18Z',lav,purple,1.2);
s+=f('M149 53Q110 68 105 98Q108 128 158 139Q217 135 227 103Q227 71 169 50L168 61Q212 76 213 100Q207 121 159 125Q122 117 120 99Q125 75 151 65Z',pink,rose,1.4)+f('M151 65Q124 76 120 99Q124 118 159 125Q207 121 213 100Q212 76 168 61L166 54L154 54Z',blue,'none')+p('M154 54L151 65Q124 76 120 99Q124 118 159 125Q207 121 213 100Q212 76 168 61L166 54',dark,1);
s+=ring(160,25,15,12,12,3.2,teal)+e(160,25,8,8,gold,amber)+e(160,23,2.6,2.6,nuc)+p('M160 53V43',ink,1.5)+f('M160 39l-4 7h8Z',ink);
s+=t(6,14,'Cumulus–oocyte complex',9)+l(128,17,143,24)+t(215,17,'Stigma')+l(228,21,173,39)+t(18,155,'Residual follicular wall',9)+l(142,146,128,123);break;}
case 'hemorrhagicum':{
s=e(153,82,108,65,lav,purple)+folded(153,82,86,54,clot);
for(let i=0;i<25;i++){let q=i*2.399,r=10+(i%6)*4;s+=e(153+r*Math.cos(q),82+r*.66*Math.sin(q),2.4,1.4,red)}
s+=p('M123 68l33 29m-24 -25l43 6m-49 12l45 -18',cream,.9)+t(9,14,'Collapsed wall')+l(89,18,106,43)+t(225,149,'Blood and fibrin',9)+l(234,139,183,96);break;}
case 'luteal-architecture':{
s=e(157,82,110,68,lav,purple)+folded(157,82,96,59,cream);
for(const q of [0.55,2.2,3.7,5.25]){let X=157+91*Math.cos(q),Y=82+54*Math.sin(q),x=157+49*Math.cos(q),y=82+29*Math.sin(q);s+=p(`M${X} ${Y}Q${157+66*Math.cos(q+.18)} ${82+39*Math.sin(q+.18)} ${x} ${y}`,amber,8)+p(`M${X} ${Y}L${x} ${y}`,red,2)}
s+=t(4,14,'Luteal folds')+l(70,17,100,46)+t(220,14,'Vascular septa',9)+l(244,18,197,43)+t(227,152,'Residual core')+l(244,143,178,96);break;}
case 'luteal-cells':{
s=box(15,27,290,112,lav,purple)+f('M208 27H305V139H222Q203 116 221 96Q204 67 208 27Z',gold,amber);
[[40,48],[77,48],[114,48],[151,48],[186,48],[58,82],[95,82],[132,82],[169,82],[39,115],[77,115],[114,115],[151,115],[182,115]].forEach(([x,y])=>s+=cell(x,y,18,pink));
for(let i=0;i<13;i++){let x=232+(i%3)*21,y=40+Math.floor(i/3)*21;s+=cell(x,y,8,gold)}
s+=p('M196 28Q218 49 205 74Q190 94 207 137',red,4)+t(14,14,'Large granulosa-lutein')+l(118,17,101,32)+t(207,155,'Small theca-lutein',9)+l(244,145,257,112);break;}
case 'steroid-organelles':{
s=e(142,82,91,65,pink,rose,1.5)+e(117,80,27,27,'#c2a6cc',nuc,1)+e(112,76,6,6,nuc);
for(let i=0;i<6;i++)s+=p(`M${154+i*4} ${31+i*6}q23 -9 36 6q-23 13 -31 1q-6 15 22 14`,teal,2);
for(const [x,y] of [[74,48],[77,112],[154,115],[202,99]])s+=e(x,y,12,7,amber,rose)+p(`M${x-8} ${y}q4 -7 8 0t8 0`,red,1.2);
for(const [x,y,r] of [[147,53,6],[175,108,8],[91,36,5],[135,123,6]])s+=e(x,y,r,r,gold,amber);
s+=t(215,15,'Smooth ER')+l(239,18,183,41)+t(4,14,'Mitochondria')+l(77,17,75,41)+t(214,151,'Lipid droplets')+l(229,140,179,114);break;}
case 'angiogenesis':{
s=box(12,28,143,108,gold,amber)+box(165,28,143,108,gold,amber)+box(12,72,143,64,teal,dark)+box(165,72,143,64,pink,rose)+p('M12 71H155',ink,2);
for(let i=0;i<7;i++)s+=e(24+i*18,88,3,5,nuc)+e(24+i*18,111,3,5,nuc);
for(let i=0;i<5;i++)s+=cell(181+(i%3)*40,88+Math.floor(i/3)*30,13,pink);
s+=p('M18 52Q47 41 79 52T147 52',red,4)+p('M169 52Q200 40 232 52T302 52M201 48V104L204 132M278 48L285 76V128',red,4);
s+=t(13,17,'Before ovulation')+t(174,17,'Luteal ingrowth')+t(16,151,'Basal lamina',9)+l(87,142,82,71)+t(185,151,'New capillaries',9)+l(242,142,284,122);break;}
case 'luteal-enzymes':{
s=box(11,27,147,112,pink,rose)+box(162,27,147,112,gold,amber)+cell(83,73,28,pink)+cell(235,73,23,gold)+t(18,15,'Granulosa-lutein')+t(179,15,'Theca-lutein')+t(18,119,'CYP11A1 / 3β-HSD',9)+t(170,119,'CYP11A1 / 3β-HSD',9)+t(30,135,'Aromatase',9)+t(211,135,'CYP17A1',9)+t(70,155,'Both contribute progesterone synthesis',9);break;}
case 'luteolysis':{
s=box(13,28,140,107,pink,rose)+box(167,28,140,107,cream,amber);
for(const [x,y] of [[32,48],[72,48],[112,48],[51,93],[92,94],[129,101]])s+=cell(x,y,17,pink);
s+=p('M18 74Q50 57 79 76T146 73',red,5)+p('M173 72Q205 66 233 78T301 73',red,1.6);
for(const [x,y,r] of [[185,48,8],[221,47,9],[273,46,10],[295,92,8],[191,106,8],[230,112,7],[263,104,9]])s+=e(x,y,r,r*.7,'#dcb8c5',rose)+e(x-1,y,2.2,2.5,nuc);for(const [x,y] of [[206,94],[251,54],[285,114]])s+=e(x,y,1.6,2,nuc);
s+=t(19,15,'Active luteal tissue')+t(178,15,'Regressing tissue')+t(19,150,'Vascularity and output',9)+t(181,150,'Remodeling and cell loss',9);break;}
case 'albicans':{
s=e(155,81,109,63,lav,purple)+scar(155,82,72,42);
for(let i=0;i<6;i++){let q=i*1.23;s+=e(155+33*Math.cos(q),82+17*Math.sin(q),3,1.3,nuc)}
s+=t(7,15,'Hyalinized collagen')+l(113,18,131,57)+t(218,149,'Ovarian stroma')+l(243,139,236,108);break;}
case 'rescue':{
s=box(12,25,135,101,lav,purple)+box(173,25,135,101,lav,purple)+folded(79,74,48,38,cream)+scar(240,76,35,22);
s+=t(20,15,'hCG-supported')+t(183,15,'No luteal rescue')+p('M79 128V142',red,2)+f('M79 145l-4 -7h8Z',red)+t(16,157,'Progesterone support',9)+t(196,146,'Structural regression',9);break;}
case 'cysts':{
s=e(76,83,61,55,lav,purple)+folded(76,83,48,42,clot)+e(237,83,73,58,lav,purple)+f(irregular(237,83,65,52,72,.07),pink,rose)+f(irregular(237,83,53,42,72,.09),clot,red)+p('M204 66l51 33m-45 -23l49 9m-58 11l52 -25',cream,1.1)+t(10,16,'Typical luteal body',9)+t(170,16,'Hemorrhagic luteal cyst',9)+t(179,151,'Distended blood space',9)+l(219,140,228,103);break;}
case 'aging':{
s=e(81,79,70,57,lav,purple)+e(241,79,68,46,lav,purple)+e(80,88,27,19,gold,amber);
for(const [x,y,r] of [[41,56,7],[68,39,6],[102,48,8],[121,72,11],[49,111,9],[111,115,6]])s+=e(x,y,r,r,teal,dark)+e(x,y,r*.54,r*.54,gold,amber)+e(x,y,r*.17,r*.17,nuc);
s+=scar(231,73,25,19)+p('M199 92Q219 70 266 91',purple,3)+p('M214 102Q244 88 286 102',purple,2)+p('M294 79L260 79',red,5)+p('M294 79L260 79',cream,2)+t(17,13,'Reproductive age',9)+t(188,13,'Postmenopausal',9)+t(9,153,'Follicles and stroma',9)+t(185,153,'Scars and fibrosis',9)+l(224,143,228,88);break;}
default:throw Error('Unknown ovarian cycle station '+id);
}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original ovarian cycle schematic: ${id}"><rect width="320" height="162" rx="9" fill="${bg}"/>${s}</svg>`;
}
