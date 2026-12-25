// Original educational diagrams, not micrographs or measured reconstructions.
export function pituitaryGraphic(id){
const bg='#fff9f6',ink='#334452',rose='#db9aac',light='#f6cdd5',violet='#c2a7d6',nuc='#614b83',pale='#f0e4d5',teal='#7bbab1',red='#cc6676',blue='#74a9c7',gold='#d7ae64',white='#fffdf8',fiber='#bc9e68';
const P=(d,c='none',s=ink,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const E=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const R=(x,y,w,h,c,s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width=".8"/>`;
const T=(x,y,t,z=10)=>`<text x="${x}" y="${y}" fill="${ink}" font-family="system-ui" font-weight="600" font-size="${z}">${t}</text>`;
const L=(x,y,X,Y,c=ink,w=1)=>P(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const A=(x,y,X,Y,c=ink)=>{const a=Math.atan2(Y-y,X-x);return L(x,y,X,Y,c,1.4)+P(`M${X} ${Y}L${X-5*Math.cos(a-.55)} ${Y-5*Math.sin(a-.55)}L${X-5*Math.cos(a+.55)} ${Y-5*Math.sin(a+.55)}Z`,c,c,.5)};
const cell=(x,y,r,c=rose,n=1)=>E(x,y,r,r*.9,c,ink,.45)+E(x-r*.14,y-r*.07,r*.35,r*.32,nuc)+Array.from({length:n===1?5:0},(_,i)=>E(x+r*.62*Math.cos(i*1.26),y+r*.57*Math.sin(i*1.26),r*.084,r*.084,'#a36a8d')).join('');
const cells=(x,y,w,h,dx=15,dy=14,uniform=null)=>{let s='';for(let j=0;j<h/dy-0.3;j++)for(let i=0;i<w/dx-0.4;i++){let X=x+i*dx+(j%2)*3,Y=y+j*dy;s+=cell(X,Y,Math.min(dx,dy)*.43,uniform||[rose,violet,pale,light][(i+3*j)%4],(i+j)%3)}return s};
const cord=(x,y,rx,ry,n=8,outline=true)=>{let f=E(x,y,rx,ry,light,outline?ink:'none',outline?1.8:.1);for(let i=0;i<n;i++){let a=i*Math.PI*2/n;f+=cell(x+rx*.61*Math.cos(a),y+ry*.57*Math.sin(a),Math.min(rx,ry)*.31,[rose,violet,pale][i%3])}return f+cell(x,y,Math.min(rx,ry)*.27,rose)};
const cap=(d,w=10,c=blue)=>P(d,'none',ink,w+1.2)+P(d,'none',c,w)+P(d,'none','#e9f6fa',w*.55);
const capnet=(ds,w=10)=>ds.map(d=>P(d,'none',ink,w+1.2)).join('')+ds.map(d=>P(d,'none',blue,w)).join('')+ds.map(d=>P(d,'none','#e9f6fa',w*.55)).join('');
const glia=(x,y,s=1)=>P(`M${x-10*s} ${y+5*s}l${7*s} ${-6*s} ${-2*s} ${-9*s} ${6*s} ${7*s} ${9*s} ${-4*s} ${-6*s} ${8*s} ${7*s} ${8*s} ${-10*s} ${-5*s}z`,teal,ink,.55)+E(x,y,2.7*s,2.1*s,nuc);
const axons=(x,y,w,h,n=11)=>Array.from({length:n},(_,i)=>{const X=x+(i+1)*w/(n+1);return P(`M${X} ${y}q${7*Math.sin(i)} ${h*.3} ${4*Math.cos(i)} ${h*.5}t${8*Math.cos(i)} ${h*.5}`,'none',fiber,1.3)}).join('');
const glandA='M150 67C118 52 60 61 46 92C22 143 96 150 144 136Q168 122 167 85Z';
const glandP='M164 65L165 26L190 26L194 70C229 74 268 101 254 126C238 151 176 145 161 133Q171 110 164 65Z';
const gland=(showCells=true)=>P(glandA,light,ink,1.4)+P(glandP,pale,ink,1.4)+P('M162 75C157 98 165 116 154 135','none',violet,5)+(showCells?Array.from({length:5},(_,j)=>Array.from({length:5},(_,i)=>cell(60+i*19+(j%2)*5,81+j*12,4.8,[rose,violet,pale][(i+j)%3])).join('')).join('')+axons(173,71,69,57,8)+[ [194,98],[216,110],[234,122]].map(([x,y])=>glia(x,y,.6)).join(''):'');
let s='';
switch(id){
case'whole':
s=gland()+P('M153 27L163 75M190 27L198 68','none',rose,5)+E(161,114,4,10,white,violet,1.4)+T(7,17,'Pars distalis: cellular')+L(90,19,92,65)+T(196,17,'Neural stalk')+L(219,20,184,31)+T(181,154,'Pars nervosa: pale')+T(35,154,'Anterior')+L(79,40,161,114)+T(9,39,'Residual cleft');break;
case'origins':
s=P('M15 37Q41 14 94 25Q117 31 139 24L139 45Q112 51 98 40Q90 72 74 78Q58 68 54 43Q28 51 15 47Z',pale,ink)+P('M15 124Q45 112 53 105Q58 79 74 79Q90 82 96 105Q116 111 139 124L139 140Q104 128 88 129L65 129Q42 126 15 140Z',rose,ink)+T(15,15,'Diencephalon')+T(17,153,'Stomodeal roof')+T(3,89,'Pouch')+L(38,86,57,94)+T(94,67,'Infundibulum',8)+A(147,82,175,82)+`<g transform="translate(170 50) scale(.56)">${gland(false)}</g>`+T(179,146,'Apposed lobes');break;
case'distalis':
s=R(8,20,304,121,light,rose,10)+capnet(['M8 82Q58 56 86 83T163 83T240 81T312 79','M96 20Q75 55 96 90','M173 75Q185 111 171 141','M246 20Q229 48 239 81'],13)+[[39,46],[135,49],[210,48],[282,46],[40,111],[118,116],[219,115],[282,115]].map(([x,y])=>cord(x,y,25,20,6)).join('')+E(115,94,3.2,1.7,red)+E(158,86,4,2,red)+E(267,94,3.2,1.7,red)+T(10,13,'Endocrine acinar groups')+L(116,14,132,28)+T(177,155,'Sinusoidal vessel')+L(195,144,208,70);break;
case'chromophils':
s=[['Acidophil',rose,55],['Basophil',violet,160],['Chromophobe',pale,265]].map(([t,c,x],i)=>cell(x,69,36,c,i===2?0:1)+T(x-35,119,t,10)+T(x-29,135,['Pink granules','Purple granules','Weak staining'][i],8.7)).join('')+T(16,17,'Stain appearance ≠ hormone identity');break;
case'lineages':
s=[['PIT1','GH · PRL · TSH',rose,55],['TPIT','POMC / ACTH',violet,160],['SF1','LH · FSH',teal,265]].map(([a,b,c,x])=>cell(x,65,28,c)+E(x-4,63,9,8,'#815148')+T(x-15,18,a)+T(x-44,117,b,9)+A(x,25,x-3,49,'#815148')).join('')+T(16,150,'Nuclear markers + hormone staining + morphology',9.2);break;
case'progenitors':
s=cord(79,80,58,57,10)+glia(79,80,1.8)+P('M88 82Q131 66 180 55','none',ink,1.4)+E(230,72,40,32,teal,ink)+E(230,72,14,12,'#815148')+T(192,18,'SOX2-associated')+T(197,32,'cell state')+T(17,15,'Supporting cell context')+T(12,151,'Marker signal alone does not establish lineage fate',9);break;
case'intermedia':
s=R(8,18,133,125,light,rose,5)+cells(17,27,124,110,13,13)+R(141,18,37,125,violet,nuc,3)+R(179,18,133,125,pale,ink,5)+axons(180,22,130,115,14)+[[159,42,10,15],[159,82,12,13],[157,119,9,14]].map(([x,y,rx,ry])=>E(x,y,rx,ry,rose,nuc,1)+E(x,y,rx-2.5,ry-2.5,'#f1dbc3',rose,.8)).join('')+T(12,12,'Pars distalis')+T(216,12,'Pars nervosa')+T(83,155,'Cleft-associated colloid')+L(161,145,159,117);break;
case'tuberalis':
s=R(108,15,94,104,pale,ink,11)+axons(118,20,74,95,10)+P('M105 16L105 96Q63 101 50 124Q104 147 152 131L154 112Q117 114 119 96L119 16Z',light,rose,1.4)+P('M205 16L205 96L191 96L191 16Z',light,rose,1.4)+cells(109,25,9,62,8,10)+cells(197,25,8,62,8,10)+cap('M94 20Q91 59 98 92Q84 117 64 127',5)+T(9,13,'Portal vessels')+L(64,15,94,26)+T(213,37,'Pars tuberalis',9)+L(214,41,202,53)+T(123,12,'Infundibulum',9)+T(82,155,'Pars distalis');break;
case'nervosa':
s=R(8,19,304,124,pale,ink,10)+axons(12,25,292,112,23)+cap('M8 116Q56 104 105 117T188 117T312 104',13)+[[60,45],[106,73],[151,36],[208,71],[255,43],[284,91]].map(([x,y])=>glia(x,y,1.1)).join('')+T(13,13,'Unmyelinated axons')+T(224,13,'Pituicyte')+L(256,15,255,39)+T(175,155,'Fenestrated capillary');break;
case'herring':
s=E(44,54,23,22,teal,ink)+E(44,54,8,7,nuc)+P('M64 54C98 54 113 77 141 68Q164 52 192 79Q211 99 238 108','none',fiber,7)+E(165,68,25,14,gold,ink,1)+Array.from({length:18},(_,i)=>E(145+(i*7)%40,59+(i*3.9)%18,1.9,1.8,red)).join('')+cap('M240 21L240 133',22)+E(224,105,7,6,gold,ink)+[0,1,2].map(i=>E(226+i*5,97+i*4,2,2,red)).join('')+T(5,15,'Hypothalamic soma')+T(105,25,'Herring body')+L(145,28,160,52)+T(250,33,'Blood')+A(225,110,241,110,red)+T(59,154,'Axonal transport → release');break;
case'portal': {
const prim=['M137 36Q153 26 167 36Q183 45 195 34','M137 36Q143 48 163 46T195 34','M151 33Q147 40 163 46','M177 39Q181 48 188 49'];
const sec=['M81 103Q102 88 117 103T153 104T193 104','M81 103Q90 126 111 120T157 122T193 104','M117 103Q125 115 111 120','M153 104L157 122','M175 105Q177 117 169 123'];
s=P('M117 19Q155 6 207 20L195 54L193 84Q230 87 251 111Q253 142 202 144L190 102Q158 151 84 143Q53 138 65 113Q89 83 132 86L140 55Z',pale,ink,1)+P('M193 84Q143 72 90 98Q53 116 74 135Q122 155 183 139L199 120Z',light,rose,.7)+P('M111 32Q122 33 137 36','none',red,4)+prim.map(d=>P(d,'none',red,2.7)).join('')+P('M163 46Q151 75 117 103M188 49Q187 76 175 105','none',blue,4)+sec.map(d=>P(d,'none',blue,2.6)).join('')+P('M287 101Q262 101 245 111Q231 115 224 129','none',red,3)+P('M224 129Q239 142 247 126Q244 117 229 120','none',blue,2.8)+P('M111 120Q96 141 55 143M247 126Q271 132 293 135','none',blue,3)+A(154,66,142,80,blue)+A(184,70,180,87,blue)+T(8,12,'Primary plexus')+L(90,14,158,33)+T(7,65,'Portal veins')+L(74,66,144,67)+T(8,156,'Secondary plexus')+L(109,143,115,120)+T(214,12,'Median eminence',9)+T(214,80,'Posterior artery',9)+L(267,83,277,101)+T(201,152,'Neural lobe',9);break;}
case'reticulin':
s=[['Normal',55,1],['Hyperplasia',160,1],['PitNET',265,0]].map(([t,x,o],i)=>{let f=R(x-48,26,96,112,light,rose,7)+T(x-28,17,t);if(i===0){f+=P(`M${x} 27V137M${x-46} 64H${x+46}M${x-46} 100H${x+46}`,'none',ink,1.3);for(let j=0;j<3;j++)for(let k=0;k<2;k++)f+=cord(x-23+k*46,46+j*36,21,16,6,true)}else if(i===1){f+=P(`M${x-46} 83H${x+46}`,'none',ink,1.3)+cord(x,57,43,28,10,true)+cord(x,109,43,25,9,true)}else{f+=cells(x-39,37,81,92,12,12,rose)+P(`M${x-45} 73q24 -16 32 8M${x+18} 103l24 -5`,'none',ink,1.7)}return f}).join('')+T(17,153,'Intact meshwork')+T(216,153,'Disrupted network');break;
case'pitnet':
s=R(10,25,145,110,light,rose,8)+cells(20,35,128,95,13,13,rose)+P('M179 39L179 127','none',ink,1.4)+[['PIT1',rose,'GH / PRL / TSH'],['TPIT',violet,'ACTH'],['SF1',teal,'LH / FSH']].map(([a,c,b],i)=>{let y=36+i*44;return E(204,y,14,14,c,ink)+E(204,y,6,6,'#815148')+T(224,y-2,a,10)+T(224,y+10,b,8.8)}).join('')+T(14,16,'Tumor architecture')+T(184,16,'Lineage panel')+T(12,153,'WHO 2022: integrate morphology and immunostains',9.1);break;
case'rathke':
s=R(12,23,296,118,light,rose,12)+cells(22,36,70,98,13,13)+axons(230,25,68,110,7)+E(160,83,65,53,rose,ink,1.2)+E(160,83,55,43,'#f1dfb9',nuc,.8)+Array.from({length:30},(_,i)=>{let a=i*Math.PI*2/30,x=160+60*Math.cos(a),y=83+48*Math.sin(a);return E(x,y,2.6,2.3,nuc)+L(160+55*Math.cos(a),83+43*Math.sin(a),160+50*Math.cos(a),83+39*Math.sin(a),ink,.65)}).join('')+T(10,14,'Adenohypophysis')+T(226,14,'Neural lobe')+T(124,85,'Cyst content')+T(78,155,'Ciliated epithelial lining')+L(172,144,170,123);break;
default:s=T(10,60,'Unknown station');}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original pituitary teaching schematic: ${id}">${R(0,0,320,162,bg)}${s}</svg>`;
}
