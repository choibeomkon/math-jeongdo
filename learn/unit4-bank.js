'use strict';
window.Major4Bank=Object.freeze([
(()=>{
const TOPICS=[{"id":1,"title":"이차함수 구별하기","example":"예) y=3x²−2x+1"},{"id":2,"title":"이차식으로 정리하기","example":"예) y=x(x+3)"},{"id":3,"title":"함숫값 구하기","example":"예) f(−2)"},{"id":4,"title":"상수의 값 구하기","example":"예) f(2)=9일 때 a"},{"id":5,"title":"넓이와 이차함수","example":"예) 직사각형의 넓이"},{"id":6,"title":"개념 확인 OX","example":"예) 이차항의 계수가 0이면?"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=nonzero(-4,4),b=nonzero(-5,5),c=rand(-5,5),x=rand(-4,4),m=nonzero(-5,5),n=nonzero(-5,5);
 const e='y='+polynomial(a,b,c);
 if(t===1)return eqQ(t,'다음 중 이차함수인 식을 고르세요.', '이차항의 계수가 '+mark(fmt(a))+'이고 상수항이 '+mark(fmt(c))+'인 이차함수',e,['y='+coeff(b,'x')+constant(c),'y='+coeff(a,'x')+'³'+constant(c),'y='+fmt(a)],'정리했을 때 x의 가장 높은 차수가 2인지 확인하세요.',mark(e)+'는 x에 관한 이차식이고 이차항의 계수가 0이 아니므로 이차함수입니다.',{textExpr:true,cause:'concept'});
 if(t===2){const eq='y=x(x'+constant(m)+')'+constant(c);
 return eqQ(t,'다음 식을 정리한 것을 고르세요.',eq,'y='+polynomial(1,m,c),['y='+polynomial(1,-m,c),'y='+polynomial(1,m,c+1),'y='+polynomial(1,m+1,c)],'x를 괄호 안의 각 항에 곱하세요.','분배법칙으로 정리하면 '+mark('y='+polynomial(1,m,c))+'입니다.');}
 if(t===3){const y=a*x*x+b*x+c;return numeric(t,'함숫값을 구하세요.',mark('f(x)='+polynomial(a,b,c))+'에서 '+mark('f('+fmt(x)+')'),y,[a*x+b*x+c,a*x*x-b*x+c,a*x*x+b*x], 'x 대신 주어진 수를 대입하세요.',mark('f('+fmt(x)+')='+fmt(a)+'×('+fmt(x)+')²'+constant(b*x)+constant(c)+'='+fmt(y))+'입니다.',{textExpr:true});}
 if(t===4){const z=nonzero(-3,3),y=a*z*z+c;return numeric(t,'상수 a의 값을 구하세요.',mark('f(x)=ax²'+constant(c))+'에서 '+mark('f('+fmt(z)+')='+fmt(y)) ,a,[y,a*z,-a], 'x값과 함숫값을 대입하여 a에 대한 일차방정식을 세우세요.',mark(fmt(y-c)+'=a×'+fmt(z*z))+'이므로 '+mark('a='+fmt(a))+'입니다.',{textExpr:true});}
 if(t===5){const k=rand(1,8),sign=pick([1,-1]),d=sign*k;const e='가로 '+mark('x')+' cm, 세로 '+mark('x'+constant(d))+' cm인 직사각형 (두 길이는 양수)';
 return eqQ(t,'넓이 y cm²를 x에 관한 식으로 나타내세요.',e,'y='+polynomial(1,d,0),['y='+polynomial(1,-d,0),'y='+polynomial(1,d,1),'y=2x'+constant(d)],'넓이 = 가로 × 세로',mark('y=x(x'+constant(d)+')='+polynomial(1,d,0))+'입니다.',{textExpr:true,cause:'concept'});}
 const yes=rand(0,1)===1,kind=rand(1,3);
 if(kind===1)return oxq(t,mark('y='+coeff(a,'x²')+constant(c))+'은 이차함수'+(yes?'이다.':'가 아니다.'),yes,'이차항의 계수를 확인하세요.','이차항의 계수는 '+mark(fmt(a))+'로 0이 아니므로 이차함수입니다.');
 if(kind===2)return oxq(t,mark('y='+coeff(a,'x²')+'−('+coeff(a,'x²')+')'+constant(b))+'은 이차함수'+(yes?'가 아니다.':'이다.'),yes,'이차항을 정리하세요.','이차항이 서로 없어져 상수함수가 되므로 이차함수가 아닙니다.');
 return oxq(t,mark('y='+polynomial(a,b,c))+'에서 이차항의 계수는 '+mark(fmt(yes?a:a+1))+'이다.',yes,'x² 앞의 수를 확인하세요.','이차항의 계수는 '+mark(fmt(a))+'입니다.');
}


return Object.freeze({unit:1,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"함숫값 구하기","example":"예) y=−x²에서 x=3"},{"id":2,"title":"그래프 위의 점 찾기","example":"예) x²의 그래프 위의 점"},{"id":3,"title":"그래프에서 좌표 읽기","example":"예) 표시된 점 A"},{"id":4,"title":"대칭인 점 찾기","example":"예) y축에 대칭인 점"},{"id":5,"title":"그래프의 성질 OX","example":"예) x가 증가할 때 y는?"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-1,1]),x=nonzero(-4,4),y=a*x*x;
 if(t===1)return valueQuestion(t,a,0,0,rand(-6,6));
 if(t===2){const z=nonzero(-6,6);return question(t,'다음 그래프 위의 점을 고르세요.',form(a)+'에서 x='+fmt(z),pt(z,a*z*z),[pt(z,-a*z*z),pt(z,a*z*z+1),pt(z,a*z),pt(z,a*z*z-1)],'x좌표를 식에 대입해 y좌표를 확인하세요.',mark('x='+fmt(z))+'일 때 '+mark('y='+fmt(a*z*z))+'이므로 '+mark(pt(z,a*z*z))+'은 그래프 위의 점입니다.',{cause:'graph'});}
 if(t===3)return pointRead(t,a,0,0,pick([-4,-3,-2,-1,1,2,3,4]));
 if(t===4)return symmetry(t,a,0,0,nonzero(-5,5));
 return orderOX(t,a,0,0);
}


return Object.freeze({unit:2,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"함숫값 구하기","example":"예) y=2x²에서 x=−2"},{"id":2,"title":"포물선의 모양과 폭","example":"예) |a|와 그래프의 폭"},{"id":3,"title":"계수 a 구하기","example":"예) (2, 12)를 지나는 그래프"},{"id":4,"title":"그래프의 식 찾기","example":"예) 좌표평면을 보고 식 찾기"},{"id":5,"title":"대칭인 점 찾기","example":"예) y축에 대칭인 점"},{"id":6,"title":"그래프의 성질 OX","example":"예) x가 증가할 때 y는?"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-3,-2,-1,-.5,.5,1,2,3]),x=pick([-4,-2,2,4]);
 if(t===1)return valueQuestion(t,a,0,0,x);
 if(t===2){const b=pick([-3,-2,-1,-.5,.5,1,2,3].filter(v=>Math.abs(v)!==Math.abs(a)));const wider=Math.abs(a)<Math.abs(b);return question(t,'두 그래프 중 폭이 더 넓은 것을 고르세요.',mark(form(a))+'와 '+mark(form(b)),wider?form(a):form(b),[wider?form(b):form(a),'폭이 같다','비교할 수 없다'],'계수의 절댓값이 작을수록 폭이 넓어요.',mark('|a|')+'가 작은 '+mark(wider?form(a):form(b))+'의 그래프가 더 넓습니다.',{textExpr:true,cause:'shape'});}
 if(t===3)return inferA(t,a,0,0,x);
 if(t===4){let g=gm(a,0,0,x);return eqQ(t,'표시된 점을 이용해 그래프의 식을 고르세요.',g,form(a),[form(-a),form(a+1||2),form(a-1||-2),form(2*a)],'표시된 점의 좌표를 y=ax²에 대입하세요.',mark(pt(x,fx(a,0,0,x)))+'을 지나므로 '+mark('a='+fracFmt(a))+'입니다. 따라서 '+mark(form(a))+'입니다.',{cause:'graph'});}
 if(t===5)return symmetry(t,a,0,0,x);
 return orderOX(t,a,0,0);
}


return Object.freeze({unit:3,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"함숫값 구하기","example":"예) y=2x²−3"},{"id":2,"title":"y축 방향 평행이동","example":"예) y=x²를 위로 3만큼 이동"},{"id":3,"title":"꼭짓점 좌표 구하기","example":"예) y=−2x²+4"},{"id":4,"title":"그래프에서 꼭짓점 읽기","example":"예) 포물선의 꼭짓점"},{"id":5,"title":"그래프의 식 찾기","example":"예) 꼭짓점과 표시된 점"},{"id":6,"title":"그래프의 성질 OX","example":"예) x가 증가할 때 y는?"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-2,-1,-.5,.5,1,2]),q=nonzero(-5,5),x=pick([-4,-2,2,4]);
 if(t===1)return valueQuestion(t,a,0,q,x);
 if(t===2)return shiftQuestion(t,a,0,q,true);
 if(t===3)return coord(t,'그래프의 꼭짓점 좌표를 구하세요.',form(a,0,q),0,q,'y축 방향으로 q만큼 이동한 그래프입니다.','꼭짓점은 '+mark(pt(0,q))+'입니다.',{cause:'vertex'});
 if(t===4)return readVertex(t,a,0,q);
 if(t===5){return eqQ(t,'그래프의 꼭짓점과 점 A를 이용해 식을 고르세요.',gm(a,0,q,x),form(a,0,q),[form(-a,0,q),form(a,0,-q),form(a,0,q+1),form(a+1||2,0,q)],'꼭짓점의 y좌표가 q이고, 점 A를 대입해 a를 구하세요.','꼭짓점 '+mark(pt(0,q))+'과 점 '+mark(pt(x,fx(a,0,q,x)))+'에서 '+mark('a='+fracFmt(a))+'이므로 '+mark(form(a,0,q))+'입니다.',{cause:'graph'});}
 return orderOX(t,a,0,q);
}


return Object.freeze({unit:4,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"함숫값 구하기","example":"예) y=(x−2)²"},{"id":2,"title":"x축 방향 평행이동","example":"예) y=2x²를 오른쪽으로 이동"},{"id":3,"title":"축의 방정식 구하기","example":"예) y=−(x+3)²"},{"id":4,"title":"꼭짓점 좌표 구하기","example":"예) 포물선의 꼭짓점"},{"id":5,"title":"대칭인 점 찾기","example":"예) 축 x=2에 대칭인 점"},{"id":6,"title":"그래프의 성질 OX","example":"예) x가 증가할 때 y는?"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-2,-1,-.5,.5,1,2]),p=nonzero(-4,4),x=p+pick([-4,-2,2,4]);
 if(t===1)return valueQuestion(t,a,p,0,x);
 if(t===2)return shiftQuestion(t,a,p,0,false);
 if(t===3)return axis(t,form(a,p,0),p,'꼭짓점의 x좌표가 '+mark(fmt(p))+'이므로 축은 '+mark('x='+fmt(p))+'입니다.',{cause:'axis'});
 if(t===4)return readVertex(t,a,p,0);
 if(t===5)return symmetry(t,a,p,0,x);
 return orderOX(t,a,p,0);
}


return Object.freeze({unit:5,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"함숫값 구하기","example":"예) y=2(x−1)²+3"},{"id":2,"title":"두 방향 평행이동","example":"예) 오른쪽 2, 아래 3"},{"id":3,"title":"축의 방정식과 꼭짓점","example":"예) 꼭짓점 (2, −3)"},{"id":4,"title":"그래프에서 꼭짓점 읽기","example":"예) 포물선의 꼭짓점"},{"id":5,"title":"그래프의 식 구하기","example":"예) 꼭짓점과 한 점"},{"id":6,"title":"대칭인 점 찾기","example":"예) 축 x=−1에 대칭"},{"id":7,"title":"그래프의 성질 OX","example":"예) x가 증가할 때 y는?"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-2,-1,-.5,.5,1,2]),p=nonzero(-4,4),q=nonzero(-4,4),x=p+pick([-2,2,4,-4]);
 if(t===1)return valueQuestion(t,a,p,q,x);
 if(t===2)return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(form(a))+'의 그래프를 x축 방향으로 '+mark(fmt(p))+', y축 방향으로 '+mark(fmt(q))+'만큼 이동',form(a,p,q),[form(a,-p,q),form(a,p,-q),form(a,-p,-q),form(-a,p,q)],'x 대신 x−p를 넣고 함숫값에 q를 더하세요.',mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
 if(t===3)return rand(0,1)?axis(t,form(a,p,q),p,'축은 꼭짓점 '+mark(pt(p,q))+'을 지나는 '+mark('x='+fmt(p))+'입니다.',{cause:'axis'}):coord(t,'그래프의 꼭짓점 좌표를 구하세요.',form(a,p,q),p,q,'x−p가 0이 되는 x값에서 y값을 구하세요.',mark('x='+fmt(p))+'일 때 '+mark('y='+fmt(q))+'이므로 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'vertex'});
 if(t===4)return readVertex(t,a,p,q);
 if(t===5)return eqQ(t,'꼭짓점과 한 점을 이용해 그래프의 식을 구하세요.', '꼭짓점 '+mark(pt(p,q))+'과 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지나는 포물선',form(a,p,q),[form(-a,p,q),form(a,-p,q),form(a,p,-q),form(a+1||2,p,q)],mark('y=a(x'+constant(-p)+')²'+constant(q))+'에서 주어진 점을 대입하세요.',mark('a='+fracFmt(a))+'이므로 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 if(t===6)return symmetry(t,a,p,q,x);
 return orderOX(t,a,p,q);
}


return Object.freeze({unit:6,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"완전제곱식으로 고치기","example":"예) y=x²−4x+1"},{"id":2,"title":"꼭짓점 좌표 구하기","example":"예) y=x²+6x+7"},{"id":3,"title":"축의 방정식 구하기","example":"예) y=−2x²+4x+1"},{"id":4,"title":"y축과 만나는 점","example":"예) y=x²−2x−3"},{"id":5,"title":"그래프와 계수의 부호","example":"예) 그래프를 보고 a의 부호"},{"id":6,"title":"조건을 이용해 식 구하기","example":"예) 꼭짓점과 한 점"},{"id":7,"title":"그래프의 성질 OX","example":"예) 그래프와 축의 관계"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-2,-1,-.5,.5,1,2]),p=Number.isInteger(a)?nonzero(-3,3):pick([-2,2]),q=rand(-5,5),x=p+pick([-2,-1,1,2]),c=a*p*p+q,b=-2*a*p,e=expanded(a,p,q);
 const exp='이차항과 일차항을 묶어 완전제곱식으로 고치면 '+mark(e+'='+form(a,p,q).slice(2))+'입니다.';
 if(t===1)return eqQ(t,'완전제곱식 형태로 고친 것을 고르세요.',e,form(a,p,q),[form(a,-p,q),form(a,p,q+1),form(a,p,-q),form(a,p,c),form(a,p,q+2),form(a,p+1,q)],'a를 묶은 뒤 x의 계수의 절반을 제곱하세요.',exp,{cause:'square'});
 if(t===2)return coord(t,'그래프의 꼭짓점 좌표를 구하세요.',e,p,q,'식을 y=a(x−p)²+q 꼴로 바꾸세요.',exp+' 따라서 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'vertex'});
 if(t===3)return axis(t,e,p,exp+' 따라서 축은 '+mark('x='+fmt(p))+'입니다.',{cause:'axis'});
 if(t===4)return coord(t,'그래프가 y축과 만나는 점의 좌표를 구하세요.',e,0,c,'y축 위의 점은 x=0입니다.',mark('x=0')+'을 대입하면 '+mark('y='+fmt(c))+'이므로 '+mark(pt(0,c))+'입니다.',{cause:'graph'});
 if(t===5){const k=pick(['a','b','c']),n=k==='a'?a:k==='b'?b:c;return question(t,'그림은 y=ax²+bx+c의 그래프입니다. '+k+'의 부호는?',gm(a,p,q),n>0?'양수':n<0?'음수':'0',['양수','음수','0','판단할 수 없다'],k==='a'?'포물선이 위로 열리는지 아래로 열리는지 확인하세요.':k==='b'?'축 x=−b/(2a)와 a의 부호를 확인하세요.':'y축과 만나는 점의 y좌표를 확인하세요.', k==='a'?'그래프는 '+direction(a)+'하므로 a는 '+(n>0?'양수':'음수')+'입니다.':k==='b'?'축은 '+mark('x='+fmt(p))+'이고 a는 '+(a>0?'양수':'음수')+'이므로 b는 '+(n>0?'양수':'음수')+'입니다.':'y축과 만나는 점은 '+mark(pt(0,c))+'이므로 c는 '+(n>0?'양수':n<0?'음수':'0')+'입니다.',{cause:'graph'});}
 if(t===6)return inferA(t,a,p,q,x,true);
 const yes=rand(0,1)===1;return oxq(t,mark(e)+'의 그래프의 축은 '+mark('x='+fmt(yes?p:-p))+'이다.',yes,'완전제곱식으로 고치세요.',exp+' 축은 '+mark('x='+fmt(p))+'입니다.'); // corrected in builder
}


return Object.freeze({unit:7,topics:TOPICS,generate,unused:null});
})(),
(()=>{
const TOPICS=[{"id":1,"title":"최댓값과 최솟값의 존재 여부","example":"예) y=−2(x−1)²+3"},{"id":2,"title":"기본형에서 최대·최소 구하기","example":"예) y=−2x²+3"},{"id":3,"title":"최댓값 또는 최솟값을 갖는 x의 값 구하기","example":"예) y=2(x−3)²−1"},{"id":4,"title":"일반형에서 최대·최소 구하기","example":"예) y=x²−4x+1"},{"id":5,"title":"그래프에서 최대·최소 읽기","example":"예) 꼭짓점의 y좌표"},{"id":6,"title":"최댓값·최솟값을 이용해 상수 구하기","example":"예) y=x²−4x+c의 최솟값"},{"id":7,"title":"개념 확인 OX","example":"예) 위로 볼록이면 최댓값이 있다"}];
const N=TOPICS.length, EXAM_SIZE=N*2, TYPE_IDS=TOPICS.map(t=>t.id), MIX_ID=N+1, OX_ID=N;
const CAUSES={calc:"계산 확인",concept:"개념 구별",shape:"포물선의 모양",axis:"대칭축",vertex:"꼭짓점",shift:"평행이동",graph:"좌표와 그래프",square:"완전제곱식"};
const MESSAGES={calc:"식을 대입하고 제곱과 부호를 차례대로 확인해 보세요.",concept:"정의와 문제의 조건을 다시 확인해 보세요.",shape:"계수의 부호와 절댓값을 구별하세요.",axis:"축에 대칭인 점의 y좌표는 같아요.",vertex:"꼭짓점의 x좌표와 y좌표를 구별하세요.",shift:"x축 방향 이동은 괄호 안 부호, y축 방향 이동은 바깥의 수를 확인하세요.",graph:"x좌표와 y좌표를 차례대로 확인하세요.",square:"이차항의 계수를 묶고 완전제곱식을 만들어 보세요."};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"종합 시험",example:"유형별 2문제"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□,≠<>|]$/.test(ch)?'op':/^[a-z]$/i.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(['²','³'].includes(s[i])&&a.length){let exponent=s[i++]==='²'?'2':'3';a[a.length-1]={k:'sq',base:a[a.length-1],exponent}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>'+n.exponent+'</mn></msup>':'<span class="power">'+each(n.base)+'<sup>'+n.exponent+'</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){s=String(s);if(s.startsWith("G|"))return drawGraph(s);if(/[가-힣]/.test(s))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
const fmt=n=>String(n===0?0:n).replace(/-/g,'−');
const nonzero=(lo=-4,hi=4)=>pick(range(lo,hi).filter(v=>v!==0));
const fracFmt=n=>Number.isInteger(n)?fmt(n):(n<0?'−':'')+frac(Math.round(Math.abs(n)*2),2);
const coeff=(n,v)=>n===0?'':n===1?v:n===-1?'−'+v:fracFmt(n)+v;
const constant=n=>n===0?'':n>0?'+'+fracFmt(n):fracFmt(n);
const polynomial=(a,b,c)=>coeff(a,'x²')+(b>0?'+':'')+coeff(b,'x')+constant(c);
const form=(a,p=0,q=0)=>'y='+coeff(a,p===0?'x²':'(x'+constant(-p)+')²')+constant(q);
const expanded=(a,p,q)=>'y='+polynomial(a,-2*a*p,a*p*p+q);
const pt=(x,y)=>'('+fracFmt(x)+', '+fracFmt(y)+')';
const fx=(a,p,q,x)=>a*(x-p)**2+q;
const gm=(a,p,q,x=null)=>'G|'+[a,p,q,x===null?'':x].join('|');
const direction=a=>a>0?'아래로 볼록':'위로 볼록';
const growth=(a,side)=>a*side>0?'증가':'감소';
const cands=a=>[a+1,a-1,-a,a+2,a-2,a+3,a-3];
function valueKey(v){return String(v).replace(/\s/g,'').replace(/−/g,'-')}
function question(type,prompt,expr,correct,distractors,hint,explain,{textExpr=false,ox=false,cause='calc'}={}){
 correct=String(correct);const seen=new Set([valueKey(correct)]),choices=[correct],reasons={};
 for(const d of distractors){let v=String(d);if(seen.has(valueKey(v)))continue;seen.add(valueKey(v));choices.push(v);reasons[v]=cause;if(choices.length===4)break}
 if(ox){return {type,level:1,prompt,expr,correct,choices:['O','X'],reasons:{[correct==='O'?'X':'O']:'concept'},hint,explain,textExpr:true,ox:true,key:type+'|'+prompt+'|'+expr}}
 if(choices.length!==4)throw Error('Insufficient unique choices: '+prompt+' '+expr+' '+choices.join('/'));
 return {type,level:1,prompt,expr,correct,choices:shuffle(choices),reasons,hint,explain,textExpr,ox:false,key:type+'|'+prompt+'|'+expr}
}
const numeric=(t,p,e,n,d,h,ex,opt)=>question(t,p,e,fracFmt(n),[...d,...cands(n)].map(fracFmt),h,ex,opt);
const coord=(t,p,e,x,y,h,ex,opt)=>question(t,p,e,pt(x,y),[pt(-x,y),pt(x,-y),pt(y,x),pt(x+1,y),pt(x,y+1),pt(x-1,y)],h,ex,opt);
const axis=(t,e,p,ex,opt)=>question(t,'그래프의 축의 방정식을 고르세요.',e,'x='+fmt(p),['x='+fmt(-p),'y='+fmt(p),'x='+fmt(p+1),'x='+fmt(p-1)],'꼭짓점의 x좌표를 지나는 세로 직선을 생각하세요.',ex,opt);
const oxq=(t,e,yes,h,ex)=>question(t,'다음 설명이 맞으면 O, 틀리면 X를 고르세요.',e,yes?'O':'X',[],h,ex,{ox:true});
const eqQ=(t,p,e,correct,wrong,h,ex,opt)=>question(t,p,e,correct,wrong,h,ex,opt);
const pointRead=(t,a,p,q,x)=>coord(t,'그래프에서 표시된 점 A의 좌표를 고르세요.',gm(a,p,q,x),x,fx(a,p,q,x),'점 A에서 x축과 y축의 눈금을 각각 읽으세요.','점 A는 '+mark(pt(x,fx(a,p,q,x)))+'입니다.',{cause:'graph'});
const symmetry=(t,a,p,q,x)=>coord(t,'주어진 점과 축에 대칭인 점의 좌표를 구하세요.',mark(form(a,p,q))+' 위의 점 '+mark(pt(x,fx(a,p,q,x))),2*p-x,fx(a,p,q,x),'대칭인 두 점의 y좌표는 같고, x좌표의 중점은 축과 같아요.','축은 '+mark('x='+fmt(p))+'이므로 대칭인 점의 좌표는 '+mark(pt(2*p-x,fx(a,p,q,x)))+'입니다.',{textExpr:true,cause:'axis'});
function valueQuestion(t,a,p,q,x){
 const y=fx(a,p,q,x);return numeric(t,'주어진 x에서 함숫값을 구하세요.',mark(form(a,p,q))+'에서 '+mark('x='+fmt(x)),y,[a*x*x+q,fx(a,p,q,-x),a*(x-p)+q,-y],mark('x='+fmt(x))+'를 식에 대입하여 제곱부터 계산하세요.',mark(form(a,p,q))+'에 대입하면 '+mark('y='+fracFmt(a)+'×('+fmt(x-p)+')²'+constant(q)+'='+fracFmt(y))+'입니다.',{textExpr:true,cause:'calc'});
}
function shiftQuestion(t,a,p,q,vertical){
 let base=form(a),n=vertical?q:p;return eqQ(t,'평행이동한 그래프의 식을 고르세요.',mark(base)+'의 그래프를 '+(vertical?'y':'x')+'축 방향으로 '+mark(fmt(n))+'만큼 평행이동',form(a,p,q),[form(a,-p,-q),form(a,vertical?n:0,vertical?0:n),form(-a,p,q),form(a,0,0)],vertical?'함숫값에 이동한 만큼 더하세요.':'x 대신 x에서 이동한 양을 뺀 식을 대입하세요.',mark(base)+'의 그래프를 이동하면 '+mark(form(a,p,q))+'입니다.',{textExpr:true,cause:'shift'});
}
function readVertex(t,a,p,q){return coord(t,'그래프의 꼭짓점 좌표를 고르세요.',gm(a,p,q),p,q,'포물선이 방향을 바꾸는 점의 좌표를 읽으세요.','그래프의 꼭짓점은 '+mark(pt(p,q))+'입니다.',{cause:'graph'})}
function inferA(t,a,p,q,x,full=false){
 const e=(p===0&&q===0?mark('y=ax²'):'꼭짓점 '+mark(pt(p,q)))+'인 그래프가 점 '+mark(pt(x,fx(a,p,q,x)))+'을 지날 때';
 const h='점의 x, y좌표를 '+mark('y=a(x'+constant(-p)+')²'+constant(q))+'에 대입하세요.';
 const ex=mark(fracFmt(fx(a,p,q,x)-q)+'=a×'+fmt((x-p)**2))+'이므로 '+mark('a='+fracFmt(a))+'입니다.';
 if(full)return eqQ(t,'그래프가 나타내는 이차함수의 식을 고르세요.',e,expanded(a,p,q),[expanded(-a,p,q),expanded(a,-p,q),expanded(a,p,q+1),expanded(a+1||2,p,q)],h,ex+' 전개하면 '+mark(expanded(a,p,q))+'입니다.',{textExpr:true,cause:'calc'});
 return numeric(t,'상수 a의 값을 구하세요.',e,a,[-a,2*a,a+1],h,ex,{textExpr:true,cause:'calc'});
}
function orderOX(t,a,p,q){
 const side=pick([-1,1]),u=rand(1,4),v=u+rand(1,4),x1=side===1?p+u:p-v,x2=side===1?p+v:p-u,yes=rand(0,1)===1,inc=fx(a,p,q,x2)>fx(a,p,q,x1),actual=inc?'커진다':'작아진다';
 return oxq(t,mark(form(a,p,q))+'에서 x가 '+mark(fmt(x1))+'에서 '+mark(fmt(x2))+'로 증가하면 y의 값은 '+(yes?actual:inc?'작아진다':'커진다')+'.',yes,'두 x값을 대입하여 함숫값을 비교하세요.',mark('y='+fracFmt(fx(a,p,q,x1)))+'에서 '+mark('y='+fracFmt(fx(a,p,q,x2)))+'로 변하므로 y의 값은 '+actual+'.');
}

// Coordinate graphs are rendered locally, with labeled axes and no external assets.
function graphSpec(s){if(!/^G\|-?(?:\d+(?:\.5)?)\|-?\d+\|-?\d+\|(?:-?\d+)?$/.test(s))return null;const [a,p,q,x]=s.split('|').slice(1);const o={a:+a,p:+p,q:+q,x:x===''?null:+x};return o.a!==0&&Math.abs(o.a)<=3&&Math.abs(o.p)<=6&&Math.abs(o.q)<=8&&(o.x===null||Math.abs(o.x)<=10)?o:null}
function drawGraph(s){
 const z=graphSpec(s);if(!z)return esc(s);
 const {a,p,q,x}=z, y=x===null?null:fx(a,p,q,x);
 const xmin=Math.min(-3,p-3,x===null?0:x-1),xmax=Math.max(3,p+3,x===null?0:x+1);
 const y0=fx(a,p,q,0),lo=Math.min(-2,q-2,y===null?0:y-1,y0-1),hi=Math.max(2,q+2,y===null?0:y+1,y0+1);
 let ymin=Math.floor(lo),ymax=Math.ceil(hi);
 if(a>0)ymax=Math.max(ymax,Math.ceil(q+Math.abs(a)*4));else ymin=Math.min(ymin,Math.floor(q-Math.abs(a)*4));
 const L=39,R=300,T=17,B=274,X=v=>L+(v-xmin)/(xmax-xmin)*(R-L),Y=v=>B-(v-ymin)/(ymax-ymin)*(B-T);
 const vv=(v)=>Number(v.toFixed(2)),ln=(x1,y1,x2,y2,stroke,w=1,d='')=>'<line x1="'+vv(x1)+'" y1="'+vv(y1)+'" x2="'+vv(x2)+'" y2="'+vv(y2)+'" stroke="'+stroke+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
 const tx=(x,y,s,anchor='middle')=>'<text x="'+vv(x)+'" y="'+vv(y)+'" text-anchor="'+anchor+'" font-size="12" font-family="system-ui,sans-serif" fill="#314951">'+esc(s)+'</text>';
 const sx=Math.max(1,Math.ceil((xmax-xmin)/10)),sy=Math.max(1,Math.ceil((ymax-ymin)/10));
 function ticks(min,max,step,special){let out=[];for(let i=Math.ceil(min/step)*step;i<=max;i+=step)if(i!==0&&special.every(v=>Math.abs(i-v)>=step*.8||i===v))out.push(i);for(const v of special)if(v!==0&&v>=min&&v<=max&&!out.includes(v))out.push(v);return out.sort((a,b)=>a-b)}
 const xt=ticks(xmin,xmax,sx,[p,...(x===null?[]:[x])]),yt=ticks(ymin,ymax,sy,[q,...(y===null?[y0]:[y])]);
 let parts=['<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="4" fill="#ffffff" stroke="#c8ddda"/>'];
 for(const v of xt){parts.push(ln(X(v),T,X(v),B,'#e0ebe8'));parts.push(ln(X(v),Y(0)-3,X(v),Y(0)+3,'#486160',1.2));}
 for(const v of yt){parts.push(ln(L,Y(v),R,Y(v),'#e0ebe8'));parts.push(ln(X(0)-3,Y(v),X(0)+3,Y(v),'#486160',1.2));}
 parts.push(ln(L,Y(0),R,Y(0),'#486160',1.6),ln(X(0),B,X(0),T,'#486160',1.6));
 parts.push('<path d="M '+(R-6)+' '+(Y(0)-4)+' L '+R+' '+Y(0)+' L '+(R-6)+' '+(Y(0)+4)+' M '+(X(0)-4)+' '+(T+6)+' L '+X(0)+' '+T+' L '+(X(0)+4)+' '+(T+6)+'" fill="none" stroke="#486160" stroke-width="1.6"/>');
 // Keep scale labels outside the plot so origin and near-zero values never collide.
 const scaleLabel=v=>fracFmt(v).replace(/^F\{(\d+)\/(\d+)\}$/,'$1/$2').replace(/^−F\{(\d+)\/(\d+)\}$/,'−$1/$2');
 function spread(points,gap,min,max){
  const out=points.map(v=>Math.max(min,v));
  for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);
  if(out.length&&out[out.length-1]>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}
  return out;
 }
 const xTicks=[...xt,0].sort((a,b)=>a-b),xp=spread(xTicks.map(X),22,L,R);
 for(let i=0;i<xTicks.length;i++){const x=X(xTicks[i]);parts.push(ln(x,B,x,B+4,'#8ca7a4'));if(Math.abs(xp[i]-x)>1)parts.push(ln(x,B+4,xp[i],B+7,'#8ca7a4'));parts.push(tx(xp[i],B+16,fmt(xTicks[i])))}
 const yTicks=[...yt,0].sort((a,b)=>b-a),yp=spread(yTicks.map(v=>Y(v)+4),14,T+4,B+4);
 for(let i=0;i<yTicks.length;i++){const y=Y(yTicks[i]);parts.push(ln(L-4,y,L,y,'#8ca7a4'));if(Math.abs(yp[i]-y-4)>1)parts.push(ln(L-4,y,L-7,yp[i]-4,'#8ca7a4'));parts.push(tx(L-9,yp[i],scaleLabel(yTicks[i]),'end'))}
 parts.push(tx(R+10,Y(0)+4,'x'),tx(X(0)+9,T-4,'y'));
 let path='',active=false;for(let i=0;i<=640;i++){let xx=xmin+(xmax-xmin)*i/640,yy=fx(a,p,q,xx);if(yy<ymin||yy>ymax){active=false;continue}path+=(active?' L ':' M ')+vv(X(xx))+' '+vv(Y(yy));active=true}
 parts.push('<path d="'+path+'" fill="none" stroke="#176b66" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>');
 if(x!==null){parts.push(ln(X(x),Y(y),X(x),Y(0),'#b37b23',1.3,'4 3'),ln(X(x),Y(y),X(0),Y(y),'#b37b23',1.3,'4 3'),'<circle cx="'+vv(X(x))+'" cy="'+vv(Y(y))+'" r="4.4" fill="#a46e19" stroke="white" stroke-width="1"/>',tx(X(x)+(x>=0?-10:10),Y(y)+(Y(y)<T+18?17:-9),'A',x>=0?'end':'start'));}
 parts.push('<text x="'+vv(X(0)+7)+'" y="'+vv(Y(0)-7)+'" text-anchor="start" font-size="12" font-weight="600" font-family="system-ui,sans-serif" fill="#314951" stroke="white" stroke-width="2.5" paint-order="stroke">O</text>');
 return '<span class="graph-wrap"><svg viewBox="0 0 320 294" role="img" aria-label="좌표평면에 그린 포물선'+(x===null?'':'과 표시된 점 A')+'" xmlns="http://www.w3.org/2000/svg">'+parts.join('')+'</svg></span>';
}

function generate(t){
 const a=pick([-3,-2,-1,-.5,.5,1,2,3]),p=rand(-3,3),q=rand(-5,5),pos=a>0,kind=pos?'최솟값':'최댓값',other=pos?'최댓값':'최솟값';
 const hint='제곱한 값은 항상 0 이상이고, x가 꼭짓점의 x좌표일 때 0이 됩니다.';
 const rule=mark('a='+fracFmt(a))+'이므로 그래프는 '+direction(a)+'입니다. '+mark('x='+fmt(p))+'일 때 '+kind+'은 '+mark(fmt(q))+'이며 '+other+'은 없습니다.';
 if(t===1){
  return question(t,'다음 이차함수의 최댓값과 최솟값의 존재 여부를 고르세요.',form(a,p,q),kind+'만 있다',[other+'만 있다','최댓값과 최솟값이 모두 있다','최댓값과 최솟값이 모두 없다'],'이차항의 계수 a의 부호를 확인하세요.',rule,{cause:'shape'});
 }
 if(t===2){
  return numeric(t,'이차함수의 '+kind+'을 구하세요.',form(a,0,q),q,[-q,q+1,q-1,0,a],hint,mark('x=0')+'일 때 '+mark('y='+fmt(q))+'이고, 계수의 부호에 따라 이것이 '+kind+'입니다.',{cause:'concept'});
 }
 if(t===3){
  return numeric(t,kind+'을 갖는 x의 값을 구하세요.',form(a,p,q),p,[-p,q,-q,p+1],hint,mark('x='+fmt(p))+'일 때 제곱한 값이 0이 됩니다. '+rule,{cause:'vertex'});
 }
 if(t===4){
  const e=expanded(a,p,q);
  return numeric(t,'이차함수의 '+kind+'을 구하세요.',e,q,[-q,a*p*p+q,p,-p],'완전제곱식을 이용하여 꼭짓점 형태로 고치세요.',mark(e+'='+form(a,p,q).slice(2))+'이므로 '+rule,{cause:'square'});
 }
 if(t===5){
  return numeric(t,'그래프를 보고 '+kind+'을 구하세요.',gm(a,p,q),q,[p,-q,-p,q+1],'포물선의 꼭짓점에서 y좌표를 읽으세요.', '꼭짓점의 좌표는 '+mark(pt(p,q))+'이므로 '+kind+'은 '+mark(fmt(q))+'입니다.',{cause:'graph'});
 }
 if(t===6){
  // y=ax²+bx+c, known extremum q. c=q+a*p², b=-2*a*p.
  const aa=pick([-2,-1,1,2]),pp=nonzero(-4,4),b=-2*aa*pp,cc=q+aa*pp*pp,k=aa>0?'최솟값':'최댓값';
  const e='y='+coeff(aa,'x²')+(b>0?'+':'')+coeff(b,'x')+'+c';
  return numeric(t,'상수 c의 값을 구하세요.',mark(e)+'의 '+k+'이 '+mark(fmt(q))+'이다.',cc,[q, q-aa*pp*pp,-cc,cc+1], '완전제곱식으로 고치고 꼭짓점의 y좌표를 주어진 값과 같게 놓으세요.',mark(e+'='+form(aa,pp,0).slice(2)+'+c'+constant(-aa*pp*pp))+'이므로 '+mark('c'+constant(-aa*pp*pp)+'='+fmt(q))+'에서 '+mark('c='+fmt(cc))+'입니다.',{textExpr:true,cause:'square'});
 }
 const yes=rand(0,1)===1,mode=rand(1,3);
 if(mode===1)return oxq(t,mark(form(a,p,q))+'의 '+(yes?kind:other)+'은 '+mark(fmt(q))+'이다.',yes,'a의 부호와 꼭짓점의 y좌표를 확인하세요.',rule);
 if(mode===2)return oxq(t,mark(form(a,p,q))+'의 '+kind+'을 갖는 x의 값은 '+mark(fmt(yes?p:p+1))+'이다.',yes,hint,rule);
 return oxq(t,mark(form(a,p,q))+'의 '+kind+'은 '+mark(fmt(yes?q:q+1))+'이다.',yes,'꼭짓점의 y좌표가 최댓값 또는 최솟값입니다.',rule);
}


return Object.freeze({unit:8,topics:TOPICS,generate,formula,prose,accessible,esc});
})()
]);
