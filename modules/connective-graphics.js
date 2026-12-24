// Original explanatory SVGs: geometry/organization, not simulated micrographs or scale estimates.
export function connectiveGraphic(id){
 const col='#cb929d',elas='#405d78',nuc='#73568e',lipid='#f5dcb1',ground='#e6f1ef';
 const path=(d,c,w=4)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const ell=(x,y,rx,ry,c,angle=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" transform="rotate('+angle+' '+x+' '+y+')"/>';
 const fibro=(x,y,a=0)=>ell(x,y,17,4,'#afc7c6',a)+ell(x,y,8,2.8,nuc,a);
 let s='';
 if(id==='loose'){
  for(let i=0;i<5;i++){let y=26+i*27;s+=path('M8 '+y+' Q95 '+(y-28)+' 170 '+(y+16)+' T312 '+(y-8),col,7);}
  for(let i=0;i<4;i++)s+=path('M'+(20+i*86)+' 6 Q'+(65+i*66)+' 70 '+(30+i*84)+' 157',elas,2.1);
  for(const [x,y,a] of [[35,49,20],[95,111,-28],[156,69,12],[205,132,38],[266,39,-26],[288,104,10]])s+=fibro(x,y,a);
 }
 if(id==='regular'){
  for(let i=0;i<13;i++){let y=11+i*12;s+=path('M-5 '+y+' Q48 '+(y-8)+' 97 '+y+' T200 '+y+' T325 '+y,col,8);}
  for(let i=0;i<10;i++)s+=fibro(25+(i%4)*78,24+Math.floor(i/4)*54+(i%2)*8,0);
 }
 if(id==='irregular'){
  for(let i=0;i<8;i++){let y=12+i*22;s+=path('M-12 '+y+' C75 '+(y+52)+' 154 '+(y-49)+' 330 '+(y-20),col,12);}
  for(let i=0;i<6;i++){let x=22+i*53;s+=path('M'+x+' -5 Q'+(x+50)+' 80 '+(x-17)+' 170','#d8aeb4',11);}
  for(const [x,y,a] of [[44,68,45],[100,121,-22],[165,65,-45],[245,106,20],[283,40,48]])s+=fibro(x,y,a);
 }
 if(id==='elastic'){
  for(let i=0;i<6;i++){let y=16+i*25;s+=path('M6 '+y+' Q42 '+(y-16)+' 75 '+y+' T144 '+y+' T215 '+y+' T314 '+y,elas,4);s+=path('M75 '+y+' Q105 '+(y+8)+' 144 '+(y+25),elas,2.2);}
  for(let i=0;i<5;i++)s+=path('M5 '+(22+i*29)+' Q140 '+(38+i*29)+' 315 '+(25+i*29),col,4);
 }
 if(id==='reticular'){
  for(let i=0;i<5;i++){let y=19+i*31;s+=path('M6 '+y+' L62 '+(y+14)+' L122 '+(y-10)+' L183 '+(y+12)+' L245 '+(y-10)+' L315 '+y,elas,2.8);}
  for(let i=0;i<5;i++)s+=path('M'+(26+i*67)+' 0 L'+(64+i*62)+' 48 L'+(36+i*63)+' 95 L'+(60+i*65)+' 162',elas,2.5);
  for(let i=0;i<17;i++)s+=ell(23+(i%6)*52,27+Math.floor(i/6)*53+(i%2)*10,8,8,nuc);
 }
 if(id==='white'||id==='brown'){
  const white=id==='white',r=white?36:23,space=white?72:46;
  for(let row=0;row<(white?3:4);row++)for(let j=0;j<(white?5:8);j++){
   const x=10+j*space+(row%2)*space/2,y=12+row*space*.85;
   s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(white?'#fdf7e7':'#d8aa80')+'" stroke="#ad8c72" stroke-width="1.6"/>';
   if(white){s+=ell(x,y,r-5,r-5,lipid)+ell(x+r-7,y-9,3.8,9,nuc,18)}
   else{for(let k=0;k<6;k++){let a=k*Math.PI/3;s+=ell(x+Math.cos(a)*12,y+Math.sin(a)*12,6,6,lipid)}s+=ell(x,y,6,6,nuc);}
  }
 }
 return '<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original connective tissue architecture schematic; pink collagen, blue elastic or reticular network, violet nuclei, pale lipid"><rect width="320" height="162" rx="12" fill="'+ground+'"/><svg x="4" y="4" width="312" height="154" viewBox="0 0 320 162" overflow="hidden">'+s+'</svg></svg>';
}
