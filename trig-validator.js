'use strict';
window.TrigValidator=(()=>{
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);const arr=Array.isArray;
  function safeTree(value) {
    let n=0; const walk=(x,d)=>{
      if(++n>750000||d>50) return false;
      if(x===null||typeof x==='boolean')return true;
      if(typeof x==='number')return Number.isFinite(x)&&Math.abs(x)<=Number.MAX_SAFE_INTEGER;
      if(typeof x==='string')return x.length<=150000&&!/<\s*\/?\s*(?:script|iframe|object|embed|link|meta|base|form|input|button|textarea|foreignObject|style)\b|\bon[a-z]+\s*=|javascript\s*:/i.test(x);
      if(typeof x!=='object')return false;
      return Object.keys(x).every(k=>!['__proto__','constructor','prototype'].includes(k)&&walk(x[k],d+1));
    }; return walk(value,0);
  }
// Cross-field consistency checks shared by the lesson and site backup.
function trigStatsValid(stats,record,unitId,n,causeOK){
 const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
 const max=100000000,size=n*2;
 if(!plain(stats)||!plain(record)||record.unitId!==unitId||!int(record.attempts,0,max)||!int(record.bestCorrect,0,size)||!int(record.lastCorrect,0,record.bestCorrect)||
    (!record.attempts&&(record.bestCorrect||record.lastCorrect))||(record.attempts===1&&record.bestCorrect!==record.lastCorrect))return false;
 for(const [id,x] of Object.entries(stats)){
  if(!int(+id,1,n)||String(+id)!==id||!plain(x)||!int(x.attempt,0,max)||!int(x.correct,0,x.attempt)||!int(x.rounds,0,Math.floor(x.attempt/10))||!int(x.best,0,100)||x.best%10||(!x.rounds&&x.best)||!plain(x.checks)||!plain(x.errors))return false;
  const b=x.best/10;
  if(x.rounds&&(x.correct<b||x.correct>x.rounds*b+x.attempt-x.rounds*10))return false;
  if(!int(x.checkAttempt,0,x.attempt)||!int(x.checkCorrect,0,Math.min(x.correct,x.checkAttempt))||!int(x.level,1,3)||!int(x.run,-2,3))return false;
  let errors=0;
  for(const [cause,count] of Object.entries(x.errors)){if(!causeOK(cause)||!int(count,0,x.attempt-x.correct))return false;errors+=count}
  if(errors!==x.attempt-x.correct)return false;
  for(const [lev,c] of Object.entries(x.checks)){
   if(lev!=='1'||!plain(c)||!int(c.rounds,0,x.rounds)||!int(c.best,0,x.best)||!int(c.last,0,c.best)||c.last%10||c.best%10||!int(c.streak,0,Math.min(2,c.rounds))||typeof c.mastered!=='boolean')return false;
   if((!c.rounds&&(c.best||c.last||c.streak||c.mastered))||(c.rounds===1&&c.best!==c.last)||
      (c.rounds&&((c.last>=90)!==(c.streak>0)))||(c.mastered&&(c.rounds<2||c.best<90))||(c.streak===2&&!c.mastered)||
      (c.rounds===x.rounds&&c.rounds&&c.best!==x.best))return false;
   if(c.rounds&&(x.correct<c.best/10||x.correct<c.streak*9||x.correct>c.rounds*(c.best/10)+x.attempt-c.rounds*10))return false;
  }
 }
 return true;
}
function trigSessionValid(s,n,notes,questionOK,causeOK){
 const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
 if(!plain(s)||s.assessment!==false||s.difficulty!==1||!int(s.topic,1,n+1)||!int(s.limit,1,10)||!int(s.attempt,0,s.limit)||!int(s.correct,0,s.attempt)||!questionOK(s.q)||
   (s.selected!==null&&!s.q.choices.includes(s.selected))||typeof s.finished!=='boolean'||(s.finished&&s.attempt!==s.limit)||
   (s.selected===null&&s.attempt===s.limit)||(s.selected!==null&&!s.attempt)||
   !Array.isArray(s.retry)||!Array.isArray(s.reviewTypes)||!Array.isArray(s.seen)||!plain(s.counts)||!plain(s.wrong)||!plain(s.errors)||!int(s.hintCount,0,s.attempt))return false;
 if(['hint','hintUsed','logged','review','notebookReview','masteryEvaluated'].some(k=>s[k]!==undefined&&typeof s[k]!=='boolean'))return false;
 if(s.wrongNoteIds!==undefined&&(!Array.isArray(s.wrongNoteIds)||!s.wrongNoteIds.every(k=>typeof k==='string')))return false;
 const generated=s.attempt+(s.selected===null?1:0);
 const typeMap=x=>Object.entries(x).every(([k,v])=>String(+k)===k&&int(+k,1,n)&&int(v,0,10));
 if(!typeMap(s.counts)||!typeMap(s.wrong)||Object.values(s.counts).reduce((a,b)=>a+b,0)!==generated||
   Object.values(s.wrong).reduce((a,b)=>a+b,0)!==s.attempt-s.correct||
   !Object.entries(s.errors).every(([k,v])=>causeOK(k)&&int(v,0,10))||Object.values(s.errors).reduce((a,b)=>a+b,0)!==s.attempt-s.correct||
   !s.retry.every(t=>int(t,1,n))||!s.reviewTypes.every(t=>int(t,1,n))||!s.seen.every(k=>typeof k==='string'&&k.length<15000))return false;
 if(s.notebookReview)return s.review===true&&Array.isArray(s.noteIds)&&s.noteIds.length===s.limit&&new Set(s.noteIds).size===s.limit&&s.noteIds.every(k=>Object.hasOwn(notes,k))&&s.currentNoteId===s.noteIds[generated-1]&&int(s.resolvedThisRun,0,s.correct);
 return s.limit===10&&s.topic<=n&&s.q.type===s.topic&&s.seen.length===generated&&new Set(s.seen).size===generated&&s.seen.includes(s.q.type+'|'+s.q.prompt+'|'+s.q.expr);
}
function trigExamValid(e,n,questionOK){
 const size=n*2;
 if(!e||typeof e.id!=='string'||!e.id||e.id.length>180||!Array.isArray(e.questions)||e.questions.length!==size||!Array.isArray(e.answers)||e.answers.length!==size||
   typeof e.finished!=='boolean'||!Number.isInteger(e.index)||e.index<0||e.index>=size||!Number.isFinite(e.startedAt)||e.startedAt<0)return false;
 const ids=new Set(),keys=new Set(),counts=Array(n+1).fill(0);
 for(const q of e.questions){if(!questionOK(q)||typeof q.id!=='string'||!q.id||q.id.length>180||ids.has(q.id))return false;const k=q.type+'|'+q.prompt+'|'+q.expr;if(keys.has(k))return false;ids.add(q.id);keys.add(k);counts[q.type]++}
 if(counts.slice(1).some(v=>v!==2)||!e.answers.every((v,i)=>v===null||e.questions[i].choices.includes(v)))return false;
 if(e.finished)return e.answers.every(v=>v!==null)&&e.scoreCount===e.questions.filter((q,i)=>q.correct===e.answers[i]).length&&Number.isFinite(e.finishedAt)&&e.finishedAt>=e.startedAt;
 return e.scoreCount===0;
}
function trigNotesValid(notes,questionOK){
 if(!notes||typeof notes!=='object'||Array.isArray(notes))return false;
 return Object.entries(notes).every(([k,v])=>v&&questionOK(v.q)&&k===JSON.stringify([v.q.type,v.q.prompt,v.q.expr,v.q.correct])&&v.q.choices.includes(v.lastSelected)&&v.lastSelected!==v.q.correct&&Number.isInteger(v.wrongCount)&&v.wrongCount>=1&&v.wrongCount<=100000000&&Number.isInteger(v.reviewStreak)&&v.reviewStreak>=0&&v.reviewStreak<=2&&Number.isFinite(v.updated)&&v.updated>=0&&['practice','exam','notebook','check'].includes(v.lastSource));
}

  // Exact canonical question signatures prevent malformed imported questions.
  // Include original 5-3 hint signatures for compatibility with prior exports.
  const trigSignatures=new Map(window.Major5Bank.map(b=>[
    'grade3-5-'+b.unit,new Set([...b.groups.flatMap(g=>g.questions.map(q=>[g.type,1,q.prompt,q.expr,q.correct,q.hint,q.explain,q.textExpr,q.ox,[...q.choices].sort()])),...b.legacySignatures].map(s=>JSON.stringify(s)))
  ]));
  const trigCauses={"grade3-5-1":["ratio","side","pyth","special","endpoint","table","compare","length","application","area","concept","calc"],"grade3-5-2":["ratio","side","pyth","special","endpoint","table","compare","length","application","area","concept","calc"],"grade3-5-3":["ratio","side","pyth","special","endpoint","table","compare","length","application","area","concept","calc"],"grade3-5-4":["ratio","side","pyth","special","endpoint","table","compare","length","application","area","concept","calc","parallelogram","diagonal_area"]};
  function validTrig(unit,x){
    if(!obj(x)||x.version!==7||!safeTree(x)||x.mode!==10||x.difficulty!==1||x.learning!=='practice')return false;
    const id=unit[4].id,n=unit[4].size/2,allowed=trigSignatures.get(id);
    const qOK=q=>obj(q)&&arr(q.choices)&&q.choices.every(v=>typeof v==='string')&&allowed.has(JSON.stringify([q.type,q.level,q.prompt,q.expr,q.correct,q.hint,q.explain,q.textExpr,q.ox,[...q.choices].sort()]));
    const causeOK=c=>trigCauses[id].includes(c),r=x.examRecord;
    if(!trigStatsValid(x.stats,r,id,n,causeOK)||!trigNotesValid(x.notebook,qOK))return false;
    if(x.session!=null&&!trigSessionValid(x.session,n,x.notebook,qOK,causeOK))return false;
    if(x.exam!=null&&!x.exam.finished&&!Array.from({length:n},(_,i)=>x.stats[i+1]).every(t=>t?.rounds>0&&t.best>=90))return false;
    if(x.exam!=null&&(!trigExamValid(x.exam,n,qOK)||(x.exam.finished&&(!r.attempts||x.exam.scoreCount!==r.lastCorrect))))return false;
    if(x.lastExam!=null&&(!trigExamValid(x.lastExam,n,qOK)||!x.lastExam.finished||!r.attempts||x.lastExam.scoreCount!==r.lastCorrect||x.exam?.finished))return false;
    return true;
  }

return Object.freeze({valid:validTrig});
})();
