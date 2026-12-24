// Keep the original numeric recall indices stable; schedule remains local date timestamps.
export const recallTopics=[
 {id:'structure',title:'Microarchitecture & identification',ids:[0,1,2,3,4,9,14,18,19,20,25,26,28,31,34],href:'#slide/em-atlas',link:'Microscopy and evidence',sources:['leeds','guide','cap-ihc','guide-em-263']},
 {id:'function',title:'Structure–function & biosynthesis',ids:[5,6,7,8,17,27,29,30,33],href:'#listen/dyshormonogenesis/0',link:'Synthetic defects listening lesson',sources:['endotext','dh-er','dh-nis','dh-tpo']},
 {id:'clinical',title:'Clinical histology & interpretation',ids:[10,11,12,13,15,24,32],href:'#slide/interface-lab',link:'Clinical interface lab',sources:['graves','hashimoto','medullary','cap-thyroid','dh-pitfalls']},
 {id:'development',title:'Developmental histology',ids:[16,21,22,23],href:'#slide/3d/fetal',link:'Three developmental stages',sources:['development','c-origin','fetal-ultrastructure']}
];
const day=86400000;
export function validDue(value){return Number.isFinite(value)&&value>0?value:0}
export function recallStats(cards,times={},now=Date.now(),ids=cards.map((_,i)=>i)){
 const stats={total:ids.length,new:0,overdue:0,due:0,next24:0,next7:0,later:0,nextAt:null};
 for(const id of ids){const t=validDue(times[id]);if(!t){stats.new++;stats.due++}else if(t<=now){stats.overdue++;stats.due++}else{if(stats.nextAt===null||t<stats.nextAt)stats.nextAt=t;if(t<=now+day)stats.next24++;else if(t<=now+7*day)stats.next7++;else stats.later++}}
 return stats;
}
export function recallQueue(cards,times={},topic='all',mode='due',limit=10,now=Date.now()){
 const ids=topic==='all'?cards.map((_,i)=>i):recallTopics.find(t=>t.id===topic)?.ids||[];
 const selected=ids.filter(i=>cards[i]&&(mode==='practice'||validDue(times[i])<=now));
 selected.sort((a,b)=>{const x=validDue(times[a]),y=validDue(times[b]);return (x===0?now:x)-(y===0?now:y)||a-b});
 return selected.slice(0,limit==='all'?selected.length:Math.max(0,Number(limit)||0));
}
export function recallNext(now,minutes){if(![10,1440,4320].includes(minutes))throw Error('Unknown interval');return now+minutes*60000}
export function recallTopicFor(id){return recallTopics.find(t=>t.ids.includes(id))}
