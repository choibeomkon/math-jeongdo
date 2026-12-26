'use strict';
/* Shared model: no writes to any of the four lesson keys. */
window.Major7=(()=>{
  const KEY='mathkoni.grade3.unit7.exam.v1',SIGNAL='mathkoni.progress.restore.v1',TOTAL=29,PASS=24,MAX_NOTES=240;
  const units=[["math_step_g3_7_1_dispersion_2022_v2", "산포도와 편차", "7-1_산포도_2022개정_최종확정.html", "24", 5], ["math_step_g3_7_2_variance_2022_v2", "분산과 표준편차", "7-2_분산과_표준편차_2022개정_최종확정.html", "24", 8], ["math_step_g3_7_3_boxplot_2022_v2", "사분위수와 상자그림", "7-3_사분위수와_상자그림_2022개정_최종확정.html", "24", 9], ["math_step_g3_7_4_scatter_2022_v2", "산점도와 상관관계", "7-4_산점도와_상관관계_2022개정_최종확정.html", "24", 7]];
  const blank=()=>({version:1,unitId:'grade3-unit7',attempts:0,bestCorrect:0,lastCorrect:0,active:null,last:null,notes:[]});
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const str=(x,max)=>typeof x==='string'&&x.length>0&&x.length<=max;
  const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
  const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
  const percent=n=>Math.round(n/TOTAL*100);
  const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect>=PASS);
  function question(q){
    if(!exact(q,['unit','type','id','name','prompt','expr','textExpr','choices','correct','explain','visual']))return false;
    if(!int(q.unit,4)||q.unit<1||!int(q.type,units[q.unit-1][4])||q.type<1||typeof q.id!=='string'||q.visual!==null)return false;
    const id=q.id.match(/^(\d+)-(\d+)-(\d+)$/);if(!id||+id[1]!==q.unit||+id[2]!==q.type||!int(+id[3],4294967295))return false;
    const b=window.Major7Bank?.[q.unit-1];if(!b)return false;
    try{
      const c=b.recreate(q.type,+id[3]),t=b.topics[q.type-1];
      if(!c||q.name!==t.title)return false;
      return ['prompt','expr','textExpr','correct','explain'].every(k=>q[k]===c[k])&&
        Array.isArray(q.choices)&&q.choices.length===c.choices.length&&new Set(q.choices).size===q.choices.length&&c.choices.every(v=>q.choices.includes(v));
    }catch{return false}
  }
  function exam(e,finished){
    if(!exact(e,e&&Object.hasOwn(e,'drawings')?['questions','answers','index','startedAt','finishedAt','drawings']:['questions','answers','index','startedAt','finishedAt'])||!Array.isArray(e.questions)||e.questions.length!==TOTAL||!Array.isArray(e.answers)||e.answers.length!==TOTAL||!int(e.index,TOTAL-1)||!int(e.startedAt)||!(finished?int(e.finishedAt)&&e.finishedAt>=e.startedAt:e.finishedAt===null))return false;
    const seen=new Set();
    for(let i=0;i<TOTAL;i++){
      const q=e.questions[i],a=e.answers[i];if(!question(q)||seen.has(q.unit+':'+q.type)||!(a===null&&!finished||(BoxTask.drawing(q)?BoxTask:Scatter).accepts(q,a)))return false;
      seen.add(q.unit+':'+q.type);
    }
    return seen.size===TOTAL&&BoxTask.drafts(e,Scatter);
  }
  function valid(d){
    if(!exact(d,['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'])||d.version!==1||d.unitId!=='grade3-unit7'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
    if(d.attempts===0){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length!==0)return false}
    else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect||(d.attempts===1&&d.bestCorrect!==d.lastCorrect))return false;
    const seen=new Set();
    return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q)||!(BoxTask.drawing(n.q)?BoxTask:Scatter).accepts(n.q,n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
  }
  function read(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);if(!valid(d))throw Error('7단원 종합시험 기록 형식을 확인할 수 없습니다. 기존 기록은 변경하지 않았습니다.');
    return d;
  }
  function readSummary(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);
    if(!obj(d)||d.version!==1||d.unitId!=='grade3-unit7'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||obj(d.active)))throw Error('invalid record');
    return d;
  }
  function prerequisites(){
    return units.map((u,i)=>{
      try{const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,size=u[4]*2;
      return !!(window.Major7Bank?.[i]?.validLesson(d)&&r.attempts>0&&r.bestCorrect*5>=size*4)}catch{return false}
    });
  }
  const href=(i,prefix='learn/')=>prefix+units[i][2]+'?v='+units[i][3];
  return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,readSummary,prerequisites,href});
})();
