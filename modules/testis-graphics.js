// Original nonquantitative teaching models of human testis morphology.
export function testisGraphic(id){
const bg='#faf7f1',ink='#344551',teal='#92bdb5',td='#55867e',rose='#cc9aa8',dark='#98677d',gold='#e8c880',nuc='#715483',pale='#fffefa',blue='#73a7c0',brown='#b68b64',grey='#a49b96';
const e=(x,y,rx,ry,c=nuc,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const f=(d,c,s=grey,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const p=(d,c=ink,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="10" font-weight="600" fill="${ink}">${s}</text>`;
const l=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`);
const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x);return p(`M${x} ${y}L${X} ${Y}l${-6*Math.cos(a-.5)} ${-6*Math.sin(a-.5)}M${X} ${Y}l${-6*Math.cos(a+.5)} ${-6*Math.sin(a+.5)}`,c,1.6)};
const cell=(x,y,r,c=gold,type='round')=>e(x,y,r,r,c,dark,.65)+e(x,y,r*.60,r*.60,type==='pale'?'#bda8ca':nuc)+(type==='primary'?p(`M${x-r*.45} ${y}q8 -7 9 2m-6 3q4 -9 9 -7`,pale,.9):'');
const germHead=(x,y,rot=0)=>`<g transform="rotate(${rot} ${x} ${y})">${e(x,y,3,6,nuc)}${p(`M${x} ${y-6}q-6 -12 5 -20`,nuc,1.1)}</g>`;
const tube=(x,y,R,kind='normal')=>{
 let v=e(x,y,R+4,R+4,rose,dark,1)+e(x,y,R,R,teal,td,1)+e(x,y,R*.31,R*.31,pale,td,.7);
 for(let i=0;i<11;i++){let a=i*Math.PI*2/11;let px=x+R*.84*Math.cos(a),py=y+R*.84*Math.sin(a);if(kind==='sco')v+=e(px,py,R*.10,R*.12,'#bda8ca',nuc,.7)+e(px,py,R*.035,R*.035,nuc);else{v+=cell(px,py,R*.10,gold,i%3?'round':'pale');if(kind!=='hypo'||i%2===0)v+=cell(x+R*.63*Math.cos(a+.13),y+R*.63*Math.sin(a+.13),R*.13,'#c3a7d0','primary');if(kind!=='arrest'&&(kind!=='hypo'||i%3===0)){v+=cell(x+R*.39*Math.cos(a),y+R*.39*Math.sin(a),R*.08,gold);if(i%2===0)v+=germHead(x+R*.32*Math.cos(a),y+R*.32*Math.sin(a),a*180/Math.PI-90)}}}
 return v;
};
const sert=(x,y,w,h)=>f(`M${x} ${y+h}Q${x+w*.12} ${y+h*.75} ${x+w*.26} ${y+h*.64}L${x+w*.10} ${y+h*.42}L${x+w*.52} ${y+h*.50}L${x+w*.40} ${y+h*.22}L${x+w*.65} ${y+h*.32}L${x+w*.84} ${y}L${x+w} ${y+h*.32}L${x+w*.71} ${y+h*.58}Q${x+w*.94} ${y+h*.77} ${x+w} ${y+h}Z`,teal,td,.85)+e(x+w*.53,y+h*.82,w*.18,h*.11,'#c8bdd5',nuc,.6)+e(x+w*.57,y+h*.82,2.4,2.4,nuc);
let v='',alt='';
if(id==='lobule'){
 v=f('M25 83Q24 22 106 15Q167 4 202 48Q229 90 183 133Q127 160 63 136Q35 120 25 83Z','#eddfca',dark,3)+p('M193 52Q147 47 40 40M197 86Q147 86 28 88',grey,2);
 const routes=['M196 45C163 27 139 21 114 25S80 30 82 37S109 40 119 35S149 29 159 41S181 42 192 50','M198 63C168 53 145 56 121 54S75 41 59 52S51 70 78 69S111 58 132 65S156 77 173 67S190 65 200 72','M199 91C168 93 155 97 138 101S101 95 84 105S70 128 91 127S120 111 143 114S165 126 178 108S191 103 199 102'];
 for(const d of routes)v+=p(d,dark,7)+p(d,gold,4);
 v+=p('M198 35Q181 65 201 74Q177 95 199 118M193 54L206 57L195 71L208 82L196 101',blue,6)+l(201,78,236,60)+t(239,63,'Rete testis')+l(146,33,232,25)+t(236,28,'Coiled tubule')+l(136,87,234,116)+t(236,119,'Septum')+t(14,155,'Continuous convolutions · schematic cutaway');alt='Testicular capsule with septa, distinct continuous coiled tubules and their terminal drainage into the rete.';
}
if(id==='tubule'){
 v=tube(96,80,62)+cell(179,120,6,gold)+cell(192,126,6,gold)+e(179,99,7,4,blue,td)+l(104,80,180,16)+l(180,16,190,25)+t(194,28,'Lumen')+l(121,58,190,48)+t(194,51,'Adluminal cells')+l(131,116,190,76)+t(194,79,'Basal cells')+l(155,91,190,104)+t(194,107,'Peritubular wall')+l(193,126,209,134)+t(213,137,'Leydig cells')+t(16,156,'Schematic mixed germ-cell field');alt='Seminiferous epithelial cross-section with basal and adluminal germ cells, peritubular wall and external Leydig cells.';
}
if(id==='spermatogonia'){
 v=p('M15 112H298',dark,4);
 for(const [x,c,txt] of [[55,nuc,'A-dark'],[160,'#bda8ca','A-pale'],[261,'#9e80b1','B']])v+=e(x,71,34,38,gold,dark,1)+e(x,71,22,26,c,nuc,1)+e(x,71,5,5,txt==='B'?nuc:'#dcd3e3')+t(x-20,135,txt);
 v+=t(12,16,'Classical nuclear morphologies')+t(15,155,'Not a one-to-one map of molecular cell states');alt='Classical human A-dark, A-pale and B morphological teaching categories on basal lamina.';
}
if(id==='meiosis'){
 v=cell(52,76,33,'#c3a7d0','primary')+cell(159,76,24,'#c3a7d0','primary')+cell(261,76,17,gold)+t(22,20,'Primary')+t(128,20,'Secondary')+t(231,20,'Spermatid')+t(14,126,'Large prophase')+t(111,126,'Transient stage')+t(227,126,'Small round')+t(16,153,'Not drawn to measured scale');alt='Illustrative large primary spermatocyte, shorter-lived secondary and smaller round spermatid.';
}
if(id==='ploidy'){
 for(const [x,txt,dna] of [[40,'2n, 2C',2],[118,'2n, 4C',2],[196,'n, 2C',1],[274,'n, 1C',1]]){
 v+=e(x,76,26,26,teal,td);
 for(let i=0;i<dna;i++){let xx=x-(dna===1?3:11)+(i%2)*18,yy=70+Math.floor(i/2)*13;v+=p(`M${xx} ${yy-7}l7 12m-7 0l7 -12`,i%2?dark:nuc,2)}
 if(x===40||x===274){v+=e(x,76,25,25,teal,td);for(let i=0;i<dna;i++){v+=p(`M${x-5+i*10} 65v22`,i%2?dark:nuc,2.7)}}
 v+=t(x-21,118,txt);
 }
 v+=arrow(68,76,87,76)+arrow(146,76,165,76)+arrow(224,76,243,76)+t(64,37,'S phase')+t(145,37,'Meiosis I')+t(223,37,'Meiosis II')+t(17,151,'One representative homologous pair; not 46 chromosomes');alt='DNA replication increases DNA amount, meiosis I separates homologues, meiosis II separates sister chromatids.';
}
if(id==='sertoli'){
 v=p('M18 133H196',dark,3)+sert(35,25,78,108)+sert(110,31,76,102);
 for(const [x,y,r] of [[46,97,8],[119,103,8],[68,82,12],[147,74,12],[84,57,8],[179,53,9]])v+=cell(x,y,r,y<70?gold:'#c3a7d0',y>70?'primary':'round');
 v+=germHead(105,35,0)+germHead(162,31,0)+l(91,69,213,48)+t(217,51,'Sertoli process')+l(78,112,213,104)+t(217,107,'Pale nucleus')+l(147,74,213,74)+t(217,77,'Germ cell')+t(18,15,'Toward lumen');alt='Two supporting Sertoli cells spanning basal membrane to lumen with germ cells in their processes.';
}
if(id==='barrier'){
 v=p('M17 135H202',dark,4)+f('M20 133V29Q48 38 68 63Q81 76 108 77V100L94 108Q82 116 91 133Z',teal,td,1)+f('M202 133V29Q174 38 154 63Q141 76 108 77V100L122 108Q134 116 125 133Z',teal,td,1)
 +e(42,115,11,8,'#c8bdd5',nuc,.6)+e(174,115,11,8,'#c8bdd5',nuc,.6)+cell(108,119,9,gold)+cell(108,61,14,'#c3a7d0','primary')+p('M105 91v12M111 91v12',nuc,3)+p('M105 94h6M105 99h6',gold,1.4)
 +t(20,16,'Adluminal region')+t(20,151,'Basal lamina')+l(110,97,212,94)+t(216,97,'Inter-Sertoli TJ')+l(109,119,213,119)+t(216,122,'Basal region')+l(108,61,213,47)+t(216,50,'Later germ cell');
 alt='Two Sertoli cell bodies meet in a junction between basal and adluminal compartments; basal germ cell below and later germ cell above.';
}
if(id==='peritubular'){
 v=f('M20 16H199V63H20Z',teal,td)+p('M20 63H199',dark,4);for(let j=0;j<3;j++){for(let i=0;i<4;i++){let x=36+i*47+(j%2)*5,y=76+j*20;v+=e(x,y,21,5,rose,dark,.7)+e(x,y,8,2.3,nuc)}v+=p(`M20 ${86+j*20}H199`,gold,2)}
 v+=t(19,15,'Seminiferous lining')+l(150,63,210,53)+t(214,56,'Basal lamina')+l(132,96,210,90)+t(214,93,'Myoid cells')+l(118,106,210,119)+t(214,122,'ECM')+t(19,154,'Interstitial side');alt='Several layers of flattened peritubular myoid cells and extracellular matrix outside basal lamina.';
}
if(id==='leydig'){
 v=tube(58,68,43)+tube(250,68,43)+e(155,76,37,16,blue,td,.8)+e(149,77,11,6,rose);
 for(const [x,y] of [[126,44],[154,40],[184,46],[132,109],[161,111],[184,100]])v+=cell(x,y,13,gold);
 v+=t(114,16,'Interstitium')+l(153,76,203,132)+t(208,139,'Capillary')+l(155,40,112,28)+t(16,156,'Leydig cells outside tubules');alt='Leydig cell clusters near a blood capillary between two seminiferous tubules.';
}
if(id==='cycle'){
 v=f('M14 28H307V129H14Z',teal,td,1)+f('M14 66H307V94H14Z',pale,td,.8);
 for(let i=0;i<14;i++){let x=23+i*20;v+=cell(x,36,6,gold)+cell(x,121,6,gold);if(i<5||i>9)v+=cell(x,51,8,'#c3a7d0','primary');if(i>3&&i<11){v+=cell(x,109,8,'#c3a7d0','primary');v+=cell(x,61,5,gold)}if(i>7)v+=germHead(x,100,180);if(i<4)v+=germHead(x,60,0)}
 v+=t(18,16,'Different local associations')+t(14,152,'Not a one-stage-per-cross-section rodent map');alt='Longitudinal tubular epithelial regions with heterogeneous neighboring cell associations.';
}
if(id==='spermiogenesis'){
 for(let i=0;i<4;i++){let x=42+i*77;v+=e(x,76,24-i*3,26-i,teal,td,.7)+e(x,74,16-i*2,16+i*2,nuc)+p(`M${x-12+i*2} ${65-i*3}Q${x} ${49-i} ${x+12-i*2} ${65-i*3}`,gold,5);if(i>0)v+=p(`M${x} ${91+i}q${12+i*4} 15 -3 37`,nuc,2);if(i===2)v+=e(x+16,96,8,6,teal,td);if(i<3)v+=arrow(x+26,76,x+47,76)}
 v+=t(17,17,'Golgi cap')+t(92,17,'Acrosome')+t(172,17,'Elongation')+t(250,17,'Maturation')+t(12,151,'Postmeiotic differentiation · not a new division');alt='Progressive round spermatid developing acrosome, condensed elongated nucleus, tail and reduced cytoplasm.';
}
if(id==='sperm'){
 v=f('M22 30Q7 62 22 85Q47 105 62 82Q78 59 61 31Q43 19 22 30Z',nuc,dark,1)+f('M22 30Q7 62 22 69Q45 57 66 69Q73 47 61 31Q43 19 22 30Z',gold,dark,.8)+p('M43 91Q62 109 90 99Q136 88 172 115Q215 137 289 112',nuc,3)+p('M43 91Q62 109 90 99Q103 96 116 98',blue,8)+p('M116 98Q148 100 172 115Q215 137 263 120',dark,5);
 for(let i=0;i<8;i++)v+=p(`M${55+i*7} ${98+4*Math.sin(i*.5)}l2 8`,gold,1.8);
 v+=l(42,46,103,26)+t(109,29,'Acrosome')+l(36,78,102,52)+t(109,55,'Nucleus')+l(86,103,115,76)+t(120,79,'Mitochondrial sheath')+l(184,121,187,138)+t(130,150,'Principal piece')+l(271,117,277,89)+t(239,85,'End piece');alt='Mature sperm head and magnified flagellum with midpiece, principal and end pieces.';
}
if(id==='puberty'){
 v=e(82,78,51,51,rose,dark)+e(82,78,45,45,teal,td);
 for(let i=0;i<10;i++){let a=i*Math.PI*2/10;v+=cell(82+31*Math.cos(a),78+31*Math.sin(a),8,gold,'pale')}
 v+=tube(235,78,56)+t(14,16,'Immature cord')+t(192,16,'Adult tubule')+arrow(138,78,172,78)+t(17,148,'No mature germinal series')+t(192,148,'Complete series');alt='Immature testicular cord versus adult luminal seminiferous tubule with differentiated germ cells.';
}
if(id==='injury'){
 v=tube(55,81,41,'hypo')+tube(160,81,41,'arrest')+tube(265,81,41,'sco')+t(16,15,'Reduced')+t(139,15,'Arrest')+t(228,15,'Sertoli-only')+t(6,139,'Later cells persist')+t(118,139,'No late cells')+t(224,139,'No germ cells')+t(15,156,'Different patterns may coexist in one sample');alt='Variable germ-cell reduction, maturation arrest and Sertoli-cell-only tubular profiles.';
}
return `<svg class="epi-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" role="img" aria-label="${alt||'Testis teaching schematic'}"><rect width="320" height="162" rx="8" fill="${bg}"/>${v}</svg>`;
}
