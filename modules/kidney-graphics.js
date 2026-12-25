// Original spatial teaching schematics, not measured or reconstructed specimens.
export function kidneyGraphic(id){
 const bg='#faf7f1',ink='#344551',co='#d9a2aa',med='#ab91c7',inner='#c0acd6',lum='#fffaf5',teal='#73aaa3',td='#478780',red='#bc5368',blue='#688cc5',cap='#b99982',epi='#d9909f',nuc='#754b85',matrix='#cfddd9',gold='#d7a55b';
 const e=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const f=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="600" font-size="10" fill="${ink}">${s}</text>`;
 const line=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`,ink,1);
 const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x),u=6,q=.5;return p(`M${x} ${y}L${X} ${Y}`,c,1.5)+f(`M${X} ${Y}L${X-u*Math.cos(a-q)} ${Y-u*Math.sin(a-q)}L${X-u*Math.cos(a+q)} ${Y-u*Math.sin(a+q)}Z`,c)};
 const tube=(x,y,rx=13,ry=11,c=epi)=>{let v=e(x,y,rx,ry,c,'#a66f88',.8)+e(x,y,rx*.51,ry*.52,lum,'#b98297',.6);for(let i=0;i<7;i++){let a=i*2*Math.PI/7;v+=e(x+rx*.74*Math.cos(a),y+ry*.74*Math.sin(a),1.5,1.7,nuc)}return v};
 const glom=(x,y,r=14)=>{let v=e(x,y,r,r,co,'#9f6685',1.1)+e(x,y,r*.86,r*.86,lum);for(let i=0;i<7;i++){let a=i*2.39996,k=.46*Math.sqrt((i+.5)/7);v+=e(x+r*k*Math.cos(a),y+r*k*Math.sin(a),r*.24,r*.22,red,nuc,.6)+e(x+r*k*Math.cos(a),y+r*k*Math.sin(a),r*.10,r*.09,'#f0c1bf')}return v};
 const duct=(d,w=8)=>p(d,teal,w)+p(d,lum,w*.42);
 let v='';
 if(id==='architecture'){
 v=f('M130 11Q191 3 211 39Q225 60 198 72Q181 80 195 100Q218 119 190 141Q154 157 90 143Q37 128 39 74Q37 32 81 17Z',co,cap,3)
 +f('M70 42Q90 26 123 28L138 58Q142 64 134 64Z',med,nuc,1)+f('M56 62Q53 81 64 99L120 82Q128 78 120 75Z',med,nuc,1)
 +f('M76 119Q100 140 131 134L139 105Q143 98 134 99Z',med,nuc,1)+f('M139 25Q167 16 189 40L167 57Q160 63 155 55Z',med,nuc,1)
 +f('M151 133Q178 137 193 116L172 105Q165 100 161 108Z',med,nuc,1);
 for(const [x,y,X,Y] of [[72,43,134,62],[90,33,134,62],[59,72,121,78],[63,91,121,78],[87,123,135,102],[111,130,135,102],[153,28,160,56],[177,35,160,56],[163,131,167,106],[182,121,167,106]])v+=p(`M${x} ${y}L${X} ${Y}`,'#ddc9e8',1.4);
 v+=f('M132 53Q146 49 151 66L147 72L157 77L158 61Q158 56 151 57L164 51Q177 53 173 65L166 80L184 88Q190 95 209 103L209 118Q187 108 177 100L167 99L175 107Q169 118 156 112L151 101L143 98L143 108Q130 114 124 105L132 91L126 87L118 89Q111 81 118 71L130 73L140 77L140 67Q132 69 127 60Z',lum,td,2.2);
 v+=f('M124 53L138 61Q142 65 136 66L128 62Z',med,nuc,.7)+duct('M209 110Q223 117 222 145',11)+line(90,15,36,15)+t(5,12,'Cortex')+line(103,45,30,36)+t(4,33,'Pyramid')+line(78,105,25,113)+t(3,127,'Column')+line(138,64,236,25)+t(240,28,'Papilla')+line(146,71,235,56)+t(239,59,'Calyx')+line(183,94,237,92)+t(240,95,'Pelvis')+line(221,131,239,132)+t(244,135,'Ureter')+t(11,157,'Multilobar renal section · schematic');
 }
 if(id==='cortex'){
 v=f('M15 26H305V141H15Z','#ebc4c9')+p('M15 26H305',cap,7);
 for(const [x,y,rx,ry] of [[36,47,13,11],[95,45,14,10],[133,49,16,12],[170,47,14,11],[282,47,16,13],[26,85,10,15],[91,94,12,11],[136,92,14,12],[178,83,13,11],[280,85,13,12],[42,124,13,10],[85,124,13,10],[157,124,12,10],[202,124,15,10],[267,125,14,12]])v+=tube(x,y,rx,ry);
 v+=glom(67,73,19)+glom(235,79,21)+glom(119,119,15)+glom(221,47,13)+line(140,26,140,12)+t(144,15,'Capsule')+line(67,73,34,15)+t(12,12,'Corpuscle')+line(180,83,223,99)+t(230,110,'Tubules')+t(17,156,'Cortex · renal corpuscles among convoluted tubules');
 }
 if(id==='ray'){
 v=f('M17 28H303V142H17Z','#e8c1c8')+f('M123 29H191L203 141H108Z','#c9d8d6');
 for(const [x,y] of [[48,49],[95,96],[64,131],[236,49],[265,126]])v+=glom(x,y,13);
 for(const [x,y] of [[30,93],[82,35],[81,70],[29,134],[223,79],[285,46],[281,85],[220,129],[31,66]])v+=tube(x,y,11,9);
 for(let i=0;i<5;i++){let x=128+i*13;v+=p(`M${x} 31L${x+(i-2)*5} 142`,i%2?epi:teal,8)+p(`M${x} 31L${x+(i-2)*5} 142`,lum,3)}
 v+=t(18,16,'Labyrinth')+t(127,16,'Medullary ray')+t(229,16,'Labyrinth')+line(154,90,203,91)+t(205,97,'Straight')+t(205,108,'profiles')+t(19,155,'Ray is within cortex; surrounding corpuscles confirm it');
 }
 if(id==='lobule'){
 v=f('M17 28H303V139H17Z','#ebc4c9')+f('M129 28H181L194 139H118Z','#c5ddd7')
 +p('M56 28V139M258 28V139',red,5)+p('M64 28V139M266 28V139',blue,3)
 +`<path d="M80 25V143M240 25V143" fill="none" stroke="${ink}" stroke-dasharray="5 4" stroke-width="1.5"/>`;
 for(const [x,y] of [[96,48],[102,90],[211,63],[220,111]])v+=glom(x,y,11);
 v+=duct('M155 31V141',11)+`<path d="M110 48Q120 57 117 66Q132 69 150 66M110 90Q123 99 138 98L150 97M200 63Q189 68 190 84Q179 84 160 83M210 111Q194 119 160 121" stroke="${teal}" fill="none" stroke-width="3" stroke-dasharray="4 3"/>`
 +line(156,34,155,13)+t(160,16,'Central ray')+line(56,52,18,50)+t(18,44,'Vessel')+line(240,132,241,147)+t(193,158,'Conceptual edge')+t(10,156,'Drainage links simplified');
 }
 if(id==='medulla'){
 v=f('M20 16H219V40H20Z',co)+f('M20 40H219L204 67H35Z',med)+f('M35 67H204L184 93H55Z','#b69bcc')+f('M55 93H184L120 145Z',inner);
 for(let i=0;i<8;i++){let x=30+i*24.8;v+=p(`M${x} 44L${x+(120-x)*.55} 91`,'#e6cfe6',i%2?3:5)}
 for(let i=0;i<6;i++){let x=62+i*22;v+=p(`M${x} 93L120 141`,i%2?teal:'#ead6e9',i%2?3:2)}
 v+=glom(58,28,8)+glom(103,28,8)+glom(184,28,8)
 +line(166,26,228,24)+t(233,27,'Cortex')+line(191,52,228,48)+t(233,43,'Outer stripe')+t(233,55,'outer medulla')+line(181,79,228,77)+t(233,72,'Inner stripe')+t(233,84,'outer medulla')+line(154,111,228,110)+t(233,113,'Inner medulla')+t(15,156,'No corpuscles below the corticomedullary junction');
 }
 if(id==='loops'){
 v=f('M15 20H305V65H15Z',co)+f('M15 65H305V103H15Z',med)+f('M15 103H305V144H15Z',inner)+p('M15 65H305M15 103H305',cap,1.5);
 v+=glom(37,37,10)+glom(147,51,10)+p('M47 37Q53 27 59 36Q66 42 69 37V80Q69 90 77 90Q85 90 85 80V44Q90 32 98 39T111 39',epi,5)
 +p('M157 51Q165 39 171 45Q177 51 179 48V122Q179 133 187 133Q195 133 195 122V50Q203 38 210 45T224 43',epi,5)
 +p('M179 104V122Q179 133 187 133Q195 133 195 122V106',gold,2.5)
 +duct('M115 27V112Q115 125 169 143',9)+duct('M228 28V112Q228 126 169 143',9)+duct('M169 143V147',9)+p('M111 39H115M224 43H228',teal,5)
 +line(37,36,22,12)+t(12,10,'Superficial')+line(147,48,148,14)+t(153,14,'Juxtamedullary')
 +line(77,90,28,92)+t(18,103,'Short loop')+line(187,133,160,119)+t(105,117,'Long loop')
 +line(228,36,241,27)+t(244,26,'Collecting')+t(244,37,'duct')+t(249,60,'Cortex')+t(247,85,'Outer')+t(247,96,'medulla')+t(247,132,'Inner')+t(247,143,'medulla')
 +t(14,157,'Separate nephron paths converge into collecting system');
 }
 if(id==='papilla'){
 v=f('M28 14H183L164 94Q144 124 105 127Q65 124 47 94Z',inner,nuc,1.5);
 for(const [x,y,X,Y] of [[42,18,77,65],[74,18,77,65],[108,18,111,59],[143,18,145,67],[171,18,145,67]])v+=duct(`M${x} ${y}Q${x} 42 ${X} ${Y}`,7);
 v+=duct('M77 65Q88 85 98 123',9)+duct('M111 59Q112 86 109 126',9)+duct('M145 67Q134 94 120 125',9)
 +f('M23 83Q36 109 49 126Q75 148 106 150Q143 149 168 125Q178 117 189 92L196 97Q190 132 158 149L141 156H70L48 149Q20 130 15 98Z',lum,td,2.5);
 for(let x=98;x<=120;x+=11)v+=e(x,126,3,2,td);
 v+=line(143,76,210,34)+t(215,37,'Collecting ducts')+line(108,126,211,89)+t(215,92,'Papillary openings')+line(163,137,211,130)+t(215,133,'Minor calyx')+t(205,150,'Urine outflow');
 }
 if(id==='arteries'){
 v=f('M16 22H303V76H16Z',co)+f('M76 76H248L162 140Z',med)+f('M16 76H76L162 140H16Z',co)+f('M248 76H303V140H162Z',co);
 v+=p('M53 142V83Q61 68 77 68H247Q264 68 264 83V142',red,8);
 for(let x=88;x<244;x+=49){v+=p(`M${x} 68L${x} 32M${x} 42L${x+14} 39`,red,4)+glom(x+22,38,11)+p(`M${x+32} 39Q${x+40} 49 ${x+33} 55`,red,3)}
 v+=line(53,112,18,109)+t(12,123,'Interlobar')+line(168,69,166,93)+t(134,105,'Arcuate')+line(186,46,240,15)+t(211,11,'Cortical radiate')+t(15,156,'Arcuate branches turn along the pyramid base');
 }
 if(id==='bundles'){
 v=f('M15 24H305V141H15Z','#e9dfea');
 for(const [x,y] of [[53,52],[82,78],[56,109],[111,106],[231,43],[266,63],[234,114],[278,111]])v+=tube(x,y,16,15,teal);
 const pts=[[139,52],[151,68],[162,50],[173,68],[185,46],[193,76],[140,101],[166,102],[187,111]];
 for(let i=0;i<pts.length;i++){let [x,y]=pts[i];v+=e(x,y,5.6,5.8,i%3===0?red:i%3===1?blue:gold,ink,.6)+e(x,y,3,3,lum)}
 v+=`<rect x="123" y="32" width="83" height="93" rx="26" stroke="${ink}" stroke-dasharray="5 4" fill="none"/>`
 +t(20,14,'Collecting cluster')+t(123,14,'Bundle region')+line(173,68,210,27)+t(214,31,'Vasa recta')+line(187,111,187,133)+t(114,147,'Thin limb (gold)')+t(15,158,'Human transverse inner-medullary teaching organization');
 }
 if(id==='fetal'){
 v=f('M17 21H304V141H17Z','#e8c3c9')+p('M17 21H304',cap,6)+f('M17 27H304V67H17Z','#d6c9e5');
 for(let i=0;i<5;i++){let x=35+i*58;v+=duct(`M${x} 135V55Q${x} 43 ${x-8} 38`,6);v+=e(x-8,34,12,7,lyColor(),nuc,.6)}
 v+=e(53,47,9,7,epi,nuc)+e(53,47,4,3,lum)+p('M103 39Q90 40 94 53Q101 62 110 54',epi,8)+p('M168 39Q155 34 152 42Q148 49 164 50Q180 53 167 61',epi,7)
 +glom(60,91,15)+glom(121,122,16)+glom(185,89,15)+glom(240,124,16)
 +line(185,38,211,13)+t(194,11,'Immature forms')+line(185,89,228,80)+t(229,94,'Mature')+t(229,105,'corpuscle')+t(17,65,'Nephrogenic zone')+t(15,155,'Older fetal corpuscles tend to lie deeper');
 }
 if(id==='ifta'){
 v=f('M13 23H154V140H13Z','#edc4ca')+f('M164 23H306V140H164Z',matrix);
 for(const [x,y] of [[33,45],[66,43],[124,43],[37,89],[85,83],[126,91],[32,123],[77,122],[125,121]])v+=tube(x,y,14,12);
 v+=glom(101,56,15);
 for(const [x,y,rx,ry] of [[184,45,10,8],[229,60,8,6],[275,40,10,7],[191,105,9,8],[239,126,10,8],[284,100,9,8]])v+=e(x,y,rx,ry,epi,'#78939b',3)+e(x,y,rx*.48,ry*.45,lum);
 for(let i=0;i<9;i++){let x=170+(i*17)%125,y=35+(i*23)%95;v+=p(`M${x} ${y}q8 -6 13 0`,'#94b6cb',2)}
 v+=t(15,14,'Reference cortex')+t(166,14,'Chronic injury pattern')+line(229,60,266,72)+t(237,84,'Atrophic')+t(237,95,'tubule')+t(167,156,'Expanded matrix')+t(15,156,'Close-packed profiles');
 }
 function lyColor(){return '#ad9ac9'}
 const alts={architecture:'Kidney cross-section showing cortex, pyramids, columns and collecting outflow',cortex:'Cortical glomeruli and convoluted tubular profiles below capsule',ray:'Straight cortical medullary ray surrounded by labyrinth',lobule:'Conceptual renal cortical lobule around a central ray',medulla:'Renal pyramid differentiated into outer stripes and inner medulla',loops:'Short and long nephron loops relative to cortex and medulla',papilla:'Papillary collecting ducts merge and open into calyx',arteries:'Interlobar arcuate and cortical radiate arterial branches',bundles:'Medullary vascular bundle among collecting duct clusters',fetal:'Superficial immature fetal nephron forms with deeper mature corpuscles',ifta:'Normal cortical profiles compared with atrophic tubules and expanded matrix'};
 return `<svg class="epi-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" role="img" aria-label="${alts[id]||'Kidney teaching schematic'}"><rect width="320" height="162" rx="8" fill="${bg}"/>${v}</svg>`;
}
