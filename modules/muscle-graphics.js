// Original section-plane schematics; not microscopy or quantitative reconstructions.
export function muscleGraphic(id){
 const nuc='#674576',pale='#f2b9c4',pink='#d68ba1',dark='#ad627d',ct='#e9e1e4',red='#b94960';
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const el=(x,y,rx,ry,c,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const label=(x,y,t)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="10" font-weight="600" fill="#284450">${t}</text>`;
 let s=rect(0,0,320,162,'#f4f5f8',12)+rect(8,8,304,146,ct,8);
 if(id==='skeletal-long'){
  for(let j=0;j<4;j++){let y=16+j*34;s+=rect(14,y,292,28,pink,8);for(let x=24;x<300;x+=14)s+=p(`M${x} ${y+4} v20`,dark,4);for(let x=42+j*8;x<300;x+=83)s+=el(x,y+3,11,3.8,nuc);}
  s+=label(16,153,'Long fibers · aligned striations · peripheral nuclei');
 }
 if(id==='skeletal-cross'){
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){let x=34+i*49+(j%2)*9,y=34+j*43;const d=`M${x-21} ${y-10} l13 -10 l23 5 l11 16 l-10 16 l-24 2 l-13 -10Z`;s+=`<path d="${d}" fill="${pink}" stroke="#ad8293" stroke-width="1.1"/>`;if((i+j)%3!==0)s+=el(x-14,y+7,4,7,nuc,30);}
  s+=p('M159 10 L159 151','#fff7f6',5)+el(160,81,4,7,red)+label(18,153,'Polygonal profiles · connective tissue between fibers');
 }
 if(id==='cardiac-long'){
  const runs=['M15 39 H112 Q148 39 178 23 H302','M15 79 H102 Q142 79 177 45 H302','M15 120 H105 Q147 120 180 96 H302','M100 79 Q145 84 180 96'];
  for(const d of runs)s+=p(d,dark,27)+p(d,pink,23);
  for(const [a,b,y] of [[22,108,39],[190,298,23],[22,99,79],[190,298,45],[22,103,120],[190,298,96]])for(let x=a;x<b;x+=12)s+=p(`M${x} ${y-9} v18`,dark,2.5);
  for(const [x,y] of [[56,39],[76,79],[53,120],[239,23],[251,45],[247,96],[147,65]])s+=el(x,y,10,6,nuc,-12);
  for(const [x,y] of [[112,39],[101,79],[105,120],[216,23],[211,45],[219,96]])s+=p(`M${x-3} ${y-12} v9 h6 v15`,'#61415b',2.8);
  s+=label(16,153,'Branching cells · central nuclei · intercalated discs');
 }
 if(id==='cardiac-cross'){
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){const x=25+i*37+(j%2)*7,y=24+j*33;let rx=12+((i+j)%3)*3,ry=11+((i*2+j)%3)*2;s+=el(x,y,rx,ry,pink,(i-j)*9);if((i+j*2)%3===0)s+=el(x,y,5,5,nuc);if((i+j)%4===0)s+=el(x+18,y+12,3,4,red);}
  s+=label(17,153,'Rounded profiles · central nuclei in some cuts');
 }
 if(id==='smooth-long'){
  for(let j=0;j<5;j++)for(let i=0;i<3;i++){const x=18+i*102+(j%2)*12,y=23+j*26;s+=`<path d="M${x} ${y} Q${x+50} ${y-23} ${x+100} ${y} Q${x+50} ${y+23} ${x} ${y}Z" fill="${j%2?pale:pink}" stroke="${dark}" stroke-width=".8"/>`+el(x+50,y,17,4,nuc);}
  s+=label(17,153,'Tapered cells · central elongated nuclei · no bands');
 }
 if(id==='smooth-cross'){
  for(let j=0;j<5;j++)for(let i=0;i<11;i++){const x=22+i*27+(j%2)*7,y=21+j*27,r=5+((i*7+j*3)%6)*1.4;s+=el(x,y,r,r*.86,(i+j)%2?pale:pink);if(r>10)s+=el(x,y,3.6,3.6,nuc);}
  s+=label(17,153,'Variable caliber · nuclei only near cell centers');
 }
 if(id==='disc'){
  s+=rect(15,15,143,126,pale,7)+rect(162,15,143,126,'#e0a4b7',7);
  for(const y of [35,58,96,119]){s+=p(`M17 ${y} H143`,dark,5)+p(`M177 ${y} H303`,dark,5);}
  s+=p('M159 15 V72 H180 V91 H159 V141','#49394c',5);
  s+=p('M151 31 V61 M167 31 V61','#419589',5)+p('M151 109 V129 M167 109 V129','#ba7a39',5);
  for(let i=0;i<4;i++)s+=p(`M159 ${77+i*3} H177`,'#5176ba',1.8);
  s+=label(19,25,'Anchoring contacts')+label(183,84,'Gap junctions')+label(20,140,'Mechanical adhesion');
 }
 const names={'skeletal-long':'Parallel striated fibers with peripheral nuclei','skeletal-cross':'Polygonal skeletal muscle profiles and endomysium','cardiac-long':'Branching cardiac cells with central nuclei and step-like discs','cardiac-cross':'Rounded myocardial profiles with central nuclei in some sections','smooth-long':'Fusiform smooth muscle with central elongated nuclei','smooth-cross':'Smooth muscle profiles of varied diameter; some have nuclei','disc':'Magnified stepped intercalated disc with anchoring and communicating contacts'};
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${names[id]}">${s}</svg>`;
}
