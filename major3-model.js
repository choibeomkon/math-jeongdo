'use strict';
/* Shared model: no writes to any of the four lesson keys. */
window.Major3=(()=>{
  const KEY='mathkoni.grade3.unit3.exam.v1',SIGNAL='mathkoni.progress.restore.v1',TOTAL=51,PASS=41,MAX_NOTES=120;
  const units=[["math-jeongdo-middle3-3-1-v1.trophy80.v1", "이차방정식과 그 해", "3-1_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EA%B3%BC_%EA%B7%B8_%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 9], ["mathkoni.quadratic-factor.3-2.v1.trophy80.v1", "인수분해를 이용한 이차방정식의 풀이", "3-2_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4%EB%A5%BC_%EC%9D%B4%EC%9A%A9%ED%95%9C_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EC%9D%98_%ED%92%80%EC%9D%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 16], ["mathkoni_grade3_quadratic_square_v1.trophy80.v1", "제곱근을 이용한 이차방정식의 풀이", "3-3_%EC%A0%9C%EA%B3%B1%EA%B7%BC%EC%9D%84_%EC%9D%B4%EC%9A%A9%ED%95%9C_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EC%9D%98_%ED%92%80%EC%9D%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 13], ["mathkoni.quadratic-formula.v1.trophy80.v1", "근의 공식을 이용한 이차방정식의 풀이", "3-4_%EA%B7%BC%EC%9D%98_%EA%B3%B5%EC%8B%9D%EC%9D%84_%EC%9D%B4%EC%9A%A9%ED%95%9C_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EC%9D%98_%ED%92%80%EC%9D%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 13]];
  const blank=()=>({version:1,unitId:'grade3-unit3',attempts:0,bestCorrect:0,lastCorrect:0,active:null,last:null,notes:[]});
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const str=(x,max)=>typeof x==='string'&&x.length>0&&x.length<=max;
  const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
  const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
  const percent=n=>Math.round(n/TOTAL*100);
  const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect>=PASS);
  // With the canonical bank loaded, every restored snapshot must match the actual question.
  const canonical=new Map((window.Major3Bank||[]).flatMap(b=>b.groups.flatMap(g=>g.questions.map(q=>[q.id,{...q,unit:b.unit,type:g.type,name:g.name}]))));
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
    if(!exact(d,['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'])||d.version!==1||d.unitId!=='grade3-unit3'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
    if(d.attempts===0){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length!==0)return false}
    else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect)return false;
    const seen=new Set();
    return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q)||!n.q.choices.includes(n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
  }
  function read(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);if(!valid(d))throw Error('3단원 종합시험 기록 형식을 확인할 수 없습니다. 기존 기록은 변경하지 않았습니다.');
    return d;
  }
  function readSummary(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);
    if(!obj(d)||d.version!==1||d.unitId!=='grade3-unit3'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||obj(d.active)))throw Error('invalid record');
    return d;
  }
  function prerequisites(){
    return units.map((u,i)=>{
      try{
        const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,size=u[4]*2;
        return !!(d?.version===8&&r&&r.unitId==='grade3-3-'+(i+1)&&int(r.attempts)&&r.attempts>0&&int(r.bestCorrect,size)&&int(r.lastCorrect,r.bestCorrect)&&r.bestCorrect*5>=size*4);
      }catch{return false}
    });
  }
  const href=(i,prefix='learn/')=>prefix+units[i][2]+'?v='+units[i][3];
  return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,readSummary,prerequisites,href});
})();
