// Original simplified diagrams. Polarity and connections are the focus, not scale or protein counts.
export function junctionGraphic(id){
 let s='',cell='#bfe3e6',mem='#367d8b',act='#dc9a38',ker='#8b65ad',channel='#6c9bd3',ecm='#e5b58d';
 const L=(x1,y1,x2,y2,c,w=3)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const R=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+mem+'" stroke-width="1.4"/>';
 const E=(x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
 const P=(d,c,w=3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const T=(x,y,body)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="10" fill="#173b4a">'+body+'</text>';
 if(['junctional','desmosome','gap'].includes(id)){
  s+=R(23,23,128,117,cell)+R(169,23,128,117,cell);
  s+=T(85,16,'Cell A')+T(235,16,'Cell B');
  if(id==='junctional'){
   s+=R(146,29,28,9,'#e3ae55',2)+T(160,21,'Apical');
   s+=L(62,58,148,58,act,5)+L(172,58,258,58,act,5)+R(145,53,30,10,'#e3ae55',2);
   for(let j=0;j<3;j++){let y=88+j*21;s+=R(141,y-4,9,8,ker,2)+R(170,y-4,9,8,ker,2)+L(151,y,169,y,'#d49848',3)+L(110,y-9,142,y,ker)+L(178,y,210,y-9,ker)}
   s+=T(72,44,'Tight junction')+T(81,74,'Adherens belt')+T(84,132,'Desmosomes');
  }else if(id==='desmosome'){
   s+=R(137,62,12,38,ker,3)+R(171,62,12,38,ker,3);
   for(let j=0;j<5;j++){let y=68+j*6;s+=L(149,y,171,y,'#d49848',4);s+=P('M 137 '+y+' Q 105 '+(y-13)+' 65 '+(y+7),ker,2)+P('M 183 '+y+' Q 216 '+(y-13)+' 255 '+(y+7),ker,2)}
   s+=T(160,52,'Cadherins')+T(82,123,'Keratin IFs')+T(238,123,'Keratin IFs')
  }else{
   for(let j=0;j<5;j++){let y=48+j*16;s+=R(136,y,13,12,channel,3)+R(171,y,13,12,channel,3)+L(148,y+6,172,y+6,channel,6)+L(141,y+6,179,y+6,'#f8fafb',2)}
   s+=E(109,70,4,4,act)+E(210,103,4,4,act)+T(160,131,'Paired intercellular channels')
  }
 }else if(id==='hemidesmosome'){
  s+=R(25,22,270,92,cell)+R(25,128,270,13,ecm,2)+T(160,151,'Basal lamina / matrix');
  for(let j=0;j<3;j++){let x=70+j*90;s+=R(x-10,101,20,10,ker,2)+L(x,112,x,129,channel,4)+P('M '+x+' 100 Q '+(x-25)+' 64 '+(x-40)+' 48',ker)+P('M '+x+' 100 Q '+(x+25)+' 65 '+(x+40)+' 48',ker)}
  s+=T(160,18,'Basal epithelial cell')+T(160,89,'Keratin → plaque → integrin')
 }else if(id==='microvilli'||id==='stereocilia'){
  s+=R(30,93,260,51,cell)+E(160,126,14,9,ker);
  const n=id==='microvilli'?17:12;
  for(let i=0;i<n;i++){let x=44+i*(232/(n-1)),y=id==='microvilli'?54:23+(i%3)*13;
   s+=P('M '+x+' 94 Q '+(x-1)+' '+(y+20)+' '+(x+(id==='stereocilia'?(i%3-1)*7:0))+' '+y,mem,9)+P('M '+x+' 94 Q '+(x-1)+' '+(y+20)+' '+(x+(id==='stereocilia'?(i%3-1)*7:0))+' '+y,act,2)
  }
  if(id==='microvilli')s+=L(40,101,280,101,act,3)+T(160,42,'Short actin-supported projections');else s+=T(160,14,'Long actin-supported projections');
 }else if(id==='cilia'){
  s+=R(20,98,128,45,cell);
  for(let i=0;i<5;i++){let x=35+i*24;s+=P('M '+x+' 98 C '+(x+23)+' 78 '+(x-5)+' 48 '+(x+8)+' 27',channel,7)+R(x-5,94,10,12,ker,2)}
  s+=T(87,17,'Motile cilia')+T(83,154,'Basal bodies');
  s+='<circle cx="235" cy="79" r="53" fill="#fbfaf4" stroke="'+mem+'" stroke-width="2"/>';
  for(let i=0;i<9;i++){let theta=2*Math.PI*i/9;let x=235+38*Math.cos(theta),y=79+38*Math.sin(theta);s+=E(x-3,y,4.2,4.2,channel)+E(x+3.5,y,4.2,4.2,channel)}
  s+=E(231,79,4,4,channel)+E(239,79,4,4,channel)+T(235,18,'9 + 2 cross-section')+T(235,145,'Typical motile axoneme');
 }
 return '<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original epithelial ultrastructure schematic for '+id+'"><rect width="320" height="162" rx="12" fill="#f2f7f8"/>'+s+'</svg>';
}
