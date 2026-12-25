'use strict';
/* Shared model: no writes to any of the seven lesson keys. */
window.Major1=(()=>{
  const KEY='mathkoni.grade3.unit1.exam.v1',SIGNAL='mathkoni.progress.restore.v1',TOTAL=47,PASS=38,MAX_NOTES=240;
  const units=[
    ['math_step_sqrt_v1','제곱근의 뜻과 표현','sqrt-meaning.html','20261225-r12',7],
    ['math_step_sqrt_properties_v1','제곱근의 성질과 대소 관계','sqrt-properties.html','20261225-r13',7],
    ['math_step_grade3_u1_3_unified_v1','무리수와 실수','irrational-real.html','20261225-r14',7],
    ['math_step_grade3_u1_4_standard_v7','제곱근의 곱셈','sqrt-multiplication.html','20261225-r14',7],
    ['math_step_grade3_u1_5_standard_v7','제곱근의 나눗셈','sqrt-division.html','20261225-r14',7],
    ['math_step_grade3_u1_6_standard_v7','제곱근의 덧셈과 뺄셈','sqrt-addition-subtraction.html','20261225-r14',5],
    ['math_step_grade3_u1_7_unified_v1','실수의 대소 관계','real-number-comparison.html','20261225-r14',7]
  ];
  const blank=()=>({version:1,unitId:'grade3-unit1',attempts:0,bestCorrect:0,lastCorrect:0,active:null,last:null,notes:[]});
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
  const str=(x,max)=>typeof x==='string'&&x.length>0&&x.length<=max;
  const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
  const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
  const percent=n=>Math.round(n/TOTAL*100);
  const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect>=PASS);
  function visual(v){
    if(v===null)return true;
    if(!obj(v))return false;
    if(v.kind==='calculator')return exact(v,['kind']);
    if(v.kind==='line')return exact(v,['kind','a','b','shift','dir','n','mode'])&&[v.a,v.b,v.shift].every(x=>Number.isInteger(x)&&Math.abs(x)<=100)&&v.b===v.a+1&&[-1,1].includes(v.dir)&&int(v.n,1000)&&v.n>0&&v.mode==='distance';
    if(v.kind==='triangle')return exact(v,['kind','u','v'])&&int(v.u,100)&&v.u>0&&int(v.v,100)&&v.v>0;
    if(v.kind==='table')return exact(v,['kind','rows'])&&Array.isArray(v.rows)&&v.rows.length===4&&v.rows.every(r=>exact(r,['label','values'])&&typeof r.label==='string'&&/^\d+(?:\.\d+)?$/.test(r.label)&&r.label.length<=8&&Array.isArray(r.values)&&r.values.length===4&&r.values.every(x=>typeof x==='string'&&/^\d+\.\d{3}$/.test(x)&&x.length<=12));
    return false;
  }
  function question(q){
    if(!exact(q,['unit','type','id','name','prompt','expr','textExpr','choices','correct','explain','visual']))return false;
    return int(q.unit,7)&&q.unit>=1&&int(q.type,units[q.unit-1][4])&&q.type>=1&&typeof q.id==='string'&&new RegExp('^'+q.unit+'-'+q.type+'-[a-f0-9]{16}$').test(q.id)&&str(q.name,120)&&str(q.prompt,400)&&str(q.expr,700)&&typeof q.textExpr==='boolean'&&Array.isArray(q.choices)&&[2,3,4].includes(q.choices.length)&&q.choices.every(v=>str(v,300))&&new Set(q.choices).size===q.choices.length&&q.choices.includes(q.correct)&&str(q.explain,2500)&&visual(q.visual);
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
    if(!exact(d,['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'])||d.version!==1||d.unitId!=='grade3-unit1'||!int(d.attempts,100000000)||!int(d.bestCorrect,TOTAL)||!int(d.lastCorrect,d.bestCorrect)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
    if(d.attempts===0){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length!==0)return false}
    else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect)return false;
    const seen=new Set();
    return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q)||!n.q.choices.includes(n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
  }
  function read(){
    const raw=localStorage.getItem(KEY);if(raw===null)return null;
    const d=JSON.parse(raw);if(!valid(d))throw Error('1단원 종합시험 기록 형식을 확인할 수 없습니다. 기존 기록은 변경하지 않았습니다.');
    return d;
  }
  function prerequisites(){
    return units.map((u,i)=>{
      try{
        const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,size=u[4]*2;
        return !!(r&&r.unitId==='grade3-1-'+(i+1)&&int(r.attempts)&&r.attempts>0&&int(r.bestCorrect,size)&&int(r.lastCorrect,r.bestCorrect)&&r.bestCorrect*5>=size*4);
      }catch{return false}
    });
  }
  const href=(i,prefix='learn/')=>prefix+units[i][2]+'?v='+units[i][3];
  return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,prerequisites,href});
})();
