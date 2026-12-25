// Original teaching diagrams, not patient images or quantitative reconstructions.
export function adrenalGraphic(id){
const bg='#fdf8f4',ink='#374652',capc='#d2b6ad',zg='#efb28e',zf='#f7dfaa',zr='#cb8da7',med='#bea6d8',nuc='#71568b',red='#cb6876',blue='#7aacc7',teal='#78b7b5',white='#fffdf8',pink='#f1c9ce',amber='#b38855',dark='#815448';
const P=(d,c='none',s=ink,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const E=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const R=(x,y,w,h,c,s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width=".7"/>`;
const T=(x,y,text,z=10)=>`<text x="${x}" y="${y}" fill="${ink}" font-family="system-ui" font-weight="600" font-size="${z}">${text}</text>`;
const L=(x,y,X,Y,c=ink,w=.85)=>P(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const A=(x,y,X,Y,c=ink)=>{const a=Math.atan2(Y-y,X-x);return L(x,y,X,Y,c,1.5)+P(`M${X} ${Y}L${X-5*Math.cos(a-.6)} ${Y-5*Math.sin(a-.6)}L${X-5*Math.cos(a+.6)} ${Y-5*Math.sin(a+.6)}Z`,c,c,.5)};
const cell=(x,y,r,c=zg,kind='compact')=>{
 let f=P(`M${x-r*.86} ${y-r*.53}Q${x-r*.4} ${y-r*1.04} ${x+r*.45} ${y-r*.84}L${x+r*.9} ${y-r*.27}Q${x+r*1.1} ${y+r*.65} ${x+r*.38} ${y+r*.82}L${x-r*.48} ${y+r*.88}Q${x-r*1.15} ${y+r*.45} ${x-r*.86} ${y-r*.53}Z`,c,ink,.4)+E(x-r*.12,y-r*.05,r*.33,r*.32,nuc);
 if(kind==='lipid')for(let i=0;i<5;i++){let a=i*1.26;f+=E(x+r*.59*Math.cos(a),y+r*.59*Math.sin(a),r*.19,r*.16,white,amber,.3)}
 if(kind==='pigment')for(let i=0;i<5;i++){let a=i*1.26;f+=E(x+r*.65*Math.cos(a),y+r*.6*Math.sin(a),r*.075,r*.075,amber)}
 if(kind==='granular')for(let i=0;i<7;i++){let a=i*.9;f+=E(x+r*.59*Math.cos(a),y+r*.61*Math.sin(a),r*.10,r*.10,dark)}
 return f;
};
const arch=(x,y,r=8,c=zg)=>{let f='';for(let j=0;j<5;j++){let a=Math.PI*(1+j/4);f+=cell(x+r*1.68*Math.cos(a),y+r*1.66*Math.sin(a),r,c)}return f+cell(x,y+r*.4,r,c)};
const capnet=(ds,w=6,c=blue)=>ds.map(d=>P(d,'none',ink,w+.9)).join('')+ds.map(d=>P(d,'none',c,w)).join('')+ds.map(d=>P(d,'none','#e3f2f6',w*.51)).join('');
const rowcells=(x,y,w,h,r,c,kind='compact')=>{let f='';for(let j=0;j<h/(r*1.75);j++)for(let i=0;i<w/(r*1.8);i++)f+=cell(x+i*r*1.8+(j%2)*r*.5,y+j*r*1.75,r,c,kind);return f};
const cords=(x,y,n,rows,r=8)=>{let f='';for(let j=0;j<n;j++)for(let k=0;k<rows;k++)for(let b=0;b<2;b++)f+=cell(x+j*(r*4.8)+b*r*1.6+(k%2)*.8,y+k*r*1.75,r,zf,'lipid');return f};
const lob=(x,y,r=24)=>E(x,y,r,r*.82,med,ink,.6)+[0,1,2,3,4,5].map(i=>{let a=i*Math.PI/3;return cell(x+r*.53*Math.cos(a),y+r*.44*Math.sin(a),r*.32,med,'granular')}).join('')+cell(x,y,r*.28,med,'granular');
const capsule=(x,y,w,h)=>R(x,y,w,h,capc,ink,3)+Array.from({length:9},(_,i)=>P(`M${x+4} ${y+2+(i%3)*h/3}q${w*.36} ${-2+i%4} ${w-8} ${i%2*2}`,'none','#aa7b7c',.65)).join('');
let s='';
switch(id){
case'overview': {
s=P('M24 130Q8 110 44 74Q77 44 109 14Q143 0 170 35Q201 55 239 71Q291 92 301 124Q274 150 224 146Q184 135 145 142Q90 155 24 130Z',capc,ink,1.3)+P('M28 126Q25 106 51 81Q87 46 113 22Q141 13 164 41Q200 61 235 78Q279 94 292 124Q260 143 223 139Q178 129 144 136Q81 148 28 126Z',zg,ink,.8)+P('M41 121Q44 102 67 88Q100 57 120 34Q142 29 160 49Q196 72 228 85Q260 101 273 121Q249 132 219 132Q176 121 143 128Q92 137 41 121Z',zf,ink,.8)+P('M74 116Q94 87 126 61Q143 55 164 70Q201 91 226 97Q244 105 254 119Q232 123 212 121Q178 112 144 121Q106 128 74 116Z',zr,ink,.8)+P('M106 110Q124 89 143 82Q159 83 178 96Q198 107 230 116Q190 112 160 116Q130 123 106 110Z',med,ink,.8)+E(160,105,15,7,blue,ink,1);
s+=T(7,17,'Capsule')+L(54,18,90,29)+T(195,17,'Glomerulosa')+L(238,20,199,61)+T(215,43,'Fasciculata')+L(242,46,215,84)+T(3,153,'Reticularis')+L(67,145,100,98)+T(211,156,'Medulla and vein')+L(213,145,168,105);break;}
case'glomerulosa':
s=capsule(8,17,304,12)+R(8,29,304,112,'#f9e2d4',zg,6)+[38,95,151,208,267].map((x,i)=>arch(x,60+(i%2)*3,9)).join('')+[56,119,181,244].map(x=>arch(x,108,8.5)).join('')+capnet(['M12 82Q37 74 62 83T117 83T174 82T230 84T309 82','M64 29Q66 55 62 83','M174 82Q167 107 177 140'],5)+T(13,12,'Capsule')+T(164,12,'Solid arcuate clusters')+L(226,13,209,44)+T(12,154,'Sinusoid')+L(57,148,62,86);break;
case'fasciculata':
s=R(8,17,304,126,'#fdf2d5',zf,5)+cords(22,30,7,7,8)+capnet([52,90,128,166,205,243,282].map(x=>`M${x} 19q-6 25 0 46t-2 77`),5)+T(10,12,'Radial two-cell cords')+T(183,12,'Lipid extraction spaces',9)+L(241,14,253,33)+T(156,155,'Intercord sinusoids')+L(196,145,205,94);break;
case'reticularis':{
const ds=['M18 45Q70 24 113 52T205 45T302 43','M20 101Q55 79 102 106T194 101T302 110','M64 39Q82 66 71 97','M126 53Q115 78 139 108','M192 46Q207 77 190 101','M258 47Q244 73 260 103'];
s=R(8,17,304,126,'#f1cbd9',zr,5)+P('M20 35Q68 25 115 36T214 34T299 34M20 72Q59 65 78 72T160 72T235 72T299 75M20 127Q64 117 110 127T202 123T299 125M45 35Q54 50 42 72T47 127M155 35Q142 48 155 72T165 127M270 35Q260 50 272 75T270 126','none',zr,17)+capnet(ds,6)+[[37,29],[104,28],[165,29],[231,28],[290,27],[40,70],[111,76],[168,70],[232,75],[291,75],[37,126],[102,126],[165,126],[232,126],[289,126]].map(([x,y],i)=>cell(x,y,11,zr,'pigment')+cell(x+11,y+3,8,zr,'pigment')).join('')+T(10,12,'Interlacing compact cords')+T(184,155,'Lipofuscin granules')+L(202,145,232,126);break;}
case'steroid':{
s=E(152,80,115,60,zf,ink,1.5)+E(145,86,23,21,pink,ink)+E(145,86,10,8,nuc)+[[70,56,16],[112,40,11],[207,109,17],[233,72,13]].map(([x,y,r])=>E(x,y,r,r*.84,amber,ink,1.1)+E(x,y,r-2,r*.84-2,'#ffe2a0')+Array.from({length:6},(_,i)=>E(x-r*.5+(i%3)*r*.5,y-r*.28+Math.floor(i/3)*r*.55,r*.10,r*.10,dark)).join('')).join('')+[[89,96,17],[175,40,13],[188,121,13],[226,45,10]].map(([x,y,r])=>E(x,y,r,r,white,amber,1)).join('')+['M77 115q13 -15 25 -10t27 -4','M76 120q15 -15 24 -10t29 -4','M78 124q17 -14 22 -9t24 -2','M92 106l-2 16M108 103l-2 13M122 102l-5 12'].map(d=>P(d,'none',teal,1.8)).join('')+T(6,16,'Mitochondria')+L(74,18,71,41)+T(211,15,'Lipid droplets')+L(246,19,226,35)+T(13,152,'Smooth ER')+L(75,145,94,126)+T(180,154,'Steroids synthesized on demand',8.5);break;}
case'enzymes':
s=capsule(8,17,305,12)+R(8,29,305,30,zg,ink)+R(8,59,305,50,zf,ink)+R(8,109,305,32,zr,ink)+Array.from({length:12},(_,i)=>cell(18+i*25,45,9,i%4===0?dark:zg)).join('')+Array.from({length:13},(_,i)=>cell(17+i*23,73,9,dark)+cell(17+i*23,94,9,dark,'lipid')).join('')+Array.from({length:13},(_,i)=>E(18+i*23,125,10,10,teal)+cell(18+i*23,125,8,dark,'pigment')).join('')+T(10,12,'CYP11B2 patchy in outer cortex')+T(14,155,'CYP11B1 inner zones')+T(149,155,'Teal rim: SULT2A1 enriched ZR',9);break;
case'vascular':{
let shell=R(12,19,295,124,pink,ink,7)+R(12,21,295,12,capc)+R(12,33,295,24,zg)+R(12,57,295,44,zf)+R(12,101,295,19,zr)+R(12,120,295,23,med);
let ds=['M15 33H304','M44 33Q34 59 46 78T44 112','M92 33Q104 58 92 79T92 112','M139 33Q127 60 137 81T141 112','M192 33Q206 58 195 82T193 112','M242 33Q231 62 242 83T239 112'];
s=shell+ds.map(d=>P(d,'none',red,3.5)).join('')+P('M18 132Q95 125 160 136T303 129','none',blue,7)+[44,92,141,193,239].map(x=>P(`M${x} 112L${x} 136`,'none',blue,3)).join('')+P('M274 22L274 116','none',red,4.5)+P('M274 116Q261 119 264 125Q272 129 281 121Q290 117 295 123','none',red,2)+P('M264 125L269 134M281 121Q288 130 295 123L301 132','none',blue,2)+[44,92,141,193,239].map(x=>A(x,53,x,77,red)).join('')+A(274,78,274,105,red)+A(207,134,292,129,blue)+T(11,12,'Capsular plexus')+T(193,12,'Direct medullary artery',9)+L(267,13,274,30)+T(10,154,'Cortical effluent → central veins')+T(215,154,'Medulla');break;}
case'medulla':
s=R(8,19,304,120,'#ede0f5',med,6)+capnet(['M7 86Q57 62 88 87T161 86T231 82T312 86','M87 19Q79 47 88 87','M160 86L161 139','M231 19Q221 53 230 82'],8)+[[43,48],[126,45],[202,48],[277,45],[43,112],[125,112],[202,110],[278,114]].map(([x,y])=>lob(x,y,22)).join('')+P('M22 20Q38 31 43 44M22 20Q65 28 91 49','none',teal,3)+E(43,43,3,3,teal)+T(10,12,'Chromaffin nests')+T(173,12,'Cholinergic nerve',9)+L(194,15,93,47)+T(171,153,'Fenestrated sinusoids');break;
case'granules':
s=E(111,82,74,53,med,ink,1.5)+E(94,87,21,19,pink,ink)+E(94,87,8,7,nuc)+Array.from({length:33},(_,i)=>{let a=i*2.4,rr=19+(i*5)%28,x=125+rr*Math.cos(a),y=82+rr*.75*Math.sin(a);return ((x-94)/24)**2+((y-87)/22)**2>1?E(x,y,3.1,3.1,white,ink,.5)+E(x,y,1.7,1.7,dark):''}).join('')+capnet(['M247 27L247 129'],23)+[ [182,77],[188,81],[195,85]].map(([x,y])=>E(x,y,3,3,dark)).join('')+P('M180 71Q192 76 180 89','none',ink,1)+A(200,84,242,84,dark)+T(7,15,'Chromaffin cell')+T(191,15,'Capillary blood')+T(6,152,'Dense-core granules')+L(99,142,139,111)+T(198,153,'Exocytosis',9);break;
case'vein':
s=E(159,80,105,63,pink,ink,1.4)+P('M80 61Q94 28 155 36Q224 27 240 62Q252 106 208 123Q176 111 143 126Q107 119 87 98Q70 85 80 61Z',blue,ink,2)+P('M88 64Q100 36 156 44Q216 35 232 65Q239 99 204 115Q173 104 144 118Q106 113 94 95Q77 81 88 64Z','#e4f2f6',ink,.7)+Array.from({length:13},(_,i)=>{let a=i*.15+2.5;return E(159+96*Math.cos(a),80+55*Math.sin(a),4.4,3.4,zr,ink,.45)+E(159+96*Math.cos(a),80+55*Math.sin(a),1.4,1.5,nuc)}).join('')+Array.from({length:9},(_,i)=>E(190+i*5.5,128-((i%3)*.7),3.4,4,zr,ink,.4)).join('')+T(14,14,'Eccentric longitudinal muscle')+L(105,16,71,67)+T(116,80,'Venous lumen')+T(193,152,'Irregular wall')+L(227,143,215,120);break;
case'fetal':
s=P('M30 110Q18 67 72 36Q129 10 166 25Q232 18 284 58Q313 103 266 135Q220 153 150 139Q101 155 30 110Z',capc,ink,1.1)+P('M37 108Q27 72 78 43Q129 18 164 33Q230 28 276 64Q303 101 262 128Q218 145 149 132Q98 148 37 108Z',zg,ink,.9)+P('M53 106Q47 77 90 53Q130 33 163 43Q224 39 263 71Q287 99 253 119Q215 134 151 122Q101 137 53 106Z',pink,zr,.8)+[ [104,89],[136,101],[182,75],[221,99]].map(([x,y],i)=>[0,1,2].map(j=>E(x+j*6,y+(j%2)*5,3.3,3.8,med,nuc,.6)).join('')).join('')+T(7,14,'Definitive zone')+L(75,16,77,44)+T(190,14,'Large fetal zone')+L(237,17,207,55)+T(23,154,'Migrating chromaffin lineage clusters')+L(166,144,140,101);break;
case'involution':
s=[['Fetal',53,38],['Neonate',159,28],['Older child',266,22]].map(([t,x,r],i)=>E(x,76,49,56,capc,ink,1)+E(x,76,45,51,zg,ink,.7)+E(x,76,40,46,i===0?zg:zf,ink,.7)+E(x,76,r,r*.94,i===2?zr:pink,ink,.7)+E(x,76,i===0?5:12,i===0?6:14,med,ink,.7)+T(x-29,146,t)).join('')+A(104,75,109,75)+A(209,75,215,75)+T(10,12,'Fetal zone regresses; adult layers differentiate')+T(14,157,'Illustrative proportions, not measurements',8.7);break;
case'aldosterone':
s=capsule(8,19,304,13)+R(8,32,304,41,zg,ink)+R(8,73,304,68,zf,ink)+Array.from({length:12},(_,i)=>cell(19+i*25,48,9,i%4===0?dark:zg)).join('')+E(83,74,29,26,pink,ink,1.3)+[ [68,67],[85,65],[98,72],[71,86],[91,89]].map(([x,y])=>cell(x,y,8,dark)).join('')+E(230,98,40,34,zf,ink,1.1)+[[208,87],[226,85],[242,94],[216,111],[239,112]].map(([x,y],i)=>cell(x,y,11,i%2===0?dark:zf,i%2?'lipid':'compact')).join('')+T(11,12,'CYP11B2-positive foci')+T(9,154,'Micronodule')+L(75,145,83,90)+T(205,154,'Nodule / adenoma')+L(251,144,241,111);break;
case'neoplasms':
s=R(8,23,145,120,'#f9dfb1',ink,6)+rowcells(20,35,116,96,10,zf,'lipid')+P('M14 62Q50 48 86 62T148 62','none',roseColor(),2)+R(167,23,145,120,'#e4d4ef',ink,6)+capnet(['M168 83Q206 58 239 83T311 83','M240 25L239 83L240 141'],5)+[[202,50],[275,48],[204,111],[275,111]].map(([x,y])=>lob(x,y,25)).join('')+T(9,14,'Cortical lineage (SF1)')+T(170,14,'Chromaffin zellballen')+T(10,154,'Integrate morphology, lineage and clinical context',9);break;
default:s=T(10,60,'Unknown station');
}
function roseColor(){return '#cc8c99'}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original adrenal histology teaching schematic: ${id}">${R(0,0,320,162,bg)}${s}</svg>`;
}
