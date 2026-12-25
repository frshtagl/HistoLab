// Original educational schematics, not micrographs or measured tissue reconstructions.
export function oralGraphic(id){
 const ep='#dc9db3',ct='#f1cfc6',ker='#e8c1a4',mus='#b87988',nu='#684263',gland='#b7a6c9',vessel='#d16a77',taste='#f8e8c4',ink='#344551',bone='#e4d4ad',bg='#f6f5f5';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="${ink}">${a}</text>`;
 const fiber=(x,y,w,a=0)=>`<g transform="rotate(${a} ${x+w/2} ${y+4})">${r(x,y,w,9,mus,4)}${e(x+7,y+2,3,1.5,nu)}${Array.from({length:Math.floor(w/9)},(_,i)=>p(`M${x+7+i*9} ${y+2} v5`,'#e9b3bc',1)).join('')}</g>`;
 const ac=(x,y,c=gland)=>e(x,y,10,9,mus)+e(x,y,8,7,c)+e(x,y,2.5,2.3,bg)+e(x-5,y+3,2,2,nu);
 const acini=(x,y,c)=>[[0,0],[-14,10],[14,10],[-6,22],[10,23]].map(([a,b])=>ac(x+a,y+b,c)).join('');
 const duct=(d,c=gland)=>p(d,mus,9)+p(d,c,6)+p(d,bg,2);
 const bud=(x,y,a=0)=>`<g transform="rotate(${a} ${x} ${y})">${e(x,y,5,10,taste)}${p(`M${x-2} ${y+7} Q${x-4} ${y} ${x} ${y-8}`,nu,1)}${p(`M${x+2} ${y+7} Q${x+4} ${y} ${x} ${y-8}`,nu,1)}</g>`;
 let s=r(0,0,320,162,bg,12);
 if(id==='lip'){
  s+=f('M34 25 Q141 8 211 24 Q282 35 284 81 Q285 123 207 144 L34 145Z',ct);
  s+=p('M35 26 Q135 10 211 25',ker,8)+p('M35 26 Q135 10 211 25',ep,4)+p('M211 25 Q281 35 284 81',ep,12)+p('M284 81 Q281 123 207 144 H35',ep,17);
  for(let i=0;i<5;i++)s+=fiber(62+i*31,64+(i%2)*17,47,-24);
  for(let i=0;i<3;i++)s+=p(`M${58+i*31} 24 l8 27`,nu,4)+e(64+i*31,47,7,5,gland);
  for(let i=0;i<3;i++){s+=p(`M${255+i*9} ${43+i*10} q-13 9 3 15`,vessel,2)}
  s+=acini(153,105,gland)+duct('M153 123 Q153 133 152 142');
  s+=t(12,12,'External skin')+t(202,12,'Vermilion')+t(11,97,'Orbicularis oris')+t(188,153,'Inner labial mucosa')+t(12,139,'Labial glands')+p('M88 136 L139 119',ink,1);
 }
 if(id==='lining'){
  s+=r(10,12,300,48,ep,5)+r(10,60,300,92,ct,4);
  for(let j=0;j<4;j++)for(let i=0;i<22;i++)s+=e(17+i*13,19+j*11,j===0?5:3.5,j===0?1.6:3,nu);
  for(let i=0;i<5;i++)s+=f(`M${28+i*55} 60 q12 -25 24 0Z`,ct);
  s+=acini(80,98,gland)+duct('M80 96 Q100 71 100 12')+fiber(155,117,138,0)+fiber(155,130,138,0);
  s+=t(167,72,'Lamina propria')+t(14,151,'Minor gland')+t(184,151,'Mobile muscle support');
 }
 if(id==='palate'){
  s+=r(9,20,146,29,ep,3)+r(9,20,146,7,ker)+r(9,49,146,38,ct)+r(9,87,146,56,bone,4);
  for(let i=0;i<6;i++)s+=p(`M${15+i*22} 135 l14 -41 l8 31`,'#b6a17e',2);
  s+=r(165,20,146,30,ep,3)+r(165,50,146,92,ct,3);
  for(let i=0;i<3;i++)s+=fiber(177+i*43,93,46,18);
  s+=acini(218,60,gland)+duct('M218 60 Q206 45 206 22');
  s+=t(14,13,'Hard: oral keratin')+t(170,13,'Soft: oral lining')+t(21,113,'Bone')+t(173,137,'Muscle and glands')+t(11,155,'Simplified oral-facing sections');
 }
 if(id==='filiform'){
  s+=r(9,70,302,83,ct,4);
  for(let i=0;i<7;i++){let x=15+i*42;s+=f(`M${x} 76 Q${x+12} 38 ${x+31} 19 Q${x+27} 55 ${x+40} 76Z`,ep)+f(`M${x+8} 73 Q${x+13} 49 ${x+25} 38 L${x+29} 74Z`,ct)+p(`M${x} 74 Q${x+12} 38 ${x+31} 19`,ker,5);}
  for(let i=0;i<5;i++)s+=fiber(19+i*57,108,50,-12);
  s+=t(13,15,'Pointed keratinizing projections')+t(13,145,'Interlacing skeletal muscle');
 }
 if(id==='fungiform'){
  s+=r(9,77,302,76,ct,4);
  s+=f('M99 80 Q91 62 77 49 Q62 29 88 21 Q151 2 211 21 Q237 32 219 51 Q203 64 201 80Z',ep)+f('M113 80 Q111 52 94 42 Q85 31 128 26 Q176 23 199 33 Q214 42 192 56 L187 80Z',ct);
  for(const [x,y] of [[119,26],[150,21],[181,25]])s+=bud(x,y,0);
  for(let i=0;i<3;i++)s+=p(`M${124+i*26} 104 V38 q0 -10 8 -9`,vessel,2);
  s+=t(13,17,'Rounded head')+t(219,28,'Taste bud')+p('M218 30 L185 27',ink,1)+t(14,145,'Vascular connective-tissue core');
 }
 if(id==='vallate'){
  s+=r(9,79,302,74,ct,4);
  s+=f('M9 48 H76 Q87 48 87 92 Q87 103 101 103 Q120 103 120 88 V30 Q120 16 159 16 Q199 16 199 30 V88 Q199 103 217 103 Q233 103 233 90 Q233 48 243 48 H311 V82 H9Z',ep);
  s+=f('M130 88 V37 Q130 26 159 26 Q189 26 189 37 V88Z',ct);
  for(let i=0;i<4;i++){s+=bud(121,38+i*16,90)+bud(198,38+i*16,-90);}
  s+=acini(83,121,'#9eaac1')+duct('M82 110 Q96 111 99 103','#9eaac1');s+=acini(240,121,'#9eaac1')+duct('M240 110 Q224 112 218 103','#9eaac1');
  s+=t(12,43,'Moat')+t(236,42,'Moat')+t(130,12,'Vallate')+t(124,146,'Serous ducts');
 }
 if(id==='foliate'){
  s+=r(9,80,302,73,ct,4);
  for(let i=0;i<4;i++){let x=23+i*73;s+=f(`M${x} 95 Q${x+2} 25 ${x+25} 18 Q${x+53} 20 ${x+56} 95Z`,ep)+f(`M${x+11} 94 Q${x+12} 36 ${x+27} 30 Q${x+43} 36 ${x+44} 94Z`,ct);for(let j=0;j<3;j++)s+=bud(x+50,45+j*16,-90);}
  for(let i=0;i<3;i++){let x=90+i*73;s+=acini(x,113,'#9eaac1')+duct(`M${x} 113 V94`,'#9eaac1');}
  s+=t(14,14,'Parallel leaf-like folds and grooves')+t(12,151,'Lingual glands');
 }
 if(id==='taste'){
  s+=r(10,13,300,115,ep,5)+r(10,128,300,25,ct,4);
  for(let j=0;j<5;j++)for(let i=0;i<18;i++){let x=21+i*16,y=22+j*22;if(x<122||x>194)s+=e(x,y,3,2.5,nu);}
  s+=e(158,80,39,48,taste);
  for(let i=0;i<7;i++){let x=130+i*9;s+=p(`M${x} 118 Q${x-7} 74 158 31`,gland,6)+e(x,91,2.7,5,nu);}
  s+=p('M158 30 V15',bg,7)+p('M158 150 V128 Q144 113 142 99',vessel,3)+p('M158 128 Q177 112 177 99',vessel,3);
  s+=t(190,21,'Taste pore')+p('M190 23 L163 24',ink,1)+t(204,79,'Elongated cells')+t(180,146,'Afferent fibers');
 }
 if(id==='mucocele'){
  s+=r(9,15,302,138,ct,5)+r(9,15,302,28,ep,5);
  s+=acini(60,95,gland)+duct('M60 99 Q91 56 112 58');
  s+=e(205,94,72,48,'#d0a8be')+e(205,94,62,40,'#aed2d6');
  for(let i=0;i<9;i++){let a=i*2*Math.PI/9;s+=e(205+66*Math.cos(a),94+44*Math.sin(a),3,3,nu);}
  s+=p('M117 62 Q139 76 165 79','#82b9bf',5)+t(14,56,'Damaged duct')+t(179,94,'Mucus pool')+t(139,150,'Granulation tissue, no epithelial lining');
 }
 if(id==='tongue-muscle'){
  s+=r(9,12,302,140,ct,5)+r(9,12,302,17,ep,3);
  for(let i=0;i<5;i++)s+=fiber(20,40+i*19,116,0);
  for(let i=0;i<5;i++)s+=fiber(154+i*19,73,75,90);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=e(249+j*19,45+i*18,8,7,mus)+e(244+j*19,45+i*18,2,2,nu);
  s+=acini(244,112,gland)+t(12,147,'Fibers in intersecting orientations')+t(233,148,'Glands');
 }
 const alt={lip:'Lip cross section with external skin, vermilion, orbicularis oris and labial mucosa and glands',lining:'Mobile oral lining mucosa with nonkeratinized squamous epithelium, glands and muscle',palate:'Hard palate oral aspect with bone contrasted with soft palate with skeletal muscle and minor glands',filiform:'Pointed lingual filiform papillae with keratin and no taste buds',fungiform:'Rounded fungiform papilla with vascular core and representative dorsal taste buds',vallate:'Circumvallate papilla sidewall taste buds, moat and von Ebner serous glands',foliate:' parallel foliate folds with grooves and sidewall taste buds',taste:'Taste bud with elongated epithelial cells, pore and afferent fibers',mucocele:'Illustrative salivary duct damage with extravasated mucus pool bounded by granulation tissue', 'tongue-muscle':'Interlacing skeletal muscle bundles and glands in tongue'};
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt[id]}">${s}</svg>`;
}
