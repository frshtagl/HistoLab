// Original teaching cross-sections; not measured specimens or synthetic micrographs.
export function intestinalGraphic(id){
 const epi='#dca0b5',lp='#f0d2be',sub='#cddce0',mus='#ad758c',nu='#62496b',ly='#9885c3',gland='#e9cf9c',blood='#cf6577',lymph='#64ae9d',bg='#f7f5f4',ink='#344551';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" fill="${ink}" font-size="9" font-family="system-ui" font-weight="600">${a}</text>`;
 const villus=(x,y,h,w)=>{let d=`M${x-w/2} ${y} Q${x-w/2} ${y-h} ${x} ${y-h} Q${x+w/2} ${y-h} ${x+w/2} ${y}Z`;return f(d,lp)+p(d,epi,5)};
 const c=(x,y,h=28)=>p(`M${x-5} ${y} v${h-7} q5 12 10 0 v-${h-7}`,epi,5)+p(`M${x} ${y} v${h-4}`,bg,2);
 const follicle=(x,y,rad)=>e(x,y,rad,rad,ly)+e(x,y,rad*.55,rad*.55,'#c9b9db')+Array.from({length:10},(_,i)=>e(x+rad*.78*Math.cos(i*.628),y+rad*.78*Math.sin(i*.628),1.6,1.6,nu)).join('');
 const base=(x=12,w=296)=>r(x,83,w,33,lp)+r(x,113,w,4,mus)+r(x,117,w,32,sub)+r(x,149,w,6,mus);
 let s=r(0,0,320,162,bg,12);
 let alt='';
 if(id==='duodenum'){
  s+=base();for(let i=0;i<6;i++){s+=villus(30+i*43,86,44-i%2*8,22)+c(51+i*43,86,25)}
  for(let i=0;i<12;i++){let x=26+i*24,y=128+(i%2)*10;s+=e(x,y,10,8,gland)+e(x,y,3,2,bg)+e(x-6,y,1.5,2,nu)}
  s+=t(14,15,'Duodenal mucosa')+t(190,34,'Villi')+p('M220 36 l-12 16',ink)+t(151,108,'Crypts')+t(13,157,'Brunner glands in submucosa'); alt='Villi and crypts above muscularis mucosae, pale mucous lobules below';
 }else if(id==='jejunum'){
  s+=f('M20 145 L20 113 Q83 111 98 72 Q116 27 160 29 Q202 27 226 74 Q250 114 300 113 L300 145Z',lp);
  s+=f('M26 145 L26 119 Q87 117 108 79 Q128 43 160 44 Q191 43 216 80 Q238 119 294 119 L294 145Z',sub);
  s+=p('M26 119 Q87 117 108 79 Q128 43 160 44 Q191 43 216 80 Q238 119 294 119',mus,3);
  for(const [x,y,h,w] of [[35,111,31,19],[60,103,34,18],[83,89,35,17],[105,68,30,16],[130,37,20,15],[158,28,19,15],[183,38,23,15],[208,64,34,17],[235,90,36,18],[265,105,35,19]])s+=villus(x,y,h,w);
  s+=t(10,14,'Tall villi')+p('M60 17 L82 53',ink)+t(137,91,'Plica')+t(126,105,'Submucosal core');alt='Mucosal villi on a broad plica containing submucosa';
 }else if(id==='ileum'){
  s+=base();for(let i=0;i<7;i++){if(i<2||i>4)s+=villus(30+i*42,83,32-i%2*6,24)+c(48+i*42,84,25)}
  s+=f('M87 83 Q145 21 220 83Z',lp)+p('M87 83 Q145 21 220 83',epi,6);
  s+=follicle(120,105,23)+follicle(158,89,25)+follicle(197,112,24);
  s+=t(11,15,'Ileal villi')+t(109,22,'Follicle-associated dome')+p('M164 25 V43',ink)+t(108,155,'Aggregated lymphoid follicles');alt='Shorter illustrative villi flanking a lymphoid dome and several Peyer patch follicles';
 }else if(id==='scale'){
  s+=t(12,15,'Plica: submucosa')+t(117,15,'Villus: stroma')+t(225,15,'Microvilli');
  s+=f('M8 144 V119 Q42 117 40 81 Q42 31 69 37 Q96 43 91 83 Q92 119 107 119 V144Z',lp)+f('M17 144 V129 Q52 128 52 81 Q53 48 68 50 Q80 53 80 81 Q80 131 100 130 V144Z',sub);
  for(let i=0;i<3;i++)s+=villus(48+i*17,44,18,12);
  s+=villus(167,139,99,54)+p('M167 130 V68',lymph,5)+e(151,102,4,7,blood);
  for(let i=0;i<3;i++){s+=r(226+i*22,65,21,64,epi,3)+e(236+i*22,112,4,8,nu);for(let j=0;j<7;j++)s+=p(`M${228+i*22+j*3} 65 v-12`,mus,1.7)}
  s+=p('M106 81 H132',ink)+p('M198 81 H219',ink)+t(10,155,'Wall fold')+t(128,155,'Mucosal projection')+t(218,155,'Apical membrane');alt='Different tissue levels in plica villus and individual enterocyte microvilli';
 }else if(id==='crypt'){
  s+=r(20,79,280,69,lp)+r(20,145,280,4,mus);
  for(let i=0;i<3;i++){s+=villus(52+i*93,80,58,41);let x=95+i*93;s+=p(`M${x-12} 80 V122 Q${x-12} 140 ${x} 140 Q${x+12} 140 ${x+12} 122 V80`,epi,10);for(let j=0;j<4;j++)s+=e(x-7+j*4.5,133,2.8,3.2,blood);for(let j=0;j<5;j++)s+=e(x-12,86+j*8,2,3,nu)}
  for(let i=0;i<3;i++)s+=e(39+i*93,53,5,8,gland);
  s+=t(12,13,'Surface enterocytes and goblet cells')+t(17,99,'Crypts')+t(13,157,'Muscularis mucosae')+t(152,157,'Paneth granules (red)');alt='Continuous villus surface and adjacent crypts with granule rich crypt-base cells';
 }else if(id==='brush'){
  s+=r(15,44,289,97,lp);
  for(let i=0;i<7;i++){let x=25+i*39;if(i===3){s+=f(`M${x} 46 Q${x-11} 85 ${x+12} 91 L${x+14} 133 H${x+25} L${x+27} 91 Q${x+50} 83 ${x+38} 46Z`,gland)+e(x+20,122,7,9,nu)}else{s+=r(x,46,36,87,epi,3)+e(x+18,108,7,12,nu);for(let j=0;j<10;j++)s+=p(`M${x+2+j*3.5} 46 v-14`,mus,2.3)}}
  s+=p('M24 137 H296',nu,2)+t(12,14,'Microvilli')+p('M50 17 V30',ink)+t(136,25,'Goblet mucin')+p('M162 26 V48',ink)+t(12,155,'Basal lamina')+t(227,155,'Enterocytes');alt='Enterocyte apical microvilli flanking a goblet cell with expanded mucin compartment';
 }else if(id==='transport'){
  s+=villus(147,149,125,104)+p('M148 144 V61 Q148 47 148 42',lymph,11);
  s+=p('M126 148 Q109 103 117 68 Q127 33 143 35 Q165 34 177 69 Q185 108 169 148',blood,4);
  for(let i=0;i<4;i++){s+=p(`M119 ${75+i*16} Q143 ${65+i*16} 177 ${75+i*16}`,blood,2.5)}
  s+=t(10,14,'Villus lamina propria')+t(9,81,'Capillaries')+p('M57 78 H116',ink)+t(207,62,'Central lacteal')+p('M205 65 H153',ink)+t(213,118,'Epithelium')+p('M211 121 H196',ink);alt='Capillary loops and central lymphatic lacteal inside a villus';
 }else if(id==='mcell'){
  s+=r(15,78,290,75,lp)+follicle(160,123,27);
  for(let i=0;i<8;i++){const x=17+i*36;if(i===3||i===4)continue;s+=r(x,40,34,50,epi,3)+e(x+17,73,5,8,nu);for(let j=0;j<8;j++)s+=p(`M${x+3+j*4} 40 v-7`,mus,1.6)}
  s+=f('M125 43 Q135 38 148 44 Q160 39 175 43 L196 44 V90 Q176 69 164 75 Q143 69 125 91Z',lymph)+e(143,55,5,7,nu)+e(177,55,5,7,nu)+e(149,84,8,8,ly)+e(172,86,8,8,ly);
  s+=t(10,14,'Enterocyte microvilli')+t(127,19,'M-cell apical domain')+p('M161 22 V39',ink)+t(205,105,'Immune pocket')+p('M204 101 L175 87',ink)+t(17,154,'Lymphoid follicle');alt='Conceptual M cell apical specialization and basolateral immune cell pocket over lymphoid tissue';
 }else if(id==='injury'){
  s+=r(12,80,140,67,lp)+r(168,80,140,67,lp);
  for(let i=0;i<3;i++){s+=villus(33+i*47,81,54,28)+c(53+i*44,81,30);s+=villus(190+i*44,81,12,29)+c(208+i*42,80,64);for(let j=0;j<4;j++)s+=e(181+i*44+j*5,76-(j%2)*3,2.2,2.2,nu)}
  s+=r(12,144,140,4,mus)+r(168,144,140,4,mus)+t(10,15,'Normal comparator')+t(168,15,'Illustrative injury')+t(16,157,'Tall villi / shallow crypts')+t(170,157,'Short villi / deep crypts')+t(175,42,'Epithelial lymphocytes')+p('M226 45 L221 74',ink);
  alt='Well oriented normal comparator versus shortened villi, deep crypts and dark intraepithelial lymphocytes';
 }
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt}">${s}</svg>`;
}
