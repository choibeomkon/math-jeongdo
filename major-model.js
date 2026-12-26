'use strict';
// Preserve the actual denominators of earlier scores, even after another attempt.
window.grade3MajorModel=(id,units,oldCounts)=>{
 const KEY='mathkoni.grade3.unit'+id+'.exam.v1',SIGNAL='mathkoni.progress.restore.v1',MAX_NOTES=120;
 const unitId='grade3-unit'+id,bank=window['Major'+id+'Bank']||[];
 const total=a=>a.reduce((s,x)=>s+x,0),previous=total(oldCounts);
 const plan=units.map((u,i)=>window.Grade3Plan['grade3-'+id+'-'+(i+1)]||Array.from({length:u[4]},(_,j)=>j+1));
 const counts=plan.map(a=>a.length),TOTAL=total(counts),PASS=Math.ceil(TOTAL*4/5);
 // The first unit 3 exam had four lessons (51 questions), then five (56).
 const expanded=units.map(u=>u[4]),full=total(expanded);
 const countsFor=size=>size===previous?oldCounts:id===3&&size===full?expanded:counts;
 const sizes=id===3?[previous,full,TOTAL]:[previous,TOTAL];
 const blank=()=>({version:1,unitId,attempts:0,bestCorrect:0,lastCorrect:0,bestSize:TOTAL,active:null,last:null,notes:[]});
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
 const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(y=>Object.hasOwn(x,y));
 const score=e=>e.questions.filter((q,i)=>q.correct===e.answers[i]).length;
 const percent=(n,size=TOTAL)=>Math.round(n/size*100);
 const earned=d=>!!(d&&d.attempts>0&&d.bestCorrect*5>=(d.bestSize??previous)*4);
 const lastSize=d=>d.last?.questions?.length??TOTAL;
 const bestSize=d=>d.bestSize??previous;
 const history=id===3?(window.PreviousQuadratics||[]):[];
 function index(banks){
  return new Map(banks.flatMap(b=>b.groups.flatMap(g=>g.questions.map(q=>[q.id,{...q,unit:b.unit,type:g.type,name:g.name}]))));
 }
 const retiredGroups=bank.map(b=>({unit:b.unit,groups:b.groups.filter(g=>g.retired).map(g=>({...g,questions:g.retired}))}));
 const canonical=index(bank),archive=index([...history,...retiredGroups]);
 const lookup=q=>['unit','type','id','name','prompt','expr','textExpr','choices','correct','explain','visual'];
 function matches(q,c){
  return !!c&&['unit','type','name','prompt','expr','textExpr','correct','explain'].every(k=>q[k]===c[k])&&
   Array.isArray(q.choices)&&q.choices.length===c.choices.length&&new Set(q.choices).size===q.choices.length&&c.choices.every(v=>q.choices.includes(v))&&q.visual===null;
 }
 function question(q,legacy=false){
  return exact(q,lookup())&&(matches(q,canonical.get(q.id))||(legacy===true&&matches(q,archive.get(q.id))));
 }
 function exam(e,finished){
  if(!exact(e,['questions','answers','index','startedAt','finishedAt'])||!Array.isArray(e.questions)||!Array.isArray(e.answers))return false;
  const size=e.questions.length,old=size!==TOTAL,distribution=countsFor(size);
  if(!sizes.includes(size)||e.answers.length!==size||!int(e.index,size-1)||!int(e.startedAt)||!(finished?int(e.finishedAt)&&e.finishedAt>=e.startedAt:e.finishedAt===null))return false;
  const seen=new Set();
  return e.questions.every((q,i)=>{
   if(!question(q,true))return false;
   const a=e.answers[i],key=q.unit+':'+q.type;
   if(seen.has(key)||!(old?q.type<=distribution[q.unit-1]:plan[q.unit-1].includes(q.type))||!(a===null&&!finished||q.choices.includes(a)))return false;
   seen.add(key);return true;
  });
 }
 function summary(d){
  if(!obj(d)||d.version!==1||d.unitId!==unitId||!int(d.attempts,100000000)||!(d.active===null||obj(d.active)))return false;
  const b=bestSize(d),l=lastSize(d);
  if(!sizes.includes(b)||!sizes.includes(l)||!int(d.bestCorrect,b)||!int(d.lastCorrect,l))return false;
  const diff=d.bestCorrect*l-d.lastCorrect*b;
  return diff>=0&&(d.attempts!==1||diff===0);
 }
 function valid(d){
  const fields=['version','unitId','attempts','bestCorrect','lastCorrect','active','last','notes'];
  if(!summary(d)||!exact(d,'bestSize' in d?[...fields,'bestSize']:fields)||!(d.active===null||exam(d.active,false))||!Array.isArray(d.notes)||d.notes.length>MAX_NOTES)return false;
  if(!d.attempts){if(d.last!==null||d.lastCorrect!==0||d.bestCorrect!==0||d.notes.length)return false}
  else if(!exam(d.last,true)||score(d.last)!==d.lastCorrect)return false;
  const seen=new Set();
  return d.notes.every(n=>{if(!exact(n,['q','selected','at'])||!question(n.q,true)||!n.q.choices.includes(n.selected)||n.selected===n.q.correct||!int(n.at)||seen.has(n.q.id))return false;seen.add(n.q.id);return true});
 }
 function read(full=true){
  const raw=localStorage.getItem(KEY);if(raw===null)return null;
  const d=JSON.parse(raw);if(!(full?valid(d):summary(d)))throw Error('invalid record');
  // Keep previous marks and the order of an unfinished test. Only retired items need new answers.
  if(full&&id===3&&d.active){
   const e=d.active;
   e.questions.forEach((q,i)=>{
    if(q.unit!==3||!matches(q,archive.get(q.id))||!(q.type===12||/실근 없|q(?: =)?[: ]+−/.test(q.correct)))return;
    const g=bank.find(b=>b.unit===3).groups[q.type-1],item=g.questions[0];
    e.questions[i]={...item,unit:3,type:q.type,name:g.name};e.answers[i]=null;
   });
  }
  return d;
 }
 function prerequisites(){
  return units.map((u,i)=>{
   try{
    const d=JSON.parse(localStorage.getItem(u[0])||'null'),r=d?.examRecord,old=(oldCounts[i]??u[4])*2;
    const b=r?.bestSize??old,l=r?.lastSize??old,sizes=[old,counts[i]*2];
    return !!(d?.version===(id===6?7:8)&&r&&r.unitId==='grade3-'+id+'-'+(i+1)&&int(r.attempts)&&r.attempts>0&&
     sizes.includes(b)&&sizes.includes(l)&&int(r.bestCorrect,b)&&int(r.lastCorrect,l)&&r.lastCorrect*b<=r.bestCorrect*l&&r.bestCorrect*5>=b*4);
   }catch{return false}
  });
 }
 const href=(i,prefix='learn/')=>prefix+units[i][2]+'?v='+units[i][3];
 return Object.freeze({KEY,SIGNAL,TOTAL,PASS,MAX_NOTES,units,blank,score,percent,earned,question,exam,valid,read,readSummary:()=>read(false),prerequisites,href,plan,counts,countsFor,oldCounts,previous,bestSize,lastSize});
};
