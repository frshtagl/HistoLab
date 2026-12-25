// Original nonquantitative excurrent duct histology diagrams.
export function maleDuctGraphic(id){
const bg='#faf7f1',ink='#344551',teal='#96c2b8',td='#56867d',pink='#cb91a8',dark='#98647f',gold='#e8d4a5',nuc='#705485',blue='#76a7c5',white='#fffefa',grey='#a69b94',amber='#dfb873';
const e=(x,y,rx,ry,c=nuc,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const f=(d,c,s=grey,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const p=(d,c=ink,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="10" font-weight="600" fill="${ink}">${s}</text>`;
const l=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`);
const rect=(x,y,w,h,c,s=grey)=>f(`M${x} ${y}h${w}v${h}h-${w}Z`,c,s);
const arr=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x);return p(`M${x} ${y}L${X} ${Y}l${-6*Math.cos(a-.5)} ${-6*Math.sin(a-.5)}M${X} ${Y}l${-6*Math.cos(a+.5)} ${-6*Math.sin(a+.5)}`,c,1.5)};
const pathTube=(d,w=10)=>p(d,td,w)+p(d,teal,w-3)+p(d,white,w-6);
const sperm=(x,y,a=0)=>`<g transform="rotate(${a} ${x} ${y})">${e(x,y,2.5,4,nuc)}${p(`M${x} ${y+4}q-5 6 2 12q3 3 0 7`,nuc,.9)}</g>`;
const ring=(x,y,R,r,muscle=7,hasSperm=true)=>{
 let v=e(x,y,R+muscle,R+muscle,pink,dark,1)+e(x,y,R,R,teal,td,1)+e(x,y,r,r,white,td,.7);
 let n=Math.max(9,Math.round(R/3));
 for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=a+Math.PI/n;
 v+=e(x+(R-r)*.65*Math.cos(a)+r*Math.cos(a),y+(R-r)*.65*Math.sin(a)+r*Math.sin(a),Math.max(2,R*.075),Math.max(1.8,R*.06),nuc)+e(x+(R-3)*Math.cos(b),y+(R-3)*Math.sin(b),1.9,1.9,nuc)
 +p(`M${x+r*Math.cos(a)} ${y+r*Math.sin(a)}L${x+(r-5)*Math.cos(a+.03)} ${y+(r-5)*Math.sin(a+.03)}`,td,.8)}
 if(hasSperm)for(let i=0;i<5;i++){let a=i*2*Math.PI/5;v+=sperm(x+r*.38*Math.cos(a),y+r*.38*Math.sin(a),i*72)}
 return v;
};
let v='',alt='';
if(id==='route'){
 v=f('M12 80Q8 28 49 24Q95 28 99 82Q95 136 50 140Q12 136 12 80Z',gold,dark,1.5)+pathTube('M86 44Q48 25 36 45Q19 77 52 75Q76 74 67 56Q58 43 43 59Q28 88 63 101Q88 107 85 90L87 71',8)+p('M89 43L89 94',blue,6)
 +pathTube('M89 44Q116 12 127 35Q139 52 115 57L114 64',7)+pathTube('M89 71Q132 45 140 63Q147 72 116 68',7)+pathTube('M89 94Q124 99 116 68',7)
 +pathTube('M115 64Q156 53 157 72Q157 83 128 80Q111 81 125 93Q158 96 155 108Q151 119 127 115Q114 115 128 128Q161 153 181 118Q198 88 207 61L235 50',9)
 +pathTube('M235 50Q251 46 264 69L279 88',9)+pathTube('M260 27Q285 17 293 34Q296 49 279 52Q260 51 264 69',9)+p('M282 64V122',blue,8)+pathTube('M279 88L282 91',8)
 +t(12,16,'Testis')+t(96,16,'Efferent')+t(155,16,'Vas deferens')+t(243,14,'Seminal vesicle')+l(89,70,48,148)+t(11,157,'Rete')+l(137,98,169,136)+t(134,157,'Epididymal duct')+t(211,143,'Ejaculatory duct')+t(247,155,'→ Urethra');alt='Continuous schematic route from seminiferous tubule and rete through efferent ducts, epididymis and vas to the ejaculatory duct and urethra.';
}
if(id==='recti'){
 v=f('M16 34H78Q108 35 134 56H247V106H134Q108 127 78 128H16Z',teal,td,1.2)+f('M16 65H78Q107 64 134 77H247V85H134Q107 98 78 97H16Z',white,td,.8);
 for(let i=0;i<5;i++){let x=24+i*12;v+=e(x,42,4,4,gold,nuc,.6)+e(x,55,5,5,nuc)+e(x,118,4,4,gold,nuc,.6)+e(x,105,5,5,nuc)}
 for(let i=0;i<5;i++){let x=90+i*12;v+=e(x,52+i*4,3,6,nuc)+e(x,110-i*4,3,6,nuc)}
 for(let i=0;i<7;i++){let x=145+i*14;v+=e(x,67,3,4,nuc)+e(x,95,3,4,nuc)}
 v+=t(13,16,'Germinal lining')+l(99,54,104,21)+t(109,24,'Sertoli-like')+l(203,66,232,35)+t(237,38,'Cuboidal')+arr(50,81,224,81,blue)+t(19,153,'Progressive loss of germinal layers toward rete');alt='Seminiferous terminal transition from germinal layers to Sertoli-like and lower cuboidal conducting epithelium.';
}
if(id==='rete'){
 v=rect(17,20,192,122,gold)+pathTube('M18 49Q60 36 85 63T156 53T209 49M42 141Q50 108 85 95T101 73M144 141Q125 113 154 87L157 57M18 103Q53 86 86 95',18);
 for(const [x,y] of [[31,40],[51,39],[78,52],[111,75],[145,48],[171,38],[196,42],[59,114],[100,85],[138,112]])v+=e(x,y,3,3,nuc);
 v+=l(114,65,220,48)+t(224,51,'Connected lumen')+l(171,38,220,23)+t(224,26,'Low lining')+l(170,121,220,120)+t(224,123,'Fibrous stroma')+t(16,155,'Intercommunicating rete profiles');alt='Anastomosing rete lumen in mediastinal fibrous connective tissue lined by low cuboidal epithelium.';
}
if(id==='efferent'){
 let d='M92 35Q100 55 111 45Q118 53 117 66Q139 67 131 81Q120 90 130 103Q118 113 107 101Q98 122 85 112Q73 102 63 111Q54 101 67 88Q46 84 55 71Q65 61 58 49Q73 42 87 55Z';
 v=e(94,80,62,62,pink,dark)+e(94,80,55,55,teal,td)+f(d,white,td,1.2);
 for(let i=0;i<14;i++){let a=i*Math.PI*2/14;v+=e(94+43*Math.cos(a),80+43*Math.sin(a),3.8,4.1,nuc)}
 for(const [x,y,a] of [[90,38,90],[128,79,180],[107,106,-20],[56,70,0],[71,106,-70]])for(let i=0;i<5;i++){let b=a*Math.PI/180;v+=p(`M${x+i*2.2*Math.cos(b+1.57)} ${y+i*2.2*Math.sin(b+1.57)}l${8*Math.cos(b)} ${8*Math.sin(b)}`,td,1)}
 v+=l(89,54,183,36)+t(187,39,'Scalloped lumen')+l(128,79,183,69)+t(187,72,'Ciliated patch')+l(110,96,183,103)+t(187,106,'Absorptive cells')+l(148,107,183,132)+t(187,135,'Thin muscle coat');alt='Efferent ductular profile with irregular luminal contour, epithelial height variation and small muscular coat.';
}
if(id==='cilia'){
 v=rect(17,55,84,75,teal,td)+rect(118,69,84,61,teal,td)+rect(219,69,84,61,teal,td)+e(59,100,10,15)+e(159,102,10,13)+e(261,102,10,13);
 for(let i=0;i<10;i++){v+=p(`M${23+i*7} 55q3 -17 7 -25`,td,2)+e(23+i*7,57,1.6,1.6,nuc);v+=p(`M${124+i*7} 69v-${6+i%3*2}`,td,1.4);v+=e(127+i*7,80+(i%2)*8,3,3,white,td,.5)}
 for(let i=0;i<11;i++)v+=p(`M${224+i*7} 69v-6`,td,1.1);
 v+=p('M261 69Q258 46 265 33',nuc,2.7)+e(261,69,3,2,nuc)+t(16,18,'Multiciliated')+t(123,18,'Absorptive')+t(222,18,'Primary cilium')+t(16,146,'Motile array')+t(119,146,'Microvilli / vesicles')+t(222,146,'Solitary cilium');alt='Comparison of multiple motile cilia, short absorptive microvilli and a solitary primary cilium.';
}
if(id==='epididymis'){
 v=ring(42,49,27,17,4)+ring(112,47,26,17,4)+ring(74,112,27,18,4)+ring(213,82,51,32,5)+l(212,82,269,35)+t(270,38,'Lumen')+l(242,54,269,67)+t(269,70,'Lining')+l(266,99,274,117)+t(268,132,'Muscle')+t(8,156,'Repeated sections of one convoluted duct');alt='Multiple epididymal profiles and a larger magnified profile with a smooth stereocilia-bearing lining and sperm.';
}
if(id==='epicells'){
 v=p('M17 135H207',dark,3);
 for(let i=0;i<5;i++){let x=18+i*37;v+=rect(x,40,37,94,i===2?'#e2eede':teal,td)+e(x+18,83+(i%2)*11,7,11,nuc)+e(x+9,123,5,5,nuc);for(let k=0;k<6;k++){if(i===2)v+=p(`M${x+3+k*5} 40v-5`,td,1);else v+=p(`M${x+4+k*5} 40q-3 -10 2 -16`,td,1.2)}}
 v+=e(109,52,5,4,blue,td)+e(109,61,4,3,blue,td)+e(167,93,6,6,gold,dark)+l(63,64,220,28)+t(224,31,'Principal')+l(111,58,221,58)+t(224,61,'Clear cell')+l(167,93,220,95)+t(224,98,'Immune cell')+l(101,123,221,123)+t(224,126,'Basal cell')+t(15,154,'Cell types need molecular corroboration');alt='Principal, representative clear and immune cells, basal cells within pseudostratified epididymal lining.';
}
if(id==='stereocilia'){
 v=rect(24,58,121,68,teal,td)+rect(174,58,121,68,teal,td);
 for(let i=0;i<14;i++){let x=29+i*8;v+=p(`M${x} 58q-2 -18 ${i%3-1} -${28+i%4*3}`,td,2)+p(`M${x} 60q-1 -18 ${i%3-1} -25`,gold,.8)}
 for(let i=0;i<12;i++){let x=180+i*9;v+=p(`M${x} 58q5 -16 8 -31`,td,2)+e(x,60,2,2,nuc)}
 v+=t(23,15,'Stereocilia')+t(174,15,'Motile cilia')+t(24,143,'Actin microvilli')+t(174,143,'Basal bodies / axonemes');alt='Epididymal stereocilia with actin bundles versus motile ciliary array with basal bodies.';
}
if(id==='regional'){
 v=ring(51,75,31,15,4)+ring(153,75,35,21,6)+ring(260,75,41,30,12)+t(28,15,'Caput')+t(131,15,'Corpus')+t(238,15,'Cauda')+arr(88,75,110,75)+arr(195,75,203,75)+t(12,145,'Fluid modification')+t(121,145,'Maturation')+t(230,145,'Storage');alt='Relative regional duct profiles: wider luminal storage region and thicker caudal muscle; not measured dimensions.';
}
if(id==='vas'){
 v=e(86,81,66,66,gold,grey)+e(86,81,60,60,pink,dark)+e(86,81,47,47,'#b87696',dark)+e(86,81,32,32,pink,dark)+e(86,81,23,23,gold,grey);
 let d='M86 59L93 72L105 74L98 84L104 98L88 93L76 103L76 88L66 80L79 74Z';
 v+=f(d,white,teal,6)+f(d,white,td,.6);
 for(let i=0;i<18;i++){let a=i*Math.PI/9,x=86+39*Math.cos(a),y=81+39*Math.sin(a);v+=e(86+54*Math.cos(a),81+54*Math.sin(a),2.1,2.1,nuc)+'<g transform="rotate('+(a*180/Math.PI+90)+' '+x+' '+y+')">'+e(x,y,4.5,1.9,nuc)+'</g>'+e(86+28*Math.cos(a),81+28*Math.sin(a),2.1,2.1,nuc)}
 v+=l(86,82,166,21)+t(170,24,'Folded lumen')+l(113,87,166,55)+t(170,58,'Inner longitudinal')+l(121,99,166,85)+t(170,88,'Middle circular')+l(137,99,166,116)+t(170,119,'Outer longitudinal')+t(18,154,'Lumen small · massive smooth muscle wall');alt='Ductus deferens with folded narrow lumen and three classical muscular orientations.';
}
if(id==='ampulla'){
 v=ring(61,80,24,11,25,false)+e(219,80,62,56,pink,dark)+e(219,80,54,48,gold,grey);
 let d='M219 38Q231 63 245 48Q258 53 247 69Q270 72 256 84Q243 93 254 106Q238 120 227 103Q213 126 201 106Q184 112 192 94Q167 88 188 77Q174 54 198 62Q205 44 219 38Z';
 v+=f(d,white,teal,7)+f(d,white,td,.8)+t(18,16,'Proximal vas')+t(192,16,'Ampulla')+arr(116,80,153,80)+t(13,143,'Small lumen')+t(165,143,'Dilated, complex folds')+t(15,157,'Compare regional variation in the same duct');alt='Small folded proximal vas compared with dilated, highly infolded terminal ampulla.';
}
if(id==='ejaculatory'){
 v=rect(19,32,282,110,gold)+pathTube('M26 45Q64 45 104 80',14)+pathTube('M26 111Q65 113 104 80',14)+pathTube('M104 80Q159 77 224 92L253 92',13)+p('M254 44V133',td,20)+p('M254 44V133',white,12)+p('M247 92H254',white,7);
 for(const [x,y] of [[133,54],[173,52],[200,64],[128,115],[177,122],[215,119]])v+=e(x,y,12,7,teal,td,.8)+e(x,y,6,3,white);
 v+=t(13,20,'Vas ampulla')+t(13,155,'Seminal vesicle duct')+l(176,84,189,25)+t(193,27,'Ejaculatory duct')+t(263,59,'Urethra')+t(142,155,'Prostatic stroma');alt='Vas ampulla and seminal vesicle duct merge into an ejaculatory duct passing through prostate to urethra.';
}
if(id==='clinical'){
 v=t(16,15,'Intact duct')+t(176,15,'Sperm extravasation')+ring(76,78,37,23,8)+e(226,78,52,49,gold,grey)+f('M179 78Q180 42 208 43Q229 43 240 56L248 76L240 102Q231 114 212 114Q183 110 179 78Z',white,td,.6)+p('M175 78Q177 38 208 39Q230 39 242 55',pink,11)+p('M175 78Q180 113 212 118Q231 118 243 102',pink,11)+p('M179 78Q180 42 208 43Q229 43 240 56M179 78Q183 110 212 114Q231 114 240 102',teal,5);
 for(const [x,y,a] of [[205,66,90],[213,91,-45],[241,78,-90],[256,84,0],[274,71,90]])v+=sperm(x,y,a);
 for(const [x,y] of [[265,57],[282,90],[263,106],[246,100]])v+=e(x,y,9,7,amber,dark)+e(x,y,3,3,nuc);
 v+=arr(224,78,263,78,blue)+t(8,145,'Sperm in lumen')+t(175,145,'Inflammatory cells')+t(14,157,'Representative duct leakage and tissue response');alt='Intact duct contrasted with a breach allowing sperm into tissue and macrophage-rich response.';
}
if(id==='cbavd'){
 v=t(20,16,'Normal pathway')+t(176,16,'Absent vas')+e(63,101,30,37,gold,dark)+e(217,101,30,37,gold,dark)+p('M80 130Q99 116 98 83L98 40Q108 31 124 31',td,8)+p('M98 83Q37 44 40 64Q21 95 36 123Q49 142 80 130',teal,6)+p('M234 130Q253 116 252 83',td,8)+p('M252 83Q191 44 194 64Q175 95 190 123Q203 142 234 130',teal,6)+p('M252 83V40Q262 31 278 31',grey,2)+p('M247 46l10 10m-10 0l10 -10',dark,4)+t(12,151,'Continuous vas')+t(175,151,'Interrupted transport');alt='A normal testis-side excurrent pathway compared with schematic absent vas; production can persist.';
}
return `<svg class="epi-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" role="img" aria-label="${alt||'Male duct teaching schematic'}"><rect width="320" height="162" rx="8" fill="${bg}"/>${v}</svg>`;
}
