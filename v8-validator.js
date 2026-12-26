'use strict';
window.V8Validator=(()=>{
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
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
// Shared consistency rules for a completed 10-question practice round and its records.
function validRoundStat(s){
 const n=x=>Number.isSafeInteger(x)&&x>=0&&x<=100000000, obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(!obj(s)||!['attempt','correct','rounds','best'].every(k=>n(s[k]))||s.correct>s.attempt||s.rounds*10>s.attempt||s.best>100||s.best%10!==0||(!s.rounds&&s.best!==0))return false;
 if(s.rounds){const b=s.best/10;if(s.correct<b||s.attempt-s.correct<10-b||s.correct>s.attempt-s.rounds*10+s.rounds*b)return false}
 if(s.checks!==undefined){
  if(!obj(s.checks))return false;
  for(const [key,c] of Object.entries(s.checks)){
   if(key!=='1'||!obj(c)||!['rounds','best','last','streak'].every(k=>n(c[k]))||typeof c.mastered!=='boolean'||c.rounds>s.rounds||c.best>s.best||c.best%10||c.last%10||c.last>c.best||c.streak>2||c.streak>c.rounds||(!c.rounds&&(c.best||c.last||c.streak||c.mastered))||((c.last>=90)!==(c.streak>0))||(c.streak===2&&!c.mastered)||(c.mastered&&(c.rounds<2||c.best<90||s.correct<18))||s.correct<c.streak*9)return false;
  }
 }
 return true;
}
function validScorePair(r,id,oldSize,newSize){
 if(!r||r.unitId!==id||![r.attempts,r.bestCorrect,r.lastCorrect].every(v=>Number.isSafeInteger(v)&&v>=0&&v<=100000000))return false;
 const best=r.bestSize??oldSize,last=r.lastSize??oldSize;
 if(![oldSize,newSize].includes(best)||![oldSize,newSize].includes(last)||r.bestCorrect>best||r.lastCorrect>last)return false;
 const diff=r.bestCorrect*last-r.lastCorrect*best;
 return diff>=0&&(r.attempts!==1||diff===0)&&(r.attempts>0||(!r.bestCorrect&&!r.lastCorrect));
}
function validExamRecord(r,id,oldSize,newSize){
 return validScorePair(r,id,oldSize,newSize);
}
function validNoteMeta(n){return !!n&&Number.isSafeInteger(n.wrongCount)&&n.wrongCount>=1&&n.wrongCount<=100000000&&Number.isInteger(n.reviewStreak)&&n.reviewStreak>=0&&n.reviewStreak<=2&&Number.isFinite(n.updated)&&n.updated>=0}


  // Exact lesson graders, lazily initialized for integrity checking.
  const bankFactories={
"grade3-2-9":()=>window.Applications2,
"grade3-3-5":()=>window.Applications3,
"grade3-2-1":()=>{
const Bank=(()=>{

'use strict';
const LEGACY_KEY='mathkoni_poly_step_2_1_v1', KEY='mathkoni_poly_step_2_1_v2', VERSION=5;
const TOPICS=[
 {id:1,level:'기초',title:'분배법칙과 전개 과정',example:'각 항을 빠짐없이 곱하기',rule:'한 다항식의 각 항을 다른 다항식의 모든 항에 각각 곱합니다. 이항식끼리 곱하면 정리하기 전에는 네 개의 곱이 생깁니다.'},
 {id:2,level:'기초',title:'이항식 × 이항식',example:'(2x + 3)(x − 4)',rule:'두 항과 두 항을 각각 곱합니다. 계수끼리 곱하고, 같은 문자의 지수는 더한 다음 동류항의 계수를 더하거나 뺍니다.'},
 {id:3,level:'기초',title:'이항식 × 삼항식',example:'(x − 2)(x + y + 3)',rule:'두 항을 각각 삼항식의 세 항에 곱합니다. 여섯 개의 곱을 빠짐없이 구하고 동류항을 정리합니다.'},
 {id:4,level:'기본',title:'삼항식 × 삼항식',example:'(x + y − 2)(2x − y + 3)',rule:'세 항을 다른 세 항에 각각 곱합니다. 아홉 개의 곱을 구한 뒤 문자와 지수가 모두 같은 항끼리 모읍니다.'},
 {id:5,level:'기본',title:'특정 항의 계수 구하기',example:'전개식에서 xy, x², 상수항',rule:'구하려는 항이 생기는 곱만 골라 계산할 수 있습니다. 같은 항이 여러 번 생기면 계수를 모두 더합니다.'},
 {id:6,level:'기본',title:'미지의 계수 구하기',example:'전개식의 계수로 A, B 구하기',rule:'문자와 지수가 같은 항의 계수를 비교합니다. 주어진 계수 조건을 식으로 바꾸고 상수의 값을 구한 뒤 물어본 값을 계산합니다.'},
 {id:7,level:'기본',title:'도형의 넓이와 겉넓이',example:'직사각형 · 직육면체',rule:'직사각형의 넓이는 가로와 세로의 곱입니다. 직육면체의 겉넓이는 서로 다른 세 면의 넓이의 합의 2배입니다. 길이가 양수인 범위에서 곱을 전개합니다.'},
 {id:8,level:'발전',title:'혼합 계산과 오류 바로잡기',example:'항 누락 확인, 두 곱의 합과 차',rule:'모든 항의 곱을 확인합니다. 여러 곱을 계산할 때는 괄호 앞의 부호와 계수를 각 항에 적용하고 마지막으로 동류항을 정리합니다.'},
 {id:9,level:'발전',title:'고차항의 계수 구하기',example:'x³, x⁴항을 만드는 곱 찾기',rule:'같은 문자를 곱하면 지수를 더합니다. 원하는 지수가 되는 항의 조합만 골라 그 계수를 곱한 뒤 모두 더합니다.'},
 {id:10,title:'핵심·보충 유형 종합',example:'핵심·보충 6개 유형 균형 출제',rule:'교과서 핵심 및 보충 유형 6개를 골고루 연습합니다.'}
];
const $=s=>document.querySelector(s),app=$('#app');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topic=id=>TOPICS.find(t=>t.id===id);
const ONE='';
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function F(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d===0)throw Error('invalid number');if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const fr=c=>Array.isArray(c)?c:F(c);
const fa=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fm=(a,b)=>F(a[0]*b[0],a[1]*b[1]),fn=a=>[-a[0],a[1]],fd=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const order='xyabcd';
function normalKey(s){return [...s].sort((a,b)=>order.indexOf(a)-order.indexOf(b)).join('')}
function compareKey(a,b){return b.length-a.length||[...a].reduce((v,c,i)=>v||(order.indexOf(c)-order.indexOf(b[i])),0)}
const keys=p=>Object.keys(p).sort(compareKey);
const coeff=(p,k)=>p[k]||F(0);
function term(c,k=ONE){c=fr(c);return c[0]?{[normalKey(k)]:c}:{}}
function add(...ps){const r={};for(const p of ps)for(const [k,c] of Object.entries(p)){let v=fa(coeff(r,k),c);if(v[0])r[k]=v;else delete r[k]}return r}
function scale(p,c){c=fr(c);return add(...keys(p).map(k=>term(fm(coeff(p,k),c),k)))}
function mul(p,q){let r={};for(const a of keys(p))for(const b of keys(q)){const k=normalKey(a+b);if(k.length>8)throw Error('degree');r=add(r,term(fm(p[a],q[b]),k));if(Object.keys(r).length>80)throw Error('too many terms')}return r}
const sub=(p,q)=>add(p,scale(q,-1));
const key=p=>JSON.stringify(keys(p).map(k=>[k,...p[k]]));
const eq=(p,q)=>key(p)===key(q);
const num=n=>String(n).replace(/-/g,'−');
const unit=s=>'<span class="unit">'+s+'</span>';
const signed=(sg,s)=>'<span class="signed"><span class="op">'+sg+'</span>'+unit(s)+'</span>';
const line=(...items)=>'<div class="math mathline">'+items.join('')+'</div>';
const frac=(n,d)=>'<span class="fraction"><span>'+n+'</span><span>'+d+'</span></span>';
function mono(k){let s='';for(const c of order){const n=[...k].filter(x=>x===c).length;if(n)s+='<i>'+c+'</i>'+(n>1?'<sup>'+n+'</sup>':'')}return s?'<span class="mono">'+s+'</span>':''}
function absHTML(c,k=''){c=fr(c);const [n,d]=[Math.abs(c[0]),c[1]];return (d===1?(n===1&&k?'':String(n)):frac(n,d))+mono(k)}
function atom(c,k=''){c=fr(c);return (c[0]<0?'−':'')+absHTML(c,k)}
function raw(ts){const a=ts.filter(([c])=>fr(c)[0]);if(!a.length)return unit('0');return a.map(([c,k],i)=>i?signed(fr(c)[0]<0?'−':'+',absHTML(c,k)):unit(atom(c,k))).join('')}
const fmt=p=>raw(keys(p).map(k=>[p[k],k]));
const tuple=p=>keys(p).map(k=>[p[k],k]);
const bracket=p=>'<span class="factor"><span class="paren">(</span><span class="factor-terms">'+fmt(p)+'</span><span class="paren">)</span></span>';
const prodHTML=(p,q)=>line(bracket(p),bracket(q));
const st=(text,math='')=>({text,math});
function rng(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
const newSeed=()=>Math.floor(Math.random()*4294967296)>>>0;
const newRef=id=>({id,seed:newSeed()});
function pieces(p,q){return tuple(p).flatMap(([c,k])=>tuple(q).map(([d,l])=>[fm(c,d),normalKey(k+l)]))}
function table(p,q,reveal=Infinity){
 const a=tuple(p),b=tuple(q);let i=0;
 return '<div class="product-grid-wrap"><table class="product-grid math" aria-label="항별 곱셈표"><thead><tr><th scope="col">×</th>'+b.map(([c,k])=>'<th scope="col">'+atom(c,k)+'</th>').join('')+'</tr></thead><tbody>'+a.map(([c,k],row)=>'<tr><th scope="row">'+atom(c,k)+'</th>'+b.map(([d,l])=>{const n=i++;return '<td class="'+(n<reveal?'pg-revealed':'pg-hidden')+'">'+(n<reveal?atom(fm(c,d),normalKey(k+l)):'?')+'</td>'}).join('')+'</tr>').join('')+'</tbody></table></div>';
}
function colorFor(k,p){const i=keys(p).indexOf(k);return i<0?'highlight3':'poly-color-'+(i%4)}
function groupedHTML(ts){const result=add(...ts.map(([c,k])=>term(c,k)));const ks=[...new Set(ts.map(t=>t[1]))].sort(compareKey);return line(...ks.map((k,i)=>{const g=ts.filter(t=>t[1]===k);let h=g.length===1&&fr(g[0][0])[0]>0?raw(g):'('+raw(g)+')';return '<span class="group-chunk '+colorFor(k,result)+'">'+(i?'<span class="group-plus">+</span>':'')+h+'</span>'}))}
function expandSteps(p,q){const ps=pieces(p,q),a=keys(p).length,b=keys(q).length,result=mul(p,q);
 return [st(a+'개 항 각각을 다른 식의 '+b+'개 항에 곱합니다. 모두 '+a*b+'개의 곱이 생깁니다.',table(p,q,b)),
 st('나머지 항도 빠짐없이 곱합니다. 음수의 부호와 지수에 주의하세요.',table(p,q)),
 st('곱을 모두 더하고, 문자와 지수가 같은 항끼리 모읍니다.',line(raw(ps))+groupedHTML(ps)),
 st('동류항의 계수를 계산하여 전개식을 정리합니다.',line(unit('='),fmt(result)))];
}
function coefficientSteps(p,q,wanted){const ts=pieces(p,q).filter(t=>t[1]===wanted),v=coeff(mul(p,q),wanted);
 const pairs=tuple(p).flatMap(([c,k])=>tuple(q).filter(([d,l])=>normalKey(k+l)===wanted).map(([d,l])=>unit('('+atom(c,k)+')×('+atom(d,l)+')')));
 return [st(wanted?'곱한 문자의 종류와 지수를 확인하여 '+plainMono(wanted)+'항이 나오는 곱을 찾습니다.':'문자가 없는 두 항을 곱하면 상수항이 생깁니다.',pairs.length?line(...pairs.map((h,i)=>i?unit('+')+h:h)):line(unit('해당하는 곱 없음'))),
 st('해당 곱에서 생긴 항의 계수를 모두 더합니다.',line(raw(ts))),
 st('구하는 '+(wanted?'계수':'상수항')+'입니다.',line(fmt(term(v))))];
}
const plainMono=k=>{let s='';for(const c of order){const n=[...k].filter(x=>x===c).length;if(n)s+=c+(n>1?['','','²','³','⁴','⁵','⁶','⁷','⁸'][n]:'')}return s};
function question(ref){
 const level=ref.level||2,max=level===1?3:level===2?5:7;
 const R=rng(ref.seed),int=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[int(0,a.length-1)],nz=(a=-max,b=max)=>{let v;do{v=int(a,b)}while(!v);return v};
 const pos=()=>int(1,max);
 const poly=ts=>add(...ts.map(([c,k])=>term(c,k)));
 const build=ks=>poly(ks.map(k=>[nz(),k]));
 const nonzero=()=>nz(-max,max);
 let q={id:ref.id,kind:'input',scalar:false,prompt:'다음 식을 전개하여 동류항을 정리하시오.',formula:'',diagram:'',steps:[],answer:{},bases:[ONE],vars:[],audit:null};
 const exp=(p,r)=>{q.formula=prodHTML(p,r);q.answer=mul(p,r);q.steps=expandSteps(p,r);q.audit={kind:'expand',p,r};};
 const target=(p,r,k)=>{q.scalar=true;q.prompt=k?'다음 식의 전개식에서 '+plainMono(k)+'항의 계수를 구하시오.':'다음 식의 전개식에서 상수항을 구하시오.';q.formula=prodHTML(p,r);q.answer=term(coeff(mul(p,r),k));q.steps=coefficientSteps(p,r,k);q.audit={kind:'coef',p,r,k};};
 switch(ref.id){
 case 1:{
  const p=build(R()<.5?['x','']:['x','y']),r=build(R()<.5?['x','']:['y','']);
  const a=tuple(p),b=tuple(r),ts=pieces(p,r),miss=int(0,ts.length-1),[c,k]=ts[miss];
  q.prompt='분배법칙에 따라 네 개의 곱을 적었습니다. 빈칸에 알맞은 항을 구하시오.';
  // Use explicit sum of parenthesized signed terms; the blank is one complete signed term.
  q.formula=prodHTML(p,r)+line(unit('='),...ts.flatMap(([v,l],i)=>[...(i?[unit('+')]:[]),unit(i===miss?'<span class="blank-term" aria-label="빈칸">□</span>':'('+atom(v,l)+')')]));
  q.answer=term(c,k);q.steps=[st('왼쪽 식의 각 항을 오른쪽 식의 두 항에 순서대로 곱합니다.',table(p,r,0)),st('빈칸은 '+(Math.floor(miss/b.length)+1)+'번째 행과 '+(miss%b.length+1)+'번째 열의 곱입니다. 부호와 문자를 확인하세요.',line(unit('('+atom(...a[Math.floor(miss/b.length)])+')'),unit('×'),unit('('+atom(...b[miss%b.length])+')'))),st('해당 항의 곱을 계산합니다.',line(fmt(q.answer)))];
  q.audit={kind:'blank',p,r,miss};break;}
 case 2:{
  let p,r;const variant=R();if(variant<.25){p=build(['a','b']);r=build(['c','d'])}else if(variant<.5){p=build(['x','y']);r=build(['x','y'])}else{p=build(['x','']);r=build(R()<.75?['x','']:['y',''])}
  if(level>1&&variant>=.5&&R()<(level===3?.45:.12))p=poly([[F(nonzero(),pick([2,3,4])),'x'],[nonzero(),'']]);
  exp(p,r);break;}
 case 3:{
  const p=build(R()<.6?['x','']:['x','y']),r=build(['x','y','']);exp(p,r);if(R()<.25){q.formula=prodHTML(r,p);q.steps=expandSteps(r,p);q.audit={kind:'expand',p:r,r:p}}break;}
 case 4:{
  const p=build(['x','y','']),r=build(['x','y','']);exp(p,r);break;}
 case 5:{
  const p=build(R()<.5?['x','y']:['x','']),r=build(R()<.5?['x','']:['x','y']);
  const ks=[...new Set(pieces(p,r).map(t=>t[1]))];const k=pick(ks);target(p,r,k);break;}
 case 6:{
  const p=pick(level===1?[2,3]:[2,3,4,5]),A=nonzero(),B=nonzero(),c=nonzero();
  const same=R()<.55,v=same?'x':'y',lhs=poly([[p,'x'],[c,'']]),rhs=poly([[A,v],[B,'']]);
  const firstKey=same?'xx':'xy',first=p*A,useLinear=level>1&&same&&R()<.65,secondKey=useLinear?'x':'',second=useLinear?p*B+c*A:c*B;
  const plus=R()<.5,goal=plus?'A + B':'A − B';
  q.scalar=true;q.prompt='전개식에서 '+plainMono(firstKey)+'항의 계수가 '+num(first)+', '+(useLinear?'x항의 계수가 ':'상수항이 ')+num(second)+'일 때, 상수 A, B에 대하여 '+goal+'의 값을 구하시오.';
  const left=unit('('+p+'<i>x</i> '+(c<0?'− ':'+ ')+Math.abs(c)+')'),right=unit('(A<i>'+v+'</i> + B)');
  q.formula=line(left,right);q.answer=term(A+(plus?B:-B));
  q.steps=[st(plainMono(firstKey)+'항은 '+p+'x와 A'+v+'의 곱에서 생깁니다.',line(unit(p+'A'),unit('='),unit(num(first)),unit('⇒'),unit('A = '+num(A)))),
   useLinear?st('x항은 '+p+'x와 B의 곱, '+num(c)+'와 Ax의 곱에서 생깁니다.',line(unit(p+'B '+(c<0?'− ':'+ ')+Math.abs(c)+'A'),unit('='),unit(num(second)))+line(unit(p+'B'),unit('='),unit(num(second)),unit('−'),unit('('+num(c*A)+')'),unit('='),unit(num(p*B)),unit('⇒'),unit('B = '+num(B)))):st('상수항은 두 상수항의 곱입니다.',line(unit(num(c)+'B'),unit('='),unit(num(second)),unit('⇒'),unit('B = '+num(B)))),
   st('두 값을 물어본 식에 대입합니다.',line(unit(num(A)),unit(plus?'+':'−'),unit('('+num(B)+')'),unit('='),fmt(q.answer)))];
  q.audit={kind:'unknown',p:lhs,r:rhs,A,B,firstKey,first,secondKey,second,plus};break;}
 case 7:{
  if(level===3&&R()<.55){
   const p=poly([[pos(),'x'],[pos(),'y']]),r=poly([[pos(),'x'],[pos(),'y']]),h=poly([[pos(),'x'],[pos(),'y']]);
   const a=mul(p,r),b=mul(r,h),c=mul(h,p);q.answer=scale(add(a,b,c),2);
   q.prompt='가로, 세로, 높이가 아래와 같은 직육면체의 겉넓이를 다항식으로 나타내시오. (x, y는 양수이다.)';
   q.formula='<div class="solid-lengths"><div><span>가로</span>'+line(fmt(p))+'</div><div><span>세로</span>'+line(fmt(r))+'</div><div><span>높이</span>'+line(fmt(h))+'</div></div>';
   q.diagram='<div class="solid-diagram" aria-label="직육면체 모양"><svg viewBox="0 0 210 120" width="210" height="120" role="img" aria-label="직육면체의 앞면, 윗면, 옆면"><path d="M25 42 L130 42 L130 108 L25 108 Z" fill="#e7f1e5" stroke="#6b786c" stroke-width="1.5"/><path d="M25 42 L80 10 L185 10 L130 42 Z" fill="#e8f0fb" stroke="#60758c" stroke-width="1.5"/><path d="M130 42 L185 10 L185 77 L130 108 Z" fill="#fff0e4" stroke="#9c806c" stroke-width="1.5"/><g font-size="12" fill="#444" text-anchor="middle"><text x="78" y="78">앞면</text><text x="105" y="28">윗면</text><text x="157" y="64">옆면</text></g></svg></div>';
   q.steps=[st('서로 다른 세 면의 넓이를 구합니다. 가로×세로, 세로×높이, 높이×가로입니다.',prodHTML(p,r)+line(unit('='),fmt(a))+prodHTML(r,h)+line(unit('='),fmt(b))+prodHTML(h,p)+line(unit('='),fmt(c))),st('각 면과 마주 보는 면의 넓이가 같으므로 세 넓이의 합에 2를 곱합니다.',line(unit('2'),bracket(add(a,b,c)))),st('분배법칙으로 계산합니다.',line(fmt(q.answer)))];q.audit={kind:'surface',p,r,h};
  }else{
   const p=poly([[pos(),'x'],[pos(),'']]),r=poly([[pos(),R()<.5?'x':'y'],[pos(),'']]);exp(p,r);
   q.prompt='다음 직사각형의 넓이를 다항식으로 나타내시오. (x, y는 양수이고 길이 단위는 생략한다.)';
   q.formula='';q.diagram='<div class="diagram rect-diagram"><div class="rect-top math">'+fmt(p)+'</div><div class="rect-body"><div class="rect-shape" aria-label="직사각형"></div><div class="rect-side math">'+fmt(r)+'</div></div><p>직사각형 (그림은 실제 비율과 다를 수 있음)</p></div>';
   q.steps.unshift(st('직사각형의 넓이는 가로의 길이와 세로의 길이의 곱입니다.',prodHTML(p,r)));
  }break;}
 case 8:{
  if(R()<.45){
   const p=build(['x','y']),r=build(['x','y']),parts=pieces(p,r),miss=int(0,3);q.answer=mul(p,r);const wrong=add(...parts.filter((_,i)=>i!==miss).map(([c,k])=>term(c,k)));
   q.prompt='다음은 어떤 학생의 전개 결과입니다. 잘못된 계산을 바르게 고쳐 최종 전개식을 입력하시오.';
   q.formula=prodHTML(p,r)+line(unit('='),fmt(wrong));q.steps=[st('분배법칙에 따라 네 개의 곱을 확인합니다.',table(p,r)),st('제시된 전개식에는 하나의 곱이 빠졌습니다.',line(unit('빠진 항:'),fmt(term(...parts[miss])))),st('모든 항의 곱을 더하고 동류항을 정리합니다.',line(fmt(q.answer)))];q.audit={kind:'expand',p,r};
  }else{
   const p=build(['x','y']),r=build(['x','y']),u=build(['x','']),v=build(['y','']),k=level===1?pick([-1,1]):pick([-3,-2,-1,1,2,3]);
   const pr=mul(p,r),uv=mul(u,v);q.answer=add(pr,scale(uv,k));q.formula=line(bracket(p),bracket(r),unit(k<0?'−':'+'),...(Math.abs(k)!==1?[unit(String(Math.abs(k)))]:[]),bracket(u),bracket(v));
   q.steps=[st('첫 번째 곱을 분배법칙으로 전개합니다.',table(p,r)+line(fmt(pr))),st('두 번째 곱을 전개한 다음 괄호 앞의 계수와 부호를 적용합니다.',table(u,v)+line(unit(num(k)),bracket(uv),unit('='),fmt(scale(uv,k)))),st('두 전개식을 더하고 동류항을 정리합니다.',line(raw([...tuple(pr),...tuple(scale(uv,k))]))+line(unit('='),fmt(q.answer)))];
   q.audit={kind:'mixed',p,r,u,v,k};
  }break;}
 case 9:{
  const p=build(R()<.5?['xxx','xx','']:['xxx','x','']),r=build(level===1?['xx','']:['xx','x','']);
  const possible=[...new Set(pieces(p,r).map(t=>t[1]))].filter(k=>k.length===3||k.length===4);
  target(p,r,pick(possible));break;}
 default:throw Error('invalid topic')
 }
 q.vars=[...new Set(keys(q.answer).join('').split(''))].filter(Boolean).sort((a,b)=>order.indexOf(a)-order.indexOf(b));
 if(!q.scalar)q.vars=[...new Set([...q.vars,...(q.audit.p?keys(q.audit.p).join(''):'').split(''),...(q.audit.r?keys(q.audit.r).join(''):'').split('')])].filter(Boolean).sort((a,b)=>order.indexOf(a)-order.indexOf(b));
 if(q.scalar&&ref.id!==6&&ref.id!==9&&R()<.25){q.kind='choice';let opts=[q.answer];for(let i=1;opts.length<4;i++){let c=add(q.answer,term(pick([-1,1])*i));if(!opts.some(x=>eq(x,c)))opts.push(c)}for(let i=3;i>0;i--){const j=int(0,i);[opts[i],opts[j]]=[opts[j],opts[i]]}q.choices=opts}
 return q;
}
// Exact rational expression parser; no eval or executable expressions.
function compactMath(s){return /[0-9.]\s+(?=[0-9.])/.test(s)?null:s.replace(/\s+/g,'')}
function parseNumber(value){try{let s=compactMath(String(value??'').normalize('NFKC').trim().replace(/[−–－]/g,'-'));if(!s||s.length>24)return null;let m=s.match(/^([+-]?\d{1,7})\/([+-]?\d{1,7})$/);if(m)return F(+m[1],+m[2]);if(!/^[+-]?(?:\d{1,7}(?:\.\d{1,6})?|\.\d{1,6})$/.test(s))return null;let neg=s.startsWith('-'),a=s.replace(/^[+-]/,'').split('.'),d=10**(a[1]?.length||0);return F((neg?-1:1)*(Number(a[0]||0)*d+Number(a[1]||0)),d)}catch{return null}}
function parseInputs(q,values){const c=parseNumber(values?.[0]);return c===null?null:term(c)}
function usesExpression(q,s){return q.kind==='input'&&!q.scalar}
function legacyExpression(q,values){return String(values?.[0]??'')}
function normalizeExpr(s){const supers={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};return compactMath(String(s??'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+[...m].map(c=>supers[c]).join('')).normalize('NFKC').replace(/[−–－]/g,'-').replace(/[×·⋅]/g,'*').replace(/[÷⁄]/g,'/').toLowerCase())}
function parseExpression(value){
 try{
  let s=normalizeExpr(value);if(!s||s.length>160||/[^0-9xyabcd+\-*/^().]/.test(s))return null;
  const tokens=s.match(/(?:\d+(?:\.\d+)?|\.\d+)|[xyabcd+\-*/^()]/g);if(!tokens||tokens.join('')!==s||tokens.length>150)return null;
  let i=0,depth=0;const node=(p,simple=true,compound=false,coefficients=0,vars='',divided=false,atomicVar=false)=>({p,simple,compound,coefficients,vars,divided,atomicVar});
  const scalar=p=>keys(p).every(k=>k===ONE);
  const single=p=>keys(p).length<=1;
  function plus(a,b,minus=false){const common=keys(a.p).some(k=>Object.hasOwn(b.p,k));return node(minus?sub(a.p,b.p):add(a.p,b.p),a.simple&&b.simple&&!common,true)}
  // A displayed coefficient (integer, decimal or fraction) and distinct variable powers
  // are acceptable notation. Products of coefficients, repeated variable factors and
  // powers of compound monomials must be calculated even when mathematically equivalent.
  function product(a,b){const count=a.coefficients+b.coefficients,overlap=[...b.vars].some(v=>a.vars.includes(v));return node(mul(a.p,b.p),a.simple&&b.simple&&!a.compound&&!b.compound&&single(a.p)&&single(b.p)&&count<=1&&!overlap,a.compound||b.compound,count,a.vars+b.vars,a.divided||b.divided,false)}
  function sum(){let a=productExpr();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++];a=plus(a,productExpr(),op==='-')}return a}
  function productExpr(){let a=unary();while(i<tokens.length){let t=tokens[i];if(t==='*'){i++;a=product(a,unary())}else if(t==='/'){i++;let b=unary();if(!scalar(b.p)||!coeff(b.p,ONE)[0])throw Error('divide');a=node(scale(a.p,fd(F(1),coeff(b.p,ONE))),a.simple&&b.simple&&!a.compound&&!b.compound&&!a.divided&&!b.divided&&!b.vars&&b.coefficients===1,a.compound,1,a.vars,true,false)}else if(t==='('||/^[xyabcd]$/.test(t)){a=product(a,unary())}else break}return a}
  function unary(){if(tokens[i]==='+'){i++;return unary()}if(tokens[i]==='-'){i++;const a=unary();return node(scale(a.p,-1),a.simple&&!a.compound,a.compound,a.coefficients,a.vars,a.divided,false)}return power()}
  function power(){let a=primary();if(tokens[i]==='^'){i++;let t=tokens[i++];if(!/^[0-8]$/.test(t??''))throw Error('power');let n=+t;if(n===0&&!keys(a.p).length)throw Error('0^0');let p=term(1);for(let j=0;j<n;j++)p=mul(p,a.p);return node(p,a.simple&&a.atomicVar&&n>=2,a.compound,a.coefficients,a.vars,a.divided,false)}return a}
  function primary(){let t=tokens[i++];if(t==='('){if(++depth>12)throw Error('depth');let a=sum();if(tokens[i++]!==')')throw Error('paren');depth--;return a}
   if(/^[xyabcd]$/.test(t??''))return node(term(1,t),true,false,0,t,false,true);
   const c=parseNumber(t);if(c)return node(term(c),true,false,1);throw Error('token')}
  let a=sum();if(i!==tokens.length)return null;return {answer:a.p,simplified:a.simple};
 }catch{return null}
}
function diagnosis(q,answer,equivalent,simplified){
 if(equivalent&&!simplified)return '식의 값은 같지만 아직 계산이 끝나지 않았어요. 곱셈과 거듭제곱을 계산하고 동류항을 정리해 보세요.';
 if(q.scalar)return '구하려는 계수 또는 상수에 해당하는 항을 다시 확인하세요.';
 if(!answer)return '';
 const expect=keys(q.answer),got=keys(answer);
 if(expect.length&&expect.some(k=>!Object.hasOwn(answer,k)))return '전개 과정에서 빠뜨린 항이 없는지, 동류항을 모두 계산했는지 확인해 보세요.';
 if(got.some(k=>!Object.hasOwn(q.answer,k)))return '문자의 종류와 지수를 확인하고, 동류항끼리만 정리했는지 살펴보세요.';
 if(expect.some(k=>Math.sign(coeff(q.answer,k)[0])!==Math.sign(coeff(answer,k)[0])))return '각 항의 부호를 다시 확인하세요. 특히 음수끼리 곱할 때와 뺄셈에 주의하세요.';
 return '각 항의 계수끼리 곱한 뒤 같은 항의 계수를 정확히 더했는지 확인하세요.';
}

const LEVELS=['자동 조절','기초','기본','도전'];
const CAUSES={sign:'부호 계산',missing:'항 누락·동류항',degree:'문자·지수',simplify:'전개·동류항 정리',coefficient:'계수 비교',calc:'계수 계산'};
const MESSAGES={sign:'곱해지는 두 항의 부호와 뺄셈 기호를 확인해 보세요.',missing:'분배법칙으로 모든 항을 곱했는지, 동류항을 빠짐없이 모았는지 확인해 보세요.',degree:'같은 문자를 곱하면 지수를 더합니다. 문자와 지수가 모두 같은 항끼리만 모아요.',simplify:'식의 값이 같아도 곱셈과 거듭제곱을 계산하고 동류항을 하나로 모은 최종 식으로 나타내야 해요.',coefficient:'구하려는 항이 생기는 곱을 찾고 계수를 정확하게 더해 보세요.',calc:'각 항의 계수끼리 곱한 뒤 동류항의 계수를 다시 계산하세요.'};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rand(0,a.length-1)],shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b},pct=(a,b)=>b?Math.round(a/b*100):0,range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function plainPolynomial(p){return keys(p).map((k,i)=>{let [n,d]=p[k],a=Math.abs(n);let c=d===1?(a===1&&k?'':String(a)):a+'/'+d;let v='';for(let x of order){const n=[...k].filter(y=>y===x).length;if(n)v+=x+(n>1?'^'+n:'')}return (n<0?'-':i?'+':'')+c+v}).join('')||'0'}
function adaptQuestion(ref){let q=question(ref);return {ref:{...ref},type:ref.id,level:ref.level,prompt:q.prompt,expr:q.formula+q.diagram,correct:plainPolynomial(q.answer),kind:q.kind,scalar:q.scalar,choices:q.kind==='choice'?q.choices.map(plainPolynomial):[],key:ref.id+'|'+q.prompt+'|'+q.formula+'|'+q.diagram}}
function generate(type,level=1){return adaptQuestion({id:type,seed:newSeed(),level})}
function validPolyRef(r){return !!(r&&Number.isInteger(r.id)&&r.id>=1&&r.id<=9&&[1,2,3].includes(r.level)&&Number.isInteger(r.seed)&&r.seed>=0&&r.seed<=4294967295)}
function questionSnapshot(q){if(!validPolyRef(q?.ref))return null;try{let out=adaptQuestion(q.ref);if(out.kind==='choice'&&Array.isArray(q.choices)&&q.choices.length===out.choices.length&&new Set(q.choices).size===q.choices.length&&q.choices.every(v=>out.choices.includes(v)))out.choices=q.choices.slice();return out}catch{return null}}
function coreFor(q){return question(q.ref)}
function grade(q,response){
 if(typeof response!=='string'||!response.trim()||response.length>160)return null;
 let core=coreFor(q),answer,simple=true;
 if(q.kind==='choice'){if(!q.choices.includes(response))return null;let x=parseExpression(response);if(!x)return null;answer=x.answer}
 else if(core.scalar){let v=parseNumber(response);if(v===null)return null;answer=term(v)}
 else{let x=parseExpression(response);if(!x)return null;answer=x.answer;simple=x.simplified}
 let equivalent=eq(answer,core.answer),right=equivalent&&simple,cause='calc';
 if(!right){if(equivalent&&!simple)cause='simplify';else if(core.scalar)cause='coefficient';else if(keys(answer).some(k=>!Object.hasOwn(core.answer,k)))cause='degree';else if(keys(core.answer).some(k=>!Object.hasOwn(answer,k)))cause='missing';else if(keys(core.answer).some(k=>Math.sign(coeff(core.answer,k)[0])!==Math.sign(coeff(answer,k)[0])))cause='sign'}
 return {right,cause,answer};
}
function displayAnswer(q){return line(fmt(coreFor(q).answer))}
function responseMarkup(text){return '<span class="student-response">'+esc(text)+'</span>'}
function displayChoice(v){const a=parseExpression(v);return a?line(fmt(a.answer)):responseMarkup(v)}
function questionMarkup(q){let c=coreFor(q);return c.formula+c.diagram}
function solutionMarkup(q,count){let steps=coreFor(q).steps;return '<div class="poly-solution">'+steps.slice(0,count??steps.length).map((s,i)=>'<div class="poly-step"><p><b>'+(i+1)+'단계.</b> '+esc(s.text)+'</p>'+s.math+'</div>').join('')+'</div>'}

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TOPICS.filter(t=>t.id<=7);
function buildQuestion(id){const q=generate(id,1);const spec=q.kind==='choice'?a_C(q.choices.map(a_P),[q.choices.indexOf(q.correct)]):a_I(['답'],[q.correct]);return {raw:q,prompt:q.prompt,display:q.expr,hint:coreFor(q).steps[0]?.text||'문제의 조건을 다시 살펴보세요.',explain:solutionMarkup(q),...spec}}
function checkInput(q,a){try{return !!(grade(q,a[0])?.right===true)}catch(e){return false}}
function validInput(q,a){try{const r=grade(q,a[0]);return r!==null;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-2":()=>{
const Bank=(()=>{

'use strict';
const KEY='mathkoni_grade3_poly_square_2_2_v1';
const TOPICS=[
 [1,'기초','합의 제곱 공식','(x + 4)²','첫 항의 제곱, 두 항의 곱의 2배, 마지막 항의 제곱으로 전개합니다.',5],
 [2,'기초','차의 제곱 공식','(2x − 3)²','(a − b)² = a² − 2ab + b²입니다. 중간항은 −2ab이며, 그 부호는 a와 b의 부호에 따라 달라집니다. 마지막 항 b²은 0 이상입니다.',5],
 [3,'기초','전개식의 빈칸 채우기','(□x + 2)²','제곱항과 중간항의 계수를 비교하고 빈칸에 알맞은 양수를 구합니다.',5],
 [4,'기초','넓이로 공식 이해하기','정사각형의 넓이','합의 제곱은 넓이를 합하고, 차의 제곱은 두 직사각형을 뺀 뒤 겹친 부분을 다시 더합니다.',3],
 [5,'기초','한 문자의 식 전개','(3x − 4)²','괄호 안의 두 항을 각각 제곱하고, 중간항의 계수와 부호를 확인합니다.',5],
 [6,'기초','두 문자의 식 전개','(2x + 5y)²','(px ± qy)²에서 x², xy, y²의 계수를 정확히 계산합니다.',5],
 [7,'기초','분수 계수의 식 전개','(x + 2/3)²','분수의 제곱은 분자와 분모를 각각 제곱하고, 중간항을 약분합니다.',5],
 [19,'기본','수의 제곱 계산','98²','10, 100, 1000처럼 계산하기 쉬운 수의 합이나 차로 나타내어 제곱 공식을 활용합니다.',5],
 [20,'기본','도형의 넓이 나타내기','정사각형 한 변의 길이 변화','바뀐 정사각형 한 변의 길이를 식으로 나타낸 후 제곱하여 전개합니다.',5],
 [8,'기본','음수 계수의 식 전개','(−2x − 3y)²','괄호 전체의 부호를 바꾸어도 제곱은 같습니다. 중간항의 부호는 두 항의 곱으로 판단합니다.',5],
 [9,'기본','계수 비교','(px + a)² = …','항등식에서 같은 차수의 항에 해당하는 계수는 각각 같습니다.',5],
 [10,'기본','분수 계수 비교','(2/3x − 1)² = …','전개한 뒤 분수 계수를 비교하고 정확하게 약분합니다.',5],
 [11,'기본','상수의 부호 조건','a² = k, a > 0','제곱값이 같아도 부호는 다를 수 있습니다. 주어진 양수·음수 조건을 먼저 확인합니다.',5],
 [12,'기본','전개식이 같은 식','(−x − y)²','괄호 전체에 마이너스를 곱해도 제곱한 값은 변하지 않습니다.',5],
 [13,'기본','가능한 계수 모두 구하기','(px − A)² = …','A²의 값에서 가능한 두 값을 구하고 각각에 대응하는 중간항의 계수를 구합니다.',5],
 [14,'기본','올바른 곱셈 공식 찾기','전개식 판단','첫 항과 마지막 항을 각각 제곱하고, 중간항이 두 항의 곱의 2배인지 확인합니다.',5],
 [15,'발전','복합 조건의 계수 비교','B와 A의 관계 주어짐','먼저 전개식의 계수를 비교하여 관계식을 만들고, 추가 조건을 이용해 값을 결정합니다.',5],
 [16,'발전','곱셈 공식의 변형','(x + y)² − 4xy','합의 제곱과 차의 제곱의 차이는 4xy입니다. 두 식의 관계를 이용합니다.',5],
 [17,'발전','계수 관계와 식의 값','ma² + nb²','중간항에서 b와 a의 관계를 찾고 제곱값을 대입하면 부호를 몰라도 계산할 수 있습니다.',5],
 [18,'발전','제곱근과 자연수의 개수','이전 단원 연계','제곱근의 정수 부분이 k이면 k ≤ √n < k+1입니다. 양수 범위에서 제곱하여 자연수의 개수를 셉니다.',5]
].map(([generator,level,title,example,rule,recommended],i)=>({id:i+1,generator,level,title,example,rule,recommended}));
const CORE=TOPICS.filter(t=>t.generator!==18), LINK_ID=TOPICS.find(t=>t.generator===18).id, TOTAL=TOPICS.length;
const topic=id=>TOPICS.find(t=>t.id===Number(id));
const $=s=>document.querySelector(s), app=$('#app');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let t=a%b;a=b;b=t}return a||1}
function F(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw new Error('invalid rational');if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const fr=x=>Array.isArray(x)?x:F(x), add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), neg=x=>F(-x[0],x[1]), sub=(x,y)=>add(x,neg(y)), mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]), div=(x,y)=>F(x[0]*y[1],x[1]*y[0]), sq=x=>mul(x,x), times=(x,y)=>mul(fr(x),fr(y)), eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const fmtN=x=>{x=fr(x);return x[1]===1?String(x[0]):x[0]+'/'+x[1]};
const abs=x=>F(Math.abs(x[0]),x[1]);
const power=s=>s.replace(/([a-z])2/g,'$1²');
function mon(c,k=''){c=fr(c);if(!c[0])return '0';let a=abs(c),sign=c[0]<0?'−':'';return sign+(k&&eq(a,F(1))?'':fmtN(a))+power(k)}
function poly(p){let items=Object.entries(p).filter(([,v])=>v[0]);if(!items.length)return '0';return items.map(([k,c],i)=>i?(c[0]<0?' − ':' + ')+mon(abs(c),k):mon(c,k)).join('')}
function bin(p,q,v='x',w=''){return '('+mon(p,v)+(q[0]<0?' − ':' + ')+mon(abs(q),w)+')'}
function square(p,q,v='x',w=''){return {[v+'2']:sq(p),[v+w]:times(2,mul(p,q)),[w?w+'2':'']:sq(q)}}
const plusMinus=(a)=>a[0]<0?'−':'+';const mid=(a,b)=>times(2,mul(a,b));
const math=s=>'<div class="math formula-line">'+esc(s).replace(/(-?\d+)\/(\d+)/g,'<span class="fraction"><span>$1</span><span>$2</span></span>').replace(/√(\([^)]+\)|[0-9a-zA-Z]+)/g,'<span class="r-fallback"><span class="r-glyph" aria-hidden="true">√</span><span class="r-body">$1</span></span>')+'</div>';
const lines=(...s)=>s.map(math).join('');
const step=(text,formula='')=>({text,formula});
function rng(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function shuffle(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const newRef=id=>({id,seed:Math.floor(Math.random()*4294967296)>>>0});
function areaSVG(a,b,minus=false,showAreas=false){
 // Uniform length scale. For a difference, each removed strip is a by b; the darker corner is their overlap.
 let total=minus?a:a+b, left=minus?a-b:a, scale=174/total,L=left*scale,B=b*scale,x=65,y=25,X=x+L,Y=y+L,E=x+174,D=y+174;
 let svg='<svg viewBox="0 0 294 230" role="img" aria-label="'+(minus?'차의 제곱: 두 직사각형을 제거하고 겹친 작은 정사각형을 다시 더합니다.':'합의 제곱: 네 부분의 넓이를 합합니다.')+'" class="area-svg"><rect x="'+x+'" y="'+y+'" width="174" height="174" fill="#e8f0fb" stroke="#607a9c" stroke-width="1.4"/>';
 if(minus){svg+='<rect x="'+X+'" y="'+y+'" width="'+B+'" height="174" fill="#d68b80" fill-opacity=".34" stroke="#b36d62"/><rect x="'+x+'" y="'+Y+'" width="174" height="'+B+'" fill="#d68b80" fill-opacity=".34" stroke="#b36d62"/><rect x="'+X+'" y="'+Y+'" width="'+B+'" height="'+B+'" fill="#f6d49b" stroke="#ab8245"/><rect x="'+x+'" y="'+y+'" width="'+L+'" height="'+L+'" fill="none" stroke="#557aa8" stroke-width="2"/>'}
 else{svg+='<rect x="'+X+'" y="'+y+'" width="'+B+'" height="'+L+'" fill="#fff0e4" stroke="#c99767"/><rect x="'+x+'" y="'+Y+'" width="'+L+'" height="'+B+'" fill="#fff0e4" stroke="#c99767"/><rect x="'+X+'" y="'+Y+'" width="'+B+'" height="'+B+'" fill="#e6efe2" stroke="#78966f"/>'}
 const txt=(xx,yy,t,size=13)=>'<text x="'+xx+'" y="'+yy+'" text-anchor="middle" dominant-baseline="middle" fill="#414141" font-size="'+size+'">'+esc(t)+'</text>';
 svg+=txt(x+L/2,14,minus?(a-b):a)+txt(X+B/2,14,b)+txt(x-14,y+L/2,minus?(a-b):a)+txt(x-14,Y+B/2,b);
 if(minus)svg+=txt(E+20,y+87,a);
 if(showAreas){if(L>=35)svg+=txt(x+L/2,y+L/2,minus?'(a−b)²':'a²');if(B>=24){svg+=txt(X+B/2,Y+B/2,'b²',11);if(L>=32&&!minus)svg+=txt(X+B/2,y+L/2,'ab',11)+txt(x+L/2,Y+B/2,'ab',11)}}
 return svg+'</svg>';
}
function question(ref){
 let r=rng(ref.seed), rand=(a,b)=>a+Math.floor(r()*(b-a+1)), sign=()=>r()<.5?-1:1, id=topic(ref.id).generator, q={id:ref.id,kind:'fields',prompt:'',formulas:[],fields:[],steps:[],diagram:'',detail:''};
 let p=F(rand(2,7)), v=F(rand(2,9)), a,b,c,d,A,B,C,t, ans;
 function field(label,value){q.fields.push({label,answer:fr(value)})}
 function choice(options,corrects){q.kind=corrects.length===1?'choice':'multi';q.options=shuffle(options.map((text,i)=>({text,correct:corrects.includes(i)})),r)}
 function expansion(p,v,w=''){q.kind='poly';q.prompt='다음 식을 전개하여라.';q.formulas=[bin(p,v,'x',w)+'²'];q.answer=square(p,v,'x',w);q.detail='첫 항과 마지막 항은 각각 제곱하고 중간항은 두 항의 곱의 2배인지 확인하세요.';q.steps=[step('괄호 안의 두 항을 확인합니다.',mon(p,'x')+', '+mon(v,w)),step('제곱 공식에 대입합니다. 첫 항과 마지막 항은 제곱하고, 중간항은 두 항의 곱에 2를 곱합니다.','('+mon(p,'x')+')² + 2 × ('+mon(p,'x')+') × ('+mon(v,w)+') + ('+mon(v,w)+')²'),step('각 항을 계산하고 정리합니다.',poly(q.answer))]}
 if(id===1||id===2){
  if(r()<.25){
   let minus=id===2;q.kind='poly';q.prompt='다음 곱셈 공식의 빈칸에 알맞은 항을 써넣어라.';q.formulas=[minus?'(x − y)² = x² + □ + y²':'(x + y)² = x² + □ + y²'];q.inputLabel='빈칸에 알맞은 항';q.answer={xy:F(minus?-2:2)};q.steps=[step('두 괄호를 곱하는 식으로 바꿉니다.',minus?'(x − y)(x − y)':'(x + y)(x + y)'),step('분배법칙으로 전개합니다.',minus?'x² − xy − xy + y²':'x² + xy + xy + y²'),step('두 중간항을 모읍니다.',minus?'−xy − xy = −2xy':'xy + xy = 2xy')];
  }else{
  p=F(rand(1,5));v=F(rand(2,6)*(id===2?-1:1));let m=mid(p,v);
  q.prompt='전개 과정의 ①, ②, ③에 알맞은 양수를 각각 구하여라.';
  q.formulas=[bin(p,v,'x')+'²','＝ ①x² '+(id===2?'−':'＋')+' ②x ＋ ③'];field('①',sq(p));field('②',abs(m));field('③',sq(v));q.detail='중간항의 부호는 이미 식에 표시되어 있습니다. 양수인 계수의 크기를 입력하세요.';
  q.steps=[step('공식: 첫 항의 제곱, 두 항의 곱의 2배, 마지막 항의 제곱입니다.',id===1?'(a + b)² = a² + 2ab + b²':'(a − b)² = a² − 2ab + b²'),step('각 항의 계수를 구합니다.',fmtN(p)+'², 2 × '+fmtN(p)+' × '+fmtN(abs(v))+', '+fmtN(abs(v))+'²'),step('완성한 전개식입니다.',poly(square(p,v)))];
  }
 }else if(id===3){
  let fraction=r()<.35;p=fraction?F(rand(1,5),rand(2,5)):F(rand(2,6));v=F(rand(2,6)*sign());q.prompt='①, ②에 알맞은 양수를 차례대로 구하여라.';
  q.formulas=['(①x '+(v[0]<0?'−':'+')+' '+fmtN(abs(v))+')²','＝ ②x² '+(v[0]<0?'−':'+')+' '+mon(abs(mid(p,v)),'x')+' + '+fmtN(sq(v))];field('①',p);field('②',sq(p));q.steps=[step('중간항의 계수를 비교합니다.','2 × ① × '+fmtN(abs(v))+' = '+fmtN(abs(mid(p,v)))),step('첫 번째 빈칸을 구하고 제곱하여 두 번째 빈칸을 구합니다.','① = '+fmtN(p)+', ② = ①²'),step('따라서 빈칸의 값은 다음과 같습니다.','① = '+fmtN(p)+', ② = '+fmtN(sq(p)))];
 }else if(id===4){
  a=rand(4,10);b=rand(2,a-1);let m=r()<.5;q.prompt=m?'큰 정사각형에서 두 직사각형을 제거하는 과정이다. 각 넓이를 구하여라.':'네 부분으로 나눈 정사각형이다. 각 넓이를 구하여라.';q.formulas=['a = '+a+', b = '+b,m?'(a − b)²':'(a + b)²'];q.diagram=areaSVG(a,b,m,false);field(m?'빼는 두 직사각형 넓이의 합':'두 직사각형 넓이의 합',2*a*b);field(m?'겹친 작은 정사각형 넓이':'작은 정사각형 넓이',b*b);field(m?'남은 정사각형 넓이':'전체 정사각형 넓이',(m?a-b:a+b)**2);q.steps=[step('한 직사각형의 넓이는 ab입니다. 두 직사각형의 넓이의 합을 구합니다.','2 × '+a+' × '+b),step('작은 정사각형의 넓이는 b²입니다.',b+'²'),step(m?'큰 정사각형에서 두 직사각형을 빼고 중복 제거된 부분을 한 번 더합니다.':'네 조각의 넓이를 더합니다.',a+'² '+(m?'−':'+')+' 2 × '+a+' × '+b+' + '+b+'²'),step('최종 넓이입니다.',(m?a-b:a+b)+'² = '+(m?a-b:a+b)**2)];
 }else if(id===5){expansion(F(rand(1,6)),F(rand(1,6)*sign()))}
 else if(id===6){expansion(F(rand(1,6)),F(rand(1,6)*sign()),'y')}
 else if(id===7){let n=F(rand(1,4),rand(2,7));if(n[1]===1)n=F(1,rand(2,6));let m=F(rand(1,5),rand(2,6));if(r()<.5){p=n;v=F(rand(1,5)*sign())}else{p=F(rand(1,5));v=mul(n,F(sign()));if(r()<.3)p=m}expansion(p,v,r()<.4?'y':'')}
 else if(id===8){expansion(F(-rand(1,7)),F(rand(1,9)*sign()),r()<.6?'y':'')}
 else if(id===9){p=F(rand(1,6));A=F(rand(2,8)*sign());B=sq(A);q.prompt='등식이 모든 x에 대하여 성립할 때, a + b의 값을 구하여라. (단, a, b는 상수)';q.formulas=['('+mon(p,'x')+' + a)² = '+mon(sq(p),'x2')+' '+(A[0]<0?'−':'+')+' '+mon(abs(mid(p,A)),'x')+' + b'];field('a + b',add(A,B));q.steps=[step('전개하여 같은 차수의 계수를 비교합니다.',mon(sq(p),'x2')+' + '+fmtN(times(2,p))+'ax + a²'),step('중간항을 비교하여 a를 구합니다.',fmtN(times(2,p))+'a = '+fmtN(mid(p,A))),step('상수항과 합을 구합니다.','a = '+fmtN(A)+', b = '+fmtN(B)+', a + b = '+fmtN(add(A,B)))];
 }else if(id===10){
  do{p=F(rand(1,5),rand(2,7))}while(p[1]===1);v=F(rand(1,5)*sign(),r()<.5?rand(2,5):1);A=sq(p);B=mid(p,v);q.prompt='등식이 모든 x에 대하여 성립할 때, A + B의 값을 구하여라. (단, A, B는 상수)';q.formulas=[bin(p,v)+'² = Ax² + Bx + '+fmtN(sq(v))];field('A + B',add(A,B));q.steps=[step('제곱 공식을 이용하여 전개합니다.',poly(square(p,v))),step('x²항과 x항의 계수를 비교합니다.','A = '+fmtN(A)+', B = '+fmtN(B)),step('두 계수를 더하고 약분합니다.','A + B = '+fmtN(add(A,B)))];
 }else if(id===11){
  A=F(rand(1,5)*sign(),rand(2,7));p=F(rand(1,5));B=mid(p,A);q.prompt='등식이 모든 x에 대하여 성립할 때, a − b의 값을 구하여라. (단, a, b는 상수이고 a '+(A[0]>0?'>':'<')+' 0이다.)';q.formulas=['('+mon(p,'x')+' + a)² = '+mon(sq(p),'x2')+' + bx + '+fmtN(sq(A))];field('a − b',sub(A,B));q.steps=[step('상수항을 비교합니다.','a² = '+fmtN(sq(A))),step('주어진 부호 조건을 사용하여 a를 정합니다.','a = '+fmtN(A)),step('중간항을 비교하여 b를 얻고 뺍니다.','b = '+fmtN(times(2,p))+'a = '+fmtN(B)+', a − b = '+fmtN(sub(A,B)))];
 }else if(id===12){
  p=F(rand(1,6)*sign());v=F(rand(1,7)*sign());let base=bin(p,v,'x','y'),correct=bin(neg(p),neg(v),'x','y')+'²';q.prompt='다음 식과 전개식이 같은 것을 고르시오.';q.formulas=[base+'²'];choice([correct,bin(p,neg(v),'x','y')+'²','−'+base+'²','−'+bin(p,neg(v),'x','y')+'²'],[0]);q.steps=[step('괄호 전체에 −1을 곱한 식을 제곱해도 값이 같습니다.','(−M)² = M²'),step('두 항의 부호를 모두 바꿉니다.',correct),step('전개식이 같습니다.',poly(square(p,v,'x','y')))];
 }else if(id===13){
  a=rand(2,8);b=rand(2,7);let k=2*a*b;q.prompt='등식이 모든 x에 대하여 성립할 때, 가능한 (A, B)를 모두 고르시오. (정답 2개)';q.formulas=['('+a+'x − A)² = '+a*a+'x² + Bx + '+b*b];let pair=(x,y)=>'('+x+', '+y+')';choice([pair(b,-k),pair(-b,k),pair(b,k),pair(-b,-k),pair(b,-k+1)],[0,1]);q.steps=[step('상수항을 비교합니다.','A² = '+b*b),step('A의 가능한 값 두 개를 구합니다.','A = '+b+' 또는 A = −'+b),step('중간항에서 B = −'+2*a+'A이므로 두 순서쌍을 구합니다.',pair(b,-k)+', '+pair(-b,k))];
 }else if(id===14){
  p=F(rand(2,7));v=F(rand(2,8)*sign());let s=square(p,v,'x','y'),f=bin(p,v,'x','y')+'² = ';let wrong1={...s,xy:r()<.5?F(0):mul(p,v)},wrong2={...s,xy:neg(s.xy)},wrong3={...s,x2:p},wrong4={...s,y2:neg(s.y2)};q.prompt='다음 식을 올바르게 전개한 것을 하나 고르시오.';q.formulas=[bin(p,v,'x','y')+'²'];choice([poly(s),poly(wrong1),poly(wrong2),poly(wrong3),poly(wrong4)],[0]);q.steps=[step('괄호의 첫째 항과 둘째 항을 각각 제곱합니다.',mon(s.x2,'x2')+', '+mon(s.y2,'y2')),step('중간항은 두 항의 곱의 2배입니다.',mon(s.xy,'xy')),step('올바른 전개식입니다.',f+poly(s))];
 }else if(id===15){
  d=rand(3,7);t=rand(1,5)*sign();A=F(d*t);B=F(-2*t);C=sq(A);let k=sub(add(A,B),F(0));p=F(1,d);q.prompt='두 조건을 모두 만족할 때, A − B + C의 값을 구하여라. (단, A, B, C는 상수이고 첫 등식은 모든 x에서 성립한다.)';q.formulas=['('+fmtN(p)+'x − A)² = '+mon(sq(p),'x2')+' + Bx + C','B = −A '+(k[0]<0?'−':'+')+' '+fmtN(abs(k))];field('A − B + C',add(sub(A,B),C));q.steps=[step('곱셈 공식으로 전개한 후 계수를 비교합니다.','B = −'+fmtN(F(2,d))+'A, C = A²'),step('주어진 B의 조건과 비교합니다.',fmtN(F(d-2,d))+'A = '+fmtN(k)),step('각 상수의 값을 구합니다.','A = '+fmtN(A)+', B = '+fmtN(B)+', C = '+fmtN(C)),step('식을 계산합니다.','A − B + C = '+fmtN(add(sub(A,B),C)))];
 }else if(id===16){
  a=rand(2,9)*sign();b=rand(1,8)*sign();if(a===b)b+=1;let type=r()<.5;let s0=type?a+b:a-b, prod=a*b, result=(type?a-b:a+b)**2;
  q.prompt='주어진 조건을 이용하여 '+(type?'(x − y)²':'(x + y)²')+'의 값을 구하여라.';q.formulas=[(type?'x + y':'x − y')+' = '+s0+', xy = '+prod];field(type?'(x − y)²':'(x + y)²',result);q.steps=[step('두 곱셈 공식을 비교합니다.','(x + y)² − (x − y)² = 4xy'),step('구하는 식을 알려진 값으로 나타냅니다.',type?'(x − y)² = (x + y)² − 4xy':'(x + y)² = (x − y)² + 4xy'),step('값을 대입하여 계산합니다.','('+s0+')² '+(type?'−':'+')+' 4 × ('+prod+') = '+result)];
 }else if(id===17){
  p=F(rand(1,5));A=F(rand(1,5),rand(2,7));let m=rand(1,6),n=rand(1,5);B=mid(p,A);C=sq(A);let result=add(times(m,C),times(n,sq(B)));q.prompt='등식이 모든 x에서 성립할 때, '+mon(F(m),'a2')+' + '+mon(F(n),'b2')+'의 값을 구하여라. (단, a, b는 상수)';q.formulas=['('+mon(p,'x')+' + a)² = '+mon(sq(p),'x2')+' + bx + '+fmtN(C)];field('식의 값',result);q.steps=[step('같은 차수의 계수를 비교합니다.','b = '+fmtN(times(2,p))+'a, a² = '+fmtN(C)),step('b²을 a²으로 나타냅니다.','b² = '+fmtN(sq(times(2,p)))+'a²'),step('주어진 식의 값을 계산합니다.',fmtN(add(F(m),times(n,sq(times(2,p)))))+'a² = '+fmtN(result))];
 }else if(id===19){
  let base=[20,50,100,200,500,1000][rand(0,5)],offset=rand(2,9)*sign(),num=base+offset,result=num*num; // deliberately generate fresh examples
  q.prompt='곱셈 공식을 이용하여 다음 수의 제곱을 계산하여라.';q.formulas=[num+'²'];field('값',result);q.steps=[step('계산하기 쉬운 수의 합 또는 차로 나타냅니다.','('+base+(offset<0?' − ':' + ')+Math.abs(offset)+')²'),step('합 또는 차의 제곱 공식을 이용합니다.',base+'² '+(offset<0?'−':'+')+' 2 × '+base+' × '+Math.abs(offset)+' + '+Math.abs(offset)+'²'),step('각 항을 계산한 뒤 더합니다.',base*base+(offset<0?' − ':' + ')+Math.abs(2*base*offset)+' + '+offset*offset+' = '+result)];
 }else if(id===20){
  let k=rand(2,9),m=sign(),p=F(rand(1,5)),v=F(k*m),side=mon(p,'x');q.kind='poly';q.prompt='한 변의 길이가 '+side+' cm인 정사각형 판의 가로와 세로의 길이를 각각 '+k+'y cm씩 '+(m>0?'늘였다.':'줄였다.')+' 새로 만든 정사각형 판의 넓이를 전개한 식으로 나타내어라.';q.formulas=[m<0?side+' > '+k+'y > 0':'x > 0, y > 0'];q.answer=square(p,v,'x','y');q.steps=[step('변화한 정사각형의 한 변의 길이를 구합니다.',side+' '+(m<0?'−':'+')+' '+k+'y'),step('정사각형의 넓이를 한 변의 길이의 제곱으로 나타냅니다.',bin(p,v,'x','y')+'²'),step('곱셈 공식을 이용하여 전개합니다.',poly(q.answer))];
 }else if(id===18){
  a=rand(3,26);q.prompt='자연수 n에 대하여 √n의 정수 부분이 '+a+'인 자연수 n의 개수를 구하여라.';q.formulas=['√n의 정수 부분 = '+a];field('개수',2*a+1);q.steps=[step('제곱근의 정수 부분 조건을 부등식으로 나타냅니다.',a+' ≤ √n < '+(a+1)),step('양수 범위이므로 각 변을 제곱합니다.',a*a+' ≤ n < '+(a+1)**2),step('하한을 포함하고 상한을 제외하여 개수를 계산합니다.',(a+1)**2+' − '+a*a+' = '+(2*a+1))];
 }
 if(!q.steps.length)throw Error('Unknown type');
 return q;
}
// Exact, bounded rational inputs and expanded polynomials; no dynamic evaluation.
function numberInput(value){
 let s=String(value??'').trim().replace(/[−−－]/g,'-').replace(/＋/g,'+').replace(/\s+/g,'');if(s.length>32)return null;
 const D=t=>{if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)||t.replace(/\D/g,'').length>9)throw 0;let sign=t.startsWith('-')?-1:1;t=t.replace(/^[+-]/,'');let [whole,dec='']=t.split('.');return F(sign*Number((whole||'0')+dec),10**dec.length)};
 try{let parts=s.split('/');if(parts.length===1)return D(parts[0]);if(parts.length===2){let a=D(parts[0]),b=D(parts[1]);return div(a,b)}return null}catch{return null}
}
function parsePoly(value){
 let s=String(value??'').replace(/\s+/g,'').replace(/[−－–—]/g,'-').replace(/＋/g,'+').replace(/²/g,'^2').replace(/[×·⋅]/g,'*').replace(/÷/g,'/').toLowerCase();
 if(!s||s.length>120)return {error:'식 전체를 입력하세요.'};
 s=s.replace(/\((\d+(?:\.\d+)?\/\d+(?:\.\d+)?)\)/g,'$1').replace(/\(((?:\d+(?:\.\d+)?)?(?:[xy](?:\^2)?){1,2})\)(?=\/\d)/g,'$1');
 if(/[()]/.test(s))return {unexpanded:'괄호를 없애고 전개한 최종 식을 입력하세요.'};
 if(!/^[0-9xy^.+\-*/]+$/.test(s))return {error:'숫자, x, y, 제곱(^2), 분수(/), 덧셈·뺄셈 기호를 사용하세요.'};
 const terms=s.match(/[+-]?[^+-]+/g)||[];if(terms.join('')!==s||terms.length>8)return {error:'식의 부호와 각 항을 확인하세요.'};let out={};
 for(let raw of terms){
  let sign=raw[0]==='-'?-1:1;raw=raw.replace(/^[+-]/,'');
  if(!/[xy]/.test(raw)){let c=numberInput(raw);if(!c)return {error:'상수항의 형식을 확인하세요.'};c=mul(c,F(sign));if(Object.hasOwn(out,''))return {unexpanded:'동류항을 하나로 정리하세요.'};out['']=c;continue}
  let m=raw.match(/^((?:\d+(?:\.\d+)?|\.\d+)(?:\/(?:\d+(?:\.\d+)?|\.\d+))?)?(\*)?((?:[xy](?:\^2)?)(?:\*?[xy](?:\^2)?)?)(?:\/(\d+(?:\.\d+)?))?$/);
  if(!m||(!m[1]&&m[2])||(m[1]?.includes('/')&&m[4]))return {error:'각 항을 3x^2, 2xy, x/2와 같이 입력하세요.'};
  let letters=m[3].match(/[xy](?:\^2)?/g),ex={x:0,y:0};for(let l of letters){if(ex[l[0]])return {unexpanded:'같은 문자의 곱을 제곱으로 정리하세요.'};ex[l[0]]=l.includes('^2')?2:1}
  if(ex.x+ex.y>2)return {error:'2차 이하의 전개식을 입력하세요.'};
  let k=['x','y'].map(v=>ex[v]===2?v+'2':ex[v]===1?v:'').join('');
  if(Object.hasOwn(out,k))return {unexpanded:'동류항을 하나로 정리하세요.'};
  let c=numberInput(m[1]||'1');if(!c)return {error:'계수의 형식을 확인하세요.'};if(m[4]){let d=numberInput(m[4]);if(!d||!d[0])return {error:'분모는 0이 될 수 없습니다.'};try{c=div(c,d)}catch{return {error:'계수의 크기를 확인하세요.'}}}
  out[k]=mul(c,F(sign));
 }
 // A zero term may be omitted, and equivalent term ordering is accepted.
 return {value:Object.fromEntries(Object.entries(out).filter(([,v])=>v[0]!==0))};
}
function polyEqual(a,b){let k=new Set([...Object.keys(a),...Object.keys(b)]);return [...k].every(x=>eq(a[x]||F(0),b[x]||F(0)))}
function evaluate(q,draft){
 if(q.kind==='poly'){let p=parsePoly(draft);if(p.error)return p;if(p.unexpanded)return {correct:false,detail:p.unexpanded};let correct=polyEqual(p.value,q.answer),detail='';if(!correct){let missing=Object.keys(q.answer).filter(k=>!p.value[k]);let diff=Object.keys(q.answer).filter(k=>p.value[k]&&!eq(p.value[k],q.answer[k]));if(missing.length)detail='빠진 항이 있는지 확인하세요: '+missing.map(x=>power(x)||'상수항').join(', ');else if(diff.length)detail=diff.map(x=>power(x)||'상수항').join(', ')+'의 계수 또는 부호를 다시 확인하세요.';else detail='필요 없는 항이 추가되지 않았는지 확인하세요.'}return {correct,detail}}
 if(q.kind==='fields'){if(!Array.isArray(draft)||draft.length!==q.fields.length)return {error:'모든 빈칸에 답을 입력하세요.'};let vals=draft.map(numberInput);if(vals.some(x=>x===null))return {error:'빈칸에 정수, 분수(1/2), 소수(0.5)를 입력하세요.'};let bad=q.fields.filter((f,i)=>!eq(f.answer,vals[i])).map(f=>f.label);return {correct:!bad.length,detail:bad.length?bad.join(', ')+'의 계산 과정을 확인하세요.':''}}
 if(q.kind==='choice'||q.kind==='multi'){if(!Array.isArray(draft)||draft.length!==(q.kind==='choice'?1:2))return {error:q.kind==='choice'?'정답을 하나 선택하세요.':'정답을 두 개 선택하세요.'};let correct=q.options.every((o,i)=>o.correct===draft.includes(i));return {correct,detail:correct?'':q.id===16?'분배법칙으로 확인하세요. 중간항(2ab)을 빠뜨리거나 마지막 제곱항의 부호, 계수의 제곱을 잘못 계산했는지 살펴보세요.':'괄호 안 전체의 부호와 각 항의 계수를 확인하세요.'}}
 return {error:'문제 형식 오류'};
}
function answerHTML(q){if(q.kind==='poly')return math(poly(q.answer));if(q.kind==='fields')return q.fields.map(f=>math((q.fields.length>1?f.label+' = ':'')+fmtN(f.answer))).join('');return q.options.filter(o=>o.correct).map(o=>math(o.text)).join('')}
function responseHTML(q,draft){if(draft==='skip')return '건너뜀';if(q.kind==='poly')return '<p class="entered-expression">'+esc(draft||'')+'</p>';if(q.kind==='fields')return (Array.isArray(draft)?draft:[]).map((v,i)=>'<p>'+esc(q.fields[i]?.label||'')+': <b>'+esc(v)+'</b></p>').join('');return (Array.isArray(draft)?draft:[]).map(i=>q.options[i]?math(q.options[i].text):'').join('')}


const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TOPICS.filter(t=>t.level!=="발전");
function buildQuestion(id){const q=question({id,seed:a_seed()});const spec=q.kind==='poly'?a_I([q.inputLabel||'전개식'],[poly(q.answer)]):q.kind==='fields'?a_I(q.fields.map(f=>f.label),q.fields.map(f=>fmtN(f.answer))):a_C(q.options.map(o=>math(o.text)),q.options.flatMap((o,i)=>o.correct?[i]:[]));return {raw:q,prompt:q.prompt,display:q.formulas.map(math).join("")+q.diagram,hint:q.steps[0]?.text||'문제의 조건을 다시 살펴보세요.',explain:a_steps(q.steps,s=>s.formula?math(s.formula):""),...spec}}
function checkInput(q,a){try{return !!(evaluate(q,q.kind==='poly'?a[0]:a).correct===true)}catch(e){return false}}
function validInput(q,a){try{const r=evaluate(q,q.kind==='poly'?a[0]:a);return !r.error;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-3":()=>{
const Bank=(()=>{

'use strict';
/* Original parameterized exercises · no third-party computation or tracking. */
const $=s=>document.querySelector(s),app=$('#app');
const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[rand(0,a.length-1)],shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=rand(0,i);[r[i],r[j]]=[r[j],r[i]]}return r};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function m(s){const source=String(s),re=/(\d+\/\d+|\^(?:\d+|[kp])|[+\-=]|\)\()/g;let pos=0,out='';for(const t of source.matchAll(re)){out+=esc(source.slice(pos,t.index));const v=t[0];if(v.includes('/')){const [a,b]=v.split('/');out+='<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>'}else if(v.startsWith('^'))out+='<sup>'+v.slice(1)+'</sup>';else if(v===')(')out+=')<wbr>(';else out+='<wbr>'+esc(v==='-'?'−':v);pos=t.index+v.length}return '<span class="math">'+out+esc(source.slice(pos))+'</span>'}
const row=(...s)=>'<div class="eqrow">'+s.join('')+'</div>',stack=(...s)=>'<div class="eqstack">'+s.join('')+'</div>',txt=(...s)=>s.map(v=>'<p>'+v+'</p>').join('');
const gcd=(x,y)=>{x=x<0n?-x:x;y=y<0n?-y:y;while(y){[x,y]=[y,x%y]}return x||1n};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('분모는 0이 될 수 없습니다.');if(d<0n){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;if(n.toString().length>180||d.toString().length>180)throw Error('수의 범위가 너무 큽니다.');return [n,d]}
const ra=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),rm=(a,b)=>R(a[0]*b[0],a[1]*b[1]),rn=a=>[-a[0],a[1]],rd=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rs=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1];
const V=['a','b','x','y'],Z='0,0,0,0',identity=()=>new Map([[Z,R(1)]]),numPoly=n=>n[0]===0n?new Map():new Map([[Z,n]]);
function setTerm(out,k,c){let r=out.has(k)?ra(out.get(k),c):c;if(r[0]===0n)out.delete(k);else out.set(k,r)}
function add(A,B,sign=1){const out=new Map(A);for(const [k,v] of B)setTerm(out,k,sign===1?v:rn(v));return out}
function neg(A){return new Map([...A].map(([k,v])=>[k,rn(v)]))}
function mul(A,B){const out=new Map();for(const [ka,va] of A)for(const [kb,vb] of B){const b=kb.split(',').map(Number),e=ka.split(',').map((x,i)=>Number(x)+b[i]);if(e.reduce((a,b)=>a+b,0)>32)throw Error('차수가 너무 큽니다.');setTerm(out,e.join(','),rm(va,vb));if(out.size>160)throw Error('식이 너무 복잡합니다.')}return out}
function pow(A,n){let p=identity(),a=A;while(n){if(n%2)p=mul(p,a);n=Math.floor(n/2);if(n)a=mul(a,a)}return p}
function div(A,B){if(B.size!==1||!B.has(Z))throw Error('분모에는 0이 아닌 수를 입력하세요.');return new Map([...A].map(([k,v])=>[k,rd(v,B.get(Z))]))}
const constant=A=>A.size===0?R(0):A.size===1&&A.has(Z)?A.get(Z):null;
const eq=(A,B)=>A.size===B.size&&[...A].every(([k,v])=>B.has(k)&&rs(v)===rs(B.get(k)));
const norm=s=>String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,a=>'^'+[...a].map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(x)).join('')).normalize('NFKC').toLowerCase().replace(/[−–—]/g,'-').replace(/[×·⋅]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'');
function parse(raw){
 const spaced=String(raw).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,a=>'^'+[...a].map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(x)).join('')).normalize('NFKC');
 if(/[\d.]\s+[\d.]/.test(spaced))throw Error('숫자 사이의 공백을 확인하세요.');
 const s=norm(raw);if(!s||s.length>180)throw Error('식을 확인해 주세요.');
 const tok=s.match(/(?:\d+(?:\.\d+)?|\.\d+|[abxy()+\-*/^])/g)||[];
 if(tok.join('')!==s||tok.length>130)throw Error('허용되지 않는 문자 또는 기호가 있습니다.');
 let i=0,expanded=true,hasVariables=false;
 const isNum=t=>!!t&&/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(t);
 const ni=t=>{const [a,b='']=t.split('.');if((a+b).length>16)throw Error('수가 너무 큽니다.');return b?R(BigInt((a||'0')+b),10n**BigInt(b.length)):R(a)};
 const node=(poly,kind,...args)=>({poly,kind,args});
 function primary(){const t=tok[i++];if(isNum(t))return node(numPoly(ni(t)),'num',ni(t));if(V.includes(t)){hasVariables=true;const e=[0,0,0,0];e[V.indexOf(t)]=1;return node(new Map([[e.join(','),R(1)]]),'var',t)}if(t==='('){const A=sum();if(tok[i++]!==')')throw Error('괄호를 닫아 주세요.');return node(A.poly,'group',A)}throw Error('식을 확인해 주세요.')}
 function power(){let A=primary();if(tok[i]==='^'){i++;let l=tok[i++],paren=l==='(';if(paren)l=tok[i++];if(!/^\d+$/.test(l||'')||Number(l)>32)throw Error('지수는 0~32의 정수로 입력하세요.');if(paren&&tok[i++]!==')')throw Error('괄호를 확인해 주세요.');const n=Number(l);if(n===0&&A.poly.size===0)throw Error('0의 0제곱은 정의하지 않습니다.');if(A.poly.size>1)expanded=false;A=node(pow(A.poly,n),'pow',A,n)}return A}
 function unary(){if(tok[i]==='+'){i++;const A=unary();return node(A.poly,'pos',A)}if(tok[i]==='-'){i++;const paren=tok[i]==='(';const A=unary();if(paren&&A.poly.size>1)expanded=false;return node(neg(A.poly),'neg',A)}return power()}
 function product(){let A=unary();while(i<tok.length){const t=tok[i];if(t==='*'||t==='/'){i++;const B=unary();if(t==='*'){if(A.poly.size>1||B.poly.size>1)expanded=false;A=node(mul(A.poly,B.poly),'mul',A,B)}else{if(A.poly.size>1)expanded=false;A=node(div(A.poly,B.poly),'div',A,B)}}else if(t==='('||V.includes(t)){const B=unary();if(A.poly.size>1||B.poly.size>1)expanded=false;A=node(mul(A.poly,B.poly),'mul',A,B)}else if(isNum(t))throw Error('연속된 수 또는 곱셈 기호를 확인하세요.');else break}return A}
 function sum(){let A=product();while(tok[i]==='+'||tok[i]==='-'){const t=tok[i++];const B=product();A=node(add(A.poly,B.poly,t==='+'?1:-1),t==='+'?'add':'sub',A,B)}return A}
 const ast=sum();if(i!==tok.length)throw Error('식의 끝을 확인해 주세요.');return {poly:ast.poly,expanded,ast,hasVariables};
}
// Accept reordered terms, equivalent decimal/fraction notation and harmless parentheses,
// but not repeated like terms, repeated factors, unevaluated numeric operations or zero terms.
function simplification(ast){
 const unwrap=n=>{while(n.kind==='group')n=n.args[0];return n};
 const terms=[];function collect(n){n=unwrap(n);if(n.kind==='add'||n.kind==='sub'){collect(n.args[0]);collect(n.args[1])}else terms.push(n)}
 collect(ast);const keys=new Set();
 for(const term of terms){
  let numerators=0,denominators=0,vars=new Set(),issue='';
  function visit(n,den=false){
   n=unwrap(n);const [a,b]=n.args;
   if(n.kind==='neg'||n.kind==='pos'){visit(a,den);return}
   if(n.kind==='mul'&&!den){visit(a);visit(b);return}
   if(n.kind==='div'&&!den){visit(a);visit(b,true);return}
   if(n.kind==='num'){if(den){if(++denominators>1)issue='분수의 계산을 마무리해 주세요.'}else if(++numerators>1)issue='계수의 곱셈을 마무리해 주세요.';return}
   let v;if(n.kind==='var')v=a;else if(n.kind==='pow'&&unwrap(a).kind==='var'&&b>=1)v=unwrap(a).args[0];else if(n.kind==='pow'){issue='제곱의 계산을 마무리해 주세요.';return}
   else{issue='괄호 안의 합과 차를 전개하고 정리해 주세요.';return}
   if(den){issue='분모에는 수만 입력해 주세요.';return}
   if(vars.has(v))issue='같은 문자의 곱을 거듭제곱으로 정리해 주세요.';vars.add(v);
  }
  visit(term);if(issue)return issue;
  if(term.poly.size===0){if(terms.length!==1||vars.size||numerators!==1||denominators)return '0이 되는 항도 정리해 주세요.';continue}
  if(term.poly.size!==1)return '괄호 안의 합과 차를 전개하고 정리해 주세요.';
  const k=term.poly.keys().next().value;if(keys.has(k))return '동류항을 한 항으로 정리해 주세요.';keys.add(k);
 }
 return '';
}

const P=s=>parse(s).poly;
function polyText(A){const arr=[...A].map(([k,c])=>({e:k.split(',').map(Number),c})).sort((a,b)=>b.e.reduce((x,y)=>x+y,0)-a.e.reduce((x,y)=>x+y,0)||a.e.reduce((v,x,i)=>v||b.e[i]-x,0));return arr.map(({e,c},i)=>{const v=e.map((n,j)=>n?V[j]+(n===1?'':'^'+n):'').join(''),a=c[0]<0n?rn(c):c,coeff=v&&a[0]===a[1]?'':rs(a);return (c[0]<0n?'-':i?'+':'')+coeff+v}).join('')||'0'}
const canonical=s=>polyText(P(s)),sq=s=>canonical('('+s+')^2'),D=(A,B)=>canonical('('+A+')^2-('+B+')^2'),join=(a,b,op='+')=>a+op+b;
const term=(k,v)=>k===1?v:k===-1?'-'+v:k+v,ft=(n,d,v)=>rs(R(n,d))+v;
const factors=(A,B,style=0)=>[
 '('+A+'+'+B+')('+A+'-'+B+')','('+A+'-'+B+')('+A+'+'+B+')',
 '('+B+'+'+A+')('+A+'-'+B+')','('+B+'+'+A+')('+A+'-'+B+')',
 '(-'+A+'+'+B+')(-'+A+'-'+B+')','('+A+'+'+B+')('+B+'-'+A+')',
 '(-'+A+'-'+B+')('+A+'-'+B+')'
][style];
function form(A,B,style=0){const f=factors(A,B,style),flip=style===5||style===6;return {f,A:flip?B:A,B:flip?A:B,result:D(flip?B:A,flip?A:B)}}
const proof=o=>txt('공통항과 부호가 반대인 항을 찾아 합과 차의 곱으로 봅니다.',m(o.f)+' = '+m('('+o.A+')^2-('+o.B+')^2'),m('='+o.result));
const H='같은 항을 A, 부호가 반대인 항을 B로 생각하면 (A+B)(A−B)=A²−B²입니다.';
const fields=(...x)=>x.map(v=>typeof v==='string'?{label:'답',value:v,expanded:false}:v);
function inputQ(prompt,display,ff,hint,explanation,audit={}){return {mode:'input',prompt,display,fields:ff,hint,explanation,audit}}
function choicesQ(prompt,display,opts,correct,hint,explanation,audit={}){const o=shuffle(opts.map((v,i)=>({label:v,correct:i===correct})));return {mode:'choice',prompt,display,choices:o.map(z=>z.label),answer:o.findIndex(z=>z.correct),hint,explanation,audit,long:true}}
function expandQ(o,prompt='다음 식을 전개하여 간단히 하시오.'){return inputQ(prompt,row(m(o.f)),fields({label:'전개식',value:o.result,expanded:true}),H,proof(o),{pairs:[o.f],expected:[o.result]})}
/* Geometric proof, drawn to scale. The lower left rectangle rotates into the right-hand strip. */
function diagram(a,b,symbolic=false,both=true){
 const s=100/a,A=100,B=b*s,C=A-B,x=16,y=29,x2=166,labelA=symbolic?'a':a,labelB=symbolic?'b':b,labelC=symbolic?'a−b':a-b,labelSum=symbolic?'a+b':a+b;
 const t=(x,y,v)=>'<text x="'+x+'" y="'+y+'" fill="#355951" font-size="10" text-anchor="middle">'+v+'</text>';
 return '<svg class="area-svg" viewBox="0 0 '+(both?330:132)+' 159" role="img" aria-label="큰 정사각형에서 작은 정사각형을 뺀 넓이'+(both?'를 직사각형으로 재배치한 그림':'')+'"><rect x="'+x+'" y="'+y+'" width="'+A+'" height="'+C+'" fill="#cfe8e1" stroke="#438c7d"/><rect x="'+x+'" y="'+(y+C)+'" width="'+C+'" height="'+B+'" fill="#a9d1c6" stroke="#438c7d"/><rect x="'+(x+C)+'" y="'+(y+C)+'" width="'+B+'" height="'+B+'" fill="#fff" stroke="#899d98" stroke-dasharray="3 2"/>'+t(x+A/2,20,labelA)+t(7,y+A/2,labelA)+t(x+C+B/2,y+C+B/2+3,labelB+'²')+t(x+C+B/2,y+A+12,labelB)+(both?'<text x="143" y="81" fill="#176b66" text-anchor="middle" font-size="18">→</text><rect x="'+x2+'" y="'+y+'" width="'+A+'" height="'+C+'" fill="#cfe8e1" stroke="#438c7d"/><rect x="'+(x2+A)+'" y="'+y+'" width="'+B+'" height="'+C+'" fill="#a9d1c6" stroke="#438c7d"/>'+t(x2+(A+B)/2,20,labelSum)+t(x2+(A+B)/2,y+C+13,labelSum)+t(x2-17,y+C/2+3,labelC):'')+'</svg>'
}
function b1(){if(Math.random()<.46){const A=term(rand(2,6),'a'),B=term(rand(1,5),'b'),o=form(A,B);return inputQ('한 변의 길이가 '+A+'인 정사각형의 가로를 '+B+'만큼 늘이고 세로를 '+B+'만큼 줄였다. 만들어진 직사각형의 넓이를 전개식으로 나타내시오.',stack(row(m('가로: '+A+'+'+B)),row(m('세로: '+A+'-'+B)),row(m(A+'>'+B),m('b>0'))),fields({label:'넓이',value:o.result,expanded:true}),'가로와 세로의 길이를 곱하고 합과 차의 곱의 공식을 적용하세요.',txt(m(o.f+'='+o.result)),{pairs:[o.f],expected:[o.result]})}const a=rand(5,12),b=rand(1,a-2),o=a*a-b*b;return inputQ('점선 부분을 제외한 색칠된 부분의 넓이를 구하시오.',stack(diagram(a,b,false,false),row(m('큰 정사각형의 한 변: '+a),m('작은 정사각형의 한 변: '+b))),fields(String(o)),'큰 정사각형의 넓이에서 작은 정사각형의 넓이를 빼세요.',txt(m(a+'^2-'+b+'^2='+o),m('('+a+'+'+b+')('+a+'-'+b+')='+o)+'로도 계산할 수 있습니다.'),{pairs:[a+'^2-'+b+'^2'],expected:[String(o)]})}
function b2(){const [v,w]=pick([['x','y'],['a','b']]),A=pick([v,term(rand(2,6),v),ft(1,rand(2,4),v)]),B=pick([String(rand(2,9)),term(rand(2,6),w),ft(1,rand(2,5),w)]),o=form(A,B,rand(0,1));return inputQ('전개 과정의 두 빈칸에 알맞은 식을 각각 구하시오.',stack(row(m(o.f)),row(m('=('+A+')^2-('+B+')^2')),row(m('='),'<span class="blank">①</span>',m('-'),'<span class="blank">②</span>')),fields({label:'① 첫째 제곱',value:sq(A),expanded:true},{label:'② 둘째 제곱',value:sq(B),expanded:true}),'문자뿐 아니라 계수도 함께 제곱합니다.',txt(m('('+A+')^2='+sq(A)),m('('+B+')^2='+sq(B)),m(o.f+'='+o.result)),{pairs:['('+A+')^2','('+B+')^2'],expected:[sq(A),sq(B)]})}
function b3(){const v=pick(['x','a','y']),A=term(rand(1,7),v),B=String(rand(2,11)),swap=Math.random()<.3;return expandQ(form(swap?B:A,swap?A:B,rand(0,1)))}
function b4(){const [v,w]=pick([['x','y'],['a','b']]);return expandQ(form(term(rand(1,7),v),term(rand(1,7),w),rand(0,1)))}
function b5(){const [v,w]=pick([['x','y'],['a','b']]);return expandQ(form(term(rand(1,5),v),Math.random()<.5?term(rand(1,5),w):String(rand(2,9)),pick([2,4,5,6])))}
function b6(){const [v,w]=pick([['x','y'],['a','b']]);const A=ft(1,rand(2,6),v),B=Math.random()<.55?term(rand(2,6),w):ft(rand(1,3),rand(4,7),w);return expandQ(form(A,B,rand(0,1)))}
function unknown(frac=false){const v=pick(['x','y']),n=rand(2,10),A=frac?ft(1,rand(2,6),v):term(rand(1,6),v),f='(a+'+A+')(a-'+A+')',res=D(String(n),A);
return inputQ('모든 '+v+'에 대하여 다음 등식이 성립할 때, 양수 a의 값을 구하시오.',row(m(f),m('='+res)),fields(String(n)),'전개하면 a²에서 '+A+'의 제곱을 빼는 식입니다. 상수항을 비교하세요.',txt(m(f+'=a^2-('+A+')^2'),m('a^2='+n*n)+', a는 양수이므로 '+m('a='+n)+'입니다.'),{pairs:[String(n*n)],expected:[String(n*n)]})}
function m1(){const [v,w]=pick([['a','b'],['x','y']]);return expandQ(form(term(rand(2,9),v),term(rand(1,8),w),pick([2,4,5,6])))}
function m2(){const [v,w]=pick([['a','b'],['x','y']]),A=term(rand(1,6),v),B=term(rand(1,6),w),o=form(A,B,0),correct=form(A,B,4).f;
 const candidates=[correct,'('+B+'+'+A+')('+B+'-'+A+')','('+A+'+'+B+')(-'+A+'-'+B+')','('+A+'-'+B+')('+A+'-'+B+')','('+B+'-'+A+')('+B+'-'+A+')'];
 const opts=candidates.map(m);return choicesQ('다음 식과 전개식이 같은 것을 고르시오.',row(m(o.f)),opts,0,'각 식을 전개하여 제곱항의 부호와 중간항을 비교하세요.',txt('기준 전개식은 '+m(o.result)+'입니다.',...candidates.map(c=>m(c)+' = '+m(canonical(c)))),{kind:'equal',base:o.f,candidates})}
function m3(){const v=pick(['x','a']),w=v==='x'?'y':'b';const os=[form(term(rand(2,8),v),String(rand(2,9)),0),form(term(rand(1,6),v),term(rand(1,5),w),4),form(String(rand(2,7)),term(rand(2,6),v),5),form(ft(1,rand(2,5),v),term(rand(2,6),w),1),form(term(rand(2,7),v),term(rand(2,5),w),6)];
 const wrong=rand(0,4),rightSides=os.map((o,i)=>i===wrong?canonical('-('+o.result+')'):o.result),opts=os.map((o,i)=>m(o.f)+' '+m('='+rightSides[i]));return choicesQ('다음 중 옳지 않은 전개식을 고르시오.','',opts,wrong,'각 항의 계수와 부호를 제곱한 뒤 어느 항에서 어느 항을 빼는지 확인하세요.',txt(m(os[wrong].f)+'의 올바른 전개식은 '+m(os[wrong].result)+'입니다.',...os.filter((_,i)=>i!==wrong).map(o=>m(o.f)+' = '+m(o.result)+' (옳음)')),{kind:'wrong',lefts:os.map(o=>o.f),rights:rightSides})}
function m4(){const k=rand(2,7),l=rand(1,7),o=form(term(k,'x'),term(l,'y'),pick([0,4,5])),flip=o.A===term(l,'y'),p=flip?-k*k:k*k,r=flip?l*l:-l*l,answer=p+r;
return inputQ('모든 x, y에 대하여 다음 등식이 성립한다. p+q+r의 값을 구하시오.',stack(row(m(o.f)),row(m('=px^2+qxy+ry^2'))),fields(String(answer)),'합과 차의 곱에서는 xy항이 소거됩니다. 각 항의 계수를 비교하세요.',txt(m(o.f+'='+o.result),m('p='+p)+', '+m('q=0')+', '+m('r='+r),m('p+q+r='+answer)),{pairs:[o.f],expected:[o.result]})}
function m5(){const A=term(rand(2,6),'x'),B=term(rand(1,5),'y'),C=term(rand(1,4),'x'),E=term(rand(1,4),'y'),p=form(A,B,rand(0,1)),q=form(C,E,5),k=rand(2,4),f=p.f+'-'+k+q.f,res=canonical(f),poly=P(res),x=Number((poly.get('0,0,2,0')||R(0))[0]),y=Number((poly.get('0,0,0,2')||R(0))[0]);
return inputQ('다음 식을 전개한 결과가 px²+qy²일 때, p+q의 값을 구하시오.',stack(row(m(p.f)),row(m('-'+k+q.f))),fields(String(x+y)),'두 곱을 따로 전개하고, 두 번째 곱에 곱해진 수와 빼기 부호를 처리하세요.',txt(m(p.f+'='+p.result),m(q.f+'='+q.result),m('('+p.result+')-'+k+'('+q.result+')='+res),m('p='+x)+', '+m('q='+y)+'이므로 '+m('p+q='+(x+y))+'입니다.'),{pairs:[f],expected:[res]})}
function m7(){const d=rand(2,6),e=rand(2,6),k=rand(1,4),l=rand(1,4),X=d*d*rand(1,7),Y=e*e*rand(1,7),A=ft(k,d,'a'),B=ft(l,e,'b'),o=form(A,B,rand(0,1)),v=k*k*X/(d*d)-l*l*Y/(e*e);
return inputQ('주어진 조건에서 식의 값을 구하시오.',stack(row(m('a^2='+X),m('b^2='+Y)),row(m(o.f))),fields(String(v)),'먼저 전개한 뒤 a², b²의 값을 각각 대입하세요.',txt(m(o.f+'='+o.result),m(rs(R(k*k,d*d))+'×'+X+'-'+rs(R(l*l,e*e))+'×'+Y+'='+v)),{pairs:[rs(R(k*k,d*d))+'*'+X+'-'+rs(R(l*l,e*e))+'*'+Y],expected:[String(v)]})}
function m8(){const a=pick([20,30,50,100,200,500,1000]),b=rand(1,9),f=(a+b)+'×'+(a-b);
 const opts=['(a+b)^2=a^2+2ab+b^2','(a-b)^2=a^2-2ab+b^2','(a+b)(a-b)=a^2-b^2','(a+b)(c+d)=ac+ad+bc+bd'].map(m);
 return choicesQ('다음 수의 곱을 계산하기에 가장 편리한 곱셈공식을 고르시오.',row(m(f)),opts,2,'두 수가 어느 기준값에서 같은 거리만큼 떨어져 있는지 보세요.',txt(m(f+'=('+a+'+'+b+')('+a+'-'+b+')'),m('='+a+'^2-'+b+'^2='+(a*a-b*b))),{kind:'formula'})}
function a1(){const d=rand(2,6),e=rand(2,6),A=ft(1,d,'x'),B=ft(rand(1,2),e,'y'),p=form(A,B,5),q=form(term(rand(1,4),'x'),term(rand(1,4),'y'),pick([0,4])),sign=pick(['+','-']),f=p.f+sign+q.f,res=canonical(f);
return inputQ('다음 식을 전개하여 간단히 하시오.',stack(row(m(p.f)),row(m(sign+q.f))),fields({label:'전개식',value:res,expanded:true}),'분수의 제곱을 정확하게 계산하고, 같은 문자와 차수의 항끼리 정리하세요.',txt(m(p.f+'='+p.result),m(q.f+'='+q.result),m('('+p.result+')'+sign+'('+q.result+')='+res)),{pairs:[f],expected:[res]})}
function chainInfo(v,n,depth){let f='('+v+'-'+n+')('+v+'+'+n+')',lines=[m(f+'='+v+'^2-'+n*n)],parts=[f];for(let i=1;i<depth;i++){const e=2**i,c=n**e,part='('+v+'^'+e+'+'+c+')';f+=part;parts.push(part);lines.push(m('('+v+'^'+e+'-'+c+')'+part+'='+v+'^'+(e*2)+'-'+(n**(e*2))))}return {f,res:v+'^'+(2**depth)+'-'+n**(2**depth),parts,lines}}
const CHAIN_SPECS=[...Array.from({length:9},(_,i)=>({n:i+1,depth:2})),...Array.from({length:3},(_,i)=>({n:i+1,depth:3}))];
const A2_SPECS=CHAIN_SPECS.flatMap(o=>['expand','degree'].map(task=>({...o,task,key:task+':'+o.n+':'+o.depth})));
const A4_SPECS=CHAIN_SPECS.flatMap(o=>['p-q','p+q','q-p'].map(task=>({...o,task,key:task+':'+o.n+':'+o.depth})));
const A5_SPECS=[];for(let a=2;a<=9;a++)for(let b=1;b<a;b++)for(let depth=2;depth<=4;depth++)if(a**(2**depth)<=65536)A5_SPECS.push({a,b,depth,key:a+':'+b+':'+depth});
function a2(spec=pick(A2_SPECS)){const v=pick(['a','b','x','y']),{n,depth,key}=spec,o=chainInfo(v,n,depth),e=2**depth,audit={pairs:[o.f],expected:[o.res],variant:key};
 if(spec.task==='degree')return inputQ('다음 등식이 모든 '+v+'에 대하여 성립한다. 지수 k의 값을 구하시오.',stack(row(...o.parts.map(m)),row(m('='+v+'^k-'+n**e))),fields(String(e)),'같은 공식이 반복될 때 지수가 어떻게 바뀌는지 살펴보세요.',txt(...o.lines,m('따라서 k='+e)),audit);
 return inputQ('다음 식을 전개하여 간단히 하시오.',row(...o.parts.map(m)),fields({label:'전개식',value:o.res,expanded:true}),'앞의 두 괄호를 먼저 곱한 결과에 다시 합과 차의 곱을 적용하세요.',txt(...o.lines),audit)
}
function a4(spec=pick(A4_SPECS)){const v=pick(['a','b','x','y']),{n,depth,task,key}=spec,o=chainInfo(v,n,depth),e=2**depth,c=-(n**e),ans=task==='p+q'?e+c:task==='q-p'?c-e:e-c,calc=task==='p+q'?e+'+('+c+')':task==='q-p'?'('+c+')-'+e:e+'-('+c+')';
 return inputQ('모든 '+v+'에 대하여 다음 등식이 성립한다. 상수 p, q에 대하여 '+task.replace('-','−')+'의 값을 구하시오.',stack(row(...o.parts.map(m)),row(m('='+v+'^p+q'))),fields(String(ans)),'첫 두 괄호부터 차례대로 합과 차의 곱을 적용하고 지수와 상수항을 비교하세요.',txt(...o.lines,m('p='+e)+', '+m('q='+c)+'이므로 '+m(calc+'='+ans)+'입니다.'),{pairs:[o.f],expected:[o.res],variant:key,task})
}
function a5(spec=pick(A5_SPECS)){
 const {a,b,depth,key}=spec,e=2**depth,ans=a**e-b**e,omit=a-b===1;
 const power=(n,k)=>k===1||n===1?String(n):n+'^'+k,bin=(k,op)=>'('+power(a,k)+op+power(b,k)+')';
 const terms=[...(omit?[]:[bin(1,'-')]),...Array.from({length:depth},(_,i)=>bin(2**i,'+'))],f=terms.join(''),form=power(a,e)+'-'+power(b,e),lines=[];
 if(omit)lines.push('1을 곱해도 값이 변하지 않으므로 맨 앞에 '+m(bin(1,'-'))+'을 곱합니다.');
 for(let i=0;i<depth;i++){const k=2**i;lines.push(m(bin(k,'-')+bin(k,'+')+'='+power(a,2*k)+'-'+power(b,2*k)))}
 return inputQ('곱셈공식을 반복하여 다음 식의 값을 구하시오. 정리한 거듭제곱의 차로 답해도 됩니다.',row(...terms.map(m)),fields(String(ans)),'맨 앞의 두 인수부터 합과 차의 곱을 반복해서 적용하세요.'+(omit?' '+a+'−'+b+'=1입니다.':''),txt(...lines,m(form+'='+ans)),{pairs:[f],expected:[String(ans)],variant:key,power:{a,b,e}})
}
const ADVANCED_POOLS={a2:{specs:A2_SPECS,make:a2},a4:{specs:A4_SPECS,make:a4},a5:{specs:A5_SPECS,make:a5}};
const questionIdentity=q=>typeof q.audit?.variant==='string'&&ADVANCED_POOLS[q.id]?q.id+':'+q.audit.variant:q.key;


const radical=n=>'<span class="root-inline">√<span class="root-over">'+n+'</span></span>';
const M=s=>'<span class="math">'+String(s).split(/(√\d+)/).map(t=>t.startsWith('√')?radical(t.slice(1)):esc(t).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−')).join('')+'</span>';
const F=(n,d)=>'<span class="frac special-frac"><span>'+M(n)+'</span><span>'+M(d)+'</span></span>';
function numericProduct(){const decimal=Math.random()<.5,a=decimal?rand(3,35):pick([30,40,60,80,100,200,300,500,1000]),b=rand(1,9),f=decimal?rs(R(b,10)):String(b),left=decimal?(10*a+b)/10:a+b,right=decimal?(10*a-b)/10:a-b,res=decimal?rs(R(100*a*a-b*b,100)):String(a*a-b*b);
 return inputQ('곱셈공식을 이용하여 다음 수의 곱을 계산하시오.',row(m(left+'×'+right)),fields(res),'두 수의 가운데 값을 a, 그 값과의 차이를 b로 놓으세요.',txt(m(left+'×'+right+'=('+a+'+'+f+')('+a+'-'+f+')'),m('='+a+'^2-('+f+')^2='+res)),{pairs:['('+a+'+'+f+')('+a+'-'+f+')'],expected:[res]})}
function rationalize(){const c=rand(1,5),sg=pick([1,-1]),sign=sg===1?'+':'-',opp=sg===1?'-':'+',two=Math.random()<.55;
 if(two){const [u,v]=shuffle([2,3,5,6,7,10,11]).slice(0,2).sort((a,b)=>b-a),d=u-v;let p=c,q=-sg*c;
 return inputQ('분모를 유리화하여 제시된 꼴로 나타낼 때 정수 p, q를 각각 구하시오.',stack(row(F(c,'√'+u+sign+'√'+v)),row(M('='),F('p√'+u+'+q√'+v,d))),fields({label:'p',value:String(p)},{label:'q',value:String(q)}),'분모와 분자에 합 또는 차의 상대 식을 곱하세요.',txt(F(c,'√'+u+sign+'√'+v)+'에 '+F('√'+u+opp+'√'+v,'√'+u+opp+'√'+v)+'를 곱합니다.',M('분모: (√'+u+')^2-(√'+v+')^2='+d),F(c+'√'+u+(q<0?'-':'+')+Math.abs(q)+'√'+v,d)+'이므로 '+m('p='+p)+', '+m('q='+q)+'입니다.'),{kind:'rationalize',two:true,u,v,d,c,sg,expected:[String(p),String(q)]})}
 const r=pick([2,3,5,6,7,10,11]),k=rand(Math.max(3,Math.ceil(Math.sqrt(r))),7),d=k*k-r,p=c*k,q=-sg*c;
 return inputQ('분모를 유리화하여 제시된 꼴로 나타낼 때 정수 p, q를 각각 구하시오.',stack(row(F(c,k+sign+'√'+r)),row(M('='),F('p+q√'+r,d))),fields({label:'p',value:String(p)},{label:'q',value:String(q)}),'분모와 분자에 부호가 반대인 합 또는 차를 곱하세요.',txt(F(c,k+sign+'√'+r)+'에 '+F(k+opp+'√'+r,k+opp+'√'+r)+'를 곱합니다.',M('분모: '+k+'^2-(√'+r+')^2='+d),F(p+(q<0?'-':'+')+Math.abs(q)+'√'+r,d)+'이므로 '+m('p='+p)+', '+m('q='+q)+'입니다.'),{kind:'rationalize',two:false,k,r,d,c,sg,expected:[String(p),String(q)]})
}
function rationalAdvanced(){const r=pick([2,3,5,6,7,10]),n=rand(Math.max(3,Math.ceil(Math.sqrt(r))),7),d=n*n-r,sg=pick([1,-1]),first=n+(sg===1?'-':'+')+'√'+r,second=n+(sg===1?'+':'-')+'√'+r,k=rs(R(-sg*4*n,d));
 return inputQ('다음 식을 분모의 유리화를 이용하여 간단히 하면 k√'+r+'이다. 유리수 k의 값을 구하시오.',row(F(first,second),M('−'),F(second,first)),fields({label:'k',value:k}),'각 분수에 분모의 합과 차를 이용하여 유리화한 뒤, 같은 근호가 있는 항끼리 계산하세요.',txt('각 분모를 유리화하면 공통분모는 '+m(n+'^2-'+r+'='+d)+'입니다.',row(F('('+first+')^2-('+second+')^2',d)),row(F(String(-sg*4*n)+'√'+r,d),M('= '+k+'√'+r)),m('k='+k)),{kind:'rational-advanced',n,r,d,sg,expected:[k]})}

const TYPES=[
 ['b1','basic','공식의 도형적 이해','넓이의 차로 공식 이해',1,b1],
 ['b2','basic','전개 과정 빈칸 채우기','각 항과 계수의 제곱',4,b2],
 ['b3','basic','한 문자와 상수의 전개','정수 계수와 상수',4,b3],
 ['b4','basic','두 문자가 포함된 전개','두 단항식의 제곱',4,b4],
 ['b5','basic','항의 순서 및 음수 변형','부호가 바뀐 합과 차',3,b5],
 ['b6','basic','분수 계수가 포함된 전개','분자·분모의 제곱',3,b6],
 ['b7','basic','간단한 미지수 결정','양수인 미지수의 값',1,()=>unknown(false)],
 ['m1','middle','부호와 항의 순서 변형','두 문자의 부호에 유의',2,m1],
 ['m2','middle','전개식의 옳고 그름 판단','동치인 전개식 및 오류 찾기',2,()=>Math.random()<.5?m2():m3()],
 ['m4','middle','계수 비교 및 계수의 합','중간항의 계수는 0',1,m4],
 ['m5','middle','두 곱셈공식의 복합 계산','전개 후 동류항 정리',1,m5],
 ['m6','middle','분수 계수와 미지수 결정','상수항 비교',1,()=>unknown(true)],
 ['m7','middle','조건을 이용한 식의 값','제곱한 값의 대입',1,m7],
 ['m8','middle','곱셈공식을 이용한 수의 계산','정수와 소수의 곱',1,numericProduct],
 ['m9','middle','합과 차를 이용한 분모의 유리화','분모와 분자에 부호가 반대인 식 곱하기',1,rationalize],
 ['a1','advanced','분수 계수의 복합 계산','동류항 및 분수 정리',1,a1],
 ['a2','advanced','곱셈공식 연속 적용','두 번·세 번 적용하여 전개하고 지수 결정',1,a2],
 ['a4','advanced','전개식의 지수와 상수','지수와 상수항 비교',1,a4],
 ['a5','advanced','거듭제곱이 포함된 수의 곱','공식의 반복 계산',1,a5],
 ['a6','advanced','유리화를 활용한 식의 계산','유리화와 두 근호식의 차',1,rationalAdvanced]
].map(([id,level,name,desc,count,gen])=>({id,level,name,desc,count,gen}));
const META={basic:{name:'기초',count:20,desc:'공식을 이해하고 다양한 형태의 합과 차의 곱을 정확하게 전개하기'},middle:{name:'기본',count:10,desc:'부호와 계수를 정확히 비교하고 식의 값 계산하기'},advanced:{name:'발전',count:5,desc:'곱셈공식을 반복해 복잡한 식을 간단하게 정리하기'}};
const lookup=id=>TYPES.find(t=>t.id===id);
function validate(q){
 if(q.mode==='input'){if(!q.fields?.length)throw Error('no fields');q.fields.forEach(f=>P(f.value));}
 else if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.choices.length||new Set(q.choices).size!==q.choices.length)throw Error('choice');
 const a=q.audit;if(a.pairs)a.pairs.forEach((f,i)=>{if(!eq(P(f),P(a.expected[i])))throw Error('expansion mismatch '+f)});if(a.power){const {a:n,b:m,e}=a.power;if(!Number.isInteger(n)||!Number.isInteger(m)||n<=m||m<=0||![4,8,16].includes(e)||n**e>65536||!eq(P(n+'^'+e+'-'+m+'^'+e),P(q.fields[0].value)))throw Error('power answer mismatch')}
 if(a.kind==='equal'&&a.candidates.filter(f=>eq(P(f),P(a.base))).length!==1)throw Error('same choices');
 if(a.kind==='wrong'&&a.lefts.filter((f,i)=>!eq(P(f),P(a.rights[i]))).length!==1)throw Error('wrong choices');
 if(a.kind==='rationalize'){const denom=a.two?a.u-a.v:a.k*a.k-a.r,first=a.two?a.c:a.c*a.k,second=-a.sg*a.c;if(denom!==a.d||denom<=0||!eq(P(q.fields[0].value),P(String(first)))||!eq(P(q.fields[1].value),P(String(second))))throw Error('rationalization') }
 if(a.kind==='rational-advanced'){const v=R(-4*a.n*a.sg,a.n*a.n-a.r);if(a.d<=0||!eq(P(q.fields[0].value),P(rs(v))))throw Error('rationalization expression')}
 return true
}
function generate(id,forced=null){const t=lookup(id);for(let i=0;i<60;i++){try{const q=(forced||t.gen)();validate(q);const key=JSON.stringify([id,q.prompt,q.display,q.mode==='choice'?[...q.choices].sort():q.fields.map(x=>x.value)]);return {...q,key,id,name:t.name,level:t.level}}catch(e){if(i===59)throw e}}}
function build(level,type=null,requested=null){let ids;if(level==='all')ids=Object.keys(META).flatMap(l=>TYPES.filter(t=>t.level===l).flatMap(t=>Array(t.count).fill(t.id)));else if(type)ids=Array(requested||10).fill(type);else{ids=TYPES.filter(t=>t.level===level).flatMap(t=>Array(t.count).fill(t.id));}
 const qs=[],seen=new Set(),pools=new Map();for(const id of ids){let q;const pool=ADVANCED_POOLS[id];if(pool){if(!pools.get(id)?.length)pools.set(id,shuffle(pool.specs));const spec=pools.get(id).pop();q=generate(id,()=>pool.make(spec))}else{const forced=!type&&id==='m2'?(qs.some(z=>z.id==='m2')?m3:m2):null;for(let i=0;i<80;i++){q=generate(id,forced);if(!seen.has(q.key))break}}seen.add(q.key);qs.push(q)}return qs}
function stripGroup(n){while(n.kind==='group')n=n.args[0];return n}
function stripSign(n){while(['group','neg','pos'].includes(n.kind))n=n.args[0];return n}
function integerLiteral(n){return stripSign(n).kind==='num'&&constant(n.poly)?.[1]===1n}
function finalNumber(ast){const n=stripSign(ast);return n.kind==='num'||(n.kind==='div'&&n.args.every(integerLiteral))}
function powerSpec(q){
 if(q.id!=='a5')return null;
 const p=q.audit?.power;if(p&&Number.isInteger(p.a)&&Number.isInteger(p.b)&&[4,8,16].includes(p.e)&&p.a>p.b&&p.b>0&&p.a<=9&&p.a**p.e<=65536)return p;
 // Old saved questions and backups used (n-1)(n+1)(n^2+1)..., occasionally omitting 1.
 const f=q.audit?.pairs?.[0];if(typeof f!=='string')return null;
 const m=[...f.matchAll(/\((\d+)(?:\^(\d+))?\+1\)/g)];if(m.length<2)return null;
 const a=Number(m[0][1]),e=2*Number(m[m.length-1][2]||1);
 return a>=2&&a<=10&&[4,8,16].includes(e)&&Number.isSafeInteger(a**e)?{a,b:1,e}:null;
}
function finalPower(q,ast){
 const p=powerSpec(q);if(!p)return false;const n=stripGroup(ast);if(n.kind!=='sub')return false;
 function part(node,base){const t=stripGroup(node);if(t.kind==='pow'){const [x,e]=t.args,r=constant(x.poly);return stripGroup(x).kind==='num'&&r&&r[0]===BigInt(base)&&r[1]===1n&&e===p.e}
 const r=constant(t.poly);return t.kind==='num'&&r&&r[0]===BigInt(base**p.e)&&r[1]===1n}
 return part(n.args[0],p.a)&&part(n.args[1],p.b)&&n.args.some(x=>stripGroup(x).kind==='pow');
}
function grade(q,entry){if(q.mode==='choice')return {correct:entry.selected===q.answer};let all=true,reason='';q.fields.forEach((f,i)=>{try{const v=parse(entry.values[i]),target=P(f.value);if(!eq(v.poly,target)){all=false;reason=reason||'계산 결과를 다시 확인해 보세요.'}else if(f.expanded){const why=!v.expanded?'값은 같지만 괄호 안의 합이나 차를 모두 전개해야 합니다.':simplification(v.ast);if(why){all=false;reason=reason||why}}else if(constant(target)!==null){if(v.hasVariables){all=false;reason=reason||'문자가 없는 수로 답해 주세요.'}else if(!finalNumber(v.ast)&&!finalPower(q,v.ast)){all=false;reason=reason||(q.id==='a5'?'값은 같지만 곱을 끝까지 정리한 거듭제곱의 차 또는 계산한 수로 답해 주세요.':'값은 같지만 계산을 끝낸 수(정수, 소수 또는 분수)로 답해 주세요.')}}}catch(e){all=false;reason=reason||'수식 입력 형식을 확인해 주세요. ('+e.message+')'}});return {correct:all,reason}}

function answer(q){return q.mode==='choice'?q.choices[q.answer]:q.fields.map(f=>esc(f.label)+': '+m(f.value)).join(' · ')}


const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TYPES.filter(t=>t.level!=="advanced");
function buildQuestion(id){const q=generate(id);const spec=q.mode==='choice'?a_C(q.choices,[q.answer]):a_I(q.fields.map(f=>f.label),q.fields.map(f=>f.value));return {raw:q,prompt:q.prompt,display:q.display,hint:q.hint||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(grade(q,{values:a}).correct===true)}catch(e){return false}}
function validInput(q,a){try{return a.every(x=>{parse(x);return true});}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-4":()=>{
const Bank=(()=>{

"use strict";
/* Original parameterized exercises; exact rational arithmetic; no external math engine. */
const $=s=>document.querySelector(s), app=$('#app');
const siteIntegrated=/(^|\/)learn\/[^/]+$/.test(location.pathname);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[rnd(0,a.length-1)];
const nz=(a,b)=>{let x;do{x=rnd(a,b)}while(!x);return x};
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const g=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
function R(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d===0)throw Error('Invalid rational');if(d<0){n=-n;d=-d}const k=g(n,d);return [n/k,d/k]}
const rat=v=>Array.isArray(v)?R(v[0],v[1]):R(v);
const add=(a,b)=>{a=rat(a);b=rat(b);return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])};
const neg=a=>{a=rat(a);return R(-a[0],a[1])};
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{a=rat(a);b=rat(b);return R(a[0]*b[0],a[1]*b[1])};
const div=(a,b)=>{a=rat(a);b=rat(b);return R(a[0]*b[1],a[1]*b[0])};
const eq=(a,b)=>{a=rat(a);b=rat(b);return a[0]===b[0]&&a[1]===b[1]};
const zero=a=>rat(a)[0]===0, abs=a=>{a=rat(a);return R(Math.abs(a[0]),a[1])};
const nstr=v=>{const a=rat(v);return a[1]===1?String(a[0]):a[0]+'/'+a[1]};
const frac=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const fmt=a=>{a=rat(a);return (a[0]<0?'−':'')+(a[1]===1?Math.abs(a[0]):frac(Math.abs(a[0]),a[1]))};
const M=x=>'<span class="math">'+x+'</span>';
const A=x=>'<span class="atom">'+x+'</span>';
const op=(s)=>' <span class="op">'+s+'</span> ';
const row=(...x)=>'<div class="eqrow">'+x.join('')+'</div>';
const stack=(...x)=>'<div class="eqstack">'+x.join('')+'</div>';
const par=x=>'('+x+')';
const square=x=>A(par(x)+'<sup>2</sup>');
const V=(x,p=1)=>x+(p===2?'<sup>2</sup>':'');
function poly(cs,v='x'){
 let out='';cs.forEach((raw,i)=>{const a=rat(raw),p=cs.length-i-1;if(zero(a))return;
 const sign=a[0]<0?'−':'+',k=abs(a),term=(p&&eq(k,1)?'':fmt(k))+(p?V(v,p):'');
 out+=(out?op(sign):a[0]<0?'−':'')+A(term);
 });return out||'0';
}
const linear=(a,b,v='x')=>A(par(poly([a,b],v)));
const product=(a,b,c,d,v='x')=>linear(a,b,v)+'<wbr>'+linear(c,d,v);
const expand=(a,b,c,d)=>[mul(a,c),add(mul(a,d),mul(b,c)),mul(b,d)];
const pAdd=(a,b)=>a.map((v,i)=>add(v,b[i])),pSub=(a,b)=>a.map((v,i)=>sub(v,b[i]));
const pScale=(a,k)=>a.map(v=>mul(v,k));
const pTerm=(n)=>rat(n)[0]<0?A(par(fmt(n))):A(fmt(n));
const lines=(...p)=>p.map(x=>'<p>'+x+'</p>').join('');
const F=(name,value)=>({label:name,value:rat(value)});
const coefficients=(p)=>[F('이차항의 계수',p[0]),F('일차항의 계수',p[1]),F('상수항',p[2])];
const mult=(a,b)=>pTerm(a)+' × '+pTerm(b);
const resultline=x=>'<b>따라서</b> '+M(x)+'입니다.';
const SPEC=[
 {id:1,name:'일차항의 계수가 1인 경우',desc:'(x+a)(x+b)의 전개 과정과 합·곱'},
 {id:2,name:'일반적인 두 일차식의 곱',desc:'이차항·일차항·상수항 및 xy의 계수'},
 {id:3,name:'음수·분수 계수의 전개',desc:'부호와 분수 계산을 포함한 전개'},
 {id:4,name:'계수 비교',desc:'전개식에서 미지의 계수 찾기'},
 {id:5,name:'복합적인 식의 전개',desc:'여러 곱셈 공식과 동류항 정리'},
 {id:6,name:'수의 계산',desc:'곱셈 공식으로 곱과 제곱 계산'},
 {id:7,name:'두 수의 합·차·곱',desc:'보충·발전 · 합과 차의 관계'},
 {id:8,name:'역수와 조건을 이용한 식의 변형',desc:'보충·발전 · 역수와 복합 식의 값'}
];
const LEVELS={basic:{name:'기초',difficulty:1,types:[1,2,3,4,5,6],count:10,desc:'전개 원리와 공식의 기본적인 사용을 연습합니다.'},middle:{name:'기본',difficulty:2,types:[1,2,3,4,5,6,7,8],count:10,desc:'계수 비교, 복합적인 식과 공식 활용을 연습합니다.'},advanced:{name:'발전',difficulty:3,types:[4,5,6,7,8],count:5,desc:'여러 조건을 연결하여 식을 변형하고 값을 구합니다.'},all:{name:'종합',difficulty:2,types:[1,2,3,4,5,6,7,8],count:20,desc:'전체 학습 유형을 균형 있게 확인합니다.'}};
const DNAME=['','기초','기본','발전'];
function inputQ(id,d,prompt,display,fields,hint,explanation,audit,solution){
 return {id,d,prompt,display,kind:'input',fields,hint,explanation,audit,solution:solution||fields.map(f=>M(esc(f.label)+' = '+fmt(f.value))).join(' · '),key:JSON.stringify([id,audit])};
}
function choiceQ(id,d,prompt,display,opts,right,hint,explanation,audit){
 const choices=shuffle(opts.map((h,i)=>({h,correct:i===right})));
 return {id,d,prompt,display,kind:'choice',choices,hint,explanation,audit,solution:choices.find(o=>o.correct).h,key:JSON.stringify([id,audit])};
}
function expExplanation(a,b,c,d,v='x'){
 const z=expand(a,b,c,d);
 return lines('분배법칙에 따라 각 항을 곱합니다.',
 M(mult(a,c)+' = '+fmt(z[0]))+' : 이차항의 계수',
 M(mult(a,d)+op('+')+mult(b,c)+' = '+fmt(z[1]))+' : 일차항의 계수',
 M(mult(b,d)+' = '+fmt(z[2]))+' : 상수항',
 resultline(poly(z,v)));
}
function gen(id,d){
 const L=d===1?5:d===2?8:12;
 const v=pick(['x','x','x','a','t']);
 if(id===1){
  let b=nz(-L,L),e=nz(-L,L);if(d===1&&Math.random()<.35){b=Math.abs(b);e=Math.abs(e)}
  const p=expand(1,b,1,e),display=stack(row(M(product(1,b,1,e,v))),row(M('='+V(v,2)+op('+')+'<span class="blank">?</span>'+v+op('+')+'<span class="blank">?</span>')));
  return inputQ(id,d,'두 일차식의 곱을 전개할 때 각 계수를 구하세요.',display,[F('일차항의 계수',p[1]),F('상수항',p[2])],'두 상수항의 합이 일차항의 계수이고 곱이 상수항입니다.',lines(M(product(1,b,1,e,v)),M('='+V(v,2)+op('+')+par(fmt(b)+op('+')+pTerm(e))+v+op('+')+mult(b,e)),resultline(poly(p,v))),{kind:'coeff',factors:[1,b,1,e],indices:[1,2]},M(poly(p,v)));
 }
 if(id===2||id===3){
  if(id===2&&d>=2&&Math.random()<.28){
   const a=nz(-6,6),b=nz(-6,6),c=nz(-6,6),e=nz(-6,6);
   const z=expand(a,b,c,e);
   const lin2=(u,w)=>A('('+poly([u,0],'x')+op(w<0?'−':'+')+(Math.abs(w)===1?'':Math.abs(w))+'y)');
   const shown=lin2(a,b)+'<wbr>'+lin2(c,e);
   const poly2=z.map((r,i)=>({r,label:['x<sup>2</sup>','xy','y<sup>2</sup>'][i]})).filter(t=>!zero(t.r)).map((t,i)=>(i?op(t.r[0]<0?'−':'+'):t.r[0]<0?'−':'')+(eq(abs(t.r),1)?'':fmt(abs(t.r)))+t.label).join('');
   return inputQ(id,d,'다음 식을 전개하였을 때, xy의 계수를 구하세요.',row(M(shown)),[F('xy의 계수',z[1])],'엇갈리게 두 항을 곱하고 그 결과를 더하세요.',lines(M(shown+' = '+poly2),M('xy의 계수 = '+mult(a,e)+op('+')+mult(b,c)+' = '+fmt(z[1]))),{kind:'bivariate',factors:[a,b,c,e]},M(fmt(z[1])));
  }
  let a,b,c,e;
  if(id===2){a=d===1?rnd(1,5):rnd(1,L);c=d===1?rnd(2,6):rnd(1,L);if(a===1&&c===1)c=2;b=nz(-L,L);e=nz(-L,L);if(d===3&&Math.random()<.5)a=-a}
  else{
   if(d===1){
    const f=[nz(-3,-1),nz(-3,3),nz(-3,3),nz(-3,3)];
    if(Math.random()<.65){
     // At most two simple fractions, using one common denominator.
     const den=pick([2,3]),indices=shuffle([0,1,2,3]).slice(0,pick([1,2]));
     for(const i of indices)f[i]=R((f[i]<0?-1:1)*rnd(1,den-1),den);
    }
    [a,b,c,e]=f;
   }else if(d===2){
    const f=[nz(-5,-1),nz(-5,5),nz(-5,5),nz(-5,5)];
    const den=pick([2,3,4]),indices=shuffle([0,1,2,3]).slice(0,pick([2,3]));
    for(const i of indices)f[i]=R((f[i]<0?-1:1)*rnd(1,den-1),den);
    [a,b,c,e]=f;
   }else{
    a=R(nz(-5,5),rnd(2,5));b=R(nz(-5,5),rnd(2,6));c=R(nz(-5,5),rnd(2,6));e=R(nz(-4,4),rnd(2,5));if([a,b,c,e].every(x=>x[1]===1))a=R(-1,3);
   }
  }
  const p=expand(a,b,c,e);
  return inputQ(id,d,'다음 식을 전개하여 각 항의 계수를 구하세요.',row(M(product(a,b,c,e,v))),coefficients(p),'첫 항끼리, 교차된 두 항끼리, 상수항끼리 곱한 뒤 일차항을 정리하세요.',expExplanation(a,b,c,e,v),{kind:'coeff',factors:[a,b,c,e],indices:[0,1,2]},M(poly(p,v)));
 }
 if(id===4){
  const t=pick(d===1?[0,1,5]:d===2?[0,1,3,4,5]:[0,1,2,3,4,5]);
  if(t===3){
   const a=nz(-7,7),b=nz(-7,7),c=rnd(2,6),e=nz(-7,7),z=expand(a,b,c,e);
   return inputQ(id,d,'모든 x에 대해 등식이 성립할 때 상수 A+B의 값을 구하세요.',stack(row(M(A('(Ax'+op(b<0?'−':'+')+Math.abs(b)+')')+'<wbr>'+A('('+poly([c,0])+op('+')+'B)'))),row(M('= '+poly(z)))),[F('A+B',a+e)],'이차항의 계수와 상수항의 계수를 각각 비교하세요.',lines(M(c+'A = '+fmt(z[0])+' , A = '+fmt(a)),M(fmt(b)+'B = '+fmt(z[2])+' , B = '+fmt(e)),M('A+B = '+fmt(a)+op('+')+pTerm(e)+' = '+fmt(a+e))),{kind:'unknown-leading',a,b,c,e},M(fmt(a+e)));
  }
  if(t===4){
   const a=rnd(1,5),b=nz(-6,6),c=rnd(1,6),p=a-b;
   if(!p)return gen(id,d);
   const A1=R(-b*c,p);
   const shown=product(a,b,c,0).replace(/<wbr>.*$/,'')+'<wbr>'+A('('+poly([c,0])+op('+')+'A)');
   const c1=fmt(a)+'A'+op(b*c<0?'−':'+')+fmt(Math.abs(b*c));
   const k1=(b===1?'':b===-1?'−':fmt(b))+'A';
   return inputQ(id,d,'다음 식을 전개할 때 일차항의 계수와 상수항이 같아지게 하는 A의 값을 구하세요.',row(M(shown)),[F('A',A1)],'일차항의 계수는 '+M(c1)+', 상수항은 '+M(k1)+'입니다. 두 식을 같게 두세요.',lines(M(c1+' = '+k1),M(fmt(p)+'A = '+fmt(-b*c)),resultline('A = '+fmt(A1))),{kind:'equal-coeff',a,b,c},M(fmt(A1)));
  }
  if(t===5){
   const a=rnd(1,6),b=nz(-7,7),c=rnd(1,6),e=nz(-7,7),z=expand(a,b,c,e),i=pick([0,1,2]),labels=['이차항의 계수','일차항의 계수','상수항'];
   return inputQ(id,d,'다음 식의 전개식에서 '+labels[i]+(i===2?'을':'를')+' 구하세요.',row(M(product(a,b,c,e))),[F(labels[i],z[i])],'해당 항을 만드는 곱만 따로 살펴보세요.',expExplanation(a,b,c,e),{kind:'coeff',factors:[a,b,c,e],indices:[i]},M(fmt(z[i])));
  }
  if(t===2){
   let k,prod,pairs;
   do{k=nz(-5,5);const A1=rnd(2,9),B1=rnd(2,9);prod=A1*B1;pairs=[];for(let a=1;a<=9;a++)if(prod%a===0&&prod/a<=9)pairs.push([a,prod/a])}while(new Set(pairs.map(([a,b])=>a*a+b*b)).size!==1);
   const C=nz(2,6),target=prod+k*C;
   return inputQ(id,d,'한 자리의 양의 자연수 a, b에 대하여 일차항의 계수가 '+target+'일 때, a²+b²의 값을 구하세요.',row(M(A('(ax'+op('+')+C+')')+'<wbr>'+A('('+poly([k,0],'x')+op('+')+'b)'))),[F('a²+b²',pairs[0][0]**2+pairs[0][1]**2)],'일차항을 만드는 두 교차 곱은 ax×b와 '+M(C+'×'+poly([k,0]))+'입니다. 일차항의 계수는 '+M('ab'+op(k*C<0?'−':'+')+Math.abs(k*C))+'입니다.',lines(M('ab'+op(k*C<0?'−':'+')+Math.abs(k*C)+' = '+fmt(target)),M('ab = '+prod),pairs.map(([a,b])=>M('(a,b) = ('+a+', '+b+')')).join(' 또는 '),resultline('a<sup>2</sup>+b<sup>2</sup> = '+(pairs[0][0]**2+pairs[0][1]**2))),{kind:'digit',prod,k,C,target});
  }
  const a=t===0?1:rnd(2,6),c=t===0?1:rnd(2,5),b=nz(-L,L),e=nz(-L,L),p=expand(a,b,c,e),target=add(b,p[1]);
  return inputQ(id,d,'다음 등식이 모든 x에 대하여 성립할 때, A와 B의 값을 구하세요.',stack(row(M(A('('+poly([a,0],'x')+op('+')+'A)')+'<wbr>'+linear(c,e))),row(M('='+poly([p[0],0,0])+op('+')+'Bx'+op(p[2][0]<0?'−':'+')+fmt(abs(p[2]))))),[F('A',b),F('B',p[1])],'먼저 상수항에서 A를 찾고 일차항의 계수로 B를 구하세요.',lines(M(fmt(e)+'A = '+fmt(p[2]))+'이므로 '+M('A = '+fmt(b)),M('B = '+mult(a,e)+op('+')+mult(b,c)+' = '+fmt(p[1])),resultline('A = '+fmt(b)+', B = '+fmt(p[1]))),{kind:'unknown',a,b,c,e,p,target});
 }
 if(id===5){
  const a=nz(1,L),b=nz(-L,L),c=nz(1,L),e=nz(-L,L),f=nz(1,Math.min(5,L)),h=nz(-L,L),i=nz(1,Math.min(5,L)),j=nz(-L,L);
  const p=expand(a,b,c,e),k=d===3?pick([1,2,3]):1,mode=d===3?pick(['square','product','mixed']):pick(['square','product']),sgn=pick([-1,1]);
  const second=mode==='square'||mode==='mixed'?expand(f,h,f,h):expand(f,h,i,j);
  let total=sgn===1?pAdd(p,pScale(second,k)):pSub(p,pScale(second,k));
  let rhs=mode==='square'||mode==='mixed'?square(poly([f,h],v)):product(f,h,i,j,v);
  let expressions=[{f:[a,b,c,e],scale:1},{f:mode==='square'||mode==='mixed'?[f,h,f,h]:[f,h,i,j],scale:sgn*k}];
  let display=stack(row(M(product(a,b,c,e,v))),row(M(op(sgn===1?'+':'−')+(k===1?'':k)+rhs)));
  let parts=[M(product(a,b,c,e,v)+' = '+poly(p,v)),M(rhs+' = '+poly(second,v)),M((k===1?'':k)+'('+poly(second,v)+') = '+poly(pScale(second,k),v))];
  if(mode==='mixed'){
   const third=expand(i,j,i,-j);total=pSub(total,third);expressions.push({f:[i,j,i,-j],scale:-1});
   display=stack(row(M(product(a,b,c,e,v))),row(M(op(sgn===1?'+':'−')+(k===1?'':k)+rhs)),row(M(op('−')+product(i,j,i,-j,v))));
   parts.push(M(product(i,j,i,-j,v)+' = '+poly(third,v)));
  }
  const only=d===3&&Math.random()<.4;
  return inputQ(id,d,only?'식을 전개한 후 이차항과 일차항의 계수의 곱을 구하세요.':'식을 전개하고 동류항을 정리하여 각 계수를 구하세요.',display,only?[F('두 계수의 곱',mul(total[0],total[1]))]:coefficients(total),'각 곱을 먼저 전개한 뒤 같은 차수의 항끼리 정리합니다. 뺄셈 앞 괄호의 부호에 주의하세요.',lines('각 곱을 따로 전개합니다.',...parts,'각 식에 앞의 부호와 수를 적용해 동류항을 정리하면',M(poly(total,v)),only?resultline(mult(total[0],total[1])+' = '+fmt(mul(total[0],total[1]))):'따라서 위 전개식이 정답입니다.'),{kind:'compound',expressions,only},only?M(fmt(mul(total[0],total[1]))):M(poly(total,v)));
 }
 if(id===6){
  const base=pick(d===1?[10,20,50,100]:[50,100,200,300]),a=nz(-8,8),b=nz(-8,8);
  const variant=d===1?pick(['square','pair','same']):d===2?pick(['square','pair','same','select']):pick(['pair','same','mixed','select']);
  if(d>=2&&Math.random()<.27){
   const c=rnd(2,5),e=rnd(1,5),u=nz(-8,8),w=nz(-8,8),B=pick([10,100]),n1=c*B+u,n2=e*B+w,value=n1*n2;
   const form=(a,b)=>par(a+'×'+B+op(b<0?'−':'+')+Math.abs(b));
   return inputQ(id,d,'두 일차식의 곱셈 공식을 이용하여 계산하세요.',row(M(n1+' × '+n2)),[F('계산 결과',value)],'두 수를 같은 기준 수의 배수에 작은 수를 더하거나 빼는 꼴로 나타내세요.',lines(M(form(c,u)+form(e,w)),M('='+c+'×'+e+'×'+B+'<sup>2</sup>'+op('+')+par(mult(c,w)+op('+')+mult(u,e))+'×'+B+op('+')+mult(u,w)),resultline(fmt(value))),{kind:'numeric-general',c,e,u,w,B});
  }
  if(variant==='select'){
   const offA=rnd(2,7),offB=offA+rnd(1,4),ans=(base+offA)*(base+offB);
   return choiceQ(id,d,'다음 두 수를 '+base+'에 각각 서로 다른 양의 수를 더한 꼴로 나타낼 때, 알맞은 공식은 무엇인가요?',row(M((base+offA)+' × '+(base+offB))),[M('(x+a)(x+b)'),M('(a+b)<sup>2</sup>'),M('(a−b)<sup>2</sup>'),M('(a+b)(a−b)')],0,'두 수를 같은 기준 수에 서로 다른 수를 더한 꼴로 나타내세요.',lines(M((base+offA)+' × '+(base+offB)+' = '+par(base+' + '+offA)+par(base+' + '+offB)),M('(x+a)(x+b) = x<sup>2</sup>+(a+b)x+ab'),resultline(String(ans))),{kind:'choice-formula',base,a:offA,b:offB});
  }
  const signExpr=(o)=>par(base+op(o<0?'−':'+')+Math.abs(o));
  if(variant==='mixed'){
   const t=rnd(1,8),s=t+rnd(1,5),value=base**2-t*t+4*base*s;
   const display=stack(row(M((base-t)+' × '+(base+t))),row(M(op('−')+(base-s)+'<sup>2</sup>'+op('+')+(base+s)+'<sup>2</sup>')));
   return inputQ(id,d,'곱셈 공식을 이용하여 계산하세요.',display,[F('계산 결과',value)],'기준이 같은 두 수의 곱과 제곱의 합·차 공식을 각각 이용하세요.',lines(M(signExpr(-t)+signExpr(t)+' = '+base+'<sup>2</sup>−'+t+'<sup>2</sup>'),M(square(base+' + '+s)+op('−')+square(base+' − '+s)+' = 4 × '+base+' × '+s),M(base+'<sup>2</sup>−'+t+'<sup>2</sup>+4 × '+base+' × '+s),resultline(String(value))),{kind:'numeric-mixed',base,t,s});
  }
  const u=variant==='square'?a:variant==='same'?-a:(a===b||a===-b?b+(b>0?1:-1):b); // distinct non-opposite shifts for ordinary pair
  const value=(base+a)*(base+u);
  const shown=variant==='square'?String(base+a)+'<sup>2</sup>':(base+a)+' × '+(base+u);
  const formula=variant==='same'?M(signExpr(a)+signExpr(u)+' = '+base+'<sup>2</sup>−'+Math.abs(a)+'<sup>2</sup>'):M(signExpr(a)+signExpr(u)+' = '+base+'<sup>2</sup>'+op('+')+par(fmt(a)+op('+')+pTerm(u))+' × '+base+op('+')+mult(a,u));
  return inputQ(id,d,'곱셈 공식을 이용하여 계산하세요.',row(M(shown)),[F('계산 결과',value)],'두 수를 '+base+'을 기준으로 한 합 또는 차로 나타내세요.',lines(formula,resultline(String(value))),{kind:'numeric',base,a,u,variant});
 }
 if(id===7){
  let x=nz(-L,L),y=nz(-L,L);if(d===1){x=Math.abs(x);y=Math.abs(y)} // always realizable
  const S=x+y,D=x-y,P=x*y,Z=x*x+y*y;
  const kind=d===1?pick(['sumZ','sumDiff','diffZ','diffSum']):d===2?pick(['sumZ','sumDiff','diffZ','diffSum','bothP','ratio']):pick(['ratio','bothP','sumDiff','diffSum']);
  let display,target,label,hint,exp;
  if(kind==='sumZ'||kind==='sumDiff'){
   display=stack(row(M('x+y = '+fmt(S))),row(M('xy = '+fmt(P))));
   label=kind==='sumZ'?'x²+y²':'(x−y)²';target=kind==='sumZ'?Z:D*D;
   hint=kind==='sumZ'?'(x+y)²에서 2xy를 빼면 됩니다.':'(x+y)²에서 4xy를 빼면 됩니다.';
   exp=lines(M(label+' = (x+y)<sup>2</sup>−'+(kind==='sumZ'?2:4)+'xy'),M('='+pTerm(S)+'<sup>2</sup>−'+(kind==='sumZ'?2:4)+' × '+pTerm(P)),resultline(fmt(target)));
  }else if(kind==='diffZ'||kind==='diffSum'){
   display=stack(row(M('x−y = '+fmt(D))),row(M('xy = '+fmt(P))));
   label=kind==='diffZ'?'x²+y²':'(x+y)²';target=kind==='diffZ'?Z:S*S;
   hint=kind==='diffZ'?'(x−y)²에 2xy를 더합니다.':'(x−y)²에 4xy를 더합니다.';
   exp=lines(M(label+' = (x−y)<sup>2</sup>+'+(kind==='diffZ'?2:4)+'xy'),M('='+pTerm(D)+'<sup>2</sup>+'+(kind==='diffZ'?2:4)+' × '+pTerm(P)),resultline(fmt(target)));
  }else{
   display=stack(row(M('x+y = '+fmt(S))),row(M('x−y = '+fmt(D))));hint='두 제곱의 차를 이용하면 4xy를 구할 수 있습니다.';
   const pExplain=[M('4xy = (x+y)<sup>2</sup>−(x−y)<sup>2</sup>'),M('xy = '+frac(pTerm(S)+'<sup>2</sup>−'+pTerm(D)+'<sup>2</sup>',4)+' = '+fmt(P))];
   if(kind==='ratio'){label='x/y + y/x';target=R(Z,P);exp=lines(...pExplain,M('x<sup>2</sup>+y<sup>2</sup> = '+pTerm(S)+'<sup>2</sup>−2 × '+pTerm(P)+' = '+fmt(Z)),M(frac('x','y')+'+'+frac('y','x')+' = '+frac('x<sup>2</sup>+y<sup>2</sup>','xy')+' = '+fmt(target)));}
   else{label='xy';target=P;exp=lines(...pExplain,resultline(fmt(target)))}
  }
  const ask=label==='x/y + y/x'?M(frac('x','y')+'+'+frac('y','x')):M(label);
  return inputQ(id,d,(kind==='ratio'?'x≠0, y≠0인 ': '')+'다음 조건에서 '+ask+'의 값을 구하세요.',display,[F('식의 값',target)],hint,exp,{kind:'two-values',type:kind,x,y},M(fmt(target)));
 }
 if(id===8){
  const type=d===1?pick(['plus','minus']):d===2?pick(['plus','minus','equation','difference']):pick(['equation','combined','grouped','difference']);
  if(type==='grouped'){
   const a=nz(-5,5),b=nz(-5,5),u=nz(-4,4),x0=nz(-5,5),t=x0*x0+u*x0;
   const c=u-a,e=u-b,val=(t+a*c)*(t+b*e);
   const f1=product(1,a,1,c),f2=product(1,b,1,e);
   return inputQ(id,d,'주어진 조건에서 '+M(f1+'<wbr>'+f2)+'의 값을 구하세요.',row(M(poly([1,u,0])+' = '+fmt(t))),[F('식의 값',val)],'네 일차식을 두 쌍으로 묶고, 각 쌍에서 공통인 이차식에 주어진 값을 대입하세요.',lines(M(f1+' = '+poly([1,u,a*c])),M(f2+' = '+poly([1,u,b*e])),M(par(fmt(t)+op('+')+pTerm(a*c))+par(fmt(t)+op('+')+pTerm(b*e))),resultline(fmt(val))),{kind:'grouped',a,b,u,x0,t,c,e});
  }
  const minus=type==='minus'||type==='combined'||(type==='equation'&&Math.random()<.5);
  const k=minus?nz(-L,L):pick([-1,1])*rnd(2,L+2);
  const sig=minus?'−':'+',inv=frac('1','x'),inv2=frac('1','x<sup>2</sup>');
  let display,question,hint,exp,ans;
  if(type==='equation'||type==='combined'){
   display=row(M(poly([1,-k,minus?-1:1])+' = 0'));
  }else display=row(M('x'+op(sig)+inv+' = '+fmt(k)));
  if(type==='difference'){
   // Ask for the other squared expression, not its sign.
   ans=k*k-4;question=M(square('x'+op('−')+inv));
   hint='두 제곱식의 차는 4입니다.';
   exp=lines(M(square('x'+op('+')+inv)+op('−')+square('x'+op('−')+inv)+' = 4'),M(square('x'+op('−')+inv)+' = '+pTerm(k)+'<sup>2</sup>−4'),resultline(fmt(ans)));
   return inputQ(id,d,'x≠0일 때, '+question+'의 값을 구하세요.',display,[F('식의 값',ans)],hint,exp,{kind:'reciprocal',type,k,minus:false},M(fmt(ans)));
  }
  const z=k*k+(minus?2:-2);
  const comb=type==='combined'?pick([2,3,4]):0;
  ans=z-comb*k;
  question=comb?M(V('x',2)+op('−')+comb+'x'+op('+')+frac(comb,'x')+op('+')+inv2):M(V('x',2)+op('+')+inv2);
  const first=type==='equation'||type==='combined'?['x ≠ 0이므로 양변을 x로 나누면',M('x'+op(sig)+inv+' = '+fmt(k))]:[];
  hint=(first.length?'x는 0이 아니므로 등식의 양변을 x로 나눈 후, ':'')+'역수 관계를 제곱하고 가운데 항을 정리하세요.';
  exp=lines(...first,M('x<sup>2</sup>+'+inv2+' = '+square('x'+op(sig)+inv)+op(minus?'+':'−')+'2'),M('='+pTerm(k)+'<sup>2</sup>'+op(minus?'+':'−')+'2 = '+fmt(z)),...(comb?[M('(x<sup>2</sup>+'+inv2+')−'+comb+par('x−'+inv)),M(fmt(z)+'−'+comb+' × '+pTerm(k))]:[]),resultline(fmt(ans)));
  return inputQ(id,d,'x≠0일 때, '+question+'의 값을 구하세요.',display,[F('식의 값',ans)],hint,exp,{kind:'reciprocal',type,k,minus,comb},M(fmt(ans)));
 }
 throw Error('unknown type');
}
/* Input accepts equivalent integer/fraction/terminating-decimal values; no eval. */
function parseNum(raw){
 const x=String(raw??'').trim().replace(/[−–—]/g,'-').replace(/[⁄／]/g,'/').replace(/\s*\/\s*/g,'/');
 if(!x||x.length>22)return null;
 try{
  if(/^[+-]?\d{1,9}$/.test(x))return R(Number(x));
  if(/^[+-]?\d{1,9}\/[+-]?\d{1,9}$/.test(x)){const [a,b]=x.split('/').map(Number);return b?R(a,b):null}
  if(/^[+-]?(?:\d{0,9}\.\d{1,6}|\d{1,9}\.)$/.test(x)){const [a,b='']=x.split('.'),sgn=x.startsWith('-')?-1:1;let n=Number(a.replace(/[+-]/g,'')||0)*10**b.length+Number(b||0);return R(sgn*n,10**b.length)}
 }catch(_){}return null;
}
const freshEntry=q=>({values:q.kind==='input'?q.fields.map(()=> ''):[],picked:null,hint:false,hintVisible:false,checked:false,active:0,keypad:null});
const valid=(q,e)=>q.kind==='choice'?Number.isInteger(e.picked)&&e.picked>=0&&e.picked<q.choices.length:q.fields.every((_,i)=>parseNum(e.values[i])!==null);
function grade(q,e){
 if(!valid(q,e))return false;
 return q.kind==='choice'?q.choices[e.picked].correct:q.fields.every((f,i)=>eq(parseNum(e.values[i]),f.value));
}
function answerText(q,e){
 if(q.kind==='choice')return q.choices[e.picked]?.h||'미응답';
 return q.fields.map((f,i)=>esc(f.label)+' = '+(parseNum(e.values[i])?M(fmt(parseNum(e.values[i]))):esc(e.values[i]||'미응답'))).join(' · ');
}

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=SPEC.filter(t=>t.id<=6);
function buildQuestion(id){const q=gen(id,1);const spec=q.kind==='choice'?a_C(q.choices.map(o=>o.h),q.choices.flatMap((o,i)=>o.correct?[i]:[])):a_I(q.fields.map(f=>f.label),q.fields.map(f=>a_Rtxt(f.value)));return {raw:q,prompt:q.prompt,display:q.display,hint:q.hint||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(grade(q,{values:a})===true)}catch(e){return false}}
function validInput(q,a){try{return valid(q,{values:a});}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-5":()=>{
const Bank=(()=>{

'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const randint=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[randint(0,a.length-1)], shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=randint(0,i);[r[i],r[j]]=[r[j],r[i]]}return r};
const range=n=>Array.from({length:n},(_,i)=>i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const math=s=>'<span class="math">'+esc(s).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/\+/g,'<wbr>+').replace(/−/g,'<wbr>−').replace(/\*/g,'·')+'</span>';
const m=math, row=(...x)=>'<div class="eqrow">'+x.join('')+'</div>',stack=(...x)=>'<div class="eqstack">'+x.join('')+'</div>',txt=(...x)=>x.map(s=>'<p>'+s+'</p>').join('');
const VARS='abcdxy',Z='000000',gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const int=n=>{if(!Number.isSafeInteger(n)||Math.abs(n)>100000000)throw Error('수의 크기가 너무 큽니다.');return n};
const constant=n=>n?new Map([[Z,n]]):new Map();
const variable=v=>new Map([[Z.slice(0,VARS.indexOf(v))+'1'+Z.slice(VARS.indexOf(v)+1),1]]);
function add(a,b,s=1){const r=new Map(a);for(const [k,v] of b){const w=int((r.get(k)||0)+s*v);if(w)r.set(k,w);else r.delete(k)}if(r.size>250)throw Error('항이 너무 많습니다.');return r}
function mul(a,b){const r=new Map();for(const [k,v] of a)for(const [j,w] of b){const q=[...k].map((d,i)=>+d+ +j[i]);if(q.some(x=>x>8)||q.reduce((s,x)=>s+x,0)>12)throw Error('지수가 너무 큽니다.');const key=q.join(''),c=int((r.get(key)||0)+int(v*w));if(c)r.set(key,c);else r.delete(key);if(r.size>250)throw Error('항이 너무 많습니다.')}return r}
function power(a,n){if(!Number.isInteger(n)||n<0||n>6)throw Error('지수는 0~6의 정수로 입력하세요.');if(n===0&&!a.size)throw Error('0의 0제곱은 입력할 수 없습니다.');let r=constant(1);for(let i=0;i<n;i++)r=mul(r,a);return r}
function normalize(s){return String(s).normalize('NFC').replace(/[−–—]/g,'-').replace(/[×·⋅]/g,'*').replace(/[（]/g,'(').replace(/[）]/g,')').replace(/[²³⁴⁵⁶]/g,c=>'^'+({'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6}[c])).replace(/\s/g,'').toLowerCase()}
function parse(s){s=normalize(s);if(!s||s.length>120||/[^0-9abcdxy+*^()\-]/.test(s))throw Error('숫자, 문자, +, −, 곱셈, 괄호, ^만 사용하세요.');let i=0,depth=0;
 const peek=()=>s[i], base=()=>{const t=peek();if(t==='('){i++;if(++depth>24)throw Error('괄호가 너무 깊습니다.');const n=sum();if(peek()!==')')throw Error('괄호의 짝을 확인하세요.');i++;depth--;return n}if(t&&/\d/.test(t)){let j=i;while(peek()&&/\d/.test(peek()))i++;const n=Number(s.slice(j,i));int(n);return {op:'n',v:n}}if(t&&VARS.includes(t)){i++;return {op:'v',v:t}}throw Error('식의 입력을 확인하세요.')};
 const pow=()=>{let a=base();if(peek()==='^'){i++;let j=i;while(peek()&&/\d/.test(peek()))i++;if(j===i)throw Error('지수 뒤에 0~6의 정수를 입력하세요.');const n=Number(s.slice(j,i));if(n>6)throw Error('지수는 0~6의 정수로 입력하세요.');a={op:'pow',a,n}}return a};
 const unary=()=>{if(peek()==='+'){i++;return unary()}if(peek()==='-'){i++;return {op:'neg',a:unary()}}return pow()};
 const product=()=>{let a=unary();while(i<s.length){const t=peek();if(t==='*'){i++;a={op:'mul',a,b:unary()}}else if(t==='('||VARS.includes(t)||(s[i-1]===')'&&/\d/.test(t))){a={op:'mul',a,b:unary()}}else break}return a};
 const sum=()=>{let a=product();while(peek()==='+'||peek()==='-'){const op=s[i++];a={op:'sum',a,b:product(),sgn:op==='+'?1:-1}}return a};
 const tree=sum();if(i!==s.length)throw Error('식의 입력이나 곱셈 기호를 확인하세요.');return tree;
}
function evalPoly(t){switch(t.op){case'n':return constant(t.v);case'v':return variable(t.v);case'pow':return power(evalPoly(t.a),t.n);case'neg':return add(new Map(),evalPoly(t.a),-1);case'mul':return mul(evalPoly(t.a),evalPoly(t.b));case'sum':return add(evalPoly(t.a),evalPoly(t.b),t.sgn)}throw Error('식 오류')}
const poly=s=>evalPoly(parse(s)),degree=k=>[...k].reduce((s,v)=>s+ +v,0),order=(a,b)=>degree(b)-degree(a)||b.localeCompare(a),sorted=p=>[...p].sort((a,b)=>order(a[0],b[0])),signature=p=>JSON.stringify(sorted(p)),same=(a,b)=>signature(a)===signature(b);
function monomial(k){return [...k].map((d,i)=>d==='0'?'':VARS[i]+(d==='1'?'':'^'+d)).join('')}
function strPoly(p){if(!p.size)return '0';return sorted(p).map(([k,n],i)=>{const v=monomial(k),s=(n<0?'-':i?'+':'');return s+(Math.abs(n)===1&&v?'':Math.abs(n))+v}).join('')}
function gcf(p){let c=0,ex=[8,8,8,8,8,8];for(const [k,n] of p){c=gcd(c,n);ex=ex.map((v,i)=>Math.min(v,+k[i]))}return {c,k:ex.join('')}}
function isDivisible(p,d){if(!d.size)return false;const [dk,dc]=sorted(d)[0];let r=new Map(p),loops=0;while(r.size){if(++loops>300)return false;const [rk,rc]=sorted(r)[0],ex=[...rk].map((v,i)=>+v- +dk[i]);if(ex.some(n=>n<0)||rc%dc!==0)return false;r=add(r,mul(d,new Map([[ex.join(''),rc/dc]])),-1)}return true}
function atoms(t){if(t.op==='neg')return atoms(t.a);if(t.op==='mul')return [...atoms(t.a),...atoms(t.b)];if(t.op==='pow')return range(t.n).flatMap(()=>atoms(t.a));const p=evalPoly(t);if(p.size===1){const [k]=p.keys();return [...k].flatMap((v,i)=>range(+v).map(()=>signature(variable(VARS[i]))))}if(!p.size)throw Error('0인 인수');const g=gcf(p);if(g.c!==1||g.k!==Z)return ['NOT_PRIMITIVE'];const first=sorted(p)[0][1];return [signature(first<0?add(new Map(),p,-1):p)]}
function factorComponentsShape(t){if(t.op==='mul')return factorComponentsShape(t.a)&&factorComponentsShape(t.b);if(t.op==='neg')return factorComponentsShape(t.a);if(t.op==='pow')return t.n>=1&&factorComponentsShape(t.a);return t.op==='sum'?expandedShape(t):true}
function factorShape(t,expected){try{return factorComponentsShape(t)&&JSON.stringify(atoms(t).sort())===JSON.stringify(atoms(parse(expected)).sort())}catch{return false}}
function monomialShape(t){let numbers=0;const vars=new Set();function walk(n){if(n.op==='neg')return walk(n.a);if(n.op==='mul')return walk(n.a)&&walk(n.b);if(n.op==='n'){numbers++;return numbers<=1&&n.v!==0}let v=n.op==='v'?n.v:n.op==='pow'&&n.a.op==='v'&&n.n>=1?n.a.v:null;if(!v||vars.has(v))return false;vars.add(v);return true}return walk(t)}
function expandedShape(t){const terms=[];function visit(n){if(n.op==='sum'){if(n.sgn===-1&&n.b.op==='sum')return false;return visit(n.a)&&visit(n.b)}if(n.op==='neg'&&n.a.op==='sum')return false;terms.push(n);return true}if(!visit(t))return false;const keys=[];for(const n of terms){if(!monomialShape(n))return false;const p=evalPoly(n);if(p.size!==1)return false;keys.push([...p.keys()][0])}return new Set(keys).size===keys.length}
function grade(q,value){if(q.mode==='number'){const s=normalize(value);if(!/^[0-9]+$/.test(s))return {valid:false,message:'답을 0 이상의 정수로 입력하세요.'};return {valid:true,correct:Number(s)===q.expected}}let t,p;try{t=parse(value);p=evalPoly(t)}catch(e){return {valid:false,message:e.message}}if(!same(p,poly(q.expected)))return {valid:true,correct:false};if(q.kind==='factor'&&!factorShape(t,q.expected))return {valid:true,correct:false,partial:true,message:'식의 값은 같지만 인수분해를 완료하지 않았어요. 공통인수를 모두 묶고 괄호 안의 동류항을 정리해 보세요.'};if(q.kind==='expand'&&!expandedShape(t))return {valid:true,correct:false,partial:true,message:'같은 식이지만 전개와 정리가 끝나지 않았어요. 각 항의 계수와 지수를 정리하고 동류항을 모아 보세요.'};if(q.kind==='gcf'&&!monomialShape(t))return {valid:true,correct:false,partial:true,message:'값은 맞지만 공통인수를 하나의 단항식으로 정리하세요. 계수와 문자, 지수를 한 번씩 나타내 보세요.'};if(q.kind==='gcf2'&&!expandedShape(t))return {valid:true,correct:false,partial:true,message:'값은 맞지만 공통인수의 식을 정리하세요. 괄호와 동류항을 정리해 보세요.'};return {valid:true,correct:true}}
let problemDifficulty=1;const signed=()=>pick(range(2*[3,6,9][problemDifficulty-1]+1).map(i=>i-[3,6,9][problemDifficulty-1]).filter(x=>x!==0)), join=(a,b)=>a+(String(b).startsWith('-')?'':'+')+b, group=s=>'('+s+')', lin=(v,c)=>join(v,c), product=(...f)=>f.join(''), expanded=s=>strPoly(poly(s));
const qInput=(kind,prompt,expr,expected,hint,explanation)=>({mode:'entry',kind,prompt,display:row(m(expr)),expr,expected,hint,explanation,choices:[],answer:[]});
const qNumber=(prompt,expr,expected,hint,explanation)=>({...qInput('number',prompt,expr,expected,hint,explanation),mode:'number'});
function qChoices(prompt,expr,opts,rightness,hint,explanation,multi=false){const options=shuffle(opts.map((s,i)=>({s,right:rightness[i]})));return {mode:multi?'multi':'single',prompt,display:row(m(expr)),expr,options:options.map(o=>o.s),choices:options.map(o=>m(o.s)),answer:range(options.length).filter(i=>options[i].right),hint,explanation,long:opts.some(s=>s.length>12)}}
function makeMonomial(){const d=problemDifficulty,k=randint(d===1?1:2,[5,9,12][d-1]),v=pick(['x','a']),w=v==='x'?'y':'b',e=d===1?1:randint(1,2),mult=(k===1?'':k)+v+(e===2?'^2':'')+(d===1?pick(['',w]):pick(['',w,w]));return {k,v,w,mult}}
function makeCommon(three=false){const {k,v,w,mult}=makeMonomial(),p=problemDifficulty===1?1:randint(1,4),c=pick(range(2*[4,7,9][problemDifficulty-1]+1).map(i=>i-[4,7,9][problemDifficulty-1]).filter(x=>x!==0&&gcd(p,x)===1)),d=signed(),vterm=(p===1?'':p)+v,wterm=(c<0?'-':'')+(Math.abs(c)===1?'':Math.abs(c))+w,res=three?join(join(vterm,wterm),d):Math.random()<.5?join(vterm,wterm):join(vterm,c),F=mult+group(res),expr=expanded(F);return {F,expr,mult,res}}
function qExpand(){const a=signed(),b=signed(),v=pick(['x','a']),w=pick([v,v==='x'?'y':'b']),simple=[v+group(lin(v,a)),randint(2,5)+v+group(lin(w,b)),group(lin(v,a))+group(lin(w,b))],more=[group(lin(v,a))+'^2',group(lin(v,a))+group(lin(v,-a)),group(join(randint(2,4)+v,a))+group(lin(v,b))],F=pick(problemDifficulty===1?simple:[...simple,...more]),P=expanded(F);return qInput('expand','다음 식은 어떤 다항식을 인수분해한 것인지 구하세요.',F,P,'분배법칙이나 곱셈 공식을 이용해 전개한 후 동류항을 정리하세요.',txt(m(F+'='+P),'곱의 형태로 나타낸 식을 전개하면 원래 다항식을 얻습니다.'))}
function qFactors(all=true){const d=problemDifficulty,c=signed(),[v,w]=pick([['x','y'],['y','x'],['a','b'],['b','a']]),L=lin(v,c),k=randint(1,[4,6,9][d-1]),prefix=k===1?'':String(k),n=randint(2,d===1?3:4),vn=v+'^'+n,M=lin(w,c),P=all?prefix+expanded(v+w)+group(L):prefix+vn+group(M);const opts=all?[v,w,L,lin(v,c+1||6),join(v,w)]:[v,vn,M,v+group(M),lin(w,c+1||6)];const rights=opts.map(s=>isDivisible(poly(P),poly(s)));const wanted=all?rights:rights.map(x=>!x);const q=qChoices(all?'정수 계수 다항식에서 다음 식의 인수를 모두 고르세요.':'정수 계수 다항식에서 다음 식의 인수가 아닌 것을 고르세요.',P,opts,wanted,'곱으로 나타낸 각 인수와 인수들의 곱을 확인하세요. 정수 계수 다항식으로 나누어떨어지는지 생각해 보세요.','',all);q.audit={kind:'div',wanted:all};return repairExplanation(q)}
function repairExplanation(q){if(q?.audit?.kind==='div'&&Array.isArray(q.options)&&Array.isArray(q.answer)){q.explanation=txt('하나의 다항식을 두 개 이상의 다항식의 곱으로 나타낼 때, 곱해지는 각각의 다항식을 원래 다항식의 인수라고 합니다.','위 다항식을 어떤 정수 계수 다항식으로 나누었을 때 몫이 정수 계수 다항식이고 나머지가 0이면, 나누는 식은 원래 다항식의 인수입니다.','정답: '+q.answer.map(i=>m(q.options[i])).join(', '))}return q}
function qGcf(){const a=makeCommon(Math.random()<.5),g=gcf(poly(a.expr)),expected=(g.c===1&&g.k!==Z?'':g.c)+monomial(g.k);return qInput('gcf','모든 항에 공통으로 들어 있는 가장 큰 단항식 인수를 구하세요. (계수는 양수)',a.expr,expected,'계수의 최대공약수와 각 문자에서 공통으로 들어 있는 가장 작은 지수를 확인하세요.',txt('공통인수는 '+m(expected)+'입니다.',m(a.expr+'='+a.F)))}
function qCommon(three){const a=makeCommon(three);return qInput('factor','다음 식에서 공통인수를 최대한 묶어 인수분해하세요.',a.expr,a.F,'먼저 모든 항에 공통으로 들어 있는 단항식 인수를 찾으세요.',txt('공통인수는 '+m(a.mult)+'입니다.',m(a.expr+'='+a.mult+group(a.res))))}
function qBracket(){const c=signed(),v=pick(['x','y']),L=lin(v,c),B=group(L);let expr,F,step;if(Math.random()<.5){expr='a'+B+'+b'+B;F=B+'(a+b)';step=B+'(a+b)'}else{const k=pick([2,3,4,5].filter(n=>n+c!==0));expr=B+'^2+'+k+B;step=B+group(B+'+'+k);F=B+group(lin(v,c+k))}return qInput('factor','괄호 전체를 공통인수로 묶어 인수분해하세요.',expr,F,'같은 괄호식을 하나의 문자처럼 생각하고 공통인수로 묶으세요.',txt('공통인수: '+m(B),m(expr+'='+step),...(step===F?[]:[m('='+F)])))}
function qCorrect(){const k=randint(2,[5,8,12][problemDifficulty-1]),v=pick(['x','a']),c=signed(),F=k+v+group(lin(v,c)),P=expanded(F),opts=[F,k+v+group(lin(v,-c)),k+v+group(lin(v,c+1)),k+v+'^2'+group(lin(v,c))];const q=qChoices('다음 식을 바르게 인수분해한 것을 고르세요.',P,opts,opts.map(s=>same(poly(s),poly(P))),'각 보기의 식을 전개해 원래 다항식과 같은지 확인하세요.',txt('공통인수 '+m(k+v)+'를 묶으면',m(P+'='+F)));q.audit={kind:'eq'};return q}
function qSign(){const d=problemDifficulty,c=randint(2,[4,7,10][d-1]),v=pick(['x','y']),L=v+'-'+c,rev=c+'-'+v,C=group(L),R=group(rev),k=randint(1,[3,5,7][d-1]),l=pick(range([3,5,7][d-1]).map(i=>i+1).filter(j=>gcd(k,j)===1)),A=(k===1?'':k)+'a',B=(l===1?'':l)+'b',minus=Math.random()<.5,expr=A+C+(minus?'-':'+')+B+R,step=A+C+(minus?'+':'-')+B+C,F=group(A+(minus?'+':'-')+B)+C;return qInput('factor','부호를 바꾸어 공통인수를 만든 뒤 인수분해하세요.',expr,F,'두 괄호식의 부호가 서로 반대임을 이용하세요.',txt(m(rev+'=-'+C),m(expr+'='+step),m('='+F)))}
function qDefinition(){
 const cases=[{expr:'하나의 다항식을 곱으로 나타낼 때 곱해지는 각각의 식',answer:'인수',hint:'처음 식을 이루는 곱의 각 요소를 생각하세요.'},{expr:'다항식을 두 개 이상의 다항식의 곱으로 나타내는 과정',answer:'인수분해',hint:'다항식의 전개와 반대되는 과정을 생각하세요.'}];
 const d=pick(cases),opts=['인수','인수분해','계수','동류항'],q=qChoices('설명에 해당하는 용어를 고르세요.',d.expr,opts,opts.map(s=>s===d.answer),d.hint,txt('이 설명에 해당하는 용어는 '+d.answer+'입니다.'));q.audit={kind:'definition',expected:d.answer};q.long=true;return q;
}
function qMental(){let a,b,c,expr,expected,step,terms,op;const d=problemDifficulty;const variant=randint(0,2);
 if(variant===0){a=randint(13,[99,999,2999][d-1]);const sum=pick([2,5,10,20])*100;b=randint(101,sum-1);c=sum-b;op=1;terms=[a,b,c];expr=a+'*'+(b/100).toFixed(2)+'+'+a+'*'+(c/100).toFixed(2);expected=a*sum/100;step=a+'('+ (b/100).toFixed(2)+'+'+(c/100).toFixed(2)+')='+a+'*'+sum/100}
 else if(variant===1){a=randint(15,[99,499,999][d-1]);c=randint(101,799);b=c+pick([1,2,5,10])*100;op=-1;terms=[a,b,c];expr=a+'*'+(b/100).toFixed(2)+'-'+a+'*'+(c/100).toFixed(2);expected=a*(b-c)/100;step=a+'('+(b/100).toFixed(2)+'-'+(c/100).toFixed(2)+')='+a+'*'+(b-c)/100}
 else{a=randint(11,[299,599,999][d-1]);const sum=pick([100,200,500,1000]);b=randint(1,sum-1);c=sum-b;op=1;terms=[a,b*100,c*100];expr=b+'*'+(a/100).toFixed(2)+'+'+c+'*'+(a/100).toFixed(2);expected=sum*a/100;step='('+b+'+'+c+')*'+(a/100).toFixed(2)+'='+sum+'*'+(a/100).toFixed(2);terms=[a,b,c]}
 const q=qNumber('공통인수를 묶어 계산하세요.',expr,expected,'두 항에서 공통으로 곱해진 수를 먼저 묶으면 계산이 간편해집니다.',txt(m(expr+'='+step),m('='+expected)));q.audit={kind:'mental',variant,a,b,c,op};return q}
function qTwoCommon(){const d=problemDifficulty,c=signed(),L=d===1?lin('x',c):Math.random()<.5?lin('x',c):join('x',(c<0?'-':'')+(Math.abs(c)===1?'':Math.abs(c))+'y'),k=randint(1,[4,6,8][d-1]),l=pick(range([4,6,8][d-1]).map(i=>i+1).filter(j=>gcd(k,j)===1)),A=(k===1?'':k)+'a',B=(l===1?'':l)+'b',P=expanded(A+group(L)),Q=expanded(B+group(L));let q=qInput('gcf2','두 다항식의 공통인수를 구하세요. (상수인수 제외, 공통인수의 x의 계수는 양수)',P+', '+Q,L,'두 다항식을 각각 공통인수로 묶어 인수분해한 뒤 두 식에 공통으로 나타나는 인수를 찾아보세요.',txt(m(P+'='+A+group(L)),m(Q+'='+B+group(L)),'공통인수는 '+m(L)+'입니다.'));q.audit={kind:'twoCommon',P,Q,L};return q}
function qCoefficient(){const d=problemDifficulty,k=randint(2,[5,8,10][d-1]),c=randint(2,[5,7,12][d-1]),t=pick([-1,1])*randint(1,[4,6,9][d-1]),F=k+'y'+group(join(c+'x',(t<0?'-':'')+(Math.abs(t)===1?'':Math.abs(t))+'y')),L=join('axy',(k*t<0?'-':'')+(Math.abs(k*t)===1?'':Math.abs(k*t))+'y^2'),P=expanded(F),q=qNumber('다음 등식이 모든 x, y에 대하여 성립할 때, 상수 a의 값을 구하세요.',L+'='+F,k*c,'오른쪽을 전개하고 왼쪽과 xy항의 계수를 비교하세요.',txt(m(F+'='+P),'양변의 '+m('xy')+'항의 계수를 비교하면 '+m('a='+k*c)+'입니다.'));q.audit={kind:'coefficient',k,c,t,F,P};return q}
const TYPES=[
 {id:'b1',level:'basic',name:'인수분해된 식 전개하기',desc:'인수분해와 전개의 관계',gen:qExpand},
 {id:'b2',level:'basic',name:'인수의 뜻과 인수 찾기',desc:'개념 확인과 인수 고르기',gen:()=>Math.random()<.25?qDefinition():qFactors(true)},
 {id:'b3',level:'basic',name:'공통인수 구하기',desc:'계수와 문자에서 최대 공통인수 찾기',gen:qGcf},
 {id:'b4',level:'basic',name:'두 항의 공통인수 묶기',desc:'단항식의 공통인수',gen:()=>qCommon(false)},
 {id:'b5',level:'basic',name:'세 항 이상의 공통인수 묶기',desc:'모든 항에서 공통인수 찾기',gen:()=>qCommon(true)},
 {id:'m1',level:'middle',name:'괄호 전체를 공통인수로 묶기',desc:'괄호식을 하나의 인수로 보기',gen:qBracket},
 {id:'m2',level:'middle',name:'올바른 인수분해 판별하기',desc:'전개하여 검산하기',gen:qCorrect},
 {id:'m3',level:'middle',name:'인수가 아닌 식 찾기',desc:'정수 계수 다항식의 인수 판별',gen:()=>qFactors(false)},
 {id:'m4',level:'middle',name:'부호가 반대인 인수 묶기',desc:'부호 변환과 공통인수',gen:qSign},
 {id:'m6',level:'middle',name:'인수분해를 이용한 수의 계산',desc:'공통인수를 묶어 간편하게 계산',gen:qMental},
 {id:'a3',level:'advanced',name:'두 다항식의 공통인수',desc:'각각 인수분해하여 공통인수 찾기',gen:qTwoCommon},
 {id:'a4',level:'advanced',name:'미정계수 구하기',desc:'전개한 식의 계수 비교',gen:qCoefficient}
];
const META={basic:{name:'기초',count:10,desc:'인수분해의 뜻과 공통인수 찾기를 반복 연습하기'},middle:{name:'기본',count:10,desc:'괄호, 부호 변환, 항의 묶음을 활용하기'},advanced:{name:'발전',count:5,desc:'여러 단계의 인수분해와 자연수 조건을 활용하기'}};
const lookup=id=>TYPES.find(t=>t.id===id);
function validate(q){
 if(q.mode==='entry'){
  if(!grade(q,q.expected).correct)throw Error('invalid entry');
  if(['factor','expand'].includes(q.kind)&&!same(poly(q.expr),poly(q.expected)))throw Error('factor mismatch');
  if(q.kind==='gcf'){const g=gcf(poly(q.expr));if(!same(poly(q.expected),new Map([[g.k,g.c]])))throw Error('gcf mismatch')}
  if(q.kind==='gcf2'){const a=q.audit,L=poly(q.expected);if(q.expr!==a.P+', '+a.Q||!same(L,poly(a.L))||!isDivisible(poly(a.P),L)||!isDivisible(poly(a.Q),L))throw Error('common mismatch')}
 }else if(q.mode==='number'){
  const a=q.audit;if(a.kind==='mental'){let expected=a.variant===2?a.a*(a.b+a.c)/100:a.a*(a.b+a.op*a.c)/100;if(q.expected!==expected||!Number.isInteger(expected))throw Error('mental mismatch')}
  else if(a.kind==='coefficient'){const p=poly(a.F),k=poly('xy'),coeff=p.get([...k.keys()][0]);if(q.expected!==coeff||q.expected!==a.k*a.c)throw Error('coefficient mismatch')}
  else throw Error('unknown number')
 }else{
  if(new Set(q.options).size!==q.options.length||!q.answer.length||q.mode==='single'&&q.answer.length!==1)throw Error('choices invalid');
  const ans=q.audit.kind==='definition'?range(q.options.length).filter(i=>q.options[i]===q.audit.expected):range(q.options.length).filter(i=>q.audit.kind==='eq'?same(poly(q.expr),poly(q.options[i])):isDivisible(poly(q.expr),poly(q.options[i]))===q.audit.wanted);
  if(JSON.stringify(ans)!==JSON.stringify(q.answer))throw Error('choices mismatch')
 }return true
}
function generate(id){const t=lookup(id);for(let tries=0;tries<60;tries++){try{const q=t.gen();validate(q);return {...q,id,name:t.name,level:t.level,key:JSON.stringify([id,q.prompt,q.expr,q.options?.slice().sort()||q.expected])}}catch(e){if(tries===59)throw e}}}
function build(level,type=null,count=META[level].count){const ids=TYPES.filter(t=>t.level===level).map(t=>t.id);let schedule=[];while(schedule.length<count)schedule.push(...shuffle(type?[type]:ids));const questions=[],keys=new Set();for(const id of schedule.slice(0,count)){let q;for(let j=0;j<100;j++){q=generate(id);if(!keys.has(q.key)||j===99)break}keys.add(q.key);questions.push(q)}return questions}

const LEVELS=['자동','기초','기본','발전'], MIX='mix', KEY='mathkoni.factor-meaning.v2', APP='math-step-factor-meaning', VERSION=2;
const TOPICS=TYPES.map((t,i)=>({...t,number:i+1,title:t.name,example:t.desc})), allTopics=[...TOPICS,{id:MIX,number:'종합',title:'인수분해의 뜻 종합 연습',example:'전체 유형을 골고루 반복하기'}];
const topic=id=>allTopics.find(t=>t.id===id)||allTopics[0], pct=(c,a)=>a?Math.round(100*c/a):0, clamp=(n,a,b)=>Math.min(b,Math.max(a,n)), count=x=>Number.isSafeInteger(x)&&x>=0?Math.min(x,100000000):0;
const isEntry=q=>q.mode==='entry'||q.mode==='number', actualLevel=q=>q.difficulty||({basic:1,middle:2,advanced:3}[q.level]||1);
function genFor(id,level){const old=problemDifficulty;problemDifficulty=level;try{const q=generate(id);q.difficulty=level;return q}finally{problemDifficulty=old}}
const statBlank=()=>({attempt:0,correct:0,checkAttempt:0,checkCorrect:0,rounds:0,best:0,checks:{}}),checkBlank=()=>({rounds:0,best:0,last:0,streak:0,mastered:false});

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TYPES.filter(t=>t.level!=="advanced");
function buildQuestion(id){const q=genFor(id,1);const spec=isEntry(q)?a_I(['답'],[String(q.expected)]):a_C(q.choices,q.answer);return {raw:q,prompt:q.prompt,display:q.display,hint:q.hint||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(grade(q,a[0]).correct===true)}catch(e){return false}}
function validInput(q,a){try{return grade(q,a[0]).valid===true;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-6":()=>{
const Bank=(()=>{

'use strict';
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const m=h=>'<span class="math">'+h+'</span>',row=(...x)=>'<div class="eqrow">'+x.join('')+'</div>',stack=(...x)=>'<div class="eqstack">'+x.join('')+'</div>',txt=(...x)=>x.map(v=>'<p>'+v+'</p>').join('');
const frac=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>',root=h=>'<span class="rad"><span class="r-glyph">√</span><span class="r-body">'+h+'</span></span>',blank='<span class="blank" aria-label="빈칸">□</span>';
const sq=h=>'('+h+')<sup>2</sup>',num=n=>String(n).replace(/-/g,'−');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
function R(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d||Math.abs(n)>1e12||Math.abs(d)>1e12)throw Error('수의 범위');if(d<0){n=-n;d=-d}const g=gcd(n,d);return {n:n/g,d:d/g}}
const radd=(a,b)=>R(a.n*b.d+b.n*a.d,a.d*b.d),rmul=(a,b)=>R(a.n*b.n,a.d*b.d),rdiv=(a,b)=>R(a.n*b.d,a.d*b.n),rneg=a=>R(-a.n,a.d),rabs=a=>R(Math.abs(a.n),a.d),req=(a,b)=>a.n===b.n&&a.d===b.d,rsq=a=>rmul(a,a);
const rt=a=>a.d===1?String(a.n):a.n+'/'+a.d, rh=a=>(a.n<0?'−':'')+(a.d===1?String(Math.abs(a.n)):frac(Math.abs(a.n),a.d));
const V=['x','y','a','b','m'], Z=V.map(()=>0).join(','), vk=(v,e=1)=>{const a=V.map(()=>0);a[V.indexOf(v)]=e;return a.join(',')}, keyadd=(a,b)=>a.split(',').map((n,i)=>+n+(+b.split(',')[i])).join(',');
function pmono(c,k=Z){return c.n?new Map([[k,c]]):new Map()}
const pnum=n=>pmono(typeof n==='number'?R(n):n),pvar=v=>pmono(R(1),vk(v));
function padd(a,b){const r=new Map(a);for(const [k,c] of b){const z=radd(r.get(k)||R(0),c);if(z.n)r.set(k,z);else r.delete(k)}return r}
const pscale=(p,c)=>new Map([...p].filter(()=>c.n!==0).map(([k,v])=>[k,rmul(v,c)]));
function pmul(a,b){let p=new Map();for(const [ka,ca] of a)for(const [kb,cb] of b){const k=keyadd(ka,kb);if(k.split(',').reduce((t,x)=>t+Number(x),0)>16)throw Error('차수 범위');p=padd(p,pmono(rmul(ca,cb),k));if(p.size>128)throw Error('식이 너무 복잡합니다')}return p}
function ppow(p,e){if(!Number.isInteger(e)||e<0||e>8)throw Error('지수 범위');let r=pnum(1);for(let i=0;i<e;i++)r=pmul(r,p);return r}
const psq=p=>pmul(p,p), peq=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.has(k)&&req(v,b.get(k)));
function ordered(p){return [...p].sort(([a],[b])=>{const aa=a.split(',').map(Number),bb=b.split(',').map(Number);const d=bb.reduce((s,n)=>s+n,0)-aa.reduce((s,n)=>s+n,0);if(d)return d;for(let i=0;i<aa.length;i++)if(aa[i]!==bb[i])return bb[i]-aa[i];return 0})}
function mon(k,html){return k.split(',').map((n,i)=>+n===0?'':V[i]+(+n===1?'':html?'<sup>'+n+'</sup>':'^'+n)).join('')}
function poly(p,html=true){if(!p.size)return '0';return ordered(p).map(([k,c],i)=>{const v=mon(k,html),ab=rabs(c),coef=v&&req(ab,R(1))?'':html?rh(ab):rt(ab),sign=c.n<0?(i?(html?' − ':'-'):(html?'−':'-')):i?(html?' + ':'+'):'';
return sign+coef+v}).join('')}
const ph=p=>poly(p,true),pt=p=>poly(p,false);
const term=(c,k=Z)=>pmono(typeof c==='number'?R(c):c,k);
const bin=(p,k,q,l)=>padd(term(p,k),term(q,l)), linear=(p,b)=>bin(p,vk('x'),b,Z);
const factH=(base,g=pnum(1))=>(peq(g,pnum(1))?'':ph(g))+sq(ph(base));
const factT=(base,g=pnum(1))=>(peq(g,pnum(1))?'':pt(g))+'('+pt(base)+')^2';
function proportional(a,b){if(a.size!==b.size||!a.size)return null;const [k,v]=[...b][0];if(!a.has(k))return null;const r=rdiv(a.get(k),v);return peq(a,pscale(b,r))?r:null}

/* Bounded exact rational algebra. No eval, no remote code, no tolerance for rational equality. */
function normalize(s){return String(s).normalize('NFKC').replace(/[−–—]/g,'-').replace(/[×·⋅]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'').toLowerCase()}
function lex(raw){const s=String(raw).replace(/[²³⁴⁵⁶⁷⁸⁹⁰¹]+/g,v=>'^'+v.normalize('NFKC'));const t=normalize(s);if(!t||t.length>180)throw Error('식을 입력하세요');let a=[],i=0;
while(i<t.length){const c=t[i];if(/[0-9.]/.test(c)){const z=t.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);if(!z||z[0].length>12)throw Error('수 입력');a.push({t:'n',v:z[0]});i+=z[0].length}else if(V.includes(c)){a.push({t:'v',v:c});i++}else if('+-*/^()'.includes(c)){a.push({t:c});i++}else throw Error('지원하지 않는 문자: '+c)}
if(a.length>100)throw Error('식이 너무 깁니다');return a}
function parse(raw){const a=lex(raw);let i=0,depth=0;const peek=()=>a[i]?.t, eat=t=>peek()===t?(i++,true):false;
function primary(){if(++depth>30)throw Error('괄호 깊이');let z;if(eat('(')){z=sum();if(!eat(')'))throw Error('괄호를 닫아 주세요')}else if(peek()==='n'){const str=a[i++].v,parts=str.split('.'),digits=(parts[0]||'0')+(parts[1]||'');z={t:'n',v:R(Number(digits),10**(parts[1]?.length||0))}}else if(peek()==='v'){z={t:'v',v:a[i++].v}}else throw Error('수 또는 문자를 입력하세요');depth--;return z}
function power(){let x=primary();if(eat('^')){const par=eat('(');if(peek()!=='n'||!/^\d+$/.test(a[i].v))throw Error('지수는 0~8의 정수');const e=Number(a[i++].v);if(par&&!eat(')'))throw Error('지수 괄호');if(e>8)throw Error('지수는 0~8의 정수');x={t:'pow',a:x,e}}return x}
function unary(){if(eat('+'))return unary();if(eat('-'))return {t:'neg',a:unary()};return power()}
function product(){let x=unary();while(true){if(eat('*'))x={t:'mul',a:x,b:unary()};else if(eat('/'))x={t:'div',a:x,b:unary()};else if(['n','v','('].includes(peek()))x={t:'mul',a:x,b:unary()};else break}return x}
function sum(){let x=product();while(peek()==='+'||peek()==='-'){const t=a[i++].t;x={t:'add',a:x,b:t==='-'?{t:'neg',a:product()}:product()}}return x}
const tree=sum();if(i!==a.length)throw Error('식의 입력 형식을 확인하세요');return tree}
function evaluate(t){switch(t.t){case'n':return pnum(t.v);case'v':return pvar(t.v);case'neg':return pscale(evaluate(t.a),R(-1));case'add':return padd(evaluate(t.a),evaluate(t.b));case'mul':return pmul(evaluate(t.a),evaluate(t.b));case'div':{const b=evaluate(t.b);if(b.size!==1||!b.has(Z))throw Error('분모는 0이 아닌 수로 입력하세요');return pscale(evaluate(t.a),rdiv(R(1),b.get(Z)))}case'pow':return ppow(evaluate(t.a),t.e)}throw Error('식 형식')}
function value(s){const p=evaluate(parse(s));if(!p.size)return R(0);if(p.size!==1||!p.has(Z))throw Error('수를 입력하세요');return p.get(Z)}
function collect(t,list){if(t.t==='mul'){collect(t.a,list);collect(t.b,list)}else if(t.t==='neg'){list.push(pnum(-1));collect(t.a,list)}else if(t.t==='div'){const b=evaluate(t.b);if(b.size!==1||!b.has(Z))throw Error('분모');list.push(pnum(rdiv(R(1),b.get(Z))));collect(t.a,list)}else if(t.t==='pow'&&t.e>0){for(let i=0;i<t.e;i++)collect(t.a,list)}else list.push(evaluate(t))}
function factorGrade(q,s){const ast=parse(s),p=evaluate(ast);if(!peq(p,q.expected))return {correct:false,reason:'전개하면 주어진 식과 같지 않습니다.'};const list=[];collect(ast,list);let hits=0;for(const f of list){if(f.size===1)continue;const k=proportional(f,q.base);if(!k)return {correct:false,reason:'완전제곱식의 두 인수로 끝까지 나타내 보세요.'};if(q.primitive&&!req(rabs(k),R(1)))return {correct:false,reason:'공통인수를 괄호 밖으로 모두 묶어 주세요.'};hits++}
return hits===2?{correct:true}:{correct:false,reason:'전개된 식이 아니라 제곱 또는 두 인수의 곱으로 나타내 주세요.'}}
function parseSet(raw){let s=String(raw).trim().replace(/\+\s*\/\s*-/g,'±').replace(/[，、]/g,',').replace(/또는|와|과/g,',');if(/^±/.test(s)){const a=rabs(value(s.slice(1)));return [a,rneg(a)]}if(/^∓/.test(s)){const a=rabs(value(s.slice(1)));return [a,rneg(a)]}const parts=s.split(/[,;]/).map(x=>x.trim());if(parts.length!==2||parts.some(x=>!x))throw Error('두 값을 쉼표로 구분하거나 ±로 입력하세요');return parts.map(value)}
function grade(q,s,selected){try{
 if(q.kind==='choice')return {correct:selected===q.answer};
 if(q.kind==='factor')return factorGrade(q,s);
 if(q.kind==='set'){const a=parseSet(s);return {correct:a.length===2&&!req(a[0],a[1])&&q.answers.every(v=>a.some(x=>req(v,x)))}}
 if(q.kind==='num')return {correct:req(value(s),q.answer)};
 if(q.kind==='expression')return {correct:peq(evaluate(parse(s)),q.expected)};
 }catch(e){return {correct:false,invalid:true,reason:e.message||'입력 형식을 확인하세요.'}}return {correct:false}}
/* Deterministic problems: only question ID and seed are saved, not executable HTML. */
function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function randomSeed(){return Math.floor(Math.random()*4294967296)>>>0}
function genRandom(seed){const f=rng(seed);return {int:(a,b)=>a+Math.floor(f()*(b-a+1)),pick:a=>a[Math.floor(f()*a.length)],shuffle:a=>{const z=[...a];for(let i=z.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[z[i],z[j]]=[z[j],z[i]]}return z}}}
function prim(r,a=2,b=7){const p=r.int(a,b),qs=Array.from({length:9},(_,i)=>i+1).filter(n=>gcd(n,p)===1);return [p,r.pick(qs)*r.pick([-1,1])]}
const KX=vk('x'),KY=vk('y'),KA=vk('a'),KB=vk('b');
const mathP=p=>m(ph(p)), eq=(a,b)=>row(m(a+' = '+b));
const hintSquare='첫째 항과 마지막 항을 제곱으로 나타내고, 가운데 항이 두 식의 곱의 2배(또는 그 음수)인지 확인하세요.';
function factorQ(base,g=pnum(1),primitive=false){const inner=psq(base),expected=pmul(g,inner),terms=ordered(base),[u,v]=terms;const termA=ph(term(u[1],u[0])),termB=ph(term(rabs(v[1]),v[0])),sign=v[1].n<0?' − ':' + ';const step=sq(termA)+sign+'2 · ('+termA+') · ('+termB+') + '+sq(termB);
const exp=txt(...(peq(g,pnum(1))?[]:['먼저 공통인수 '+mathP(g)+'를 묶습니다.',m(ph(expected)+' = '+ph(g)+'('+ph(inner)+')')]),'괄호 안의 세 항(공통인수가 없으면 주어진 세 항)을 완전제곱식의 구조로 확인합니다.',m(ph(inner)+' = '+step),m('따라서 '+ph(expected)+' = '+factH(base,g)));
return {kind:'factor',prompt:'다음 식을 인수분해하세요.',display:row(mathP(expected)),base,g,primitive,expected,answerH:m(factH(base,g)),answerText:factT(base,g),hint:(peq(g,pnum(1))?'': '공통인수를 먼저 묶은 뒤, ')+hintSquare,explanation:exp}}
function numericQ(prompt,display,answer,hint,explanation){return {kind:'num',prompt,display,answer:typeof answer==='number'?R(answer):answer,answerH:m(rh(typeof answer==='number'?R(answer):answer)),answerText:rt(typeof answer==='number'?R(answer):answer),hint,explanation}}
function setQ(prompt,display,ans,hint,explanation){const v=R(ans);return {kind:'set',prompt,display,answers:[v,rneg(v)],answerH:m('±'+rh(v)),answerText:'±'+rt(v),hint,explanation}}
function choiceQ(r,prompt,display,options,hint,explanation){const o=r.shuffle(options),i=o.findIndex(x=>x.ok);if(i<0||o.filter(x=>x.ok).length!==1||new Set(o.map(x=>x.html)).size!==o.length)throw Error('보기 오류');return {kind:'choice',prompt,display,choices:o.map(x=>x.html),answer:i,answerH:o[i].html,answerText:'',hint,explanation,long:true}}
const opt=(html,ok)=>({html,ok});
function q1(r){return factorQ(bin(1,vk(r.pick(['x','a','y','b'])),r.int(1,8)*r.pick([-1,1]),Z))}
function q2(r){const [p,q]=prim(r,2,4);return factorQ(bin(p,vk(r.pick(['x','a','y','b'])),q,Z))}
function q3(r){const d=r.pick([2,3,4,5,7]),b=r.pick([-1,1]);const k=vk(r.pick(['x','a','y','b']));return factorQ(r.pick([true,false])?bin(R(1,d),k,r.int(2,5)*b,Z):bin(1,k,R(b,d),Z))}
function q4(r){const [p,q]=prim(r,1,4);const [k,l]=r.pick([[KX,KY],[KA,KB]]);return factorQ(bin(p,k,q,l))}
function q5(r){const p=r.pick([1,1,2,3]),n=r.int(1,7)*r.pick([-1,1]),c=2*p*n,two=r.pick([false,false,true]),mid=two?'xy':'x',last=two?'y<sup>2</sup>':'', base=bin(p,KX,n,two?KY:Z);return numericQ('완전제곱식이 되도록 빈칸에 들어갈 수를 구하세요.',row(m(ph(term(p*p,keyadd(KX,KX)))+(c<0?' − ':' + ')+Math.abs(c)+mid+' + '+blank+last)),n*n,'중간항의 계수를 첫째 항의 제곱근 계수의 2배로 나눈 뒤 제곱하세요.',txt(m('('+num(c)+' ÷ '+(2*p)+')<sup>2</sup> = '+n*n),'완전제곱식은 '+m(sq(ph(base)))+'입니다.'))}
function q6(r){const p=r.int(1,5),b=r.int(2,10),sign=r.pick([-1,1]),answer=2*p*b*sign;return numericQ('완전제곱식이 되도록 빈칸에 들어갈 '+(sign>0?'양수':'음수')+'를 구하세요.',row(m(ph(term(p*p,keyadd(KX,KX)))+' + '+blank+'x + '+b*b)),answer,'첫째 항과 마지막 항의 제곱근의 곱에 2를 곱한 후 조건에 맞는 부호를 붙입니다.',txt(m('2 · '+p+' · '+b+' = '+2*p*b),'따라서 조건에 맞는 계수는 '+m(num(answer))+'입니다.'))}
function q7(r){const p=r.int(1,7),b=r.int(2,10),n=2*p*b,two=r.pick([true,false]),k=two?KY:Z,mid=two?'xy':'x',last=two?b*b+'y<sup>2</sup>':String(b*b);return setQ('완전제곱식이 되도록 하는 빈칸의 값 두 가지를 모두 구하세요.',row(m(ph(term(p*p,keyadd(KX,KX)))+' + '+blank+mid+' + '+last)),n,'덧셈 형태와 뺄셈 형태를 모두 생각하세요.',txt(m(sq(ph(bin(p,KX,b,k)))+' , '+sq(ph(bin(p,KX,-b,k)))),'중간항의 계수는 '+m('±'+n)+'입니다.'))}
function variants(r,n,small=false){const a=[];let guard=0;while(a.length<n&&guard++<100){const p=r.int(1,small?3:7),b=r.int(1,small?5:10)*r.pick([-1,1]);if(!a.some(o=>o.p===p&&o.b===b))a.push({p,b,base:linear(p,b)})}if(a.length!==n)throw Error('생성 오류');return a}
function q8(r){const z=variants(r,5,true),bad=r.int(0,z.length-1),items=z.map((v,i)=>{const c=r.pick([1,1,1,2]),f=pscale(psq(v.base),R(c));return {p:i===bad?padd(f,term(r.pick([-1,1])*r.int(1,2),KX)):f,ok:i===bad,v,c}});return choiceQ(r,'다음 중 완전제곱식이 아닌 식을 고르세요.','',items.map(i=>opt(mathP(i.p),i.ok)),'상수배도 완전제곱식이 될 수 있습니다. 첫째 항과 마지막 항으로부터 가운데 항을 확인하세요.',txt('선택해야 하는 식에서 상수배까지 고려할 때 가운데 항은 '+m('±'+Math.abs(2*items[bad].c*z[bad].p*z[bad].b)+'x')+' 중 하나여야 합니다.','실제 가운데 항은 어느 쪽에도 해당하지 않습니다.'))}
function q9(r){const [p,b]=prim(r,1,7),base=linear(p,b),offsets=r.shuffle([-4,-3,-2,-1,1,2,3,4]).slice(0,4);return choiceQ(r,'다음 식의 인수를 고르세요.',row(mathP(psq(base))),[opt(mathP(base),true),...offsets.map(e=>opt(mathP(linear(p,b+e)),false))],hintSquare,txt(m(ph(psq(base))+' = '+sq(ph(base))),'따라서 인수 중 하나는 '+mathP(base)+'입니다.'))}
function q10(r){const a=variants(r,5),bad=r.int(0,4),o=a.map((v,i)=>{let b=i===bad?linear(v.p,v.b+r.pick([-2,-1,1,2])):v.base;return opt(m(ph(psq(v.base))+' = '+sq(ph(b))),i===bad)});return choiceQ(r,'다음 중 인수분해가 옳지 않은 것을 고르세요.','',o,'오른쪽 식을 전개하여 왼쪽 식과 비교해 보세요.',txt('선택해야 하는 식의 올바른 인수분해는',m(ph(psq(a[bad].base))+' = '+sq(ph(a[bad].base)))+'입니다.'))}
function q11(r){const p=r.int(2,7),d=r.pick([2,3,4,5]),b=r.pick([R(1,d),R(r.int(2,6))]),base=bin(p,KX,b,KY),k=r.int(2,6),answer=radd(R(p),rmul(R(k),b));return numericQ('a, b가 양수일 때 a + '+k+'b의 값을 구하세요.',row(m(ph(psq(base))+' = (ax + by)<sup>2</sup>')),answer,'양변의 x², y²의 계수를 각각 비교하세요.',txt(m('a = '+p+', b = '+rh(b)),m('a + '+k+'b = '+p+' + '+k+' · '+rh(b)+' = '+rh(answer))))}
function q12(r){const [p,b]=prim(r,2,7),mid=2*p*b;return numericQ('완전제곱식이 되도록 하는 빈칸의 값을 구하세요.',row(m(blank+'x<sup>2</sup>'+(mid<0?' − ':' + ')+Math.abs(mid)+'x + '+b*b)),p*p,'마지막 항의 제곱근과 중간항의 계수를 이용하여 첫째 항의 제곱근을 구하세요.',txt(m('2 · '+Math.abs(b)+' · '+p+' = '+Math.abs(mid)),m('□ = '+p+'<sup>2</sup> = '+p*p),m(sq(ph(linear(p,b))))))}
function q13(r){const [p,b]=prim(r,2,6),q=Math.abs(b),u=r.int(2,5),v=r.int(2,7),a=2*p*q,B=v*v;return numericQ('두 식이 모두 완전제곱식이 되도록 하는 양수 a, b에 대하여 a − b의 값을 구하세요.',stack(row(m(p*p+'x<sup>2</sup> + axy + '+q*q+'y<sup>2</sup>')),row(m(u*u+'x<sup>2</sup> − '+2*u*v+'x + b'))),a-B,'첫 번째 식의 중간항과 두 번째 식의 마지막 항을 각각 구하세요.',txt(m('a = 2 · '+p+' · '+q+' = '+a),m('b = '+v+'<sup>2</sup> = '+B),m('a − b = '+a+' − '+B+' = '+num(a-B))))}
function q14(r){const p=r.int(2,5),q=r.int(3,8),k=r.int(2,4),d=r.pick([2,3,5]);const a=[{h:'x<sup>2</sup> + '+2*p+'x + '+blank,v:R(p*p)},{h:k*k+'x<sup>2</sup> + '+blank+'x + '+q*q,v:R(2*k*q)},{h:blank+'x<sup>2</sup> − '+2*q*d+'x + '+d*d,v:R(q*q)},{h:'x<sup>2</sup> − '+rh(R(2,d))+'x + '+blank,v:R(1,d*d)}];const max=Math.max(...a.map(z=>z.v.n/z.v.d));if(a.filter(z=>z.v.n/z.v.d===max).length!==1)throw Error('동점');return choiceQ(r,'각 식이 완전제곱식일 때 빈칸에 들어갈 양수가 가장 큰 식을 고르세요.','',a.map(z=>opt(m(z.h),z.v.n/z.v.d===max)),'각 빈칸의 값을 구한 뒤 가장 큰 수를 비교하세요.',txt(...a.map(z=>m(z.h)+' → 빈칸: '+m(rh(z.v))), '가장 큰 값은 '+m(num(max))+'입니다.'))}
function q15(r){const [p,b]=prim(r,1,5),g=term(r.pick([-1,1])*r.int(2,9),r.pick([Z,Z,KX,KY,keyadd(KX,KY)])),k=r.pick([KY,Z]),q=factorQ(bin(p,KX,b,k),g,true);q.prompt='공통인수를 먼저 묶어서 다음 식을 인수분해하세요.';return q}
function q16(r){const [p,b]=prim(r,1,6),mode=r.pick([0,1,2]);return factorQ(mode===0?bin(p,keyadd(KX,KY),b,Z):mode===1?bin(p,keyadd(KX,KX),b,KY):bin(p,keyadd(KA,KB),b,Z),pnum(1))}
function q17(r){const p=R(r.int(2,5),r.pick([3,4,5,7])),b=R(r.int(2,7)*r.pick([-1,1]),r.pick([3,4,5,6]));if(p.d===1||b.d===1)throw Error('분수 유형');return factorQ(bin(p,KX,b,r.pick([Z,KY])))}
function q18(r){const [p,b]=prim(r,2,5),g=term(r.int(2,6),keyadd(vk('a',r.int(1,3)),vk('b',r.int(2,3))));const q=factorQ(bin(p,KA,b,KB),g,true);q.prompt='공통인수를 먼저 묶어서 다음 식을 인수분해하세요.';return q}
function q19(r){if(r.pick([true,false])){const u=r.int(-8,5),delta=2*r.int(1,5),v=u+delta,k=u+delta/2,ans=(delta/2)**2;const A=ph(linear(1,u)),B=ph(linear(1,v)),mid=u+v;return numericQ('다음 식이 완전제곱식이 되도록 하는 상수 k의 값을 구하세요.',row(m('('+A+')('+B+') + k')),'number'===typeof ans?ans:R(ans),'먼저 두 일차식의 곱을 전개하고, x의 계수의 절반을 제곱하세요.',txt(m('('+A+')('+B+') + k = '+ph(bin(1,vk('x',2),mid,KX))+(u*v<0?' − ':' + ')+Math.abs(u*v)+' + k'),m(num(u*v)+' + k = '+sq(num(k))+' = '+k*k),m('k = '+ans),'따라서 '+m(sq(ph(linear(1,k))))+'으로 나타낼 수 있습니다.'))}
const p=r.int(2,6),b=r.int(2,7),k=2*p*b,h=r.int(1,k-1),sign=r.pick([-1,1]);return numericQ('다음 식이 완전제곱식이 되도록 하는 양수 m의 값을 구하세요.',row(m(p*p+'x<sup>2</sup> '+(sign<0?'−':'+' )+' (m − '+h+')x + '+b*b)),h+k,'m − '+h+'의 두 가능한 값을 먼저 구하고 m > 0 조건을 적용하세요.',txt(m('m − '+h+' = ±'+k),m('m = '+(h+k)+' 또는 '+num(h-k)),'m은 양수이므로 '+m('m = '+(h+k))+'입니다.'))}
function q20(r){if(r.pick([true,false])){const p=r.int(1,4),u=r.int(1,4),v=r.int(1,4),a=r.pick([2,3,5,6,7]),b=r.pick([2,3,5,6,7].filter(z=>z!==a)),sign=r.pick([-1,1]),w=r.int(1,9);if(p*v+sign*w===0)throw Error('계수 0');const rt=(c,n)=>(Math.abs(c)===1?'':Math.abs(c))+root(n),X=rt(u,a)+' + '+rt(v,b),Y=(sign===1?'−':'')+rt(p*u,a)+' + '+rt(w,b),z=p*v+sign*w,ans=z*z*b,F=ph(psq(bin(p,KX,sign,KY)));return numericQ('다음 조건에서 식의 값을 구하세요.',stack(row(m('x = '+X)),row(m('y = '+Y)),row(m(F))),ans,'주어진 식을 먼저 인수분해한 뒤 x, y를 대입해 같은 근호를 정리하세요.',txt(m(F+' = '+sq(ph(bin(p,KX,sign,KY)))),m(ph(bin(p,KX,sign,KY))+' = '+(z<0?'−':'')+rt(z,b)),m('따라서 '+sq((z<0?'−':'')+rt(z,b))+' = '+ans)))}const a=r.int(-5,4),b=a+r.int(2,7),reg=r.pick(['in','left','right']),op=r.pick([-1,1]),A=linear(1,-a),B=linear(1,-b),sgnA=reg==='left'?-1:1,sgnB=reg==='right'?1:-1,res=padd(pscale(A,R(sgnA)),pscale(B,R(op*sgnB)));
const cond=reg==='in'?num(a)+' &lt; x &lt; '+num(b):reg==='left'?'x &lt; '+num(a):'x &gt; '+num(b),question=root(ph(psq(A)))+(op<0?' − ':' + ')+root(ph(psq(B)));
return {kind:'expression',prompt:'주어진 조건에서 다음 식을 간단히 하세요.',display:stack(row(m(cond)),row(m(question))),expected:res,answerH:mathP(res),answerText:pt(res),hint:'각 근호 안을 인수분해하고 √(A²) = |A|를 이용하세요.',explanation:txt(m(root(ph(psq(A)))+' = '+root(sq(ph(A)))+' = |'+ph(A)+'|'),m(root(ph(psq(B)))+' = '+root(sq(ph(B)))+' = |'+ph(B)+'|'),'조건에 따라 '+m('|'+ph(A)+'| = '+ph(pscale(A,R(sgnA))))+', '+m('|'+ph(B)+'| = '+ph(pscale(B,R(sgnB))))+'입니다.',m('('+ph(pscale(A,R(sgnA)))+')'+(op<0?' − ':' + ')+'('+ph(pscale(B,R(sgnB)))+') = '+ph(res)))}}
const NAMES=['기본 완전제곱식','최고차항의 계수가 1이 아닌 식','분수 계수 인수분해','두 문자의 인수분해','상수항 구하기','조건에 맞는 중간항','중간항 계수의 두 가지 값','완전제곱식 판단','다항식의 인수 찾기','인수분해 오류 판단','계수 비교','최고차항의 계수 구하기','두 완전제곱식의 관계','빈칸에 들어갈 수 비교','공통인수를 먼저 묶기','복합 항의 인수분해','복합 분수 계수','고차 다항식 인수분해','곱의 전개와 미지수 구하기','식의 값과 제곱근 활용'];
const GEN=[q1,q2,q3,q4,q5,q6,q7,q8,q9,q10,q11,q12,q13,q14,q15,q16,q17,q18,q19,q20];
const TYPES=NAMES.map((name,i)=>({id:i+1,name,level:i<7?'basic':i<15?'middle':'advanced',gen:GEN[i]}));
const META={concept:{name:'개념 확인',count:5,desc:'완전제곱식의 구조를 확인하기'},basic:{name:'기초',count:20,desc:'공식 적용과 계수 구하기를 반복 연습하기'},middle:{name:'기본',count:10,desc:'학교 시험 수준의 조건과 다양한 형태 익히기'},advanced:{name:'발전',count:5,desc:'복합 인수분해와 제곱근의 성질 활용하기'},exam:{name:'종합 성취도 평가',count:10,desc:'기초·기본·발전 유형을 종합 점검하기'}};
const STAGES=['basic','middle','advanced'], lookup=id=>TYPES[id-1];
function generate(id,seed){if(!Number.isInteger(id)||id<1||id>20)throw Error('유형 번호');const r=genRandom(seed);let q;for(let i=0;i<100;i++){try{q=lookup(id).gen(r);if(q.kind==='choice'){if(q.choices.length<2||q.answer<0||q.answer>=q.choices.length)throw Error('보기 오류')}else if(!grade(q,q.answerText).correct)throw Error('정답 검증 실패');return {...q,id,seed:seed>>>0,name:lookup(id).name,level:lookup(id).level,signature:JSON.stringify([id,q.prompt,q.display,q.choices?[...q.choices].sort():q.answerText])}}catch(e){if(i===99)throw Error('유형 '+id+': '+e.message)}}}
function build(level,type=null,countOverride=null){let plan=[];const r=genRandom(randomSeed());if(type)plan=Array(countOverride||5).fill(type);else if(level==='concept')plan=r.shuffle([1,5,6,8,10]);else if(level==='exam')plan=r.shuffle([...r.shuffle([1,2,3,4,5,6,7]).slice(0,4),...r.shuffle([8,9,10,11,12,13,14,15]).slice(0,4),...r.shuffle([16,17,18,19,20]).slice(0,2)]);else{const ids=TYPES.filter(t=>t.level===level).map(t=>t.id);const count=countOverride||META[level].count;while(plan.length<count)plan.push(...r.shuffle(ids));plan=plan.slice(0,count)}
const used=new Set(),out=[];for(const id of plan){let q;for(let tries=0;tries<1000;tries++){q=generate(id,randomSeed());if(!used.has(q.signature))break}if(used.has(q.signature))throw Error('중복 없는 문제 생성에 실패했습니다. 다시 시작해 주세요.');used.add(q.signature);out.push({id,seed:q.seed})}return out}


const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TYPES.filter(t=>t.level!=="advanced");
function buildQuestion(id){const q=generate(id,a_seed());const spec=q.kind==='choice'?a_C(q.choices,[q.answer]):a_I(['답'],[q.answerText]);return {raw:q,prompt:q.prompt,display:q.display,hint:q.hint||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(grade(generate(q.id,q.seed),a[0]).correct===true)}catch(e){return false}}
function validInput(q,a){try{return !grade(generate(q.id,q.seed),a[0]).invalid;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-7":()=>{
const Bank=(()=>{

'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const randint=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[randint(0,a.length-1)],shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=randint(0,i);[r[i],r[j]]=[r[j],r[i]]}return r};
const range=n=>Array.from({length:n},(_,i)=>i);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const m=h=>'<span class="math">'+h+'</span>',row=(...x)=>'<div class="eqrow">'+x.join('')+'</div>',stack=(...x)=>'<div class="eqstack">'+x.join('')+'</div>',txt=(...s)=>s.map(x=>'<p>'+x+'</p>').join('');
const frac=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const root=s=>'<span class="rad"><span class="r-glyph">√</span><span class="r-body">'+s+'</span></span>';
const blank='<span class="blank" aria-label="빈칸">?</span>';
function fmt(s){return escapeHTML(s).replace(/(\d+)\/(\d+)/g,(_,a,b)=>frac(a,b)).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/\*/g,'·').replace(/-/g,'−').replace(/\+/g,' + ')}
const M=s=>m(fmt(s));
const eq=s=>row(M(s));
const eq2=(a,b)=>row(M(a),m('='),M(b));
/* Exact arithmetic with rational coefficients, no evaluation of user text.
   Constant factors are units for equivalence; nonconstant factors must be complete. */
const VARS='abcxtyzuv',ZERO=Array.from(VARS,()=>0), ZKEY=ZERO.join(',');
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){const t=a%b;a=b;b=t}return a||1n}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('0으로 나눌 수 없습니다.');if(d<0n){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;if(abs(n).toString().length>75||d.toString().length>75)throw Error('수가 너무 큽니다.');return {n,d}}
const addR=(a,b)=>R(a.n*b.d+b.n*a.d,a.d*b.d),mulR=(a,b)=>R(a.n*b.n,a.d*b.d),negR=a=>R(-a.n,a.d),divR=(a,b)=>R(a.n*b.d,a.d*b.n),sameR=(a,b)=>a.n===b.n&&a.d===b.d;
const ONE=R(1),NEG=R(-1),NIL=R(0);
function numR(s){const v=s.split('.');return v.length===1?R(v[0]):R((v[0]||'0')+v[1],10n**BigInt(v[1].length))}
const rText=r=>r.d===1n?String(r.n):r.n+'/'+r.d;
function constant(c){return c.n===0n?new Map():new Map([[ZKEY,c]])}
function cvalue(p){return !p.size?NIL:p.size===1&&p.has(ZKEY)?p.get(ZKEY):null}
function put(p,k,c){if(c.n===0n)p.delete(k);else p.set(k,c);if(p.size>220)throw Error('식이 너무 복잡합니다.')}
function variable(v){const exp=[...ZERO];exp[VARS.indexOf(v)]=1;return new Map([[exp.join(','),ONE]])}
function pAdd(a,b,sign=1){const p=new Map(a);for(const [k,c] of b)put(p,k,addR(p.get(k)||NIL,sign===1?c:negR(c)));return p}
function pScale(a,c){const p=new Map();for(const [k,v] of a)put(p,k,mulR(v,c));return p}
function pMul(a,b){const p=new Map();for(const [ka,ca] of a){const aa=ka.split(',').map(Number);for(const [kb,cb] of b){const ex=kb.split(',').map((v,i)=>Number(v)+aa[i]);if(ex.reduce((t,x)=>t+x,0)>24)throw Error('차수가 너무 큽니다.');const k=ex.join(',');put(p,k,addR(p.get(k)||NIL,mulR(ca,cb)))}}return p}
function pPow(a,e){let p=constant(ONE);while(e){if(e%2)p=pMul(p,a);e=Math.floor(e/2);if(e)a=pMul(a,a)}return p}
function sameP(a,b){return a.size===b.size&&[...a].every(([k,v])=>b.has(k)&&sameR(v,b.get(k)))}
function ordered(p){return [...p].sort(([ak],[bk])=>{const a=ak.split(',').map(Number),b=bk.split(',').map(Number),d=b.reduce((s,v)=>s+v,0)-a.reduce((s,v)=>s+v,0);if(d)return d;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return b[i]-a[i];return 0})}
function polyText(p){if(!p.size)return '0';return ordered(p).map(([k,c],i)=>{const v=k.split(',').map((a,j)=>+a?VARS[j]+(+a===1?'':'^'+a):'').join('');const mag=R(abs(c.n),c.d),coef=v&&sameR(mag,ONE)?'':rText(mag);return (c.n<0n?'-':i?'+':'')+coef+v}).join('')}
function signature(p){if(cvalue(p)!==null)return null;const a=ordered(p);const lead=a[0][1];return a.map(([k,c])=>k+':'+rText(divR(c,lead))).join(';')}
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
function normalize(s){return String(s).normalize('NFC').replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296)).replace(/[−–—－]/g,'-').replace(/[＋]/g,'+').replace(/[×·∙⋅]/g,'*').replace(/[÷／]/g,'/').replace(/[（]/g,'(').replace(/[）]/g,')').replace(/[＾]/g,'^').replace(/\*\*/g,'^').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,x=>'^'+[...x].map(v=>SUP[v]).join('')).replace(/\s+/g,'')}
function parse(s){
  s=normalize(s);if(!s||s.length>180)throw Error('식을 180자 이내로 입력하세요.');
  let tokens=[],i=0;
  while(i<s.length){const rest=s.slice(i),match=rest.match(/^(?:\d+(?:\.\d+)?|\.\d+)/);if(match){if(match[0].length>14)throw Error('수가 너무 큽니다.');tokens.push(match[0]);i+=match[0].length;continue}const ch=s[i++];if(!VARS.includes(ch)&&!'+-*/^()'.includes(ch))throw Error('문자, 숫자, 괄호와 연산 기호만 입력하세요.');tokens.push(ch)}
  let pos=0,depth=0;
  const peek=()=>tokens[pos],take=()=>tokens[pos++];
  const numeric=x=>!!x&&/^(?:\d|\.)/.test(x),vtoken=x=>!!x&&x.length===1&&VARS.includes(x);
  function primary(){const t=take();if(numeric(t))return {k:'num',p:constant(numR(t))};if(vtoken(t))return {k:'var',p:variable(t)};if(t==='('){if(++depth>24)throw Error('괄호가 너무 깊습니다.');const n=sum();if(take()!==')')throw Error('괄호의 짝을 확인하세요.');depth--;return n}throw Error('식의 숫자, 문자 또는 괄호를 확인하세요.')}
  function power(){let a=primary();if(peek()==='^'){take();let e=take();if(!e||!/^\d+$/.test(e)||+e>12)throw Error('0부터 12까지의 정수 지수를 입력하세요.');e=+e;a={k:'pow',a,e,p:pPow(a.p,e)}}return a}
  function unary(){if(peek()==='+'){take();return unary()}if(peek()==='-'){take();const a=unary();return {k:'neg',a,p:pScale(a.p,NEG)}}return power()}
  function product(){let a=unary();while(true){const t=peek(),implicit=t==='('||vtoken(t)||numeric(t);if(t!=='*'&&t!=='/'&&!implicit)break;const op=implicit?'*':take();const b=unary();if(op==='/'){const c=cvalue(b.p);if(c===null)throw Error('나눗셈의 분모에는 수만 사용할 수 있습니다.');a={k:'div',a,b,p:pScale(a.p,divR(ONE,c))}}else a={k:'mul',a,b,p:pMul(a.p,b.p)}}return a}
  function sum(){let a=product();while(peek()==='+'||peek()==='-'){const op=take(),b=product();a={k:'sum',a,b,p:pAdd(a.p,b.p,op==='+'?1:-1)}}return a}
  const node=sum();if(pos!==tokens.length)throw Error('연산 기호 또는 괄호를 확인하세요.');return node
}
const poly=s=>parse(s).p;
function factorsOf(n){const c=cvalue(n.p);if(c!==null)return [];if(n.k==='mul')return [...factorsOf(n.a),...factorsOf(n.b)];if(n.k==='neg'||n.k==='div')return factorsOf(n.a);if(n.k==='pow')return Array.from({length:n.e},()=>factorsOf(n.a)).flat();return [signature(n.p)]}
const factorSet=n=>factorsOf(n).sort();
const eqList=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function factorGrade(input,answer){const a=parse(input),b=parse(answer);if(!sameP(a.p,b.p))return {correct:false,reason:'value'};if(!eqList(factorSet(a),factorSet(b)))return {correct:false,reason:'partial'};return {correct:true}}
function gcdNum(a,b){while(b){[a,b]=[b,a%b]}return a}
const pairCoprime=(lo=2,hi=8)=>{const a=randint(lo,hi),b=pick(range(hi-lo+1).map(i=>i+lo).filter(b=>gcdNum(a,b)===1));return [a,b]};
const distinctVars=()=>shuffle(['x','y','a','b','z','c','t']).slice(0,2).sort((a,b)=>VARS.indexOf(a)-VARS.indexOf(b));
const sqText=s=>'('+s+')^2';
const coeff=(n,v)=>n===1?v:n===-1?'-'+v:String(n)+v;
const simpleTerm=(r,v)=>r===1?v:String(r)+v;
const paren=s=>'('+s+')';
function factorForm(fs,k='1'){const map=new Map();for(const f of fs)map.set(f,(map.get(f)||0)+1);return (k==='1'?'':k==='-1'?'-':k)+[...map].map(([f,e])=>(/^[a-z]$/.test(f)?f:paren(f))+(e>1?'^'+e:'')).join('')}
function makeQ(mode,prompt,display,answer,hint,explanation,extra={}){return {mode,prompt,display,answer,hint,explanation,choices:[],...extra}}
function factorQ(source,fs,k='1',opts={}){
 const answer=factorForm(fs,k),p=poly(source);
 if(!sameP(p,poly(answer)))throw Error('generation identity mismatch '+source+' '+answer);
 return makeQ('factor',opts.prompt||'다음 식을 끝까지 인수분해하세요.',opts.display||eq(source),[answer],opts.hint||'공통인수를 먼저 확인하고 두 제곱의 차의 공식을 적용하세요.',opts.explanation||txt('인수분해하면 '+M(answer)+'입니다.'),{source,variables:[...new Set(source.match(/[a-z]/g)||[])],...opts.extra})
}
function diffQ(A,B,k='1',extraFs=[],opts={}){
 const diff=poly(sqText(A)+'-'+sqText(B)),left=polyText(diff),a=polyText(poly(A+'+'+B)),b=polyText(poly(A+'-'+B)),fs=[...extraFs,a,b];
 const original=opts.source||polyText(poly((k==='1'?'':k)+extraFs.map(paren).join('')+paren(left)));
 // Generators may specify a factored-looking source to practice recognizing grouped expressions.
 const outside=(k==='1'?'':k)+extraFs.map(paren).join('');
 const grouped=(outside?outside+paren(sqText(A)+'-'+sqText(B)):sqText(A)+'-'+sqText(B));
 const answer=factorForm(fs,k);
 const steps=[];
 if(outside)steps.push('먼저 공통인수를 묶으면 '+M(outside+paren(left))+'입니다.');
 steps.push('두 제곱의 차로 나타내면 '+M(grouped)+'입니다.');
 steps.push(M(answer)+'로 인수분해됩니다.');
 return factorQ(original,fs,k,{...opts,explanation:opts.explanation||txt(...steps)});
}
function blankQ(kind){
 const [x,y]=distinctVars();
 const [p,q]=pairCoprime();const A=kind===0?x:coeff(p,x),B=kind===0?String(randint(2,9)):coeff(q,y);
 const expr=polyText(poly(sqText(A)+'-'+sqText(B)));
 const ans=factorForm([polyText(poly(A+'+'+B)),polyText(poly(A+'-'+B))]);
 const display=kind===0?stack(eq(expr),row(m('= ('+blank+' + '+blank+')'),m('('+blank+' − '+blank+')'))):stack(eq(expr),row(m('= ('+blank+')<sup>2</sup> − ('+blank+')<sup>2</sup>')));
 return makeQ('blank',kind===0?'합과 차의 두 괄호에 들어갈 계수가 양수인 A, B를 순서대로 입력하세요.':'각 항을 무엇의 제곱으로 나타낼지 계수가 양수인 A, B를 입력하세요.',display,[A,B],'양의 계수를 갖는 두 식 A, B를 찾아 보세요. A²−B²=(A+B)(A−B)입니다.',txt(M(expr)+' = '+M(sqText(A)+'-'+sqText(B))+'입니다.',M(ans)+'로 인수분해됩니다.'),{source:expr,variables:[...new Set(expr.match(/[a-z]/g)||[])],blankKind:kind,labels:['A (첫째 제곱의 밑)','B (둘째 제곱의 밑)']})
}
function singleDiff(kind){
 const [x,y]=distinctVars(),[p,q]=pairCoprime();
 let A,B;
 if(kind===2){A=x;B=String(randint(2,12))}
 if(kind===3){A=coeff(p,x);B=String(q);if(Math.random()<.35)[A,B]=[B,A]}
 if(kind===4){A=x;B=y}
 if(kind===5){A=coeff(p,x);B=coeff(q,y);if(Math.random()<.35)[A,B]=[B,A]}
 if(kind===6){const d=randint(2,7);A='1/'+d+x;B=String(randint(2,8))}
 if(kind===7){const d=randint(2,8),f=pick(range(7).map(i=>i+2).filter(v=>v!==d));A='1/'+d+x;B='1/'+f+y}
 return diffQ(A,B);
}
function makeChoices(prompt,display,entries,hint,explanation,extra={}){
 const sh=shuffle(entries),answer=range(sh.length).filter(i=>sh[i].correct),choices=sh.map(x=>x.html||M(x.text));
 if(!answer.length||answer.length===sh.length||new Set(choices).size!==choices.length)throw Error('bad choices');
 return makeQ(answer.length===1?'single':'multi',prompt,display,answer,hint,explanation||txt(...sh.map((x,i)=>(i+1)+'번: '+(x.correct?'옳습니다. ':'옳지 않습니다. ')+(x.detail||''))),{choices,choiceAudit:sh.map(x=>!!x.correct),long:true,...extra})
}
function incorrectQ(){
 const entries=range(4).map((_,i)=>{const x=['a','x','y','b'][i],[p,q]=pairCoprime(),A=coeff(p,x),B=String(q),source=polyText(poly(sqText(A)+'-'+sqText(B))),truth=i===0||i===2;const fs=truth?[A+'+'+B,A+'-'+B]:i===1?[A+'+'+B,A+'+'+B]:[coeff(p+1,x)+'+'+B,coeff(p+1,x)+'-'+B];const shown=factorForm(fs);const actual=sameP(poly(source),poly(shown));if(actual!==truth)throw Error('MC mismatch');return {html:M(source)+' '+m('=')+' '+M(shown),correct:!actual,detail:actual?'양쪽을 전개하면 같은 식입니다.':'올바른 인수분해는 '+M(factorForm([A+'+'+B,A+'-'+B]))+'입니다.'}});
 // This item selects incorrect statements: explain precisely instead of "옳습니다" for the equations.
 const sh=shuffle(entries);return makeQ('multi','인수분해가 잘못된 식을 모두 고르세요.','',range(4).filter(i=>sh[i].correct),'각 인수의 곱을 전개하면 처음 식과 같은지 확인할 수 있습니다.',txt(...sh.map((x,i)=>(i+1)+'번: '+(x.correct?'잘못된 인수분해입니다. ':'올바른 인수분해입니다. ')+x.detail)),{choices:sh.map(e=>e.html),choiceAudit:sh.map(e=>e.correct),long:true})
}
function coefficientQ(){
 const p=randint(2,8),q=randint(2,9),response=String(p*p-p-q);
 const source='Ax^2-'+q*q+'y^2',rhs='(Bx+'+q+'y)('+p+'x+Cy)';
 return makeQ('expr','두 식이 모든 x, y에 대하여 같을 때, 상수 A−B+C의 값을 구하세요.',stack(row(M(source),m('=')),eq(rhs)),[response],'오른쪽을 전개하여 x², xy, y²의 계수를 각각 비교하세요.',txt('y²의 계수로부터 '+M(q+'C=-'+q*q)+', 따라서 '+M('C=-'+q)+'입니다.','xy의 계수가 0이므로 '+M('BC+'+p*q+'=0')+'이고 '+M('B='+p)+'입니다.','x²의 계수는 '+M('A='+p*p)+'이므로 '+M('A-B+C='+response)+'입니다.'),{variables:[]})
}
function factorPickQ(){
 const [v]=distinctVars(),b=randint(2,9),source=polyText(poly(v+paren(v+'^2-'+b*b)));
 const fs=[v,v+'+'+b,v+'-'+b],correct=[fs[1],factorForm([fs[0],fs[2]])],wrong=[v+'+'+(b+1),v+'-'+(b+1)],entries=[...correct.map(s=>({text:s,correct:true})),...wrong.map(s=>({text:s,correct:false}))];
 return makeChoices('다음 정수계수 다항식의 인수인 것을 모두 고르세요.',eq(source),entries,'먼저 공통인수를 묶고, 남은 식을 합차공식으로 인수분해하세요.',txt(M(source)+' = '+M(factorForm(fs))+'입니다.','곱을 이루는 각 인수 또는 그 곱은 원래 식의 인수입니다. 따라서 '+correct.map(M).join(', ')+'이 정답입니다.'),{source})
}
function basicSized(kind){
 const [x,y]=distinctVars(),[p,q]=pairCoprime();
 if(kind===0||kind===1){
  const k=String(randint(kind===0?2:1,7)),monomial=kind===1,
   z=pick([...VARS].filter(v=>v!==x&&v!==y)),second=monomial?pick([y,z]):y,
   extra=monomial?[y]:[],variant=randint(0,3);
  // The coefficients left inside the parentheses are coprime; the outer factor is genuine.
  if(variant===0)return diffQ(x,String(randint(2,9)),k,extra);
  if(variant===1)return diffQ(coeff(p,x),String(q),k,extra);
  if(variant===2)return diffQ(coeff(p,x),coeff(q,second),k,extra);
  return diffQ(x,coeff(q,second),k,extra);
 }
 if(kind===2){const h=randint(2,7),b=pick(range(7).map(i=>i+2).filter(i=>i!==h)),A=x+'+'+h,B=String(b),src=sqText(A)+'-'+b*b;return diffQ(A,B,'1',[],{source:src,hint:'괄호 안의 식 '+M(A)+' 전체를 A로 생각하세요.'})}
 if(kind===4){const A='a',B='b';const uv=['x','y','z'];const [u,v]=shuffle(uv).slice(0,2),c=u+'-'+q+v,neg=q+v+'-'+u;const src='a^2('+c+')+b^2('+neg+')';return diffQ(A,B,'1',[c],{source:src,hint:M(neg)+' = −('+M(c)+')라는 사실을 먼저 이용하세요.',explanation:txt(M(neg)+' = −('+M(c)+')이므로 공통인수 '+M(c)+'로 묶을 수 있습니다.',M('('+c+')(a^2-b^2)')+' = '+M(factorForm([c,'a+b','a-b']))+'입니다.')})}
}
function productVarsQ(){const c=randint(2,8),v=pick(['z','a','b']);return diffQ('xy',String(c)+v)}
function repeatQ(kind){
 const x=pick(['x','a','b','y','z','c','t']),n=randint(1,kind===0?5:3),power=kind===0?4:8,source=x+'^'+power+'-'+(n**power),fs=kind===0?[x+'^2+'+n*n,x+'+'+n,x+'-'+n]:[x+'^4+'+n**4,x+'^2+'+n*n,x+'+'+n,x+'-'+n];
 const steps=kind===0?[M('('+x+'^2+'+n*n+')('+x+'^2-'+n*n+')')]:[M('('+x+'^4+'+n**4+')('+x+'^4-'+n**4+')'),M('('+x+'^4+'+n**4+')('+x+'^2+'+n*n+')('+x+'^2-'+n*n+')')];
 return factorQ(source,fs,'1',{hint:'차수가 높은 항도 제곱으로 나타낼 수 있습니다. 제곱의 차인 인수가 남는지 다시 확인하세요.',explanation:txt('처음 합차공식을 적용하면 '+steps[0]+'입니다.',...(kind===1?['남은 제곱의 차를 다시 인수분해하면 '+steps[1]+'입니다.']:[]),'마지막 제곱의 차까지 인수분해하면 '+M(factorForm(fs))+'입니다.')});
}
function perfectDiffQ(){const [p,q]=pairCoprime(2,8),[x,y]=distinctVars(),c=randint(2,8);const A=coeff(p,x)+'-'+c,B=coeff(q,y),src=polyText(poly(sqText(A)+'-'+sqText(B)));return diffQ(A,B,'1',[],{source:src,hint:'제곱의 차를 찾기 전에 세 항으로 이루어진 완전제곱식 부분을 찾아 묶어 보세요.',explanation:txt('완전제곱식 부분을 묶으면 '+M(sqText(A)+'-'+sqText(B))+'입니다.',M(factorForm([polyText(poly(A+'+'+B)),polyText(poly(A+'-'+B))]))+'로 인수분해됩니다.')})}
function compositeQ(){const x=pick(['x','a','b','y']),n=randint(2,7),c=x+'+'+n,source='('+x+'^2-'+n*n+')^2-('+c+')^2',f1=x+'-'+(n-1),f2=x+'-'+(n+1);return factorQ(source,[c,c,f1,f2],'1',{hint:'첫 번째 괄호를 인수분해하고 공통인수 '+M(c)+'를 찾아 보세요.',explanation:txt('첫 번째 괄호를 인수분해하면 '+M(x+'^2-'+n*n)+' = '+M('('+c+')('+x+'-'+n+')')+'입니다.',M(source)+' = '+M('('+c+')^2(('+x+'-'+n+')^2-1)')+'입니다.','제곱의 차를 다시 적용하면 '+M(factorForm([c,c,f1,f2]))+'입니다.')})}
function countQ(){
 const x=pick(['x','a','b','y']),n=randint(2,8),repeat=Math.random()<.5,h=repeat?n:pick(range(7).map(i=>i+2).filter(i=>i!==n));
 const f=x+'-'+h,plus=x+'+'+n,minus=x+'-'+n,src='('+f+')('+x+'^2-'+n*n+')',fs=[f,plus,minus],answer=repeat?5:7;
 const expl=repeat?txt(M(src)+' = '+M(factorForm(fs))+'입니다.','서로 다른 두 인수 중 '+M(minus)+'는 두 번, '+M(plus)+'는 한 번 나타납니다.','제곱인 인수의 지수를 0, 1, 2 중에서, 다른 인수는 0, 1 중에서 고릅니다. 상수만 나오는 경우를 제외하면 '+M('3*2-1=5')+'개입니다.'):txt(M(src)+' = '+M(factorForm(fs))+'입니다.','서로 다른 세 일차인수가 있습니다. 각 인수를 포함하거나 포함하지 않는 경우를 생각하고, 상수만 나오는 경우를 제외하면 '+M('2*2*2-1=7')+'개입니다.');
 return makeQ('expr','다음 식에서 상수배만 다른 것은 같은 인수로 볼 때, 차수가 1 이상인 서로 다른 인수는 몇 개인가요?',eq(src),[String(answer)],'인수분해 후 인수의 종류와 반복 횟수를 확인하세요.',expl,{source:src,variables:[]})
}
function radicalQ(){
 const x=pick(['x','a','b']),d=randint(2,7),c=pick([String(randint(2,6)),'1/'+d]),p=polyText(poly(sqText(x+'-'+c))),q=polyText(poly(sqText(x+'+'+c))),reverse=Math.random()<.5,ans=reverse?'2'+x:'-2'+x;
 const expression=reverse?root(fmt(q))+' − '+root(fmt(p)):root(fmt(p))+' − '+root(fmt(q));
 const abs1='|'+fmt(x+'-'+c)+'|',abs2='|'+fmt(x+'+'+c)+'|';
 return makeQ('expr','주어진 범위에서 다음 식을 간단히 하세요.',stack(row(M('0'),m('&lt;'),M(x),m('&lt;'),M(c)),row(m(expression))),[ans],'근호 안을 각각 완전제곱식으로 바꾸고, 주어진 범위에서 절댓값을 정리하세요.',txt(m(root(fmt(p))+' = '+abs1)+' = '+M(c+'-'+x)+'이고, '+m(root(fmt(q))+' = '+abs2)+' = '+M(x+'+'+c)+'입니다.','따라서 원래 식은 '+M(reverse?'('+x+'+'+c+')-('+c+'-'+x+')':'('+c+'-'+x+')-('+x+'+'+c+')')+' = '+M(ans)+'입니다.'),{variables:[x]})
}

function numericQ(){
 const center=randint(15,95)*10,delta=randint(1,12),a=center+delta,b=center-delta,answer=(a+b)*(a-b),src=a+'^2-'+b+'^2';
 return makeQ('expr','제곱의 차의 인수분해를 이용하여 계산하세요.',eq(src),[String(answer)],'각각 제곱하는 대신 두 수의 합과 차를 곱해 보세요.',txt(M(src)+' = '+M('('+a+'+'+b+')('+a+'-'+b+')')+' = '+M((a+b)+'*'+(a-b)+'='+answer)+'입니다.'),{variables:[]})
}
function areaQ(){
 const a=randint(15,75)*2+1,b=randint(Math.ceil(a/3),a-6),ans=a*a-b*b,cut=Math.round(b/a*100);
 const diagram='<div class="area-figure" role="img" aria-label="한 변이 '+a+'센티미터인 정사각형에서 한 변이 '+b+'센티미터인 정사각형을 잘라 낸 모양"><div class="area-outer"><div class="area-cut" style="--cut:'+cut+'%"><span>'+b+' cm</span></div><span class="area-length">'+a+' cm</span></div></div>';
 return makeQ('expr','큰 정사각형에서 작은 정사각형을 잘라 냈습니다. 색칠된 부분의 넓이를 구하세요. (cm², 숫자만 입력)',diagram,[String(ans)],'큰 정사각형의 넓이에서 작은 정사각형의 넓이를 빼고 합차공식을 적용하세요.',txt('남은 넓이 = '+M(a+'^2-'+b+'^2')+'.',M('('+a+'+'+b+')('+a+'-'+b+')')+' = '+M(String(ans))+' cm²입니다.'),{variables:[],unit:'cm²',audit:{areaA:a,areaB:b}})
}
function quotientQ(){
 const a=randint(15,90)*10+randint(1,9),b=randint(2,9),k=randint(1,4),c=randint(2,8),n=k*(a+b),d=a-b+c;
 const top=n+'*'+d+'-'+n+'*'+c,bot=a+'^2-'+b+'^2';
 return makeQ('expr','공통인수와 제곱의 차의 인수분해를 이용하여 계산하세요.',row(m(frac(fmt(top),fmt(bot)))),[String(k)],'분자는 공통인수를 묶고 분모는 합차공식으로 인수분해하세요.',txt('분자: '+M(top)+' = '+M(n+'('+d+'-'+c+')')+' = '+M(n+'*'+(a-b))+'.','분모: '+M(bot)+' = '+M('('+a+'+'+b+')('+a+'-'+b+')')+' = '+M((a+b)+'*'+(a-b))+'.','공통인수를 약분하면 '+m(frac(n,a+b))+' = '+M(String(k))+'입니다.'),{variables:[],audit:{numerator:top,denominator:bot}})
}
function compositeNumberQ(){
 const a=randint(3,14)*10,b=randint(2,9),n=a*a-b*b;
 return makeQ('divisor','다음 자연수가 소수가 아님을 보일 수 있는 1과 자기 자신 이외의 약수 하나를 구하세요.',eq(String(n)),[String(a+b)],M(String(n))+' = '+M(a+'^2-'+b+'^2')+'로 나타낼 수 있습니다.',txt(M(String(n))+' = '+M(a+'^2-'+b+'^2')+' = '+M('('+a+'+'+b+')('+a+'-'+b+')')+' = '+M((a+b)+'*'+(a-b))+'.','따라서 '+M(String(a+b))+', '+M(String(a-b))+' 등 1과 '+M(String(n))+' 이외의 약수가 있으므로 소수가 아닙니다. 조건을 만족하는 다른 약수도 정답입니다.'),{variables:[],divisorN:n})
}
function rootValueQ(){
 const radicals=[2,3,5,6,7,10,11,13],d=pick(radicals),both=Math.random()<.5,
  e=both?pick(radicals.filter(v=>v!==d)):null,k=both?1:randint(1,5),rev=Math.random()<.5,sg=rev?-1:1,
  v=both?root(String(e)):String(k),product=both?d*e:d,wrongRad=both?d+e:d+1;
 function term(a,b){
  let out=1;for(let f=2;f*f<=b;f++)while(b%(f*f)===0){b/=f*f;out*=f}
  const c=a*out,sign=c<0?'−':'',mag=Math.abs(c);
  return m(b===1?sign+mag:sign+(mag===1?'':mag)+root(String(b)));
 }
 const form1=m(root(String(d))+(rev?' − ':' + ')+v),form2=m(root(String(d))+(rev?' + ':' − ')+v);
 const correct=term(sg*4*k,product),entries=[{html:correct,correct:true},
  {html:term(-sg*4*k,product),correct:false},{html:term(sg*2*k,product),correct:false},{html:term(sg*4*k,wrongRad),correct:false}];
 const difference=both?m('A−B = '+(sg<0?'−':'')+'2'+root(String(e))):M('A-B='+sg*2*k);
 const result=both?m((sg<0?'−':'')+'4'+root(String(product))):correct;
 return makeChoices('주어진 두 수에 대해 A²−B²의 값을 구하세요.',stack(row(m('A = '),form1),row(m('B = '),form2)),entries,
  '두 수를 각각 제곱하지 말고 A+B와 A−B를 먼저 구하세요.',
  txt(M('A^2-B^2=(A+B)(A-B)')+'입니다.',m('A+B = 2'+root(String(d)))+', '+difference+'입니다.',
   '두 식의 곱을 간단히 하면 '+(result===correct?correct:result+' = '+correct)+'입니다.'),
  {long:false,audit:{d,k,sg,both,e,product,correctHTML:correct}});
}
const TYPES=[
{id:'b1',level:'basic',name:'인수분해 공식 빈칸',desc:'합과 차의 두 식 찾기',gen:()=>blankQ(0)},
{id:'b2',level:'basic',name:'두 제곱식 찾기',desc:'각 항을 제곱의 형태로 변환',gen:()=>blankQ(1)},
{id:'b3',level:'basic',name:'문자와 상수',desc:'기본 합차공식',gen:()=>singleDiff(2)},
{id:'b4',level:'basic',name:'정수 계수와 상수',desc:'계수의 제곱근 찾기',gen:()=>singleDiff(3)},
{id:'b5',level:'basic',name:'두 문자',desc:'문자항의 제곱의 차',gen:()=>singleDiff(4)},
{id:'b6',level:'basic',name:'두 문자와 정수 계수',desc:'각 계수와 문자의 제곱',gen:()=>singleDiff(5)},
{id:'b7',level:'basic',name:'분수 계수',desc:'분수의 제곱의 차',gen:()=>singleDiff(6)},
{id:'b8',level:'basic',name:'두 분수 계수',desc:'두 분수항 인수분해',gen:()=>singleDiff(7)},
{id:'m1',level:'middle',name:'수인 공통인수',desc:'공통인수를 먼저 묶기',gen:()=>basicSized(0)},
{id:'m2',level:'middle',name:'문자인 공통인수',desc:'문자 공통인수와 합차공식',gen:()=>basicSized(1)},
{id:'m3',level:'middle',name:'복합식의 제곱',desc:'괄호 안 전체를 하나의 식으로',gen:()=>basicSized(2)},
{id:'m4',level:'middle',name:'여러 문자의 곱',desc:'곱으로 된 항의 제곱',gen:productVarsQ},
{id:'m5',level:'middle',name:'공통 다항식 묶기',desc:'부호를 바꾸어 공통인수 찾기',gen:()=>basicSized(4)},
{id:'m6',level:'middle',name:'잘못된 인수분해 찾기',desc:'전개하여 식이 같은지 확인',gen:incorrectQ},
{id:'m7',level:'middle',name:'미지의 계수 구하기',desc:'항등식에서 계수 비교',gen:coefficientQ},
{id:'m8',level:'middle',name:'인수 판별하기',desc:'인수 또는 인수의 곱 찾기',gen:factorPickQ},
{id:'m9',level:'middle',name:'제곱의 차를 이용한 수 계산',desc:'두 수의 합과 차로 계산하기',gen:numericQ},
{id:'m10',level:'middle',name:'도형의 넓이 구하기',desc:'정사각형 넓이의 차',gen:areaQ},
{id:'a1',level:'advanced',name:'고차식의 인수분해',desc:'4차식의 제곱의 차',gen:()=>repeatQ(0)},
{id:'a2',level:'advanced',name:'반복적인 인수분해',desc:'합차공식을 여러 번 적용',gen:()=>repeatQ(1)},
{id:'a3',level:'advanced',name:'완전제곱식과 합차공식',desc:'완전제곱식을 먼저 묶기',gen:perfectDiffQ},
{id:'a4',level:'advanced',name:'복합적인 인수분해',desc:'공통인수와 합차공식 종합',gen:compositeQ},
{id:'a5',level:'advanced',name:'인수의 개수',desc:'서로 다른 인수의 수 계산',gen:countQ},
{id:'a6',level:'advanced',name:'제곱근과 인수분해',desc:'제곱근과 절댓값 종합',gen:radicalQ},
{id:'a7',level:'advanced',name:'인수분해를 이용한 분수 계산',desc:'공통인수와 합차공식을 이용한 약분',gen:quotientQ},
{id:'a8',level:'advanced',name:'소수가 아닌 수의 판별',desc:'두 제곱의 차로 약수 찾기',gen:compositeNumberQ},
{id:'a9',level:'advanced',name:'제곱근을 포함한 식의 값',desc:'합과 차를 구한 후 계산',gen:rootValueQ}
];
const META={basic:{name:'기초',count:10,desc:'두 제곱의 차를 발견하고 기본 공식을 정확히 적용하기'},middle:{name:'기본',count:10,desc:'공통인수와 복합식을 활용해 인수분해하기'},advanced:{name:'발전',count:10,desc:'공식을 반복 적용하고 관련 개념을 연결하여 해결하기'}};
const lookup=id=>TYPES.find(t=>t.id===id);
function grade(q,sel,inputs=[]){
 if(isText(q)){
  if(!inputs.length||inputs.some(x=>!String(x).trim()))return {error:'답을 모두 입력하세요.'};
  try{if(q.mode==='factor')return factorGrade(inputs[0],q.answer[0]);if(q.mode==='divisor'){const v=cvalue(poly(inputs[0])),n=BigInt(q.divisorN);return {correct:!!v&&v.d===1n&&v.n>1n&&v.n<n&&n%v.n===0n,reason:'value'}}return {correct:inputs.length===q.answer.length&&inputs.every((x,i)=>sameP(poly(x),poly(q.answer[i]))),reason:'value'}}catch(e){return {error:e.message||'수식의 입력 형식을 확인하세요.'}}
 }
 return {correct:sel.length===q.answer.length&&q.answer.every(i=>sel.includes(i)),reason:'value'}
}
const isText=q=>['factor','expr','blank','divisor'].includes(q.mode);
function validate(q){
 if(isText(q)){for(const a of q.answer)parse(a);if(q.mode==='factor'&&!sameP(poly(q.source),poly(q.answer[0])))throw Error('identity failed');if(!grade(q,[],q.answer).correct)throw Error('self answer invalid')}
 else {if(new Set(q.choices).size!==q.choices.length||!q.answer.length||!eqList(q.answer,range(q.choices.length).filter(i=>q.choiceAudit[i])))throw Error('choice audit failed')}
 return true
}
function generate(id){const t=lookup(id);let err;for(let tries=0;tries<60;tries++){try{const q=t.gen();validate(q);return {...q,id,name:t.name,level:t.level,key:JSON.stringify([id,q.prompt,q.display,[...q.choices].sort()])}}catch(e){err=e}}throw err}
function build(level,type=null,count=META[level].count){const ids=stageTypes(level,false).map(t=>t.id);let schedule=[];while(schedule.length<count)schedule.push(...shuffle(type?[type]:ids));const questions=[],keys=new Set();for(const id of schedule.slice(0,count)){let q;for(let j=0;j<60;j++){q=generate(id);if(!keys.has(q.key)||j===59)break}keys.add(q.key);questions.push(q)}return questions}


const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TYPES.filter(t=>t.level!=="advanced");
function buildQuestion(id){const q=generate(id);const spec=isText(q)?a_I(q.answer.map((_,i)=>q.answer.length===1?'답':'빈칸 '+(i+1)),q.answer):a_C(q.choices,q.answer);return {raw:q,prompt:q.prompt,display:q.display,hint:q.hint||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(grade(q,[],a).correct===true)}catch(e){return false}}
function validInput(q,a){try{return !grade(q,[],a).error;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-2-8":()=>{
const Bank=(()=>{

"use strict";
const V=['x','y','a','b'], ZERO='0,0,0,0';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const bigGcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function rat(n,d=1n){if(!d)throw Error('0으로 나눌 수 없습니다.');if(d<0n){n=-n;d=-d}let g=bigGcd(n,d);n/=g;d/=g;if((n<0n?-n:n)>10n**18n||d>10n**18n)throw Error('수의 크기가 너무 큽니다.');return [n,d]}
const ra=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), rm=(a,b)=>rat(a[0]*b[0],a[1]*b[1]), rn=a=>[-a[0],a[1]], rq=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const rEq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function pConst(r){return r[0]?new Map([[ZERO,r]]):new Map()}
function pVar(v){let a=[0,0,0,0];a[V.indexOf(v)]=1;return new Map([[a.join(','),[1n,1n]]])}
function pAdd(a,b){let z=new Map(a);for(const [k,v] of b){let t=ra(z.get(k)||[0n,1n],v);if(t[0])z.set(k,t);else z.delete(k)}return z}
const pScale=(p,r)=>new Map([...p].map(([k,v])=>[k,rm(v,r)]).filter(([,v])=>v[0]!==0n));
function pMul(a,b){let z=new Map();for(const [i,v] of a)for(const [j,w] of b){let k=i.split(',').map((x,l)=>Number(x)+Number(j.split(',')[l]));if(k.reduce((a,b)=>a+b,0)>8)throw Error('차수가 너무 큽니다.');k=k.join(',');let t=ra(z.get(k)||[0n,1n],rm(v,w));if(t[0])z.set(k,t);else z.delete(k)}if(z.size>150)throw Error('식이 너무 복잡합니다.');return z}
function pPow(a,n){let z=pConst([1n,1n]);for(let i=0;i<n;i++)z=pMul(z,a);return z}
function pDegree(p){return Math.max(0,...[...p.keys()].map(k=>k.split(',').reduce((a,b)=>a+Number(b),0)))}
function pNumber(p){if(pDegree(p)>0)throw Error('수만 입력해야 합니다.');return p.get(ZERO)||[0n,1n]}
const pEq=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.has(k)&&rEq(v,b.get(k)));
function normal(s){return String(s).normalize('NFKC').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[−–—]/g,'-').replace(/[×·⋅]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'').toLowerCase()}
function parseExpr(raw,allowed=V){
 // Preserve superscripts before NFKC (which otherwise turns them into adjacent digits).
 let s=normal(String(raw).replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,m=>'^'+m.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))));
 if(!s||s.length>128)throw Error('식을 128자 이내로 입력하세요.');
 const t=s.match(/\d+(?:\.\d+)?|[a-z]|[()+\-*/^]/g)||[];
 if(t.join('')!==s||t.length>120)throw Error('숫자, 문자, 괄호, 연산 기호를 확인하세요.');
 let k=0,depth=0;
 const make=(op,p,extra={})=>({op,p,...extra});
 function atom(){
  if(++depth>28)throw Error('괄호가 너무 복잡합니다.');
  let a=t[k++],z;
  if(a==='('){z=sum();if(t[k++]!==')')throw Error('괄호를 확인하세요.')}
  else if(a&&/^\d/.test(a)){let [whole,dec='']=a.split('.');if(whole.length+dec.length>12)throw Error('수의 크기가 너무 큽니다.');z=make('num',pConst(rat(BigInt(whole+dec),10n**BigInt(dec.length))))}
  else if(allowed.includes(a)){z=make('var',pVar(a))}
  else throw Error('숫자 또는 주어진 문자를 입력하세요.');
  depth--;return z
 }
 function power(){let z=atom();if(t[k]==='^'){k++;let n=t[k++];if(!/^[0-8]$/.test(n||''))throw Error('지수는 0부터 8까지의 정수를 입력하세요.');n=+n;if(n===0&&z.p.size===0)throw Error('0의 0제곱은 사용할 수 없습니다.');z=make('pow',pPow(z.p,n),{a:z,n})}return z}
 function unary(){if(t[k]==='+'||t[k]==='-'){let op=t[k++];let a=unary();return op==='-'?make('neg',pScale(a.p,[-1n,1n]),{a}):a}return power()}
 function product(){let z=unary();while(k<t.length){let op=t[k],implicit=op==='('||/^[a-z\d]/.test(op);if(op!=='*'&&op!=='/'&&!implicit)break;if(!implicit)k++;let a=unary();if(op==='/'){z=make('div',pScale(z.p,rq([1n,1n],pNumber(a.p))),{a:z,b:a})}else z=make('mul',pMul(z.p,a.p),{a:z,b:a})}return z}
 function sum(){let z=product();while(t[k]==='+'||t[k]==='-'){let op=t[k++],a=product();z=make(op==='+'?'add':'sub',pAdd(z.p,op==='+'?a.p:pScale(a.p,[-1n,1n])),{a:z,b:a})}return z}
 let z=sum();if(k!==t.length)throw Error('식의 기호와 괄호를 확인하세요.');return z
}
function completeFactor(node){
 let fs=[];
 function flat(z){if(z.op==='neg')flat(z.a);else if(z.op==='mul'){flat(z.a);flat(z.b)}else if(z.op==='div'){flat(z.a)}else if(z.op==='pow'&&z.n===2){flat(z.a);flat(z.a)}else if(pDegree(z.p)>0)fs.push(z.p)}
 flat(node);
 // In this middle-school unit, use two primitive linear factors with integer coefficients.
 return fs.length===2&&fs.every(p=>pDegree(p)===1&&[...p.values()].every(r=>r[1]===1n)&&[...p.values()].reduce((g,r)=>bigGcd(g,r[0]),0n)===1n)
}
const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[rand(0,a.length-1)];
const nz=(a=1,b=7)=>pick([-1,1])*rand(a,b);
function shuf(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
function pair(){return pick([['x','y'],['a','b']])}
function polynomial(terms){let out='';for(const [c,v] of terms){if(!c)continue;let mag=Math.abs(c),str=(v?(mag===1?'':mag)+v:mag.toString());out+=(c<0?'-':out?'+':'')+str}return out||'0'}
const lin=(a,b,x='x',y='')=>polynomial([[a,x],[b,y]]);
const quad=(a,b,c,x='x',y='')=>polynomial([[a,x+'^2'],[b,x+y],[c,y?y+'^2':'']]);
const expand=(a,b,c,d,x='x',y='',g=1)=>quad(g*a*c,g*(a*d+b*c),g*b*d,x,y);
const fac=(a,b,c,d,x='x',y='',g=1)=>(g===1?'':g===-1?'-':g)+'('+lin(a,b,x,y)+')('+lin(c,d,x,y)+')';
const signedText=n=>n<0?'('+n+')':String(n);
const fracText=(n,d)=>{let g=gcd(n,d);if(d<0){n=-n;d=-d}n/=g;d/=g;return d===1?String(n):n+'/'+d}
const topics=[
 ['두 정수의 합과 곱','합과 곱을 만족하는 정수 쌍 찾기','두 수의 곱의 부호와 합을 이용해 가능한 정수의 쌍을 찾습니다.'],
 ['합과 곱으로 인수분해','일차항과 상수항으로 괄호 채우기','x²+(a+b)x+ab=(x+a)(x+b)입니다.'],
 ['이차항의 계수가 1인 식','한 문자의 이차식','곱이 상수항이고 합이 일차항의 계수인 두 정수를 찾습니다.'],
 ['이차항의 계수가 1인 식 (두 문자)','x², xy, y² 형태','다른 문자가 붙어도 계수의 합과 곱을 찾는 원리는 같습니다.'],
 ['이차항의 계수가 1이 아닌 식','한 문자의 이차식','이차항과 상수항을 각각 두 수의 곱으로 나타내고 교차곱을 확인합니다.'],
 ['교차곱 과정 완성','교차곱 표의 두 칸 채우기','두 대각선의 곱을 더하여 일차항의 계수와 일치하는지 확인합니다.'],
 ['교차곱 인수분해 (두 문자)','ax²+bxy+cy² 형태','x의 계수와 y의 계수를 교차하여 곱한 두 값의 합이 xy의 계수입니다.'],
 ['공통인수 먼저 묶기','공통인수와 두 일차식','공통인수를 먼저 묶고 괄호 안 이차식을 두 일차식의 곱으로 나타냅니다.'],
 ['인수분해 판단과 오류 찾기','계수와 인수분해의 오류 확인','인수분해 결과를 전개했을 때 원래 다항식과 같아야 합니다.'],
 ['두 일차식의 합','인수분해 후 두 인수 더하기','두 일차식으로 인수분해한 다음 동류항을 모아 더합니다.'],
 ['계수 비교','미지의 계수 두 개 구하기','등식 양변을 전개하고 같은 차수의 항끼리 계수를 비교합니다.'],
 ['주어진 인수 활용','나머지 인수와 미지수','주어진 인수를 이용하여 나머지 인수의 상수항을 찾고 계수를 비교합니다.'],
 ['공통인수 활용','세 다항식의 공통인수','먼저 두 식을 인수분해하여 공통인수를 찾고 세 번째 식에 적용합니다.'],
 ['항을 재배열하여 묶기','여러 항의 공통인수','공통인수가 있는 항끼리 모아 묶고 다시 공통인수를 찾아 인수분해합니다.'],
 ['주어진 인수를 갖는 식','여러 식 중 해당하는 식 선택','각 식을 인수분해하여 주어진 일차식이 인수인지 확인합니다.'],
 ['무리수가 포함된 식의 값','인수분해하고 주어진 수 대입','식의 구조를 먼저 파악하여 공통인수를 정리한 다음 값을 대입합니다.'],
 ['직사각형의 넓이와 둘레','넓이를 두 변의 곱으로 인수분해','직사각형의 넓이는 가로와 세로의 곱입니다. 인수분해 후 둘레를 구합니다.'],
 ['곱셈 공식 연속 활용','제곱의 차 공식 반복','합과 차의 곱 공식을 반복하여 계산을 줄입니다.'],
 ['복잡한 식 간단히 하기','공통인수 정리와 약분','분자와 분모의 공통인수를 찾고 분모가 0이 아닌 조건에서 약분합니다.'],
 ['새롭게 정의된 연산','정의와 계수 비교','새 연산을 주어진 정의대로 전개한 뒤 인수분해하고 계수를 비교합니다.']
].map((a,i)=>({id:i+1,title:a[0],example:a[1],rule:a[2],level:i<7?'기초':i<15?'기본':'발전'}));
const topic=id=>topics[id-1];
function factors(nonmonic=false,distinct=false){
 let a,c,b,d;
 do {a=nonmonic?rand(2,5):1;c=nonmonic?rand(1,4):1;b=nz(1,7);d=nz(1,7)}
 while(gcd(a,b)!==1||gcd(c,d)!==1||(distinct&&a===c));
 return [a,b,c,d]
}
function st(text,math=''){return {text,math}}
function qbase(id){return {id,level:topic(id).level,title:topic(id).title,kind:'factor',prompt:'다음 식을 인수분해하세요.',lines:[],steps:[],hints:[],vars:['x','y','a','b']}}
function qfactor(id,x='x',y='',nonmonic=false,g=1){
 let [a,b,c,d]=factors(nonmonic),q=qbase(id),P=expand(a,b,c,d,x,y),F=fac(a,b,c,d,x,y);
 q.lines=[expand(a,b,c,d,x,y,g)];q.answer=fac(a,b,c,d,x,y,g);q.target=q.lines[0];q.vars=y?[x,y]:[x];
 if(g!==1)q.steps.push(st('모든 항의 공통인수 '+g+'을(를) 먼저 묶습니다.',q.target+'='+g+'('+P+')'));
 if(!nonmonic)q.steps.push(st('두 수의 합과 곱을 확인합니다.',signedText(b)+'+'+signedText(d)+'='+ (b+d)+'   ,   '+signedText(b)+'×'+signedText(d)+'='+b*d));
 else q.steps.push(st(y?'두 제곱항의 계수를 각각 두 수의 곱으로 나타냅니다.':'이차항과 상수항의 계수를 각각 두 수의 곱으로 나타냅니다.',a+'×'+c+'='+a*c+'   ,   '+signedText(b)+'×'+signedText(d)+'='+b*d),st('교차하여 곱한 두 값의 합을 확인합니다.',a+'×'+signedText(d)+'+'+signedText(b)+'×'+c+'='+(a*d+b*c)));
 q.steps.push(st('두 일차식의 곱으로 나타냅니다.',q.target+'='+q.answer));
 q.hints=[st(g!==1?'계수들의 최대공약수부터 찾아 묶으세요.':nonmonic?(y?'두 제곱항의 계수를 각각 두 정수의 곱으로 나타내세요.':'이차항의 계수와 상수항을 각각 두 정수의 곱으로 나타내세요.'):(y?'합이 '+x+y+'항의 계수이고 곱이 '+y+'²항의 계수인 두 정수를 찾으세요.':'합이 일차항의 계수이고 곱이 상수항인 두 정수를 찾으세요.')),...q.steps.slice(0,-1)];
 return q
}
function generate(id){
 let q=qbase(id),p,r,s,a,b,c,d,x,y;
 switch(id){
 case 1:
 case 2:{
  p=nz();r=nz();let P=quad(1,p+r,p*r);
  q.kind='pair';q.unordered=true;q.fields=id===1?['첫째 수','둘째 수']:['□','△'];q.answer=[String(p),String(r)];q.vars=[];
  q.prompt=id===1?'합과 곱이 다음과 같은 두 정수를 구하세요.':'두 괄호의 빈칸에 알맞은 두 정수를 구하세요.';
  q.lines=id===1?['합 = '+(p+r),'곱 = '+p*r]:[P,'= (x + □)(x + △)'];q.steps=[st('곱이 '+p*r+'인 정수 쌍 중 합이 '+(p+r)+'인 것을 찾습니다.'),st('두 수의 합과 곱을 확인합니다.',signedText(p)+'+'+signedText(r)+'='+(p+r)+'   ,   '+signedText(p)+'×'+signedText(r)+'='+p*r),st(id===1?'순서는 바꾸어도 됩니다.':'인수분해합니다.',id===1?p+', '+r:P+'='+fac(1,p,1,r))];
  q.hints=[st('곱이 양수라면 두 수의 부호가 같고, 음수라면 서로 다릅니다.'),st('곱과 합을 동시에 만족하는 쌍을 찾으세요.')];return q
 }
 case 3:return qfactor(id,pick(['x','a']));
 case 4:[x,y]=pair();return qfactor(id,x,y);
 case 5:return qfactor(id,pick(['x','a']),'',true);
 case 6:{
  [a,b,c,d]=factors(true,true);q.kind='pair';q.fields=['□','△'];q.answer=[String(b),String(d)];q.vars=[];q.prompt='교차곱 표의 □, △에 알맞은 정수를 입력하세요.';q.lines=[expand(a,b,c,d)];q.diagram={type:'cross',a,c};q.steps=[st('두 상수의 곱은 상수항과 같아야 합니다.',signedText(b)+'×'+signedText(d)+'='+b*d),st('교차곱의 합은 일차항의 계수입니다.',a+'×'+signedText(d)+'+'+c+'×'+signedText(b)+'='+(a*d+b*c)),st('표에서 같은 줄끼리 묶습니다.',expand(a,b,c,d)+'='+fac(a,b,c,d))];q.hints=[st('□×△='+b*d+'가 되어야 합니다.'),st(a+'×△+'+c+'×□='+(a*d+b*c)+'가 되는 두 정수를 찾으세요.')];return q
 }
 case 7:[x,y]=pair();return qfactor(id,x,y,true);
 case 8:[x,y]=Math.random()<.5?['x','']:pair();return qfactor(id,x,y,true,rand(2,5));
 case 9:{
  if(Math.random()<.5){
   p=rand(2,5);r=rand(p+2,9);let wrong1=fac(1,-p,1,-r),wrong2=fac(1,p+1,1,r-1),P=quad(1,p+r,p*r);
   q.kind='factor';q.vars=['x'];q.prompt='첫째 학생은 일차항의 계수를 잘못 읽고, 둘째 학생은 상수항을 잘못 읽었습니다. 처음의 이차식을 바르게 인수분해하세요. (이차항의 계수는 1입니다.)';q.lines=['첫째: '+wrong1,'둘째: '+wrong2];q.target=P;q.answer=fac(1,p,1,r);q.steps=[st('첫째 학생의 식을 전개해 올바른 상수항을 구합니다.',wrong1+'='+quad(1,-p-r,p*r)),st('둘째 학생의 식을 전개해 올바른 일차항 계수를 구합니다.',wrong2+'='+quad(1,p+r,(p+1)*(r-1))),st('올바른 상수항과 일차항을 이용하여 인수분해합니다.',P+'='+q.answer)];q.hints=[st('첫째 학생의 답에서 상수항을, 둘째 학생의 답에서 일차항을 확인하세요.')];return q
  }
  [a,b,c,d]=factors(Math.random()<.6);let P=expand(a,b,c,d),good=Math.random()<.5,F=fac(a,b,c,good?d:-d);
  q.kind='choice';q.prompt='다음 인수분해가 옳은지 판단하세요.';q.lines=[P+' =',F];q.choices=['옳다 (O)','옳지 않다 (X)'];q.answer=[good?0:1];q.steps=[st('오른쪽 식을 전개합니다.',F+'='+expand(a,b,c,good?d:-d)),st(good?'원래 식과 일치하므로 옳습니다.':'원래 식과 일치하지 않으므로 옳지 않습니다.'),st('올바른 인수분해는 다음과 같습니다.',P+'='+fac(a,b,c,d))];q.hints=[st('오른쪽의 두 일차식을 전개하여 계수와 부호가 일치하는지 확인하세요.')];return q
 }
 case 10:{
  p=nz();r=nz();let P=quad(1,p+r,p*r);q.kind='expr';q.vars=['x'];q.prompt='일차항의 계수가 모두 1인 두 일차식의 곱이 다음과 같을 때, 두 일차식의 합을 구하세요.';q.lines=[P];q.answer=lin(2,p+r);q.steps=[st('먼저 주어진 식을 인수분해합니다.',P+'='+fac(1,p,1,r)),st('두 일차식을 더합니다.','('+lin(1,p)+')+('+lin(1,r)+')='+q.answer)];q.hints=[st('곱이 '+p*r+'이고 합이 '+(p+r)+'인 두 정수로 먼저 인수분해하세요.')];return q
 }
 case 11:{
  [a,b,c,d]=factors(true);let mid=a*d+b*c;q.kind='pair';q.vars=[];q.fields=['A','B'];q.answer=[String(mid),String(d)];q.prompt='다음 등식이 모든 x에 대하여 성립할 때, 정수 A, B를 각각 구하세요.';q.lines=[quad(a*c,0,b*d).replace('x^2','x^2+Ax'),'= ('+lin(a,b)+')('+lin(c,0)+'+B)'];q.steps=[st('오른쪽을 전개합니다.',a*c+'x^2+('+lin(a,b*c,'B')+')x'+polynomial([[b,'B']]).replace(/^([^+-])/,'+$1')),st('상수항을 비교합니다.',b+'B='+b*d+'  →  B='+d),st('일차항을 비교합니다.','A='+a+'×'+signedText(d)+'+'+signedText(b)+'×'+c+'='+mid)];q.hints=[st('먼저 양변의 상수항을 비교해 B를 구하세요.'),st('B를 대입한 뒤 일차항의 계수를 비교하세요.')];return q
 }
 case 12:{
  [a,b,c,d]=factors(true);let mid=a*d+b*c;q.kind='number';q.vars=[];q.prompt='다음 다항식이 '+lin(a,b)+'을(를) 인수로 가질 때, 상수 A를 구하세요.';q.lines=[quad(a*c,0,b*d).replace('x^2','x^2+Ax')];q.answer=String(mid);q.steps=[st('주어진 인수와 나머지 일차식의 곱으로 놓습니다.','('+lin(a,b)+')('+lin(c,0)+'+B)'),st('상수항을 비교합니다.',b+'B='+b*d+'  →  B='+d),st('교차곱으로 A를 구합니다.','A='+a+'×'+signedText(d)+'+'+signedText(b)+'×'+c+'='+mid)];q.hints=[st('나머지 일차식의 x의 계수는 '+c+'입니다.'),st('상수항을 비교하여 나머지 인수의 상수항을 정하세요.')];return q
 }
 case 13:{
  [a,b]=factors(true);p=nz();do{r=nz()}while(r===p);do{s=nz()}while(s===p||s===r);let mid=a*s+b;
  let A=expand(a,b,1,p),B=expand(a,b,1,r),C=quad(a,mid,0)+ '+K';
  q.kind='number';q.vars=[];q.prompt='세 다항식이 공통인 일차인수를 가질 때, 상수 K를 구하세요.';q.lines=[A,B,C];q.answer=String(b*s);q.steps=[st('첫째 식을 인수분해합니다.',A+'='+fac(a,b,1,p)),st('둘째 식을 인수분해합니다.',B+'='+fac(a,b,1,r)),st('공통인수 '+lin(a,b)+'를 이용하여 세 번째 식을 나타냅니다.',lin(a,b)+'와 '+lin(1,s)+'의 곱'),st('일차항의 계수는 '+mid+'이고 상수항은 두 상수의 곱입니다.','K='+signedText(b)+'×'+signedText(s)+'='+b*s)];q.hints=[st('첫째 식과 둘째 식을 각각 인수분해하세요.'),st('공통인수와 나머지 일차식을 곱하여 일차항의 계수로 나머지 상수항을 구하세요.')];return q
 }
 case 14:{
  if(Math.random()<.5){
    p=rand(2,5);r=rand(p+2,9);let u=p+1,v=r-1,K=p*r-u*v,P=quad(1,p+r,p*r);
    q.vars=['x'];q.lines=[fac(1,u,1,v)+(K<0?K:'+'+K)];q.target=P;q.answer=fac(1,p,1,r);q.steps=[st('먼저 두 일차식의 곱을 전개하고 상수항을 정리합니다.',q.lines[0]+'='+P),st('합과 곱을 이용해 새롭게 인수분해합니다.',P+'='+q.answer)];q.hints=[st('곱을 전개하여 동류항을 정리한 뒤 인수분해하세요.')];return q
  }
  let k=nz(1,4),l=rand(1,5);q.vars=['a','b','x','y'];
  let ts=[[1,'ax'],[-l,'bx'],[k,'ay'],[-l*k,'by']];
  q.lines=[polynomial(shuf(ts))];q.target=q.lines[0];q.answer='('+lin(1,-l,'a','b')+')('+lin(1,k,'x','y')+')';
  q.steps=[st('x가 포함된 항과 y가 포함된 항을 각각 모읍니다.',polynomial(ts)),st('각 묶음에서 공통인수를 묶습니다.','('+lin(1,-l,'a','b')+')x'+(k<0?'-':'+')+(Math.abs(k)===1?'':Math.abs(k))+'('+lin(1,-l,'a','b')+')y'),st('공통인 일차식을 다시 묶습니다.',q.answer)];q.hints=[st('x가 있는 항과 y가 있는 항을 각각 묶어 보세요.'),st('두 묶음에 공통으로 나타나는 일차식을 찾으세요.')];return q
 }
 case 15:{
  let vals=shuf([-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7]).slice(0,7),[k,u,v,w,z,j,h]=vals;
  let opts=shuf([[k,u,true],[k,v,true],[w,z,false],[j,h,false]]);
  q.kind='multi';q.vars=[];q.prompt='다음 중 '+lin(1,k)+'을(를) 인수로 갖는 다항식을 모두 선택하세요.';q.lines=[];q.choices=opts.map(([p,r])=>quad(1,p+r,p*r));q.answer=opts.flatMap((o,i)=>o[2]?[i]:[]);
  q.steps=opts.map(([p,r,ok],i)=>st((i+1)+'번: '+(ok?'해당 인수를 갖습니다.':'해당 인수를 갖지 않습니다.'),q.choices[i]+'='+fac(1,p,1,r)));q.hints=[st('각 식에서 합과 곱을 이용해 두 일차식을 찾으세요.'),st('두 일차식 중 '+lin(1,k)+'와 같은 인수가 있는지 확인하세요.')];return q
 }
 case 16:{
  let C=rand(2,4),D=pick([2,3,5,7]),m=nz(1,5),n=nz(1,4),T=rand(1,3),K=rand(1,4);
  if(m+C*n===0)m+=1;
  let aa=polynomial([[m,''],[C*T,'√'+D]]),bb=polynomial([[n,''],[-T,'√'+D]]),num='a+b+'+K,den=polynomial([[1,'a^2'],[1+C,'ab'],[C,'b^2'],[K,'a'],[C*K,'b']]);
  q.kind='number';q.vars=[];q.prompt='a, b의 값이 다음과 같을 때, 주어진 식의 값을 구하세요.';q.lines=['a='+aa,'b='+bb];q.fraction=[num,den];q.answer=fracText(1,m+C*n);q.steps=[st('분모를 인수분해합니다.',den+'=(a+'+C+'b)(a+b+'+K+')'),st('a+b+'+K+'는 무리수 부분이 0이 아니므로 약분할 수 있습니다.','1/(a+'+C+'b)'),st('a+'+C+'b를 계산하면 근호가 있는 항이 상쇄됩니다.','a+'+C+'b='+m+'+'+C+'×'+signedText(n)+'='+(m+C*n)),st('식을 계산합니다.',q.answer)];q.hints=[st('분모에서 먼저 a+'+C+'b를 공통인수로 묶어 보세요.'),st('약분한 뒤 근호가 있는 항끼리 모아 계산하세요.')];return q
 }
 case 17:{
  p=rand(1,8);r=rand(1,9);let C=rand(2,4),P=expand(1,p,C,r);
  q.kind='expr';q.vars=['x'];q.prompt='직사각형의 넓이와 가로의 길이가 다음과 같을 때 둘레의 길이를 구하세요. (단, x>0)';q.lines=[];q.diagram={type:'rect',area:P,width:lin(1,p)};q.answer=lin(2*(1+C),2*(p+r));q.steps=[st('직사각형의 넓이를 인수분해합니다.',P+'='+fac(1,p,C,r)),st('넓이를 가로의 길이로 나누면 세로의 길이를 얻습니다.',lin(C,r)),st('가로와 세로의 합에 2를 곱합니다.','2[('+lin(1,p)+')+('+lin(C,r)+')]='+q.answer)];q.hints=[st('넓이 = 가로 × 세로입니다. 주어진 넓이 식을 인수분해하세요.'),st('세로의 길이를 구한 뒤 둘레 = 2×(가로+세로)를 이용하세요.')];return q
 }
 case 18:{
  let z=rand(2,4),N=rand(2,3),prod=Array.from({length:N},(_,i)=>'('+z+(i?'^'+(2**i):'')+'+1)').join('');
  let val=(z**(2**N)-1)/(z-1);q.kind='number';q.vars=[];q.prompt='합과 차의 곱 공식을 연속하여 활용해 다음 식의 값을 구하세요.';q.lines=[prod];q.answer=String(val);q.steps=[st('주어진 식을 P라 하고 '+(z-1)+'을(를) 곱합니다.','('+z+'-1)P=('+z+'-1)'+prod),st('합과 차의 곱 공식을 반복하여 적용합니다.','('+z+'-1)P='+z+'^'+2**N+'-1'),st('양변을 '+(z-1)+'(으)로 나눕니다.','P=('+z+'^'+2**N+'-1)/'+(z-1)+'='+val)];q.hints=[st('맨 앞에 '+(z-1)+'을(를) 곱하면 합과 차의 곱 공식을 사용할 수 있습니다.'),st('한 번 적용한 식에 다음 인수를 곱하며 공식을 반복하세요.')];return q
 }
 case 19:{
  p=rand(1,6);r=rand(1,7);let R=rand(2,4),S=rand(1,5),den=lin(R,R*r+S),num=R+'('+lin(1,p)+')('+lin(1,r)+')+'+lin(S,S*p);
  q.kind='expr';q.vars=['x'];q.prompt='다음 식을 간단히 하세요. (단, x>0)';q.fraction=[num,den];q.answer=lin(1,p);q.steps=[st('분자에서 공통인수 '+lin(1,p)+'를 묶습니다.',num+'=('+lin(1,p)+')['+R+'('+lin(1,r)+')+'+S+']'),st('대괄호를 전개하여 정리합니다.','('+lin(1,p)+')('+den+')'),st('x>0이므로 분모가 0이 아닙니다. 공통인수를 약분합니다.',q.answer)];q.hints=[st('분자의 뒤쪽 두 항을 묶어 '+lin(1,p)+'를 공통인수로 만드세요.'),st('공통인수를 묶은 뒤 분모와 같은 식을 찾아 약분하세요.')];return q
 }
 case 20:{
  let k=rand(1,4),A=rand(0,3),B=pick([1,3,5,7].filter(v=>v>A)),r=2*A+k,s=B+k,P=quad(1,r+s,r*s);
  q.kind='pair';q.vars=[];q.fields=['a','b'];q.prompt='새 연산 ★를 다음과 같이 정의합니다. 등식이 모든 x에 대하여 성립할 때 정수 a, b를 각각 구하세요. (단, a<b)';q.lines=['U ★ V = UV+'+k+'U+'+k+'V+'+k*k,'(x+2a) ★ (x+b) =',P];q.answer=[String(A),String(B)];q.steps=[st('연산의 정의를 인수분해합니다.','U★V=(U+'+k+')(V+'+k+')'),st('좌변과 우변을 두 일차식의 곱으로 나타냅니다.','(x+2a+'+k+')(x+b+'+k+')='+fac(1,r,1,s)),st('인수의 순서를 고려해 두 경우를 확인합니다.','2a+'+k+'='+r+' , b+'+k+'='+s+'  또는  2a+'+k+'='+s+' , b+'+k+'='+r),st('두 번째 경우 a='+B+'/2는 정수가 아닙니다. 조건을 만족하는 답은 하나입니다.','a='+A+', b='+B)];q.hints=[st('U★V의 정의식을 두 일차식의 곱으로 인수분해하세요.'),st('우변도 인수분해한 뒤 각 상수항을 비교하세요.')];return q
 }
 default:throw Error('Unknown type');
 }
}
function grade(q,draft){
 if(q.kind==='choice'||q.kind==='multi'){
  let a=Array.isArray(draft)?draft:[];
  if(!a.length)return {valid:false,message:'답을 선택하세요.'};
  return {valid:true,correct:a.length===q.answer.length&&q.answer.every(i=>a.includes(i))}
 }
 if(q.kind==='pair'){
  if(!Array.isArray(draft)||draft.length!==q.answer.length||draft.some(x=>!String(x).trim()))return {valid:false,message:'모든 빈칸에 답을 입력하세요.'};
  try{let v=draft.map(x=>pNumber(parseExpr(x,[]).p)),e=q.answer.map(x=>pNumber(parseExpr(x,[]).p));return {valid:true,correct:!!(v.every((x,i)=>rEq(x,e[i]))||(q.unordered&&v.every((x,i)=>rEq(x,e[e.length-1-i]))))}}
  catch(e){return {valid:false,message:e.message}}
 }
 if(!String(draft||'').trim())return {valid:false,message:'답을 입력하세요.'};
 try{let v=parseExpr(draft,q.vars||V);let target=parseExpr(q.kind==='factor'?q.target:q.answer,q.vars||V).p;let eq=pEq(v.p,target);if(q.kind==='factor'&&eq&&!completeFactor(v))return {valid:true,correct:false,incomplete:true};return {valid:true,correct:eq}}
 catch(e){return {valid:false,message:e.message}}
}

const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function math(s){
 // Render the original algebra notation with superscripts and optional breaks.
 let html=esc(String(s)).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/\*/g,'×');
 html=html.replace(/([+−=×,])/g,'<wbr>$1').replace(/\)\(/g,')<wbr>(');
 return '<span class="math-render">'+html+'</span>'
}
function fraction(n,d){return '<span class="math-frac"><span>'+math(n)+'</span><span>'+math(d)+'</span></span>'}
function crossMarkup(a,b,c,d,showTotals=true){
 const goodInt=v=>/^[-+]?\d{1,6}$/.test(String(v??'').trim()),valid=showTotals&&goodInt(b)&&goodInt(d),bb=valid?Number(b):0,dd=valid?Number(d):0;
 return '<div class="cross-diagram"><div class="cross-body"><div class="cross-table"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M25 25 L75 75 M75 25 L25 75" stroke="#777" stroke-width="1.2" fill="none"/></svg><div class="cross-cell">'+math(lin(a,0))+'</div><div class="cross-cell '+(!goodInt(b)?'placeholder':'')+'">'+(goodInt(b)?math(b):'□')+'</div><div class="cross-cell">'+math(lin(c,0))+'</div><div class="cross-cell '+(!goodInt(d)?'placeholder':'')+'">'+(goodInt(d)?math(d):'△')+'</div></div><div class="cross-totals"><div>교차곱 ①<b>'+(valid?math(lin(c*bb,0)):'—')+'</b></div><div>교차곱 ②<b>'+(valid?math(lin(a*dd,0)):'—')+'</b></div><div class="cross-total">합<b>'+(valid?math(lin(a*dd+c*bb,0)):'—')+'</b></div></div></div></div>'
}
function rectMarkup(d){return '<div class="rect-model" role="img" aria-label="가로 '+esc(d.width)+', 세로 미지수, 넓이 '+esc(d.area)+'인 직사각형"><div class="width">'+math(d.width)+'</div><div class="height">?</div><div class="area"><small>넓이</small><div>'+math(d.area)+'</div></div></div>'}

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=topics.filter(t=>t.level!=="발전");
function buildQuestion(id){const q=generate(id);const spec=['choice','multi'].includes(q.kind)?a_C(q.choices.map(math),q.answer):q.kind==='pair'?a_I(q.fields,q.answer):a_I(['답'],[q.answer]);return {raw:q,prompt:q.prompt,display:q.lines.map(l=>"<div class=mathline>"+math(l)+"</div>").join("")+(q.fraction?fraction(...q.fraction):"")+(q.diagram?.type==="cross"?crossMarkup(q.diagram.a,null,q.diagram.c,null,false):q.diagram?.type==="rect"?rectMarkup(q.diagram):""),hint:q.hints[0]?.text||'문제의 조건을 다시 살펴보세요.',explain:a_steps(q.steps,s=>s.math?math(s.math):""),...spec}}
function checkInput(q,a){try{return !!(grade(q,q.kind==='pair'?a:a[0]).correct===true)}catch(e){return false}}
function validInput(q,a){try{return grade(q,q.kind==='pair'?a:a[0]).valid===true;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-3-1":()=>{
const Bank=(()=>{

'use strict';
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const M=s=>'<span class="math">'+E(s).replace(/−/g,'−')+'</span>';
const line=s=>'<div class="mathline">'+M(s)+'</div>';
const stack=(...ss)=>'<div class="eqstack">'+ss.map(s=>'<div class="eqrow">'+M(s)+'</div>').join('')+'</div>';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[ri(0,a.length-1)], nz=(a=-5,b=5)=>{let v;do v=ri(a,b);while(!v);return v};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const rat=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const fmt=(n,d=1)=>{const r=rat(n,d);return (r[0]<0?'−':'')+Math.abs(r[0])+(r[1]===1?'':'/'+r[1])};
const signed=n=>String(n).replace(/-/g,'−');
const par=s=>'('+s+')';
const mag=n=>Math.abs(n);
const term=(c,v,first=false)=>c===0?'':(c<0?(first?'−':' − '):(first?'':' + '))+(mag(c)===1&&v?'':mag(c))+v;
function poly(cs,v='x'){let s='';for(let i=cs.length-1;i>=0;i--)s+=term(cs[i],i===0?'':i===1?v:v+({2:'²',3:'³'}[i]||'^'+i),!s);return s||'0'}
function trim(a){a=[...a];while(a.length>1&&!a.at(-1))a.pop();return a}
function addP(a,b,k=1){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+k*(b[i]||0)))}
function mulP(a,b){const c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return trim(c)}
function evP(p,n,d=1){let a=0;for(let i=0;i<p.length;i++)a+=p[i]*n**i*d**(p.length-1-i);return rat(a,d**(p.length-1))}
function rationalText(r){return fmt(...r)}
function rootPair(){const d=pick([1,1,1,2,3,4]),n=nz(-6,6);return rat(n,d)}
function factorText(a,b){return par(poly([b,a]))}
function fact(a,b,c,d){return factorText(a,b)+factorText(c,d)}
function subText(p,r,v='x'){const z=fmt(...r),u=par(z);return poly(p,v).replaceAll(v,u)}
function polyValue(p,r){return fmt(...evP(p,...r))}
function knownQ(v,A,B,C){return poly([-C,B,A],v)+' = 0'}
function groups(A,B,v){return poly([0,B,A],v)}
const steps=(...a)=>a.map((x,i)=>'<div class="step"><b>'+String(i+1)+'단계</b><p>'+x+'</p></div>').join('');
const say=(s,e)=>s+(e?line(e):'');
const nameBy={b1:'이차방정식 판별',b2:'주어진 수가 해인지 판별',b3:'정수 범위에서 모든 해 찾기',b4:'한 근을 이용한 상수 구하기',b5:'근이 만족하는 식의 값',b6:'생활 속 방정식과 후보값',s1:'이차방정식 선택',s2:'근을 만족하는 방정식 선택',s3:'정수·분수 근을 이용한 상수',s4:'공통인 해와 상수',s5:'두 방정식의 근을 이용한 계산',s6:'근과 역수의 관계',s7:'이차항의 계수 조건',a1:'공통인 근의 복합 활용',a2:'매개변수와 항상 성립하는 조건',a3:'근의 제곱과 역수 활용',a4:'두 근을 이용한 두 상수',a5:'무리수인 근과 상수'};
const levelBy=id=>({b:'basic',s:'standard',a:'advanced'}[id[0]]);
const Q=(id,prompt,display,mode,answer,hints,explanation,extra={})=>({id,name:nameBy[id],level:levelBy(id),prompt,display,mode,answer,hints,explanation,...extra});
function chooseQ(q,items,corrects,mode='single',layout='long'){
 const packed=shuffle(items.map((text,i)=>({text,correct:corrects.includes(i),orig:i})));
 return {...q,mode,choices:packed.map(x=>x.text),answer:packed.map((x,i)=>x.correct?i:-1).filter(i=>i>=0),layout,choiceOrder:packed.map(x=>x.orig)};
}
// Exact bounded arithmetic: a finite sum of rational multiples of square-free radicals.
// Never approximate a student answer or execute the input as code.
function bigGcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error('zero');if(d<0n){n=-n;d=-d}const g=bigGcd(n,d);n/=g;d/=g;if((n<0n?-n:n)>10n**24n||d>10n**24n)throw Error('large');return [n,d]}
const ra=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),rn=a=>[-a[0],a[1]],rm=(a,b)=>R(a[0]*b[0],a[1]*b[1]),rd=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rz=a=>a[0]===0n;
const Z=R(0),O=R(1);
const scalar=r=>rz(r)?new Map():new Map([[1,r]]);
function put(m,d,r){if(!Number.isSafeInteger(d)||d<1||d>100000000)throw Error('large radical');const v=ra(m.get(d)||Z,r);if(rz(v))m.delete(d);else m.set(d,v);if(m.size>32)throw Error('complex expression');return m}
function sa(a,b){let m=new Map(a);for(const [d,v] of b)put(m,d,v);return m}
function sn(a){return new Map([...a].map(([d,r])=>[d,rn(r)]))}
function sm(a,b){let m=new Map();for(const [d,v] of a)for(const [e,w] of b){const g=gcd(d,e);let h=(d/g)*(e/g);if(!Number.isSafeInteger(h)||h>100000000)throw Error('large radical');put(m,h,rm(rm(v,w),R(g)))}return m}
function firstPrime(d){if(d%2===0)return 2;for(let p=3;p*p<=d;p+=2)if(d%p===0)return p;return d}
function sd(a,b){
 if(!b.size)throw Error('zero');
 // Multiply numerator and denominator by conjugates until the denominator is rational.
 // Each conjugation removes one prime factor from the radicals in the denominator.
 let n=a,d=b,guard=0;
 while([...d.keys()].some(k=>k!==1)){
  if(++guard>10)throw Error('complex denominator');
  const p=firstPrime([...d.keys()].find(k=>k!==1));
  const conjugate=new Map([...d].map(([k,r])=>[k,k%p===0?rn(r):r]));
  n=sm(n,conjugate);d=sm(d,conjugate);
  if(!d.size||[...d.keys()].some(k=>k%p===0))throw Error('invalid denominator');
 }
 const den=d.get(1)||Z;if(rz(den))throw Error('zero');
 return new Map([...n].map(([k,r])=>[k,rd(r,den)]));
}
function sr(a){
 if([...a.keys()].some(k=>k!==1))throw Error('nested irrational radical');
 const [n,m]=a.get(1)||Z;if(n<0n)throw Error('negative radical');if(n===0n)return new Map();
 let x=n*m;if(x>100000000n)throw Error('large radical');let mult=1n;
 for(let k=2n;k*k<=x;k++){while(x%(k*k)===0n){x/=k*k;mult*=k}}
 return new Map([[Number(x),R(mult,m)]]);
}
function parseAnswer(raw){
 // Convert only known mathematical glyphs, never apply blanket NFKC:
 // 2⁴ must be 2^4, not 24; 2⁻¹ must be 2^-1, not 2-1.
 // Subscripts, circled numerals, vulgar/mixed fractions and stray superscripts
 // outside the supported integer-power grammar are rejected by token validation.
 const supers='⁰¹²³⁴⁵⁶⁷⁸⁹',supValue=c=>c==='⁻'?'-':c==='⁺'?'+':String(supers.indexOf(c));
 let s=String(raw).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g,run=>'^'+Array.from(run,supValue).join(''))
   .replace(/[\uFF01-\uFF5E]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0))
   .replace(/[−–—]/g,'-').replace(/[×·⋅]/g,'*').replace(/[÷⁄∕]/g,'/').replace(/sqrt/gi,'√');
 // Spaces between separate number parts are not a multiplication operator or a digit separator.
 if(/[\d.]\s+[\d.]/.test(s))throw Error('separated digits');
 s=s.replace(/\s+/g,'');
 if(!s||s.length>80)throw Error('input');
 const tokens=s.match(/(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/^√]/g)||[];
 if(tokens.join('')!==s||tokens.length>60)throw Error('input');
 let i=0;const peek=()=>tokens[i],take=t=>{if(peek()===t){i++;return true}return false};
 function atom(){
   if(take('(')){const a=expr();if(!take(')'))throw Error('paren');return a}
   if(take('√'))return sr(atom());
   const t=peek();if(!t||!/^\d|^\.\d/.test(t))throw Error('number');i++;
   const [a,b='']=t.split('.');if((a+b).length>14)throw Error('large');
   return scalar(R(BigInt((a||'0')+b),10n**BigInt(b.length)));
 }
 function power(){
  const a=atom();if(!take('^'))return a;
  const minus=take('-');if(!minus)take('+');const t=peek();if(!/^[0-6]$/.test(t||''))throw Error('power');i++;
  const exp=Number(t);if(!a.size&&(!exp||minus))throw Error('undefined power');
  let ans=scalar(O);for(let k=0;k<exp;k++)ans=sm(ans,a);
  return minus?sd(scalar(O),ans):ans;
 }
 function unary(){if(take('+'))return unary();if(take('-'))return sn(unary());return power()}
 function product(){let a=unary();while(i<tokens.length){if(take('*'))a=sm(a,unary());else if(take('/'))a=sd(a,unary());else if(peek()==='√'||peek()==='(')a=sm(a,unary());else break}return a}
 function expr(){let a=product();while(i<tokens.length){if(take('+'))a=sa(a,product());else if(take('-'))a=sa(a,sn(product()));else break}return a}
 const a=expr();if(i!==tokens.length)throw Error('syntax');return a;
}
const eqNum=(a,b)=>{try{a=parseAnswer(a);b=parseAnswer(b);return a.size===b.size&&[...a].every(([k,r])=>{let t=b.get(k);return !!t&&r[0]===t[0]&&r[1]===t[1]})}catch(e){return false}};
const validNum=s=>{try{parseAnswer(s);return true}catch{return false}};
function radicalText(a,b,d){return (a?String(a).replace('-','−'):'')+(b<0?(a?' − ':'−'):(a?' + ':''))+(Math.abs(b)===1?'':Math.abs(b))+'√'+d}
function classify(want=ri(0,1),variant=ri(0,7)){
 let l,r,L,R;
 if(variant===0){const a=nz(),b=nz(),c=ri(-8,8),z=nz();l=[c,b,a];r=[ri(-5,5),ri(-5,5),want?a+z:a];L=poly(l);R=poly(r)}
 else if(variant===1){const a=nz(-3,3),b=nz(),c=nz(),d=nz();r=mulP([b,a],[d,c]);l=[ri(-6,6),ri(-5,5),r[2]+(want?nz(-3,3):0)];L=poly(l);R=fact(a,b,c,d)}
 else if(variant===2){const a=nz(-3,3),b=nz(),c=nz();r=mulP([b,a],[b,a]);l=[ri(-5,5),c,r[2]+(want?nz(-3,3):0)];L=poly(l);R=factorText(a,b)+'²'}
 else if(variant===3){const a=nz(-3,3),b=nz(),c=nz();l=[ri(-6,6),b,a,c];r=[ri(-5,5),ri(-6,6),want?a+nz(-3,3):a,c];L=poly(l);R=poly(r)}
 else if(variant===4){r=[ri(-7,7),nz(),want?nz():0];l=[0];L='0';R=poly(r)}
 else if(variant===6&&!want){l=[nz(),nz(),nz()];r=[0];return {l,r,expr:poly(l),p:l,yes:false,nonEq:true,expanded:poly(l)}}
 else if(variant===7&&!want){l=[nz(),nz(),nz(),nz()];r=[nz(),nz()];L=poly(l);R=poly(r)}
 else{const a=nz(),b=nz(),c=nz();l=[c,b,a];r=want?[c,b,a+nz()]:[c+pick([0,nz()]),b,a];L=poly(l);R=poly(r);if(!want&&ri(0,1))r=[...l],R=L}
 const p=addP(l,r,-1),yes=p.length===3;
 // Keep the degree and the displayed structure while ensuring a real root.
 if(yes&&p[1]*p[1]<4*p[0]*p[2]){
  const delta=p[0];l[0]-=delta;p[0]=0;L=poly(l);
 }
 return {l,r,expr:L+' = '+R,p,yes,expanded:poly(l)+' = '+poly(r)};
}
function b1(force=null){const t=force===null?classify():force===8?classify(1,ri(0,5)):classify(0,force);return chooseQ(Q('b1','다음은 이차방정식인가?',M(t.expr),'single',[],['먼저 등호가 있는지 확인하고, 등호가 있다면 양변을 전개하여 이항하세요.',t.nonEq?'등호가 있는 식인지 확인하세요.':'정리한 식: '+poly(t.p)+' = 0. 최고차수가 2인지 확인하세요.'],(t.nonEq?steps('등호가 없는 이차식 자체는 방정식이 아닙니다.'):steps(say('양변을 전개합니다.',t.expanded),say('우변의 모든 항을 이항하여 정리합니다.',poly(t.p)+' = 0'),t.yes?'최고차수가 2이므로 이차방정식입니다.':(t.p.length===1?'이차항이 소거되어 상수 등식이 됩니다. 이차방정식이 아닙니다.':'정리한 식의 최고차수가 '+(t.p.length-1)+'이므로 이차방정식이 아닙니다.'))),{audit:{kind:'classify',items:[t]}}),['이차방정식이다','이차방정식이 아니다'],[t.yes?0:1],'single','long')}
function polyWithRoot(r,other=rootPair()){const [n,d]=r,[u,v]=other;return mulP([-n,d],[-u,v])}
function b2(force=null){let r=force===0?[0,1]:force===1?[pick([-5,-3,-1,1,3,5]),2]:rootPair(),p=polyWithRoot(r),yes=ri(0,1)===1,form=poly(p);if(!yes){p[0]-=Math.sign(p[2])*ri(1,5);form=poly(p)}else if(ri(0,1)){let other=rootPair();p=polyWithRoot(r,other);form=fact(r[1],-r[0],other[1],-other[0])}const val=evP(p,...r);
 return chooseQ(Q('b2','주어진 수는 이차방정식의 해인가?',stack(form+' = 0','x = '+fmt(...r)),'single',[],['주어진 수를 x에 대입하세요.','정리한 좌변에 대입한 값이 0인지 확인하세요.'],steps(say('좌변을 정리합니다.',poly(p)+' = 0'),say('x = '+fmt(...r)+'을 대입합니다.',subText(p,r)+' = '+fmt(...val)),val[0]===0?'좌변이 0이 되어 등식이 성립합니다. 따라서 해입니다.':'좌변이 0이 아니므로 등식이 성립하지 않습니다. 따라서 해가 아닙니다.'),{audit:{kind:'rootcheck',p,r}}),['해이다','해가 아니다'],[val[0]===0?0:1],'single','long')}
function b3(force=null){
 const target=force===null?pick([0,1,1,1,2]):force;
 let p,form;
 if(target===0){const r=pick([-7,-6,-5,-4,4,5,6,7]),s=pick([-5,-3,-1,1,3,5]);p=mulP([-r,1],[-s,2]);form=ri(0,1)?poly(p):fact(1,-r,2,-s)}
 else if(target===2){const r=ri(-3,3),s=pick([-3,-2,-1,0,1,2,3].filter(n=>n!==r));p=mulP([-r,1],[-s,1]);form=ri(0,1)?poly(p):fact(1,-r,1,-s)}
 else{const r=ri(-3,3),s=pick([-7,-6,-5,-4,4,5,6,7]),fraction=ri(0,1),n=fraction?pick([-5,-3,-1,1,3,5]):s,d=fraction?2:1;p=mulP([-r,1],[-n,d]);form=ri(0,1)?poly(p):fact(1,-r,d,-n)}
 const nums=[-3,-2,-1,0,1,2,3],values=nums.map(n=>evP(p,n)[0]),roots=nums.map((n,i)=>values[i]===0?i:-1).filter(i=>i>=0),corrects=roots.length?roots:[nums.length];
 const grid='<div class="eval-grid">'+nums.map((n,i)=>'<div class="eval-cell '+(values[i]===0?'zero':'')+'"><strong>x = '+signed(n)+'</strong>'+signed(values[i])+'</div>').join('')+'</div>';
 return Q('b3','−3 ≤ x ≤ 3인 정수 중 방정식을 참이 되게 하는 값을 모두 고르세요. 해당하는 값이 없으면 ‘해 없음’을 선택하세요.',M(form+' = 0'),'multi',corrects,['−3부터 3까지 차례로 x에 대입하세요.','좌변의 값이 0인 정수를 모두 선택하세요. 범위 안에 그런 수가 없으면 해 없음입니다.'],steps('주어진 범위의 정수를 빠짐없이 대입합니다.'+grid,roots.length?'좌변이 0인 정수만 골라 씁니다.'+line('x = '+roots.map(i=>signed(nums[i])).join(', ')):'주어진 범위에서 좌변이 0인 정수가 없으므로 이 범위의 해는 없습니다.'),{choices:[...nums.map(n=>M(signed(n))),'해 없음'],layout:'integers',noneIndex:nums.length,audit:{kind:'finite',p,nums}})
}
function paramQ(id,hard=false){let r=hard?rootPair():[nz(-5,5),1];if(hard&&r[1]===1&&ri(0,1))r=rat(nz(-5,5),2);let [n,d]=r,k=pick([1,0,nz(-3,3)]),l=k===0?pick([1,-1,nz()]):pick([0,0,nz()]);if(k*n+l*d===0)l+=1;if(k*n+l*d===0)l+=1;let A=ri(1,3),B=nz(),C=ri(-10,10);
 if(!hard){const target=nz(-6,6);C=-(A*n*n+B*n+(k*n+l)*target)}
 const p=[C,B,A],val=evP(p,n,d),coef=rat(k*n+l*d,d),ans=rat(-val[0]*coef[1],val[1]*coef[0]);
 let eq=poly(p)+(k===0?(l<0?' − ':' + ')+(Math.abs(l)===1?'':Math.abs(l))+'a':' + '+par(poly([l,k]))+'a')+' = 0';
 if(k===1&&l===0)eq=poly(p)+' + ax = 0';
 return Q(id,'주어진 수가 이차방정식의 한 근일 때, 상수 a의 값을 구하세요.',stack(eq,'x = '+fmt(n,d)),'input',[fmt(...ans)],['주어진 근을 x에 대입하면 a에 대한 일차방정식이 됩니다.','정리하면 '+fmt(...coef)+'a + ('+fmt(...val)+') = 0 입니다.'],steps(say('주어진 근을 대입한 뒤 정리합니다.',par(fmt(...coef))+'a + '+par(fmt(...val))+' = 0'),say('a의 계수는 0이 아니므로 양변을 그 계수로 나눕니다.','a = '+fmt(-val[0],val[1])+' ÷ '+par(fmt(...coef))+' = '+fmt(...ans))),{labels:['a'],audit:{kind:'param',p,r,k,l}})
}
function b4(){return paramQ('b4')} 
function b5(){const A=ri(1,4),B=nz(),C=ri(2,12),shift=nz();return Q('b5','α가 다음 이차방정식의 한 근일 때, 식의 값을 구하세요.',stack(knownQ('x',A,B,C),groups(A,B,'α')+term(shift,'',false)),'input',[signed(C+shift)],['α를 x 대신 대입하세요.',''+groups(A,B,'α')+' = '+C+' 를 이용하세요.'],steps(say('α는 방정식의 해입니다.',knownQ('α',A,B,C)),say('상수항을 이항합니다.',groups(A,B,'α')+' = '+C),say('구하는 식에 대입합니다.',C+term(shift,'')+' = '+signed(C+shift))),{labels:['값'],audit:{kind:'transform',A,B,C,shift}})}
function s1(force=null){const count=force===null?pick([1,2]):force,want=count===1?pick([true,false]):true;
 let items=[],correct=[];while(items.length<5){let i=items.length,yes=i<count?want:!want,t=classify(yes?1:0,ri(0,7));if(!items.some(x=>x.expr===t.expr)){items.push(t);if(t.yes===want)correct.push(i)}}
 const qs=steps('각 방정식을 전개하고 모든 항을 한쪽으로 이항합니다.',items.map(t=>line(t.nonEq?t.expr+' (등호 없음)':t.expr+'  →  '+poly(t.p)+' = 0')+'<p class="small">'+(t.yes?'이차방정식':'이차방정식 아님')+'</p>').join(''),'등호가 있고 정리한 식의 최고차수가 2인 경우에만 이차방정식입니다.');
 return chooseQ(Q('s1',want?(count===1?'이차방정식인 것을 고르세요.':'이차방정식인 것을 모두 고르세요. (2개)'):'이차방정식이 아닌 것을 고르세요.','',count===1?'single':'multi',[],['겉모양이 아니라 전개·이항한 식을 확인하세요.','이차항의 계수가 0으로 소거되는지 확인하세요.'],qs,{audit:{kind:'classselect',items,want}}),items.map(t=>M(t.expr)),correct,count===1?'single':'multi','long')
}
function s2(force=null){const pairs=force===null?ri(0,1)===1:force===1,r=rootPair(),items=[];
 while(items.length<5){let i=items.length,t=pairs?rootPair():r,p=polyWithRoot(t);if(i!==0)p[0]-=Math.sign(p[2])*ri(1,7);let expr=poly(p)+' = 0'+(pairs?'  [x = '+fmt(...t)+']':'');if(!items.some(x=>x.expr===expr))items.push({p,r:t,expr})}
 return chooseQ(Q('s2',pairs?'[ ] 안의 수가 주어진 방정식의 해인 것을 고르세요.':'주어진 수를 근으로 갖는 이차방정식을 고르세요.',pairs?'':M('x = '+fmt(...r)),'single',[],['후보 방정식에 주어진 수를 대입하세요.','좌변이 0인 경우만 근이 됩니다.'],steps('후보마다 주어진 수를 대입합니다.',items.map(t=>line(t.expr)+line('x = '+fmt(...t.r)+'을 대입한 좌변 = '+polyValue(t.p,t.r))).join(''),'좌변의 값이 0인 방정식이 정답입니다.'),{audit:{kind:'rootselect',items}}),items.map(t=>M(t.expr)),[0],'single','long')
}
const s3=()=>paramQ('s3',true);
function common(id){const hard=id==='a1',r=rootPair(),[n,d]=r,k=ri(1,3),l=ri(1,3),A=k*n*n,B=nz(-9,9),C=-l*n*n-n*B;
 const p1=[0,0,d*d*k],p2=[C,0,d*d*l],q1=poly(p1)+' − A = 0',q2=poly(p2)+ ' + '+(d===1?'':d)+'Bx = 0';
 const op=hard?pick(['−','+','×']):pick(['+','−']),res=op==='+'?A+B:op==='−'?A-B:A*B;
 return Q(id,'두 이차방정식의 공통인 해가 주어질 때, '+(op==='×'?'AB':'A '+op+' B')+'의 값을 구하세요.',stack(q1,q2,'x = '+fmt(n,d)),'input',[signed(res)],['공통인 해를 각각의 방정식에 대입하세요.','첫째 식: '+A+' − A = 0. 둘째 식: '+signed(n)+'B '+term(l*n*n+C,'',false)+' = 0.'],steps(say('첫 번째 방정식에 대입합니다.',A+' − A = 0  →  A = '+A),say('두 번째 방정식에 대입합니다.',signed(l*n*n)+' + '+par(signed(n))+'B '+term(C,'')+' = 0'),say('B를 구하고 주어진 연산을 합니다.','B = '+signed(B)+',  '+(op==='×'?'AB':'A '+op+' B')+' = '+signed(res))),{labels:['값'],audit:{kind:'common',r,k,l,A,B,C,op}})
}
const s4=()=>common('s4'),a1=()=>common('a1');
function s5(force=null){const A=ri(1,4),B=nz(),C=ri(2,12),D=ri(1,4),F=nz(),G=ri(2,12),mode=force===null?ri(0,1):force,u=nz(-4,4),v=nz(-4,4),w=ri(2,3);let expr,res;
 if(mode===0){expr=groups(A,B,'α')+' − '+par(groups(D,F,'β'));res=C-G}
 else{expr=par(groups(A,B,'α')+term(u,''))+' × '+par(groups(D*w,F*w,'β')+term(v,''));res=(C+u)*(w*G+v)}
 return Q('s5','α, β가 각각 다음 방정식의 한 근일 때, 식의 값을 구하세요.',stack(knownQ('x',A,B,C)+'  (α)',knownQ('x',D,F,G)+'  (β)',expr),'input',[signed(res)],['각 방정식에 그 근을 대입한 뒤 상수항을 이항하세요.',''+groups(A,B,'α')+' = '+C+', '+groups(D,F,'β')+' = '+G+' 입니다.'],steps(say('첫째 식에 α를 대입하여 정리합니다.',groups(A,B,'α')+' = '+C),say('둘째 식에 β를 대입하여 정리합니다.',groups(D,F,'β')+' = '+G),say('구한 값을 묶어 대입합니다.',mode===0?C+' − '+G+' = '+signed(res):par(C+term(u,''))+' × '+par(w+' × '+G+term(v,''))+' = '+signed(res))),{labels:['값'],audit:{kind:'tworoot',A,B,C,D,F,G,mode,u,v,w}})
}
function s6(force=null){const k=pick([-6,-5,-4,-3,2,3,4,5,6,7]),power=force===null?ri(0,1):force,res=power?k*k-2+k:k;
 return Q('s6','α가 다음 이차방정식의 한 근일 때, 식의 값을 구하세요.',stack(poly([1,-k,1])+' = 0',power?'α² + 1/α² + α + 1/α':'α + 1/α'),'input',[signed(res)],['상수항이 1이므로 α = 0은 근이 될 수 없습니다.','양변을 α로 나누면 α + 1/α = '+signed(k)+' 입니다.'],steps(say('α ≠ 0이므로 α를 대입하고 양변을 α로 나눕니다.','α + 1/α = '+signed(k)),...(power?[say('양변을 제곱하고 정리합니다.','α² + 1/α² = '+par(signed(k))+'² − 2 = '+signed(k*k-2)),say('두 값을 더합니다.',signed(k*k-2)+term(k,'')+' = '+signed(res))]:['구하는 값은 '+signed(res)+'입니다.'])),{labels:['값'],audit:{kind:'reciprocal',k,power}})
}
function a2(){const r=nz(-4,4),c=nz(-6,6),u=nz(-4,4),a=-c,b=r*r+u*r;const op=pick(['×','+','−']),ans=op==='×'?a*b:op==='+'?a+b:a-b;
 return Q('a2','0이 아닌 모든 실수 m에 대하여 아래 이차방정식이 주어진 수를 근으로 가질 때, '+(op==='×'?'ab':'a '+op+' b')+'의 값을 구하세요.',stack('m('+poly([0,u,1])+' − b) + (a'+term(c,'')+')x = 0','x = '+signed(r)),'input',[signed(ans)],['x에 주어진 수를 대입하고 m이 있는 항과 없는 항을 나누세요.','m의 값에 관계없이 0이려면 m의 계수와 나머지 상수항이 모두 0이어야 합니다.'],steps(say('x = '+signed(r)+'을 대입합니다.','m('+signed(b)+' − b) + '+par(signed(r))+'(a'+term(c,'')+') = 0'),say('m의 값에 상관없이 성립하므로 각 항을 0으로 놓습니다.',signed(b)+' − b = 0,  a'+term(c,'')+' = 0'),say('상수를 구해 계산합니다.','a = '+signed(a)+',  b = '+signed(b)+'  →  '+signed(ans))),{labels:['값'],audit:{kind:'identity',r,c,u,a,b,op}})
}
function a3(){const B=nz(-6,6),C=ri(2,14);return Q('a3','α가 다음 이차방정식의 한 근일 때, 식의 값을 구하세요.',stack(knownQ('x',1,B,C),'α²'+term(B+1,'α')+' − '+C+'/α'),'input',[signed(C-B)],['α를 대입하여 α²'+term(B,'α')+'의 값을 구해 보세요.','α ≠ 0이므로 방정식의 양변을 α로 나누어 α − '+C+'/α의 값을 구하세요.'],steps(say('근의 조건을 이용하여 정리합니다.',groups(1,B,'α')+' = '+C),say('α가 0이 아니므로 α로 나누고 이항합니다.','α − '+C+'/α = '+signed(-B)),say('구하는 식을 두 부분으로 나누어 계산합니다.',par(groups(1,B,'α'))+' + '+par('α − '+C+'/α')+' = '+C+term(-B,'')+' = '+signed(C-B))),{labels:['값'],audit:{kind:'advancedrecip',B,C}})
}
function a4(){let r=rootPair(),s;do{s=rootPair()}while(r[0]===s[0]&&r[1]===s[1]);const [n,d]=r,[u,v]=s,K=ri(1,3),A=d*v*K,a=-(n*v+u*d)*K,b=n*u*K;
 const t1=rat(-A*n*n,d*d),t2=rat(-A*u*u,v*v),coef=rat(n*v-u*d,d*v),rhs=rat(t1[0]*t2[1]-t2[0]*t1[1],t1[1]*t2[1]);
 return Q('a4','이차방정식의 두 근이 주어질 때, 상수 a와 b를 각각 구하세요.',stack((A===1?'':A)+'x² + ax + b = 0','x = '+fmt(...r)+',  x = '+fmt(...s)),'input',[signed(a),signed(b)],['각 근을 대입하면 a와 b에 대한 두 일차방정식이 됩니다.','두 식을 빼면 b가 사라집니다.'],steps(say('각 근을 대입합니다.',par(fmt(...r))+'a + b = '+fmt(...t1))+line(par(fmt(...s))+'a + b = '+fmt(...t2)),say('첫 번째 식에서 두 번째 식을 뺍니다.',par(fmt(...coef))+'a = '+fmt(...rhs)+'  →  a = '+signed(a)),say('구한 a를 첫 번째 식에 대입합니다.',par(fmt(...r))+' × '+par(signed(a))+' + b = '+fmt(...t1)+'  →  b = '+signed(b))),{labels:['a','b'],audit:{kind:'twoparam',r,s,A,a,b}})
}
function a5(){const u=nz(-3,4),v=nz(-2,2),d=pick([2,3,5,6,7,10]),A=ri(1,3);let B=nz(-5,5);if(2*A*u+B===0)B+=1;const c=A*(u*u+v*v*d)+B*u,w=2*A*u*v+B*v,root=radicalText(u,v,d),res=radicalText(c,w,d);
 return Q('a5','주어진 무리수가 이차방정식의 한 근일 때, 실수 a의 값을 구하세요.',stack((A===1?'':A)+'x²'+term(B,'x')+' − a = 0','x = '+root),'input',[res],['주어진 무리수를 x 대신 넣으세요.','완전제곱식의 전개를 이용해 제곱하고, 유리수 부분과 근호 부분을 각각 정리하세요.'],steps(say('주어진 근을 대입하고 a를 이항합니다.','a = '+(A===1?'':A)+par(root)+'²'+term(B,par(root))),say('제곱을 전개합니다.',par(root)+'² = '+radicalText(u*u+v*v*d,2*u*v,d)),say('유리수 부분과 근호 부분을 정리합니다.','a = '+res)),{labels:['a'],audit:{kind:'radical',u,v,d,A,B,c,w}})
}
function b6(force=null){const w=ri(2,7),d=ri(1,6),N=w*(w+d),nums=[2,3,4,5,6,7],vals=nums.map(x=>x*(x+d)),correct=nums.indexOf(w);if(force===1||(force===null&&ri(0,1))){
 const choices=['x(x + '+d+') = '+N,'x + (x + '+d+') = '+N,'x(x − '+d+') = '+N,'x² + '+d+' = '+N];
 return chooseQ(Q('b6','가로가 세로보다 '+d+' m 더 긴 직사각형 화단의 넓이가 '+N+' m²입니다. 세로를 x m라고 할 때 알맞은 이차방정식을 고르세요.','','single',[],['가로는 x + '+d+' m입니다.','직사각형의 넓이는 가로와 세로의 곱입니다.'],steps('세로가 x m이므로 가로는 x + '+d+' m입니다.',say('가로와 세로를 곱한 값이 넓이입니다.',choices[0]),say('전개하고 이항하면 이차방정식입니다.',poly([-N,d,1])+' = 0')),{audit:{kind:'model',w,d,N}}),choices.map(M),[0],'single','long')
 }
 return Q('b6','가로가 세로보다 '+d+' m 더 긴 직사각형 화단의 넓이가 '+N+' m²입니다. 세로의 길이가 2~7 m인 정수일 때 세로의 길이를 찾으세요.',stack('세로 = x m','x(x + '+d+') = '+N),'single',[correct],['세로 x와 가로 x + '+d+'의 곱이 넓이입니다.','후보값을 하나씩 대입하여 넓이가 '+N+'인지 확인하세요.'],steps('후보값을 하나씩 대입합니다.','<div class="eval-grid">'+nums.map((x,i)=>'<div class="eval-cell '+(i===correct?'zero':'')+'"><strong>x = '+x+'</strong>'+vals[i]+'</div>').join('')+'</div>',say('넓이가 '+N+'인 후보를 찾습니다.','x = '+w+' (m)')),{choices:nums.map(n=>M(n+' m')),layout:'integers',audit:{kind:'context',w,d,N,nums}})
}
function s7(){const p=ri(1,4),q=ri(1,7),b=nz(),c=nz(),r=nz(),v=fmt(q,p),d=fmt(q+1,p);
 const expr=(p===1?'':p)+'ax²'+term(b,'x')+term(c,'')+' = '+(q===1?'':q)+'x'+par(poly([r,1]));
 return chooseQ(Q('s7','다음 식이 x에 관한 이차방정식이 되기 위한 상수 a의 조건을 고르세요.',M(expr),'single',[],['우변을 전개하여 x²항을 한쪽으로 모으세요.','x²의 계수 '+(p===1?'':p)+'a − '+q+'가 0이 되지 않아야 합니다.'],steps(say('우변을 전개하고 이항합니다.',par((p===1?'':p)+'a − '+q)+'x²'+term(b-q*r,'x')+term(c,'')+' = 0'),say('이차항의 계수가 0이 아니어야 합니다.',(p===1?'':p)+'a − '+q+' ≠ 0'),say('조건을 정리합니다.','a ≠ '+v)),{audit:{kind:'condition',p,q}}),[M('a ≠ '+v),M('a = '+v),M('a ≠ '+d),M('a = '+d)],[0],'single','long')
}
const gen={b1,b2,b3,b4,b5,b6,s1,s2,s3,s4,s5,s6,s7,a1,a2,a3,a4,a5};
const levelNames={basic:'기초',standard:'기본',advanced:'발전',exam:'종합'};
// 전체 단계별 연습의 문항 수는 기존과 동일하다. 교과서 성취도만 별도의 핵심 설계표를 사용한다.
const schedules={basic:['b1:6','b1:7','b1:8','b1','b1','b2:0','b2:1','b2','b2','b2','b3:0','b3:1','b3:2','b3','b6:0','b4','b4','b4','b4','b5'],standard:['s1:1','s1:2','s2:0','s2:1','s3','s4','s5','s6:0','s6:1','s7'],advanced:['a1','a2','a3','a4','a5']};
const coreTypes=new Set(['b1','b2','b3','b4','b6','s1','s2','s3','s7']);
const coreExamSchedule=['b1:6','b1:7','b1:8','b2:0','b2:1','b3:0','b3:1','b3:2','b4','s3','b6:0','b6:1','s1:2','s2','s7'];
function generate(spec){let [id,variant]=spec.split(':');let q=gen[id](variant===undefined?undefined:Number(variant));q.key=id+'|'+q.prompt+'|'+q.display+'|'+(q.choices||[]).slice().sort().join('|');return q}
function build(level,type=null,count=null,assessment=false){
 let specs;if(type)specs=Array(count||10).fill(type);else if(level==='exam')specs=shuffle(coreExamSchedule);else if(level==='basic'&&assessment)specs=schedules.basic.map(t=>t==='b5'?'b6:1':t);else specs=schedules[level];
 const seen=new Set();return specs.map(spec=>{let q;for(let i=0;i<80;i++){q=generate(spec);if(!seen.has(q.key))break}seen.add(q.key);return q})
}
function isCorrect(q,e){if(q.mode==='input')return q.answer.length===e.inputs.length&&q.answer.every((x,i)=>eqNum(x,e.inputs[i]));return q.answer.length===e.selected.length&&q.answer.every(x=>e.selected.includes(x))}
function formatAnswer(q){return q.mode==='input'?q.answer.map((x,i)=>M((q.labels[i]==='값'?'':q.labels[i]+' = ')+x)).join(', '):q.answer.map(i=>q.choices[i]).join(', ')}

const exampleBy={"b1":"x² − 5x + 6 = 0","b2":"x = 2를 대입","b3":"−3 ≤ x ≤ 3","b4":"x² + ax − 6 = 0","b5":"α² + 2α의 값","b6":"x(x + 3) = 28","s1":"(x + 1)² = 4","s2":"x = −2가 근인 식","s3":"x = 1/2를 대입","s4":"두 방정식의 공통인 해","s5":"두 근을 조건에 대입","s6":"α + 1/α의 값","s7":"(a − 2)x² + x = 0","a1":"공통근의 조건 활용","a2":"식이 항상 성립할 조건","a3":"α² + 1/α²의 값","a4":"두 근을 각각 대입","a5":"x = 1 + √2를 대입"};

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=Object.keys(gen).filter(id=>coreTypes.has(id)).map(id=>({id,title:nameBy[id],example:exampleBy[id]}));
function buildQuestion(id){const q=generate(id);const spec=q.mode==='input'?a_I(q.labels,q.answer.map(String)):a_C(q.choices,q.answer);return {raw:q,prompt:q.prompt,display:q.display,hint:q.hints[0]||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(isCorrect(q,{inputs:a})===true)}catch(e){return false}}
function validInput(q,a){try{return a.every(validNum);}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-3-2":()=>{
const Bank=(()=>{

'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[ri(0,a.length-1)];
const nz=(a,b)=>{let x;do{x=ri(a,b)}while(!x);return x};
const shuffle=a=>{const z=[...a];for(let i=z.length-1;i>0;i--){const j=ri(0,i);[z[i],z[j]]=[z[j],z[i]]}return z};
const distinct=(a,b,nonzero=false)=>{let x=nonzero?nz(a,b):ri(a,b),y;do{y=nonzero?nz(a,b):ri(a,b)}while(y===x);return [x,y]};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a||1};
function rat(n,d=1){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d)throw Error('invalid fraction');if(d<0){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const eqRat=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1];
const fmt=r=>r[1]===1?String(r[0]).replace('-','−'):String(r[0]).replace('-','−')+'/'+r[1];
const fmtI=n=>fmt(rat(n));
const keyRat=r=>r.join('/');
const parseNum=raw=>{
 const t=String(raw).replace(/[０-９＋－／．]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).trim().replace(/[−–—]/g,'-').replace(/\s*\/\s*/g,'/');
 if(t.length>32)return null;
 const int=s=>/^[+-]?\d{1,10}$/.test(s)?Number(s):null;
 if(t.includes('/')){const z=t.split('/');if(z.length!==2)return null;const n=int(z[0]),d=int(z[1]);return n!==null&&d!==null&&d!==0?rat(n,d):null}
 if(/^[+-]?(?:\d{1,10}(?:\.\d{0,8})?|\.\d{1,8})$/.test(t)){
  const z=t.replace(/^[+-]/,'').split('.'),dp=z[1]?.length||0,den=10**dp,n=Number((z[0]||'0')+(z[1]||''))*(t.startsWith('-')?-1:1);
  return Number.isSafeInteger(n)?rat(n,den):null;
 }return null;
};
const m=(s,cls='')=>'<div class="math mathline '+cls+'">'+String(s).split(/\s+/).filter(Boolean).map(token=>'<span class="unit">'+esc(token).replace(/([−-]?\d+)\/(\d+)/g,(_,n,d)=>'<span class="fraction"><span>'+n+'</span><span>'+d+'</span></span>')+'</span>').join(' ')+'</div>';
const equations=(lines,cls='')=>'<div class="eq-lines '+cls+'">'+lines.map(l=>m(l)).join('')+'</div>';
function expr(terms){let out='';for(const [coef,symbol] of terms){if(!coef)continue;let a=Math.abs(coef),body=(symbol&&a===1?'':String(a))+symbol;out+=out?(coef<0?' − ':' + ')+body:(coef<0?'−':'')+body}return out||'0'}
const poly=(a,b,c,v='x')=>expr([[a,v+'²'],[b,v],[c,'']]);
const lin=(a,b,v='x')=>expr([[a,v],[b,'']]);
const factor=(a,b,v='x')=>'('+lin(a,b,v)+')';
const product=(a,b,c,d,v='x')=>factor(a,b,v)+factor(c,d,v);
const facRoots=(r,s,v='x')=>product(1,-r,1,-s,v);
const expanded=(r,s,v='x')=>poly(1,-r-s,r*s,v);
const fval=(a,b,c,x)=>a*x*x+b*x+c;
const evalRat=(co,r)=>co[0]*r[0]*r[0]+co[1]*r[0]*r[1]+co[2]*r[1]*r[1];
const rootLines=(rs,variable='x')=>rs.map(a=>variable+' = '+fmt(a)).join(' 또는 ');
const step=(text,...lines)=>({text,lines});
function numeric(prompt,lines,ans,labels,steps,audit={},unordered=false){return {prompt,lines,mode:'numeric',answer:ans.map(x=>Array.isArray(x)?x:rat(x)),labels,unordered,steps,audit}}
function choice(prompt,lines,options,steps,audit={},multi=false){const opts=shuffle(options);return {prompt,lines,mode:multi?'multi':'single',choices:opts.map(x=>x[0]),answer:opts.map((x,i)=>x[1]?i:-1).filter(x=>x>=0),steps,audit}}
function rootProblem(prompt,lines,coeff,fac,rs,firstStep=[]){
 const factors=[...fac.matchAll(/\(([^()]*)\)/g)].map(z=>z[1]);if(fac.startsWith('x('))factors.unshift('x');
 const canSkip=lines[0]===fac+' = 0'||firstStep.some(st=>st.lines.includes(fac+' = 0'));
 let steps=[...firstStep,...(canSkip?[]:[step('좌변을 인수분해하면',fac+' = 0')]),step('곱이 0이므로 각각의 인수를 0으로 놓습니다.',factors.map(f=>f+' = 0').join(' 또는 ')),step('각 일차방정식을 풀어 해를 구합니다.',...rs.map(r=>'x = '+fmt(r))),step('구한 근을 원래 방정식에 대입하면 모두 등식이 성립합니다.')];
 return numeric(prompt,lines,rs,rs.length===1?['x =']:['근 1','근 2'],steps,{kind:'roots',coeff},rs.length>1)}
function gen1(){
 let n=nz(-8,8),k=nz(-8,8),p=nz(-8,8),q=nz(-8,8);
 const raw=shuffle([[0,n],[k,0],[p,q],[n,-n],[0,0]]),options=[];
 for(const [a,b] of raw){let text='A = '+fmtI(a)+', B = '+fmtI(b);if(!options.some(o=>o[0]===text))options.push([text,a*b===0])}
 return choice('A와 B의 곱이 0이 되는 경우를 모두 고르세요.',['AB = 0'],options,[step('두 수의 곱이 0이면 적어도 하나가 0입니다.','A = 0 또는 B = 0'),step('A와 B가 모두 0인 경우도 포함합니다.')],{kind:'abzero'},true)
}
function gen2(){
 let [r,s]=distinct(-9,9);if(Math.random()<.27){r=0;s=nz(-9,9)}
 let k=pick([1,1,2,-2]),f=facRoots(r,s),shown=(k===1?'':fmtI(k))+f;
 return rootProblem('이차방정식을 풀어 두 근을 구하세요.',[shown+' = 0'],[1,-r-s,r*s],f,[rat(r),rat(s)],k===1?[]:[step('0이 아닌 상수로 양변을 나눕니다.',f+' = 0')])
}
function gen3(){
 let a=ri(2,7),b;do{b=nz(-10,10)}while(b%a===0);let c=1,d=-nz(-8,8),r=rat(-b,a),z=rat(-d,c);
 if(Math.random()<.45){c=ri(2,6);do{d=nz(-10,10);z=rat(-d,c)}while(d%c===0||eqRat(r,z))}
 const rs=[r,z],f=product(a,b,c,d);
 return numeric('이차방정식의 두 근을 구하세요.',[f+' = 0'],rs,['근 1','근 2'],[step('곱이 0이므로 각 인수를 0으로 놓습니다.',lin(a,b)+' = 0 또는 '+lin(c,d)+' = 0'),step('각 일차방정식을 풉니다.','x = '+fmt(r),'x = '+fmt(z))],{kind:'roots',coeff:[a*c,a*d+b*c,b*d]},true)
}

function gen4(){
 let a=ri(1,5),b=nz(-9,9),k=pick([1,1,2,-3]),r=rat(-b,a),f=factor(a,b),A=a*a,B=2*a*b,C=b*b;
 const variant=ri(0,2);let shown,pre=[];
 if(variant===0){shown=(k===1?'':fmtI(k))+f+'² = 0';if(k!==1)pre.push(step('0이 아닌 상수로 양변을 나누어 정리합니다.',f+'² = 0'))}
 else if(variant===1){shown=poly(A,B,C)+' = 0';pre.push(step('완전제곱식으로 인수분해합니다.',f+'² = 0'))}
 else{let h=nz(-7,7);shown=poly(A,B+h,C)+' = '+lin(h,0);pre.push(step('우변을 이항하여 0으로 정리합니다.',poly(A,B,C)+' = 0'),step('완전제곱식으로 인수분해합니다.',f+'² = 0'))}
 return numeric('다음 이차방정식의 중근을 구하세요.',[shown],[r],['x ='],[...pre,step('제곱한 식이 0이면 제곱하기 전의 식도 0입니다.',lin(a,b)+' = 0'),step('일차방정식을 풀면 한 가지 해가 나옵니다.','x = '+fmt(r)+' (중근)')],{kind:'roots',coeff:[A,B,C]})
}

function gen5(){let [r,s]=distinct(-10,10,true);if(Math.random()<.22)s=-r;return rootProblem('인수분해를 이용하여 이차방정식을 풀어 보세요.',[expanded(r,s)+' = 0'],[1,-r-s,r*s],facRoots(r,s),[rat(r),rat(s)],[step('곱이 상수항이고 합이 x의 계수인 두 수를 찾습니다.',fmtI(-r)+' × '+fmtI(-s)+' = '+fmtI(r*s),fmtI(-r)+' + ('+fmtI(-s)+') = '+fmtI(-r-s))])}
function gen6(){
 let a=ri(2,6),b=nz(-12,12),f='x'+factor(a,b),rs=[rat(0),rat(-b,a)];
 return rootProblem('공통인수를 묶어 이차방정식을 풀어 보세요.',[poly(a,b,0)+' = 0'],[a,b,0],f,rs,[step('두 항의 공통인수 x를 묶습니다.',f+' = 0')])
}
function gen7(){
 let a,b,c,d,r,s;do{a=ri(2,5);c=ri(1,4);b=nz(-9,9);d=nz(-7,7);r=rat(-b,a);s=rat(-d,c)}while(eqRat(r,s));
 const A=a*c,B=a*d+b*c,C=b*d,f=product(a,b,c,d);
 return rootProblem('인수분해를 이용하여 이차방정식의 두 근을 구하세요.',[poly(A,B,C)+' = 0'],[A,B,C],f,[r,s],[step('이차항과 상수항의 곱을 고려하여 가운데 항을 만들 수 있는 인수를 찾습니다.',fmtI(a*d)+' + ('+fmtI(b*c)+') = '+fmtI(B))])
}
function gen8(){
 const [r,s]=distinct(-8,8,true),b=nz(-8,8),d=-r-s-b,c=b*d-r*s;
 let form,pre;const variant=ri(0,2);
 if(variant===0){form=product(1,b,1,d)+' = '+fmtI(c);pre=step('좌변을 전개하고 우변의 수를 이항합니다.',poly(1,b+d,b*d)+' = '+fmtI(c),expanded(r,s)+' = 0')}
 else if(variant===1){form='x'+factor(1,b)+' = '+lin(b+r+s,-r*s);pre=step('좌변을 전개한 뒤 모든 항을 왼쪽으로 이항합니다.',poly(1,b,0)+' = '+lin(b+r+s,-r*s),expanded(r,s)+' = 0')}
 else{form=product(1,-r,1,1-s)+' = '+lin(1,-r);pre=step('양변을 x에 관한 식으로 바로 나누면 그 식이 0인 해를 잃을 수 있습니다. 우변을 이항하고 공통인수를 묶습니다.',product(1,-r,1,1-s)+' − '+factor(1,-r)+' = 0')}
 return rootProblem('먼저 식을 정리한 후 두 근을 구하세요.',[form],[1,-r-s,r*s],facRoots(r,s),[rat(r),rat(s)],[pre])
}

function gen9(params=null){
 if(params?params.kind==='positive':Math.random()<.24){const k=params?.k??ri(2,9),C=k*k;return numeric('이차방정식이 중근을 가질 때, 양수 a의 값과 중근을 구하세요.',['x² + 2ax + '+C+' = 0'],[k,-k],['a =','중근 x ='],[step('중근을 가지려면 완전제곱식으로 나타낼 수 있어야 합니다.','(x + a)² = x² + 2ax + a²','a² = '+C),step('제곱의 차 공식으로 a에 대한 방정식을 인수분해합니다.',facRoots(k,-k,'a')+' = 0'),step('a가 양수이므로','a = '+k,'(x + '+k+')² = 0'),step('중근은','x = '+fmtI(-k))],{kind:'positiveCoeff',k,C})}
 const p=params?.p??ri(1,4),r=params?.r??nz(-6,6),B=-2*p*r,C=r*r,x=rat(r,p);
 return numeric('이차방정식이 중근을 갖도록 하는 a와 그 중근을 구하세요.',[expr([[p*p,'x²'],[B,'x'],[1,'a']])+' = 0'],[C,x],['a =','중근 x ='],[step('완전제곱식의 x²항과 x항을 맞춥니다.',factor(p,-r)+'² = '+poly(p*p,B,C)),step('상수항을 비교합니다.','a = '+C),step('제곱 안의 일차식을 0으로 놓습니다.',lin(p,-r)+' = 0','x = '+fmt(x))],{kind:'doubleParam',p,r,B,C,x})
}
function gen10(){
 let [r,s]=distinct(-9,9);if(r<s)[r,s]=[s,r];const op=pick(['a − b','a + b','ab']),v=op==='a − b'?r-s:op==='a + b'?r+s:r*s;
 let calc=op==='a − b'?fmtI(r)+' − ('+fmtI(s)+')':op==='a + b'?fmtI(r)+' + ('+fmtI(s)+')':fmtI(r)+' × ('+fmtI(s)+')';
 return numeric('두 근이 a, b이고 a > b일 때, '+op+'의 값을 구하세요.',[expanded(r,s)+' = 0'],[v],[op+' ='],[step('좌변을 인수분해합니다.',facRoots(r,s)+' = 0'),step('근을 구한 뒤 크기를 비교합니다.','a = '+fmtI(r)+', b = '+fmtI(s)),step('문제에서 요구한 식에 대입합니다.',op+' = '+calc+' = '+fmtI(v))],{kind:'rootCalc',r,s,op,v,coeff:[1,-r-s,r*s]})
}
function gen11(){
 const [r,s]=distinct(-8,8,true),B=-r-s,C=r*s;
 return numeric('한 근이 '+fmtI(r)+'일 때, 상수 a와 다른 한 근을 각각 구하세요.',[expr([[1,'x²'],[B,'x'],[1,'a']])+' = 0'],[C,s],['a =','다른 근'],[step('주어진 근을 x에 대입합니다.',fmtI(r*r)+' + ('+fmtI(B*r)+') + a = 0'),step('a를 구합니다.','a = '+fmtI(C)),step('a를 대입하고 인수분해합니다.',expanded(r,s)+' = 0',facRoots(r,s)+' = 0'),step('주어진 근을 제외한 다른 근을 찾습니다.','x = '+fmtI(s))],{kind:'knownRoot',r,s,B,C})
}
function gen12(){
 const [r,s]=distinct(-9,9,true),large=Math.random()<.5,x=large?Math.max(r,s):Math.min(r,s),B=nz(-7,7),C=-x*x-B*x;
 return numeric('첫 번째 방정식의 '+(large?'큰':'작은')+' 근이 두 번째 방정식의 한 근일 때, a의 값을 구하세요.',[expanded(r,s)+' = 0',expr([[1,'x²'],[B,'x'],[1,'a']])+' = 0'],[C],['a ='],[step('첫 번째 방정식을 인수분해합니다.',facRoots(r,s)+' = 0','x = '+fmtI(r)+' 또는 '+fmtI(s)),step('조건을 만족하는 근을 고릅니다.','x = '+fmtI(x)),step('두 번째 방정식에 이 근을 대입합니다.',fmtI(x*x)+' + ('+fmtI(B*x)+') + a = 0','a = '+fmtI(C))],{kind:'selectRoot',r,s,large,x,B,C})
}
function gen13(){
 const [r,s]=distinct(-9,9);let t;do{t=ri(-9,9)}while(t===r||t===s);
 return numeric('다음 두 이차방정식을 동시에 만족하는 x를 구하세요.',[expanded(r,s)+' = 0',expanded(r,t)+' = 0'],[r],['x ='],[step('첫 번째 방정식의 근을 구합니다.',facRoots(r,s)+' = 0','x = '+fmtI(r)+' 또는 '+fmtI(s)),step('두 번째 방정식의 근을 구합니다.',facRoots(r,t)+' = 0','x = '+fmtI(r)+' 또는 '+fmtI(t)),step('두 방정식에 공통으로 들어 있는 해를 찾습니다.','x = '+fmtI(r))],{kind:'common',r,s,t})
}
function gen14(){
 const [r,s]=distinct(-8,8,true),B=-r-s,C=r*s;
 return numeric('두 방정식의 해가 서로 같을 때 상수 a, b의 값을 각각 구하세요.',[expr([[1,'x²'],[B,'x'],[1,'a']])+' = 0',factor(1,-r)+'(x − b) = 0'],[C,s],['a =','b ='],[step('두 번째 방정식을 전개합니다.','x² − ('+fmtI(r)+' + b)x + ('+fmtI(r)+')b = 0'),step('두 방정식은 x²의 계수가 1이고 해가 같으므로 같은 두 일차인수의 곱으로 나타납니다. 따라서 x의 계수가 같습니다.','−('+fmtI(r)+' + b) = '+fmtI(B),'b = '+fmtI(s)),step('상수항을 비교합니다.','a = ('+fmtI(r)+') × ('+fmtI(s)+') = '+fmtI(C))],{kind:'same',r,s,B,C})
}
function gen15(){
 const [r,s]=distinct(-8,8,true);let t,u;do{[t,u]=distinct(-8,8,true)}while((t===r&&u===s)||(t===s&&u===r));let options=[[expanded(r,r)+' = 0',true],[expanded(s,s)+' = 0',true],[expanded(r,s)+' = 0',false],[expanded(t,u)+' = 0',false]];
 return choice('중근을 갖는 이차방정식을 모두 고르세요.',[],options,[step('좌변을 인수분해했을 때 같은 일차인수가 두 번 곱해지면 중근입니다.'),step('이 문제에서 중근을 갖는 식은',factor(1,-r)+'² = 0',factor(1,-s)+'² = 0'),step('나머지 식은 서로 다른 두 근을 갖습니다.')],{kind:'doubleOptions',r,s,t,u},true)
}
function gen16(){
 if(Math.random()<.35){const r=nz(-8,8),a=-2*r,b=r*r,v=rat(b,a);return numeric('다음 방정식이 x = '+fmtI(r)+'을(를) 중근으로 가질 때 b/a의 값을 구하세요.',['x² + ax + b = 0'],[v],['b/a ='],[step('주어진 중근으로 완전제곱식을 만듭니다.',factor(1,-r)+'² = '+expanded(r,r)),step('완전제곱식과 주어진 식의 계수를 비교합니다.','a = '+fmtI(a)+', b = '+fmtI(b)),step('요구한 값을 계산합니다.','b/a = '+fmt(v))],{kind:'doubleRatio',r,a,b})}
 const r=nz(-8,8),k=ri(2,5),a=nz(-9,9),h=r*r-k*a;
 return numeric('중근이 x = '+fmtI(r)+'일 때 상수 a의 값을 구하세요.',[expr([[1,'x²'],[-2*r,'x'],[k,'a'],[h,'']])+' = 0'],[a],['a ='],[step('주어진 중근에서 완전제곱식을 만듭니다.',factor(1,-r)+'² = '+expanded(r,r)),step('상수항을 비교해 a를 구합니다.',lin(k,h,'a')+' = '+r*r,fmtI(k)+'a = '+fmtI(k*a),'a = '+fmtI(a))],{kind:'givenDouble',r,k,a,h})
}
const LEGACY_PROMPT_17='다음 등식이 성립하는 조건을 고르세요.';
const PROMPT_17='다음 등식이 성립하는 모든 경우를 빠짐없이 나타낸 것을 고르세요.';
const questionPrompt=q=>q.id===17?PROMPT_17:q.prompt;
function gen17(){
 const r=nz(-7,7),s=nz(-7,7),exp=expr([[1,'ab'],[-s,'a'],[-r,'b'],[r*s,'']]);
 const A='a = '+fmtI(r),B='b = '+fmtI(s),Ar='a = '+fmtI(-r),Br='b = '+fmtI(-s);
 return choice(PROMPT_17,[exp+' = 0'],[[A+' 또는 '+B,true],[A+' 이고 '+B,false],[Ar+' 또는 '+B,false],[A+' 또는 '+Br,false]],[step('항을 두 묶음으로 나누어 공통인수를 찾습니다.', 'a'+factor(1,-s,'b')+' − ('+fmtI(r)+')'+factor(1,-s,'b')+' = 0'),step('두 일차식을 인수로 묶습니다.',factor(1,-r,'a')+factor(1,-s,'b')+' = 0'),step('적어도 한 인수가 0이어야 합니다.',A+' 또는 '+B)],{kind:'condition',r,s})
}
function gen18(params=null){
 const a1=params?.a1??-ri(1,4),a2=params?.a2??ri(1,4),k=params?.k??ri(2,3),L=k*k*(a1+a2),C=-k*k*a1*a2,b=-k*a1,v=a1+b;
 return numeric('다음 식이 양수인 중근 x = b를 가질 때 a + b의 값을 구하세요.',[expr([[1,'x²'],[2*k,'ax'],[L,'a'],[C,'']])+' = 0'],[v],['a + b ='],[step('좌변이 완전제곱식이 되려면 상수항은 다음과 같아야 합니다.','(x + '+k+'a)² = x² + '+(2*k)+'ax + '+k*k+'a²',k*k+'a² = '+lin(L,C,'a')),step('a에 대한 이차방정식을 정리하고 인수분해합니다.',poly(k*k,-L,-C,'a')+' = 0',k*k+facRoots(a1,a2,'a')+' = 0','a = '+fmtI(a1)+' 또는 '+fmtI(a2)),step('중근은 x = −'+k+'a이고 양수이므로 a는 음수입니다.','a = '+fmtI(a1)+', b = '+fmtI(b)),step('두 값을 더합니다.','a + b = '+fmtI(v))],{kind:'positiveDouble',a1,a2,k,L,C,b,v})
}
function gen19(){
 const [r,s]=distinct(-8,8,true),k=ri(2,5),h=nz(-6,6),u=lin(k,h),B=-r-s,C=r*s,rs=[rat(r-h,k),rat(s-h,k)],shown=expr([[1,'('+u+')²'],[B,'('+u+')'],[C,'']]);
 return numeric('괄호 안의 식을 하나의 문자로 놓고 두 근을 구하세요.',[shown+' = 0'],rs,['근 1','근 2'],[step('u를 괄호 안의 식으로 놓습니다.','u = '+u,poly(1,B,C,'u')+' = 0'),step('u에 대한 방정식을 인수분해하여 풉니다.',facRoots(r,s,'u')+' = 0','u = '+fmtI(r)+' 또는 '+fmtI(s)),step('u 대신 원래 식을 대입합니다.',u+' = '+fmtI(r),u+' = '+fmtI(s)),step('각 일차방정식을 풀어 x를 구합니다.','x = '+fmt(rs[0]),'x = '+fmt(rs[1]))],{kind:'substitution',r,s,k,h,coeff:[k*k,2*k*h+B*k,h*h+B*h+C]},true)
}
function gen20(){
 const [r,s]=distinct(-6,6),d=nz(-4,4),K=ri(1,5),M=2*d+K+r+s,N=d*d+K*d-r*s;
 return numeric('다음 두 조건을 동시에 만족시키는 모든 실수 b를 구하세요. (a는 상수)',[expr([[1,'(x − a)²'],[K,'(x − a)']])+' = '+lin(M,N,'b'),'x − a = '+lin(1,d,'b')], [r,s],['b 값 1','b 값 2'],[step('두 번째 조건을 첫 번째 식에 대입합니다.',factor(1,d,'b')+'² + '+(K===1?'':K)+factor(1,d,'b')+' = '+lin(M,N,'b')),step('전개하고 우변을 0으로 만듭니다.',expanded(r,s,'b')+' = 0'),step('좌변을 인수분해합니다.',facRoots(r,s,'b')+' = 0','b = '+fmtI(r)+' 또는 '+fmtI(s)),step('각 b에 대해 x = a + b + ('+fmtI(d)+')로 놓으면 두 조건을 만족합니다.')],{kind:'relation',r,s,d,K,M,N,coeff:[1,2*d+K-M,d*d+K*d-N]},true)
}
function gen21(){
 const A=ri(2,5),p=ri(2,4),q=ri(1,A*p-1),c=A-1,h=A*p-q,d=p*q,neg=rat(-q,A);
 return numeric('직선이 주어진 점을 지나고 제3사분면을 지나지 않을 때, 상수 m의 값을 구하세요.',['mx + '+(c===1?'':c)+'y = '+d,'('+lin(1,-h,'m')+', m²)'],[p],['m ='],[step('주어진 점의 x좌표와 y좌표를 직선의 식에 대입합니다.','m('+lin(1,-h,'m')+') + '+(c===1?'':c)+'m² = '+d),step('정리하여 m에 대한 이차방정식을 풉니다.',poly(A,-h,-d,'m')+' = 0',product(A,q,1,-p,'m')+' = 0','m = '+fmt(neg)+' 또는 '+p),step('m이 음수이면 기울기가 양수인 직선으로, x가 충분히 작을 때 y도 음수가 되어 제3사분면을 지납니다.'),step('m이 양수이면 x와 y가 모두 음수일 때 좌변도 음수이므로 양수인 우변과 같을 수 없습니다. 따라서','m = '+p)],{kind:'line',A,p,q,c,h,d})
}
const topics=[
 ['basic','곱이 0이 되는 성질','AB = 0의 의미와 조건',gen1],
 ['basic','인수분해된 이차방정식','두 일차인수를 각각 0으로 놓기',gen2],
 ['basic','분수인 근 구하기','일차항의 계수가 1이 아닌 인수',gen3],
 ['basic','중근 구하기','같은 인수가 두 번 곱해진 식',gen4],
 ['basic','이차항의 계수가 1인 방정식','합과 곱으로 인수분해',gen5],
 ['basic','공통인수를 이용한 풀이','x를 공통인수로 묶기',gen6],
 ['basic','이차항의 계수가 1이 아닌 방정식','두 일차식의 곱 이용',gen7],
 ['basic','이항·전개 후 인수분해','우변을 0으로 정리하기',gen8],
 ['basic','중근을 갖도록 하는 상수','완전제곱식의 계수 비교',gen9],
 ['middle','두 근의 합·차·곱 계산','근을 구한 뒤 직접 계산',gen10],
 ['middle','한 근이 주어진 경우','대입하여 상수와 다른 근 구하기',gen11],
 ['middle','근의 조건을 이용한 상수','큰 근 또는 작은 근 선택',gen12],
 ['middle','두 방정식의 공통근','두 근의 집합 비교',gen13],
 ['middle','해가 서로 같은 방정식','같은 일차인수와 계수 비교',gen14],
 ['middle','중근을 갖는 방정식 판별','완전제곱식인지 판단하기',gen15],
 ['middle','중근 조건의 복합 계산','주어진 중근으로 상수항 정하기',gen16],
 ['advanced','문자 사이의 조건','인수분해하여 곱이 0인 조건 찾기',gen17],
 ['advanced','부호 조건이 있는 중근','상수의 후보 중 양수인 근 선택',gen18],
 ['advanced','식의 치환과 근의 변화','괄호 안의 식을 한 문자로 놓기',gen19],
 ['advanced','여러 문자 사이의 관계','두 조건을 대입하고 정리하기',gen20],
 ['advanced','직선과 좌표평면의 활용','점의 좌표 대입과 사분면 조건',gen21]
].map((x,i)=>({id:i+1,level:x[0],title:x[1],desc:x[2],gen:x[3]}));
const topic=id=>topics[id-1];
const LEVEL={basic:{name:'기초',count:20,desc:'곱이 0인 성질과 인수분해에 익숙해지기'},middle:{name:'기본',count:10,desc:'근과 여러 조건을 이용하여 문제 해결하기'},advanced:{name:'발전',count:5,desc:'인수분해와 중근의 성질을 복합 조건에 적용하기'}};
function validate(q){
 if(!q.prompt||!Array.isArray(q.lines)||!q.steps.length||q.steps.some(s=>!s.text||!Array.isArray(s.lines)))throw Error('invalid question');
 if(q.mode==='numeric'){if(q.labels.length!==q.answer.length||!q.answer.length||q.answer.some(r=>!eqRat(r,rat(...r))))throw Error('invalid rational');if(q.unordered&&new Set(q.answer.map(keyRat)).size!==q.answer.length)throw Error('duplicate roots')}
 else if(!q.answer.length||q.answer.length===q.choices.length||new Set(q.choices).size!==q.choices.length||q.answer.some(i=>i<0||i>=q.choices.length)||(q.mode==='single'&&q.answer.length!==1))throw Error('invalid choices');
 const a=q.audit;if(a?.kind==='roots'||a?.kind==='substitution'||a?.kind==='relation'){
   if(!a.coeff[0]||q.answer.some(r=>evalRat(a.coeff,r)!==0))throw Error('incorrect root');
   if(q.answer.length===1){const r=q.answer[0];if(2*a.coeff[0]*r[0]+a.coeff[1]*r[1]!==0)throw Error('not double')}
   if(q.answer.length===2&&eqRat(q.answer[0],q.answer[1]))throw Error('duplicate');
 }else if(a?.kind==='knownRoot'||a?.kind==='same'){if(fval(1,a.B,a.C,a.r)||fval(1,a.B,a.C,a.s)||!eqRat(q.answer[0],rat(a.C))||!eqRat(q.answer[1],rat(a.s)))throw Error('known root')}
 else if(a?.kind==='selectRoot'){if(fval(1,a.B,a.C,a.x)||a.x!==(a.large?Math.max(a.r,a.s):Math.min(a.r,a.s))||!eqRat(q.answer[0],rat(a.C)))throw Error('select root')}
 else if(a?.kind==='doubleParam'){if(evalRat([a.p*a.p,a.B,a.C],a.x)||2*a.p*a.p*a.x[0]+a.B*a.x[1]||!eqRat(q.answer[0],rat(a.C))||!eqRat(q.answer[1],a.x))throw Error('double param')}
 else if(a?.kind==='positiveCoeff'){if(a.k<=0||a.C!==a.k*a.k||!eqRat(q.answer[0],rat(a.k))||!eqRat(q.answer[1],rat(-a.k)))throw Error('positive coefficient')}
 else if(a?.kind==='doubleRatio'){if(a.a!==-2*a.r||a.b!==a.r*a.r||!eqRat(q.answer[0],rat(a.b,a.a)))throw Error('double ratio')}
 else if(a?.kind==='givenDouble'){if(a.k*a.a+a.h!==a.r*a.r||!eqRat(q.answer[0],rat(a.a)))throw Error('given double')}
 else if(a?.kind==='positiveDouble'){if(a.b<=0||a.b!==-a.k*a.a1||a.k*a.k*a.a1*a.a1!==a.L*a.a1+a.C||a.k*a.k*a.a2*a.a2!==a.L*a.a2+a.C||!eqRat(q.answer[0],rat(a.v)))throw Error('positive double')}
 else if(a?.kind==='line'){if(a.p<=0||a.q<=0||a.c<=0||a.d<=0||a.A!==a.c+1||a.p*(a.p-a.h)+a.c*a.p*a.p!==a.d||!eqRat(q.answer[0],rat(a.p)))throw Error('line')}
 else if(a?.kind==='common'){if(new Set([a.r,a.s,a.t]).size!==3||!eqRat(q.answer[0],rat(a.r)))throw Error('common')}
 else if(a?.kind==='rootCalc'){if(a.r<=a.s||fval(...a.coeff,a.r)||fval(...a.coeff,a.s)||!eqRat(q.answer[0],rat(a.op==='a − b'?a.r-a.s:a.op==='a + b'?a.r+a.s:a.r*a.s)))throw Error('root calc')}
 return true;
}
function keyedQuestion(id,q){validate(q);return {...q,id,key:JSON.stringify([id,id===17?LEGACY_PROMPT_17:q.prompt,q.lines,q.choices?[...q.choices].sort():null])}}
function generate(id){const t=topic(id);for(let i=0;i<30;i++){const q=t.gen();try{return keyedQuestion(id,q)}catch(e){if(i===29)throw e}}}
function checkAnswer(q,raw){
 if(q.mode==='numeric'){let p=raw.map(parseNum);if(p.length!==q.answer.length||p.some(r=>!r))return false;return q.unordered?p.length===q.answer.length&&new Set(p.map(keyRat)).size===p.length&&q.answer.every(r=>p.some(s=>eqRat(r,s))):p.every((r,i)=>eqRat(r,q.answer[i]))}
 return raw.length===q.answer.length&&new Set(raw).size===raw.length&&q.answer.every(i=>raw.includes(i));
}
function answerText(q){if(q.mode==='numeric'){if(q.unordered)return q.answer.map(fmt).join(', ');return q.answer.map((r,i)=>q.labels[i]+' '+fmt(r)).join(' / ').replace(/= /g,'= ')}return q.answer.map(i=>q.choices[i]).join(' / ')}
function wrongText(q,raw){if(!raw?.length)return '응답 없음';if(q.mode==='numeric')return raw.map((x,i)=>q.labels[i]+' '+(x||'미입력')).join(' / ');return raw.map(i=>q.choices[i]).filter(Boolean).join(' / ')||'응답 없음'}

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=topics.filter(t=>t.level!=="advanced");
function buildQuestion(id){const q=generate(id);const spec=q.mode==='numeric'?a_I(q.labels,q.answer.map(fmt)):a_C(q.choices.map(m),q.answer);return {raw:q,prompt:q.prompt,display:q.lines.map(l=>"<div class=mathline>"+m(l)+"</div>").join(""),hint:q.steps[0]?.text||'문제의 조건을 다시 살펴보세요.',explain:a_steps(q.steps,s=>s.lines.map(m).join("<br>")),...spec}}
function checkInput(q,a){try{return !!(checkAnswer(q,a)===true)}catch(e){return false}}
function validInput(q,a){try{return a.every(x=>parseNum(x)!==null);}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-3-3":()=>{
const Bank=(()=>{

'use strict';
const KEY='mathkoni_grade3_quadratic_square_v1';
const TOPICS=[
[1,'기초','중근 조건','x² + bx + k = 0'],
[2,'기초','제곱근으로 바로 풀기','x² = a, ax² + b = 0'],
[3,'기초','일차식의 제곱 형태와 길이','(x + p)² = q, 정사각형'],
[4,'기초','완전제곱식 만들기','양변에 같은 수 더하기'],
[5,'기초','이차항 계수가 1인 식의 변형','(x + p)² = q'],
[6,'기본','이차항 계수가 1이 아닌 식의 변형','양변을 이차항의 계수로 나누기'],
[7,'기초','완전제곱식을 이용한 풀이','이차항 계수 1'],
[8,'기본','분수·음수 계수의 방정식','정리하여 제곱근 이용하기'],
[9,'기본','일차항 계수가 포함된 제곱','(ax + b)² = c'],
[10,'기본','근의 형태에서 상수 구하기','x = A ± √B'],
[11,'기본','두 근의 곱','두 근을 직접 구한 뒤 계산'],
[12,'기본','두 근과 중근 구별하기','제곱식의 우변이 양수 또는 0인 경우'],
[13,'기본','완전제곱식과 상수 관계','p + q, q − p'],
[14,'발전','중근 조건과 최댓값','자연수의 제곱 조건'],
[15,'발전','식의 변형과 근에서 방정식 구하기','전개 또는 두 근에서 역추론'],
[16,'발전','매개변수와 정수 조건','완전제곱식의 계수 비교'],
[17,'발전','두 근의 관계와 미지의 상수','작은 근과 큰 근의 식']
].map(([id,level,title,example])=>({id,level,title,example}));
const GROUPS={'기초':[1,2,3,4,5,7], '기본':[6,8,9,10,11,12,13], '발전':[14,15,16,17]};
const CONCEPTS=[
{title:'제곱근을 이용한 풀이',text:'x² = a에서 a가 양수이면 x는 a의 양의 제곱근 또는 음의 제곱근입니다. ± 중 한쪽을 빠뜨리지 않아요.',formula:'x² = 20 → x = ±2√5',steps:['방정식을 x² = a의 꼴로 정리합니다.','양의 제곱근과 음의 제곱근을 모두 구합니다. ±는 서로 다른 두 근을 나타냅니다. 길이를 구하는 문제에서는 조건에 맞는 양수만 선택합니다.'],id:2},
{title:'두 근과 중근',text:'(x − p)² = q에서 q가 양수이면 서로 다른 두 근을 갖고, q가 0이면 중근을 갖습니다.',formula:'(x − 3)² = 0',steps:['괄호 안이 0이면 x = 3입니다.'],id:12},
{title:'완전제곱식 만들기',text:'x² + bx의 일차항 계수 b를 반으로 나눈 뒤 제곱한 수를 더하면 완전제곱식이 됩니다. 방정식의 양변에 반드시 같은 수를 더합니다.',formula:'x² + 10x + 25 = (x + 5)²',steps:['일차항의 계수 10을 2로 나누면 5입니다.','5² = 25를 더하여 (x + 5)²으로 만듭니다. 일차항의 계수가 홀수여도 절반을 분수로 정확히 계산합니다.'],id:4},
{title:'완전제곱식을 이용한 풀이',text:'상수항을 우변으로 이항하고 완전제곱식을 만든 뒤 제곱근을 이용하여 풉니다.',formula:'x² − 4x − 3 = 0',steps:['x² − 4x = 3','x² − 4x + 4 = 3 + 4','(x − 2)² = 7','x − 2 = ±√7','x = 2 ± √7'],id:7},
{title:'이차항의 계수가 1이 아닌 경우',text:'양변을 0이 아닌 이차항의 계수로 나누면 이차항의 계수가 1인 이차방정식이 됩니다.',formula:'3x² + 12x − 6 = 0',steps:['x² + 4x − 2 = 0','x² + 4x = 2','x² + 4x + 4 = 2 + 4','(x + 2)² = 6','x = −2 ± √6'],id:6}
];
const topic=id=>TOPICS.find(t=>t.id===id), esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a||1}
function F(a,b=1){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||b===0)throw Error('invalid rational');if(b<0){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}
const rf=a=>Array.isArray(a)?a:F(a), addF=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), negF=a=>F(-a[0],a[1]), subF=(a,b)=>addF(a,negF(b)), mulF=(a,b)=>F(a[0]*b[0],a[1]*b[1]), divF=(a,b)=>F(a[0]*b[1],a[1]*b[0]), sq=a=>mulF(a,a);
function factorSquare(n){if(!Number.isSafeInteger(n)||n<1||n>10000000)throw Error('radical out of range');let k=1;for(let p=2;p*p<=n;p++)while(n%(p*p)===0){n/=p*p;k*=p}return[k,n]}
const rkeys=v=>Object.keys(v).map(Number).sort((a,b)=>a-b);
function t(c,r=1){c=rf(c);if(!c[0])return{};const[k,d]=factorSquare(r);return{[d]:mulF(c,F(k))}}
function sum(...vs){let o={};for(let v of vs)for(let k of rkeys(v)){let a=addF(o[k]||F(0),v[k]);if(a[0])o[k]=a;else delete o[k]}return o}
const scale=(v,c)=>sum(...rkeys(v).map(k=>t(mulF(v[k],rf(c)),k)));
function prod(a,b){return sum(...rkeys(a).flatMap(k=>rkeys(b).map(l=>t(mulF(a[k],b[l]),k*l))))}
const canon=v=>JSON.stringify(rkeys(v).map(k=>[k,...v[k]])), eq=(a,b)=>canon(a)===canon(b);
function asF(v){if(rkeys(v).some(k=>k!==1))throw Error('not rational');return v[1]||F(0)}
function sqrtF(f){if(f[0]<0)throw Error('negative radical');if(!f[0])return{};return t(F(1,f[1]),f[0]*f[1])}
function quot(a,b){const ks=rkeys(b);if(!ks.length)throw Error('division by zero');if(ks.length===1){let k=ks[0];return scale(prod(a,t(1,k)),divF(F(1),mulF(b[k],F(k))))}
if(ks.length===2&&ks[0]===1){let r=ks[1],conj=sum(t(b[1]),t(negF(b[r]),r)),den=asF(prod(b,conj));return scale(prod(a,conj),divF(F(1),den))}
throw Error('complex denominator')}
const ftext=f=>f[1]===1?String(f[0]):f[0]+'/'+f[1], plainAbs=(c,k)=>{let n=Math.abs(c[0]),s=k===1?String(n):(n===1?'':n)+'√'+k;return c[1]===1?s:s+'/'+c[1]};
function exprText(v){let ks=rkeys(v);return ks.length?ks.map((k,i)=>{const c=v[k];return (c[0]<0?'-':i?'+':'')+plainAbs(c,k)}).join(''):'0'}
const frac=(a,b)=>'<span class="fraction"><span>'+a+'</span><span>'+b+'</span></span>', rad=n=>'<span class="rad" aria-label="제곱근 '+n+'"><span class="r-glyph" aria-hidden="true"></span><span class="r-body">'+n+'</span></span>';
const fh=(a,abs=false)=>{a=rf(a);const n=Math.abs(a[0]);return (!abs&&a[0]<0?'−':'')+(a[1]===1?n:frac(n,a[1]))};
function ehtml(v){let ks=rkeys(v);return ks.length?ks.map((k,i)=>{const c=v[k],n=Math.abs(c[0]);const a=k===1?String(n):(n===1?'':n)+rad(k);return '<span class="unit">'+(c[0]<0?'−':i?'+':'')+(c[1]===1?a:frac(a,c[1]))+'</span>'}).join(''):'0'}
const line=s=>'<div class="math mathline">'+s+'</div>', mathText=s=>esc(s).replace(/√(\d+)/g,(_,n)=>rad(n)).replace(/−/g,'−');
const X='<i>x</i>', X2=X+'<sup>2</sup>', sp=(a)=>' '+a+' ';
function poly(terms){let parts=[];for(const [c,v] of terms){let f=rf(c);if(!f[0])continue;let a=(v&&Math.abs(f[0])===f[1]?'':fh(f,true))+(v||'');parts.push((f[0]<0?'−':parts.length?'+':'')+a)}return parts.length?parts.map(s=>'<span class="unit">'+s+'</span>').join(' '):'0'}
const P=(a,b,c)=>poly([[a,X2],[b,X],[c,'']]), linear=(a,b)=>poly([[a,X],[b,'']]);
const square=(a,b)=>'<span class="unit">('+linear(a,b)+')<sup>2</sup></span>', eqn=(a,b)=>a+' <span class="unit">=</span> '+b;
const show=(q)=>q.map(line).join(''), step=(text,math='')=>({text,math});
function normalize(s){return String(s).replace(/²/g,'^2').normalize('NFKC').replace(/\s+/g,'').replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷⁄∕]/g,'/').replace(/√/g,'sqrt').replace(/²/g,'^2').replace(/\*\*/g,'^').toLowerCase()}
function parseExpr(raw){if(/\d\s+\d/.test(String(raw).normalize('NFKC')))throw Error('separated digits');let s=normalize(raw);if(!s||s.length>150)throw Error('invalid expression');let tok=s.match(/sqrt|\d+(?:\.\d+)?|\.\d+|[()+\-*/^]/g)||[];if(tok.join('')!==s||tok.length>100)throw Error('unsupported expression');let i=0,peek=()=>tok[i],take=()=>tok[i++];
 function expr(){let v=product();while(peek()==='+'||peek()==='-'){let op=take(),b=product();v=sum(v,op==='+'?b:scale(b,-1))}return v}
 function product(){let v=unary();while(i<tok.length){let p=peek();if(p==='*'||p==='/'){take();let b=unary();v=p==='*'?prod(v,b):quot(v,b)}else if(p==='('||p==='sqrt'){v=prod(v,unary())}else if(/^\d|^\./.test(p)&&tok[i-1]===')'){v=prod(v,unary())}else break}return v}
 function unary(){if(peek()==='+'){take();return unary()}if(peek()==='-'){take();return scale(unary(),-1)}return power()}
 function power(){let v=primary();if(peek()==='^'){take();let p=take();if(!/^[0-4]$/.test(p||''))throw Error('unsupported exponent');let a=t(1);for(let j=0;j<Number(p);j++)a=prod(a,v);return a}return v}
 function primary(){let p=take();if(p==='('){let a=expr();if(take()!==')')throw Error('missing parenthesis');return a}if(p==='sqrt'){let a=primary();return sqrtF(asF(a))}if(!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(p||''))throw Error('invalid token');if(p.includes('.')){let [a,b]=p.split('.');if(b.length>6)throw Error('decimal too long');return t(F(Number((a||'0')+b),10**b.length))}return t(F(Number(p)))}
 const v=expr();if(i!==tok.length)throw Error('extra input');return v;
}
function parseRoots(raw){if(/\d\s+\d/.test(String(raw).normalize('NFKC')))throw Error('separated digits');let s=String(raw).replace(/²/g,'^2').normalize('NFKC').trim().replace(/\s+/g,'').replace(/\+\/-|\+-/g,'±').replace(/-\/+|-\+/g,'∓');if(/^(?:(?:(?:실수해|실수인해|실근|근|해)(?:이|가|은|는)?)?(?:없음|없다|없습니다|존재하지않는다|존재하지않음)|∅)[.!。]?$/.test(s))return[];
let parts=s.replace(/(?:또는|및|or)/gi,',').split(/[,;，]/),out=[];for(let item of parts){item=item.replace(/^x=/i,'').replace(/\(중근\)$/,'');if(!item)throw Error('empty root');let n=(item.match(/[±∓]/g)||[]).length;if(n>1)throw Error('± too many');let l=n?[item.replace(/±/g,'+').replace(/∓/g,'-'),item.replace(/±/g,'-').replace(/∓/g,'+')]:[item];for(let p of l)out.push(parseExpr(p))}
if(!out.length||out.length>2)throw Error('enter roots');return [...new Map(out.map(v=>[canon(v),v])).values()];
}
const rootKey=rs=>rs.map(canon).sort().join('|'), rset=(h,d)=>d[0]<0?[]:d[0]===0?[t(h)]:[sum(t(h),scale(sqrtF(d),-1)),sum(t(h),sqrtF(d))];
const rootText=rs=>rs.length?rs.map(exprText).join(', '):'실근 없음';
const rootHTML=rs=>rs.length?rs.map(ehtml).join(' <span class="math-or">또는</span> '):'실근 없음';
function rng(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
const newRef=id=>({id,seed:Math.floor(Math.random()*4294967296)>>>0});
function generate(ref){let R=rng(ref.seed), I=(a,b)=>a+Math.floor(R()*(b-a+1)), pick=a=>a[I(0,a.length-1)], nz=(a,b)=>{let x;do{x=I(a,b)}while(!x);return x}, nonSq=()=>pick([2,3,5,6,7,8,10,11,12,13,18,20,27,28,45]);
 let q={id:ref.id,seed:ref.seed,prompt:'',formula:'',fields:[],steps:[],hint:'',audit:null};
 const set=(prompt,formula,fields,steps,hint,audit=null)=>Object.assign(q,{prompt,formula,fields,steps,hint,audit});
 const num=(label,a)=>({kind:'scalar',label,answer:t(rf(a))});
 const exact=(label,v)=>({kind:'scalar',label,answer:v});
 const root=(label,rs)=>({kind:'roots',label,answer:rs});
 const choice=(label,correct,options)=>({kind:'choice',label,answer:correct,options});
 const eq0=(a,b,c)=>eqn(P(a,b,c),'0');
 const rootSteps=(h,d)=>{let rs=rset(h,d);return d[0]<0?[step('실수의 제곱은 0 이상이므로 실근이 없습니다.')]:d[0]===0?[step('제곱식이 0이면 괄호 안이 0이어야 합니다.',eqn(linear(1,negF(h)),'0')),step('중근을 구합니다.',eqn(X,rootHTML(rs)))]:[step('제곱근을 이용하여 양의 제곱근과 음의 제곱근을 모두 고려합니다.',eqn(linear(1,negF(h)),'±'+ehtml(sqrtF(d)))),step('x를 구합니다.',eqn(X,rootHTML(rs)))]};
 function complete(a,h,d){a=rf(a);h=rf(h);d=rf(d);let b=mulF(F(-2),h),c=subF(sq(h),d),B=mulF(a,b),C=mulF(a,c);let steps=[];if(a[0]!==a[1])steps.push(step('양변을 이차항의 계수 '+ftext(a)+'로 나눕니다.',eq0(1,b,c)));
 steps.push(step('상수항을 우변으로 이항합니다.',eqn(P(1,b,0),fh(negF(c)))),step('일차항의 계수의 절반을 제곱하여 양변에 더합니다.',eqn(P(1,b,sq(h)),fh(negF(c))+' + '+fh(sq(h)))),step('완전제곱식으로 나타냅니다.',eqn(square(1,negF(h)),fh(d))));
 return {a,b,c,B,C,formula:eq0(a,B,C),steps,rs:rset(h,d),audit:{kind:'quadratic',a,b:B,c:C,roots:rset(h,d),h,d}}}
 const easy=ref.variant==='concept';let h=F(nz(-6,6)), d=F(nonSq());
 switch(ref.id){
 case 1:{let b=F(nz(-11,11)),k=sq(divF(b,F(2))),hh=negF(divF(b,F(2)));set('다음 이차방정식이 중근을 가질 때 상수 k의 값을 구하세요.',eqn(poly([[1,X2],[b,X],[1,'<i>k</i>']]),'0'),[num('k =',k)],[step('중근을 가지려면 좌변이 완전제곱식이어야 합니다.'),step('일차항 계수의 절반을 제곱합니다.',eqn('k','('+fh(divF(b,F(2)))+')² = '+fh(k))),step('이때 중근은 '+ftext(hh)+'입니다.',eqn(square(1,negF(hh)),'0'))],'일차항의 계수를 2로 나눈 뒤 제곱하세요.',{kind:'quadratic',a:F(1),b,c:k,roots:[t(hh)],h:hh,d:F(0)});break}
 case 2:{let a=easy?1:pick([1,1,2,3,4,5,9,16]),D=easy?F(pick([4,9,16,2,3,5,8,12,20])):pick([d,F(I(2,7)**2),F(I(2,7),I(2,6)**2),F(0),F(I(1,7))]);let c=mulF(F(a),D),rs=rset(F(0),D);set('제곱근을 이용하여 다음 이차방정식을 푸세요.',a===1?eqn(X2,fh(D)):eqn(P(a,0,negF(c)),'0'),[root('해',rs)],[...(a!==1?[step('상수항을 이항하고 양변을 '+a+'로 나눕니다.',eqn(X2,fh(D)))]:[]),...rootSteps(F(0),D)],'x²의 계수를 1로 만든 뒤 우변의 부호와 제곱근을 확인하세요.',{kind:'quadratic',a:F(a),b:F(0),c:negF(c),roots:rs,h:F(0),d:D});break}
 case 3:{
 if(ref.variant==='geometry'||(ref.variant!=='equation'&&I(0,5)===0)){let p=I(1,5),N=p*p+I(5,36);while(Number.isInteger(Math.sqrt(N)))N++;let D=F(N),val=sum(t(-p),sqrtF(D));
 q.levelOverride=ref.variant==='geometry'?'응용':'기초';
 set('한 변의 길이가 x cm인 정사각형의 가로와 세로를 각각 '+p+' cm씩 늘였더니 넓이가 '+N+' cm²인 정사각형이 되었습니다. 처음 정사각형의 한 변의 길이를 구하세요.',String(N)+' <span class="unit">cm²</span>',[exact('처음 한 변의 길이 (cm)',val)],[step('늘어난 정사각형의 한 변은 (x + '+p+') cm이므로 방정식을 세웁니다.',eqn(square(1,p),String(N))),step('제곱근을 이용하여 방정식을 풉니다.',eqn(X,fh(F(-p))+' ± '+ehtml(sqrtF(D)))),step('길이는 양수이므로 양수인 해만 선택합니다.',eqn(X,ehtml(val)))],'늘어난 정사각형의 한 변은 x + '+p+' cm이고, 처음 한 변의 길이는 양수입니다.',{kind:'geometry',p,N,expected:val});break}
 let a=pick([1,1,2,3,4]),D=pick([d,F(I(2,7)**2),F(nonSq(),a>1?a:pick([2,4,9])),F(0),F(I(1,6))]),z=mulF(F(a),D),rs=rset(h,D);set('제곱근을 이용하여 다음 이차방정식을 푸세요.',eqn((a===1?'':a)+square(1,negF(h)),fh(z)),[root('해',rs)],[...(a!==1?[step('양변을 '+a+'로 나눕니다.',eqn(square(1,negF(h)),fh(D)))]:[]),...rootSteps(h,D)],'제곱식만 남도록 정리한 후 제곱근을 이용하세요.',{kind:'quadratic',a:F(a),b:mulF(F(-2*a),h),c:mulF(F(a),subF(sq(h),D)),roots:rs,h,d:D});break}
 case 4:{h=F(easy?nz(-4,4):nz(-9,9));d=F(easy?I(1,12):I(0,20));let A=complete(1,h,d);set('빈칸을 채워 완전제곱식으로 나타내세요.',A.formula+line(eqn(P(1,A.b,0)+' + □',fh(negF(A.c))+' + □'))+line(eqn('('+X+' + □)²','□')),[num('양변에 더할 수',sq(h)),num('괄호 안 상수 p (x + p)',negF(h)),num('우변 q',d)],A.steps,'일차항의 계수를 반으로 나누고 제곱하면 양변에 더할 수가 됩니다.',A.audit);break}
 case 5:{h=F(nz(-13,13),pick([1,1,2]));d=F(I(0,32));let A=complete(1,h,d);set('다음 식을 (x + p)² = q의 꼴로 나타낼 때 p, q를 구하세요.',A.formula,[num('p =',negF(h)),num('q =',d)],A.steps,'상수항을 이항하고 일차항 계수의 절반을 제곱해 더하세요.',A.audit);break}
 case 6:{let a=easy?I(2,4):pick([2,3,4,5,6,-2,-3,-4]);h=easy?F(nz(-3,3)):F(nz(-12,12),pick([1,2,3]));d=easy?F(I(1,8)):F(I(0,28),pick([1,2,3]));let A=complete(a,h,d);set('양변을 이차항의 계수로 나눈 후 (x + p)² = q의 꼴로 나타내세요.',A.formula,[num('p =',negF(h)),num('q =',d)],A.steps,'양변을 이차항의 계수로 나누는 것이 첫 단계입니다.',A.audit);break}
 case 7:{h=easy?F(nz(-4,4)):F(nz(-11,11),pick([1,1,2]));d=easy?F(pick([2,3,5,7,9,16])):h[1]===2?subF(sq(h),F(nz(-10,-1))):pick([d,F(I(2,6)**2),F(0),F(I(1,6))]);let A=complete(1,h,d),other=!easy&&I(0,3)===0,form=other?eqn(X2,poly([[negF(A.b),X],[negF(A.c),'']])):A.formula;set('완전제곱식을 이용하여 이차방정식을 풀어 보세요.',form,[num('완전제곱식의 p (x + p)²',negF(h)),num('완전제곱식의 우변 q',d),root('최종 해',A.rs)],[...(other?[step('모든 항을 좌변으로 이항하여 정리합니다.',A.formula)]:[]),...A.steps,...rootSteps(h,d)],'상수항을 이항하고, 일차항 계수의 절반을 제곱하여 양변에 더하세요.',A.audit);break}
 case 8:{let a=pick([F(2),F(3),F(-3),F(-4),F(2,3),F(-3,4),F(3,2)]);h=F(nz(-12,12),pick([1,2,3]));d=pick([F(nonSq(),I(2,4)**2),F(nonSq(),I(2,5)),F(0),F(I(1,6),2)]);let A=complete(a,h,d);set('완전제곱식을 이용하여 이차방정식을 풀어 보세요.',A.formula,[num('완전제곱식의 p (x + p)²',negF(h)),num('완전제곱식의 우변 q',d),root('최종 해',A.rs)],[...A.steps,...rootSteps(h,d)],'계수가 분수이거나 음수여도 양변을 이차항의 계수로 나누면 됩니다.',A.audit);break}
 case 9:{let a=I(2,6),b=nz(-9,9),c=pick([nonSq(),I(2,5)**2]);h=F(-b,a);d=F(c,a*a);let rs=rset(h,d);set('제곱근을 이용하여 다음 이차방정식을 푸세요.',eqn(square(a,b),String(c)),[root('해',rs)],[step('제곱근을 이용합니다.',eqn(linear(a,b),'±'+ehtml(sqrtF(F(c))))),step('상수항을 이항한 후 양변을 '+a+'로 나눕니다.',eqn(X,frac(fh(F(-b))+' ± '+ehtml(sqrtF(F(c))),a))),step('두 해를 나타냅니다.',eqn(X,rootHTML(rs)))],'먼저 괄호 안의 일차식이 각각 양·음의 제곱근과 같다고 놓으세요.',{kind:'quadratic',a:F(a*a),b:F(2*a*b),c:F(b*b-c),roots:rs,h,d});break}
 case 10:{h=F(nz(-8,8));d=F(pick([2,3,5,6,7,10,11,13,17]));let val=addF(h,d);set('다음 이차방정식의 해를 x = A ± √B (A, B는 유리수)라 할 때 A + B를 구하세요.',eqn(square(1,negF(h)),fh(d)),[num('A + B =',val)],[...rootSteps(h,d),step('두 근을 A ± √B로 나타내면 A = '+ftext(h)+', B = '+ftext(d)+'입니다.'),step('A와 B를 더합니다.',eqn('A + B',fh(val)))],'괄호 안 상수의 부호를 바꾼 수가 A입니다.',{kind:'scalar',expected:val});break}
 case 11:{let a=I(2,6),b=nz(-9,9),c=nonSq();h=F(-b,a);d=F(c,a*a);let rs=rset(h,d),val=subF(sq(h),d);set('다음 이차방정식의 두 근을 α, β라 할 때 αβ의 값을 구하세요.',eqn(square(a,b),String(c)),[num('αβ =',val)],[step('제곱근을 이용하여 두 근을 각각 구합니다.',eqn(X,rootHTML(rs))),step('두 근을 곱하고 합과 차의 곱을 이용합니다.','('+ehtml(rs[0])+')('+ehtml(rs[1])+')'),step('계산하면 다음과 같습니다.',eqn('αβ',fh(val)))],'제곱근을 이용해 직접 구한 두 근을 곱하세요.',{kind:'product',roots:rs,expected:val});break}
 case 12:{
  let a=pick([1,2,3,4]),D=F(pick([0,0,0,1,4,9,16])),ans=D[0]===0?'중근':'서로 다른 두 근';
  set('다음 이차방정식의 근을 바르게 설명한 것을 고르세요.',eqn((a===1?'':a)+square(1,negF(h)),fh(mulF(F(a),D))),[choice('근의 종류',ans,['중근','서로 다른 두 근'])],
  [step('제곱식만 남도록 양변을 '+a+'로 나눕니다.',eqn(square(1,negF(h)),fh(D))),...rootSteps(h,D),step(D[0]===0?'제곱식이 0이면 두 근이 일치하므로 중근입니다.':'양수의 제곱근은 두 개이므로 서로 다른 두 근입니다.')],'제곱식의 우변이 0인지 양수인지 살펴보세요.',{kind:'count',d:D,expected:ans});break}
 case 13:{h=F(nz(-11,11),pick([1,2,2]));d=subF(sq(h),F(nz(-12,-1)));let a=ref.finalOnly?1:pick([1,1,1,2,3]),A=complete(a,h,d),isAdd=I(0,1)===0,p=negF(h),val=isAdd?addF(p,d):subF(d,p),rel=isAdd?'p + q':'q − p';set('다음 식을 (x + p)² = q로 나타낼 때 '+rel+'의 값을 구하세요.',A.formula,[num(rel+' =',val)],[...A.steps,step('p = '+ftext(p)+', q = '+ftext(d)+'이므로 계산합니다.',eqn(esc(rel),fh(val)))],'완전제곱식의 괄호 안 상수와 우변을 정확히 구하세요.',{kind:'scalar',expected:val});break}
 case 14:{let s=I(2,5),max=I(40,99),j=Math.floor(Math.sqrt(max)),val=2*s*j;set('두 자리 자연수 a, b (b ≤ '+max+')에 대하여 다음 이차방정식이 중근을 가질 때 a의 최댓값을 구하세요.',eqn(poly([[1,X2],[1,'<i>a</i>'+X],[s*s,'<i>b</i>']]),'0'),[num('a의 최댓값',F(val))],[step('중근 조건을 이용합니다.',eqn('(a/2)²',s*s+'b')),step('a² = '+(4*s*s)+'b이므로 a = '+(2*s)+'√b입니다. a가 자연수이려면 √b가 유리수여야 하므로 b는 완전제곱수입니다.'),step('조건을 만족하는 가장 큰 제곱수는 '+j*j+'입니다.',eqn('b',String(j*j))),step('따라서 a의 최댓값을 구합니다.',eqn('a',String(val)))],'a와 b의 관계를 완전제곱식으로 나타낸 뒤 b의 가능한 최댓값을 찾으세요.',{kind:'max',s,max,expected:val});break}
 case 15:{
 if(ref.variant==='reverse'||I(0,1)===0){h=F(nz(-8,8));d=F(pick([2,3,5,6,7,10,11,13,17]));let A=complete(1,h,d),b=A.b,c=A.c;
 q.levelOverride=ref.variant==='reverse'?'추론':'발전';
 set('이차방정식 x² + ax + b = 0의 해가 다음과 같을 때 상수 a와 b를 각각 구하세요.',eqn(X,fh(h)+' ± '+ehtml(sqrtF(d))),[num('a =',b),num('b =',c)],[step('상수항을 이항합니다.',eqn(linear(1,negF(h)),'±'+ehtml(sqrtF(d)))),step('양변을 제곱합니다.',eqn(square(1,negF(h)),fh(d))),step('좌변을 전개하고 우변을 이항합니다.',eqn(P(1,b,c),'0')),step('주어진 방정식의 계수와 비교합니다. a = '+ftext(b)+', b = '+ftext(c)+'입니다.')],'주어진 해를 제곱식으로 바꾸고 전개하여 계수를 비교하세요.',{kind:'quadratic',a:F(1),b,c,roots:rset(h,d),h,d});break}
 let u=nz(-9,9),v=nz(-9,9);if(v===u)v+=2;let C=nz(-8,18),p=F(-(u+v),2),D=addF(F(C-u*v),sq(p)),val=addF(p,D);set('다음 방정식을 (x + p)² = q로 고칠 때 p + q를 구하세요.',eqn('('+linear(1,-u)+')('+linear(1,-v)+')',fh(F(C))),[num('p + q =',val)],[step('좌변을 전개합니다.',eqn(P(1,-u-v,u*v),fh(F(C)))),step('상수항을 이항한 후 양변에 '+ftext(sq(p))+'를 더합니다.',eqn(P(1,-u-v,sq(p)),fh(D))),step('완전제곱식으로 나타냅니다.',eqn(square(1,p),fh(D))),step('p와 q를 더합니다.',eqn('p + q',fh(val)))],'곱의 형태를 먼저 전개한 뒤 완전제곱식을 만드세요.',{kind:'scalar',expected:val});break}
 case 16:{let n0=nz(-3,3),c=pick([1,3,4,5]),dd=I(5,12),k=2*dd-13*n0*n0-(c-2)*n0,val=-n0;const right=poly([[1,'<i>n</i><sup>2</sup>'],[c,'<i>n</i>'],[k,'']]); const left=poly([[2,X2],[4,'<i>m</i>'+X],[-1,'<i>m</i><sup>2</sup>']]);
 let factor='(<i>n</i>'+ (n0<0?'+':'−')+Math.abs(n0)+')('+poly([[13,'<i>n</i>'],[13*n0+c-2,'']])+')';
 set('정수 m, n에 대하여 위쪽 식을 완전제곱식으로 나타내면 아래쪽 식이 됩니다. m + n의 값을 구하세요.',eqn(left,right)+line(eqn('('+X+' − 2<i>n</i>)²',poly([[1,'<i>n</i>'],[dd,'']]))),[num('m + n =',F(val))],[step('양변을 2로 나누고 완전제곱식을 만듭니다.',eqn('('+X+' + <i>m</i>)²',frac('3<i>m</i>² + '+right,2))),step('두 완전제곱식의 괄호 안을 비교하면 m = −2n입니다. 우변도 같아야 합니다.',eqn('3<i>m</i>² + '+right,'2(<i>n</i> + '+dd+')')),step('m = −2n을 대입하고 정리합니다.',eqn(poly([[13,'<i>n</i>²'],[c-2,'<i>n</i>'],[k-2*dd,'']]),'0')),step('인수분해하여 풉니다.',eqn(factor,'0')),step('n은 '+n0+' 또는 '+ftext(F(-(13*n0+c-2),13))+'입니다. 정수 조건을 만족하는 n = '+n0+'이고 m = '+(-2*n0)+'입니다.'),step('따라서 m + n = '+val+'입니다.')],'완전제곱식으로 정리한 뒤 괄호 안과 우변을 각각 비교하세요.',{kind:'integer',n0,c,k,dd,expected:val});break}
 case 17:{let a=pick([4,9,16,25]),hh=nz(-5,6),u=I(1,4),v=I(u+1,u+6),dist=F(I(1,7),pick([1,2,3])),p=mulF(F(a),sq(dist)),z=addF(F((u+v)*hh),mulF(F(v-u),dist));set('다음 이차방정식의 서로 다른 두 근을 α, β (α < β)라 할 때 '+u+'α + '+v+'β = '+ftext(z)+'입니다. 상수 k를 구하세요.',eqn(a+square(1,-hh),'<i>k</i>'),[num('k =',p)],[step('서로 다른 두 실근이 있으므로 k > 0입니다. 양변을 '+a+'로 나눈 후 제곱근을 이용합니다.',eqn(X,fh(F(hh))+' ± '+frac(rad('k'),Math.sqrt(a)))),step('작은 근과 큰 근은 각각 '+ftext(F(hh))+' − √k/'+Math.sqrt(a)+', '+ftext(F(hh))+' + √k/'+Math.sqrt(a)+'입니다.'),step('두 근의 관계식에 대입하여 정리합니다.',eqn(fh(F((u+v)*hh))+' + '+frac((v-u)+rad('k'),Math.sqrt(a)),fh(z))),step('따라서 √k = '+ftext(mulF(F(Math.sqrt(a)),dist))+'이고 k는 다음과 같습니다.',eqn('k',fh(p)))],'작은 근에는 −, 큰 근에는 +를 붙인 다음 주어진 관계식에 대입하세요.',{kind:'relation',a,hh,u,v,dist,z,expected:p});break}
 default:throw Error('unknown topic');
 }
 if(easy)q.levelOverride='개념';
 if(ref.finalOnly&&(q.id===7||q.id===8))q.fields=q.fields.filter(f=>f.kind==='roots');
 return q;
}
function gradeField(f,raw){if(f.kind==='choice')return{valid:raw!==undefined&&raw!=='',ok:raw===f.answer};
 if(!String(raw??'').trim())return{valid:false,ok:false};try{if(f.kind==='roots'){let v=parseRoots(raw);return{valid:true,ok:rootKey(v)===rootKey(f.answer)}}return{valid:true,ok:eq(parseExpr(/\(cm\)$/.test(f.label)?String(raw).trim().replace(/\s*(?:cm|센티미터)$/i,''):raw),f.answer)}}catch(e){return{valid:false,ok:false}}}
const ansText=f=>f.kind==='choice'?f.answer:f.kind==='roots'?rootText(f.answer):exprText(f.answer);
const ansHTML=f=>f.kind==='choice'?esc(f.answer):f.kind==='roots'?rootHTML(f.answer):ehtml(f.answer);


const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TOPICS.filter(t=>t.level!=="발전");
function buildQuestion(id){const q=generate({id,seed:a_seed()});const spec=q.fields.length===1&&q.fields[0].kind==='choice'?a_C(q.fields[0].options.map(a_P),[q.fields[0].options.indexOf(q.fields[0].answer)]):a_I(q.fields.map(f=>f.label),q.fields.map(ansText));return {raw:q,prompt:q.prompt,display:q.formula,hint:q.hint||'문제의 조건을 다시 살펴보세요.',explain:a_steps(q.steps,s=>s.math||""),...spec}}
function checkInput(q,a){try{return !!(q.fields.every((f,i)=>gradeField(f,a[i]).ok))}catch(e){return false}}
function validInput(q,a){try{return q.fields.every((f,i)=>gradeField(f,a[i]).valid);}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
},
"grade3-3-4":()=>{
const Bank=(()=>{

'use strict';
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[ri(0,a.length-1)], nz=(a,b)=>{let x;do{x=ri(a,b)}while(!x);return x}, shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=ri(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=x=>String(x).replace(/-/g,'−');
const m=h=>'<span class="math">'+h+'</span>';
const root=n=>'<span class="rad"><span class="r-glyph">√</span><span class="r-body">'+n+'</span></span>';
const frac=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>';
const row=(...a)=>'<div class="eqrow">'+a.map(m).join('')+'</div>';
const stack=(...a)=>'<div class="eqstack">'+a.join('')+'</div>';
const para=s=>'<p>'+s+'</p>';
const eq=s=>para(m(s));
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('0으로 나눌 수 없습니다.');if(d<0n){n=-n;d=-d}let g=gcd(n,d);n/=g;d/=g;if(abs(n)>10n**24n||d>10n**24n)throw Error('수식의 수가 너무 큽니다.');return [n,d]}
const ra=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), rm=(a,b)=>rat(a[0]*b[0],a[1]*b[1]), rd=(a,b)=>rat(a[0]*b[1],a[1]*b[0]), rn=a=>[-a[0],a[1]];
const R=(n,d=1)=>new Map([[1,rat(n,d)]]);
function clean(a){for(const [k,v] of a)if(!v[0])a.delete(k);if(a.size>24)throw Error('수식이 너무 복잡합니다.');return a}
function add(a,b){let o=new Map(a);for(const [k,v] of b)o.set(k,ra(o.get(k)||rat(0),v));return clean(o)}
const neg=a=>new Map([...a].map(([k,v])=>[k,rn(v)])), sub=(a,b)=>add(a,neg(b));
function squareParts(n){if(!Number.isSafeInteger(n)||n<0||n>1e8)throw Error('근호 안의 수가 너무 큽니다.');if(!n)return [0,1];let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){k*=i;n/=i*i}return [k,n]}
function mul(a,b){let o=new Map();for(const [i,v] of a)for(const [j,w] of b){let [k,d]=squareParts(i*j);o.set(d,ra(o.get(d)||rat(0),rm(rm(v,w),rat(k))))}return clean(o)}
function scale(a,k){return clean(new Map([...a].map(([d,v])=>[d,rm(v,k)])))}
function rationalOnly(a){if(!a.size)return rat(0);if(a.size===1&&a.has(1))return a.get(1);throw Error('유리수인 수식이 필요합니다.')}
function div(a,b){
 if(!b.size)throw Error('0으로 나눌 수 없습니다.');
 if(b.size===1){let [d,v]=[...b][0];return scale(mul(a,new Map([[d,rat(1)]])),rd(rat(1),rm(v,rat(d))))}
 if(b.size===2){let [[d,v],[e,w]]=[...b],conj=new Map([[d,v],[e,rn(w)]]);return scale(mul(a,conj),rd(rat(1),rationalOnly(mul(b,conj))))}
 throw Error('분모는 간단한 수식으로 입력하세요.');
}
function sqrtVal(a){let [n,d]=rationalOnly(a);if(n<0n)throw Error('실수 범위에서 음수의 제곱근은 사용할 수 없습니다.');if(!n)return new Map();let nn=Number(n*d);let [k,r]=squareParts(nn);return new Map([[r,rat(k,d)]])}
function power(a,e){let [n,d]=rationalOnly(e);if(d!==1n||abs(n)>6n)throw Error('지수는 −6부터 6까지의 정수만 입력할 수 있습니다.');if(n===0n&&[...a.values()].every(v=>v[0]===0n))throw Error('0의 0제곱은 정의되지 않습니다.');if(n<0n)return div(R(1),power(a,R(-n)));let p=R(1);for(let i=0n;i<n;i++)p=mul(p,a);return p}
const canon=a=>[...clean(new Map(a))].sort((x,y)=>x[0]-y[0]).map(([d,[n,q]])=>d+':'+n+'/'+q).join('|')||'0';
const explicitSuperscripts=v=>String(v).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g,exp=>'^'+exp.normalize('NFKC'));
function parse(v){
 let normalized=explicitSuperscripts(v).trim().normalize('NFKC');
 if(/[\d.]\s+[\d.]/.test(normalized))throw Error('숫자 사이의 불필요한 공백을 확인하세요.');
 let s=normalized.replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'').replace(/^x=/i,'').replace(/√/g,'sqrt').replace(/²/g,'^2');
 if(!s||s.length>120)throw Error('답을 120자 이내로 입력하세요.');
 let tokens=s.match(/sqrt|(?:\d+(?:\.\d*)?|\.\d+)|[()+\-*/^]/gi)||[];
 if(tokens.join('').toLowerCase()!==s.toLowerCase()||tokens.length>80)throw Error('숫자, 분수, 괄호, √만 사용하세요.');
 tokens=tokens.map(t=>t.toLowerCase());let i=0;
 let at=()=>tokens[i],take=()=>tokens[i++],isNum=t=>t!==undefined&&/^(?:\d|\.)/.test(t), atomStart=t=>isNum(t)||t==='('||t==='sqrt';
 if(tokens.some((t,j)=>j>0&&isNum(t)&&isNum(tokens[j-1])))throw Error('소수점 또는 숫자 사이의 연산 기호를 확인하세요.');
 function atom(){let t=take();if(t==='('){let a=sum();if(take()!==')')throw Error('괄호를 확인하세요.');return a}if(t==='sqrt'){if(at()==='('){take();let a=sum();if(take()!==')')throw Error('근호의 괄호를 확인하세요.');return sqrtVal(a)}if(!isNum(at()))throw Error('√ 뒤에 수 또는 괄호를 입력하세요.');return sqrtVal(atom())}if(!isNum(t))throw Error('수식을 확인하세요.');let [a,b='']=t.split('.');if((a+b).length>12)throw Error('수의 자릿수가 너무 많습니다.');return R(BigInt((a+b)||'0'),10n**BigInt(b.length))}
 function pow(){let a=atom();if(at()==='^'){take();a=power(a,unary())}return a}
 function unary(){if(at()==='+'){take();return unary()}if(at()==='-'){take();return neg(unary())}return pow()}
 function prod(){let a=unary();while(at()==='*'||at()==='/'||atomStart(at())){let op=at();if(op==='*'||op==='/')take();let b=unary();a=op==='/'?div(a,b):mul(a,b)}return a}
 function sum(){let a=prod();while(at()==='+'||at()==='-'){let t=take(),b=prod();a=t==='+'?add(a,b):sub(a,b)}return a}
 let a=sum();if(i!==tokens.length)throw Error('수식 또는 괄호를 확인하세요.');return clean(a)
}
function rationalHTML(n,d=1){let v=rat(n,d);return v[1]===1n?num(v[0]):(v[0]<0n?'−':'')+frac(abs(v[0]),v[1])}
function valHTML(a){
 let list=[...clean(new Map(a))].sort((x,y)=>x[0]-y[0]);if(!list.length)return '0';
 let den=list.reduce((d,[,v])=>d*v[1]/gcd(d,v[1]),1n);
 let h=list.map(([r,[n,d]],i)=>{let k=n*(den/d),a=abs(k);return (k<0n?'−':i?' + ':'')+(k<0n&&i?' ':'')+(r===1?String(a):(a===1n?'':String(a))+root(r))}).join('');
 return den===1n?h:frac(h,den)
}
function valText(a){let list=[...clean(new Map(a))].sort((x,y)=>x[0]-y[0]);if(!list.length)return '0';let den=list.reduce((d,[,v])=>d*v[1]/gcd(d,v[1]),1n);let h=list.map(([r,[n,d]],i)=>{let k=n*(den/d),a=abs(k);return (k<0n?'-':i?'+':'')+(r===1?String(a):(a===1n?'':String(a))+'sqrt('+r+')')}).join('');return den===1n?h:'('+h+')/'+den}
function poly(a,b,c,format=v=>num(v),variable='x'){
 let h='';[[a,variable+'<sup>2</sup>'],[b,variable],[c,'']].forEach(([k,x])=>{if(!k)return;let z=Math.abs(k);h+=(k<0?(h?' − ':'−'):(h?' + ':''))+(x&&z===1?'':format(z))+x});return h||'0'
}
function polyFrac(a,b,c,d){let h='';[[a,'x<sup>2</sup>'],[b,'x'],[c,'']].forEach(([k,x])=>{if(!k)return;let z=Math.abs(k);h+=(k<0?(h?' − ':'−'):(h?' + ':''))+(x&&z===d?'':rationalHTML(z,d))+x});return h||'0'}
const lin=(b,c,v='x')=>poly(0,b,c,undefined,v);
const eqn=(a,b,c)=>poly(a,b,c)+' = 0';
const bracket=x=>x<0?'('+num(x)+')':num(x);
function qRoots(a,b,c){let D=b*b-4*a*c;if(a===0||D<0)throw Error('invalid generated coefficients');let d=sqrtVal(R(D));let x1=div(add(R(-b),d),R(2*a)),x2=div(sub(R(-b),d),R(2*a));return D===0?[x1]:[x1,x2]}
function formulaHTML(){return 'x = '+frac('−b ± '+root('b<sup>2</sup> − 4ac'),'2a')}
function formulaPlug(a,b,c){let D=b*b-4*a*c;return 'x = '+frac('−'+bracket(b)+' ± '+root(bracket(b)+'<sup>2</sup> − 4 × '+bracket(a)+' × '+bracket(c)), '2 × '+bracket(a))+' = '+frac(num(-b)+' ± '+root(D),num(2*a))}
function rootAnswer(xs){return xs.map(valHTML).join(' 또는 ')}
function coeffLine(a,b,c){return 'a = '+num(a)+', b = '+num(b)+', c = '+num(c)}
function solution(a,b,c,pre=''){
 let xs=qRoots(a,b,c);
 return pre+para('일반형에서 계수를 확인합니다.')+eq(coeffLine(a,b,c))+para('근의 공식에 대입합니다.')+eq(formulaPlug(a,b,c))+para(b*b-4*a*c===0?'근호 안이 0이므로 두 값이 같아 중근입니다.':'근호와 분수를 간단히 정리합니다.')+eq('x = '+rootAnswer(xs))
}
const TYPES=[
['basic','계수와 부호 확인','a, b, c를 부호까지 확인'],
['basic','이차항의 계수가 1인 방정식','근의 공식에 직접 대입'],
['basic','이차항의 계수가 1이 아닌 방정식','분모 2a에 유의'],
['basic','일반형으로 정리하여 풀기','이항하고 동류항을 정리'],
['basic','근호 정리와 완전제곱식','공식 유도 및 제곱근의 성질'],
['basic','중근 구하기','근호 안이 0인 경우'],
['middle','분수 계수의 이차방정식','양변에 공통 분모를 곱하기'],
['middle','소수 계수의 이차방정식','정수 계수로 바꾸기'],
['middle','양변에 분수식이 있는 방정식','분모 제거 후 이항'],
['middle','같은 일차식이 반복되는 방정식','임시 문자로 묶어 보기'],
['middle','주어진 근으로 상수 구하기','주어진 해를 대입'],
['middle','중근 조건과 근의 표현','공식에서 근호 안을 비교'],
['middle','주어진 근으로 방정식 만들기','인수분해와 전개'],
['advanced','무리수 계수의 이차방정식','제곱근 계산과 근의 공식'],
['advanced','무리수인 근의 범위','제곱근의 대소 관계 활용'],
['advanced','시간과 높이','상황에 맞는 시간 선택'],
['advanced','도형의 넓이','길이의 조건과 넓이 식'],
['advanced','직육면체의 부피','상자의 길이 조건 확인'],
['advanced','연속하는 수와 날짜','수량 관계와 자연수 조건'],
['advanced','도형과 좌표의 활용','피타고라스 정리와 좌표 활용']
].map((v,i)=>({id:i+1,level:v[0],name:v[1],desc:v[2]}));
const META={basic:{name:'기초',count:20,desc:'계수 확인부터 근의 공식의 정확한 대입까지 연습합니다.'},middle:{name:'기본',count:20,desc:'분수·소수·복잡한 식과 주어진 조건을 이용합니다.'},advanced:{name:'발전',count:10,desc:'무리수와 다양한 상황에 근의 공식을 활용합니다.'}};
function qData(id,prompt,display,vals,labels,hints,explanation,mode='ordered',audit={}){
 let t=TYPES[id-1];return {...t,prompt,display,answer:vals.map(canon),answerText:vals.map(valText),answerHTML:vals.map(valHTML),labels,hints,explanation,mode,audit}
}
function rootQ(id,a,b,c,prompt,display,pre='',hints=null){
 let xs=qRoots(a,b,c);return qData(id,prompt,display,xs,xs.length===1?['중근 x']:['근 1','근 2'],hints||['일반형 ax² + bx + c = 0에서 계수를 확인하세요.',m(coeffLine(a,b,c))+'입니다.', '근의 공식 '+m(formulaHTML())+'에 대입하세요.'],solution(a,b,c,pre),xs.length===2?'roots':'ordered',{a,b,c,kind:'quadratic'})
}
function general(a=ri(1,5),even=false,nonSquare=false){let b,c,D;do{b=even?2*ri(-5,5):ri(-10,10);c=ri(-12,10);D=b*b-4*a*c}while(D<=0||nonSquare&&Number.isInteger(Math.sqrt(D)));return [a,b,c]}
const solvePrompt='근의 공식을 이용하여 다음 이차방정식을 푸세요.';
function generate(id){
 let a,b,c,D,r,s,k,h,p,q,f,ys,xs;
 switch(id){
 case 1:
  a=nz(-5,5);b=ri(-9,9);c=-Math.sign(a)*ri(0,10);if(!b&&!c)c=-Math.sign(a)*2;
  return qData(id,'다음 식을 ax² + bx + c = 0과 비교하여 a, b, c의 값을 구하세요.',row(eqn(a,b,c)),[R(a),R(b),R(c)],['a','b','c'],['일반형 ax² + bx + c = 0과 비교하세요.','x²의 계수, x의 계수, 상수항을 부호까지 확인하세요.'],para('x²의 계수는 '+num(a)+', x의 계수는 '+num(b)+', 상수항은 '+num(c)+'입니다.')+eq(coeffLine(a,b,c)),'ordered',{a,b,c,kind:'coeff'});
 case 2: [a,b,c]=general(1,false,true);return rootQ(id,a,b,c,solvePrompt,row(eqn(a,b,c)));
 case 3: [a,b,c]=general(ri(2,6));if(ri(0,2)===0){a=-a;b=-b;c=-c}return rootQ(id,a,b,c,solvePrompt,row(eqn(a,b,c)));
 case 4:
  [a,b,c]=general(ri(1,5));p=nz(-6,6);q=nz(-7,7);
  if(ri(0,1)===0){let right=lin(a*q+p-b,p*q-c);
   return rootQ(id,a,b,c,solvePrompt,row('('+lin(a,p)+')('+lin(1,q)+') = '+right),para('좌변을 전개한 다음 우변의 항을 이항합니다.')+eq(poly(a,a*q+p,p*q)+' = '+right)+eq(eqn(a,b,c)),['좌변의 두 일차식을 곱하세요.',m(eqn(a,b,c))+'으로 정리됩니다.','근의 공식에 대입하세요.']);
  }
  return rootQ(id,a,b,c,solvePrompt,row(poly(a,b+p,c+q)+' = ',lin(p,q)),para('우변의 모든 항을 좌변으로 이항하여 정리합니다.')+eq(eqn(a,b,c)),['우변의 항을 모두 좌변으로 이항하세요.',m(eqn(a,b,c))+'으로 정리됩니다.','근의 공식에 대입하세요.']);
 case 5:
  if(ri(0,2)===0){
   [a,b,c]=general(ri(2,5));let A=rat(b,2*a),B=rat(b*b-4*a*c,4*a*a);
   return qData(id,'다음 이차방정식을 완전제곱식 (x+A)² = B 꼴로 정리할 때 A, B를 구하시오.',row(eqn(a,b,c)),[R(A[0],A[1]),R(B[0],B[1])],['A','B'],['양변을 x²의 계수 '+a+'로 나누세요.','x의 계수의 절반을 제곱하여 양변에 더하세요.'],para('양변을 '+a+'로 나누고 상수항을 이항합니다.')+eq('x<sup>2</sup> '+(b<0?'− ':'+ ')+rationalHTML(Math.abs(b),a)+'x = '+rationalHTML(-c,a))+para('양변에 x의 계수 절반의 제곱을 더하면')+eq('(x '+(b<0?'− ':'+ ')+rationalHTML(Math.abs(b),2*a)+')<sup>2</sup> = '+rationalHTML(B[0],B[1]))+eq('A = '+rationalHTML(A[0],A[1])+', B = '+rationalHTML(B[0],B[1])),'ordered',{kind:'completeSquare',a,b,c});
  }
  a=ri(1,4);b=2*nz(-5,5);c=-ri(1,10);
  return rootQ(id,a,b,c,'근의 공식을 이용하여 풀고 근호와 분수를 간단히 정리하시오.',row(eqn(a,b,c)),para('x의 계수가 짝수이면 일반 공식의 분자와 분모에서 2를 묶어 간단히 정리할 수도 있습니다.'));
 case 6:
  a=ri(1,4);r=nz(-7,7);b=-2*a*r;c=a*r*r;
  return rootQ(id,a,b,c,'근의 공식을 이용하여 다음 방정식의 중근을 구하시오.',row(eqn(a,b,c)));
 case 7:
  [a,b,c]=general(ri(1,5));k=pick([3,4,5,6,8,9]);if(a%k===0&&b%k===0&&c%k===0)k=11;
  return rootQ(id,a,b,c,solvePrompt,row(polyFrac(a,b,c,k)+' = 0'),para('양변에 '+k+'을(를) 곱하여 분모를 없앱니다.')+eq(eqn(a,b,c)),['계수의 분모를 공통으로 없애세요.','양변에 '+k+'을(를) 곱하면 '+m(eqn(a,b,c))+'입니다.','정리된 식에 근의 공식을 적용하세요.']);
 case 8:
  [a,b,c]=general(ri(1,9));k=pick([10,100]);
  return rootQ(id,a,b,c,solvePrompt,row(poly(a/k,b/k,c/k)+' = 0'),para('양변에 '+k+'을(를) 곱하면 정수 계수의 방정식이 됩니다.')+eq(eqn(a,b,c)),['소수의 자릿수를 확인하세요.','양변에 '+k+'을(를) 곱하세요.','정리된 식에 근의 공식을 적용하세요.']);
 case 9:
  [a,b,c]=general(ri(1,5));p=nz(-5,5);q=nz(-6,6);
  return rootQ(id,a,b,c,solvePrompt,row(frac(poly(a,b+2*p,c+2*q),6)+' = '+frac(lin(p,q),3)),para('양변에 6을 곱합니다.')+eq(poly(a,b+2*p,c+2*q)+' = 2('+lin(p,q)+')')+para('이항하여 정리합니다.')+eq(eqn(a,b,c)),['양변에 6을 곱해 분모를 제거하세요.','우변을 전개하고 이항하면 '+m(eqn(a,b,c))+'입니다.','근의 공식에 대입하세요.']);
 case 10:
  [a,b,c]=general(ri(1,3));h=nz(-5,5);let u='('+lin(1,h)+')';
  xs=qRoots(a,b,c).map(y=>sub(y,R(h)));
  return qData(id,solvePrompt,row(poly(a,b,c,undefined,u)+' = 0'),xs,['근 1','근 2'],['반복되는 '+m(u)+'을(를) y로 놓으세요.',m(poly(a,b,c,undefined,'y')+' = 0')+'을(를) 풀어 보세요.','y = '+m(lin(1,h))+'이므로 x = '+m(lin(1,-h,'y'))+'입니다.'],para(m('y = '+lin(1,h))+'로 놓으면')+eq(poly(a,b,c,undefined,'y')+' = 0')+eq('y = '+frac(num(-b)+' ± '+root(b*b-4*a*c),2*a))+para('구한 y 값에서 '+num(h)+'을(를) 빼면 x 값을 구할 수 있습니다.')+eq('x = '+rootAnswer(xs)),'roots',{kind:'quadratic',a,b:b+2*a*h,c:a*h*h+b*h+c});
 case 11:
  a=ri(1,5);b=nz(-9,9);r=nz(-6,6);k=-a*r*r-b*r;
  return qData(id,'다음 방정식의 한 근이 '+m('x = '+num(r))+'일 때, 상수 k의 값을 구하시오.',row(poly(a,b,0)+' + k = 0'),[R(k)],['k'],['주어진 해를 원래 식에 대입하세요.',m(a+' × '+bracket(r)+'<sup>2</sup> '+(b<0?'−':' + ')+Math.abs(b)+' × '+bracket(r)+' + k = 0')+'으로 정리하세요.'],para('주어진 해를 대입합니다.')+eq(a+' × '+bracket(r)+'<sup>2</sup> '+(b<0?'−':' + ')+Math.abs(b)+' × '+bracket(r)+' + k = 0')+eq(num(-k)+' + k = 0')+eq('k = '+num(k)),'ordered',{kind:'constant',a,b,r,k});
 case 12:
  if(ri(0,1)===0){a=ri(1,4);r=nz(-6,6);b=-2*a*r;k=a*r*r;
   return qData(id,'다음 이차방정식이 중근을 가질 때 상수 k의 값을 구하시오.',row(poly(a,b,0)+' + k = 0'),[R(k)],['k'],['근의 공식에서 두 값이 같으려면 근호 안의 값이 0이 되어야 합니다.',m(b*b+' − '+4*a+'k = 0')+'을(를) 푸세요.'],para('근의 공식의 ± 뒤에 있는 제곱근이 0이어야 중근을 갖습니다.')+eq(b*b+' − '+4*a+'k = 0')+eq('k = '+rationalHTML(b*b,4*a)),'ordered',{kind:'doubleConst',a,b,k});
  }else{
   a=1;b=2*nz(-6,6);k=-ri(1,12);let p=-b/2;D=p*p-k;
   return qData(id,'다음 방정식의 근이 '+m('x = '+num(p)+' ± '+root(D))+'일 때 상수 k의 값을 구하시오.',row(poly(a,b,0)+' + k = 0'),[R(k)],['k'],['근의 공식을 적용하고 분자와 분모를 2로 정리하세요.',m('x = '+num(p)+' ± '+root(p*p+' − k'))+'와 주어진 근을 비교하세요.'],para('근의 공식에 대입하여 간단히 정리하면')+eq('x = '+num(p)+' ± '+root(p*p+' − k'))+para('근호 안의 값이 같아야 하므로')+eq(p*p+' − k = '+D)+eq('k = '+num(k)),'ordered',{kind:'constantFormula',a,b,k,D});
  }
 case 13:
  r=nz(-8,8);s=ri(-8,8);if(ri(0,3)===0)s=r;
  let fac=t=>t===0?'x':'(x '+(t>0?'− '+t:'+ '+Math.abs(t))+')';
  return qData(id,'주어진 두 근을 갖고 이차항의 계수가 1인 방정식을 x² + bx + c = 0 꼴로 나타낼 때 b와 c를 구하시오.',row('근: '+num(r)+(r===s?' (중근)':', '+num(s))),[R(-r-s),R(r*s)],['b','c'],['각 근을 0으로 만드는 일차식을 생각하세요.',m(fac(r)+' × '+fac(s)+' = 0')+'을(를) 전개하세요.'],para('두 근을 각각 0으로 만드는 인수를 곱합니다.')+eq(fac(r)+fac(s)+' = 0')+eq(eqn(1,-r-s,r*s)) + eq('b = '+num(-r-s)+', c = '+num(r*s)),'ordered',{kind:'construct',r,s});
 case 14:
  a=ri(1,2);s=pick([-2,-1,1,2]);k=pick([2,3,5,6]);c=-ri(1,5);D=s*s*k-4*a*c;
  let B=scale(sqrtVal(R(k)),rat(s)),A=neg(B),dr=sqrtVal(R(D));
  xs=[div(add(A,dr),R(2*a)),div(sub(A,dr),R(2*a))];
  let bh=(s<0?'− ': ' + ')+(Math.abs(s)===1?'':Math.abs(s))+root(k)+'x';
  return qData(id,solvePrompt,row((a===1?'':a)+'x<sup>2</sup>'+bh+' − '+Math.abs(c)+' = 0'),xs,['근 1','근 2'],['b에 무리수가 들어 있어도 근의 공식은 그대로 적용합니다.',m('b<sup>2</sup> = '+s*s*k)+ '입니다.','근호와 분수를 간단히 정리하세요.'],para('계수는 '+m('a = '+a+', b = '+valHTML(B)+', c = '+num(c))+'입니다.')+eq('b<sup>2</sup> = '+s*s*k)+eq('x = '+frac(valHTML(A)+' ± '+root(D),2*a))+eq('x = '+rootAnswer(xs)),'roots',{kind:'irrational',a,b:s,bRad:k,c});
 case 15:
  do {h=ri(0,5);k=ri(h*h+1,65);p=Math.floor(Math.sqrt(k));}while(p*p===k);
  a=1;b=2*h;c=h*h-k;r=p-h;
  return qData(id,'다음 방정식의 양수인 근을 α라 할 때, n < α < n+1을 만족하는 정수 n을 구하시오.',row(eqn(a,b,c)),[R(r)],['n'],['근의 공식을 이용해 양수인 근을 구하세요.',m('α = '+num(-h)+' + '+root(k))+'입니다.',m(p+' &lt; '+root(k)+' &lt; '+(p+1))+'를 이용하세요.'],solution(a,b,c)+para('양수인 근은 '+m('α = '+num(-h)+' + '+root(k))+'입니다.')+eq(p*p+' &lt; '+k+' &lt; '+(p+1)*(p+1))+eq(p+' &lt; '+root(k)+' &lt; '+(p+1))+eq(r+' &lt; α &lt; '+(r+1))+eq('n = '+r),'ordered',{kind:'range',a,b,c,r});
 case 16:
  if(ri(0,2)===0){
   r=ri(1,5);s=ri(r+2,r+8);a=-ri(1,3);b=-a*(r+s);let H=-a*r*s;c=-H;
   return qData(id,'지면에서 위로 던진 공의 t초 후 높이(m)가 아래 식과 같다. 공이 올라가는 중 높이가 '+H+'m가 되는 시간(초)을 구하시오.',row('h = '+poly(a,b,0,undefined,'t')),[R(r)],['시간 (초)'],['높이 h를 '+H+'로 놓으세요.','이차방정식의 두 양수 근을 구하세요.','올라가면서 처음 그 높이에 도달하는 때는 작은 시간입니다.'],para('높이가 '+H+'m인 시점의 방정식을 세웁니다.')+eq(poly(a,b,c,undefined,'t')+' = 0')+solution(a,b,c).replaceAll('x = ','t = ')+para('두 시점 중 먼저 도달하는 때가 올라가는 중이므로 '+r+'초입니다.'),'ordered',{kind:'height',a,b,c,r,s,H});
  }
  r=ri(3,12);s=ri(0,r-1);a=-ri(1,4);b=-a*(r-s);c=-a*r*s;
  return qData(id,'공을 위로 던졌을 때 t초 후의 높이(m)가 아래 식과 같다. 공을 던진 뒤 처음 지면에 닿는 시간(초)을 구하시오.',row('h = '+poly(a,b,c,undefined,'t')),[R(r)],['시간 (초)'],['지면에서는 높이 h = 0입니다.','높이 식을 0으로 놓고 근을 구하세요.','던진 뒤의 시간은 t > 0이어야 합니다.'],para('높이가 0인 시점의 방정식을 세웁니다.')+eq(poly(a,b,c,undefined,'t')+' = 0')+solution(a,b,c).replaceAll('x = ','t = ').replace('일반형에서','일반형에서')+para('t > 0인 근만 상황에 맞으므로 '+r+'초입니다. 실제 높이 식에 t = '+r+'을 대입하면 0m입니다.') ,'ordered',{kind:'time',a,b,c,r});
 case 17:
  if(ri(0,2)===0){r=ri(5,11);s=ri(2,r-1);let L=r+s,area=r*r+s*s;
   return qData(id,'길이가 '+L+'cm인 끈을 두 부분으로 나누어 각각의 길이를 한 변으로 하는 정사각형을 그렸다. 두 정사각형의 넓이 합이 '+area+'cm²일 때 긴 부분의 길이(cm)를 구하시오.',row('x + ('+L+' − x) = '+L),[R(r)],['긴 부분 (cm)'],['긴 부분을 x cm라고 하면 다른 부분은 ('+L+'−x) cm입니다.','넓이의 식은 '+m('x<sup>2</sup> + ('+L+' − x)<sup>2</sup> = '+area)+'입니다.','두 해 중 '+m(frac(L,2))+'보다 큰 값을 고르세요.'],para('긴 부분을 x cm로 놓고 두 넓이의 합을 이용합니다.')+eq('x<sup>2</sup> + ('+L+' − x)<sup>2</sup> = '+area)+eq(eqn(1,-L,r*s))+solution(1,-L,r*s)+para('긴 부분이므로 '+r+'cm입니다. 확인: '+r+'² + '+s+'² = '+area+'.'),'ordered',{kind:'twoSquares',a:1,b:-L,c:r*s,r,s,L,area});
  }
  k=ri(1,3);h=ri(2,7);r=ri(2*k+3,2*k+12);let area=(r-2*k)*(r+h-2*k);
  b=h-4*k;c=4*k*k-2*k*h-area;
  return qData(id,'직사각형 마당의 가로는 세로보다 '+h+'m 길다. 마당 안쪽 네 변을 따라 폭 '+k+'m의 길을 만들었더니 남은 중앙 직사각형의 넓이가 '+area+'m²이다. 마당의 세로 길이(m)를 구하시오.',diagramRect('마당','길 '+k+'m'),[R(r)],['세로 (m)'],['세로를 x m로 놓으면 가로는 (x+'+h+') m입니다.','중앙의 두 변은 '+m('('+lin(1,-2*k)+'), ('+lin(1,h-2*k)+')')+'입니다.','넓이의 식을 세우고 x > '+2*k+'인 해를 고르세요.'],para('세로를 x m로 놓으면 길을 제외한 중앙의 세로는 '+m(lin(1,-2*k))+'m, 가로는 '+m(lin(1,h-2*k))+'m입니다.')+eq('('+lin(1,-2*k)+')('+lin(1,h-2*k)+') = '+area)+eq(eqn(1,b,c))+solution(1,b,c)+para('x > '+2*k+'인 해만 적절하므로 '+r+'m입니다. 확인: '+(r-2*k)+' × '+(r+h-2*k)+' = '+area+'m².'),'ordered',{kind:'area',a:1,b,c,r,k,h,area});
 case 18:
  k=ri(1,4);h=pick([0,0,2,3,4,5,6]);r=ri(2*k+3,2*k+12);let volume=k*(r-2*k)*(r+h-2*k);
  b=h-4*k;c=4*k*k-2*k*h-volume/k;
  return qData(id,(h===0?'정사각형 종이의 네 귀퉁이에서 한 변이 ':'가로가 세로보다 '+h+'cm 긴 직사각형 종이의 네 귀퉁이에서 한 변이 ')+k+'cm인 정사각형을 잘라낸 뒤 접어 뚜껑 없는 상자를 만들었다. 부피가 '+volume+'cm³일 때, 원래 종이의 세로(cm)를 구하시오.',diagramBox(k),[R(r)],['세로 (cm)'],['종이의 세로를 x cm라 하세요.','상자의 높이는 '+k+'cm, 바닥의 두 변은 '+m('('+lin(1,-2*k)+'), ('+lin(1,h-2*k)+')')+'입니다.','부피 식을 세우고 x > '+2*k+'인 해만 남기세요.'],para('잘라낸 상자의 높이는 '+k+'cm입니다.')+eq(k+'('+lin(1,-2*k)+')('+lin(1,h-2*k)+') = '+volume)+eq(eqn(1,b,c))+solution(1,b,c)+para('x > '+2*k+'인 해만 적절하므로 '+r+'cm입니다. 확인: '+k+' × '+(r-2*k)+' × '+(r+h-2*k)+' = '+volume+'cm³.'),'ordered',{kind:'volume',a:1,b,c,r,k,h,volume});
 case 19:
  let variant=ri(0,2);
  if(variant===0){r=ri(3,15);s=r+1;let total=r*r+s*s;
   return qData(id,'연속하는 두 자연수의 제곱의 합이 '+total+'일 때, 큰 자연수를 구하시오.', '',[R(s)],['큰 자연수'],['작은 자연수를 x라 놓으면 큰 수는 x+1입니다.','x² + (x+1)² = '+total+'을(를) 세우세요.','자연수인 해를 선택하세요.'],para('작은 자연수를 x라 놓습니다.')+eq('x<sup>2</sup> + (x + 1)<sup>2</sup> = '+total)+eq(eqn(1,1,-r*s))+solution(1,1,-r*s)+para('작은 수가 '+r+'이므로 큰 수는 '+s+'입니다. '+r+'² + '+s+'² = '+total+'으로 확인합니다.'),'ordered',{kind:'consecutive',a:1,b:1,c:-r*s,r,s,total});
  }else if(variant===1){r=2*ri(2,12);s=r+2;let product=r*s;
   return qData(id,'연속하는 두 양의 짝수의 곱이 '+product+'일 때 작은 짝수를 구하시오.','',[R(r)],['작은 짝수'],['작은 짝수를 x라 놓으면 큰 수는 x+2입니다.','x(x+2) = '+product+'를 세우세요.','양의 짝수인 해를 선택하세요.'],para('작은 짝수를 x라 놓습니다.')+eq('x(x + 2) = '+product)+eq(eqn(1,2,-product))+solution(1,2,-product)+para('양의 짝수인 '+r+'이 답입니다. '+r+' × '+s+' = '+product+'입니다.'),'ordered',{kind:'even',a:1,b:2,c:-product,r,s,product});
  }else{r=ri(2,15);h=ri(3,10);s=r+h;let product=r*s;
   return qData(id,'같은 달의 두 날짜가 '+h+'일 차이 나고, 날짜의 수를 곱하면 '+product+'가 된다. 앞 날짜와 뒤 날짜를 각각 구하시오.','',[R(r),R(s)],['앞 날짜 (일)','뒤 날짜 (일)'],['앞 날짜를 x라 놓으면 뒤 날짜는 x+'+h+'입니다.','x(x+'+h+') = '+product+'를 세우세요.','날짜는 양의 정수이고 한 달의 범위 안이어야 합니다.'],para('앞 날짜를 x일로 놓습니다.')+eq('x(x + '+h+') = '+product)+eq(eqn(1,h,-product))+solution(1,h,-product)+para('날짜 조건에 맞는 해는 '+r+'일입니다. 뒤 날짜는 '+s+'일이고, 두 날짜의 곱도 맞습니다.'),'ordered',{kind:'date',a:1,b:h,c:-product,r,s,product});
  }
 case 20:
  if(ri(0,2)!==0){
   let ratios=pick([[2,1],[3,2],[4,3],[5,2]]);let [w,z]=ratios,L=ri(8,24),D=w*w+z*z;
   let ans=div(R(w*L),sqrtVal(R(D)));
   return qData(id,'직사각형의 가로와 세로 길이의 비가 '+w+' : '+z+'이고 대각선 길이는 '+L+'cm이다. 가로 길이(cm)를 구하시오.',diagramDiagonal(w,z,L),[ans],['가로 (cm)'],['가로를 '+w+'x, 세로를 '+z+'x로 놓으세요.','피타고라스 정리에 의해 '+m(D+'x<sup>2</sup> = '+L*L)+'입니다.','x > 0인 해를 구하고 가로 길이를 계산하세요.'],para('가로 '+w+'x, 세로 '+z+'x라 놓고 피타고라스 정리를 적용합니다.')+eq('('+w+'x)<sup>2</sup> + ('+z+'x)<sup>2</sup> = '+L*L)+eq(D+'x<sup>2</sup> = '+L*L)+eq('x = '+valHTML(div(R(L),sqrtVal(R(D)))))+para('가로 길이는 '+w+'x이므로')+eq(valHTML(ans)+'cm')+para('양수이고 주어진 비와 대각선 길이를 만족합니다.'),'ordered',{kind:'diagonal',w,z,L,D});
  }
  r=ri(1,6);do{s=ri(2,9)}while(r===s);
  a=2*ri(1,3);b=a*(r+s);let ar=a*r*s/2;xs=[R(r),R(b-a*r),R(s),R(b-a*s)];
  return qData(id,'제1사분면의 직선 위 점 P에서 x축에 내린 수선의 발을 Q라 하자. 원점을 O라 할 때 삼각형 OPQ의 넓이가 '+ar+'이다. 가능한 점 P의 좌표를 모두 구하시오.',row('y = '+lin(-a,b)),xs,['점 1의 x','점 1의 y','점 2의 x','점 2의 y'],['P(x, y)에서 밑변 OQ의 길이는 x, 높이 PQ는 y입니다.',m(frac('1','2')+'x('+lin(-a,b)+') = '+ar)+'을(를) 세우세요.','구한 두 x 값 각각을 직선의 식에 대입하세요.'],para('P의 x좌표가 x이면 y좌표는 '+m(lin(-a,b))+'입니다.')+eq(frac('1','2')+'x('+lin(-a,b)+') = '+ar)+eq(eqn(1,-r-s,r*s))+solution(1,-r-s,r*s)+para('각 x 값을 직선에 대입합니다.')+eq('P('+r+', '+(b-a*r)+') 또는 P('+s+', '+(b-a*s)+')')+para('두 점 모두 제1사분면에 있습니다.'),'pairs',{kind:'coordinates',a,b,r,s,area:ar});
 default:throw Error('unknown type')
 }
}
function diagramRect(label,edge){return '<div class="shape-demo"><div class="border-demo"><span>'+label+' 중앙</span></div><small>바깥 둘레 안쪽: '+edge+' (개략도)</small></div>'}
function diagramBox(k){return '<div class="shape-demo"><div class="paper-demo"><i></i><i></i><i></i><i></i><span>접어 올릴 바닥</span></div><small>네 귀퉁이 '+k+'cm 정사각형을 잘라냅니다. (개략도)</small></div>'}
function diagramDiagonal(w,z,L){return '<div class="shape-demo"><div class="diagonal-demo"><span>'+L+'cm</span></div><small>가로 : 세로 = '+w+' : '+z+' (개략도)</small></div>'}
function diagramThree(){return '<div class="shape-demo"><div class="three-demo"><span></span><span></span><span></span></div><small>같은 너비의 직사각형 3개 (개략도)</small></div>'}
// Read expression structure for feedback without changing the exact grader.
function stripOuterParens(s){
 while(s.startsWith('(')&&s.endsWith(')')){
  let depth=0,end=-1;
  for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')'&&--depth===0){end=i;break}}
  if(end!==s.length-1)break;s=s.slice(1,-1);
 }
 return s;
}
function topLevelPositions(s,match){
 let depth=0,positions=[];
 for(let i=0;i<s.length;i++){let ch=s[i];if(ch==='(')depth++;else if(ch===')')depth--;else if(depth===0&&match(ch,i,s))positions.push(i)}
 return positions;
}
function structuredSimplification(s,depth=0){
 if(!s||depth>12)return false;
 s=stripOuterParens(s);
 let signs=topLevelPositions(s,(ch,i,t)=>i>0&&/[+-]/.test(ch)&&!/[+\-*/^(]/.test(t[i-1]));
 if(signs.length){
  let starts=[0,...signs],ends=[...signs,s.length],seen=new Set();
  for(let i=0;i<starts.length;i++){
   let term=s.slice(starts[i],ends[i]),v=parse(term);
   // Unlike radical terms stay separate; repeated square-free radicands can be combined.
   for(let [d,[n]] of v){if(d!==1&&n!==0n){if(seen.has(d))return true;seen.add(d)}}
   if(structuredSimplification(term,depth+1))return true;
  }
  return false;
 }
 let divisions=topLevelPositions(s,ch=>ch==='/');
 if(divisions.length===1){
  let i=divisions[0],numerator=s.slice(0,i),denominator=stripOuterParens(s.slice(i+1));
  // Recognize optional parentheses around an integer denominator.
  if(/^[+-]?\d+$/.test(denominator)){
   let d=BigInt(denominator),v=parse(s);
   let reduced=[...v.values()].reduce((a,[,b])=>a*b/gcd(a,b),1n);
   if(d<0n||abs(d)===1n||(abs(d)>reduced&&abs(d)%reduced===0n))return true;
  }
  if(structuredSimplification(numerator,depth+1)||structuredSimplification(denominator,depth+1))return true;
 }
 // Examine grouped expressions, e.g. (√3+√3)/5 or -(√3+√3).
 let level=0,start=-1;
 for(let i=0;i<s.length;i++){
  if(s[i]==='('){if(level===0)start=i+1;level++}
  else if(s[i]===')'&&--level===0&&start>=0){
   if(structuredSimplification(s.slice(start,i),depth+1))return true;
  }
 }
 return false;
}
function needsSimplification(value){
 let s=explicitSuperscripts(value).normalize('NFKC').replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/√/g,'sqrt').replace(/\s+/g,'').replace(/^x=/i,'').toLowerCase();
 try{
  for(let match of s.matchAll(/sqrt(?:\(([^()]+)\)|(\d+))/g)){
   let body=match[1]??match[2];
   if(!/^\d+$/.test(body))return true;
   let n=Number(body);if(n<=1||squareParts(n)[0]>1)return true;
  }
  // Simple numeric fractions, including fractions embedded in sums.
  for(let match of s.matchAll(/(?:^|[+\-(*])(?:\(([-+]?\d+)\)|([-+]?\d+))\/(?:\(([-+]?\d+)\)|([-+]?\d+))(?![\d.])/g)){
   let n=BigInt(match[1]??match[2]),d=BigInt(match[3]??match[4]);if(d<0n||abs(d)===1n||gcd(n,d)>1n)return true;
  }
  // A rational denominator common to all terms, e.g. (4+2√3)/6.
  let whole=s.match(/^(?:[-+]?\((.+)\)|([-+]?\d*sqrt(?:\(\d+\)|\d+)))\/([-+]?\d+)$/);
  if(whole){let d=BigInt(whole[3]),v=parse(s),den=[...v.values()].reduce((a,[,b])=>a*b/gcd(a,b),1n);if(d<0n||abs(d)>den&&abs(d)%den===0n||abs(d)===1n)return true}
  // Rationalize a visibly irrational denominator (including a parenthesized sum).
  let denRad=s.match(/\/(sqrt(?:\([^()]+\)|\d+)|\([^()]*sqrt[^()]*\)|\([^()]*sqrt\(\d+\)[^()]*\))$/);
  if(denRad&&[...parse(denRad[1]).keys()].some(k=>k!==1))return true;
  if(structuredSimplification(s))return true;
 }catch(e){/* Optional teaching feedback must not affect grading. */}
 return false
}
function isCorrect(q,values){
 let v=values.map(x=>String(x||'').trim());
 if(q.mode==='roots'&&v.length===2&&v.filter(Boolean).length===1){let s=v.find(Boolean);if(/[±∓]/.test(s)){v=[s.replace(/±/g,'+').replace(/∓/g,'-'),s.replace(/±/g,'-').replace(/∓/g,'+')]}}
 if(v.length!==q.answer.length||v.some(x=>!x))return {valid:false,error:'모든 답을 입력하세요. 서로 다른 두 근은 모두 입력해야 합니다.'};
 try{let keys=v.map(x=>canon(parse(x))),a=q.answer;
  let correct=q.mode==='roots'?[...keys].sort().join(';')===[...a].sort().join(';'):q.mode==='pairs'?(keys.every((x,i)=>x===a[i])||keys.every((x,i)=>x===a[(i+2)%4])):keys.every((x,i)=>x===a[i]);
  return {valid:true,correct,needsSimplification:correct&&v.some(needsSimplification)}
 }catch(e){return {valid:false,error:e.message||'수식의 입력 형식을 확인하세요.'}}
}
function formatAnswer(q){if(q.mode==='pairs')return '('+q.answerHTML[0]+', '+q.answerHTML[1]+') 또는 ('+q.answerHTML[2]+', '+q.answerHTML[3]+')';if(q.mode==='roots')return q.answerHTML.join(' 또는 ');return q.answerHTML.map((a,i)=>esc(q.labels[i])+' = '+a).join(', ')}
// The exercise identity is based on the visible question, not just the answer.
function questionKey(q){
 if(q.audit?.kind==='construct')return q.id+'|construct|'+[q.audit.r,q.audit.s].sort((a,b)=>a-b).join(',');
 return q.id+'|'+q.prompt+'|'+q.display;
}
function generateUnique(id,used){
 for(let j=0;j<4096;j++){let q=generate(id),key=questionKey(q);if(!used.has(key)){used.add(key);return q}}
 throw Error('새 문항을 충분히 만들지 못했습니다. 다시 시작해 주세요.');
}
function build(level,count,type){
 let out=[],ids=type?[type]:TYPES.filter(t=>level==='all'||t.level===level).map(t=>t.id),used=new Set();
 while(out.length<count){for(let id of shuffle(ids)){if(out.length>=count)break;out.push(generateUnique(id,used))}}return out
}

const a_seed=()=>Math.floor(Math.random()*4294967296)>>>0;
const a_P=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−').replace(/sqrt\(([^()]*)\)/g,'√($1)');
const a_Rtxt=r=>r[1]===1?' '+r[0]:r[0]+'/'+r[1];
const a_C=(choices,answers)=>({choices,answers});
const a_I=(labels,expected)=>({labels,expected:expected.map(String)});
const a_steps=(ss,f)=>ss.map((s,i)=>'<p><b>'+(i+1)+'.</b> '+a_P(s.text)+'</p>'+f(s)).join('');

const catalog=TYPES.filter(t=>t.level!=="advanced");
function buildQuestion(id){const q=generate(id);const spec=a_I(q.labels,q.answerText);return {raw:q,prompt:q.prompt,display:q.display,hint:q.hints[0]||'문제의 조건을 다시 살펴보세요.',explain:q.explanation,...spec}}
function checkInput(q,a){try{return !!(isCorrect(q,a).correct===true)}catch(e){return false}}
function validInput(q,a){try{return isCorrect(q,a).valid===true;}catch(e){return false}}
return {catalog:catalog.map(t=>({id:t.id,title:t.title||t.name,example:t.example||t.desc||''})),buildQuestion,checkInput,validInput};

})();

return Bank;
}
  };
  const bankCache=new Map();
  function getBank(id){if(!Object.hasOwn(bankFactories,id))return null;if(!bankCache.has(id))bankCache.set(id,bankFactories[id]());return bankCache.get(id)}

// Shared version-8 backup integrity validation; the same routine is used by the lesson and overview.
// It is intentionally local-only, with no network or account dependency.
function validateLearningState(x,bank,unitId,n,allowActive=true){
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const int=(v,max=100000000)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
 const str=(v,max=250000)=>typeof v==='string'&&v.length<=max;
 const ar=Array.isArray,all=n*2,required=window.Grade3Plan?.[unitId]||Array.from({length:n},(_,i)=>i+1);
 const size=x?.exam?.questions?.length??required.length*2;
 if(size!==all&&size!==required.length*2)return false;
 const ids=Array.from({length:n},(_,i)=>String(i+1));
 const type=v=>Number.isInteger(v)&&v>=1&&v<=n;
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const safeMap=(v,keys)=>obj(v)&&Object.entries(v).every(([k,c])=>keys.includes(k)&&int(c));
 const noteKey=q=>JSON.stringify([q.type,q.prompt,q.expr,q.correct]);
 function decoded(v){if(!str(v,3000)||!v.startsWith('R:'))return null;try{const a=JSON.parse(v.slice(2));return ar(a)&&a.every(s=>str(s,160)&&s.trim())?a:null}catch{return null}}
 function response(q,v){if(q.mode==='choice')return q.choices.includes(v);const a=decoded(v);return !!a&&a.length===q.fields.length}
 function correct(q,v){return response(q,v)&&(q.mode==='choice'?v===q.correct:bank.checkInput(q.raw,decoded(v)))}
 function ready(q,v){return response(q,v)&&(q.mode==='choice'||bank.validInput(q.raw,decoded(v)))}
 function normalize(q,a){
  if(!ar(a)||a.length!==q.fields.length||!a.every(s=>str(s,160)))return null;
  let v=a.map(s=>s.trim());
  if(unitId==='grade3-3-4'&&q.raw?.mode==='roots'&&v.length===2&&v.filter(Boolean).length===1){
   const t=v.find(Boolean);if(/[±∓]/.test(t))v=[t.replace(/±/g,'+').replace(/∓/g,'-'),t.replace(/±/g,'-').replace(/∓/g,'+')];
  }
  return v.every(Boolean)?v:null;
 }
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const plain=s=>esc(s).replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/-/g,'−');
 function question(q){
  if(!obj(q)||!type(q.type)||q.level!==1||!['input','choice'].includes(q.mode)||!str(q.identity)||!['prompt','expr','hint','explain','correct'].every(k=>str(q[k],150000))||!ar(q.fields)||!ar(q.choices))return false;
  if(bank.matches&&!bank.matches(q))return false;
  if(q.key!==undefined&&q.key!==q.identity)return false;
  let identity;try{identity=JSON.parse(q.identity)}catch{return false}
  if(!ar(identity)||identity[0]!==q.type||!str(identity[1],150000)||!str(identity[2],150000)||q.expr!=='H:'+identity[2])return false;
  if(q.mode==='input'){
   if(identity.length!==3||q.prompt!==identity[1]||q.choices.length||!obj(q.raw)||q.fields.length<1||q.fields.length>10||!q.fields.every(s=>str(s,299))||!ar(q.expected)||q.expected.length!==q.fields.length||!q.expected.every(s=>str(s,160)&&s.trim())||!bank.checkInput(q.raw,q.expected))return false;
   return q.correct==='H:'+q.expected.map((s,i)=>'<div>'+esc(q.fields[i])+': '+plain(s)+'</div>').join('');
  }
  if(identity.length!==4||!ar(identity[3])||identity[3].length<2||identity[3].length>12||!identity[3].every(s=>str(s,100000))||new Set(identity[3]).size!==identity[3].length||q.fields.length||q.choices.length<2||q.choices.length>9||!q.choices.every(s=>str(s,99999)&&s.startsWith('H:'))||new Set(q.choices).size!==q.choices.length||!q.choices.includes(q.correct))return false;
  const base=identity[3];
  if(q.prompt===identity[1])return equal(q.choices.slice().sort(),base.map(s=>'H:'+s).sort());
  if(q.prompt!==identity[1]+' (정답 조합을 선택하세요.)')return false;
  // In a multiple-answer item, each combination must consist of distinct choices from its original set.
  const sets=q.choices.map(s=>s.slice(2).split(' <b>·</b> '));
  return sets.every(a=>a.length>=2&&a.length===sets[0].length&&new Set(a).size===a.length&&a.every(s=>base.includes(s)))&&new Set(sets.map(a=>JSON.stringify(a.slice().sort()))).size===sets.length;
 }
 function draft(q,d){return d===undefined||d===null||(q.mode==='input'&&ar(d)&&d.length===q.fields.length&&d.every(s=>str(s,160)))}
 try{
  if(!obj(x)||x.version!==8||x.unitId!==unitId||!obj(x.stats)||!obj(x.notebook)||!validExamRecord(x.examRecord,unitId,all,required.length*2))return false;
  if(!Object.entries(x.stats).every(([k,v])=>ids.includes(k)&&validRoundStat(v)))return false;
  const qualified=(x.exam?.questions?.length===all?ids:required).every(k=>x.stats[k]?.rounds>0&&x.stats[k]?.best>=90);
  if((x.examRecord.attempts>0||x.exam!=null)&&!qualified)return false;
  if(!Object.entries(x.notebook).every(([k,z])=>validNoteMeta(z)&&question(z.q)&&k===noteKey(z.q)&&response(z.q,z.lastSelected)&&!correct(z.q,z.lastSelected)))return false;
  if(!allowActive&&(x.session!=null||x.exam!=null))return false;
  if(x.session!=null){
   const s=x.session;
   if(!obj(s)||!int(s.topic,n+1)||s.topic<1||!int(s.limit,10)||s.limit<1||s.difficulty!==1||s.assessment!==false||!int(s.attempt,s.limit)||!int(s.correct,s.attempt)||typeof s.finished!=='boolean'||s.finished&&(s.attempt!==s.limit||s.selected===null)||s.selected===null&&s.attempt===s.limit||!question(s.q)||!(s.selected===null||response(s.q,s.selected))||!draft(s.q,s.draft)||!safeMap(s.counts,ids)||!safeMap(s.wrong,ids)||!safeMap(s.errors,['calc'])||!ar(s.retry)||!s.retry.every(type)||!ar(s.seen)||!s.seen.every(v=>str(v))||!ar(s.reviewTypes)||!s.reviewTypes.every(type))return false;
   if(s.selected!==null&&(s.attempt===0||correct(s.q,s.selected)&&s.correct===0||!correct(s.q,s.selected)&&s.correct===s.attempt))return false;
   const generated=s.attempt+(s.selected===null?1:0);
   if(Object.values(s.counts).reduce((a,b)=>a+b,0)!==generated||!s.counts[s.q.type]||Object.values(s.wrong).reduce((a,b)=>a+b,0)!==s.attempt-s.correct||Object.values(s.errors).reduce((a,b)=>a+b,0)!==s.attempt-s.correct)return false;
   if(s.hintCount!==undefined&&!int(s.hintCount,s.attempt))return false;
   if(s.notebookReview){
    if(!ar(s.noteIds)||s.noteIds.length!==s.limit||new Set(s.noteIds).size!==s.noteIds.length||!s.noteIds.every(k=>Object.hasOwn(x.notebook,k))||s.currentNoteId!==s.noteIds[generated-1]||s.currentNoteId!==noteKey(s.q)||!int(s.resolvedThisRun,s.attempt))return false;
   }else{
    if(s.limit!==10||!type(s.topic)||s.seen.length!==generated||s.seen[generated-1]!==s.q.identity)return false;
    if(!s.review&&s.q.type!==s.topic)return false;
   }
  }
  if(x.exam!=null){
   const e=x.exam;
   if(!obj(e)||!str(e.id,180)||!e.id||!ar(e.questions)||e.questions.length!==size||!ar(e.answers)||e.answers.length!==size||!int(e.index,size-1)||typeof e.finished!=='boolean'||!int(e.scoreCount,size)||!Number.isFinite(e.startedAt)||e.startedAt<0||!e.questions.every(q=>question(q)&&str(q.id,180)&&q.id)||new Set(e.questions.map(q=>q.id)).size!==size||new Set(e.questions.map(q=>q.identity)).size!==size||!(size===all?ids:required).every(k=>e.questions.filter(q=>q.type===Number(k)).length===2))return false;
   if(!e.answers.every((a,i)=>a===null||response(e.questions[i],a)))return false;
   if(e.drafts!==undefined&&(!ar(e.drafts)||e.drafts.length!==size||!e.drafts.every((d,i)=>draft(e.questions[i],d))))return false;
   if(e.finished){
    if(!Number.isFinite(e.finishedAt)||e.finishedAt<e.startedAt||e.answers.some(a=>a===null)||x.examRecord.attempts<1||(x.examRecord.lastSize??all)!==size||e.scoreCount!==x.examRecord.lastCorrect||e.scoreCount!==e.questions.filter((q,i)=>correct(q,e.answers[i])).length)return false;
   }else{
    if(e.scoreCount!==0||e.finishedAt!=null||!e.answers.every((a,i)=>a===null||ready(e.questions[i],a)))return false;
    if(ar(e.drafts)&&!e.drafts.every((d,i)=>{if(d==null)return true;const q=e.questions[i],v=normalize(q,d);return v&&bank.validInput(q.raw,v)?e.answers[i]==='R:'+JSON.stringify(v):e.answers[i]===null}))return false;
   }
  }
  return true;
 }catch{return false}
}

  function validV8(unit,x){
    try{
      const bank=getBank(unit[4].id);
      return !!bank&&bank.catalog.length===unit[7]&&safeTree(x)&&validateLearningState(x,bank,unit[4].id,unit[7]);
    }catch{return false}
  }


return Object.freeze({valid:validV8,getBank});
})();
