'use strict';
/* Shared model: no writes to any of the seven lesson keys. */
window.Major4=(()=>{
  const KEY='mathkoni.grade3.unit4.exam.v1',SIGNAL='mathkoni.progress.restore.v1',TOTAL=50,PASS=40,MAX_NOTES=240;
  const units=[["math_step_grade3_4_1_v1","이차함수의 뜻","4-1_이차함수의_뜻_최종확정.html","20261226-u4-r2",6],["math_step_grade3_4_2_v1","이차함수 y=x², y=−x²의 그래프","4-2_이차함수_y=x²와_y=-x²의_그래프_최종확정.html","20261226-u4-r2",5],["math_step_grade3_4_3_v1","이차함수 y=ax²의 그래프","4-3_이차함수_y=ax²의_그래프_최종확정.html","20261226-u4-r2",6],["math_step_grade3_4_4_v1","이차함수 y=ax²+q의 그래프","4-4_이차함수_y=ax²+q의_그래프_최종확정.html","20261226-u4-r2",6],["math_step_grade3_4_5_v1","이차함수 y=a(x−p)²의 그래프","4-5_이차함수_y=a(x-p)²의_그래프_최종확정.html","20261226-u4-r2",6],["math_step_grade3_4_6_v1","이차함수 y=a(x−p)²+q의 그래프","4-6_이차함수_y=a(x-p)²+q의_그래프_최종확정.html","20261226-u4-r2",7],["math_step_grade3_4_7_v1","이차함수 y=ax²+bx+c의 그래프","4-7_이차함수_y=ax²+bx+c의_그래프_최종확정.html","20261226-u4-r2",7],["math_step_grade3_4_8_v1","이차함수의 최댓값과 최솟값","4-8_이차함수의_최댓값과_최솟값_최종확정.html","20261226-u4-r2",7]];
  const blank=()=>({version:1,unitId:'grade3-unit4',attempts:0,bestCorrect:0,lastCorrect:0,active:null,last:null,notes:[]});
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const str=(x,max)=>typeof x==='string'&&x.length>0&&x.length<=max;
  const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
  const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
  const percent=n=>Math.round(n/TOTAL*100);
  const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect>=PASS);
  // No HTML in persisted questions; graph specifications use a bounded numeric grammar.
  const safe=(x,max)=>str(x,max)&&!/<\s*\/?\s*(?:script|iframe|object|embed|link|meta|base|form|input|button|textarea|foreignObject|style)\b|\bon[a-z]+\s*=|javascript\s*:/i.test(x)&&(x.match(/[{}()]/g)||[]).length<=100;
  const valueKey=v=>v.replace(/\s+/g,'').replace(/−/g,'-');
  function graph(s){
   if(!s.startsWith('G|'))return true;
   if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return false;
   const [a,p,q,x]=s.split('|').slice(1);return +a!==0&&Math.abs(+a)<=3&&Math.abs(+p)<=6&&Math.abs(+q)<=8&&(x===''||Math.abs(+x)<=10);
  }
  function questionId(u,t,p,e,c){let h=0xcbf29ce484222325n;for(const ch of JSON.stringify([p,e,c])){h^=BigInt(ch.codePointAt(0));h=BigInt.asUintN(64,h*0x100000001b3n)}return u+'-'+t+'-'+h.toString(16).padStart(16,'0')}
  function question(q){
    if(!exact(q,['unit','type','id','name','prompt','expr','textExpr','choices','correct','explain','visual']))return false;
    if(!int(q.unit,8)||q.unit<1||!int(q.type,units[q.unit-1][4])||q.type<1||!safe(q.name,120)||!safe(q.prompt,400)||!safe(q.expr,700)||!graph(q.expr)||typeof q.textExpr!=='boolean'||!safe(q.correct,160)||!safe(q.explain,2500)||!Array.isArray(q.choices)||q.choices.length!==(q.type===units[q.unit-1][4]?2:4)||!q.choices.every(v=>safe(v,160))||new Set(q.choices.map(valueKey)).size!==q.choices.length||!q.choices.includes(q.correct)||q.visual!==null)return false;
    if(q.type===units[q.unit-1][4]&&!(q.choices.includes('O')&&q.choices.includes('X')))return false;
    return q.id===questionId(q.unit,q.type,q.prompt,q.expr,q.correct);
  }
  function exam(e,finished){
    if(!exact(e,['questions','answers','index','startedAt','finishedAt'])||!Array.isArray(e.questions)||e.questions.length!==TOTAL||!Array.isArray(e.answers)||e.answers.length!==TOTAL||!int(e.index,TOTAL-1)||!int(e.startedAt)||!(finished?int(e.finishedAt)&&e.finishedAt>=e.startedAt:e.finishedAt===null))return false;
    const seen=new Set();
    for(let i=0;i<TOTAL;i++){
      const q=e.questions[i],a=e.answers[i];if(!question(q)||seen.has(q.unit+':'+q.type)||!(a===null&&!finished||q.choices.includes(a)))return false;
      seen.add(q.unit+':'+q.type);
    }
    return seen.size===TOTAL;
  }
  function valid(d){
    if(!exact(d,['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'])||d.version!==1||d.unitId!=='grade3-unit4'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
    if(d.attempts===0){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length!==0)return false}
    else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect||(d.attempts===1&&d.bestCorrect!==d.lastCorrect))return false;
    const seen=new Set();
    return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q)||!n.q.choices.includes(n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
  }
  function read(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);if(!valid(d))throw Error('4단원 종합시험 기록 형식을 확인할 수 없습니다. 기존 기록은 변경하지 않았습니다.');
    return d;
  }
