// Original, uncalibrated teaching illustrations. No microscopy image is synthesized.
export function colonicGraphic(id){
 const epi='#db9db1',lp='#edd0ba',sub='#cedde0',mus='#bd768b',long='#a95872',ske='#a84753',nu='#624967',ly='#9886c2',muc='#f8e7bc',red='#d35975',bg='#f7f5f4',ink='#344551';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="${ink}">${a}</text>`;
 const follicle=(x,y,z)=>e(x,y,z,z,ly)+e(x,y,z*.58,z*.58,'#cbbcdc')+Array.from({length:10},(_,i)=>e(x+z*.77*Math.sin(i*.63),y+z*.77*Math.cos(i*.63),1.5,1.5,nu)).join('');
 const ring=(x,y,z)=>e(x,y,z,z,epi)+e(x,y,z*.54,z*.54,bg)+Array.from({length:7},(_,i)=>e(x+z*.76*Math.cos(i*.897),y+z*.76*Math.sin(i*.897),2,2.4,i%2?muc:nu)).join('');
 const crypt=(x,y,h,w=13)=>{let v=p(`M${x-w/2} ${y} v${h-9} q${w/2} 15 ${w} 0 v-${h-9}`,epi,8)+p(`M${x} ${y} v${h-3}`,bg,2.4);for(let j=0;j<Math.floor(h/12);j++)v+=e(x-w/2,y+6+j*12,2.7,4.2,muc)+e(x+w/2,y+7+j*12,2,3,nu);return v};
 const wall=(x,y,w,h)=>r(x,y,w,h,lp)+r(x,y+h,w,4,long)+r(x,y+h+4,w,13,sub)+r(x,y+h+17,w,9,mus)+r(x,y+h+26,w,7,long);
 const neut=(x,y)=>e(x,y,5.5,5.5,'#f3d6db')+e(x-2,y-1,1.7,2.1,nu)+e(x+1,y-2,1.7,2.1,nu)+e(x+1,y+2,1.7,2.1,nu);
 let s=r(0,0,320,162,bg,12),alt='';
 if(id==='colon'){
  s+=wall(10,38,300,87)+p('M10 38 H310',epi,8);for(let i=0;i<9;i++)s+=crypt(28+i*33,38,81);
  s+=t(12,15,'Flat surface: no villi')+p('M86 17 v17',ink)+t(188,16,'Straight crypts')+p('M224 20 v34',ink)+t(16,137,'Submucosa')+t(197,119,'Goblet cells (cream)');alt='Colonic flat epithelial surface and closely packed tubular crypts above the muscularis mucosae';
 }else if(id==='planes'){
  s+=r(12,26,139,121,lp)+r(169,26,139,121,lp)+p('M12 26 H151',epi,7);
  for(let i=0;i<4;i++)s+=crypt(30+i*32,27,110);for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=ring(192+i*45,48+j*40,16);
  s+=t(12,15,'Longitudinal')+t(168,15,'Transverse')+t(14,157,'Elongate lumen')+t(171,157,'Ring-like profiles');alt='Same type of straight tubular gland shown in longitudinal and transverse planes';
 }else if(id==='paneth'){
  s+=r(12,33,139,110,lp)+r(169,33,139,110,lp);for(let i=0;i<3;i++){let x=35+i*42; s+=crypt(x,36,98)+crypt(x+157,36,98);if(i===0||i===2){for(let j=0;j<3;j++)s+=e(x-4+j*4,126,2.6,3.1,red)}if(i===1){for(let j=0;j<3;j++)s+=e(x+153+j*4,126,2.6,3.1,red)}}
  s+=t(13,15,'Proximal: can be normal')+t(169,15,'Distal: consider injury')+t(12,155,'Red granules at crypt base')+t(184,155,'Context, not diagnosis');alt='Paneth-like red granules in basal compartments contrasted by proximal and distal colon site';
 }else if(id==='taenia'){
  const section=(x,y,bands)=>{let o=e(x,y,55,55,long)+e(x,y,50,50,mus)+e(x,y,39,39,sub)+e(x,y,32,32,epi)+e(x,y,23,23,bg);if(bands)for(let i=0;i<3;i++){let a=-Math.PI/2+i*2*Math.PI/3;o+=`<g transform="rotate(${a*180/Math.PI+90} ${x+52*Math.cos(a)} ${y+52*Math.sin(a)})">${e(x+52*Math.cos(a),y+52*Math.sin(a),21,8,long)}</g>`}else o+=p(`M${x} ${y-53} a53 53 0 1 1 -0.1 0Z`,long,6);return o;};
  s+=section(81,83,true)+section(240,83,false)+t(12,15,'Colon: 3 taeniae')+t(172,15,'Rectum: continuous outer')+t(14,154,'Inner circular layer')+t(179,154,'Outer longitudinal layer');alt='Cross sections contrasting three external longitudinal bands in colon versus continuous longitudinal muscle in rectum';
 }else if(id==='appendix'||id==='appendicitis'){
  const app=(cx,cy,sz,acute)=>{let o=e(cx,cy,sz,sz,long)+e(cx,cy,sz-6,sz-6,mus)+e(cx,cy,sz-16,sz-16,sub)+e(cx,cy,sz-25,sz-25,lp);for(let i=0;i<7;i++){let a=i*2*Math.PI/7;o+=follicle(cx+(sz-24)*Math.cos(a),cy+(sz-24)*Math.sin(a),Math.max(9,sz*.19))}o+=f(`M${cx-19} ${cy-8} Q${cx-23} ${cy-19} ${cx-4} ${cy-10} Q${cx+13} ${cy-22} ${cx+16} ${cy-3} Q${cx+24} ${cy+10} ${cx+4} ${cy+13} Q${cx-15} ${cy+19} ${cx-19} ${cy-8}Z`,epi)+e(cx,cy,13,10,bg);if(acute)for(let i=0;i<19;i++){let a=i*2.399,rad=sz-9-(i%3)*2;o+=neut(cx+rad*Math.cos(a),cy+rad*Math.sin(a));}return o;};
  if(id==='appendix'){s+=app(106,82,65,false)+t(174,35,'Lymphoid nodules')+p('M174 39 L145 49',ink)+t(178,76,'Small lumen')+p('M176 78 L122 82',ink)+t(174,117,'Muscular wall')+p('M171 120 L150 124',ink)+t(14,155,'Vermiform appendix · transverse');alt='Appendix transverse section with folded narrow lumen, numerous follicles, circular and continuous longitudinal muscle';}
  else{s+=app(80,82,55,false)+app(239,82,55,true)+t(11,14,'Normal lymphoid tissue')+t(169,14,'Suppurative mural injury')+t(14,154,'Organized follicles')+t(174,154,'Neutrophils in muscle');alt='Normal lymphoid-rich appendix compared with an illustrative inflamed muscular wall';}
 }else if(id==='rectum'){
  s+=wall(23,33,274,80)+p('M23 33 Q68 20 105 33 Q144 44 185 33 Q240 17 297 33',epi,7);
  for(let i=0;i<7;i++)s+=crypt(45+i*38,34+(i%3)*2,73);
  s+=t(24,14,'Colonic-type mucosa')+t(29,130,'Submucosa')+t(161,140,'Inner circular muscle')+t(146,157,'Outer longitudinal layer');alt='Rectal wall with flat colorectal-type crypt mucosa and two smooth muscle layers';
 }else if(id==='anal'){
  s+=r(12,55,297,71,lp)+r(12,126,297,8,sub);
  s+=p('M12 55 H91',epi,7);for(let i=0;i<3;i++)s+=crypt(27+i*28,55,56,10);
  s+=f('M91 56 Q123 43 152 53 Q167 58 178 52 L178 78 Q131 68 91 76Z',epi);for(let i=0;i<7;i++)s+=e(96+i*12,62,3,4,nu);
  s+=f('M178 52 Q225 43 258 49 L309 45 V83 Q280 72 258 83 Q229 79 178 76Z',epi);
  for(let i=0;i<10;i++)for(let j=0;j<3;j++)s+=e(184+i*12,57+j*8,3.8,1.8,nu);
  s+=p('M258 48 Q280 46 309 45',muc,6)+p('M278 81 l12 29',nu,3)+e(290,112,8,8,mus);
  s+=r(14,134,184,12,mus,3)+r(183,124,120,19,long,6)+r(198,146,107,11,ske,4);
  s+=t(12,14,'Colorectal')+t(97,14,'Variable transition')+t(203,14,'Squamous')+t(270,27,'Skin')+t(12,153,'Internal smooth')+t(207,158,'External skeletal');alt='Anorectal epithelial progression with variable transition and separate internal smooth and external skeletal sphincter';
 }else if(id==='colitis'){
  s+=r(12,32,139,113,lp)+r(169,32,139,113,lp)+p('M12 32 H151 M169 32 H308',epi,7);
  for(let i=0;i<4;i++)s+=crypt(29+i*32,32,101);
  s+=p('M189 32 Q178 71 193 92 L183 116 Q183 128 195 125 L211 92 M193 92 Q212 104 213 125 Q227 132 229 115 L229 32',epi,10)+p('M250 32 Q264 69 252 85 Q246 94 257 96 Q269 92 266 80 L268 32',epi,10)+crypt(290,32,79);
  for(let i=0;i<12;i++)s+=e(180+i*10,130+(i%2)*6,3,3.7,nu);
  s+=neut(191,69)+neut(193,87)+neut(224,51)+neut(257,73)+neut(257,84);
  s+=t(12,15,'Normal aligned crypts')+t(169,15,'Chronic + active injury')+t(12,156,'Parallel to one another')+t(177,156,'Basal plasma cells');alt='Normal straight crypt arrangement compared with distorted crypts, basal inflammatory cells and representative neutrophils';
 }
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt}">${s}</svg>`;
}
