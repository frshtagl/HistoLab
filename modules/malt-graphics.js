// Original teaching schematics, not micrographs; tissue geometry is illustrative.
export function maltGraphic(id){
 const bg='#faf7f1',ink='#344551',epi='#d496ab',st='#e8c8bb',ly='#b19bc9',nuc='#624880',gc='#e5d3e9',teal='#6ba9a1',orange='#d69c55',lumen='#fffdf9',mus='#c98283',cap='#b49d83';
 const e=(x,y,rx,ry,c,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const f=(d,c,s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const p=(d,c,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const t=(x,y,s)=>`<text x="${x}" y="${y}" font-family="system-ui" font-weight="600" font-size="10" fill="${ink}">${s}</text>`;
 const line=(x,y,X,Y)=>p(`M${x} ${y}L${X} ${Y}`,ink,1);
 const arrow=(x,y,X,Y,c=ink)=>{let a=Math.atan2(Y-y,X-x),u=6,q=.5;return p(`M${x} ${y}L${X} ${Y}`,c,1.5)+f(`M${X} ${Y}L${X-u*Math.cos(a-q)} ${Y-u*Math.sin(a-q)}L${X-u*Math.cos(a+q)} ${Y-u*Math.sin(a+q)}Z`,c)};
 const dots=(x,y,rx,ry,n,c,r=1.5)=>Array.from({length:n},(_,i)=>{let a=i*2.39996,k=.93*Math.sqrt((i+.5)/n);return e(x+rx*k*Math.cos(a),y+ry*k*Math.sin(a),r,r,c)}).join('');
 const follicle=(x,y,rx,ry)=>e(x,y,rx,ry,ly,nuc,.8)+dots(x,y,rx*.89,ry*.88,35,nuc,1.25)+e(x,y,rx*.62,ry*.65,gc)+dots(x,y,rx*.55,ry*.55,13,nuc,1);
 const squam=(d)=>p(d,epi,12)+p(d,'#ad687c',1.2);
 const ig=(x,y,s=1,c=orange)=>p(`M${x-6*s} ${y-6*s}L${x} ${y}L${x+6*s} ${y-6*s}M${x} ${y}V${y+8*s}`,c,2.2*s);
 const dimer=(x,y,s=1)=>ig(x-6*s,y,s)+ig(x+6*s,y,s)+p(`M${x-6*s} ${y+7*s}H${x+6*s}`,teal,2*s);
 let v='';
 if(id==='ring'){
 v=f('M24 9Q83 1 122 25L156 47L153 75Q138 86 147 105L161 145L101 149L109 113L91 102L63 98L32 72L14 64L28 48Z',st,cap,1.5)
 +f('M35 39Q79 25 111 44L126 59L118 77L107 78L99 53L39 58Z',lumen,ink,1)
 +f('M32 73Q72 64 109 82L120 109L112 136L96 110Q83 97 51 96L25 85Z',lumen,ink,1)
 +f('M27 93Q62 81 96 105L109 113Q90 122 70 117L38 108Z',mus,cap,1)
 +e(121,48,14,7,ly,nuc)+e(125,64,9,6,ly,nuc)+e(110,88,9,9,ly,nuc)+e(91,107,13,7,ly,nuc);
 v+=line(121,48,169,18)+t(174,21,'Pharyngeal (roof)')+line(125,64,170,52)+t(174,55,'Tubal (opening)')+line(110,88,169,84)+t(174,87,'Palatine')+line(91,107,170,117)+t(174,120,'Lingual (base)')+t(14,157,'Sagittal orientation · paired lateral groups projected');
 }
 if(id==='palatine'){
 const d='M22 25Q63 27 75 36Q80 53 79 69Q77 86 55 91M79 62Q103 75 104 96M79 36Q123 26 151 29Q159 43 154 66Q162 89 178 94M154 66Q138 92 131 98M151 29Q181 26 219 26';
 v=f('M22 26Q134 9 219 26L227 108Q211 144 119 144Q57 144 22 112Z',st,cap,2)
 +follicle(42,52,15,21)+follicle(115,53,22,19)+follicle(66,119,25,18)+follicle(121,117,24,20)+follicle(193,63,23,23)+follicle(189,119,26,17)
 +squam(d)+p(d,lumen,5)+p('M22 113Q60 147 119 144Q196 144 227 108',cap,6);
 v+=line(152,44,237,18)+t(241,21,'Crypt')+line(193,63,237,61)+t(241,64,'Follicle')+line(209,126,238,125)+t(241,128,'Deep CT')+t(14,155,'Branched squamous crypts in lymphoid tissue');
 }
 if(id==='crypt'){
 v=f('M15 47H305V141H15Z',st)+f('M15 44Q67 34 105 50T190 52T305 43V89Q265 83 232 95T152 86T77 89T15 87Z',epi,cap,1);
 for(let i=0;i<15;i++){let x=24+i*19;v+=e(x,56+(i%3)*4,7,4,'#b3769b')+e(x+4,78+(i%2)*4,6,4,'#b3769b')}
 for(const [x,y] of [[31,70],[48,62],[75,78],[96,65],[122,76],[137,57],[161,73],[184,63],[201,80],[229,65],[252,72],[279,58],[288,81]])v+=e(x,y,4.8,4.8,nuc,ly,1);
 v+=follicle(91,118,31,20)+dots(199,119,50,15,43,nuc,1.6)+t(17,17,'Crypt lumen')+line(140,57,173,21)+t(178,24,'Intraepithelial lymphocyte')+line(262,85,282,102)+t(223,108,'Epithelial scaffold')+t(15,156,'Reticulated mucosal interface');
 }
 if(id==='adenoid'){
 v=f('M16 52Q49 17 70 49Q90 85 120 48Q148 14 169 49Q191 85 223 48Q250 22 275 58L302 69V140H16Z',st,cap,1)
 +follicle(52,97,25,25)+follicle(126,110,30,24)+follicle(208,106,33,25)+follicle(270,105,19,22)
 +p('M16 52Q49 17 70 49Q90 85 120 48',teal,9)+p('M120 48Q148 14 169 49Q191 85 223 48',epi,9)+p('M223 48Q250 22 275 58L302 69',teal,9);
 for(const [x,y] of [[21,47],[29,39],[38,34],[48,34],[57,40],[66,47],[75,60],[85,67],[96,65],[106,57],[115,49],[231,42],[241,38],[251,40],[260,46],[270,55],[282,62]])v+=p(`M${x} ${y-4}l-2 -6`,teal,1.6);
 for(const [x,y] of [[129,41],[140,34],[155,38],[164,48],[174,60],[187,68],[200,63],[212,52]])v+=e(x,y,3,3,nuc);
 v+=line(47,37,38,16)+t(8,13,'Ciliated region')+line(163,48,205,15)+t(209,17,'Lymphoepithelium')+t(15,156,'Folds and recesses; heterogeneous lining');
 }
 if(id==='lingual'){
 v=f('M22 28H223V140H22Z',st)+f('M22 112H223V140H22Z',mus)+Array.from({length:7},(_,i)=>p(`M${27+i*28} 119l19 14`,'#9f5e6b',4)).join('')
 +follicle(63,68,31,30)+follicle(174,69,33,30)
 +squam('M22 28H95Q106 29 106 45V76Q112 88 121 77V46Q121 28 132 28H223')+p('M22 28H95Q106 29 106 45V76Q112 88 121 77V46Q121 28 132 28H223',lumen,5);
 for(const [x,y] of [[130,102],[143,98],[153,107],[162,98],[139,109]])v+=e(x,y,8,6,'#f1dfb4',cap);
 v+=p('M145 102Q139 90 120 80',teal,4)+line(115,68,230,18)+t(235,21,'Crypt')+line(150,103,232,91)+t(235,94,'Mucous gland')+line(207,128,233,126)+t(235,129,'Muscle')+t(15,155,'Mucous duct opens toward lingual crypt');
 }
 if(id==='tubal'){
 v=f('M15 30Q66 12 120 24Q152 36 174 70Q207 97 274 85L304 111V143H15Z',st,cap,1.4)
 +f('M15 30Q65 12 120 24Q154 39 174 70Q207 97 274 85L304 111L304 78Q220 52 194 44Q150 5 81 8L15 16Z',lumen,cap,1.3)
 +p('M15 30Q66 12 120 24Q152 36 174 70Q207 97 274 85L304 111',epi,9)
 +follicle(45,56,25,19)+follicle(97,57,23,19)+follicle(145,77,24,21)+dots(92,114,54,19,70,nuc,1.3)
 +line(176,54,189,16)+t(194,18,'Auditory-tube lumen')+line(99,58,26,79)+t(19,90,'Mucosal follicles')+t(15,156,'Regional schematic · variable nodular aggregates');
 }
 if(id==='peyer'){
 v=f('M17 81Q34 76 38 38Q41 18 50 20Q65 22 61 42L56 81Q74 80 80 58Q80 27 91 26Q104 25 104 49L107 81Q142 36 175 36Q209 36 232 81L235 46Q235 22 245 22Q257 22 257 47L258 82Q270 77 278 39Q283 19 291 21Q302 25 298 48L293 81V142H17Z',st,cap,1);
 v+=p('M17 81Q34 76 38 38Q41 18 50 20Q65 22 61 42L56 81Q74 80 80 58Q80 27 91 26Q104 25 104 49L107 81',epi,5)
 +p('M107 81Q142 36 175 36Q209 36 232 81',teal,7)+p('M232 81L235 46Q235 22 245 22Q257 22 257 47L258 82Q270 77 278 39Q283 19 291 21Q302 25 298 48L293 81',epi,5)
 +follicle(150,103,33,29)+follicle(206,104,29,28)+p('M17 120H116M235 120H293',mus,4)
 +line(175,36,175,13)+t(182,16,'FAE dome')+t(22,13,'Villi')+line(147,104,58,129)+t(17,140,'Follicles')+t(15,156,'Follicular dome lies between absorptive villi');
 }
 if(id==='mcell'){
 v=f('M17 48H303V119H17Z',st);
 for(let i=0;i<9;i++){let x=18+i*32;if(i===4)continue;v+=f(`M${x} 48h29v64h-29Z`,epi,cap,1)+e(x+14,93,5,9,'#9b738f');for(let j=0;j<5;j++)v+=p(`M${x+3+j*5} 47v-8`,ink,1.3)}
 v+=f('M146 48Q162 43 178 48V112L169 112Q170 82 162 77Q153 81 155 112H146Z',teal,'#478b84',1.3)+e(163,101,8,8,ly,nuc,1)+e(163,101,5.3,5.3,nuc)+p('M147 43q8 -4 14 0t15 0',teal,2.5)+e(157,23,3,3,orange)+e(168,31,3,3,orange)+e(162,60,3,3,orange)+e(164,72,3,3,orange)+arrow(162,28,162,43,orange)+arrow(162,61,162,86,orange)+arrow(162,113,162,136,orange)+t(15,15,'Luminal material')+line(169,43,201,15)+t(205,18,'Microfold surface')+line(163,101,191,130)+t(196,134,'Immune cell pocket')+t(15,156,'Antigen sampling: lumen to immune interface');
 }
 if(id==='iga'){
 v=f('M18 39H302V124H18Z',st)+Array.from({length:7},(_,i)=>{let x=22+i*40;return f(`M${x} 39h37v70h-37Z`,i===3?teal:epi,cap,1)+e(x+18,91,6,9,'#946e91')}).join('')
 +e(95,132,18,13,orange,cap,1)+e(89,132,6,6,nuc)+dimer(126,126,.75)+dimer(164,113,.75)+dimer(164,82,.75)+dimer(164,57,.75)+dimer(164,20,.85)
 +p('M153 111Q164 119 175 111',ink,2)+p('M152 22Q164 31 176 22',ink,2)+arrow(116,132,146,121,orange)+arrow(164,109,164,93,orange)+arrow(164,71,164,65,orange)+arrow(164,44,164,31,orange)
 +t(12,16,'Lumen')+line(176,22,207,19)+t(211,22,'Secretory IgA')+line(175,110,205,119)+t(210,122,'pIgR binding')+t(20,151,'Plasma cell')+t(178,151,'Basal to apical');
 }
 if(id==='compare'){
 v=e(77,73,60,60,st,cap,2)+e(77,73,22,25,lumen,epi,6);
 for(let i=0;i<7;i++){let a=i*2*Math.PI/7;v+=follicle(77+39*Math.cos(a),73+39*Math.sin(a),13,14)}
 for(let i=0;i<8;i++){let a=i*Math.PI/4;v+=p(`M${77+20*Math.cos(a)} ${73+24*Math.sin(a)}l${8*Math.cos(a)} ${8*Math.sin(a)}`,epi,5)}
 v+=f('M174 28H301V132H174Z',st,cap,2)+follicle(204,72,23,29)+follicle(271,93,28,29)+squam('M174 28H230Q247 27 244 53L241 90Q241 104 251 105')+p('M174 28H230Q247 27 244 53L241 90Q241 104 251 105',lumen,5)+dots(239,76,3,15,7,nuc,1.4)+t(35,145,'Appendix')+t(189,145,'Palatine tonsil')+t(13,12,'Intestinal crypts')+t(190,12,'Squamous crypt');
 }
 const alts={ring:'Four tonsillar groups in sagittal orientation',palatine:'Palatine squamous crypt branching among follicles',crypt:'Lymphocytes within reticulated crypt epithelium',adenoid:'Adenoid folds with ciliated and lymphoepithelial regions',lingual:'Lingual crypt with mucous gland duct and muscle',tubal:'Variable lymphoid aggregates near auditory tube',peyer:'Peyer patch follicular dome with adjacent villi',mcell:'M-cell apical to basal antigen transfer and immune pocket',iga:'Dimeric IgA from plasma cell transported to lumen by epithelial receptor',compare:'Appendix with colonic crypts compared with palatine squamous crypt'};
 return `<svg class="epi-graphic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 162" role="img" aria-label="${alts[id]||'Mucosal immune schematic'}"><rect width="320" height="162" rx="8" fill="${bg}"/>${v}</svg>`;
}