// Shared version-7 quadratic-unit record validation (lesson and site progress).
function validQuadraticRecord(o,n,unitId){
 const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 const num=(v,max=100000000)=>Number.isInteger(v)&&v>=0&&v<=max;
 const score=v=>num(v,100)&&v%10===0;
 const keyOK=k=>/^[1-7]$/.test(k)&&+k<=n;
 const text=(v,max)=>typeof v==='string'&&v.length<=max&&!/<\s*\/?\s*(?:script|iframe|object|embed|link|meta|base|form|input|button|textarea|foreignObject|style)\b|\bon[a-z]+\s*=|javascript\s*:/i.test(v);
 const causes=['calc','concept','shape','axis','vertex','shift','graph','square'];
 const valueKey=v=>v.replace(/\s+/g,'').replace(/−/g,'-');
 function question(q){
  if(!obj(q)||!num(q.type,n)||q.type<1||![1,2,3].includes(q.level)||!text(q.prompt,300)||!text(q.expr,400)||!text(q.correct,160)||!text(q.hint,1000)||!text(q.explain,1600)||!Array.isArray(q.choices)||q.choices.length!==(q.type===n?2:4)||!q.choices.every(v=>text(v,160))||new Set(q.choices.map(valueKey)).size!==q.choices.length||!q.choices.includes(q.correct))return false;
  if(q.type===n&&!(q.choices.includes('O')&&q.choices.includes('X')))return false;
  if(q.expr.startsWith('G|')){
   if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(q.expr))return false;
   const [a,p,y,x]=q.expr.split('|').slice(1);
   if(+a===0||Math.abs(+a)>3||Math.abs(+p)>6||Math.abs(+y)>8||(x!==''&&Math.abs(+x)>10))return false;
  }
  if([q.expr,q.correct,q.hint,q.explain,...q.choices].some(x=>(x.match(/[{}()]/g)||[]).length>100))return false;
  if(q.key!==undefined&&q.key!==q.type+'|'+q.prompt+'|'+q.expr)return false;
  if(q.reasons!==undefined&&(!obj(q.reasons)||Object.entries(q.reasons).some(([k,v])=>!q.choices.includes(k)||k===q.correct||!causes.includes(v))))return false;
  return true;
 }
 if(!obj(o)||!obj(o.stats)||!obj(o.notebook)||!obj(o.examRecord))return false;
 for(const [id,v] of Object.entries(o.stats)){
  if(!keyOK(id)||!obj(v)||!num(v.attempt)||!num(v.correct,v.attempt)||!num(v.rounds,Math.floor(v.attempt/10))||!score(v.best)||(!v.rounds&&v.best!==0)||!obj(v.errors)||!obj(v.checks))return false;
  // Every completed ten-question round is bounded by its recorded best.
  if(v.rounds&&(v.correct<v.best/10||v.attempt-v.correct<v.rounds*(10-v.best/10)))return false;
  if(Object.entries(v.errors).some(([k,z])=>!causes.includes(k)||!num(z))||Object.values(v.errors).reduce((a,b)=>a+b,0)>v.attempt-v.correct)return false;
  if(v.checkAttempt!==undefined&&!num(v.checkAttempt,v.attempt))return false;
  if(v.checkCorrect!==undefined&&!num(v.checkCorrect,Math.min(v.checkAttempt||0,v.correct)))return false;
  for(const [k,c] of Object.entries(v.checks)){
   if(k!=='1'||!obj(c)||!num(c.rounds,v.rounds)||!score(c.best)||!score(c.last)||c.last>c.best||c.best>v.best||!num(c.streak,Math.min(2,c.rounds))||typeof c.mastered!=='boolean')return false;
   if(!c.rounds&&(c.best||c.last||c.streak||c.mastered))return false;
   if(c.rounds===1&&(c.best!==c.last||c.mastered))return false;
   if(c.rounds&&((c.last>=90)!==(c.streak>0)))return false;
   if((c.mastered&&(c.rounds<2||c.best<90))||(c.streak===2&&!c.mastered))return false;
   if(c.rounds&&(v.correct<c.best/10||v.correct<c.streak*9||v.attempt-v.correct<c.rounds*(10-c.best/10)))return false;
   if(c.mastered&&v.correct<18)return false;
  }
 }
 const r=o.examRecord,eSize=n*2;
 if(r.unitId!==unitId||!num(r.attempts)||!num(r.bestCorrect,eSize)||!num(r.lastCorrect,r.bestCorrect)||(!r.attempts&&(r.bestCorrect||r.lastCorrect))||(r.attempts===1&&r.bestCorrect!==r.lastCorrect))return false;
 if(r.attempts&&!Array.from({length:n},(_,i)=>o.stats[i+1]).every(v=>v&&v.rounds>0&&v.best>=90))return false;
 for(const [k,v] of Object.entries(o.notebook)){
  if(!obj(v)||!question(v.q)||k!==JSON.stringify([v.q.type,v.q.prompt,v.q.expr,v.q.correct])||!v.q.choices.includes(v.lastSelected)||v.lastSelected===v.q.correct||!num(v.wrongCount)||v.wrongCount<1||!num(v.reviewStreak,2)||!Number.isFinite(v.updated)||v.updated<0||!['practice','exam','notebook','check'].includes(v.lastSource))return false;
 }
 function exam(e,completeOnly=false){
  if(!obj(e)||!text(e.id,180)||!e.id||!Array.isArray(e.questions)||e.questions.length!==eSize||!Array.isArray(e.answers)||e.answers.length!==eSize||!num(e.index,eSize-1)||typeof e.finished!=='boolean'||(completeOnly&&!e.finished)||!Number.isFinite(e.startedAt)||e.startedAt<0)return false;
  const ids=new Set(),keys=new Set(),dist=Array(n).fill(0);
  for(let i=0;i<eSize;i++){
   const q=e.questions[i],a=e.answers[i];
   if(!question(q)||q.level!==1||!text(q.id,180)||!q.id||ids.has(q.id)||keys.has(q.type+'|'+q.prompt+'|'+q.expr)||(a!==null&&!q.choices.includes(a))||(e.finished&&a===null))return false;
   ids.add(q.id);keys.add(q.type+'|'+q.prompt+'|'+q.expr);dist[q.type-1]++;
  }
  if(!dist.every(v=>v===2)||!num(e.scoreCount,eSize))return false;
  if(e.finished)return r.attempts>0&&Number.isFinite(e.finishedAt)&&e.finishedAt>=e.startedAt&&e.scoreCount===e.questions.filter((q,i)=>q.correct===e.answers[i]).length&&e.scoreCount===r.lastCorrect;
  return e.scoreCount===0&&Array.from({length:n},(_,i)=>o.stats[i+1]).every(v=>v&&v.rounds>0&&v.best>=90);
 }
 if(o.exam!=null&&!exam(o.exam))return false;
 if(o.lastExam!=null&&(!exam(o.lastExam,true)||(o.exam&&o.exam.finished)))return false;
 if(o.session!=null){
  const s=o.session;
  if(!obj(s)||!question(s.q)||!num(s.attempt,10)||!num(s.correct,s.attempt)||!num(s.limit,10)||s.limit<1||s.attempt>s.limit||typeof s.finished!=='boolean'||(s.finished&&s.attempt!==s.limit)||!num(s.topic,n+1)||s.topic<1||s.difficulty!==1||!Array.isArray(s.seen)||!Array.isArray(s.reviewTypes)||!obj(s.counts)||!obj(s.errors)||!obj(s.wrong)||(s.selected!==null&&!s.q.choices.includes(s.selected)))return false;
 }
 return true;
}

  const validLesson=(x,n,id)=>obj(x)&&x.version===7&&validQuadraticRecord(x,n,id);
  function prerequisites(){
    return units.map((u,i)=>{
      try{const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,size=u[4]*2;return validLesson(d,u[4],'grade3-4-'+(i+1))&&r.attempts>0&&r.bestCorrect*5>=size*4}catch{return false}
    });
  }
  const href=(i,prefix='learn/')=>prefix+encodeURIComponent(units[i][2])+'?v='+units[i][3];
  return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,prerequisites,href,questionId,validLesson});
})();
