'use strict';
window.BoxTask=(()=>{
 const labels=['최솟값','Q1','중앙값','Q3','최댓값'];
 const names=['최솟값','제1사분위수','중앙값','제3사분위수','최댓값'];
 // Keep the existing seed, tuple encoding and key, including in pre-update exports.
 const drawing=q=>q?.type===8&&(q.unit===undefined||q.unit===3)&&q.prompt?.startsWith('상자그림을 그리기 위한');
 const prompt=q=>drawing(q)?'자료에 맞게 상자그림을 완성하세요.':q.prompt;
 const valid=a=>Array.isArray(a)&&a.length===5&&a.every(s=>typeof s==='string'&&/^(?:\d{1,2}(?:\.\d)?|)$/.test(s));
 const value=s=>s!==''&&+s<=20&&Number.isInteger(+s*2);
 const complete=a=>valid(a)&&a.every((s,i)=>value(s)&&(!i||+s>=+a[i-1]));
 const encode=a=>a.map(Number).join(', ');
 const decode=s=>typeof s==='string'?s.split(', '):[];
 const accepts=(q,s)=>q.choices.includes(s)||(drawing(q)&&complete(decode(s))&&s===encode(decode(s)));
 function drafts(e,other){
  if(e.drawings===undefined)return true;
  if(!e.drawings||typeof e.drawings!=='object'||Array.isArray(e.drawings))return false;
  return Object.entries(e.drawings).every(([i,p])=>{
   const q=e.questions[i];
   return /^(0|[1-9]\d?)$/.test(i)&&e.answers[i]===null&&(drawing(q)?valid(p)&&!complete(p):!!other&&other.drawing(q)&&other.valid(p,3));
  });
 }
 function initial(e){return e.answers[e.index]?decode(e.answers[e.index]):e.drawings?.[e.index]||Array(5).fill('')}
 function update(e,index,a){
  const answers=e.answers.slice(),drawings={...e.drawings};
  answers[index]=complete(a)?encode(a):null;
  if(answers[index]||a.every(s=>!s))delete drawings[index];else drawings[index]=a.slice();
  const next={...e,answers,drawings};if(!Object.keys(drawings).length)delete next.drawings;
  return next;
 }
 function clean(s){
  return String(s).replace(/(최솟값|최댓값|중앙값)는/g,'$1은')
   .replace(/(중앙값|최댓값|최솟값)가/g,'$1이')
   .replace(/시간\(분\)를/g,'시간(분)을')
   .replace(/점수\(점\)를/g,'점수(점)를')
   .replace(/상자그림 구성하는 다섯 값 고르기/g,'상자그림 직접 그리기')
   .replace(/상자그림을 그리기 위한 다섯 값\(최솟값, Q1, Q2, Q3, 최댓값\)을 순서대로 고르세요\./g,'자료에 맞게 상자그림을 완성하세요.');
 }
 function chart(a){
  const x=s=>20+15*Number(s);
  let g='<path d="M20 78H320" stroke="#686862"/>';
  for(let n=0;n<=40;n++){
   const u=x(n/2);
   g+='<path d="M'+u+' 78v'+(n%4===0?7:n%2===0?5:3)+'" stroke="#999"/>';
   if(n%4===0)g+='<text x="'+u+'" y="101" font-size="14">'+n/2+'</text>';
  }
  if(complete(a)){
   const [l,b,m,d,r]=a.map(x);
   g+='<path d="M'+l+' 35H'+r+'M'+l+' 23v24 M'+r+' 23v24" fill="none" stroke="#323230" stroke-width="2"/>'+
     '<rect x="'+b+'" y="15" width="'+(d-b)+'" height="40" fill="#e9e9e6" stroke="#323230" stroke-width="2"/>'+
     '<path d="M'+m+' 15v40" stroke="#141414" stroke-width="3"/>';
  }
  a.forEach((v,i)=>{
   if(!value(v))return;
   const u=x(v);
   g+='<path d="M'+u+' 57V76" stroke="#97978f" stroke-dasharray="3 3"/>';
   if(!complete(a))g+='<path d="M'+u+' '+(i%4===0?'23v24':'15v40')+'" stroke="#383833" stroke-width="2"/>';
  });
  return '<svg viewBox="0 0 340 110" class="box-preview" role="img" aria-label="'+a.map((s,i)=>names[i]+' '+(s||'미입력')).join(', ')+'"><g fill="#333" text-anchor="middle">'+g+'</g></svg>';
 }
 function mount(host,prev,save,onCheck){
  let a=valid(prev)?prev.slice():Array(5).fill(''),active=Math.max(0,a.findIndex(s=>!s));
  host.className='box-builder';
  host.innerHTML='<div class="box-board"></div><div class="box-fields">'+labels.map((s,i)=>'<label>'+s+'<select aria-label="'+names[i]+'"><option value="">–</option>'+Array.from({length:41},(_,j)=>'<option value="'+j/2+'">'+j/2+'</option>').join('')+'</select></label>').join('')+'</div>'+
    '<div class="box-status" role="status"></div><div class="box-tools"><button type="button" class="secondary" data-reset>다시 그리기</button>'+(onCheck?'<button type="button" class="primary" data-confirm>정답 확인</button>':'')+'</div>';
  const board=host.querySelector('.box-board'),msg=host.querySelector('[role=status]'),inputs=[...host.querySelectorAll('select')],confirm=host.querySelector('[data-confirm]');
  function paint(){
   inputs.forEach((el,i)=>{el.value=a[i];el.parentElement.classList.toggle('current',i===active)});
   board.innerHTML=chart(a);
   const count=a.filter(Boolean).length;
   msg.textContent=complete(a)?(onCheck?'그림을 확인한 뒤 정답 확인을 누르세요.':'완성한 그림이 답안으로 저장되었습니다.'):count===5?'왼쪽부터 값이 작아지지 않도록 확인하세요.':names[active]+(active%2?'를':'을')+' 눈금에 찍거나 아래에서 선택하세요.';
   if(confirm)confirm.disabled=!complete(a);
   host.querySelector('[data-reset]').disabled=!count;
  }
  function change(next){
   if(save(next.slice())===false)return;
   a=next;
   const j=a.findIndex(v=>v==='');if(j>=0)active=j;
   paint();
  }
  function enter(i,v){const next=a.slice();next[i]=v;change(next)}
  inputs.forEach((el,i)=>{
   el.onfocus=()=>{active=i;paint()};
   el.onchange=()=>enter(i,el.value);
  });
  board.onclick=event=>{
   const box=board.querySelector('svg').getBoundingClientRect();
   const tick=Math.max(0,Math.min(40,Math.round(((event.clientX-box.left)*340/box.width-20)/7.5)));
   enter(active,String(tick/2));
  };
  host.querySelector('[data-reset]').onclick=()=>change(Array(5).fill(''));
  if(confirm)confirm.onclick=()=>{if(complete(a))onCheck(encode(a))};
  paint();
 }
 function review(v){
  const values=decode(v);
  return complete(values)?'<span class="box-review">'+chart(values)+'<span>'+encode(values)+'</span></span>':'';
 }
 return Object.freeze({drawing,prompt,accepts,drafts,valid,mount,update,initial,review,clean});
})();
