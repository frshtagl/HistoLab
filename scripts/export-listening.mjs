import {listeningLessons,listeningVisuals,sources} from '../content.js';
import {writeFile} from 'node:fs/promises';
const lines=['HISTOLAB — THYROID HISTOLOGY',listeningLessons.length+' guided listening lessons, '+listeningLessons.reduce((s,l)=>s+l.parts.length,0)+' sections','Original educational transcripts • synchronized visual notes • source links included',''];
for(const l of listeningLessons){
 lines.push(l.title,l.tag,'');
 for(const [i,[title,body]] of l.parts.entries()){lines.push(title,body,'Visual companion: '+listeningVisuals[l.id][i][2],'')}
 lines.push('Sources:',...l.sources.map(id=>{const [_,title,url]=sources.find(s=>s[0]===id);return title+' — '+url}),'','');
}
await writeFile(new URL('../resources/thyroid-listening-transcripts.txt',import.meta.url),lines.join('\n'));
