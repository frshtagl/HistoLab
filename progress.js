// Stable per-question tracking. Only learner actions mutate the caller's local state.
export function recordAttempt(progress,id,correct,now=Date.now()){
 const prior=progress[id]||{};progress[id]={...prior,attempts:(prior.attempts||0)+1,correct:(prior.correct||0)+(correct?1:0),lastCorrect:!!correct,lastAt:now};return progress[id]
}
export function toggleBookmark(progress,id){
 const prior=progress[id]||{};progress[id]={...prior,bookmarked:!prior.bookmarked};return progress[id].bookmarked
}
export function reviewBank(questions,progress,kind='all'){
 return questions.filter(q=>{const p=progress[q[0]]||{};return kind==='missed'?p.lastCorrect===false:kind==='bookmarked'?!!p.bookmarked:p.lastCorrect===false||!!p.bookmarked})
}
export function summarize(questions,progress){
 const rows=questions.map(q=>progress[q[0]]||{});return {total:rows.length,attempted:rows.filter(p=>p.attempts>0).length,latestCorrect:rows.filter(p=>p.lastCorrect===true).length,missed:rows.filter(p=>p.lastCorrect===false).length,bookmarked:rows.filter(p=>p.bookmarked).length,review:rows.filter(p=>p.lastCorrect===false||p.bookmarked).length}
}

// Exam drafts store stable IDs and original option indices, not copied questions.
// A Fisher–Yates shuffle allows reproducible deterministic tests.
export function shuffled(items,random=Math.random){
 const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
export const examQuota={structure:8,function:6,clinical:6};
export function createExam(sets,random=Math.random,now=Date.now()){
 let items=[];
 for(const [topic,count] of Object.entries(examQuota)){
  const bank=sets.find(s=>s.id===topic)?.questions||[];
  if(bank.length<count)throw Error('Insufficient questions for '+topic);
  items.push(...shuffled(bank,random).slice(0,count).map(q=>({id:q[0],topic,order:shuffled([0,1,2,3],random)})));
 }
 return {v:1,started:now,items:shuffled(items,random),answers:{},flags:[],current:0};
}
export function validExam(exam,sets){
 if(!exam||exam.v!==1||!Array.isArray(exam.items)||exam.items.length!==20||!exam.answers||typeof exam.answers!=='object'||Array.isArray(exam.answers)||!Array.isArray(exam.flags)||!Number.isInteger(exam.current)||exam.current<0||exam.current>=20)return false;
 const ids=new Set(exam.items.map(i=>i?.id));if(ids.size!==20)return false;
 for(const [topic,count] of Object.entries(examQuota)){
  const available=new Set((sets.find(s=>s.id===topic)?.questions||[]).map(q=>q[0]));
  const matching=exam.items.filter(i=>i?.topic===topic);
  if(matching.length!==count||matching.some(i=>!available.has(i.id)||!Array.isArray(i.order)||i.order.length!==4||[0,1,2,3].some(n=>!i.order.includes(n))))return false;
 }
 return Object.entries(exam.answers).every(([id,value])=>ids.has(id)&&Number.isInteger(value)&&value>=0&&value<4)&&exam.flags.every(id=>ids.has(id))&&new Set(exam.flags).size===exam.flags.length;
}
export function examSummary(exam,questions){
 if(!exam||!Array.isArray(exam.items))throw Error('Invalid exam');
 const byId=new Map(questions.map(q=>[q[0],q]));let correct=0,answered=0;
 const rows=exam.items.map(item=>{
  const q=byId.get(item.id);if(!q)throw Error('Question no longer exists');
  const answer=exam.answers[item.id]??null;
  const outcome=answer===null?'blank':answer===q[3]?'correct':'incorrect';
  if(outcome!=='blank')answered++;if(outcome==='correct')correct++;
  return {...item,q,answer,outcome};
 });
 const topics=Object.keys(examQuota).map(id=>{const items=rows.filter(r=>r.topic===id);return {id,total:items.length,correct:items.filter(r=>r.outcome==='correct').length,answered:items.filter(r=>r.outcome!=='blank').length}});
 return {correct,answered,blank:rows.length-answered,total:rows.length,percent:Math.round(correct/rows.length*100),rows,topics};
}

// Each case stores only response indices under a stable case ID; no narrative/user data.
export function validCaseDraft(d,caseData){
 return !!d&&Array.isArray(d.answers)&&d.answers.length<=caseData.stages.length&&d.answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<caseData.stages[i].options.length);
}
export function scoreCase(d,caseData){
 if(!validCaseDraft(d,caseData))return 0;
 return d.answers.reduce((n,a,i)=>n+Number(a===caseData.stages[i].correct),0);
}

