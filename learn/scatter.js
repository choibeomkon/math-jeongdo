'use strict';
window.Scatter=(()=>{
 // An answer is an unordered set of four integer grid intersections.
 const drawing=q=>q?.type===3&&(q.unit===undefined||q.unit===4)&&String(q.correct).startsWith('[[PLOT:|');
 const valid=(points,max=4)=>Array.isArray(points)&&points.length<=max&&points.every(s=>typeof s==='string'&&/^[1-9],[1-9]$/.test(s))&&new Set(points).size===points.length;
 const encode=points=>'[[PLOT:|'+[...points].sort().join(';')+']]';
 const decode=s=>typeof s==='string'&&s.startsWith('[[PLOT:|')&&s.endsWith(']]')?s.slice(8,-2).split(';'):[];
 function accepts(q,v){
  if(!drawing(q))return q.choices.includes(v);
  const points=decode(v);
  return valid(points)&&points.length===4&&encode(points)===v;
 }
 function drafts(e){
  if(e.drawings===undefined)return true;
  if(!e.drawings||typeof e.drawings!=='object'||Array.isArray(e.drawings))return false;
  return Object.entries(e.drawings).every(([i,p])=>/^(0|[1-9]\d?)$/.test(i)&&drawing(e.questions[i])&&e.answers[i]===null&&valid(p,3));
 }
 const prompt=q=>drawing(q)?'표에 있는 네 점을 좌표평면에 찍으세요.':q.prompt;
 function mount(host,initial,save,onCheck){
  let pts=initial.slice(),cells='',grid='';
  for(let y=9;y>0;y--){
   const edge=10-y;
   grid+='<path d="M10 '+(edge*10)+'H105 M'+(edge*10)+' 5V100"/>';
   grid+='<text x="5" y="'+(edge*10+1.6)+'">'+y+'</text><text x="'+(edge*10)+'" y="106">'+(edge-1)+'</text>';
   for(let x=1;x<=9;x++)cells+='<button type="button" data-xy="'+x+','+y+'" aria-label="x '+x+', y '+y+'" tabindex="-1"></button>';
  }
  // Zoom is a view of the same 81 positions. The answer always uses real x,y values.
  const ranges=axis=>'<div role="group" aria-label="'+(axis==='x'?'가로':'세로')+' 범위"><span>'+axis+'</span>'+
   [1,5].map(n=>'<button type="button" data-axis="'+axis+'" data-from="'+n+'" aria-label="'+axis+' '+n+'부터 '+(n+4)+'까지">'+n+'–'+(n+4)+'</button>').join('')+'</div>';
  host.className='draw-plane';
  host.innerHTML='<div class="draw-meta"><span>다시 누르면 지워집니다.</span><b aria-live="polite"></b><button type="button" data-zoom aria-pressed="false">확대</button></div>'+
   '<div class="draw-ranges" hidden>'+ranges('x')+ranges('y')+'</div>'+
   '<div class="draw-frame"><svg aria-hidden="true" viewBox="0 0 110 110"><g>'+grid+'</g><path class="axes" d="M10 4V100H105 M8 6L10 4L12 6 M103 98L105 100L103 102"/><path d="M100 5V100"/><text x="100" y="106">9</text><text x="5" y="5">y</text><text x="106" y="106">x</text></svg>'+
   '<div class="draw-cells" role="group" aria-label="산점도. 방향키로 이동하고 스페이스로 점을 찍거나 지우세요.">'+cells+'</div></div>'+
   '<div class="draw-coords" role="status"></div><div class="draw-tools"><button type="button" data-undo>한 점 취소</button>'+
   (onCheck?'<button type="button" data-check>정답 확인</button>':'<span>네 점을 찍으면 답안이 저장됩니다.</span>')+'</div>';
  const el=s=>host.querySelector(s),keys=[...host.querySelectorAll('[data-xy]')];
  const zoom=el('[data-zoom]'),rangeBox=el('.draw-ranges'),svg=el('.draw-frame svg');
  const whole=svg.innerHTML,limits={x:1,y:1};
  let enlarged=false;
  function inRange(b){
   const [x,y]=b.dataset.xy.split(',').map(Number);
   return !enlarged||(x>=limits.x&&x<limits.x+5&&y>=limits.y&&y<limits.y+5);
  }
  function zoomView(){
   const {x,y}=limits;
   let marks='';
   if(enlarged){
    for(let i=0;i<5;i++){
     const pos=(i+1)*10;
     marks+='<path d="M10 '+pos+'H50 M'+pos+' 10V50"/>'+
      '<text x="3.8" y="'+(pos+1.4)+'">'+(y+4-i)+'</text><text x="'+pos+'" y="58">'+(x+i)+'</text>';
    }
    marks+='<text x="3.8" y="4.5">y</text><text x="57" y="58">x</text>';
   }
   svg.setAttribute('viewBox',enlarged?'0 0 60 60':'0 0 110 110');
   svg.innerHTML=enlarged?marks:whole;
   host.classList.toggle('is-zoomed',enlarged);
   rangeBox.hidden=!enlarged;
   zoom.textContent=enlarged?'전체 보기':'확대';
   zoom.setAttribute('aria-pressed',String(enlarged));
   rangeBox.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(limits[b.dataset.axis]===Number(b.dataset.from))));
   keys.forEach(b=>b.hidden=!inRange(b));
   rove(keys.find(b=>!b.hidden&&b.tabIndex===0)||keys.find(b=>b.dataset.xy===(enlarged?x+','+y:'1,1')));
  }
  function reveal(b){
   const [x,y]=b.dataset.xy.split(',').map(Number);
   limits.x=x>5?5:1;limits.y=y>5?5:1;
  }
  keys[72].tabIndex=0;
  zoom.onclick=()=>{
   enlarged=!enlarged;
   if(enlarged)reveal(keys.find(b=>b.tabIndex===0));
   zoomView();
  };
  rangeBox.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   limits[b.dataset.axis]=Number(b.dataset.from);zoomView();
  });
  function redraw(){
   el('.draw-meta b').textContent=pts.length+' / 4';
   el('.draw-coords').textContent=pts.length?pts.map(p=>'('+p.replace(',',', ')+')').join('  '):'가로 x, 세로 y를 확인하세요.';
   keys.forEach(b=>b.setAttribute('aria-pressed',String(pts.includes(b.dataset.xy))));
   el('[data-undo]').disabled=!pts.length;
   if(onCheck)el('[data-check]').disabled=pts.length!==4;
  }
  function change(next){
   if(next.length>4){el('.draw-coords').textContent='먼저 바꿀 점을 눌러 지우세요.';return}
   if(save(next)===false)return;
   pts=next;redraw();
  }
  function rove(b){keys.forEach(k=>k.tabIndex=k===b?0:-1)}
  keys.forEach((b,index)=>{
   b.onclick=()=>{rove(b);const p=b.dataset.xy;change(pts.includes(p)?pts.filter(x=>x!==p):pts.concat(p))};
   b.onkeydown=e=>{
    let d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];if(!d)return;
    e.preventDefault();if((d===-1&&index%9===0)||(d===1&&index%9===8))return;
    const to=keys[index+d];
    if(to){
     if(to.hidden){reveal(to);zoomView()}
     rove(to);to.focus({preventScroll:true});
    }
   };
  });
  el('[data-undo]').onclick=()=>change(pts.slice(0,-1));
  if(onCheck)el('[data-check]').onclick=()=>{if(pts.length===4)onCheck(encode(pts))};
  redraw();
 }
 function update(e,index,points){
  const answers=e.answers.slice(),drawings={...e.drawings};
  answers[index]=points.length===4?encode(points):null;
  if(!points.length||points.length===4)delete drawings[index];else drawings[index]=points;
  const next={...e,answers,drawings};if(!Object.keys(drawings).length)delete next.drawings;return next;
 }
 function initial(e){return e.answers[e.index]?decode(e.answers[e.index]):e.drawings?.[e.index]||[]}
 return Object.freeze({drawing,accepts,prompt,valid,drafts,encode,decode,mount,update,initial});
})();

