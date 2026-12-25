'use strict';
/* Shared model: no writes to any of the four lesson keys. */
window.Major2=(()=>{
  const KEY='mathkoni.grade3.unit2.exam.v1',SIGNAL='mathkoni.progress.restore.v1',TOTAL=102,PASS=82,MAX_NOTES=120;
  const units=[["mathkoni_poly_step_2_1_v2.trophy80.v1", "다항식의 곱셈", "2-1_%EB%8B%A4%ED%95%AD%EC%8B%9D%EC%9D%98_%EA%B3%B1%EC%85%88_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 7], ["mathkoni_grade3_poly_square_2_2_v1.trophy80.v1", "다항식의 제곱의 전개", "2-2_%EB%8B%A4%ED%95%AD%EC%8B%9D%EC%9D%98_%EC%A0%9C%EA%B3%B1%EC%9D%98_%EC%A0%84%EA%B0%9C_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 16], ["math_step_conjugate_2_3_v1.trophy80.v1", "합과 차의 곱의 전개", "2-3_%ED%95%A9%EA%B3%BC_%EC%B0%A8%EC%9D%98_%EA%B3%B1%EC%9D%98_%EC%A0%84%EA%B0%9C_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 15], ["mathdegree.ms3.2-4.v1.trophy80.v1", "두 일차식의 곱의 전개", "2-4_%EB%91%90_%EC%9D%BC%EC%B0%A8%EC%8B%9D%EC%9D%98_%EA%B3%B1%EC%9D%98_%EC%A0%84%EA%B0%9C_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 6], ["mathkoni.factor-meaning.v2.trophy80.v1", "인수분해의 뜻", "2-5_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4%EC%9D%98_%EB%9C%BB_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 10], ["mathkoni.middle3.factor-perfect-square.v1.trophy80.v1", "완전제곱식의 인수분해", "2-6_%EC%99%84%EC%A0%84%EC%A0%9C%EA%B3%B1%EC%8B%9D%EC%9D%98_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 15], ["math_step_difference_square_v2.trophy80.v1", "제곱의 차의 인수분해", "2-7_%EC%A0%9C%EA%B3%B1%EC%9D%98_%EC%B0%A8%EC%9D%98_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 18], ["mathkoni-grade3-2-8-v1.trophy80.v1", "두 일차식의 곱으로 인수분해", "2-8_%EB%91%90_%EC%9D%BC%EC%B0%A8%EC%8B%9D%EC%9D%98_%EA%B3%B1%EC%9C%BC%EB%A1%9C_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html", "20261226-r16-u23", 15]];
  const blank=()=>({version:1,unitId:'grade3-unit2',attempts:0,bestCorrect:0,lastCorrect:0,active:null,last:null,notes:[]});
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const str=(x,max)=>typeof x==='string'&&x.length>0&&x.length<=max;
  const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
  const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
  const percent=n=>Math.round(n/TOTAL*100);
  const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect>=PASS);
  // With the canonical bank loaded, every restored snapshot must match the actual question.
  const canonical=new Map((window.Major2Bank||[]).flatMap(b=>b.groups.flatMap(g=>g.questions.map(q=>[q.id,{...q,unit:b.unit,type:g.type,name:g.name}]))));
  function question(q){
    if(!exact(q,['unit','type','id','name','prompt','expr','textExpr','choices','correct','explain','visual']))return false;
    if(!int(q.unit,8)||q.unit<1||!int(q.type,units[q.unit-1][4])||q.type<1)return false;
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
    if(!exact(d,['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'])||d.version!==1||d.unitId!=='grade3-unit2'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
    if(d.attempts===0){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length!==0)return false}
    else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect)return false;
    const seen=new Set();
    return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q)||!n.q.choices.includes(n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
  }
  function read(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);if(!valid(d))throw Error('2단원 종합시험 기록 형식을 확인할 수 없습니다. 기존 기록은 변경하지 않았습니다.');
    return d;
  }
  function readSummary(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);
    if(!obj(d)||d.version!==1||d.unitId!=='grade3-unit2'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||obj(d.active)))throw Error('invalid record');
    return d;
  }
  function prerequisites(){
    return units.map((u,i)=>{
      try{
        const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,size=u[4]*2;
        return !!(d?.version===8&&r&&r.unitId==='grade3-2-'+(i+1)&&int(r.attempts)&&r.attempts>0&&int(r.bestCorrect,size)&&int(r.lastCorrect,r.bestCorrect)&&r.bestCorrect*5>=size*4);
      }catch{return false}
    });
  }
  const href=(i,prefix='learn/')=>prefix+units[i][2]+'?v='+units[i][3];
  return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,readSummary,prerequisites,href});
})();