// Portable, versioned study backups. Accept only known IDs and primitive data.
// Explicit replacement rather than an ambiguous merge: attempt totals and drafts
// must never be double-counted. Nothing here accesses the network or storage.
export const backupLimit=256*1024;
const fail=()=>{throw Error('This file is not a valid HistoLab study backup.')};
const obj=v=>{if(!v||typeof v!=='object'||Array.isArray(v)||Object.getPrototypeOf(v)!==Object.prototype)fail();return v};
const keys=(v,allowed)=>{obj(v);if(Object.keys(v).some(k=>!allowed.includes(k)))fail();return v};
const integer=(v,min=0,max=1e9)=>{if(!Number.isSafeInteger(v)||v<min||v>max)fail();return v};
const timestamp=v=>integer(v,0,8640000000000000);
const bool=v=>{if(typeof v!=='boolean')fail();return v};
const one=(v,ids)=>{if(!ids.includes(v))fail();return v};
const list=(v,ids)=>{if(!Array.isArray(v)||v.length>ids.length||new Set(v).size!==v.length)fail();return v.map(x=>one(x,ids))};
const dictionary=(v,ids,parse)=>{obj(v);return Object.fromEntries(Object.entries(v).map(([k,value])=>[one(k,ids),parse(value,k)]))};
const optional=(src,key,parse,out)=>{if(Object.hasOwn(src,key))out[key]=parse(src[key])};

