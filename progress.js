'use strict';
(() => {
  const FORMAT='mathkoni-learning-backup', VERSION=1, SIGNAL='mathkoni.progress.restore.v1', LIMIT=12*1024*1024;
  // Only these seven learning keys may be read or restored. Never copy unrelated browser data.
  const units=[
    ['math_step_sqrt_v1','1-1 제곱근의 뜻과 표현','sqrt-meaning.html','sqrt'],
    ['math_step_sqrt_properties_v1','1-2 제곱근의 성질과 대소 관계','sqrt-properties.html','properties'],
    ['math_step_irrational_real_v1','1-3 무리수와 실수','irrational-real.html','irrational'],
    ['mathkoni-sqrt-multiplication-v1','1-4 제곱근의 곱셈','sqrt-multiplication.html','multiplication'],
    ['mathkoni.sqrt-division.v1','1-5 제곱근의 나눗셈','sqrt-division.html','division'],
    ['mathkoni_grade3_sqrt_addsub_v1','1-6 제곱근의 덧셈과 뺄셈','sqrt-addition-subtraction.html','addition'],
    ['mathkoni.real-comparison.v1','1-7 실수의 대소 관계','real-number-comparison.html','comparison']
  ];
  const $=id=>document.getElementById(id);
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const num=x=>Number.isSafeInteger(x)&&x>=0;
  const blankSession=x=>x===null||x===undefined||obj(x);
  const arr=Array.isArray;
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
  function valid(unit,x){
    if(!obj(x)||!blankSession(x.session)||!safeTree(x))return false;
    switch(unit[3]){
      case 'sqrt': return [1,2,3,4,5,6,7].includes(x.version)&&obj(x.stats)&&(x.notebook===undefined||obj(x.notebook))&&blankSession(x.exam)&&(x.examRecord===undefined||(obj(x.examRecord)&&x.examRecord.unitId==='grade3-1-1'&&num(x.examRecord.attempts)&&num(x.examRecord.bestCorrect)&&x.examRecord.bestCorrect<=14&&num(x.examRecord.lastCorrect)&&x.examRecord.lastCorrect<=x.examRecord.bestCorrect));
      case 'properties':return [1,4,8].includes(x.version)&&obj(x.stats)&&(x.notebook===undefined||obj(x.notebook))&&blankSession(x.exam)&&blankSession(x.lastExam)&&(x.examRecord===undefined||(obj(x.examRecord)&&x.examRecord.unitId==='grade3-1-2'&&num(x.examRecord.attempts)&&num(x.examRecord.bestCorrect)&&x.examRecord.bestCorrect<=14&&num(x.examRecord.lastCorrect)&&x.examRecord.lastCorrect<=x.examRecord.bestCorrect));
      case 'irrational':return x.version===1&&num(x.total)&&num(x.correct)&&x.correct<=x.total&&obj(x.records)&&obj(x.topicStats)&&arr(x.notes)&&arr(x.history);
      case 'multiplication':return x.v===1&&obj(x.stats)&&obj(x.typeStats)&&obj(x.notes)&&obj(x.checks);
      case 'division':return x.v===1&&obj(x.stats)&&arr(x.notes)&&arr(x.history);
      case 'addition':return x.version===1&&obj(x.stats)&&arr(x.notes);
      case 'comparison':return x.version===1&&arr(x.records)&&arr(x.notes);
      default:return false;
    }
  }
  function read(unit){
    const raw=localStorage.getItem(unit[0]); if(raw===null)return null;
    let value;try{value=JSON.parse(raw)}catch{throw Error(unit[1]+' 기록 형식을 확인할 수 없습니다.')}
    if(!valid(unit,value))throw Error(unit[1]+' 기록 형식을 확인할 수 없습니다.');
    return value;
  }
  function count(unit,x){
    if(!x)return [0,0];
    let pairs=[];
    switch(unit[3]){
      case 'sqrt':case 'properties':pairs=Object.entries(x.stats).filter(([k])=>/^[1-7]$/.test(k)).map(([,s])=>[s?.attempt,s?.correct]);break;
      case 'irrational':return [x.total,x.correct];
      case 'multiplication':pairs=Object.values(x.stats).map(s=>[s?.attempt,s?.correct]);break;
      case 'division':pairs=Object.values(x.stats).map(s=>[s?.n,s?.ok]);break;
      case 'addition':pairs=Object.values(x.stats).map(s=>[s?.total,s?.correct]);break;
      case 'comparison':pairs=x.records.map(s=>[s?.total,s?.correct]);break;
    }
    return pairs.reduce((a,p)=>num(p[0])&&num(p[1])&&p[1]<=p[0]?[a[0]+p[0],a[1]+p[1]]:a,[0,0]);
  }
  const message=t=>{$('message').textContent=t;$('message').hidden=!t};
  let staged=null;
  function render(){
    const list=$('unit-list');list.replaceChildren();let recorded=0,invalid=0;
    for(const unit of units){
      const li=document.createElement('li'),body=document.createElement('div'),name=document.createElement('span'),status=document.createElement('span'),a=document.createElement('a');
      name.className='unit-name';name.textContent=unit[1];status.className='unit-status';a.className='progress-link';a.href='learn/'+unit[2]+'?v='+ (unit[3]==='properties'?'20261225-r13':unit[3]==='sqrt'?'20261225-r12':'20261225-r11');
      let x=null;try{x=read(unit);if(x)recorded++;let [total,correct]=count(unit,x);status.textContent=total?'누적 '+total.toLocaleString('ko-KR')+'문항 · 정답률 '+Math.round(correct/total*100)+'%':x?.session?'저장된 학습 있음':x?'기록 있음':'아직 학습 전';}catch{status.textContent='저장 기록 확인 필요';invalid++}
      if(['sqrt','properties'].includes(unit[3])&&x?.exam&&!x.exam.finished){status.textContent+=' · 종합 시험 진행 중'}
      else if(['sqrt','properties'].includes(unit[3])&&x?.examRecord?.attempts>0){const best=Math.round(x.examRecord.bestCorrect/14*100);status.textContent+=' · 종합 시험 최고 '+best+'점'+(best>=80?' · 🏆':'')}
      a.textContent=x?.session||(['sqrt','properties'].includes(unit[3])&&x?.exam&&!x.exam.finished)?'이어서 학습':'학습하기';body.append(name,status);li.append(body,a);list.append(li);
    }
    $('unit-count').textContent=recorded+' / '+units.length+' 소단원 저장';
    $('backup').disabled=recorded===0||invalid>0;
    if(invalid)message('일부 기록을 읽을 수 없습니다. 기존 기록을 보호하기 위해 백업을 중지했습니다.');
  }
  function snapshot(){
    const records={};
    for(const unit of units){const value=read(unit);if(value!==null)records[unit[0]]=value}
    if(!Object.keys(records).length)throw Error('백업할 학습 기록이 없습니다.');
    return {format:FORMAT,version:VERSION,createdAt:new Date().toISOString(),records};
  }
  function download(){
    try{
      const json=JSON.stringify(snapshot()),blob=new Blob([json],{type:'application/json'});
      if(blob.size>LIMIT)throw Error('백업 파일이 너무 큽니다.');
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      const d=new Date(),date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('');
      a.href=url;a.download='수학의정도_학습현황_'+date+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
      message('백업 파일을 다운로드했습니다. 다른 기기에서 이 파일을 선택해 복원할 수 있습니다.');
    } catch(e){message(e.message||'백업 파일을 만들 수 없습니다.')}
  }
  function validate(file){
    if(!obj(file)||file.format!==FORMAT||file.version!==VERSION||!obj(file.records)||typeof file.createdAt!=='string'||!Number.isFinite(Date.parse(file.createdAt)))throw Error('수학의 정도에서 만든 전체 학습현황 백업 파일을 선택해 주세요.');
    const entries=Object.entries(file.records);
    if(!entries.length||entries.length>units.length)throw Error('백업에 복원할 소단원 기록이 없습니다.');
    for(const [key,value] of entries){const unit=units.find(u=>u[0]===key);if(!unit||!valid(unit,value))throw Error('백업 파일의 기록 형식이 잘못되었거나 지원하지 않습니다.')}
    return entries;
  }
  function clearPreview(){staged=null;$('preview').hidden=true;$('preview-list').replaceChildren();$('file').value=''}
  async function select(){
    const f=$('file').files?.[0];if(!f)return;
    clearPreview();
    try{
      if(f.size>LIMIT)throw Error('백업 파일이 너무 큽니다.');
      const payload=JSON.parse(await f.text()),entries=validate(payload);staged=entries;
      $('preview-info').textContent=entries.length+'개 소단원 · 백업 날짜 '+new Date(payload.createdAt).toLocaleString('ko-KR');
      for(const [key] of entries){const li=document.createElement('li');li.textContent=units.find(u=>u[0]===key)[1]+(localStorage.getItem(key)!==null?' (현재 기록 교체)':' (새 기록)');$('preview-list').append(li)}
      $('preview').hidden=false;message('복원할 기록을 확인해 주세요. 아직 현재 기록은 변경되지 않았습니다.');
      $('restore').focus();
    }catch(e){clearPreview();message(e instanceof SyntaxError?'파일을 읽을 수 없습니다. 올바른 JSON 백업 파일을 선택해 주세요.':e.message||'백업 파일을 확인할 수 없습니다.')}
  }
  function restore(){
    if(!staged)return;
    const old=new Map(),changed=[];
    try{
      for(const [key] of staged)old.set(key,localStorage.getItem(key));
      for(const [key,value] of staged){localStorage.setItem(key,JSON.stringify(value));changed.push(key)}
      localStorage.setItem(SIGNAL,JSON.stringify({keys:changed,at:Date.now()}));
    }catch(e){
      let rollback=true;for(const key of changed){try{const previous=old.get(key);if(previous===null)localStorage.removeItem(key);else localStorage.setItem(key,previous)}catch{rollback=false}}
      message(rollback?'저장 공간 부족 또는 브라우저 제한으로 복원하지 못했습니다. 기존 기록은 유지했습니다.':'복원이 중단되었습니다. 백업 파일을 보관하고 저장 공간을 확인한 뒤 다시 시도하세요.');return;
    }
    const n=staged.length;clearPreview();render();message(n+'개 소단원의 기록을 복원했습니다. 학습하기를 눌러 이어서 공부하세요.');
  }
  $('backup').addEventListener('click',download);
  $('upload').addEventListener('click',()=>$('file').click());
  $('file').addEventListener('change',select);
  $('restore').addEventListener('click',restore);
  $('cancel').addEventListener('click',()=>{clearPreview();message('복원을 취소했습니다. 현재 기록은 그대로입니다.')});
  window.addEventListener('storage',()=>{if(!staged)render()});
  window.addEventListener('pageshow',()=>{if(!staged)render()});
  try{localStorage.getItem(SIGNAL);render()}catch{$('backup').disabled=true;$('upload').disabled=true;message('이 브라우저에서는 저장소를 사용할 수 없습니다. 일반 브라우저 창에서 다시 열어 주세요.')}
})();
