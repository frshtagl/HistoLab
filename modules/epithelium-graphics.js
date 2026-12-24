// Native geometric teaching diagrams; not digitized histology or measured cell sizes.
// Shared basal boundary y=132; each pseudostratified polygon contacts it.
export function epitheliumGraphic(id){
 let shapes='';const cell='#b9e2e6',line='#287b86',nuc='#71599a',basal='#d8a23c';
 const P=(d,fill=cell)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+line+'" stroke-width="1.6" stroke-linejoin="round"/>';
 const E=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+nuc+'"/>';
 const R=(x,y,w,h,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+cell+'" stroke="'+line+'" stroke-width="1.5"/>';
 if(id==='squamous'){for(let i=0;i<7;i++){let x=20+i*40;shapes+=P('M '+x+' 132 Q '+(x+5)+' 121 '+(x+13)+' 122 Q '+(x+20)+' 113 '+(x+27)+' 122 Q '+(x+35)+' 122 '+(x+40)+' 132 Z')+E(x+20,123,8,4)}}
 if(id==='cuboidal'){for(let i=0;i<7;i++){let x=20+i*40;shapes+=R(x,92,40,40,5)+E(x+20,113,8,8)}}
 if(id==='columnar'){for(let i=0;i<9;i++){let x=20+i*(280/9),w=280/9;shapes+=R(x,64,w,68,4)+E(x+w/2,112,6,11);if(i===3||i===7){shapes+=P('M '+(x+4)+' 70 Q '+(x+w/2)+' 59 '+(x+w-4)+' 70 L '+(x+w-8)+' 94 Q '+(x+w/2)+' 107 '+(x+8)+' 94 Z','#f4efcb')}for(let j=0;j<6;j++)shapes+='<path d="M '+(x+3+j*4.5)+' 63 v -5" stroke="'+line+'" stroke-width="1.5"/>'}}
 if(id==='pseudo'){for(let i=0;i<7;i++){let x=20+i*40;shapes+=P('M '+x+' 50 H '+(x+40)+' V 132 H '+(x+28)+' L '+(x+25)+' 103 Q '+(x+11)+' 80 '+(x+12)+' 132 H '+x+' Z')+E(x+20,75+(i%3)*11,7,11)+P('M '+(x+12)+' 132 Q '+(x+11)+' 95 '+(x+22)+' 98 Q '+(x+29)+' 106 '+(x+28)+' 132 Z','#d6e9db')+E(x+20,120,5,7);for(let j=0;j<7;j++)shapes+='<path d="M '+(x+3+j*5)+' 50 q 2 -6 1 -12" stroke="'+line+'" stroke-width="1.5" fill="none"/>'}}
 if(id==='nonkeratinized'||id==='keratinized'){for(let i=0;i<8;i++){let x=20+i*35;shapes+=R(x,104,35,28,3)+E(x+17,119,6,7)}for(let i=0;i<7;i++){let x=20+i*40;shapes+=R(x,78,40,26,6)+E(x+20,91,8,7)}for(let i=0;i<6;i++){let x=20+i*(280/6);shapes+=R(x,59,280/6,19,4)+E(x+23,68,9,4)}for(let i=0;i<5;i++){let x=20+i*56;shapes+=R(x,48,56,11,4)+(id==='nonkeratinized'?E(x+28,53,10,2.8):'')}if(id==='keratinized'){shapes+='<path d="M 20 48 H 300 V 25 Q 270 22 245 27 Q 220 32 195 27 Q 150 22 120 27 Q 85 31 50 26 Q 30 24 20 27 Z" fill="#e2ac86" stroke="#b47a5c" stroke-width="1.5"/>'}}
 if(id==='urothelium'){for(let i=0;i<8;i++){let x=20+i*35;shapes+=R(x,108,35,24,4)+E(x+17,121,5,7)}for(let i=0;i<7;i++){let x=20+i*40;shapes+=R(x,80,40,28,8)+E(x+20,94,7,8)}for(let i=0;i<4;i++){let x=20+i*70;shapes+=P('M '+x+' 80 V 66 Q '+(x+35)+' 30 '+(x+70)+' 66 V 80 Z','#a4d5d7')+E(x+33,65,9,7);if(i===2)shapes+=E(x+50,64,7,6)}}
 return '<svg viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original schematic: epithelial tissue above a gold basal boundary"><rect width="320" height="162" rx="12" fill="#f2f7f8"/><path d="M 20 136 H 300 V 152 H 20 Z" fill="#e7c7b1"/>'+shapes+'<path d="M20 133 H300" stroke="'+basal+'" stroke-width="3"/></svg>';
}
