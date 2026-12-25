// Original nonquantitative teaching schematics, not micrographs.
export function uterusGraphic(id){
const bg='#faf7f1',ink='#344551',st='#f0cbd6',bas='#e2a9bb',epi='#b77999',mus='#d39599',nuc='#6e5285',white='#fffdf7',red='#a64d62',teal='#83bcb7',blue='#b4d5df',gold='#e9c682',lav='#d8cbe4';
const E=(x,y,rx,ry,c=nuc,stroke='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const P=(d,c,stroke=ink,sw=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>';
const L=(x,y,X,Y,c=ink,sw=1)=>P('M'+x+' '+y+'L'+X+' '+Y,'none',c,sw);
const T=(x,y,s,z=10)=>'<text x="'+x+'" y="'+y+'" font-family="system-ui" font-weight="600" font-size="'+z+'" fill="'+ink+'">'+s+'</text>';
const R=(x,y,W,H,c,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'" fill="'+c+'" stroke="'+stroke+'" stroke-width=".8"/>';
const tube=(d,r=5)=>P(d,'none',epi,r*2+3)+P(d,'none',white,r*2);
const network=(ds,r=4)=>ds.map(d=>P(d,'none',epi,r*2+3)).join('')+ds.map(d=>P(d,'none',white,r*2)).join('');
const vessel=(d,r=2)=>P(d,'none',red,r*2+1)+P(d,'none','#efb3ba',r);
const dots=(x,y,W,H,n=34)=>{let s='';for(let i=0;i<n;i++){let X=x+((i*31.7+3)%W),Y=y+((i*19.2+7)%H);s+=E(X,Y,1.4,2.3,nuc)}return s};
const fibers=(x,y,W,H,n=20)=>{let s='';for(let i=0;i<n;i++){let X=x+((i*27.3+4)%(W-20)),Y=y+((i*17.3+3)%(H-5));s+=P('M'+X+' '+Y+'q10 -4 20 2','none',epi,2)+E(X+10,Y,3,1,nuc)}return s};
const field=(x,y,W,H,mode)=>{let f=R(x,y,W,H,st,epi);f+=dots(x+3,y+5,W-6,H-10,mode==='secretory'?25:45);let n=mode==='secretory'?4:5;for(let i=0;i<n;i++){let X=x+14+i*(W-25)/(n-1);let d=mode==='secretory'?'M'+X+' '+y+'q-12 11 0 20t0 20t0 20q10 13 -2 '+(H-68):'M'+X+' '+y+'q-4 '+(H*.28)+' 0 '+(H*.51)+'t1 '+(H*.4);f+=tube(d,mode==='secretory'?4.7:3.2)}return f+R(x,y-7,W,7,bg)};
let s='';
switch(id){
case 'wall':
s=R(20,22,171,67,st)+R(20,80,171,15,bas)+R(20,95,171,51,mus)+R(20,146,171,3,teal)+dots(24,26,165,61,53)+fibers(22,99,166,43,36)+P('M20 22H191','none',epi,3);
for(let i=0;i<6;i++){let x=32+i*28;s+=tube('M'+x+' 22Q'+(x-9)+' 48 '+x+' 62T'+(x+1)+' 87',3.4)}
s+=R(20,14,171,8,bg)+T(201,20,'Uterine lumen')+L(202,23,177,15)+T(201,43,'Surface epithelium')+L(201,45,175,22)+T(201,71,'Endometrium')+L(201,73,183,61)+T(201,118,'Myometrium')+L(201,120,177,120)+T(201,148,'Serosa')+L(201,149,183,147);break;
case 'basalis':
s=R(16,23,160,77,st)+R(16,83,160,17,bas)+R(16,100,160,45,mus)+dots(18,26,156,71,43)+fibers(18,104,155,35,25);
for(let i=0;i<5;i++){let x=32+i*32;s+=tube('M'+x+' 23Q'+(x-5)+' 43 '+x+' 59T'+(x+1)+' 92',3)}
s+=R(16,15,160,8,bg)+P('M176 26h12v54h-12M176 83h12v16h-12','none',ink);
s+=T(197,32,'Functionalis')+T(197,45,'cyclic growth')+T(197,90,'Basalis')+T(197,103,'retained glands')+T(197,142,'Myometrium')+L(197,137,165,124);break;
case 'network':
s=R(18,24,187,72,st)+R(18,96,187,25,bas)+R(18,121,187,22,mus)+dots(20,28,183,91,35)+fibers(20,124,182,15,15);
s+=network(['M31 111C62 94 77 113 104 106S152 93 192 107','M45 110Q55 119 89 115T175 106','M48 24C39 53 67 76 59 106','M95 24C106 47 70 73 99 106','M140 24C132 58 163 72 153 102','M181 24Q172 51 177 88L175 107'])+R(18,15,187,9,bg);
s+=T(212,30,'Vertical glands')+L(212,33,179,55)+T(212,94,'Basal network')+L(212,97,171,106)+T(212,140,'Muscle')+L(212,142,196,132);break;
case 'arteries':
s=R(10,17,181,81,st)+R(10,83,181,15,bas)+R(10,98,181,51,mus)+dots(14,20,172,72,30)+fibers(13,103,176,43,20)+vessel('M25 137Q105 127 181 137',4)+vessel('M94 133V85',3)+vessel('M94 91L43 91V85',2)+vessel('M94 90L144 90V76C120 67 165 63 144 54S125 44 144 36S163 26 144 20',2.3)+vessel('M144 22l-11 -3M144 22l11 -3',1.3)+P('M94 133V91H43V85M94 91H144V76M144 22l-11 -3M144 22l11 -3','none','#efb3ba',2)+T(202,36,'Spiral artery')+L(199,39,146,43)+T(202,74,'Basal branch')+L(199,77,44,88)+T(202,116,'Radial artery')+L(200,119,94,111)+T(202,147,'Arcuate artery')+L(198,145,179,137);break;
case 'proliferative':
s=field(14,19,174,118,'prolif')+T(201,30,'Narrow glands')+L(200,33,103,42)+T(201,75,'Cellular stroma')+L(200,76,146,82)+T(201,115,'Epithelial mitosis')+L(199,116,176,110)+P('M174 107l3 5m0 -5 -3 5','none',nuc,1.5)+T(15,153,'Regenerating proliferative mucosa');break;
case 'vacuoles':
s=R(20,92,192,31,st,epi)+dots(22,98,188,22,15);for(let i=0;i<8;i++){let x=20+i*24;s+=R(x,44,24,49,lav,epi)+E(x+12,82,7,8,white,epi)+E(x+12,60,4.2,7,nuc)}s+=P('M20 44H212','none',epi,2)+T(20,24,'Gland lumen')+T(222,52,'Nuclei')+L(222,54,198,60)+T(222,83,'Subnuclear')+T(222,95,'vacuoles')+L(222,87,198,82)+T(19,145,'Basement membrane')+L(113,135,114,93);break;
case 'midsecretory':
s=R(16,20,174,120,st,epi)+dots(21,25,164,106,20);for(let k=0;k<3;k++){let X=45+k*57;let d='M'+X+' 20Q'+(X-12)+' 29 '+(X-5)+' 36L'+(X+7)+' 44L'+(X-6)+' 54Q'+(X+13)+' 62 '+(X+5)+' 69L'+(X-6)+' 78L'+(X+7)+' 88Q'+(X-13)+' 96 '+(X-5)+' 103L'+(X+4)+' 113Q'+(X-6)+' 122 '+X+' 131';s+=tube(d,7);for(let j=0;j<5;j++){let Y=39+j*18;s+=E(X,Y,2,3,gold)}}s+=R(16,10,174,10,bg)+T(201,30,'Tortuous glands')+L(201,35,156,50)+T(201,75,'Luminal secretion')+L(201,78,151,70)+T(201,123,'Edematous stroma')+L(201,124,129,122);break;
case 'decidual':
s=R(14,17,184,132,st,epi)+dots(17,20,176,126,32)+E(104,80,23,18,red,epi,1)+E(104,80,15,10,white,red,1);
for(let i=0;i<12;i++){let a=i*Math.PI/6,x=104+43*Math.cos(a),y=80+34*Math.sin(a);s+=E(x,y,9,7,lav,epi,.8)+E(x,y,3.5,3.5,nuc)}
for(let i=0;i<8;i++){let a=i*Math.PI/4,x=104+30*Math.cos(a+.2),y=80+24*Math.sin(a+.2);s+=E(x,y,4.3,4.3,teal,nuc,.8)+E(x,y,2.4,2.6,nuc)}
s+=T(210,29,'Enlarged stroma')+L(209,32,126,48)+T(210,83,'Vessel lumen')+L(207,84,104,80)+T(210,119,'uNK cells*')+L(207,120,122,102)+T(210,144,'*marker correlation',8);break;
case 'menstrual':
s=R(16,94,180,24,bas)+R(16,118,180,29,mus)+dots(20,97,171,17,22)+fibers(20,121,170,23,22);
s+=P('M16 94L16 55Q37 74 46 44Q67 54 73 77L91 62Q115 91 135 60Q153 54 166 82L196 68V94Z',st,epi,1.2);
for(let i=0;i<5;i++){let x=30+i*33;s+=tube('M'+x+' '+(74+(i%2)*8)+'q-4 17 1 36',3)}
for(let i=0;i<9;i++){let x=27+(i*19)%155,y=23+(i*13)%42;s+=E(x,y,4+(i%3),3,red);if(i%2===0)s+=P('M'+(x-7)+' '+(y+4)+'l7 -10 8 8 -5 9Z',st,epi)}
s+=T(205,24,'Blood / fragments')+L(205,28,164,35)+T(205,74,'Shedding')+L(205,77,166,83)+T(205,109,'Retained basalis')+L(205,111,177,105)+T(205,141,'Myometrium');break;
case 'repair':
s=R(14,71,186,44,bas)+R(14,115,186,28,mus)+dots(17,76,179,35,31)+fibers(17,118,178,21,20);
for(let i=0;i<4;i++){let x=35+i*47;s+=tube('M'+x+' 71Q'+(x-8)+' 88 '+(x+3)+' 106',4)+P('M'+(x-20)+' 70Q'+x+' 64 '+(x+15)+' 70','none',epi,3)}
s+=P('M40 56h38m-7 -5 7 5 -7 5M137 56h-38m7 -5 -7 5 7 5','none',teal,2.5)+T(16,17,'Luminal surface repair')+T(210,48,'Epithelial spread')+L(210,51,164,69)+T(210,96,'Retained glands')+L(210,98,179,96)+T(210,142,'Myometrium');break;
case 'myometrium':
s=R(14,17,195,120,mus,epi)+fibers(19,23,185,49,38)+P('M23 88Q79 74 114 85T204 91','none',st,15)+vessel('M26 87Q76 78 114 85T202 91',5)+fibers(20,100,188,31,23)+R(14,137,195,4,teal);
for(let i=0;i<13;i++){let x=28+i*13;s+=E(x,54+(i%3)*7,4.3,5.2,st,epi)+E(x,54+(i%3)*7,1.6,2,nuc)}
s+=T(219,28,'Fascicles')+L(218,31,184,41)+T(219,59,'Transverse profiles')+L(219,62,180,63)+T(219,94,'Vessel')+L(218,97,184,88)+T(219,146,'Serosa')+L(218,143,190,139);break;
case 'dating':
s=field(10,23,86,99,'prolif')+field(118,23,86,99,'secretory')+R(225,64,84,58,st,epi)+P('M225 64l12 -11 14 12 11 -18 13 13 15 -8 19 12','none',epi,2)+tube('M242 70q-7 19 1 37',3)+tube('M282 69q4 14 2 38',3)+E(245,41,6,4,red)+E(279,38,7,5,red)+T(11,15,'Proliferative')+T(118,15,'Secretory')+T(225,15,'Breakdown')+T(27,143,'Broad patterns, not precise cycle dates',11);break;
case 'adenomyosis':
s=R(15,20,187,52,st,epi)+dots(17,23,181,45,26)+R(15,72,187,77,mus,epi)+fibers(20,77,176,68,36);
for(let i=0;i<5;i++){let x=31+i*35;s+=tube('M'+x+' 20q-3 18 2 42',3)}
s+=E(82,112,30,18,st,epi,1.4)+E(69,111,11,7,white,epi,2)+E(93,119,8,5,white,epi,2)+E(87,105,7,4,white,epi,2)+dots(58,99,46,24,11)+R(15,11,187,9,bg)+T(210,32,'Endometrium')+L(209,36,186,37)+T(210,76,'Normal junction')+L(209,79,189,72)+T(210,116,'Ectopic glands')+L(207,118,94,119)+T(210,143,'Myometrium')+L(209,145,182,138);break;
case 'crowding':{
s=R(12,26,137,108,st,epi)+R(170,26,137,108,st,epi)+dots(16,31,130,98,42)+dots(173,31,131,98,14);
for(let i=0;i<6;i++){let x=30+(i%3)*40,y=50+Math.floor(i/3)*60;s+=E(x,y,12,17,white,epi,4);for(let j=0;j<8;j++){let a=j*Math.PI*2/8;s+=E(x+12*Math.cos(a),y+17*Math.sin(a),1.5,1.8,nuc)}}
for(let i=0;i<12;i++){let x=186+(i%4)*33+(i%3-1)*1.4,y=42+Math.floor(i/4)*37+(i%2)*1.5;s+=E(x,y,12+(i%3),13+(i%3),white,epi,6);for(let j=0;j<8;j++){let a=j*Math.PI*2/8;s+=E(x+14*Math.cos(a),y+16*Math.sin(a),2.3+(j%2)*.4,2.8,nuc)}}
s+=T(15,17,'Glands + ample stroma')+T(173,17,'Crowded atypical focus')+T(50,151,'Architecture + cytology + context',10);break;}
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original uterine histology schematic: '+id+'"><rect width="320" height="162" rx="12" fill="'+bg+'"/>'+s+'</svg>';
}