export function validateStudyState(input,c){
 const src=keys(input,['done','recall','best','questionProgress','unitsReviewed','theme','mapsDone','diagramsReviewed','caseDrafts','casesCompleted','topicBest','examDraft','lastExam','mockBest','practicalBest','listenRate','listenReviewed','slideChallengeBest','atlasProgress']);
 const out={done:[],recall:{},best:0,questionProgress:{},unitsReviewed:[]};
 const ids=rows=>rows.map(row=>row.id);
 for(const [key,values] of [['done',['learn','slide','mind','quiz','recall','listen','tutor']],['unitsReviewed',ids(c.courseUnits)],['mapsDone',ids(c.maps)],['diagramsReviewed',ids(c.diagramAtlas)],['listenReviewed',ids(c.listeningLessons)]])optional(src,key,v=>list(v,values),out);
 for(const [key,max] of [['best',100],['mockBest',20],['practicalBest',c.practicalStations.length*3],['slideChallengeBest',c.slideChallenges.length]])optional(src,key,v=>integer(v,0,max),out);
 optional(src,'theme',v=>one(v,['light','dark']),out);
 optional(src,'listenRate',v=>one(v,[0.75,1,1.25]),out);
 optional(src,'recall',v=>dictionary(v,c.recall.map((_,i)=>String(i)),timestamp),out);
 optional(src,'topicBest',v=>dictionary(v,ids(c.questionSets),x=>integer(x,0,100)),out);
 optional(src,'questionProgress',v=>dictionary(v,c.questions.map(q=>q[0]),p=>{
  keys(p,['attempts','correct','lastCorrect','lastAt','bookmarked']);let row={};
  optional(p,'bookmarked',bool,row);
  if(Object.hasOwn(p,'attempts')){
   row.attempts=integer(p.attempts,1);row.correct=integer(p.correct,0,row.attempts);row.lastCorrect=bool(p.lastCorrect);row.lastAt=timestamp(p.lastAt);
   if((row.lastCorrect&&row.correct===0)||(!row.lastCorrect&&row.correct===row.attempts))fail();
  }else if(['correct','lastCorrect','lastAt'].some(k=>Object.hasOwn(p,k)))fail();
  return row;
 }),out);
 optional(src,'atlasProgress',v=>dictionary(v,ids(c.atlasModules||[]),(r,id)=>{
  keys(r,['reviewed','attempts','best','last']);const m=c.atlasModules.find(x=>x.id===id);
  return {reviewed:list(r.reviewed,m.patterns.map(p=>p.id)),attempts:integer(r.attempts),best:integer(r.best,0,m.questions.length),last:integer(r.last,0,r.best)};
 }),out);
 optional(src,'caseDrafts',v=>dictionary(v,ids(c.clinicalCases),(d,id)=>{
  keys(d,['answers']);if(!validCaseDraft(d,c.clinicalCases.find(x=>x.id===id)))fail();return {answers:[...d.answers]};
 }),out);
 optional(src,'casesCompleted',v=>dictionary(v,ids(c.clinicalCases),(d,id)=>{
  keys(d,['best','last','attempts']);const max=c.clinicalCases.find(x=>x.id===id).stages.length;
  return {best:integer(d.best,0,max),last:integer(d.last,0,d.best),attempts:integer(d.attempts,1)};
 }),out);
 const exam=e=>{
  keys(e,['v','started','items','answers','flags','current']);
  if(!validExam(e,c.questionSets))fail();
  e.items.forEach(i=>keys(i,['id','topic','order']));
  return {v:1,started:timestamp(e.started),items:e.items.map(i=>({id:i.id,topic:i.topic,order:[...i.order]})),answers:Object.fromEntries(Object.entries(e.answers)),flags:[...e.flags],current:e.current};
 };
 optional(src,'examDraft',exam,out);
 optional(src,'lastExam',v=>{keys(v,['exam','submitted']);return {exam:exam(v.exam),submitted:timestamp(v.submitted)}},out);
 return out;
}
export function makeStudyBackup(state,c,now=Date.now()){
 return {format:'histolab-study-progress',version:1,exportedAt:timestamp(now),study:validateStudyState(state,c)};
}
export function parseStudyBackup(text,c){
 if(typeof text!=='string'||new TextEncoder().encode(text).length>backupLimit)fail();
 let data;try{data=JSON.parse(text)}catch{fail()}
 keys(data,['format','version','exportedAt','study']);
 if(data.format!=='histolab-study-progress'||data.version!==1)fail();
 return {format:data.format,version:1,exportedAt:timestamp(data.exportedAt),study:validateStudyState(data.study,c)};
}
export function studyOverview(state,c,now=Date.now()){
 return {...(c.atlasModules?{atlas:c.atlasModules.map(m=>({title:m.title,reviewed:state.atlasProgress?.[m.id]?.reviewed?.length||0,total:m.patterns.length,best:state.atlasProgress?.[m.id]?.best||0,questions:m.questions.length}))}:{}),units:state.unitsReviewed?.length||0,questions:summarize(c.questions,state.questionProgress||{}).attempted,bookmarks:summarize(c.questions,state.questionProgress||{}).bookmarked,recalls:c.recall.filter((_,i)=>(state.recall?.[i]||0)>now).length,maps:(state.mapsDone?.length||0)+(state.diagramsReviewed?.length||0),listening:state.listenReviewed?.length||0,cases:Object.keys(state.casesCompleted||{}).length,caseDrafts:Object.keys(state.caseDrafts||{}).length,examDraft:!!state.examDraft,best:state.best||0,mockBest:state.mockBest||0,practicalBest:state.practicalBest||0,slideBest:state.slideChallengeBest||0};
}
