// Original didactic diagrams; deliberately exaggerated layers, not measured specimens.
export function glomerulusGraphic(id){
 const bg='#faf7f1',ink='#344551',pink='#d49eaa',teal='#6ca9a2',td='#43827c',gold='#d9b66f',purple='#ac8bc5',amber='#e1ac69',red='#c16b79',blood='#f3c8cb',space='#fffefb',nuc='#775583',matrix='#b2c3bd',slit='#75567d',grey='#8b959a',stroma='#e8d6d1';
 const e=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const f=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="600" font-size="10" fill="${ink}">${s}</text>`;
 const line=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`,ink,1);
 const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x),u=6,q=.5;return p(`M${x} ${y}L${X} ${Y}`,c,1.5)+f(`M${X} ${Y}L${X-u*Math.cos(a-q)} ${Y-u*Math.sin(a-q)}L${X-u*Math.cos(a+q)} ${Y-u*Math.sin(a+q)}Z`,c)};
 const cap=(x,y,rx,ry)=>e(x,y,rx,ry,gold,slit,.65)+e(x,y,rx-3,ry-3,teal,td,.65)+e(x,y,rx-6,ry-6,blood)+e(x-1,y,rx*.32,ry*.26,red)+e(x-1,y,rx*.15,ry*.10,'#e7a1ab');
 const cell=(x,y,rx,ry,c)=>e(x,y,rx,ry,c,slit,.75)+e(x,y,rx*.40,ry*.45,nuc);
 const podo=(x,y,rx,ry,c)=>cell(x,y,rx,ry,c);
 const sheet=(y,w=180)=>f(`M18 ${y}H${18+w}v9H18Z`,gold,grey,.9);
 const ec=(x,y,w=40)=>f(`M${x} ${y+8}q${w*.48} -10 ${w} 0v4h-${w}Z`,teal,td,.8);
 const glyc=(x,y,w=180)=>Array.from({length:Math.floor(w/5)},(_,i)=>p(`M${x+2+i*5} ${y}l0 -7m0 4l-2 -2m2 0l2 -2`,td,.7)).join('');
 const capsule='M67 27Q30 29 21 65Q12 115 56 131Q104 152 155 128Q179 115 184 100L205 100V75H184Q179 33 132 27';
 const tuft=()=>cap(64,63,19,16)+cap(102,53,19,17)+cap(136,72,18,16)+cap(136,100,17,14)+cap(101,114,19,15)+cap(63,103,19,16)+cap(95,84,25,23);
 let v='';
 if(id==='poles'){
 v=f('M67 27Q30 29 21 65Q12 115 56 131Q104 152 155 128Q179 115 184 100L211 100V75H184Q179 33 132 27Z',space,pink,4)
 +p('M73 7V36Q73 45 64 46',red,13)+p('M126 7V35Q126 44 136 52',red,9)
 +p('M64 52Q103 26 135 62Q155 93 135 104Q102 135 63 109Q37 89 64 61M64 63Q94 62 96 85L136 100M96 85L102 53',red,7)+tuft()+p('M64 46Q74 41 82 52M120 55L136 66',red,6)
 +p('M183 78H212M183 97H212',pink,7)+arrow(81,9,81,27,ink)+arrow(133,25,133,9,ink)+arrow(161,87,202,87,td)
 +t(9,12,'Afferent')+t(145,12,'Efferent')+line(103,25,185,24)+t(190,27,'Vascular pole')
 +line(150,78,222,55)+t(228,58,'Tuft')+line(168,108,225,115)+t(228,118,'Bowman space')+line(206,87,227,87)+t(230,90,'Urinary pole')+t(15,156,'Connected tuft profiles and separate outflow routes');
 }
 if(id==='capsule'){
 v=f('M15 40Q58 27 89 48Q120 66 154 69L202 69V110H154Q120 116 90 133Q49 145 15 124Z',space,capColor(),1.2)
 +p('M15 40Q58 27 89 48Q120 66 154 69L202 69',pink,5)+p('M15 124Q49 145 90 133Q120 116 154 110H202',pink,5);
 for(const [x,y] of [[28,38],[56,38],[86,47],[113,59],[33,129],[65,137],[101,129],[130,117]])v+=e(x,y,7,2.4,nuc);
 for(let i=0;i<4;i++){let x=152+i*13;v+=f(`M${x} 61h12v12h-12Z`,pink,nuc,.5)+e(x+6,67,2.8,3,nuc)+f(`M${x} 107h12v12h-12Z`,pink,nuc,.5)+e(x+6,113,2.8,3,nuc)}
 capShape();
 function capShape(){v+=cap(58,87,27,24)+p('M38 65Q59 57 77 67',purple,5)+p('M35 108Q59 118 82 104',purple,5)}
 v+=arrow(92,89,195,89,td)+line(55,38,32,15)+t(7,12,'Parietal squamous lining')+line(70,67,22,69)+t(14,63,'Visceral')+line(170,68,219,44)+t(224,46,'Cuboidal PCT')+line(199,90,219,90)+t(224,93,'Tubular lumen')+t(15,156,'Continuity at urinary pole');
 }
 if(id==='mesangium'){
 v=f('M55 64L96 37L112 56L156 63L140 89L151 115L115 104L95 120L81 101L47 105L60 82Z',matrix,grey,1);
 for(const [x,y,rx,ry] of [[53,58,22,18],[105,39,21,17],[156,62,24,20],[153,111,22,16],[96,120,24,17],[47,104,19,17]])v+=cap(x,y,rx,ry);
 v+=f('M103 63Q115 76 132 70L129 86L141 94L121 98L110 113L97 101L79 108L82 89L67 77L87 78Z',matrix,td,1.2)+e(105,89,9,6,nuc)
 +line(105,89,221,80)+t(225,83,'Mesangial cell')+line(114,108,221,112)+t(225,115,'Matrix')+line(156,62,221,34)+t(224,37,'Blood lumen')+line(171,68,220,57)+t(225,60,'Peripheral wall')+t(15,156,'Intercapillary support · no mandatory mesangial filter');
 }
 if(id==='barrier'){
 v=f('M16 20H202V59H16Z',blood)+e(51,37,15,7,red)+e(51,37,7,3,'#e3a1a8')
 +sheet(68,184);
 for(let i=0;i<4;i++)v+=ec(17+i*48,54,39);
 v+=glyc(17,57,184);
 for(let i=0;i<6;i++){let x=18+i*31;v+=f(`M${x} 79h24v18q-1 9 -12 9q-11 0 -12 -9Z`,i%2?amber:purple,slit,.8)}
 for(let i=0;i<5;i++){let x=42+i*31;v+=p(`M${x} 84h7`,slit,2)}
 v+=p('M30 99Q35 119 55 119H77Q91 119 91 99M122 98Q129 130 151 129Q169 129 180 99',purple,10)
 +arrow(106,32,106,53,td)+arrow(106,57,106,77,td)+arrow(104,78,104,115,td)
 +line(83,34,206,26)+t(211,29,'Capillary lumen')+line(92,54,206,44)+t(210,47,'Glycocalyx')+line(107,63,206,62)+t(211,65,'Fenestra')+line(172,72,206,79)+t(211,82,'GBM')+line(185,94,206,97)+t(210,100,'Pedicel')+line(169,84,206,116)+t(211,119,'Slit junction')+t(20,145,'Urinary space')+t(157,155,'Blood → filtrate');
 }
 if(id==='fenestra'){
 v=f('M19 29Q125 8 228 30L228 133Q123 152 19 130Z',teal,td,2)+e(98,80,29,14,'#8fbcb8',td,1)+e(98,80,14,7,nuc);
 for(let row=0;row<5;row++)for(let col=0;col<9;col++){let x=31+col*23+(row%2)*5,y=37+row*23;if((x-98)**2/(35**2)+(y-80)**2/(21**2)<1)continue;v+=e(x,y,5,4,space,td,1)}
 v+=line(192,59,246,35)+t(248,38,'Fenestra')+line(98,80,244,84)+t(248,87,'Nucleus')+t(15,14,'Luminal endothelial surface')+t(14,156,'Native luminal surface layer not represented in SEM view');
 }
 if(id==='pedicels'){
 v=f('M20 24H228V140H20Z',gold,'#b18b51',1)+p('M34 44H214',purple,13)+p('M34 121H214',amber,13)
 +podo(32,33,18,12,purple)+podo(214,133,18,12,amber);
 for(let i=0;i<7;i++){let x=39+26*i;v+=p(`M${x} 47Q${x-2} 67 ${x} 102`,purple,10)+p(`M${x+13} 120Q${x+14} 97 ${x+13} 63`,amber,10)}
 for(let i=0;i<7;i++){let x=39+26*i;v+=p(`M${x+5} 75H${x+8}M${x+5} 89H${x+8}`,slit,1.3)}
 v+=line(33,33,235,17)+t(239,20,'Body A')+line(206,44,235,43)+t(239,46,'Major branch')+line(208,97,236,90)+t(239,93,'Pedicel')+line(203,79,235,70)+t(239,73,'Slit')+line(215,133,235,129)+t(239,132,'Body B')+t(13,155,'Alternating pedicels on one external wall surface');
 }
 if(id==='gbm'){
 v=f('M17 26H202V54H17Z',blood)+ec(17,46,88)+ec(114,46,88)+f('M17 59H202V101H17Z','#e8d7b4',grey,.9)
 +f('M17 70H202V90H17Z',gold,grey,.6);
 for(let i=0;i<7;i++){let x=22+i*25;v+=p(`M${x} 73l12 14m-12 0l12 -14`,'#9e784d',1.1)+p(`M${x+2} 63l10 2M${x+2} 96l10 -2`,td,1.7)}
 for(let i=0;i<5;i++)v+=f(`M${24+i*36} 102h27v17q-4 10 -13 10q-10 0 -14 -10Z`,i%2?amber:purple,slit,.8);
 v+=line(156,55,217,36)+t(222,39,'Endothelium')+line(175,80,217,69)+t(222,72,'GBM network')+line(180,96,217,97)+t(222,100,'Matrix interface')+line(177,116,217,127)+t(222,130,'Podocyte')+t(15,155,'Collagen IV and laminin schematized; not layers of cells');
 }
 if(id==='jga'){
 v=f('M17 14H225V40H17Z',space,pink,3)+p('M17 37H225',pink,13);
 for(let i=0;i<16;i++){let x=22+i*13;v+=e(x,36,3,5,nuc)}
 for(let i=0;i<10;i++){let x=89+i*5;v+=e(x,39,2.2,6,nuc)}
 v+=p('M55 57Q87 60 82 95Q88 104 98 117',red,14)+p('M178 57Q146 68 151 94L130 117',red,10)
 +f('M89 54Q118 42 145 54L147 87L135 96H100L85 88Z',matrix,td,1.3)
 +cell(110,66,6,5,matrix)+cell(128,79,6,5,matrix);
 for(let i=0;i<4;i++){let x=68+i*4,y=59+i*8;v+=cell(x,y,5,4,amber)+e(x+1,y-1,1,1,red)}
 v+=cap(100,109,17,14)+cap(135,114,18,14)+cap(166,106,16,16)+cap(120,91,14,12);
 v+=line(113,39,231,18)+t(236,21,'Macula densa')+line(80,83,10,92)+t(12,105,'Granular cells')+line(120,69,231,65)+t(235,68,'Extraglomerular')+t(235,79,'mesangium')+line(158,84,231,107)+t(236,110,'Efferent')+t(12,60,'Afferent')+t(13,155,'Vascular pole · tubular plaque and arteriolar walls');
 }
 if(id==='feedback'){
 v=f('M16 23H182V49H16Z',space,pink,2)+p('M16 48H182',pink,10);
 for(let i=0;i<12;i++)v+=e(55+i*6,48,2.4,4,nuc);
 arrowNa();
 function arrowNa(){v+=arrow(27,35,157,35,td)+t(19,17,'NaCl delivery in tubular fluid')+arrow(87,57,87,76,td)+arrow(114,57,114,76,td)}
 v+=f('M65 79Q100 70 137 79L137 100Q103 110 65 100Z','#bbd9d2',td,1)+t(73,93,'Local signals')
 +arrow(66,93,41,112,td)+arrow(138,93,163,112,td)
 +p('M25 117H74',red,15)+p('M45 117H55',blood,3)+cell(160,118,13,10,amber)+e(168,115,2,2,red)
 +t(16,144,'Afferent tone')+t(137,144,'Renin cells')+line(41,112,38,80)+t(8,73,'High NaCl')+line(157,119,196,109)+t(201,106,'Low delivery:')+t(201,117,'renin pathway')+t(15,156,'Responses depend on physiological context');
 }
 if(id==='fetal-podo'){
 v=f('M14 24H98V135H14Z','#eddad2')+f('M118 24H202V135H118Z','#e8dedc')+f('M222 24H306V135H222Z','#e6d8e3');
 for(let i=0;i<5;i++)v+=cell(23+i*16,68,8,11,purple);
 v+=p('M17 80H94',gold,5)+cap(55,108,28,15);
 v+=cap(160,107,31,18)+p('M132 87Q142 70 154 91',purple,8)+p('M165 87Q177 63 188 87',amber,8)+podo(144,65,13,10,purple)+podo(177,63,13,10,amber);
 v+=cap(264,107,31,18)+podo(246,55,12,10,purple)+podo(282,55,12,10,amber)+p('M246 64L246 76',purple,7)+p('M282 64L282 76',amber,7)+p('M233 83L246 76L258 85',purple,6)+p('M271 85L282 76L294 88',amber,6)
 +p('M236 83L231 93M244 79L244 90M253 84L253 94',purple,4)+p('M271 85L269 94M277 80L277 88M287 82L292 94',amber,4)
 +arrow(100,82,116,82)+arrow(203,82,219,82)+t(15,16,'Early epithelium')+t(122,16,'Loop stage')+t(225,16,'Branching')+t(15,155,'Human fetal stages · approximate sequence');
 }
 if(id==='effacement'){
 v=t(16,14,'Normal pedicels')+t(169,14,'Effacement pattern')+f('M17 30H151V68H17Z',blood)+f('M168 30H303V68H168Z',blood)+ec(17,58,59)+ec(88,58,63)+ec(168,58,59)+ec(240,58,63)+sheet(73,133)+f('M168 73H303V82H168Z',gold,grey,.7);
 for(let i=0;i<5;i++){let x=18+i*27;v+=f(`M${x} 83h21v20q-4 9 -11 9q-10 0 -10 -9Z`,i%2?amber:purple,slit,.7)}
 v+=f('M169 83H237V104Q218 114 193 109L169 104Z',purple,slit,.8)+f('M241 83H302V103Q283 114 264 108L241 104Z',amber,slit,.8)
 +line(43,83,18,128)+t(20,142,'Multiple slits')+line(239,83,230,123)+t(188,142,'Fewer slits')+t(15,156,'Representative ultrastructural injury · not disease specific');
 }
 if(id==='alport'){
 v=t(16,14,'Regular GBM')+t(169,14,'Variable Alport GBM')+f('M17 26H151V60H17Z',blood)+f('M168 26H303V60H168Z',blood)+ec(17,53,59)+ec(88,53,63)+ec(168,53,59)+ec(240,53,63)
 +sheet(66,133)+f('M168 66Q183 64 198 70Q216 59 238 66Q255 62 273 67L303 66V84Q280 80 266 84Q245 103 225 91Q209 83 195 86L168 75Z',gold,grey,1.1)
 +p('M195 70Q214 72 227 80T267 77M220 70Q236 66 260 72M217 84Q237 95 250 83M241 72L248 90M258 72L261 82',grey,1.4);
 for(let i=0;i<5;i++){let x=18+i*27;v+=f(`M${x} 76h21v16q-4 7 -11 7q-9 0 -10 -7Z`,i%2?amber:purple,slit,.7)}
 v+=f('M169 76L195 87Q217 84 225 94Q245 104 267 85L302 85V103Q276 119 258 106Q232 116 212 105Q189 107 169 96Z',purple,slit,.8)
 +line(232,81,225,122)+t(181,136,'Splitting/lamellation')+line(174,70,170,111)+t(164,124,'Thin area')+t(15,156,'Collagen IV network pathology · variable by stage');
 }
 function capColor(){return '#af8e82'}
 const alts={poles:'Corpuscle with vascular inflow and outflow and urinary outlet',capsule:'Squamous parietal capsule transitions to cuboidal proximal tubule',mesangium:'Mesangial cells and matrix between peripheral capillary loops',barrier:'Blood to urinary filtration wall with endothelial pores, basement membrane and pedicels',fenestra:'En face luminal endothelial perforations',pedicels:'Alternating foot processes from two separate podocytes',gbm:'Shared extracellular glomerular basement membrane network between cells',jga:'Macula densa adjacent to afferent granular cells and extraglomerular mesangium',feedback:'Canonical macula densa regulation of afferent tone and renin', 'fetal-podo':'Progressive fetal epithelial to branching podocyte changes',effacement:'Normal pedicels compared with broad effaced epithelium',alport:'Regular GBM compared with representative variable Alport profile'};
 return `<svg class="epi-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" role="img" aria-label="${alts[id]||'Glomerular teaching schematic'}"><rect width="320" height="162" rx="8" fill="${bg}"/>${v}</svg>`;
}
