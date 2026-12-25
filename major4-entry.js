'use strict';
(()=>{const s=document.getElementById('major4-state'),a=document.getElementById('major4-link');if(!s||!a)return;
function update(){try{const d=Major4.read(),n=Major4.prerequisites().filter(Boolean).length;s.textContent=(Major4.earned(d)?'🏆 대단원 트로피 획득 · ':'')+(d?.active?'시험 진행 중':n===8?'응시 가능':'소단원 트로피 '+n+'/8개 · 모두 획득 시 응시 가능');a.textContent=d?.active?'이어서 응시 →':'종합시험 보기 →'}catch{s.textContent='시험 기록 확인 필요'}}
window.addEventListener('storage',update);window.addEventListener('pageshow',update);update()})();
