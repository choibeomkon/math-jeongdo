'use strict';
(()=>{
 const M=window.Major1,state=document.getElementById('major1-state'),link=document.getElementById('major1-link');
 if(!M||!state||!link)return;
 function update(){
  try{
   const d=M.read(),n=M.prerequisites().filter(Boolean).length;
   state.textContent=(M.earned(d)?'🏆 대단원 트로피 획득 · ':'')+'소단원 트로피 '+n+'/7개'+(d?.active?' · 시험 진행 중':n===7?' · 응시 가능':' · 7개 획득 시 응시 가능');
   link.textContent=d?.active?'이어서 응시 →':n===7?'종합시험 응시 →':'종합시험 보기 →';
  }catch{state.textContent='종합시험 기록을 확인해 주세요.';link.textContent='종합시험 보기 →'}
 }
 window.addEventListener('storage',update);window.addEventListener('pageshow',update);update();
})();
