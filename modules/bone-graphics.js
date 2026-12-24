// Original anatomical diagrams, not micrograph simulations or measured reconstructions.
export function boneGraphic(id){
 const ivory='#e5c7a5',old='#bb9e80',deep='#9d7e6c',marrow='#f1e1db',nucleus='#6d528c',vessel='#b85d6d',osteoid='#f5dac9',blue='#a6c9d3';
 const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const oval=(x,y,rx,ry,c,angle=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" transform="rotate('+angle+' '+x+' '+y+')"/>';
 const path=(d,c,w=2)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="9" font-family="system-ui,sans-serif" font-weight="600" fill="#244451">'+t+'</text>';
 const lac=(x,y,a=0)=>oval(x,y,4.6,2.3,nucleus,a);
 const osteon=(x,y,r)=>{let out='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+ivory+'" stroke="'+deep+'" stroke-width="2.3"/>';for(let k=1;k<=4;k++){const rr=r*(.23+.15*k);out+='<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="none" stroke="'+old+'" stroke-width="1.3"/>';for(let i=0;i<7;i++){const a=i*Math.PI*2/7+k*.36;out+=lac(x+rr*Math.cos(a),y+rr*Math.sin(a),a*180/Math.PI+90);}}return out+oval(x,y,r*.20,r*.20,'#f0eee8')+oval(x,y,r*.08,r*.10,vessel)};
 let s=box(0,0,320,162,'#f2f7f8',12)+box(8,8,304,146,ivory,10);
 if(id==='osteon'){
  for(const [x,y,r] of [[68,78,60],[191,49,42],[244,116,36]])s+=osteon(x,y,r);
  s+=path('M145 15 Q117 75 159 147 M165 15 Q132 83 181 147',old,3)+path('M13 146 H301',deep,2)+text(126,151,'Interstitial lamellae');
 }
 if(id==='longitudinal'){
  s+=box(8,12,304,138,ivory,8);
  for(const y of [38,114]){for(let i=-2;i<=2;i++)s+=path('M12 '+(y+i*9)+' H308',old,1.5);s+=path('M12 '+y+' H308',marrow,13)+path('M12 '+y+' H308',vessel,3);for(let i=0;i<9;i++){s+=lac(25+i*33,y-17)+lac(32+i*33,y+17);}}
  s+=path('M161 38 V114',marrow,15)+path('M161 38 V114',vessel,3)+text(15,22,'Central canals')+text(170,83,'Perforating canal');
 }
 if(id==='osteocyte'){
  s+=box(8,10,304,142,ivory,8);
  const pts=[[58,47],[161,52],[261,44],[107,113],[215,114]];
  for(const [i,j] of [[0,1],[1,2],[0,3],[1,3],[1,4],[2,4],[3,4]]){const a=pts[i],b=pts[j];s+=path('M'+a[0]+' '+a[1]+' Q'+((a[0]+b[0])/2)+' '+((a[1]+b[1])/2+11)+' '+b[0]+' '+b[1],deep,3)+path('M'+a[0]+' '+a[1]+' L'+b[0]+' '+b[1],nucleus,1.4);}
  for(const [x,y] of pts){s+=oval(x,y,18,12,'#faf2e7')+oval(x,y,13,8,blue)+oval(x,y,7,5,nucleus);}
  s+=text(10,21,'Lacunae with osteocytes')+text(185,151,'Canalicular network');
 }
 if(id==='trabecular'){
  s+=box(8,8,304,146,marrow,8)+box(8,8,38,146,ivory,5);
  for(let i=0;i<3;i++)s+=path('M'+(17+i*10)+' 14 V147',old,1.5);
  const branches=['M47 27 Q98 17 129 70 T224 92 T312 34','M45 133 Q80 86 126 70 Q166 58 181 16','M132 72 Q153 116 203 143','M224 92 Q252 130 305 140'];
  for(const d of branches)s+=path(d,deep,20)+path(d,ivory,16)+path(d,old,1.5);
  for(const [x,y] of [[92,41],[118,77],[159,101],[206,86],[255,65],[267,113],[82,105],[177,31]])s+=lac(x,y,25);
  for(let i=0;i<24;i++)s+=oval(58+(i%8)*33,23+Math.floor(i/8)*45+(i%3)*8,3,3,'#bd8398');
  s+=text(14,148,'Cortex')+text(223,21,'Marrow spaces');
 }
 if(id==='surface'){
  s+=box(8,8,304,146,marrow,8);
  s+='<path d="M8 85 H102 Q120 123 149 85 H312 V154 H8Z" fill="'+ivory+'"/>';
  s+=path('M8 85 H102 Q120 123 149 85 H312',deep,2.5);
  for(let i=0;i<9;i++){const x=163+i*15;s+=box(x,64,12,20,blue,4)+oval(x+6,72,3.4,4,nucleus);}
  s+=box(160,84,140,9,osteoid,2);
  s+='<path d="M101 85 Q96 58 108 51 Q117 37 135 44 Q153 42 158 59 Q165 73 148 88 Q125 109 101 85Z" fill="#c890ad" stroke="#8b6283" stroke-width="1.5"/>';
  for(const [x,y] of [[111,65],[123,57],[136,62],[147,71]])s+=oval(x,y,4,5,nucleus);
  for(let i=0;i<6;i++)s+=lac(32+i*43,122,i*27);
  s+=text(58,27,'Osteoclast')+text(164,55,'Osteoblasts')+text(160,107,'Osteoid seam');
 }
 if(id==='woven'){
  s+=box(8,8,304,146,marrow,8);
  s+='<path d="M10 110 Q56 88 83 104 L126 65 L162 77 L193 37 L219 57 L260 35 L306 55 L305 75 L259 68 L218 94 L196 65 L172 114 L126 103 L91 139 L49 125 L9 147Z" fill="'+ivory+'" stroke="'+deep+'" stroke-width="2"/>';
  for(const [x,y,a] of [[32,125,20],[75,117,-40],[133,87,60],[163,93,-25],[198,56,40],[261,53,70],[285,58,-20]])s+=lac(x,y,a);
  for(const [x,y] of [[30,99],[52,92],[75,94],[93,90],[111,76],[139,59],[159,68],[178,54],[196,29],[218,48],[240,37],[261,27],[285,42]])s+=oval(x,y,6,8,blue)+oval(x,y,3,3,nucleus);
  s+=text(12,24,'Mesenchymal field')+text(172,140,'Immature bone spicule');
 }
 if(id==='remodel'){
  s+=box(8,8,304,146,ivory,8);
  s+='<path d="M8 63 H72 Q120 60 170 42 Q225 21 275 40 Q310 66 307 81 Q310 111 275 124 Q225 141 170 121 Q120 103 72 100 H8Z" fill="'+marrow+'" stroke="'+deep+'" stroke-width="2"/>';
  // advancing resorption chamber on the right; narrowing, concentric wall deposition behind.
  for(let k=0;k<3;k++){s+=path('M8 '+(56+k*7)+' Q106 '+(58+k*7)+' 173 '+(43+k*8),old,2);s+=path('M8 '+(107-k*7)+' Q106 '+(104-k*7)+' 173 '+(119-k*8),old,2);}
  for(const [x,y] of [[180,44],[199,39],[218,35],[180,119],[199,124],[218,128]])s+=oval(x,y,5,7,blue)+oval(x,y,2.5,3,nucleus);
  for(const [x,y] of [[278,50],[301,76],[279,111]]){s+=oval(x,y,15,8,'#c890ad',25)+oval(x-5,y,3,3,nucleus)+oval(x+3,y-1,3,3,nucleus)+oval(x+7,y+2,3,3,nucleus);}
  s+=path('M8 81 H265',vessel,4)+path('M245 14 H294','#517581',2)+path('M285 9 L294 14 L285 19','#517581',2)+text(10,20,'Closing / formation')+text(233,31,'Cutting front')+text(12,151,'Longitudinal cortical remodeling unit');
 }
 const alt={osteon:'Transverse osteons with concentric lamellae, central canals and irregular interstitial lamellae',longitudinal:'Longitudinal central canals and a transverse perforating canal',osteocyte:'Embedded osteocytes in lacunae with network of communicating processes in canaliculi',trabecular:'Compact cortical shell and trabecular bone network separated by marrow spaces',surface:'Multinucleated osteoclast in resorption bay, row of cuboidal osteoblasts and osteoid seam, osteocytes embedded in bone',woven:'Irregular woven bone spicule and osteoblasts in mesenchymal field',remodel:'Cortical remodeling unit with resorptive osteoclast front and narrowing osteoblast-lined formation region behind'};
 return '<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: '+alt[id]+'">'+s+'</svg>';
}
