// Original schematic geometry; not a measured pancreas reconstruction or micrograph.
export function pancreasGraphic(id){
 const bg='#f8f5f3',ct='#e7c9bd',base='#bba4d1',ap='#d68ca0',nu='#60507d',duct='#73b6a7',ink='#344551',blood='#c96572',blue='#7db1d4',fib='#9aaab7',islet='#ede0b6',beta='#83b6df',alpha='#e9987a',delta='#a18acc';
 const e=(x,y,rx,ry,c,s='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}"/>`;
 const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const f=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const t=(x,y,s)=>`<text x="${x}" y="${y}" font-size="9" font-family="system-ui" font-weight="600" fill="${ink}">${s}</text>`;
 const a=(x,y,X,Y,c=ink)=>{let ang=Math.atan2(Y-y,X-x);return p(`M${x} ${y}L${X} ${Y}m0 0l${-6*Math.cos(ang-.5)} ${-6*Math.sin(ang-.5)}m${6*Math.cos(ang-.5)} ${6*Math.sin(ang-.5)}l${-6*Math.cos(ang+.5)} ${-6*Math.sin(ang+.5)}`,c,2)};
 const ac=(x,y,s=1,center=false)=>`<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:7},(_,i)=>`<g transform="rotate(${i*360/7})">${f('M-7 -7 Q-19 -16 -15 -26 Q0 -37 15 -26 Q19 -16 7 -7Z',base)}${f('M-7 -7L-12 -16 Q0 -19 12 -16 L7 -7Z',ap)}${e(0,-24,5,4,nu)}${[-5,0,5].map(dx=>e(dx,-13,1.8,1.8,'#a95579')).join('')}</g>`).join('')}${e(0,0,7,7,bg)}${center?e(3,-1,5,3,duct)+e(3,-1,2,2,nu):''}</g>`;
 const tube=(d,w=13)=>p(d,duct,w)+p(d,bg,w*.44);
 const cluster=(x,y,s=1,col=false)=>`<g transform="translate(${x} ${y}) scale(${s})">${e(0,0,38,30,islet)}${Array.from({length:31},(_,i)=>{let q=i*2.399963,k=Math.sqrt((i+.5)/31)*.94,xx=Math.cos(q)*32*k,yy=Math.sin(q)*25*k;return e(xx,yy,4.7,4.2,col?[beta,alpha,beta,delta,beta,alpha][i%6]:'#e8cbab')+e(xx,yy,1.7,1.7,nu)}).join('')}${p('M-34 -4Q-10 -14 0 -1T34 6M-9 -26Q-13 -6 3 8T11 27',blood,2.5)}</g>`;
 const lob=(x,y)=>Array.from({length:9},(_,i)=>ac(x+(i%3)*36,y+Math.floor(i/3)*34,.51)).join('');
 let s=r(0,0,320,162,bg,8);
 switch(id){
 case 'lobule':s+=r(12,17,196,127,ct,13)+lob(32,40)+lob(132,41)+cluster(107,91,.8)+tube('M213 15V145',17)+p('M226 22V140',blood,5)+t(231,32,'septum')+t(231,58,'collecting')+t(231,69,'duct')+a(231,76,214,77)+t(218,119,'islet')+a(215,113,135,96)+t(20,153,'Serous acini and pale endocrine island');break;
 case 'acinus':s+=ac(104,81,1.85)+t(184,31,'Basal nucleus / rER')+a(182,34,132,43)+t(184,67,'Apical granules')+a(182,70,120,68)+t(184,106,'Acinar lumen')+a(182,109,104,81)+t(18,153,'Secretory polarity in cross-section');break;
 case 'centroacinar':s+=ac(99,79,1.75,true)+tube('M108 80Q157 80 169 61T278 61',18)+e(110,83,5,4,duct)+e(110,83,2,2,nu)+t(176,43,'Intercalated duct')+t(175,119,'Centroacinar cell')+a(172,115,110,85)+t(18,153,'Continuity of the duct epithelium and acinar lumen');break;
 case 'ducts':s+=ac(39,38,.85)+ac(39,108,.85)+tube('M42 38H87Q105 38 115 72M42 108H87Q105 108 115 72L190 72',12)+r(201,16,103,130,ct,10)+tube('M190 72H227V121H278',22)+t(78,22,'Intercalated')+t(118,58,'Intralobular')+t(210,38,'Septal duct')+a(229,43,228,64)+t(14,153,'Increasing caliber · no striated segment');break;
 case 'secretion':s+=ac(72,73,1.25)+tube('M75 73H284',24)+a(79,73,135,73,ap)+a(145,73,200,73,blood)+a(209,73,272,73,ink)+e(163,41,10,8,duct)+e(195,41,10,8,duct)+a(163,50,163,69,blue)+a(195,50,195,69,blue)+t(12,23,'Acinus: digestive proteins')+t(145,23,'Duct: bicarbonate + fluid')+t(207,102,'To duodenum')+t(16,153,'Separate contributions converge in the duct lumen');break;
 case 'islet':s+=cluster(85,74,1.55,true)+e(218,72,28,24,islet)+Array.from({length:14},(_,i)=>{let q=i*2.39996;return e(218+Math.cos(q)*Math.sqrt(i/14)*22,72+Math.sin(q)*Math.sqrt(i/14)*19,4,3.5,i<5?beta:i%2?alpha:delta)}).join('')+t(29,146,'Larger islet: intermingled')+t(190,111,'Small islet variant')+e(183,22,4,4,beta)+t(192,25,'β insulin')+e(246,22,4,4,alpha)+t(255,25,'α glucagon')+e(246,38,4,4,delta)+t(255,41,'δ somatostatin');break;
 case 'stain':s+=cluster(76,79,1.45)+cluster(239,79,1.45,true)+p('M160 18V145','#c9c3c4',1)+t(34,24,'H&E: architecture')+t(181,24,'Hormone labels: phenotype')+t(18,146,'No subtype map from H&E')+t(174,146,'Conceptual immunolabel map');break;
 case 'capillaries':s+=cluster(123,79,1.65,true)+p('M6 52H60Q85 42 122 59T185 66L229 53H303',blood,5)+p('M62 111Q90 117 124 94T187 86L229 107H303',blue,5)+a(42,52,77,51,blood)+a(229,107,281,107,blue)+t(6,27,'Blood supply')+t(228,128,'Hormone output')+t(205,19,'Capillary contacts')+a(231,25,169,58)+t(14,153,'No excretory duct in endocrine pathway');break;
 case 'comparison':s+=r(8,13,145,133,ct,10)+r(167,13,145,133,ct,10)+ac(39,47,.72,true)+ac(112,49,.72)+ac(42,111,.72)+cluster(110,109,.72)+ac(197,47,.72)+ac(269,47,.72)+ac(197,111,.72)+tube('M263 78V137',18)+Array.from({length:9},(_,i)=>p(`M${255+i*2} 79v10`,nu,1)).join('')+t(18,23,'Pancreas')+t(177,23,'Parotid')+t(92,143,'Islet')+t(228,146,'Striated duct');break;
 case 'fibrosis':s+=r(8,22,145,126,ct,8)+lob(31,51)+cluster(99,99,.64)+r(167,22,145,126,fib,8)+ac(185,50,.54)+ac(284,122,.47)+ac(221,133,.43)+cluster(247,76,.88)+tube('M176 91Q197 80 203 99T250 120',17)+t(16,16,'Normal architecture')+t(173,16,'Chronic injury pattern')+t(175,157,'Acinar loss · fibrosis · ducts');break;
 default:return '';
 }
 return `<svg class="epi-graphic" viewBox="0 0 320 162" role="img" aria-label="Original pancreatic histology schematic: ${id}">${s}</svg>`;
}
