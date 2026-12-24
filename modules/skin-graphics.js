// Original schematic drawings; not micrographs, dimensions or simulated stains.
export function skinGraphic(id){
 const derm='#f1cfcb',pap='#f4ded6',deep='#c68b91',epi='#dd98aa',bas='#895278',gran='#a16c98',corn='#eed0a3',nuc='#693f73',fat='#f9e6b8',duct='#7c75a5',hair='#6a4537',nerve='#c69a46';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,l)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="#344551">${l}</text>`;
 const cell=(x,y,rr)=>e(x,y,rr,rr*.85,'#f7d9b6')+e(x,y,rr*.25,rr*.27,nuc);
 const gland=(x,y,a=0)=>`<g transform="rotate(${a} ${x} ${y})">${e(x,y,13,11,duct)+e(x,y,10,8,'#edc8d0')+e(x,y,4,3,'#fff6ed')+e(x-7,y-4,2.5,3,nuc)+e(x+7,y+3,2.5,3,nuc)}</g>`;
 const coil=(x,y)=>{let q='';for(const [dx,dy,a] of [[0,0,20],[22,0,-20],[10,19,0],[32,17,20],[-12,15,40],[8,37,-10],[30,37,-10]])q+=gland(x+dx,y+dy,a);return q};
 const follicle=(x,y)=>{return p(`M${x} ${y} Q${x+20} ${y+45} ${x+26} ${y+80}`,bas,27)+p(`M${x} ${y} Q${x+20} ${y+45} ${x+26} ${y+80}`,epi,20)+p(`M${x-5} ${y-15} Q${x+20} ${y+45} ${x+26} ${y+80}`,hair,7)+e(x+26,y+83,15,13,epi)+e(x+26,y+89,7,7,pap)};
 let s=r(0,0,320,162,'#f6f5f5',12);
 if(id==='thick'||id==='thin'){
  const th=id==='thick',yy=th?48:35;
  s+=r(9,yy,302,108,derm,8)+r(9,125,302,28,fat,5);
  for(let i=0;i<13;i++)s+=e(20+i*23,139,10,9,'#fff4d5');
  let d=`M10 ${yy-16} H310 V${yy+10}`;for(let x=310;x>10;x-=30)d+=` Q${x-15} ${yy+(th?37:18)} ${x-30} ${yy+10}`;d+=' Z';
  s+=`<path fill="${epi}" d="${d}"/>`;
  s+=r(9,10,302,th?26:8,corn,3);if(th)s+=r(9,36,302,5,'#f4e7ce',1);
  for(let i=0;i<14;i++)s+=p(`M${13+i*21} ${yy+43} q13 -12 26 3`,deep,2);
  if(th){s+=p('M240 12 V48 Q212 75 212 101',duct,4)+coil(198,96);s+=t(18,20,'Thick cornified layer')+t(18,95,'Dermis')+t(18,144,'Subcutis');}
  else{s+=follicle(76,27)+follicle(216,27)+p('M105 77 L150 49','#a25c68',5);for(const [x,y] of [[58,52],[47,61],[63,65],[52,78]])s+=cell(x,y,9);s+=p('M67 64 L90 62',bas,4)+t(10,18,'Thin epidermis')+t(143,145,'Subcutis');}
 }
 if(id==='layers'){
  s+=r(8,9,220,38,corn,4)+r(8,47,220,10,'#f7e8cc')+r(8,57,220,22,gran)+r(8,79,220,54,epi)+r(8,133,220,17,derm);
  for(let j=0;j<3;j++)for(let i=0;i<11;i++)s+=e(19+i*19+(j%2)*5,17+j*12,8,2,'#ddad87');
  for(let j=0;j<2;j++)for(let i=0;i<12;i++){let x=18+i*18,y=64+j*9;s+=e(x,y,6,3,nuc);s+=e(x+4,y+3,1.3,1.3,nuc);}
  for(let j=0;j<3;j++)for(let i=0;i<12;i++){let x=17+i*18+(j%2)*5,y=86+j*15;s+=e(x,y,8,7,'#eaa9bb')+e(x,y,3.5,4,nuc);}
  for(let i=0;i<14;i++)s+=e(15+i*15,128,6,8,bas)+e(15+i*15,128,3,5,nuc);
  s+=p('M8 137 H228',bas,2)+t(234,30,'Corneum')+t(234,54,'Lucidum')+t(234,70,'Granulosum')+t(234,104,'Spinosum')+t(234,132,'Basale')+t(234,149,'Dermis');
 }
 if(id==='hair'){
  s+=r(9,12,302,141,derm,9);
  s+=p('M141 8 Q155 65 161 113',bas,62)+p('M141 8 Q155 65 161 113',epi,51)+p('M141 8 Q155 65 161 113','#e8c4c2',35)+p('M141 8 Q155 65 161 113',hair,15);
  s+=e(160,120,31,29,bas)+e(160,120,25,24,epi)+e(160,134,12,13,pap)+p('M161 152 V135','#b34861',3);
  for(let i=0;i<7;i++){let a=(i/6)*Math.PI;s+=e(160+19*Math.cos(a),123-16*Math.sin(a),4,5,nuc);}
  s+=t(10,26,'Root sheaths')+p('M80 23 L118 23','#344551',1)+t(215,38,'Hair shaft')+p('M213 40 L154 40','#344551',1)+t(10,121,'Matrix cells')+p('M73 119 H133','#344551',1)+t(208,139,'Dermal papilla')+p('M206 135 H173','#344551',1);
 }
 if(id==='sebaceous'){
  s+=r(9,9,302,144,derm,9)+p('M218 8 Q236 78 249 151',bas,38)+p('M218 8 Q236 78 249 151',epi,29)+p('M218 8 Q236 78 249 151',hair,9);
  for(const [x,y] of [[76,43],[108,35],[145,50],[58,75],[96,89],[135,83],[166,75],[113,121]]){s+=e(x,y,32,27,bas)+e(x,y,28,23,'#f7d3b4');for(const [dx,dy] of [[-13,-7],[9,-10],[-3,9],[15,8]])s+=cell(x+dx,y+dy,9);}
  s+=p('M163 78 Q190 67 230 68',bas,13)+p('M163 78 Q190 67 230 68','#edd3b2',6)+t(12,149,'Sebocytes → follicular duct');
 }
 if(id==='eccrine'){
  s+=r(9,9,302,144,derm,9);
  for(let j=0;j<2;j++)for(let i=0;i<4;i++)s+=gland(27+i*33,39+j*31,i*17);
  s+=e(223,78,46,44,duct)+e(223,78,36,34,epi)+e(223,78,18,17,'#fff5ec');
  for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=e(223+39*Math.cos(a),78+37*Math.sin(a),3,4,nuc,a*180/Math.PI);s+=e(223+26*Math.cos(a),78+24*Math.sin(a),3,4,nuc,a*180/Math.PI);}
  s+=t(17,135,'Secretory coil')+t(191,135,'Two-layered duct');
 }
 if(id==='meissner'){
  s+=r(9,31,302,122,derm,8)+r(9,10,302,23,corn,4);
  s+='<path d="M9 33 H311 V63 Q274 89 237 62 Q201 42 166 63 Q131 86 95 62 Q52 43 9 65Z" fill="'+epi+'"/>';
  s+=e(201,81,14,23,'#a6b9c5');
  for(let i=0;i<6;i++)s+=p(`M190 ${64+i*6} Q201 ${60+i*6} 212 ${64+i*6}`,duct,3);
  s+=p('M201 104 Q198 124 207 151',nerve,5)+p('M201 104 Q204 81 197 64',nerve,2)+t(16,24,'Epidermis')+t(220,88,'Papillary receptor');
 }
 if(id==='pacini'){
  s+=r(9,9,302,144,fat,8);
  for(let i=0;i<13;i++)s+=e(16+i*23,19+(i%3)*56,10,9,'#fff4d5');
  for(let i=0;i<10;i++)s+=e(156,76,69-i*5.8,57-i*4.6,i%2?'#e8e3d7':'#adbbc6');
  s+=e(156,76,9,9,duct)+p('M156 76 Q170 113 231 150',nerve,4)+t(16,146,'Deep receptor · concentric lamellae');
 }
 const alt={thick:'Glabrous thick epidermis with prominent cornified layer, sweat coil and dermis',thin:'Thin epidermis with hair follicles, sebaceous gland and arrector pili',layers:'Five epidermal strata with basal cells, spinous cells, granular layer, lucidum and corneum',hair:'Longitudinal hair follicle showing shaft, sheaths, matrix and dermal papilla',sebaceous:'Lobulated sebaceous gland joining hair follicle',eccrine:'Coiled secretory tubules and magnified two-layered eccrine duct',meissner:'Superficial tactile corpuscle in a dermal papilla',pacini:'Deep lamellated corpuscle surrounding an axon'};
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt[id]}">${s}</svg>`;
}
