// Original, nonquantitative teaching schematics, not specimen micrographs.
export function urinaryTractGraphic(id){
const bg='#faf7f1',ink='#344551',teal='#9bc5bc',td='#52877e',pink='#c887a1',dark='#9c647e',gold='#ead7ab',purple='#6c527e',blue='#70a2c1',pale='#fffefa',red='#bd6475',grey='#a79993';
const e=(x,y,rx,ry,c=purple,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const f=(d,c,s=grey,w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const p=(d,c=ink,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-size="10" font-weight="600" fill="${ink}">${s}</text>`;
const l=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`);
const rect=(x,y,w,h,c,s=grey)=>f(`M${x} ${y}h${w}v${h}h-${w}Z`,c,s);
const arr=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x);return p(`M${x} ${y}L${X} ${Y}l${-6*Math.cos(a-.5)} ${-6*Math.sin(a-.5)}M${X} ${Y}l${-6*Math.cos(a+.5)} ${-6*Math.sin(a+.5)}`,c,2)};
const strand=(x,y,rx,ry,rot=0,c=pink)=>`<g transform="rotate(${rot} ${x} ${y})">${e(x,y,rx,ry,c,dark,.6)}${e(x,y,rx*.36,ry*.24,purple)}</g>`;
const bundle=(x,y,rx,ry,rot=0,c=pink)=>e(x,y,rx,ry,c,dark,.7)+Array.from({length:7},(_,i)=>{let a=i*2*Math.PI/7;return strand(x+rx*.53*Math.cos(a),y+ry*.5*Math.sin(a),Math.max(4,rx*.27),Math.max(2,ry*.14),rot,'#e5a8bb')}).join('');
const uro=(x,y,w,h,flat=false)=>{
 let v=rect(x,y,w,h,teal,td)+p(`M${x} ${y+h}H${x+w}`,td,2);
 let n=Math.floor(w/15);for(let i=0;i<n;i++){let a=x+(i+.5)*w/n;v+=e(a,y+h-5,4,3,purple)+e(a+(i%2?2:-2),y+h*.54,4,3,purple)}
 let m=Math.floor(w/34);for(let i=0;i<m;i++){let a=x+(i+.5)*w/m,r=w/(2*m);v+=f(`M${a-r} ${y+5}Q${a-r*.85} ${y-(flat?1:15)} ${a} ${y-(flat?1:12)}Q${a+r*.85} ${y-(flat?1:15)} ${a+r} ${y+5}L${a+r} ${y+(flat?7:13)}Q${a} ${y+(flat?12:20)} ${a-r} ${y+(flat?7:13)}Z`,teal,td,.8)+e(a,y+(flat?4:3),5,2.7)}
 return v;
};
let v='',alt='';
if(id==='ureter'){
 v=e(94,80,65,66,gold,grey,1.5)+e(94,80,57,57,pink,dark,1.3)+e(94,80,43,43,gold,grey,1);
 for(let i=0;i<16;i++){let a=i*Math.PI/8;v+=strand(94+49*Math.cos(a),80+49*Math.sin(a),7,2.5,a*180/Math.PI+90)}
 let d='M94 47Q101 61 109 61L124 61Q121 72 111 81L120 103Q105 101 97 96L82 114Q83 99 78 91L61 87Q76 80 76 71L62 58Q83 61 94 47Z';
 v+='<g transform="translate(94 80) scale(.82) translate(-94 -80)">'+f(d,pale,td,10)+f(d,pale,teal,7)+f(d,pale,td,.6)+'</g>'+e(139,122,8,4,blue,td,.6)+l(107,71,181,22)+t(186,25,'Folded lumen')+l(110,97,181,54)+t(186,57,'Urothelium')+l(118,113,181,84)+t(186,87,'Lamina propria')+l(140,101,180,112)+t(186,115,'Muscle')+l(144,122,181,137)+t(186,140,'Adventitia');alt='Ureter section with folded urothelial lumen, lamina propria, muscle and outer adventitia.';
}
if(id==='muscle'){
 v=t(16,19,'Cross-section of tube')+t(178,19,'Longitudinal section')+rect(15,34,135,92,gold)+rect(170,34,135,92,gold);
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){v+=strand(25+i*23,43+j*11,9,3,0);v+=e(182+i*22,42+j*11,4,4,pink,dark,.6)+e(182+i*22,42+j*11,1.5,1.5)}
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){v+=e(26+i*23,87+j*12,4,4,pink,dark,.6)+e(26+i*23,87+j*12,1.5,1.5);v+=strand(182+i*22,87+j*12,3,7,0)}
 v+=t(19,137,'Outer circular (top)')+t(174,137,'Same orientation')+t(19,153,'Inner longitudinal (base)')+t(174,153,'Different cut plane');alt='The same upper ureter muscle orientations produce different cell profiles in transverse and longitudinal sections.';
}
if(id==='uvj'){
 v=f('M20 67Q118 45 307 74L307 135Q138 101 20 126Z',pink,dark,1.2)+f('M20 65Q118 43 307 72L307 79Q118 51 20 73Z',teal,td,.8)+p('M20 37Q72 27 98 61Q135 100 220 86Q249 80 266 61',dark,24)+p('M20 37Q72 27 98 61Q135 100 220 86Q249 80 266 61',teal,15)+p('M20 37Q72 27 98 61Q135 100 220 86Q249 80 266 61',pale,8)+p('M258 66Q268 58 279 51',pale,9)+arr(27,37,70,40,blue)+arr(178,85,224,85,blue)+arr(234,83,274,53,blue)+t(18,19,'Ureter')+t(203,35,'Bladder lumen')+l(157,86,133,135)+t(92,148,'Oblique tunnel')+l(251,107,277,124)+t(252,138,'Detrusor');alt='Oblique intramural ureter leads into bladder lumen; compressed tunnel rather than a valve leaflet.';
}
if(id==='urothelium'){
 v=uro(19,45,174,62)+rect(19,108,174,28,gold)+t(19,16,'Urine')+l(106,37,214,25)+t(218,28,'Umbrella')+l(108,75,214,72)+t(218,75,'Intermediate')+l(90,102,214,104)+t(218,107,'Basal cells')+l(103,107,214,122)+t(218,125,'Basal lamina')+t(18,151,'Lamina propria');alt='Basal, intermediate and broad superficial umbrella cells in urothelium.';
}
if(id==='distension'){
 v=t(24,18,'Relaxed')+t(182,18,'Stretched')+uro(17,55,132,63)+rect(17,119,132,23,gold)+uro(172,72,132,30,true)+rect(172,103,132,39,gold)+arr(150,85,171,85,blue)+t(20,154,'Domed surface')+t(178,154,'Flattened surface');alt='Relaxed thick urothelial profile with domed superficial cells compared with flatter, thinner stretched profile.';
}
if(id==='plaques'){
 v=f('M20 43Q71 22 123 43V132H20Z',teal,td)+f('M123 43Q174 22 225 43V132H123Z',teal,td)+e(72,105,14,8)+e(174,105,14,8);
 for(let i=0;i<4;i++){let x=28+i*22;v+=p(`M${x} ${37-4*Math.sin(i)}l15 -1`,dark,4)+p(`M${x+104} ${37-4*Math.sin(i)}l15 -1`,dark,4)}
 for(let i=0;i<6;i++){let x=39+(i%3)*28,y=62+Math.floor(i/3)*15;v+=e(x,y,9,2.8,dark,td,.6)+e(x+105,y,9,2.8,dark,td,.6)}
 v+=p('M120 43v11M126 43v11',purple,3)+l(91,33,238,22)+t(242,25,'Plaques')+l(123,49,238,51)+t(242,54,'Tight junction')+l(179,62,238,75)+t(242,78,'Vesicles')+t(18,16,'Urine')+t(20,151,'Specialized membrane · not scales');alt='Two umbrella cells with apical membrane domains, fusiform vesicles and upper lateral tight junction.';
}
if(id==='detrusor'){
 v=uro(18,22,174,27,true)+rect(18,50,174,42,gold)+strand(49,68,20,3,-5)+strand(113,76,16,3,0)+e(153,72,9,5,blue,td)+rect(18,94,174,52,'#e6c3ce')+bundle(58,116,32,16,15)+bundle(130,112,32,14,-20)+bundle(111,137,27,7,0)+l(113,76,208,60)+t(211,63,'Small MM bundles')+l(153,72,208,82)+t(211,85,'Vessel')+l(124,116,208,119)+t(211,122,'Detrusor')+t(18,158,'MM may be discontinuous or absent in a section');alt='Variable scattered muscularis mucosae in lamina propria versus deeper large detrusor fascicles.';
}
if(id==='coverings'){
 v=t(16,16,'Peritoneal surface')+t(178,16,'Extraperitoneal')+rect(18,47,133,62,pink)+rect(175,47,133,62,pink)+rect(18,30,133,16,gold)+rect(175,30,133,16,gold)+p('M18 29H151',teal,4);
 for(let i=0;i<9;i++)v+=e(25+i*14,29,5,2,purple);
 for(let i=0;i<7;i++)v+=p(`M${182+i*17} 30q3 -7 9 -9`,grey,1)+e(182+i*17,39,4,4,pale,gold,.8);
 v+=t(18,127,'Mesothelium + stroma')+t(175,127,'Blends into stroma')+t(18,151,'Serosa')+t(175,151,'Adventitia');alt='Serosal mesothelium on one external surface versus connective-tissue adventitia.';
}
if(id==='female'){
 v=t(10,16,'Variable mucosal regions')+rect(12,28,112,94,gold)+uro(16,40,34,29,true)+rect(51,40,33,29,teal)+rect(85,40,34,29,teal);
 for(let i=0;i<3;i++)v+=e(57+i*10,53,2.7,6)+e(92+i*10,49,4,2.4)+e(92+i*10,64,4,3);
 v+=t(27,81,'1')+t(62,81,'2')+t(98,81,'3')+t(14,95,'1 · Urothelial')+t(14,108,'2 · Columnar')+t(14,120,'3 · Squamous')+e(214,79,65,48,pink,dark)+e(214,79,43,31,gold,grey)+e(214,79,18,12,pale,td,6);
 for(let i=0;i<8;i++){let a=i*Math.PI/4;v+=e(214+32*Math.cos(a),79+22*Math.sin(a),5,3,blue,td,.6)}
 v+=l(242,66,272,32)+t(263,25,'Vessels')+t(168,141,'Mucosa · vascular stroma')+t(168,154,'Muscular wall');alt='Female urethral epithelial variation with urethral lumen, vascular stroma and muscular wall.';
}
if(id==='male'){
 v=t(17,16,'Prostatic region')+t(186,16,'Spongy region')+e(80,78,56,48,gold,grey)+e(80,78,19,13,pale,td,6)+e(49,55,12,9,teal,td)+e(105,96,12,8,teal,td)+e(118,52,11,8,teal,td)+e(236,78,61,50,pink,dark)+e(236,78,20,13,pale,td,6);
 for(let i=0;i<10;i++){let a=i*Math.PI/5;v+=e(236+39*Math.cos(a),78+32*Math.sin(a),8,5,blue,td,.6)}
 v+=t(18,144,'Glandular surroundings')+t(180,144,'Corpus spongiosum')+t(18,157,'Regional lining is variable');alt='Prostatic urethra surrounded by prostate glands versus spongy urethra surrounded by vascular erectile tissue.';
}
if(id==='sphincter'){
 v=e(105,79,48,35,pink,dark)+e(105,79,31,23,gold)+e(105,79,13,9,pale,td,4)+p('M55 104Q23 41 76 22Q151 -2 170 72Q174 93 156 107',dark,20);
 for(let i=0;i<14;i++){let a=(.02+i/13*.96)*Math.PI;v+=p(`M${105+58*Math.cos(a)} ${80-48*Math.sin(a)}l${10*Math.cos(a)} ${-10*Math.sin(a)}`,'#f0b8c8',1.4)}
 v+=l(153,39,196,28)+t(200,31,'Striated muscle')+l(136,69,196,72)+t(200,75,'Smooth muscle')+l(111,83,196,105)+t(200,108,'Urethral lumen')+t(17,151,'Representative level · posterior gap');alt='Anterior horseshoe-shaped striated sphincter surrounding the smooth muscle and mucosal core at one representative level.';
}
if(id==='obstruction'){
 v=t(21,15,'Reference wall')+t(180,15,'Remodeled wall')+rect(17,30,134,108,gold)+rect(170,30,134,108,gold);
 for(let j=0;j<3;j++)for(let i=0;i<2;i++)v+=bundle(51+i*64,48+j*34,27,11,j*25);
 v+=bundle(208,57,34,23,25)+bundle(263,104,34,20,-25)+bundle(203,119,26,13,0)+p('M177 91Q230 82 287 35M242 36L237 129',grey,5)+t(18,153,'Compact fascicles')+t(172,153,'Variable collagen / muscle');alt='Reference detrusor bundles versus remodeled detrusor with variable large fascicles and increased connective tissue.';
}
if(id==='invasion'){
 const field=x=>uro(x,22,132,25,true)+rect(x,48,132,44,gold)+strand(x+30,69,22,3)+strand(x+95,72,16,3)+rect(x,93,132,48,'#e6c3ce')+bundle(x+35,109,30,12,15)+bundle(x+99,125,28,13,-15);
 v=field(15)+field(173)+f('M59 20Q70 8 80 20L79 37Q92 47 83 60Q75 78 61 64L53 43Z',purple,dark,1)+f('M215 20Q230 9 242 20L246 49Q237 66 249 85L248 109Q233 127 217 115L209 85Q224 65 208 48Z',purple,dark,1)+t(18,153,'Lamina propria')+t(174,153,'Detrusor involvement');alt='Representative invasive epithelial cell aggregates ending in lamina propria versus extending into deeper detrusor; not diagnostic images.';
}
return `<svg class="epi-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" role="img" aria-label="${alt||'Urinary tract diagram'}"><rect width="320" height="162" rx="8" fill="${bg}"/>${v}</svg>`;
}
