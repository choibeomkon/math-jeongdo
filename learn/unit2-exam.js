'use strict';
(()=>{
 const M=window.Major2,F=window.Unit2Math,A=document.getElementById('app'),N=document.getElementById('notice');
 const $=id=>document.getElementById(id),esc=F.esc,formula=F.formula,prose=F.prose;
 let data=M.blank(),savedRaw=null,blocked=false,view='home',mapOpen=false;
 const showNotice=t=>{N.hidden=!t;N.textContent=t||''};
 function load(){
  try{savedRaw=localStorage.getItem(M.KEY);data=M.read()||M.blank();blocked=false}
  catch(e){blocked=true;showNotice('저장된 시험 기록을 읽을 수 없습니다. 학습 현황에서 기록을 확인해 주세요. 기존 기록은 변경하지 않았습니다.');}
 }
 function commit(next){
  if(blocked)return false;
  try{
   if(localStorage.getItem(M.KEY)!==savedRaw)throw Error('changed');
   if(!M.valid(next))throw Error('invalid');
   const raw=JSON.stringify(next);localStorage.setItem(M.KEY,raw);savedRaw=raw;data=next;showNotice('');return true;
  }catch(e){showNotice('시험 기록을 저장하지 못했습니다. 기존 기록은 그대로 유지됩니다. 다른 학습 창을 닫거나 저장 공간을 확인한 뒤 다시 시도하세요.');return false}
 }
 const shuffle=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const groupKey=q=>q.unit+':'+q.type;
 const stem=q=>q.prompt+'\n'+q.expr;
 function pool(){
  if(!Array.isArray(window.Major2Bank)||window.Major2Bank.length!==M.units.length)throw Error('bank');
  const groups=[];
  for(let u=1;u<=M.units.length;u++){
   const b=window.Major2Bank.find(x=>x.unit===u);
   if(!b||b.groups.length!==M.units[u-1][4])throw Error('bank');
   for(const t of M.plan[u-1]){
    const g=b.groups.find(x=>x.type===t);
    if(!g||g.questions.length<1)throw Error('bank');
    const items=g.questions.map(({hint,ox,...q})=>({...q,unit:u,type:t,name:g.name}));
    if(!items.every(M.question)||new Set(items.map(q=>q.id)).size!==items.length)throw Error('bank');
    groups.push(items);
   }
  }
  if(groups.length!==M.TOTAL)throw Error('bank');
  return groups;
 }
 function createExam(){
  const previous=new Map((data.last?.questions||[]).map(q=>[groupKey(q),q.id])),seen=new Set();
  const questions=shuffle(pool()).map(items=>{
   const available=items.filter(q=>q.id!==previous.get(groupKey(q))&&!seen.has(stem(q)));
   const candidates=available.length?available:items.filter(q=>q.id!==previous.get(groupKey(q)));
   const q=candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:items[0];seen.add(stem(q));
   return {...q,choices:shuffle(q.choices)};
  });
  const e={questions:shuffle(questions),answers:Array(M.TOTAL).fill(null),index:0,startedAt:Date.now(),finishedAt:null};
  if(!M.exam(e,false))throw Error('bank');
  return e;
 }
 function lessonName(index){return '2-'+(index+1)+'. '+M.units[index][1]}
 function title(text){return '<h1 tabindex="-1" id="page-title">'+esc(text)+'</h1><p class="small">중학교 3학년 · Ⅱ. 다항식의 곱셈과 인수분해</p>'}
 function stats(){
  return '<div class="exam-stats"><div class="exam-stat"><span>최고점</span><strong>'+(data.attempts?M.percent(data.bestCorrect,M.bestSize(data))+'점':'—')+'</strong></div><div class="exam-stat"><span>최근 점수</span><strong>'+(data.attempts?M.percent(data.lastCorrect,M.lastSize(data))+'점':'—')+'</strong></div><div class="exam-stat"><span>응시 횟수</span><strong>'+data.attempts+'회</strong></div></div>'
 }
 function bind(id,fn){const el=$(id);if(el)el.onclick=fn}
 function go(name,focus=false){view=name;render();if(focus){$('page-title')?.focus({preventScroll:true});window.scrollTo(0,0)}}
 function home(){
  let flags=M.prerequisites(),n=flags.filter(Boolean).length,ready=n===M.units.length&&!blocked;
  A.innerHTML=title('2단원 종합시험')+
   '<div class="exam-rule"><p><strong>40문항 · 기본 유형에서 1문항씩</strong></p><p class="small">제한 시간 없음 · 제출 후 채점 · 80점 이상(32문항 이상 정답) 대단원 트로피 획득</p></div>'+
   (M.earned(data)?'<p class="trophy">🏆 대단원 트로피 획득 완료</p>':'')+
   '<h2>응시 조건</h2><p>소단원 트로피 '+n+' / 9개 획득</p>'+
   '<div class="actions single"><button id="start" class="primary wide" '+(ready?'':'disabled')+'>종합시험 시작</button></div>'+
   (!ready&&!blocked?'<p class="small">9개 소단원의 트로피를 모두 획득하면 응시할 수 있습니다.</p>':'')+
   '<details class="exam-map" '+(n===M.units.length?'':'open')+'><summary>소단원별 획득 현황</summary><div class="unit-status">'+M.units.map((u,i)=>'<div class="status-row"><span>'+esc(lessonName(i))+'</span>'+(flags[i]?'<span class="trophy">🏆 획득</span>':'<a href="'+M.href(i,'')+'" aria-label="'+esc(lessonName(i))+' 학습하기">학습하기 →</a>')+'</div>').join('')+'</div></details>'+
   stats()+'<div class="actions"><button id="last" '+(data.last?'':'disabled')+'>최근 시험 결과</button><button id="notes">오답노트 ('+data.notes.length+')</button></div><p class="small">기록은 현재 브라우저에 자동 저장됩니다. 기기 변경 전 학습 현황에서 전체 백업하세요.</p>';
  bind('start',start);bind('last',()=>go('result',true));bind('notes',()=>go('notes',true));
 }
 function start(){
  if(blocked||data.active||!M.prerequisites().every(Boolean))return;
  try{const next={...data,active:createExam()};if(commit(next)){mapOpen=false;go('exam',true)}}
  catch{showNotice('시험 문제를 불러오지 못했습니다. 새로고침 후 다시 시도하세요.')}
 }
 function expression(q){return '<div class="question-expression'+(q.textExpr?' statement':'')+'">'+(q.textExpr?prose(q.expr):formula(q.expr))+'</div>'}
 function focusQuestion(){const el=$('question-heading');el?.focus({preventScroll:true});el?.scrollIntoView({block:'start'});}
 function exam(){
  const e=data.active;if(!e)return go('home');
  const q=e.questions[e.index],answered=e.answers.filter(v=>v!==null).length,selected=e.answers[e.index];
  A.innerHTML=title('2단원 종합시험')+
   (e.questions.length!==M.TOTAL?'<p class="small">이전에 시작한 시험입니다. 새 시험은 '+M.TOTAL+'문항입니다.</p>':'')+'<p class="small">답안은 자동 저장됩니다. 나갔다가 다시 들어와도 이어서 응시할 수 있습니다.</p>'+
   '<div class="exam-progress"><span>문제 '+(e.index+1)+' / '+e.questions.length+'</span><span>'+answered+'문항 응답 완료</span></div><progress max="'+e.questions.length+'"  value="'+answered+'" aria-label="응답 완료 문항"></progress>'+
   '<div class="question-card"><div tabindex="-1" id="question-heading" class="question-prompt">'+prose(lessonWording(q.prompt))+'</div>'+expression(q)+F.renderVisual(q)+
   '<div class="exam-choices">'+q.choices.map((v,i)=>'<button type="button" class="choice" data-choice="'+i+'" aria-pressed="'+(v===selected)+'" aria-label="'+esc((i+1)+'번 '+F.answerLabel(v))+'"><span class="number">'+(i+1)+'</span><span class="choice-text">'+F.answer(v)+'</span></button>').join('')+'</div>'+
   '<div class="actions"><button id="prev" '+(e.index===0?'disabled':'')+'>← 이전 문제</button><button id="next" '+(e.index===e.questions.length-1?'disabled':'')+'>다음 문제 →</button></div></div>'+
   '<details class="exam-map" id="map" '+(mapOpen?'open':'')+'><summary>문제 번호로 이동 · '+answered+'/'+e.questions.length+'</summary><div class="exam-map-grid">'+e.answers.map((v,i)=>'<button class="map-number '+(v!==null?'answered':'')+'" data-jump="'+i+'" aria-current="'+(i===e.index)+'" aria-label="'+(i+1)+'번 문제 '+(v!==null?'응답함':'미응답')+'">'+(i+1)+'</button>').join('')+'</div></details>'+
   '<button class="primary wide" id="submit" '+(answered!==e.questions.length||blocked?'disabled':'')+'>시험 제출하기 ('+answered+'/'+e.questions.length+')</button>'+
   '<div class="actions"><a class="exam-btn" href="../grade3.html?v=25#unit-2">저장하고 나가기</a><button id="discard" '+(blocked?'disabled':'')+'>시험 포기하기</button></div>';
  $('map').ontoggle=()=>{mapOpen=$('map')?.open||false};
  A.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>choose(Number(b.dataset.choice)));
  A.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>move(Number(b.dataset.jump)));
  bind('prev',()=>move(e.index-1));bind('next',()=>move(e.index+1));bind('submit',submit);bind('discard',discard)
 }
 function choose(i){
  const e=data.active;if(!e||!Number.isInteger(i)||i<0||i>=e.questions[e.index].choices.length||blocked)return;
  const answers=[...e.answers];answers[e.index]=e.questions[e.index].choices[i];
  if(commit({...data,active:{...e,answers}})){exam();A.querySelector('[data-choice="'+i+'"]')?.focus({preventScroll:true})}
 }
 function move(i){
  const e=data.active;if(!e||!Number.isInteger(i)||i<0||i>=e.questions.length||blocked)return;
  if(commit({...data,active:{...e,index:i}})){exam();focusQuestion()}
 }
 function discard(){
  if(!data.active||!confirm('진행 중인 답안을 삭제할까요? 기존 시험 성적과 트로피는 유지됩니다.'))return;
  if(commit({...data,active:null})){mapOpen=false;go('home',true)}
 }
 function submit(){
  const e=data.active;if(!e||e.answers.some(a=>a===null)||!confirm(e.questions.length+'문항의 답안을 제출할까요? 제출하면 답을 바꿀 수 없습니다.'))return;
  const last={...e,finishedAt:Math.max(Date.now(),e.startedAt)},n=M.score(last),oldNotes=new Map(data.notes.map(x=>[x.q.id,x]));
  last.questions.forEach((q,i)=>{if(last.answers[i]!==q.correct){oldNotes.delete(q.id);oldNotes.set(q.id,{q,selected:last.answers[i],at:last.finishedAt})}});
  const notes=[...oldNotes.values()].slice(-M.MAX_NOTES);
  if(commit({...data,active:null,last,attempts:data.attempts+1,...(n*M.bestSize(data)>=data.bestCorrect*e.questions.length?{bestCorrect:n,bestSize:e.questions.length}:{bestCorrect:data.bestCorrect,bestSize:M.bestSize(data)}),lastCorrect:n,notes})){mapOpen=false;go('result',true)}
 }
 function review(q,selected,label){
  return '<details class="review-item"><summary>'+esc(label)+' · '+esc(lessonName(q.unit-1))+'<span class="review-type">'+esc(q.name)+ '</span></summary><p>'+prose(lessonWording(q.prompt))+'</p>'+expression(q)+F.renderVisual(q)+
   '<p class="wrong">선택한 답: '+F.answer(selected)+'</p><p class="correct">정답: '+F.answer(q.correct)+'</p><div class="explanation">'+prose(lessonExplanation(q))+'</div><a href="'+M.href(q.unit-1,'')+'" aria-label="'+esc(lessonName(q.unit-1))+' 복습하기">이 소단원 복습하기 →</a></details>';
 }
 function result(){
  if(!data.last)return go('home');
  const e=data.last,n=M.score(e),correct=M.units.map(()=>0),counts=e.questions.length===M.previous?M.oldCounts:M.counts;
  e.questions.forEach((q,i)=>{if(q.correct===e.answers[i])correct[q.unit-1]++});
  const wrong=e.questions.map((q,i)=>({q,i,selected:e.answers[i]})).filter(x=>x.q.correct!==x.selected);
  A.innerHTML=title('2단원 종합시험 결과')+'<div class="result-head"><div class="exam-score">'+M.percent(n,e.questions.length)+'점</div><p>'+n+' / '+e.questions.length+'문항 정답</p>'+
   (n*5>=e.questions.length*4?'<p class="trophy">🏆 대단원 트로피 획득 기준 달성</p>':M.earned(data)?'<p class="trophy">🏆 이전에 획득한 대단원 트로피는 유지됩니다.</p>':'<p>새 시험에서 '+M.PASS+'문항 이상 맞히면 대단원 트로피를 획득할 수 있습니다.</p>')+'</div>'+stats()+
   '<h2>소단원별 결과</h2>'+M.units.slice(0,counts.length).map((u,i)=>'<div class="feedback-row"><span>'+esc(lessonName(i))+'</span><strong>'+correct[i]+'/'+counts[i]+'</strong><progress max="'+counts[i]+'" value="'+correct[i]+'" aria-label="'+esc(lessonName(i))+' 정답 수"></progress>'+(correct[i]<counts[i]?'<div class="small"><a href="'+M.href(i,'')+'" aria-label="'+esc(lessonName(i))+' 복습하기">이 소단원 복습하기 →</a></div>':'')+'</div>').join('')+
   '<h2>틀린 문제 ('+wrong.length+'개)</h2>'+(wrong.length?wrong.map(({q,i,selected})=>review(q,selected,(i+1)+'번')).join(''):'<p>모든 문항을 맞혔습니다.</p>')+
   '<div class="actions"><button id="home">종합시험 홈</button><button id="notes">오답노트</button></div><div class="actions single"><button class="primary" id="again" '+(!M.prerequisites().every(Boolean)||blocked?'disabled':'')+'>다시 응시하기</button></div>';
  bind('home',()=>go('home',true));bind('notes',()=>go('notes',true));bind('again',start)
 }
 function notes(){
  A.innerHTML=title('2단원 오답노트')+'<p class="small">최근 틀린 문제 최대 '+M.MAX_NOTES+'개를 보관합니다. 문제를 펼치면 정답과 해설을 확인할 수 있습니다.</p>'+
   (data.notes.length?[...data.notes].reverse().map((n,i)=>review(n.q,n.selected,(i+1)+'번째 오답')).join(''):'<p>저장된 오답이 없습니다.</p>')+
   '<div class="actions single"><button id="home" class="primary">종합시험 홈</button></div>';
  bind('home',()=>go('home',true))
 }
 function render(){
  if(data.active){view='exam';exam()}else if(view==='result')result();else if(view==='notes')notes();else home()
 }
 window.addEventListener('storage',e=>{
  if(e.key===M.KEY||e.key===null){load();if(!blocked){view=data.active?'exam':'home';render()}}
  else if(e.key===M.SIGNAL||M.units.some(u=>u[0]===e.key)){if(!data.active&&!blocked)render()}
 });
 window.addEventListener('pageshow',e=>{if(e.persisted){load();render()}});
 load();render();
})();
