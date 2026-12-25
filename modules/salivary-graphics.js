// Original explanatory drawings, not histologic specimens.
export function salivaryGraphic(id){
 const ser='#a99ac7',dark='#76658c',muc='#f2dfb5',duct='#d58eab',ct='#eed5c4',myo='#5eac9a',nu='#534263',bg='#f7f5f4',ink='#344551',blood='#bd6876';
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const e=(x,y,rx,ry,c,a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const t=(x,y,a)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="${ink}">${a}</text>`;
 const tube=(d,w=11)=>p(d,dark,w)+p(d,duct,w-2)+p(d,bg,Math.max(2,w*.38));
 const acinus=(x,y,z,type='ser')=>{const c=type==='muc'?muc:ser;let out=e(x,y,z,z,c)+e(x,y,z*.19,z*.19,bg);for(let i=0;i<7;i++){let a=i*2*Math.PI/7;out+=p(`M${x+z*.22*Math.cos(a)} ${y+z*.22*Math.sin(a)} L${x+z*Math.cos(a)} ${y+z*Math.sin(a)}`,bg,0.9)+e(x+z*.73*Math.cos(a+.2),y+z*.73*Math.sin(a+.2),z*.13,type==='muc'?z*.07:z*.14,nu,a*180/Math.PI+90);if(type==='ser')out+=e(x+z*.36*Math.cos(a+.2),y+z*.36*Math.sin(a+.2),z*.09,z*.09,dark)}return out};
 const endpiece=(x,y,w,h,c=muc)=>{let out=e(x,y,w,h,c)+e(x,y,w*.32,h*.16,bg);for(let i=0;i<8;i++){let a=i*.785;out+=e(x+w*.77*Math.cos(a),y+h*.77*Math.sin(a),w*.15,h*.1,nu,a*180/Math.PI+90)}return out};
 let s=r(0,0,320,162,bg,12),alt='';
 if(['parotid','submandibular','sublingual'].includes(id)){
  s+=r(11,22,299,122,ct,7)+p('M154 24 Q165 70 150 143',bg,13)+tube('M154 142 Q154 100 158 81 L102 75 Q75 70 67 51',id==='sublingual'?8:12)+tube('M158 81 Q216 77 258 69',id==='sublingual'?8:15);
  const pts=[[36,45],[64,40],[101,44],[128,45],[35,87],[62,106],[99,111],[129,121],[185,45],[218,44],[258,39],[281,82],[201,105],[247,113],[283,123]];
  for(let i=0;i<pts.length;i++){const [x,y]=pts[i];if(id==='parotid'&&(i===5||i===11)){s+=e(x,y,17,16,bg)+e(x+11,y,2,3,nu);continue;} const isMuc=id==='sublingual'?i%5!==2:id==='submandibular'&&i%4===1;s+=isMuc?endpiece(x,y,17,13):acinus(x,y,13+i%2);}
  s+=t(12,14,id==='parotid'?'Serous-predominant':id==='submandibular'?'Serous > mucous':'Mucous > serous')+t(174,14,'Interlobular septum')+p('M207 17 L161 33',ink)+t(15,155,'Secretory endpieces')+t(175,155,id==='parotid'?'Fat and ducts':id==='submandibular'?'Mixed acini and ducts':'Pale endpieces, small ducts');
  alt=id==='parotid'?'Serous acinar lobules with ducts, septum and adipocytes':id==='submandibular'?'Mixed lobules predominantly serous with pale mucous endpieces and prominent ducts':'Predominantly pale mucous endpieces with scattered dark serous profiles and smaller ducts';
 }else if(id==='ducts'){
  s+=r(11,26,208,114,ct,8)+r(220,26,89,114,'#ddd7d0',8);
  s+=tube('M56 79 H104',9)+tube('M104 79 H218',17)+tube('M218 79 H296',21)+acinus(41,79,23);
  for(let i=0;i<9;i++)s+=p(`M${113+i*9} 71 v-5 M${113+i*9} 87 v5`,dark,1.5);
  for(let i=0;i<5;i++)s+=e(245+i*10,65,2,3,nu)+e(245+i*10,92,2,3,nu);
  s+=t(11,13,'Secretory unit')+t(11,123,'Acinus')+t(67,57,'Intercalated')+t(129,111,'Striated')+t(231,55,'Excretory')+t(227,125,'Septum')+t(18,151,'Intralobular')+t(226,151,'Interlobular');alt='Continuous endpiece to narrow intercalated, striated, and larger septal excretory duct';
 }else if(id==='transport'){
  s+=r(18,25,284,39,'#e0edf0',7)+r(18,65,284,77,ct);
  for(let i=0;i<5;i++){let x=29+i*52;s+=r(x,65,49,73,duct,4)+e(x+25,90,7,9,nu);for(let j=0;j<5;j++)s+=p(`M${x+6+j*9} 138 v-28`,dark,1.8)+e(x+9+j*9,119,2.5,10,muc);}
  s+=t(24,14,'Duct lumen: primary → modified saliva')+p('M85 49 v22 m-5 -7 l5 7 5 -7',ink,2)+t(26,42,'Na⁺ / Cl⁻')+p('M225 75 V49 m-5 7 l5 -7 5 7',ink,2)+t(237,47,'K⁺ / HCO₃⁻')+t(20,154,'Basal folds + mitochondria')+t(204,154,'Limited water flux');alt='Striated duct epithelial cells with basal folds mitochondria and net electrolyte modification arrows';
 }else if(id==='myo'){
  s+=e(100,80,58,58,ct)+acinus(100,80,46)+p('M100 26 Q147 48 151 80 Q145 119 100 132 Q57 117 49 80 Q55 41 100 26Z',dark,2);
  for(let i=0;i<5;i++){let a=i*1.257, x=100+44*Math.cos(a),y=80+44*Math.sin(a);s+=e(x,y,14,3.3,myo,a*180/Math.PI+90)+e(x,y,5,2,nu,a*180/Math.PI+90);}
  s+=tube('M160 80 H297',22)+e(215,65,19,3,myo)+e(269,95,18,3,myo);
  s+=t(11,14,'Acinar basal investment')+t(176,14,'Intercalated duct')+t(15,151,'Outside: basal lamina')+t(180,119,'Contractile processes')+p('M223 115 L215 65',ink);alt='Myoepithelial processes wrapped around basal acinar surface and aligned along an intercalated duct, within basal lamina';
 }else if(id==='demilune'){
  s+=t(11,14,'Conventional section')+t(172,14,'Rapid-frozen rat model');
  s+=endpiece(80,81,48,43)+f('M36 69 Q34 29 80 27 Q119 28 125 60 Q101 40 78 40 Q51 43 36 69Z',ser);
  for(let i=0;i<5;i++)s+=e(49+i*15,40+(i-2)**2*2,3,5,nu);
  s+=e(240,81,47,43,muc)+e(240,81,12,8,bg);
  for(let i=0;i<4;i++){let a=i*Math.PI/2+.4;s+=f(`M${240+13*Math.cos(a-.35)} ${81+9*Math.sin(a-.35)} L${240+46*Math.cos(a-.35)} ${81+42*Math.sin(a-.35)} Q${240+49*Math.cos(a)} ${81+45*Math.sin(a)} ${240+46*Math.cos(a+.35)} ${81+42*Math.sin(a+.35)} L${240+13*Math.cos(a+.35)} ${81+9*Math.sin(a+.35)}Z`,ser)+e(240+32*Math.cos(a),81+31*Math.sin(a),3,4,nu)}
  s+=t(12,146,'Peripheral crescent')+t(172,146,'Serous cells reach lumen')+t(11,159,'Preparation-dependent')+t(171,159,'Not universal human mapping');alt='Conventional serous crescent contrasted with lumen-accessible serous cells in rapidly frozen rat sublingual model';
 }else if(id==='obstruction'){
  s+=r(11,22,298,124,ct,8)+tube('M22 82 H298',28);
  s+=e(202,82,13,10,'#aa8d57')+p('M194 82 q5 -9 12 2',muc,2);
  for(let i=0;i<4;i++){s+=acinus(37+i*36,42,13)+acinus(38+i*36,122,13);}
  for(let i=0;i<3;i++){let x=226+i*33;s+=acinus(x,42,8)+acinus(x,122,7)+p(`M${x-12} 23 q10 13 3 27 M${x-12} 110 q15 12 5 24`,dark,1.6);}
  s+=t(12,14,'Preserved lobule')+t(197,14,'Atrophy / fibrosis')+t(155,61,'Calculus')+p('M181 64 L195 75',ink)+t(15,157,'Illustrative obstructed duct');alt='Representative calculus in duct with preserved endpieces at left and smaller acini and expanded fibrous tissue at right';
 }else if(id==='sjogren'){
  s+=r(12,24,296,119,ct,7);
  for(const [x,y] of [[34,45],[70,43],[111,43],[153,47],[194,39],[271,40],[36,122],[82,124],[126,119],[168,120],[234,122],[279,119]])s+=endpiece(x,y,16,13,muc);
  s+=tube('M19 82 H300',13);
  s+=e(209,82,32,29,'#cfbfde');
  for(let i=0;i<66;i++){let a=i*2.399,rr=26*Math.sqrt(i/66);s+=e(209+rr*Math.cos(a),82+rr*Math.sin(a),2.4,2.5,nu);}
  s+=t(12,14,'Preserved labial endpieces')+t(197,14,'Illustrative focus')+p('M235 17 L218 53',ink)+t(12,155,'Duct-associated cluster · uncalibrated');alt='Dense representative lymphocytic focus adjacent to preserved mucous glandular endpieces; not a quantitative biopsy';
 }
 return `<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: ${alt}">${s}</svg>`;
}
