// Diagrammatic duct topology, original and deliberately not drawn to scale.
export function glandGraphic(id){
 const duct='#567baa',secret='#68bcb4',mucus='#e5c88b',border='#27666b',lumen='#f8f5e9',nucleus='#8063a2';
 let s='';
 const path=(d,color,w=16)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const tube=(d,c,w=20)=>path(d,c,w)+path(d,lumen,Math.max(4,w*.27));
 const acinus=(x,y,r,c=secret)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+border+'" stroke-width="1.8"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.27+'" fill="'+lumen+'"/>'+Array.from({length:6},(_,i)=>'<ellipse cx="'+(x+Math.cos(i*Math.PI/3)*r*.65)+'" cy="'+(y+Math.sin(i*Math.PI/3)*r*.65)+'" rx="3" ry="4" fill="'+nucleus+'"/>').join('');
 const top='<path d="M 18 31 H302" stroke="#b8cfd5" stroke-width="2" stroke-dasharray="5 5"/>';
 if(id==='goblet'){
  for(let i=0;i<7;i++){const x=28+i*38;s+='<rect x="'+x+'" y="55" width="37" height="78" rx="6" fill="#b9e2e6" stroke="'+border+'" stroke-width="1.6"/><ellipse cx="'+(x+18)+'" cy="118" rx="6" ry="9" fill="'+nucleus+'"/>'}
  s+='<path d="M 145 132 L145 92 Q129 79 131 62 Q132 48 158 48 Q184 48 185 62 Q186 78 171 92 L171 132 Z" fill="'+mucus+'" stroke="'+border+'" stroke-width="2"/><ellipse cx="158" cy="120" rx="7" ry="9" fill="'+nucleus+'"/><path d="M159 48 V30" stroke="#d89945" stroke-width="2.5" stroke-dasharray="3 3"/><circle cx="159" cy="22" r="7" fill="'+mucus+'"/>';
 }
 if(id==='straight'){
  // Simple straight intestinal crypt: one blind epithelial tube opens directly to surface.
  s+=tube('M160 28 V120',secret,36);s+='<path d="M142 119 Q160 149 178 119" fill="'+secret+'" stroke="'+border+'" stroke-width="1.5"/><path d="M154 118 Q160 130 166 118" fill="'+lumen+'"/>';
  for(let y=47;y<=113;y+=14)s+='<circle cx="148" cy="'+y+'" r="3.7" fill="'+nucleus+'"/><circle cx="172" cy="'+y+'" r="3.7" fill="'+nucleus+'"/>';
 }
 if(id==='coiled'){
  s+=tube('M160 18 V47 Q160 58 145 62',duct,20);
  s+=tube('M145 62 C95 65 84 117 130 130 C187 148 222 114 179 101 C144 89 106 109 125 119 C144 135 192 132 205 86 C215 58 174 63 160 74',secret,19);
 }
 if(id==='branched'){
  s+=tube('M160 20 V68',duct,21);
  s+=tube('M160 68 L121 92 M160 68 L199 92 M160 68 V109',secret,15);
  s+=acinus(108,109,23,mucus)+acinus(160,126,23,mucus)+acinus(212,109,23,mucus);
 }
 if(id==='pancreas'||id==='mixed'){
  // A branched duct tree reaches multiple secretory end pieces.
  s+=tube('M160 18 V55 M160 55 L99 78 M160 55 L221 78 M99 78 L66 106 M99 78 L130 106 M221 78 L190 106 M221 78 L254 106',duct,16);
  for(let [x,y] of [[60,126],[130,126],[190,126],[260,126]]){
   if(id==='mixed'&&(x===130||x===260)){s+=tube('M'+x+' 107 Q'+(x+11)+' 121 '+x+' 143',mucus,27)}
   else{s+=acinus(x,y,21,secret)}
  }
 }
 return '<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original secretory architecture schematic: blue ducts, teal secretory units, gold mucous or lipid-rich units, light lumen"><rect width="320" height="162" rx="12" fill="#f2f7f8"/>'+top+s+'</svg>';
}
