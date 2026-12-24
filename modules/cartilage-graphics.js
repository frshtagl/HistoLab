// Stylized cartilage geometry. Different layers and cells represent biological organization, not a scale reconstruction.
export function cartilageGraphic(id){
 const matrix='#a7c9d3',territory='#7d9cb7',lac='#e4eef3',cell='#96afa9',nuc='#6c528e',fib='#c68b98',elast='#475a79',bone='#ddbd99';
 const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const oval=(x,y,rx,ry,c,rot=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" transform="rotate('+rot+' '+x+' '+y+')"/>';
 const line=(d,c,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>';
 const ch=(x,y,rx=10,ry=11,rot=0,ring=true)=>(ring?oval(x,y,rx+5,ry+5,territory,rot):'')+oval(x,y,rx+2,ry+2,lac,rot)+oval(x,y,rx-1,ry-1,cell,rot)+oval(x,y,Math.max(2,rx*.35),Math.max(2,ry*.37),nuc,rot);
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="9" fill="#244451" font-family="system-ui,sans-serif" font-weight="600">'+t+'</text>';
 let s=box(0,0,320,162,'#f2f7f8',12);
 if(id==='hyaline'||id==='elastic'){
   s+=box(8,8,304,147,matrix,10)+box(8,8,304,19,'#d7b4b7',6)+box(8,27,304,12,'#93b8b9');
   for(let i=0;i<9;i++)s+=oval(24+i*32,18,10,2.6,nuc);
   if(id==='elastic'){
    for(let i=0;i<9;i++){let y=42+i*13;s+=line('M10 '+y+' C67 '+(y-20)+' 109 '+(y+24)+' 157 '+y+' S244 '+(y-18)+' 309 '+y,elast,2.6)}
    for(let i=0;i<6;i++)s+=line('M'+(26+i*51)+' 37 Q'+(64+i*42)+' 85 '+(20+i*52)+' 154',elast,2.4);
   }
   for(const [x,y,rx,ry] of [[33,58,8,6],[67,88,11,10],[89,98,10,9],[121,55,8,6],[170,83,12,11],[220,52,8,6],[235,118,11,11],[258,104,11,11],[296,66,8,7],[38,135,11,10],[134,126,11,10]])s+=ch(x,y,rx,ry);
   s+=txt(13,36,'chondrogenic layer');
 }
 if(id==='fibro'){
   s+=box(8,8,304,147,'#e5c0c7',10);
   for(let i=0;i<10;i++)s+=line('M9 '+(15+i*14)+' Q100 '+(4+i*14)+' 180 '+(20+i*14)+' T312 '+(15+i*14),fib,9);
   for(let row=0;row<3;row++){const y=39+row*45;s+=box(30,y-14,259,28,matrix,12);for(let i=0;i<5;i++)s+=ch(47+i*54,y,8,8);}
   for(const [x,y] of [[54,16],[132,61],[214,107],[280,150]])s+=oval(x,y,11,2.6,nuc);
 }
 if(id==='chondrogenesis'){
   s+=box(9,19,89,132,'#e7ded9',7)+box(115,19,89,132,'#b9d6d9',7)+box(221,19,90,132,matrix,7);
   for(let i=0;i<18;i++)s+=oval(31+(i%4)*13,45+Math.floor(i/4)*21,8,5,nuc,30);
   for(let i=0;i<12;i++)s+=ch(128+(i%3)*27,39+Math.floor(i/3)*30,7,6,0,false);
   s+=box(221,19,90,14,'#d7b4b7',5);for(let i=0;i<3;i++)s+=oval(235+i*28,27,9,2.5,nuc);
   for(const [x,y] of [[238,51],[274,61],[295,87],[240,112],[265,130]])s+=ch(x,y,8,8);
   s+=line('M99 80 H114 M205 80 H220','#517581',3)+txt(11,14,'Condense')+txt(118,14,'Differentiate')+txt(224,14,'Matrix expands');
 }
 if(id==='articular'){
   s+=box(8,7,304,20,'#ecf5f8',6)+box(8,27,304,29,'#abd2d9')+box(8,56,304,39,'#98bdcc')+box(8,95,304,35,'#7e9cb8')+box(8,130,304,13,'#c6b5b5')+box(8,143,304,12,bone,4);
   for(let i=0;i<7;i++)s+=ch(22+i*45,42,10,3,0,false);
   for(let i=0;i<6;i++)s+=ch(35+i*50,73+(i%2)*12,6,6,15,false);
   for(let i=0;i<6;i++)for(let j=0;j<2;j++)s+=ch(28+i*52,102+j*17,5,7,0,false);
   s+=line('M8 130 H312','#485e70',2)+txt(12,20,'Joint fluid / no perichondrium')+txt(225,140,'Calcified');
 }
 if(id==='growthplate'){
   s+=box(9,8,75,147,matrix,7)+box(84,8,69,147,'#88abbf')+box(153,8,73,147,'#b4bfd0')+box(226,8,27,147,'#9486a2')+box(253,8,58,147,'#eedbcc',7);
   for(const [x,y] of [[24,34],[57,53],[42,81],[26,125],[63,113]])s+=ch(x,y,7,7,0,false);
   for(let k=0;k<5;k++)for(let i=0;i<4;i++)s+=ch(91+i*15,23+k*27,5,8,0,false);
   for(let k=0;k<4;k++)for(let i=0;i<2;i++)s+=ch(172+i*34,26+k*35,12,13,0,false);
   for(let k=0;k<5;k++){let y=19+k*29;s+=box(232,y,15,17,'#d8d7de',6)+line('M253 '+(y+9)+' Q282 '+(y+24)+' 309 '+y,bone,8);}
   s+=txt(12,13,'Resting')+txt(85,13,'Proliferate')+txt(157,13,'Hypertrophy')+txt(256,13,'Bone');
 }
 const alts={hyaline:'Hyaline cartilage: pale matrix, lacunae with cells, peripheral fibrous and chondrogenic layers',elastic:'Elastic cartilage: branching fibers in cartilage ground substance with chondrocytes and perichondrium',fibro:'Fibrocartilage: chondrocyte rows amid collagen-rich bands',chondrogenesis:'Three schematic developmental fields: condensed mesenchyme, differentiating chondroblasts, established matrix with perichondrium',articular:'Articular hyaline cartilage: free surface, thin flattened superficial cells, round middle cells, deep radial columns, tidemark and subchondral bone',growthplate:'Growth plate from epiphysis toward metaphysis: resting cells, proliferating columns, hypertrophic cells, calcified matrix and bone deposition'};
 return '<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: '+alts[id]+'">'+s+'</svg>';
}
