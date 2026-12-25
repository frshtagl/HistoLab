// Original, nonquantitative histological teaching diagrams.
export function ovaryGraphic(id){
const bg='#faf7f1',ink='#344551',stroma='#d8c7e2',purple='#a389b7',teal='#90c9bd',dark='#507e77',nuc='#6e5386',gold='#efd39a',amber='#d6ad75',zona='#fff8d8',blue='#a2d0e4',pink='#cb91a6',rose='#a9627d',red='#a34e65',w='#fffdf6';
const e=(x,y,rx,ry,c=nuc,s='none',sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
const f=(d,c,s=ink,sw=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const p=(d,c=ink,sw=1)=>f(d,'none',c,sw);
const t=(x,y,s,size=10)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="${size}" fill="${ink}" font-weight="600">${s}</text>`;
const l=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`);
const cell=(x,y,r,q,flat=false)=>`<g transform="translate(${x} ${y}) rotate(${q*180/Math.PI})">${e(0,0,flat?r*.36:r,flat?r*1.2:r,teal,dark,.6)}${e(0,0,flat?r*.18:r*.37,flat?r*.75:r*.48,nuc)}</g>`;
const ring=(x,y,r,n,c,mode='cube',from=0,to=2*Math.PI)=>Array.from({length:n},(_,i)=>{let q=from+(to-from)*(i+.5)/n;return cell(x+r*Math.cos(q),y+r*Math.sin(q),c,q,mode==='flat'||(mode==='mixed'&&i<n/2))}).join('');
const oocyte=(x,y,r,coat=true)=> (coat?e(x,y,r+5,r+5,zona,amber,1):'')+e(x,y,r,r,gold,amber,1)+e(x-r*.17,y+r*.08,r*.32,r*.32,'#c4a5cf',nuc)+e(x-r*.22,y+r*.02,r*.09,r*.09,nuc);
const st=(x,y,R,n=11)=>e(x,y,R,R,stroma,purple)+ring(x,y,R*.7,n,Math.min(4,R*.14),'flat')+e(x,y,R*.54,R*.54,gold,amber)+e(x,y,R*.16,R*.16,nuc);
function pre(stage){
let x=151,y=82,or=[27,29,31,31,32,30][stage],start=or+(stage<2?4:11),layers=[1,1,1,2,3,5][stage],rr=start+(layers-1)*8;
if(stage===3)rr=start+8;
let a=e(x,y,rr+(stage===1?6:4),rr+(stage===1?6:4),stroma,dark,1.4);
if(stage>=4)a=e(x,y,rr+13,rr+13,amber,purple)+e(x,y,rr+5,rr+5,teal,dark,1.6);
else if(stage===3){let contour=Array.from({length:120},(_,i)=>{let q=-Math.PI+i*2*Math.PI/120;let extra=8*Math.min(1,Math.max(0,(q+1.3)/.3),Math.max(0,(2.2-q)/.3));let r=start+5.6+extra;return (i?'L':'M')+(x+r*Math.cos(q)).toFixed(1)+' '+(y+r*Math.sin(q)).toFixed(1)}).join('')+'Z';a=f(contour,teal,dark,1.3);}else if(stage>=2)a=e(x,y,rr+5,rr+5,teal,dark,1.3);
a+=oocyte(x,y,or,stage>=2);
for(let i=0;i<layers;i++){const r=start+i*8;const n=Math.round(2*Math.PI*r/9);if(stage===3&&i===1)a+=ring(x,y,r,Math.round(n*.45),4.5,'cube',-.95,1.9);else a+=ring(x,y,r,n,stage<2?5:4.5,stage===0?'flat':stage===1?'mixed':'cube')}
return stage>=4?`<g transform="translate(151 82) scale(.78) translate(-151 -82)">${a}</g>`:a;
}
const box=(x,y,W,H,c)=>f(`M${x} ${y}h${W}v${H}h-${W}Z`,c,ink,.7);
let s='';
switch(id){
case 'architecture':{
s=f('M37 81C50 24 128 12 195 30C253 49 283 56 276 92C269 128 202 145 135 145C71 146 23 120 37 81Z',stroma,purple,4)+f('M111 82C132 57 182 52 209 72C234 87 225 107 205 118C173 129 132 121 111 101Z',gold,amber)+p('M280 91Q237 92 205 94Q181 69 152 76M205 94Q169 118 139 103',red,4)+p('M277 99Q232 100 204 104Q185 111 167 112', '#6799bc',4);
for(const [x,y,r] of [[67,65,9],[94,47,8],[128,43,10],[160,43,7],[213,49,7],[246,75,8],[71,108,11],[104,126,7],[239,119,9]])s+=st(x,y,r,6);
s+=e(91,86,19,19,amber,purple)+e(91,86,15,15,teal,dark)+e(94,88,11,11,blue,dark)+oocyte(83,80,4,false)+t(7,14,'Surface and capsule',9)+l(116,16,100,27)+t(225,14,'Cortex')+l(246,17,231,50)+t(11,151,'Vascular medulla')+l(107,143,141,115)+t(255,145,'Hilum')+l(276,136,267,101);break;}
case 'primordial':s=pre(0)+t(6,14,'Flattened cells')+l(91,17,127,60)+t(215,148,'Primary oocyte')+l(224,138,163,87);break;
case 'trans-primordial':s=pre(1)+t(8,15,'Cuboidal region')+l(100,20,128,52)+t(214,147,'Flattened region',9)+l(221,136,169,107);break;
case 'primary':s=pre(2)+t(7,14,'Single cuboidal layer')+l(126,17,130,47)+t(221,148,'Zona pellucida')+l(229,138,177,98);break;
case 'trans-primary':s=pre(3)+t(9,14,'Single layer')+l(80,18,112,65)+t(218,148,'Focal second layer',9)+l(225,137,187,111);break;
case 'secondary':s=pre(4)+t(5,15,'2–3 granulosa layers',9)+l(118,18,120,41)+t(226,145,'Theca')+l(234,135,195,112);break;
case 'multilayer':s=pre(5)+t(3,13,'More than 3 layers',9)+l(107,15,119,31)+t(232,150,'No antrum',9)+l(242,140,197,103);break;
case 'zona':{
s=e(113,83,65,60,teal,dark)+e(113,83,43,41,zona,amber)+e(113,83,32,31,gold,amber)+e(108,86,12,12,'#c4a5cf',nuc)+e(105,84,3,3,nuc);
for(let i=0;i<12;i++){let q=i*2*Math.PI/12;s+=cell(113+53*Math.cos(q),83+50*Math.sin(q),6,q)+p(`M${113+46*Math.cos(q)} ${83+44*Math.sin(q)}Q${113+38*Math.cos(q+.06)} ${83+36*Math.sin(q+.06)} ${113+32*Math.cos(q)} ${83+31*Math.sin(q)}`,dark,1.5)}
s+=t(210,28,'Granulosa')+l(209,31,164,44)+t(212,66,'Zona pellucida')+l(210,68,151,67)+t(204,113,'Cell projections',9)+l(203,109,153,94)+t(10,151,'Oocyte')+l(52,141,89,104);break;}
case 'early-antral':{
s=e(147,82,79,68,amber,purple)+e(147,82,66,56,teal,dark,1.6)+ring(147,82,53,32,4.3)+oocyte(125,79,25);
s+=f('M163 49Q187 40 195 58Q200 69 185 75Q173 74 163 65Z',blue,dark)+f('M165 88Q185 76 195 99Q186 114 168 110Q155 102 165 88Z',blue,dark)+f('M120 110Q140 103 149 112Q147 123 128 122Z',blue,dark);
s+=t(4,13,'Growing oocyte')+l(93,17,115,57)+t(225,20,'Fluid spaces')+l(244,25,193,55)+t(230,149,'Granulosa')+l(239,140,193,116);break;}
case 'cumulus':{
s=e(150,82,102,71,amber,purple)+e(150,82,91,60,teal,dark,1.4)+e(150,82,79,49,blue,dark)+f('M73 48Q94 43 113 52Q132 64 123 87Q113 110 84 106L72 100Q66 80 73 48Z',teal,dark)+ring(101,78,21,14,4.4)+oocyte(101,78,12);
s+=t(4,13,'Mural granulosa',9)+l(97,15,145,25)+t(7,151,'Cumulus')+l(61,142,84,104)+t(218,17,'Antrum')+l(226,22,217,70)+t(222,151,'Corona radiata',9)+l(222,141,118,88);break;}
case 'theca':{
s=box(18,26,284,112,stroma)+box(18,45,284,25,amber)+box(18,73,284,35,teal)+box(18,108,284,30,blue)+p('M18 71H302',ink,2);
for(let i=0;i<15;i++){s+=e(28+i*18,84,3,5,nuc)+e(28+i*18,99,3,5,nuc)+e(28+i*18,59,4,3,rose)}
s+=p('M21 56Q51 41 77 54Q104 65 132 53T186 54T239 53T298 54',red,4)+t(4,13,'Theca externa')+l(83,16,72,31)+t(211,14,'Theca interna')+l(251,17,250,47)+t(18,151,'Antrum')+t(130,151,'Granulosa')+l(155,142,155,95)+t(224,151,'Basal lamina',9)+l(239,140,258,71);break;}
case 'steroids':{
s=box(14,35,132,92,amber)+box(151,35,155,92,teal)+p('M148 34V127',ink,2.2)+e(50,80,23,27,amber,red)+e(50,80,6,6,nuc)+e(264,80,25,27,teal,dark)+e(264,80,6,6,nuc)+t(15,19,'LH → theca')+t(214,19,'FSH → granulosa')+p('M78 78H228',ink,2)+f('M228 78l-9 -5v10Z',ink)+t(94,71,'Androgen',10)+t(17,119,'CYP17A1',10)+t(232,119,'Aromatase',10)+t(17,151,'Vascular side',9)+t(217,151,'Estrogen synthesis',9);break;}
case 'atresia':{
s=e(75,82,56,57,amber,purple)+e(75,82,48,48,teal,dark)+e(75,82,32,32,blue,dark)+oocyte(48,61,8)+ring(75,82,41,22,3.8)+e(235,82,58,57,amber,purple)+f('M198 44Q248 17 270 53Q285 76 264 115Q235 143 204 111Q175 88 198 44Z',pink,dark)+f('M211 62Q245 46 259 70Q260 98 237 101Q219 90 211 62Z',blue,dark);
for(let i=0;i<22;i++){let q=i*2.399,r=29+(i%3)*7;s+=e(235+r*Math.cos(q),82+r*Math.sin(q),1.8+(i%2),2.7,nuc)}
s+=t(20,15,'Organized antral')+t(191,15,'Atretic pattern')+t(180,151,'Pyknotic granulosa',9)+l(218,141,214,107);break;}
case 'sampling':{
s=box(10,26,300,105,stroma);s+=box(18,36,75,86,'none')+box(120,36,75,86,'none')+box(222,36,75,86,'none');
for(const [x,y,r] of [[34,51,7],[58,53,6],[78,51,7],[37,80,7],[61,92,8],[80,107,6],[144,83,6],[179,58,7],[251,49,7],[276,70,8],[242,102,7]])s+=st(x,y,r,5);
s+=t(17,15,'Equal sampled areas, unequal counts')+t(33,149,'Field A')+t(137,149,'Field B')+t(239,149,'Field C');break;}
default:throw Error('Unknown ovarian station '+id);
}
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original ovarian histology schematic: ${id}"><rect width="320" height="162" rx="9" fill="${bg}"/>${s}</svg>`;
}
