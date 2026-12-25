'use strict';
/* Shared model: no writes to any of the four lesson keys. */
window.Major5=(()=>{
  const KEY='mathkoni.grade3.unit5.exam.v1',SIGNAL='mathkoni.progress.restore.v1',TOTAL=25,PASS=20,MAX_NOTES=240;
  const units=[["math_step_grade3_5_1_v1", "삼각비의 뜻", "5-1_삼각비의_뜻_최종확정.html", "20261226-5-final", 7], ["math_step_grade3_5_2_v1", "30°, 45°, 60°의 삼각비의 값", "5-2_30도_45도_60도의_삼각비의_값_최종확정.html", "20261226-5-final", 5], ["math_step_grade3_5_3_v1", "예각의 삼각비의 값", "5-3_예각의_삼각비의_값_최종확정.html", "20261226-5-final", 5], ["math_step_grade3_5_4_v1", "삼각비의 활용", "5-4_삼각비의_활용_최종확정.html", "20261226-5-final", 8]];
  const blank=()=>({version:1,unitId:'grade3-unit5',attempts:0,bestCorrect:0,lastCorrect:0,active:null,last:null,notes:[]});
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const str=(x,max)=>typeof x==='string'&&x.length>0&&x.length<=max;
  const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
  const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
  const percent=n=>Math.round(n/TOTAL*100);
  const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect>=PASS);
  // With the canonical bank loaded, every restored snapshot must match the actual question.
  const canonical=new Map((window.Major5Bank||[]).flatMap(b=>b.groups.flatMap(g=>g.questions.map(q=>[q.id,{...q,unit:b.unit,type:g.type,name:g.name}]))));
  function question(q){
    if(!exact(q,['unit','type','id','name','prompt','expr','textExpr','choices','correct','explain','visual']))return false;
    if(!int(q.unit,4)||q.unit<1||!int(q.type,units[q.unit-1][4])||q.type<1)return false;
    const c=canonical.get(q.id);if(!c)return false;
    return ['unit','type','name','prompt','expr','textExpr','correct','explain'].every(k=>q[k]===c[k])&&
      Array.isArray(q.choices)&&q.choices.length===c.choices.length&&new Set(q.choices).size===q.choices.length&&c.choices.every(v=>q.choices.includes(v))&&JSON.stringify(q.visual)===JSON.stringify(c.visual);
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
    if(!exact(d,['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'])||d.version!==1||d.unitId!=='grade3-unit5'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
    if(d.attempts===0){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length!==0)return false}
    else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect)return false;
    const seen=new Set();
    return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q)||!n.q.choices.includes(n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
  }
  function read(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);if(!valid(d))throw Error('5단원 종합시험 기록 형식을 확인할 수 없습니다. 기존 기록은 변경하지 않았습니다.');
    return d;
  }
  function readSummary(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);
    if(!obj(d)||d.version!==1||d.unitId!=='grade3-unit5'||!int(d.attempts,100000000)||!int(d.bestCorrect,25)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||obj(d.active)))throw Error('invalid record');
    return d;
  }
  function prerequisites(){
    return units.map((u,i)=>{
      try{
        const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,size=u[4]*2;
        return !!(d?.version===7&&r&&r.unitId==='grade3-5-'+(i+1)&&int(r.attempts)&&r.attempts>0&&int(r.bestCorrect,size)&&int(r.lastCorrect,r.bestCorrect)&&r.bestCorrect*5>=size*4);
      }catch{return false}
    });
  }
  const href=(i,prefix='learn/')=>prefix+units[i][2]+'?v='+units[i][3];
  return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,readSummary,prerequisites,href});
})();
