// Original schematic geometry, nonquantitative and not diagnostic micrographs.
export function cervixVaginaGraphic(id){
const bg='#fbf7f2',ink='#374451',st='#f1ced5',rose='#dca5b5',epi='#b8789c',dark='#755183',white='#fffdf7',gold='#efce87',mus='#b77b8d',blue='#a9d0df',coll='#c496a6',red='#ab6178';
const P=(d,c,stroke=ink,sw=1)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const E=(x,y,rx,ry,c=dark,stroke='none',sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`;
const R=(x,y,w,h,c,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" stroke-width=".8"/>`;
const T=(x,y,t,z=10)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="600" font-size="${z}" fill="${ink}">${t}</text>`;
const L=(x,y,X,Y,c=ink,sw=.8)=>P(`M${x} ${y}L${X} ${Y}`,'none',c,sw);
const dots=(x,y,w,h,n=35)=>Array.from({length:n},(_,i)=>E(x+(i*23.71+4)%w,y+(i*19.33+3)%h,1.8,1,dark)).join('');
const strands=(x,y,w,h,n=25)=>Array.from({length:n},(_,i)=>{let X=x+(i*17.5+5)%(w-18),Y=y+(i*13.3+3)%h;return P(`M${X} ${Y}q8 -4 18 0`,'none',coll,1.5)}).join('');
const tub=(d,r=7)=>P(d,'none',epi,r*2+6)+P(d,'none',gold,r*2);
const crypt=(ds,r=7)=>ds.map(d=>P(d,'none',epi,r*2+6)).join('')+ds.map(d=>P(d,'none',gold,r*2)).join('');
const column=(x,y,n=13,w=11,h=27)=>Array.from({length:n},(_,i)=>R(x+i*w,y,w,h,'#f6e6cb',epi)+E(x+i*w+w/2,y+h-6,2.7,4.6,dark)).join('');
function squamous(x,y,w,h,mode='mature'){
 let f=R(x,y,w,h,rose,epi);let rows=mode==='thin'?3:mode==='hsil'?6:5;
 for(let j=0;j<rows;j++){
 let Y=y+j*h/rows,rh=h/rows;
 let n=mode==='hsil'?Math.round(w/11):j===rows-1?Math.round(w/12):Math.round(w/(29-3*j));
 let cw=w/n;
 for(let i=0;i<n;i++){let X=x+i*cw,fill=mode==='hsil'?'#d6a0ba':j===0?'#e9c3cc':j===1?'#f4e0cc':rose;
 f+=P(`M${X} ${Y}h${cw}v${rh}h-${cw}z`,fill,epi,.5);
 if(mode==='lsil'&&j===1&&i%3===0)f+=E(X+cw/2,Y+rh/2,cw*.37,rh*.45,white,epi,.6);
 f+=E(X+cw/2,Y+rh/2,mode==='hsil'?3.1+(i+j)%3*.55:j===0?4.5:Math.min(3.5,cw*.27),mode==='hsil'?rh*(.32+(i+j)%3*.06):j===0?1.7:rh*.26,dark);
 }
 }return f+P(`M${x} ${y+h}h${w}`,'none',dark,1.5);
}
let s='';
switch(id){
case 'orientation':
s=P('M64 12Q49 43 56 73L41 116Q56 142 96 142L132 142Q169 143 184 116L169 73Q176 43 161 12Z',st,epi,1.4)+P('M105 13Q100 44 105 71T111 120Q113 127 105 135L128 135Q119 125 119 120L121 13Z',gold,epi,2)+P('M55 114Q58 134 106 135M128 135Q170 135 180 114','none',dark,5)+P('M44 116L24 146M181 116L201 146','none',rose,8)+strands(65,27,33,96,14)+strands(133,27,31,96,14);
s+=T(200,17,'Internal os')+L(197,19,118,14)+T(207,55,'Endocervix')+L(204,57,118,54)+T(207,91,'Ectocervix')+L(204,93,162,127)+T(207,124,'External os')+L(204,125,116,133)+T(207,151,'Vagina')+L(205,148,194,140);break;
case 'crypts':
s=R(15,37,180,110,st,epi)+strands(20,46,168,92,40)+column(15,22,15,12,26);
s+=crypt(['M62 14Q59 65 75 84T68 128','M125 14Q114 71 134 90L134 120','M75 83Q45 100 45 124','M133 89Q161 99 171 116'],7)+R(15,0,180,22,bg);
s+=T(206,29,'Canal lumen')+L(202,31,190,16)+T(206,54,'Columnar cells')+L(202,55,191,37)+T(206,96,'Mucous crypt')+L(202,98,133,92)+T(206,139,'Stroma')+L(202,140,179,138);break;
case 'ecto':
s=R(15,111,184,34,st,epi)+dots(20,115,174,28,28)+squamous(15,24,184,87);
s+=T(209,28,'Superficial')+L(205,31,195,31)+T(209,58,'Intermediate')+L(205,60,195,58)+T(209,100,'Basal cells')+L(205,103,193,103)+T(209,136,'Lamina propria')+L(205,138,190,134);break;
case 'junction':
s=R(13,70,294,63,st,epi)+dots(17,77,286,50,34)+squamous(13,22,92,48)+squamous(105,30,100,40)+column(205,44,8,12.75,26)+tub('M235 36Q220 88 237 108',5)+R(222,27,26,17,bg);
s+=P('M105 20V14H205V20','none',ink,1.5)+T(106,12,'Transformation zone',9)+T(17,147,'Native squamous')+T(114,147,'Metaplastic')+T(222,147,'Columnar')+L(205,29,205,70,red,1.6)+T(216,27,'Current SCJ');break;
case 'metaplasia':
for(let i=0;i<3;i++){let x=12+i*103;s+=R(x,99,91,31,st,epi)+dots(x+4,105,83,20,12);if(i<2){s+=column(x,49,7,13,i===0?43:29);for(let j=0;j<7;j++)s+=E(x+6+j*13,95,5,4,dark,epi)}else{s+=squamous(x,35,91,64)}if(i===1)s+=R(x,78,91,21,rose,epi)+squamous(x,78,91,21,'thin');}
s+=T(18,26,'Reserve cells')+T(118,26,'Proliferation')+T(218,26,'Mature lining')+T(21,147,'Subcolumnar')+T(118,147,'Immature')+T(218,147,'Metaplasia')+L(100,38,117,38)+L(203,38,219,38);break;
case 'nabothian':
s=R(15,44,184,103,st,epi)+strands(20,49,177,91,29)+squamous(15,12,184,32)+E(105,94,42,34,epi,ink)+E(105,94,35,27,gold,epi)+P('M98 61Q105 49 106 44','none',epi,8)+P('M95 44H118','none',dark,3);
s+=T(210,24,'Squamous cover')+L(207,26,114,28)+T(210,59,'Blocked outlet')+L(207,61,108,45)+T(210,96,'Retained mucus')+L(207,98,134,95)+T(210,132,'Thinned lining')+L(207,134,137,113);break;
case 'stroma':
for(let k=0;k<2;k++){let x=81+k*155;s+=E(x,77,65,54,st,epi)+E(x,77,16,12,white,epi)+strands(x-50,35,93,77,20);for(let i=0;i<(k===0?23:8);i++){let a=i*Math.PI*2/(k===0?23:8),rx=40+(i%3)*5,ry=31+i%4*3;let X=x+rx*Math.cos(a),Y=77+ry*Math.sin(a);s+=`<g transform="rotate(${a*180/Math.PI+90} ${X} ${Y})">${E(X,Y,10,3,mus,epi)}${E(X,Y,3.3,1,dark)}</g>`}}
s+=E(81,77,16,12,white,epi)+E(236,77,16,12,white,epi)+T(27,19,'Internal os')+T(195,19,'External os')+T(19,147,'More muscle in this region',9)+T(185,147,'Collagen rich',9);break;
case 'mucus':
for(let k=0;k<2;k++){let x=14+k*158;s+=R(x,37,134,87,k===0?'#f6e9bf':'#efca89',epi)+column(x,124,10,13.4,24);for(let i=0;i<(k===0?4:12);i++){let z=x+5+i*(128/(k===0?4:12));s+=P(`M${z} 40q15 20 0 41t0 40`,'none',coll,k===0?.8:2)}}
s+=T(19,19,'Periovulatory mucus')+T(177,19,'Secretory-phase mucus')+T(28,31,'More hydrated',9)+T(181,31,'More viscous',9);break;
case 'vagwall':
s=P('M10 29Q30 7 55 27T98 27T141 27T184 27L184 67Q162 86 141 67Q120 48 98 67Q76 86 55 67Q33 48 10 67Z',rose,epi,1.3)+P('M10 67Q33 48 55 67Q76 86 98 67Q120 48 141 67Q162 86 184 67V89H10Z',st,epi)+R(10,89,174,35,mus,epi)+R(10,124,174,26,st,epi)+strands(11,128,169,19,18)+strands(11,92,169,28,20)+'<clipPath id="rugaClip"><path d="M10 29Q30 7 55 27T98 27T141 27T184 27L184 67Q162 86 141 67Q120 48 98 67Q76 86 55 67Q33 48 10 67Z"/></clipPath><g clip-path="url(#rugaClip)">'+dots(13,32,169,31,40)+'</g>'+E(45,80,9,4,blue,ink)+E(143,79,8,4,blue,ink);
s+=T(196,24,'Rugae')+L(193,26,150,20)+T(196,51,'Squamous lining')+L(193,53,175,49)+T(196,80,'Lamina propria')+L(193,81,168,79)+T(196,109,'Smooth muscle')+L(193,110,171,112)+T(196,143,'Adventitia')+L(193,144,168,140);break;
case 'glycogen':
s=R(15,113,184,29,st,epi)+squamous(15,29,184,84)+dots(18,117,177,23,15);
for(let j=0;j<14;j++)s+=E(29+j*11,53+j%3*4,2,2,gold);
for(let j=0;j<7;j++)s+=E(25+j*23,12+j%2*5,4,1.4,blue);
s+=T(210,17,'Lumen microbes')+L(204,19,178,15)+T(210,54,'Glycogen-rich')+T(210,66,'cells')+L(204,56,174,57)+T(210,105,'Basal layer')+L(204,107,194,105)+T(210,141,'Stroma')+L(204,142,186,131);break;
case 'atrophy':
s=R(14,112,134,24,st,epi)+R(172,112,134,24,st,epi)+squamous(14,29,134,83)+squamous(172,79,134,33,'thin')+dots(18,116,126,16,14)+dots(175,116,127,16,14)+T(20,19,'Mature epithelium')+T(177,19,'Hypoestrogenic')+T(21,150,'Surface maturation')+T(176,150,'Reduced maturation')+L(240,37,240,76,red,1.4);break;
case 'sil':
for(let k=0;k<3;k++){let x=10+k*104;s+=R(x,121,92,21,st,epi)+dots(x+2,124,88,14,9)+squamous(x,36,92,85,k===0?'mature':k===1?'lsil':'hsil')}
s+=T(24,22,'Mature')+T(140,22,'LSIL')+T(242,22,'HSIL')+T(10,155,'Orderly nuclei',9)+T(114,155,'Koilocyte-like',9)+T(217,155,'Reduced maturation',9);break;
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" class="epi-graphic" role="img" aria-label="Original cervical and vaginal histology schematic: '+id+'"><rect width="320" height="162" rx="12" fill="'+bg+'"/>'+s+'</svg>';
}
