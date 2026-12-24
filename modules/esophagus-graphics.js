// Original explanatory drawings, intentionally not micrographs or measured sections.
export function esophagusGraphic(id){
 const ep='#de9ab2',lp='#efc9c3',mm='#a96485',sub='#e9dbc2',mus='#cc8a94',ske='#b97586',sm='#cc9bb0',nuc='#664267',lumen='#fff8ed',gland='#d5bbd8',nerve='#d09c5f',ink='#344551';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="${ink}">${a}</text>`;
 const tube=(d,w=12)=>p(d,mm,w+3)+p(d,gland,w)+p(d,lumen,3);
 const ac=(x,y)=>e(x,y,11,10,mm)+e(x,y,9,8,gland)+e(x,y,3,3,lumen)+e(x-6,y+3,2,2,nuc)+e(x+6,y-3,2,2,nuc);
 const cluster=(x,y)=>[[0,0],[-15,9],[15,9],[-7,23],[12,26]].map(([a,b])=>ac(x+a,y+b)).join('');
 const flatEpi=(x,y,w,h)=>{let z=r(x,y,w,h,ep);for(let j=0;j<4;j++)for(let i=0;i<Math.floor(w/12);i++){const xx=x+6+i*12+(j%2)*2,yy=y+5+j*(h-10)/3;z+=e(xx,yy,j===0?4:3.5,j===0?1.6:2.8,nuc);}return z};
 const skeLong=(x,y,w)=>{let z=r(x,y,w,10,ske,4)+e(x+8,y+2,4,1.5,nuc);for(let i=10;i<w-3;i+=8)z+=p(`M${x+i} ${y+2} v6`,'#eed1ce',1);return z;};
 const smoothLong=(x,y,w)=>`<path d="M${x} ${y+5} Q${x+w/2} ${y-5} ${x+w} ${y+5} Q${x+w/2} ${y+15} ${x} ${y+5}Z" fill="${sm}"/>`+e(x+w/2,y+5,8,1.8,nuc);
 const stell=(cx,cy,rad,a,b,c)=>{let d='';for(let i=0;i<60;i++){let theta=i*Math.PI/30,rr=rad+a*Math.cos(5*theta)+b*Math.sin(3*theta);d+=(i?'L':'M')+(cx+rr*Math.cos(theta)).toFixed(1)+' '+(cy+rr*Math.sin(theta)).toFixed(1);}return `<path d="${d}Z" fill="${c}"/>`};
 let s=r(0,0,320,162,'#f6f5f5',12);
 if(id==='wall'){
  s+=e(84,81,70,69,sub)+e(84,81,65,64,ske)+e(84,81,53,52,mus)+e(84,81,42,41,sub)+stell(84,81,31,4,2,mm)+stell(84,81,28,4,2,lp)+stell(84,81,20,6,2,ep)+stell(84,81,13,5,1,lumen);
  for(const [x,y] of [[60,52],[113,96],[58,109]])s+=e(x,y,5,3,gland);
  s+=t(163,22,'Adventitia')+p('M146 20 L122 34',ink,1)+t(163,45,'Outer longitudinal')+p('M160 43 L142 53',ink,1)+t(163,67,'Inner circular')+p('M160 65 L136 70',ink,1)+t(163,89,'Submucosa')+p('M160 87 L123 88',ink,1)+t(163,111,'Muscularis mucosae')+p('M160 109 L110 104',ink,1)+t(163,132,'Mucosa / folded lumen')+p('M160 129 L98 87',ink,1);
 }
 if(id==='mucosa'){
  s+=r(10,9,230,144,lp,6)+flatEpi(10,12,230,70);
  // epithelial ridges and lamina propria papillae
  for(let i=0;i<5;i++){let x=22+i*43;s+=`<path d="M${x} 83 Q${x+12} 37 ${x+24} 83Z" fill="${lp}"/>`+p(`M${x+12} 78 v-17`,'#ba656d',2);}
  s+=r(10,132,230,9,mm)+t(245,22,'Flat cells')+t(245,60,'Basal cells')+t(245,103,'Lamina')+t(245,114,'propria')+t(245,137,'MM')+t(14,150,'Nonkeratinized squamous surface');
 }
 if(id==='proper'){
  s+=flatEpi(10,10,300,29)+r(10,39,300,26,lp)+r(10,65,300,7,mm)+r(10,72,300,80,sub);
  for(const x of [53,120,190])s+=cluster(x,106);
  s+=tube('M121 104 Q147 92 146 73 V36 Q146 28 149 11',9);
  s+=t(204,54,'Lamina propria')+t(203,71,'MM')+t(203,89,'Duct to lumen')+p('M202 86 L151 74',ink,1)+t(220,128,'Proper gland')+p('M217 126 H204',ink,1);
 }
 if(id==='cardiac'){
  s+=flatEpi(10,10,300,26)+r(10,36,300,67,lp)+r(10,103,300,7,mm)+r(10,110,300,42,sub);
  for(const [x,y] of [[39,55],[76,58],[128,59],[167,67]])s+=tube(`M${x} 37 Q${x+14} ${y} ${x+9} ${y+16} Q${x-5} ${y+30} ${x+8} 95`,9);
  s+=cluster(60,124)+t(193,51,'Mucosal glands')+p('M191 53 L176 65',ink,1)+t(192,103,'MM separator')+t(124,140,'Proper glands below MM');
 }
 if(id==='regional'){
  const names=['Proximal','Transition','Distal'],parts=[38,143,246];
  for(let i=0;i<3;i++){
   let x=parts[i];s+=t(x-26,16,names[i])+r(x-23,28,70,110,lp,5)+r(x-23,69,70,4,mm);
   for(let j=0;j<3;j++){let useS=i===0||(i===1&&j===0);for(let k=0;k<2;k++)s+=useS?skeLong(x-18+k*29,34+j*11,27):smoothLong(x-18+k*29,34+j*11,27);}
   for(let j=0;j<4;j++){let useS=i===0||(i===1&&j===0);s+=useS?skeLong(x-18,81+j*12,59):smoothLong(x-18,81+j*12,59);}
  }s+=t(12,152,'Striated → mixed → smooth (not sharp thirds)');
 }
 if(id==='plexus'){
  s+=r(10,10,300,42,sub)+r(10,52,300,36,mus)+r(10,88,300,18,lp)+r(10,106,300,44,ske);
  for(let i=0;i<11;i++){s+=e(22+i*24,70,7,9,sm)+p(`M${15+i*25} 119 h20`,'#e8b6b6',3)}
  for(const [x,y] of [[100,31],[151,97]]){s+=e(x,y,35,11,nerve);for(let j=0;j<3;j++)s+=e(x-17+j*17,y,6,5,'#e2c8ab')+e(x-17+j*17,y,2,2,nuc)}
  s+=t(147,29,'Submucosal plexus')+t(194,98,'Myenteric plexus')+t(18,84,'Circular')+t(18,144,'Longitudinal');
 }
 if(id==='planes'){
  s+=r(10,10,300,142,sub,8);
  s+=tube('M28 110 Q67 112 108 51 L137 26',18);
  for(let i=0;i<7;i++)s+=e(33+i*15,100-i*10,3,2,nuc);
  s+=e(237,79,34,28,mm)+e(237,79,28,23,gland)+e(237,79,11,10,lumen);
  for(let i=0;i<10;i++){let a=i*Math.PI/5;s+=e(237+22*Math.cos(a),79+18*Math.sin(a),3,3,nuc);}
  s+=t(18,143,'Oblique / longitudinal duct')+t(198,124,'Transverse duct')+t(186,20,'Same type, different plane');
 }
 if(id==='metaplasia'){
  s+=r(10,25,145,120,lp,4)+flatEpi(10,25,145,48)+r(165,25,145,120,lp,4);
  for(let i=0;i<12;i++){let x=165+i*12;s+=r(x,25,12,28,ep,2)+e(x+6,46,3,4,nuc);if(i===2||i===7||i===10){s+=e(x+6,31,5,8,'#9ec8d4')+e(x+6,46,3,2,nuc);}}
  for(let i=0;i<4;i++)s+=tube(`M${182+i*34} 52 V104 Q${195+i*34} 118 ${182+i*34} 137`,11);
  s+=t(11,17,'Normal squamous')+t(165,17,'Intestinalized columnar')+t(175,145,'Goblet-like cells in blue')+p('M155 23 V145',ink,1);
 }
 const alt={wall:'Esophagus transverse wall with folded lumen, mucosa, muscularis mucosae, gland-bearing submucosa, two muscle layers, adventitia',mucosa:'Nonkeratinized stratified squamous epithelium with connective tissue papillae',proper:'Submucosal mucous glands and a duct passing through muscularis mucosae to lumen',cardiac:'Mucosal cardiac-type esophageal glands above muscularis mucosae compared with proper glands below it',regional:'Proximal striated-predominant, transition mixed and distal smooth muscle teaching sections',plexus:'Submucosal and myenteric ganglia at separate levels',planes:'Oblique longitudinal and transverse duct profiles as section-plane comparison',metaplasia:'Normal squamous epithelium compared with schematic intestinal columnar metaplasia with goblet cells'};
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt[id]}">${s}</svg>`;
}
