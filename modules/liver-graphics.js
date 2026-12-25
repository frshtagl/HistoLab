// Original teaching geometries, not micrographs or measured reconstruction.
export function liverGraphic(id){
 const hep='#dba0ad',ct='#ead1bf',blood='#75aecb',art='#c85f6d',bile='#5da78c',nu='#604669',fib='#8e9bab',endo='#83c1c5',bg='#f7f5f4',ink='#344551',mus='#b57187';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="${ink}">${a}</text>`;
 const portal=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${e(0,0,13,12,ct)}${e(-3,-1,6,7,blood)}${e(6,4,4,4,art)}${e(6,-7,4,4,bile)}${e(6,-7,1.7,1.7,bg)}</g>`;
 const cell=(x,y,size)=>e(x,y,size,size*.85,hep)+e(x,y,Math.max(2,size*.25),Math.max(2,size*.25),nu);
 const arrow=(x,y,x2,y2,c)=>{let a=Math.atan2(y2-y,x2-x);return p(`M${x} ${y} L${x2} ${y2} m${-7*Math.cos(a-.55)} ${-7*Math.sin(a-.55)} L${x2} ${y2} l${-7*Math.cos(a+.55)} ${-7*Math.sin(a+.55)}`,c,2.5)};
 let s=r(0,0,320,162,bg,12),alt='';
 if(id==='lobule'){
  let x=116,y=81,z=64;const pts=Array.from({length:6},(_,i)=>[x+z*Math.cos(i*Math.PI/3),y+z*Math.sin(i*Math.PI/3)]);s+=f('M'+pts.map(x=>x.join(' ')).join(' L')+'Z',ct)+p('M'+pts.map(x=>x.join(' ')).join(' L')+'Z','#c8b9af',1);
  for(let i=0;i<12;i++){let a=i*Math.PI/6;s+=p(`M${x+12*Math.cos(a)} ${y+12*Math.sin(a)} Q${x+36*Math.cos(a+.1)} ${y+36*Math.sin(a+.1)} ${x+55*Math.cos(a)} ${y+55*Math.sin(a)}`,blood,4);for(let j=0;j<4;j++){let rr=21+j*10;s+=cell(x+rr*Math.cos(a+.21),y+rr*Math.sin(a+.21),4.2)}}
  s+=e(x,y,13,13,blood)+e(x,y,9,9,bg);for(const [a,b] of pts)s+=portal(a,b,.71);
  s+=t(12,12,'Classic lobule')+t(191,39,'Portal tract')+p('M190 41 L175 25',ink)+t(191,81,'Central vein')+p('M190 83 H130',ink)+t(188,124,'Hepatocyte plates')+p('M185 126 L162 111',ink)+t(12,156,'Conceptual boundary · not a human fibrous septum');alt='One conceptual hexagonal classic lobule with central vein, radial hepatocyte plates and peripheral portal tracts';
 }else if(id==='portal'){
  s+=r(20,22,280,121,ct,12);s+=e(89,78,43,39,blood)+e(89,78,38,34,bg);for(let i=0;i<4;i++)s+=e(75+i*8,78+(i%2)*8,3.5,2.5,art);
  s+=e(215,55,23,23,art)+e(215,55,13,13,bg)+e(220,56,4,3,art);
  s+=e(215,116,19,19,bile)+e(215,116,10,10,bg);for(let i=0;i<8;i++)s+=e(215+14*Math.cos(i*.785),116+14*Math.sin(i*.785),2.6,2.8,nu);
  s+=e(157,124,12,5,endo)+e(157,124,10,3,bg)+t(23,14,'Portal connective tissue')+t(52,127,'Portal venule')+t(241,49,'Arteriole')+t(241,115,'Bile duct')+t(133,149,'Lymphatic');alt='Portal connective tissue containing thin-walled venule muscular arteriole cuboidal epithelial bile duct and small lymphatic';
 }else if(id==='units'){
  s+=t(8,14,'Portal lobule')+t(170,14,'Hepatic acinus');
  s+=f('M18 129 L83 27 L146 129Z',ct)+p('M18 129 L83 27 L146 129Z',bile,2.2)+portal(83,94,1);
  for(const [x,y] of [[18,129],[83,27],[146,129]])s+=e(x,y,7,7,blood);
  s+=arrow(51,109,75,99,bile)+arrow(82,43,82,81,bile)+arrow(120,109,92,99,bile);
  s+=f('M172 83 L240 27 L307 83 L240 139Z',hep)+f('M194 65 L240 27 L285 65 L285 101 L240 139 L194 101Z','#e8bdab')+f('M219 44 L240 27 L261 44 L261 122 L240 139 L219 122Z',ct);
  s+=portal(240,27,.65)+portal(240,139,.65)+e(172,83,7,7,blood)+e(307,83,7,7,blood)+p('M240 36 V130',art,2.5)+arrow(236,83,180,83,blood)+arrow(244,83,299,83,blood);
  s+=t(231,78,'1')+t(209,70,'2')+t(185,69,'3')+t(264,70,'2')+t(287,70,'3')+t(10,155,'Bile to shared portal duct')+t(169,155,'Blood toward two central veins');alt='Portal lobule triangular bile-drainage territory and conceptual acinus diamond with portal axis and zones one through three toward central veins';
 }else if(id==='polarity'){
  s+=r(18,17,284,26,blood,5)+r(18,119,284,26,blood,5)+r(18,43,284,10,endo)+r(18,109,284,10,endo);
  s+=r(23,54,130,54,hep,8)+r(166,54,130,54,hep,8)+e(88,81,13,12,nu)+e(230,81,13,12,nu);
  s+=e(160,81,13,10,bile)+e(160,81,8,6,bg)+p('M148 70 L167 70 M148 92 L167 92',nu,3);
  for(let i=0;i<22;i++){let x=29+i*12;if(x>148&&x<172)continue;s+=p(`M${x} 55 v-4 M${x} 108 v4`,hep,2);}
  s+=t(20,12,'Sinusoid / basolateral interface')+t(115,62,'Tight junction')+t(129,101,'Canaliculus')+t(17,157,'Bile lumen formed by neighboring hepatocytes');alt='Two neighboring hepatocytes sharing apical canalicular lumen sealed by junctions and basolateral surfaces facing separate sinusoids';
 }else if(id==='flow'){
  s+=portal(38,81,1.8)+e(280,81,21,25,blood)+e(280,81,15,19,bg);
  for(let i=0;i<5;i++){const x=87+i*36;for(const y of [58,101])s+=cell(x,y,12);}
  s+=p('M59 76 Q119 71 160 77 T258 78',blood,13)+arrow(67,76,249,78,ink)+p('M247 112 Q180 124 105 119 Q72 119 50 92',bile,5)+arrow(242,113,57,99,bile);
  s+=t(12,14,'Portal inflow')+t(204,14,'Central vein')+t(91,67,'Blood →')+t(133,140,'← Bile to portal duct')+t(13,157,'Separate blood and biliary lumina');alt='Portal branches feed sinusoids to central vein, while bile travels back toward portal duct separately';
 }else if(id==='disse'||id==='cells'){
  s+=r(12,38,296,54,blood,7)+r(12,99,296,20,'#e5e5cf');
  for(let i=0;i<11;i++){let x=13+i*27;s+=r(x,91,21,7,endo,2)+e(x+10,93,3,2,nu)}
  for(let i=0;i<7;i++){const x=13+i*43;s+=r(x,119,41,29,hep,5)+e(x+20,135,7,5,nu);for(let j=0;j<6;j++)s+=p(`M${x+4+j*6} 119 v-5`,hep,2)}
  for(let i=0;i<5;i++)s+=e(31+i*62,53+i%2*15,9,5,art);
  if(id==='cells'){
   s+=f('M94 80 Q82 72 90 59 Q101 48 114 60 L128 71 Q119 83 107 87Z',myoColor())+e(104,70,6,5,nu);
   s+=f('M210 108 L191 104 L216 102 L224 92 L230 102 L253 108 L232 111 L224 118 L220 112Z',bile)+e(223,107,5,4,nu)+e(231,106,3,3,'#e8c481');
   s+=t(12,14,'Kupffer macrophage')+p('M88 17 L103 59',ink)+t(184,14,'Stellate (Ito) cell')+p('M241 17 L225 101',ink);
  }else{s+=t(12,14,'Sinusoidal blood lumen')+t(159,14,'Fenestrae / lining')+p('M214 17 L213 96',ink)+t(11,109,'Disse space');}
  s+=t(12,158,'Hepatocyte microvilli / basolateral surface');alt=id==='cells'?'Kupffer macrophage in sinusoidal lumen contrasted with stellate cell in Disse space':'Fenestrae in endothelial interface above perisinusoidal space and hepatocyte microvilli';
 }else if(id==='fibrosis'){
  s+=r(12,24,141,122,ct,6)+r(168,24,140,122,ct,6);
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){s+=cell(27+i*28,38+j*29,9);s+=p(`M${16+i*28} ${49+j*28} h20`,blood,2)}
  s+=e(82,86,9,9,blood)+portal(22,29,.65)+portal(142,133,.65);
  for(const [x,y,rx,ry] of [[204,57,27,29],[272,49,27,22],[246,110,51,29]]){s+=e(x,y,rx+6,ry+5,fib)+e(x,y,rx,ry,hep);for(let i=0;i<5;i++){let a=i*1.257;s+=e(x+rx*.5*Math.cos(a),y+ry*.5*Math.sin(a),3,3,nu)}}
  s+=p('M168 83 Q214 72 229 89 Q256 70 309 81 M239 26 Q223 68 253 143',fib,8)+t(12,14,'Normal organization')+t(169,14,'Nodular remodeling')+t(16,157,'Portal-central relationships')+t(177,157,'Fibrous septa (slate)');alt='Normal hepatic architecture contrasted with regenerative nodules separated by bridging fibrous septa';
 }else if(id==='gallbladder'||id==='sinuses'){
  const d='M12 68 Q32 70 39 36 Q46 15 59 35 Q70 68 93 68 Q117 67 126 42 Q139 15 150 42 Q162 68 180 68 Q201 68 211 35 Q222 16 234 38 Q245 68 267 68 Q288 67 308 61';
  s+=f(d+' L308 89 H12Z',ct)+p(d,bile,7)+r(12,89,296,id==='sinuses'?50:29,ct)+r(12,id==='sinuses'?139:118,296,id==='sinuses'?14:32,'#e2d8cf');
  for(let i=0;i<12;i++){let x=25+i*24;s+=`<g transform="rotate(${(i%3-1)*20} ${x} ${id==='sinuses'?115:103})">${r(x-10,id==='sinuses'?99:97,28,id==='sinuses'?15:9,mus,4)}${e(x,id==='sinuses'?106:101,4,1.6,nu)}</g>`;}
  if(id==='sinuses'){for(let x of [89,181,267]){s+=p(`M${x} 68 v36 q-8 15 5 23 q18 -2 12 -18 v-11`,bile,9)+p(`M${x} 68 v36 q-8 15 5 23 q18 -2 12 -18 v-11`,bg,4);}s+=t(12,14,'Mucosal invaginations')+t(12,156,'Epithelial-lined sinuses in thickened fibromuscular wall');alt='Gallbladder mucosal invaginations into thickened muscle layer, illustrative Rokitansky–Aschoff sinuses';}
  else{s+=t(12,14,'Folded simple columnar mucosa')+t(20,83,'Lamina propria')+t(160,113,'Interlacing muscle')+t(12,145,'Perimuscular connective tissue')+t(195,157,'Serosa / adventitia');alt='Gallbladder folded simple columnar mucosa over lamina propria and irregular muscle, without separate muscularis mucosae or submucosa';}
 }
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt}">${s}</svg>`;
}
function myoColor(){return '#a98bb0'}
