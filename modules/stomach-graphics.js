// Original teaching schematics; not micrographs or quantitative histometry.
export function stomachGraphic(id){
 const muc='#edc4c9',lp='#f6ded8',pit='#a66b8c',nu='#694568',lum='#fff8ed',par='#e7a18b',chief='#9588ba',mm='#b96e86',sub='#e7d8bb',mus='#cf8e92',ink='#344551';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const p=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="9" font-weight="600" fill="${ink}">${a}</text>`;
 const tube=(d,c,w)=>p(d,pit,w+3)+p(d,c,w)+p(d,lum,Math.max(3,w*.23));
 const cell=(x,y,c,rx=7,ry=5)=>e(x,y,rx,ry,c)+e(x,y,2,2.3,nu);
 const regions=(mode,x0=10,w=300,y=20,h=92)=>{
  let z=r(x0,y,w,h,lp,3)+r(x0,y,w,6,muc)+r(x0,y+h,w,5,mm);
  let pitD=mode==='pylorus'?h*.52:mode==='cardia'?h*.33:h*.22;
  for(let x=x0+20;x<x0+w-12;x+=39){
   z+=tube(`M${x} ${y+1} Q${x-2} ${y+pitD*.5} ${x} ${y+pitD}`,muc,14);
   for(let side of [-1,1]){
    let a=x+side*9,b=y+pitD;
    let d=mode==='fundus'?`M${x} ${b} Q${a} ${b+8} ${a} ${y+h-10}`:`M${x} ${b} Q${a+side*6} ${b+10} ${a} ${b+23} Q${a-side*10} ${b+34} ${a} ${y+h-10}`;
    z+=tube(d,mode==='fundus'?chief:muc,10);
    if(mode==='fundus')for(let k=0;k<3;k++)z+=cell(a+side*4,b+14+k*11,par,4,5);
   }
  }
  return z;
 };
 let s=r(0,0,320,162,'#f6f5f5',12);
 if(['cardia','fundus','pylorus'].includes(id)){
  s+=regions(id)+r(10,117,300,24,sub)+t(13,14,id==='fundus'?'Short pits · long oxyntic glands':id==='pylorus'?'Deep pits · coiled mucous glands':'Cardiac mucous glands · coiled profiles')+t(13,132,'Submucosa (below muscularis mucosae)')+t(13,153,'Luminal surface at top');
 }
 if(id==='wall'){
  s+=r(9,11,302,37,lp,3)+r(9,48,302,6,mm)+r(9,54,302,23,sub)+r(9,77,302,20,'#dcaaab')+r(9,97,302,24,mus)+r(9,121,302,23,'#b96e86')+r(9,144,302,5,'#b6c8c1');
  for(let i=0;i<10;i++)s+=tube(`M${25+i*18} 13 V42`,muc,8);
  for(let i=0;i<10;i++){s+=p(`M${12+i*18} 92 l14 -12`,mm,2)+e(20+i*18,109,5,5,mm)+p(`M${10+i*18} 133 h14`,'#914d72',2)}
  s+=t(204,31,'Mucosa')+t(204,68,'Submucosa')+t(204,90,'Inner oblique')+t(204,113,'Middle circular')+t(204,136,'Outer longitudinal')+t(204,157,'Serosa')+e(190,120,4,3,nu);
 }
 if(id==='junction-es'){
  s+=r(10,40,300,75,lp)+r(10,115,300,5,mm)+r(10,120,300,28,sub);
  s+=r(10,24,150,45,muc);
  for(let row=0;row<4;row++)for(let i=0;i<10;i++)s+=cell(18+i*14,31+row*10, row===3?pit:muc,6,4);
  for(let i=0;i<4;i++)s+=tube(`M${178+i*35} 24 V57 Q${190+i*35} 80 ${177+i*35} 108`,muc,13);
  s+=p('M160 12 V114',ink,1)+t(13,16,'Esophagus · squamous')+t(177,16,'Cardia · columnar')+t(14,136,'Continuous muscularis mucosae');
 }
 if(id==='junction-duo'){
  s+=regions('pylorus',10,145,30,76)+r(10,111,145,40,sub)+r(155,30,155,76,lp)+r(155,106,155,5,mm)+r(155,111,155,40,sub);
  for(let i=0;i<5;i++){
   let x=168+i*29;s+=p(`M${x} 67 Q${x-12} 19 ${x} 19 Q${x+12} 19 ${x} 67`,pit,11)+p(`M${x} 64 Q${x-8} 20 ${x} 24`,lp,5);
   s+=tube(`M${x+10} 69 V99`,muc,8)+e(x,127,11,9,muc)+e(x,138,10,7,muc);
  }
  s+=t(13,17,'Pylorus')+t(211,13,'Duodenal villi')+t(162,119,'Brunner glands')+p('M155 110 V151',ink,1);
 }
 if(id==='oxyntic'){
  s+=r(8,9,304,144,lp,9)+tube('M126 12 V40 Q123 60 126 148',muc,32);
  for(let i=0;i<4;i++){s+=cell(104,55+i*17,par,11,9)+cell(148,53+i*16,par,11,9)}
  for(let i=0;i<3;i++){s+=cell(108,105+i*15,chief,9,7)+cell(145,106+i*15,chief,9,7)}
  s+=t(10,24,'Surface / pit mucus')+t(179,51,'Isthmus / neck')+p('M168 55 H176',ink,1)+t(179,78,'Parietal cells')+p('M154 81 H176',ink,1)+t(179,133,'Chief-rich base')+p('M155 130 H176',ink,1);
 }
 if(id==='atrophy'){
  s+=regions('fundus',10,145,23,96)+r(160,23,150,96,lp)+r(160,23,150,7,muc)+r(160,119,150,5,mm);
  for(let i=0;i<3;i++){let x=180+i*45;s+=tube(`M${x} 25 V56 Q${x-18} 80 ${x} 110`,muc,14);for(let j=0;j<4;j++)s+=cell(x+12,44+j*16,'#d2c1c9',3,3);}
  s+=t(12,16,'Normal corpus')+t(165,16,'Corpus gland loss')+t(13,145,'Site and clinical context matter');
 }
 const alt={cardia:'Coiled mucous cardiac glands beneath short to intermediate pits',fundus:'Short pits with long oxyntic glands and parietal cells',pylorus:'Deep pits and relatively short coiled pyloric glands',wall:'Four gastric wall layers and three muscularis externa orientations', 'junction-es':'Squamous esophageal lining changes abruptly to columnar gastric lining','junction-duo':'Pyloric pits and mucosal glands compared with duodenal villi and submucosal glands',oxyntic:'Oxyntic gland with pit, parietal-rich region and chief-rich base',atrophy:'Normal corpus contrasted with illustrative loss of specialized glands'};
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt[id]}">${s}</svg>`;
}
