// Original schematic geometry; not quantitative tissue reconstructions.
export function placentaGraphic(id){
const bg='#fcf7f1',ink='#394552',st='#edc5d3',troph='#ae739b',nuc='#67497e',cap='#a3cedd',blood='#edb6b5',red='#a74e61',white='#fffdf8',gold='#eac88a',dec='#e5a79d',mus='#c5899b',teal='#83bfb9',lav='#dccde7';
const P=(d,c,s=ink,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const E=(x,y,rx,ry,c=nuc,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const R=(x,y,w,h,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${s}" stroke-width=".8"/>`;
const T=(x,y,t,z=10)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="600" font-size="${z}" fill="${ink}">${t}</text>`;
const L=(x,y,X,Y,c=ink,w=.9)=>P(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x);return L(x,y,X,Y,c,1.5)+P(`M${X} ${Y}l${-6*Math.cos(a-.5)} ${-6*Math.sin(a-.5)}L${X-6*Math.cos(a+.5)} ${Y-6*Math.sin(a+.5)}z`,c,c,.5)};
const dots=(x,y,w,h,n=26,c=nuc)=>Array.from({length:n},(_,i)=>E(x+(i*23.71+3)%w,y+(i*19.33+2)%h,1.6,1,c)).join('');
const vessel=(d,w=4)=>P(d,'none','#578fa6',w+3)+P(d,'none',cap,w);
const vm=(d,w=4)=>P(d,'none',red,w+3)+P(d,'none',blood,w);
const rbc=(x,y,r=3)=>E(x,y,r,r*.56,red)+E(x,y,r*.48,r*.22,blood);
const vil=(x,y,rx,ry,early=false,knots=false)=>{let f=E(x,y,rx,ry,troph,ink,.8)+E(x,y,rx-(early?10:5),ry-(early?10:4),st,troph,.5);
for(let i=0;i<12;i++){let a=i*Math.PI/6;f+=E(x+(rx-2.7)*Math.cos(a),y+(ry-2.5)*Math.sin(a),2,1.35,nuc);if(early)f+=E(x+(rx-7)*Math.cos(a),y+(ry-7)*Math.sin(a),2.2,2.1,lav,nuc,.8)}
for(let i=0;i<3;i++){let a=.9+i*2.1;let X=x+(rx*.49)*Math.cos(a),Y=y+(ry*.43)*Math.sin(a);let u=early?rx*.13:rx*.21;f+=E(X,Y,u,early?ry*.13:ry*.27,cap,'#578fa6',1)+rbc(X,Y,Math.min(2.7,u*.5))}
if(knots){for(let i=0;i<5;i++)f+=E(x-6+i*3,y-ry-1+i%2*2,2.4,2.1,nuc)}
return f};
const tree=(ds,width=15)=>ds.map(d=>P(d,'none',troph,width+5)).join('')+ds.map(d=>P(d,'none',st,width)).join('');
let s='';
switch(id){
case 'architecture':
s=R(12,22,184,106,'#f9e2e0',red)+R(12,13,184,18,st,troph)+R(12,128,184,23,dec,red);
for(let i=0;i<16;i++)s+=rbc(22+(i*19)%170,38+(i*13)%76,2.3);
s+=tree(['M104 27V64','M104 63Q64 58 45 99','M104 63Q142 69 158 101','M103 65Q95 87 103 111'],12);
s+=vessel('M101 14V60Q64 57 44 95Q42 101 46 99Q67 67 107 65Q139 67 155 99Q159 104 161 99Q144 63 108 60V14M103 65Q95 87 101 107Q105 112 107 107Q100 88 107 65',1.8);
s+=vm('M26 150V116',6)+arrow(28,118,31,95,red)+vm('M185 115V150',6)+arrow(183,114,184,139,red);
s+=T(205,18,'Chorionic plate')+L(202,20,190,22)+T(205,63,'Fetal vessels')+L(202,65,143,72)+T(205,91,'Maternal space')+L(202,93,174,52)+T(205,130,'Basal plate')+L(202,132,190,137)+T(205,150,'Artery / vein');break;
case 'tree':
s=tree(['M41 18Q58 48 67 77','M67 77Q34 90 28 124','M67 77Q105 64 128 83','M128 83Q152 92 146 125','M128 83Q165 60 182 65','M146 125Q170 120 183 138','M146 122Q117 124 111 143'],15)+vessel('M38 18Q55 48 64 74Q33 86 25 121Q24 128 30 123Q37 93 70 79Q105 68 126 86Q151 97 143 122Q116 122 109 141Q110 146 114 141Q121 128 148 127Q169 121 180 138Q184 143 186 137Q173 116 150 120Q154 94 131 81Q164 59 180 62Q188 64 181 68Q161 65 132 85M70 77Q60 48 44 18',1.8);
s+=T(205,25,'Stem villus')+L(201,28,47,38)+T(205,76,'Intermediate')+L(201,79,133,83)+T(205,130,'Terminal tips')+L(201,132,184,138);break;
case 'early':
s=E(100,82,78,62,troph,ink,1.2)+E(100,82,67,51,lav,troph,1)+E(100,82,52,38,st,troph,1);
for(let i=0;i<22;i++){let a=i*2*Math.PI/22;s+=E(100+72*Math.cos(a),82+56*Math.sin(a),3,2,nuc)}
for(let i=0;i<19;i++){let a=i*2*Math.PI/19;s+=E(100+59*Math.cos(a),82+45*Math.sin(a),4.8,4.5,white,troph)+E(100+59*Math.cos(a),82+45*Math.sin(a),2.5,2.5,nuc)}
s+=E(87,75,10,8,cap,'#578fa6')+E(115,101,12,8,cap,'#578fa6')+rbc(85,76)+rbc(117,102)+dots(74,60,45,45,9);
s+=T(208,28,'Syncytium')+L(205,31,147,38)+T(208,59,'Cytotrophoblast')+L(205,61,153,60)+T(208,92,'Mesenchyme')+L(205,94,124,77)+T(208,129,'Fetal vessels')+L(205,130,126,105);break;
case 'terminal':
s=E(96,80,76,59,troph,ink)+E(96,80,70,54,st,troph,.8);
for(let i=0;i<13;i++){let a=i*2*Math.PI/13;s+=E(96+73*Math.cos(a),80+56*Math.sin(a),2,1.5,nuc)}
s+=E(50,75,24,24,cap,'#578fa6',1.2)+E(122,45,24,15,cap,'#578fa6',1.2)+E(125,106,30,22,cap,'#578fa6',1.2)+rbc(46,74,4)+rbc(58,83,4)+rbc(120,45,4)+rbc(134,101,4)+rbc(111,111,4)+E(81,134,5,3,lav,nuc)+E(156,65,4,4,lav,nuc);
s+=T(195,25,'Thin trophoblast')+L(192,28,145,35)+T(195,70,'Capillary loops')+L(192,72,142,47)+T(195,101,'Stromal core')+L(192,103,93,78)+T(195,137,'Residual CTB')+L(192,139,81,134);break;
case 'barrier':
s=R(13,18,181,34,'#fbe0df')+R(13,52,181,26,troph,ink)+R(13,78,181,8,lav)+R(13,86,181,8,st)+R(13,94,181,10,teal,ink)+R(13,104,181,43,cap);
for(let i=0;i<5;i++)s+=rbc(28+i*34,35+i%2*6,4)+rbc(40+i*30,124,5);
for(let i=0;i<5;i++)s+=E(24+i*34,62,5,2.7,nuc);
for(let i=0;i<30;i++)s+=P(`M${16+i*6} 51v-5`,'none',troph,1.4)
s+=arrow(105,26,105,118,ink)+T(109,25,'Solutes',9)+T(205,27,'Maternal blood')+T(205,61,'Syncytium')+L(201,63,184,67)+T(205,82,'Basal interface',9)+L(201,83,192,86)+T(205,100,'Fetal endothelium',9)+L(201,101,192,99)+T(205,130,'Fetal blood');break;
case 'syncytium':
s=R(14,16,190,26,'#fbe0df')+R(14,42,190,63,troph,ink)+R(14,105,190,43,st,troph);
for(let i=0;i<31;i++)s+=P(`M${16+i*6} 42v-8`,'none',troph,1.8);
for(let i=0;i<6;i++)s+=E(29+i*30,72+(i%2)*12,5,3,nuc);
for(let i=0;i<5;i++){let x=25+i*38;s+=R(x,41,6,7,gold,ink)+R(x+10,100,6,7,gold,ink)}
s+=E(62,116,11,8,lav,nuc)+E(62,116,4,3,nuc)+arrow(62,111,62,88,white)+arrow(144,22,144,125,ink);
s+=T(213,29,'Microvilli')+L(211,32,191,34)+T(213,54,'Apical GLUT1',9)+L(211,56,184,43)+T(213,83,'Syncytial nuclei')+L(211,85,183,83)+T(213,109,'Basal GLUT1',9)+L(211,110,188,105)+T(213,139,'CTB fusion')+L(211,140,62,116);break;
case 'hofbauer':
s=E(99,80,83,66,troph,ink)+E(99,80,77,60,st,troph)+E(62,100,19,12,cap,'#578fa6')+E(129,42,22,11,cap,'#578fa6')+rbc(60,99)+rbc(129,43)+dots(60,62,83,49,12);
s+=P('M94 49Q103 44 115 57L124 65L117 73L130 82L113 81Q104 95 92 91L83 103L84 88Q69 75 82 63L78 52Z',teal,ink)+E(103,73,7,5,nuc)+E(92,63,5,4,white)+E(111,83,4,3,white);
s+=T(197,28,'Trophoblast')+L(194,31,154,38)+T(197,62,'Fetal capillary')+L(194,64,144,44)+T(197,91,'Hofbauer cell')+L(194,93,114,82)+T(197,132,'Villous stroma')+L(194,134,145,112);break;
case 'anchoring':
s=R(15,102,184,48,dec,red)+dots(19,106,176,39,28)+P('M56 16Q34 39 56 66Q70 83 86 84L114 84Q144 65 141 37L129 16Z',st,troph,6)+vessel('M95 18V50Q73 62 79 74',3);
for(let i=0;i<28;i++){let x=80+(i*13)%33,y=79+(i*9)%31;s+=E(x,y,5,4,lav,troph)+E(x,y,2.2,2,nuc)}
for(let i=0;i<10;i++){let x=55+(i*23)%107,y=116+(i*7)%28;s+=E(x,y,5,3,lav,troph)+E(x,y,2,1.5,nuc)}
s+=arrow(84,103,63,125,red)+arrow(113,103,142,129,red)+T(208,29,'Anchoring villus')+L(204,31,135,39)+T(208,78,'Cell column')+L(204,80,112,90)+T(208,113,'EVT migration')+L(204,115,143,129)+T(208,144,'Maternal decidua');break;
case 'spiral':
s=E(75,77,58,47,st,troph)+E(75,77,47,36,mus,red)+E(75,77,20,15,blood,red,1.2)+E(239,77,58,47,st,troph)+E(239,77,51,40,gold,red,1.2)+E(239,77,43,32,blood,red,1.2);
for(let i=0;i<12;i++){let a=i*2*Math.PI/12;s+=E(75+35*Math.cos(a),77+26*Math.sin(a),5,2,nuc);if(i%2===0)s+=E(239+48*Math.cos(a),77+36*Math.sin(a),4,3,lav,nuc)}
s+=rbc(75,77,4)+rbc(224,72,4)+rbc(251,85,4)+arrow(139,76,171,76,red)+T(15,20,'Muscular artery')+T(184,20,'Remodeled artery')+T(16,142,'Narrow lumen')+T(178,142,'Widened lumen')+T(179,154,'Altered muscular wall',9);break;
case 'decidua':
s=R(14,17,183,35,'#fbe0df')+R(14,52,183,16,gold,red)+R(14,68,183,80,dec,red);
for(let i=0;i<24;i++){let x=23+(i*23)%166,y=77+(i*17)%64;s+=E(x,y,7,5,st,red,.6)+E(x,y,2.7,2.5,nuc)}
for(let i=0;i<8;i++){let x=25+i*21;s+=E(x,62+i%2*5,5,3,lav,nuc,.5)}
s+=E(72,41,24,15,st,troph,3)+vessel('M59 41h24',3)+T(206,29,'Intervillous space')+L(204,30,168,31)+T(206,60,'Fibrinoid')+L(204,63,178,58)+T(206,87,'Decidual cells')+L(204,90,160,85)+T(206,132,'Maternal stroma')+L(204,134,177,139);break;
case 'knots':
s=vil(74,77,47,37,false,true)+vil(227,77,56,33,false,false)+P('M175 59Q191 30 222 40Q247 27 263 53','none',troph,5)+P('M167 49Q225 32 278 48','none',red,1.2);
for(let i=0;i<7;i++)s+=E(197+i*8,41+i%2*3,2.2,1.8,nuc);
s+=T(27,21,'Nuclear aggregate')+L(76,23,74,37)+T(173,21,'Tangential profile')+L(229,24,230,40)+T(18,143,'Interpret with gestational age and section plane',10);break;
case 'mvm':
s=R(12,30,139,111,'#fbe0df',red)+R(169,30,139,111,'#fbe0df',red);
for(let i=0;i<5;i++){let x=39+(i%2)*67,y=54+Math.floor(i/2)*33;s+=vil(x,y,21,14,false,false)}
s+=vil(189,53,14,10,false,true)+vil(229,76,12,9,false,true)+vil(196,116,13,9,false,true)+P('M260 34Q305 35 305 136L248 136Q260 96 253 75Z','#d7a5a6',red)+P('M269 48q17 12 23 30m-23 18 24 25','none',red,3);
s+=T(28,18,'Reference field')+T(178,18,'MVM-like pattern')+T(174,154,'Sparse villi / injury',9)+T(17,154,'Capillary-rich villi',9);break;
case 'accreta':
for(let i=0;i<2;i++){let x=12+i*156;s+=R(x,30,140,62,'#fbe0df',red)+R(x,92,140,54,mus,red);if(i===0)s+=R(x,80,140,18,dec,red);for(let j=0;j<6;j++)s+=P(`M${x+4+j*22} 125q10 -10 20 -2`,'none',red,2);let y=i===0?63:91;s+=P(`M${x+40} 30Q${x+64} 49 ${x+69} ${y}Q${x+86} ${y+12} ${x+100} ${y}Q${x+105} 40 ${x+82} 30Z`,st,troph,4)+vessel(`M${x+62} 31Q${x+72} 42 ${x+82} ${y-2}`,3)}
s+=E(81,72,5,4,lav,troph)+E(80,78,5,4,lav,troph)+E(79,84,5,4,lav,troph)+E(77,90,5,4,lav,troph)+T(24,18,'Decidual interface')+T(185,18,'Abnormal attachment')+T(20,154,'Decidua over muscle',9)+T(177,154,'Villi against muscle',9);break;
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original placental histology diagram: '+id+'"><rect width="320" height="162" rx="12" fill="'+bg+'"/>'+s+'</svg>';
}
