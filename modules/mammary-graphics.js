// Original nonquantitative teaching schematics, not patient micrographs.
export function mammaryGraphic(id){
const bg='#fcf7f3',ink='#374652',st='#f1ced7',sep='#d9a5b5',epi='#b9789d',nuc='#694b82',teal='#86bdb6',milk='#f8e7cf',white='#fffdf8',gold='#eec97c',fat='#fff2d8',red='#b75c73',blue='#add2df',lav='#d9cbe8';
const P=(d,c,s=ink,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const R=(x,y,w,h,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${s}" stroke-width=".8"/>`;
const E=(x,y,rx,ry,c=nuc,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const T=(x,y,t,z=10)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="${z}" font-weight="600" fill="${ink}">${t}</text>`;
const L=(x,y,X,Y,c=ink,w=.8)=>P(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x);return L(x,y,X,Y,c,1.5)+P(`M${X} ${Y}l${-6*Math.cos(a-.5)} ${-6*Math.sin(a-.5)}L${X-6*Math.cos(a+.5)} ${Y-6*Math.sin(a+.5)}z`,c,c,.5)};
const dots=(x,y,w,h,n=25,c=nuc)=>Array.from({length:n},(_,i)=>E(x+(i*23.71+3)%w,y+(i*19.33+2)%h,1.6,1,c)).join('');
const strands=(x,y,w,h,n=22,c=epi)=>Array.from({length:n},(_,i)=>{let X=x+(i*17.7+4)%(w-14),Y=y+(i*13.3+2)%h;return P(`M${X} ${Y}q7 -4 14 0`,'none',c,1.25)}).join('');
const adip=(x,y,r=10)=>E(x,y,r,r*.91,fat,sep,.7)+E(x+r*.68,y+r*.52,1.9,1.2,nuc);
function ac(x,y,rx,ry,active=false){
 let f=E(x,y,rx,ry,teal,ink,.55)+E(x,y,rx-1.7,ry-1.7,epi,ink,.4)+E(x,y,rx*(active?.73:.34),ry*(active?.69:.33),active===true?milk:white,epi,.5);
 for(let i=0;i<(rx>13?10:7);i++){let a=i*Math.PI*2/(rx>13?10:7),aX=rx-(active?3.1:rx*.3),aY=ry-(active?2.9:ry*.3);f+=E(x+aX*Math.cos(a),y+aY*Math.sin(a),Math.min(rx*.13,2.1),Math.min(ry*.14,1.65),nuc)}
 if(active===true)f+=E(x+rx*.10,y-ry*.12,Math.max(1,rx*.13),Math.max(1,ry*.13),gold);
 return f;
}
const tree=(ds,r=5)=>ds.map(d=>P(d,'none',teal,r*2+5)).join('')+ds.map(d=>P(d,'none',epi,r*2+2)).join('')+ds.map(d=>P(d,'none',white,r*2-1)).join('');
function branching(ds,ends,r=3,active=false){
let f=ds.map(d=>P(d,'none',teal,r*2+5)).join('')+ends.map(([X,Y,rx,ry])=>E(X,Y,rx,ry,teal,ink,.4)).join('');
f+=ds.map(d=>P(d,'none',epi,r*2+2)).join('')+ends.map(([X,Y,rx,ry])=>E(X,Y,rx-1.5,ry-1.5,epi)).join('');
let lum=active===true?milk:white;
f+=ds.map(d=>P(d,'none',lum,r*2-1)).join('')+ends.map(([X,Y,rx,ry])=>E(X,Y,rx*(active?.72:.38),ry*(active?.68:.40),lum)).join('');
for(const [X,Y,rx,ry] of ends){for(let i=0;i<7;i++){let a=i*Math.PI*2/7;f+=E(X+(rx-2.5)*Math.cos(a),Y+(ry-2.5)*Math.sin(a),Math.min(1.7,rx*.16),Math.min(1.4,ry*.17),nuc)}}
return f;}
const lob=(x,y,scale=1,active=false)=>{let f=E(x,y,34*scale,29*scale,st,sep,.8);let ds=[`M${x-39*scale} ${y}H${x-5*scale}`,`M${x-5*scale} ${y}L${x+6*scale} ${y-10*scale}`,`M${x-5*scale} ${y}L${x+6*scale} ${y+10*scale}`],ends=[];
 for(let i=0;i<7;i++){let a=i*Math.PI*2/7,X=x+20*scale*Math.cos(a),Y=y+19*scale*Math.sin(a);ends.push([X,Y,(active?11:8)*scale,(active?10:7)*scale]);let j=Y<y?-10:10;let bx=X<x-4*scale?x-5*scale:x+6*scale,by=X<x-4*scale?y:y+j*scale;ds.push(`M${bx} ${by}Q${(bx+X)/2} ${Y} ${X} ${Y}`)}
 return f+branching(ds,ends,1.8*scale,active)};
let s='';
switch(id){
case 'architecture':
s=R(13,16,181,131,sep,epi);
for(let j=0;j<5;j++)for(let i=0;i<6;i++)s+=adip(26+i*29+(j%2)*4,29+j*25,11);
s+=P('M36 25Q49 58 79 66Q115 72 128 136','none',st,20)+P('M136 22Q129 50 99 74','none',st,14)+lob(58,48,.72)+lob(141,111,.85)+tree(['M84 61Q101 73 113 99'],3.3);
s+=T(204,28,'Adipose tissue')+L(201,31,178,31)+T(204,58,'Lobule / TDLU')+L(201,61,83,48)+T(204,102,'Larger duct')+L(201,106,114,92)+T(204,139,'Fibrous septum')+L(201,141,124,143);break;
case 'tdlu':
s=E(143,80,63,60,st,sep,.9);
const ds=['M17 81Q59 81 92 80','M92 80Q112 52 133 43','M92 80Q124 82 145 80','M92 80Q109 110 136 116','M133 43L157 29M133 43L160 49','M145 80L170 66M145 80L186 87','M136 116L156 104M136 116L156 131'];
s+=branching(ds,[[157,29,12,10],[160,49,12,10],[170,66,11,9],[186,87,13,10],[156,104,12,10],[156,131,12,10]],2.8);
s+=T(209,27,'Lobular acini')+L(205,29,170,35)+T(209,64,'Terminal duct')+L(205,67,47,79)+T(209,101,'Branching tree')+L(205,103,121,112)+T(209,136,'Delicate stroma')+L(205,137,179,122);break;
case 'ducts':
s=R(12,15,182,135,st,epi)+strands(16,18,174,126,31)+tree(['M17 75H71','M71 75Q103 38 145 31','M71 75Q115 77 166 64','M71 75Q109 100 160 126'],6.1)+ac(149,31,13,11)+ac(166,64,12,10)+ac(160,126,13,11)+P('M134 36L149 31M148 69L166 64M145 114L160 126','none',white,4);
s+=T(204,29,'Terminal acini')+L(201,31,156,31)+T(204,70,'Larger duct')+L(201,72,38,74)+T(204,111,'Small ductules')+L(201,114,147,118)+T(13,157,'Branching conduits, no obligatory reservoir',9);break;
case 'bilayer':
s=R(16,112,181,34,st,sep)+dots(20,116,170,24,20)+R(16,109,181,3,nuc);
for(let i=0;i<8;i++){let x=16+i*22.6;s+=E(x+11,102,10,6,teal,ink,.8)+E(x+11,102,3.4,1.6,nuc)+R(x,48,22.6,48,epi,ink)+E(x+11,82,4,6,nuc)}
s+=P('M16 48H197','none',ink,1)+T(16,28,'Duct lumen')+T(207,57,'Luminal cells')+L(204,61,195,72)+T(207,99,'Myoepithelium')+L(204,102,193,102)+T(207,116,'Basement mem.',9)+L(204,118,193,111)+T(207,141,'Stroma');break;
case 'stroma':
s=R(13,19,185,127,sep,epi)+strands(16,23,178,119,38)+E(84,80,55,45,st,epi,.7);
for(let i=0;i<7;i++){let a=i*Math.PI*2/7;s+=ac(84+33*Math.cos(a),80+29*Math.sin(a),11,10)}
s+=dots(76,67,20,23,10)+adip(166,35,17)+adip(164,125,16)+E(167,79,18,9,blue,red,1.2);
s+=T(208,28,'Interlobular fat')+L(204,29,175,35)+T(208,62,'Collagen septa')+L(204,64,175,60)+T(208,103,'Intralobular')+T(208,115,'stroma')+L(204,105,93,84)+T(208,143,'Vessel')+L(204,140,167,80);break;
case 'pregnancy':
for(let k=0;k<2;k++){let x=11+k*158;s+=R(x,26,139,118,sep,epi);for(let i=0;i<9;i++)s+=adip(x+15+(i%3)*44,41+Math.floor(i/3)*40,12);if(k===0){s+=lob(x+70,79,.72)}else{for(let i=0;i<3;i++)s+=lob(x+40+(i%2)*65,60+Math.floor(i/2)*51,.85,'pregnancy')}}
s+=T(18,17,'Resting')+T(180,17,'Pregnancy expansion')+T(19,155,'Sparse acini',9)+T(174,155,'Lobuloalveolar growth',9);break;
case 'lactation':
s=R(14,19,185,128,st,epi);for(let i=0;i<9;i++){let x=42+(i%3)*57+(Math.floor(i/3)%2)*3,y=42+Math.floor(i/3)*43;s+=ac(x,y,24,19,true)}s+=T(209,29,'Secretory cells')+L(205,31,176,30)+T(209,65,'Milk-filled lumen')+L(205,68,156,46)+T(209,105,'Myoepithelial rim')+L(205,108,180,126)+T(209,142,'Thin stroma')+L(205,144,189,141);break;
case 'secretion':
s=R(16,44,190,88,st,epi)+P('M16 44H206','none',epi,2)+E(52,111,12,9,nuc)+E(153,111,13,9,nuc);
for(let i=0;i<5;i++)s+=P(`M${38+i*3} ${91-i*5}q18 5 34 0`,'none',epi,2)+P(`M${139+i*3} ${91-i*5}q18 5 34 0`,'none',epi,2);
for(let i=0;i<4;i++)s+=P(`M37 ${61+i*4}q16 -5 31 0`,'none',red,1.4);
for(let i=0;i<5;i++)s+=E(43+i*7,48-i%2*5,3,2,white,red);
s+=L(108,44,108,132,epi,1.2)+arrow(58,54,58,24,red)+E(58,19,3,2,red)+E(138,80,11,11,gold,red)+E(166,53,14,12,gold,red)+E(167,38,14,13,gold,epi,2)+E(181,15,9,8,gold,epi,2)+arrow(167,47,181,25,ink);
s+=T(214,19,'Lipid globule')+L(210,21,191,15)+T(214,47,'Apical budding')+L(210,50,178,42)+T(214,80,'Lipid droplet')+L(210,82,148,80)+T(214,113,'Basal nuclei')+L(210,115,164,111)+T(18,153,'Protein exocytosis',9)+T(130,153,'Lipid release',9);break;
case 'ejection':
s=branching(['M70 59Q70 94 110 126','M158 59Q151 100 110 126','M110 126V150'],[[70,59,42,34],[158,59,33,26]],5,true);
for(let i=0;i<5;i++){let a=i*Math.PI*2/5;s+=arrow(70+52*Math.cos(a),59+42*Math.sin(a),70+42*Math.cos(a),59+34*Math.sin(a),teal)}
s+=arrow(75,98,100,123,red)+arrow(110,128,110,149,red)+T(205,29,'Oxytocin')+T(205,41,'Myoepithelial')+T(205,53,'contraction')+L(201,54,188,61)+T(205,99,'Milk into ducts')+L(201,102,143,104)+T(205,147,'Ejection');break;
case 'involution':
s=R(11,26,141,116,st,epi)+R(169,26,140,116,sep,epi);
for(let i=0;i<8;i++)s+=ac(37+(i%3)*44,48+Math.floor(i/3)*38,20,17,true);
for(let i=0;i<8;i++)s+=adip(186+(i%3)*43,46+Math.floor(i/3)*38,15);
s+=lob(239,87,.67)+T(19,17,'Lactating lobule')+T(178,17,'Regressing lobule')+T(15,154,'Expanded secretory units',9)+T(173,154,'Less epithelial area',9);break;
case 'nipple':
s=P('M12 44H45Q58 44 61 20Q64 8 77 8H109Q122 8 125 20Q128 44 142 44H196V148H12Z',st,epi,1.4)+P('M12 44H45Q58 44 61 20Q64 8 77 8H109Q122 8 125 20Q128 44 142 44H196','none',red,4);
s+=tree(['M83 9Q82 47 77 80T59 145','M105 9Q104 54 110 88T143 145'],4);
for(let i=0;i<18;i++){let x=25+(i*17)%155,y=56+(i*13)%74;s+=E(x,y,5.5,1.9,sep,epi)+E(x,y,2,1,nuc)}
s+=ac(157,74,13,11)+ac(172,82,13,11)+P('M166 76Q170 55 174 44','none',epi,4)+P('M166 76Q170 55 174 44','none',white,2);
s+=T(209,20,'Duct orifices')+L(204,22,103,9)+T(209,51,'Epidermis')+L(204,53,194,44)+T(209,84,'Areolar gland')+L(204,88,180,82)+T(209,129,'Smooth muscle')+L(204,132,174,123);break;
case 'fibroadenoma':
for(let i=0;i<2;i++){let x=10+i*159;s+=R(x,28,141,115,sep,epi)+strands(x+3,32,133,105,34);for(let j=0;j<3;j++){let X=x+38+(j%2)*56,Y=54+Math.floor(j/2)*52;if(i===0)s+=ac(X,Y,23,18);else s+=P(`M${X-24} ${Y-6}Q${X} ${Y-15} ${X+27} ${Y+3}Q${X} ${Y+14} ${X-24} ${Y-6}Z`,white,epi,4)}}
s+=T(18,17,'Pericanalicular')+T(177,17,'Intracanalicular')+T(16,155,'Round patent ducts',9)+T(176,155,'Compressed duct spaces',9);break;
case 'invasion':
s=R(11,27,141,115,st,epi)+R(170,27,140,115,st,epi)+strands(175,31,131,105,35)+E(81,83,47,44,teal,ink)+E(81,83,43,40,epi,ink);
for(let i=0;i<32;i++){let a=i*2.4,r=9+(i%5)*6;s+=E(81+r*Math.cos(a),83+r*Math.sin(a),3.2,3.5,nuc)}
for(let i=0;i<14;i++){let x=188+(i*23)%104,y=48+(i*i*11+i*17)%77;s+=E(x,y,8,6,epi,ink,.65)+E(x,y,3,3.5,nuc)}
s+=T(25,17,'In situ pattern')+T(183,17,'Infiltrative pattern')+T(15,154,'Retained basal boundary',9)+T(173,154,'Nests within stroma',9);break;
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original mammary histology teaching schematic: '+id+'"><rect width="320" height="162" rx="12" fill="'+bg+'"/>'+s+'</svg>';
}
