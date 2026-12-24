// Original teaching diagrams; relative sizes are schematic, not micrographs.
export function nervousGraphic(id){
 const bg='#f4f5f8',ct='#dfc8bd',glia='#608b91',purple='#77568c',axon='#db9b4d',myelin='#91b7c5',soma='#e8b7c6',gray='#b8a6c4';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,l)=>`<text x="${x}" y="${y}" font-size="10" font-family="system-ui" font-weight="600" fill="#29424d">${l}</text>`;
 const body=(x,y,s,offset=0)=>e(x,y,s,s*.85,soma)+e(x+offset,y,s*.34,s*.31,purple)+e(x+offset-2,y-2,s*.10,s*.10,'#f3dfe5');
 const ring=(x,y,rad)=>e(x,y,rad,rad,myelin)+e(x,y,rad*.72,rad*.72,'#537c91')+e(x,y,rad*.47,rad*.47,axon);
 let s=r(0,0,320,162,bg,12);
 if(id==='motor'){
  s+=p('M145 75 Q120 30 76 17 M126 60 L100 15 M126 59 L70 43 M126 75 Q77 83 41 60 M78 75 L43 96 M153 85 Q171 135 213 151 M173 124 L158 149 M147 62 Q188 32 222 16 M190 39 L226 47',soma,11);
  s+=p('M176 82 Q216 84 300 82',soma,13)+p('M196 82 H305',axon,5)+body(147,80,42);
  for(const [x,y] of [[114,68],[129,53],[150,50],[170,64],[119,93],[153,111],[175,96],[102,38],[72,77],[183,35],[190,137]])s+=e(x,y,8,2.8,purple,-16);
  s+=t(15,13,'Dendrites')+t(226,73,'Axon')+t(16,151,'Nissl-rich soma')+t(201,124,'Axon hillock');
 }
 if(id==='cord'){
  s+=e(160,76,121,68,'#dae4e8');
  s+='<path d="M160 65 C137 68 126 43 121 17 C109 17 94 40 116 67 L128 82 C96 90 81 110 105 128 C126 139 142 105 160 100 C178 105 194 139 215 128 C239 110 224 90 192 82 L204 67 C226 40 211 17 199 17 C194 43 183 68 160 65Z" fill="'+gray+'"/>';
  for(const [x,y] of [[112,116],[130,105],[199,112],[210,118]])s+=body(x,y,6);
  s+=e(160,80,9,6,purple)+e(160,80,4,3,'#faf7fd')+p('M160 146 V120',bg,9)+p('M160 8 V33',bg,2);
  s+=t(13,21,'Dorsal')+t(13,145,'Ventral')+t(221,59,'White matter')+t(231,103,'Gray')+t(231,114,'matter')+p('M221 106 L209 99','#29424d',1);
 }
 if(id==='cns-glia'){
  for(const y of [25,57,92,128])for(const x of [50,105,161,216,270])s+=ring(x+(y%3)*3,y,10+(x%3));
  s+=p('M130 41 L108 57 M130 41 L161 25 M130 41 L161 57',glia,3)+e(130,41,14,11,glia)+e(130,41,6,6,purple);
  s+=p('M225 106 L190 86 M225 106 L269 90 M225 106 L270 129 M225 106 L199 140 M225 106 L224 65',soma,5)+e(225,106,14,11,soma)+e(225,106,6,6,purple);
  s+=t(12,151,'Oligodendrocyte')+t(188,151,'Astrocyte');
 }
 if(id==='drg'||id==='sympathetic'){
  s+=r(10,9,300,144,ct,13);
  const drg=id==='drg',cells=drg?[[55,46,28],[121,37,22],[182,51,30],[260,41,24],[76,116,30],[158,112,28],[250,113,28]]:[[55,42,24],[152,36,26],[254,46,22],[107,105,24],[205,112,23],[275,119,19]];
  if(!drg){for(const [x,y,z] of cells)s+=p(`M${x} ${y} Q${x+25} ${y-10} ${x+43} ${y-25} M${x} ${y} L${x-38} ${y+23} M${x} ${y} L${x+28} ${y+33}`,soma,6);}
  for(const [x,y,z] of cells){s+=body(x,y,z,drg?0:z*.30);for(let k=0;k<(drg?12:5);k++){const a=k*Math.PI*2/(drg?12:7);s+=e(x+(z+2)*Math.cos(a),y+(z*.85+3)*Math.sin(a),4,2.5,purple,a*180/Math.PI+90);}}
  s+=t(15,152,drg?'Rounded somata · close satellite-cell rings':'Irregular somata · less complete satellite rings');
 }
 if(id==='nerve-cross'){
  s+=e(160,76,141,70,ct)+e(160,76,132,61,'#f1e3d8');
  for(const [x,y,w,h] of [[82,70,45,45],[178,43,49,30],[217,104,61,30]]){s+=e(x,y,w,h,'#a27c76')+e(x,y,w-5,h-5,'#e8e1d8');for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){if((i/2.5)**2+(j/2.5)**2<.95)s+=ring(x+i*w*.32,y+j*h*.31,4.5);}}
  s+=e(141,108,8,5,'#b25263')+t(12,153,'Epineurium · perineurium · endoneurium');
 }
 if(id==='nerve-long'){
  s+=r(9,13,302,130,ct,8)+r(14,20,292,116,'#eadfd4',7);
  for(let j=0;j<5;j++){const y=30+j*22;let d=`M17 ${y} Q53 ${y-9} 90 ${y} T165 ${y} T240 ${y} T306 ${y}`;s+=p(d,myelin,11)+p(d,axon,2);for(let x=41+j*5;x<292;x+=75)s+=e(x,y-6,10,2.8,purple,-5);}
  s+=t(16,154,'Wavy axons · elongated supporting-cell nuclei');
 }
 if(id==='schwann'){
  s+=r(12,12,143,130,'#e0eceb',9)+r(166,12,143,130,'#e0eceb',9);
  s+=e(84,75,50,49,glia)+ring(84,75,40)+e(120,35,11,5,purple,-35);
  s+=e(237,75,55,46,glia)+e(275,52,10,5,purple,30);
  for(const [x,y] of [[215,52],[246,53],[225,79],[258,86],[231,102]])s+=e(x,y,8,8,'#d8e9e5')+e(x,y,5,5,axon);
  s+=t(19,153,'Myelinating Schwann cell')+t(178,153,'Nonmyelinating bundle');
 }
 const alt={motor:'Multipolar soma with dendrites, axon hillock and Nissl substance',cord:'Spinal cord cross section with dorsal and ventral horns, central canal and surrounding white matter','cns-glia':'Oligodendrocyte processes to myelinated axons and astrocyte processes in CNS white matter',drg:'Sensory ganglion with rounded somata and close satellite cell rings',sympathetic:'Autonomic ganglion with irregular cell outlines and scattered satellite cells','nerve-cross':'Peripheral nerve cross section with three fascicles and connective tissue sheaths','nerve-long':'Longitudinal wavy peripheral nerve fibers and elongated nuclei',schwann:'One myelinating Schwann cell versus one nonmyelinating cell enclosing small axons'};
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt[id]}">${s}</svg>`;
}
