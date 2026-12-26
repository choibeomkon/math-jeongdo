'use strict';
window.Major7Bank=[(()=>{
const KEY='math_step_g3_7_1_dispersion_2022_v2', VERSION=9, UNIT_ID='grade3-7-1';
const TOPICS=[{"id":1,"title":"편차의 뜻","example":"예) 변량 − 평균","choices":4},{"id":2,"title":"편차의 합","example":"예) 모든 편차의 합은 0","choices":4},{"id":3,"title":"자료의 흩어진 정도 비교","example":"예) 평균이 같은 두 자료","choices":3},{"id":4,"title":"자료에서 편차 구하기","example":"예) 평균을 구한 다음 편차 계산","choices":4},{"id":5,"title":"개념 확인 OX","example":"예) 산포도와 편차","choices":2}];
const TYPE_COUNT=TOPICS.length, MIX_ID=TYPE_COUNT+1, EXAM_SIZE=TYPE_COUNT*2, TYPE_IDS=TOPICS.map(t=>t.id), BACKUP_APP="math-step-"+UNIT_ID;
const CAUSES={calc:'계산 및 자료 확인',concept:'개념 구별'};
const MESSAGES={calc:'자료와 조건을 다시 읽고 계산 과정 또는 그래프의 좌표를 확인해 보세요.',concept:'문제에 사용된 개념의 뜻과 조건을 확인해 보세요.'};
let seedState=null;
function randomUnit(){if(seedState===null)return Math.random();seedState=(seedState+0x6D2B79F5)>>>0;let t=seedState;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}
const app=document.querySelector('#app'), rand=(a,b)=>a+Math.floor(randomUnit()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"집중 복습"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){let b=decodeBox(s);if(b)return (b.label?b.label+" ":"")+"상자그림: "+b.a.join(", ");let p=decodePlot(s);if(p)return (p.label?p.label+' ':'')+'산점도 '+p.points.map(q=>'('+q.join(', ')+')').join(', ');return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□]$/.test(ch)?'op':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(s[i]==='²'&&a.length){i++;a[a.length-1]={k:'sq',base:a[a.length-1]}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>2</mn></msup>':'<span class="power">'+each(n.base)+'<sup>2</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){if(decodeBox(s))return boxHTML(s);if(decodePlot(s))return plotHTML(s);if(/[가-힣]/.test(String(s)))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}

function decodePlot(s){
 const m=String(s).match(/^\[\[PLOT:([AB]?)\|((?:\d,\d)(?:;\d,\d){2,8})\]\]$/);
 if(!m)return null;let points=m[2].split(';').map(p=>p.split(',').map(Number));
 if(points.some(p=>p.some(n=>!Number.isInteger(n)||n<0||n>9))||new Set(points.map(p=>p.join(','))).size!==points.length)return null;
 return {label:m[1],points};
}
function plotHTML(s){
 const p=decodePlot(s);if(!p)return esc(s);
 const x=v=>28+v*20,y=v=>220-v*20, ticks=range(1,9);
 const grid=ticks.map(v=>'<path d="M '+x(v)+' 20 V 220 M 28 '+y(v)+' H 228" stroke="#deded9" stroke-width=".75"/><text x="'+x(v)+'" y="235" text-anchor="middle">'+v+'</text><text x="20" y="'+(y(v)+3)+'" text-anchor="end">'+v+'</text>').join('');
 let pts=p.points.map(([a,b])=>'<circle cx="'+x(a)+'" cy="'+y(b)+'" r="4.4" fill="#245e56" stroke="#fff" stroke-width=".5"/>').join('');
 let desc=(p.label?p.label+' 산점도: ':'산점도: ')+p.points.map(q=>'('+q.join(', ')+')').join(', ');
 return '<span class="stat-plot">'+(p.label?'<span class="plot-label">'+esc(p.label)+'</span>':'')+'<svg class="scatter-chart" viewBox="0 0 250 248" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="250" height="248" rx="8" fill="white"/><g fill="#404040" font-family="system-ui,sans-serif" font-size="10">'+grid+'<path d="M 28 16 V 220 H 234 M 24 22 L 28 16 L 32 22 M 228 216 L 234 220 L 228 224" fill="none" stroke="#484848" stroke-width="1.3"/><text x="19" y="234">0</text><text x="238" y="222">x</text><text x="31" y="13">y</text>'+pts+'</g></svg></span>';
}

function decodeBox(s){
 const m=String(s).match(/^\[\[BOX:([AB]?)\|((?:\d{1,2}(?:\.5)?)(?:,\d{1,2}(?:\.5)?){4})\]\]$/);
 if(!m)return null;const a=m[2].split(',').map(Number);
 if(a.some((v,i)=>v<0||v>20||(i>0&&v<a[i-1])))return null;
 return {label:m[1],a};
}
function boxHTML(s){
 const p=decodeBox(s);if(!p)return esc(s);
 const [a,b,c,d,e]=p.a,x=v=>24+v*20;
 const ticks=range(0,20).map(v=>'<path d="M '+x(v)+' 74 V '+(v%2===0?82:78)+'" stroke="#555"/>'+(v%2===0?'<text x="'+x(v)+'" y="99" text-anchor="middle">'+v+'</text>':'')).join('');
 const desc=(p.label?p.label+' ':'')+'상자그림: 최솟값 '+a+', 제1사분위수 '+b+', 중앙값 '+c+', 제3사분위수 '+d+', 최댓값 '+e;
 return '<span class="stat-plot box-plot">'+(p.label?'<span class="plot-label">'+p.label+'</span>':'')+'<svg class="box-chart" viewBox="0 0 448 108" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect width="448" height="108" rx="8" fill="white"/><g font-family="system-ui,sans-serif" font-size="16" fill="#333"><path d="M 24 76 H 424" stroke="#555"/>'+ticks+'<path d="M '+x(a)+' 40 H '+x(e)+' M '+x(a)+' 27 V 53 M '+x(e)+' 27 V 53" stroke="#245e56" stroke-width="2" fill="none"/><rect x="'+x(b)+'" y="22" width="'+(x(d)-x(b))+'" height="36" fill="#dcece7" stroke="#245e56" stroke-width="2"/><path d="M '+x(c)+' 22 V 58" stroke="#245e56" stroke-width="3"/></g></svg></span>';
}

function tableHTML(s){const rows=String(s).split('\n');if(rows.length!==2)return null;const a=rows.map(r=>r.match(/^(자료|도수|x|y)\s*:\s*(.+)$/));if(!a.every(Boolean)||!((a[0][1]==='자료'&&a[1][1]==='도수')||(a[0][1]==='x'&&a[1][1]==='y')))return null;const values=a.map(m=>m[2].split(/\s+/));if(values[0].length!==values[1].length||values[0].length>9||values.some(r=>r.some(v=>!/^[-−]?\d+(?:\.\d+)?$/.test(v))))return null;return '<div class="stat-table-wrap"><table class="stat-table" aria-label="'+(a[0][1]==='x'?'두 변량의 자료':'도수 자료')+'"><tbody>'+a.map((m,i)=>'<tr><th scope="row">'+esc(m[1])+'</th>'+values[i].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
 function prose(s){const table=tableHTML(s);if(table)return table;return String(s).split(/(\[\[BOX:[AB]?\|[0-9,.]+\]\]|\[\[PLOT:[AB]?\|[0-9,;]+\]\]|⟦[^⟧]*⟧)/g).map(x=>decodeBox(x)?boxHTML(x):decodePlot(x)?plotHTML(x):x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
function semanticKey(t,p,e){
 let expr=String(e).replace(/−/g,'-');
 // Normalize unordered data lists, including blanks and text-labelled data.
 expr=expr.replace(/(?:-?\d+(?:\.\d+)?|□)(?:, (?:-?\d+(?:\.\d+)?|□)){2,}/g,s=>s.split(', ').sort((a,b)=>a==='□'?1:b==='□'?-1:Number(a)-Number(b)).join(','));
 expr=expr.replace(/\[\[PLOT:([AB]?)\|([0-9,;]+)\]\]/g,(_,lab,pts)=>'[[PLOT:'+lab+'|'+pts.split(';').sort().join(';')+']]');
 return t+'|'+p+'|'+expr;
}
function valueKey(s){let v=String(s).replace(/^−/,'-');if(/^-?\d+(?:\.\d+)?$/.test(v))return 'num:'+Number(v);let m=v.match(/^√\{(\d+(?:\.\d+)?)\}$/);if(m)return 'num:'+Math.sqrt(Number(m[1]));return 'text:'+v}
const sum=a=>a.reduce((s,v)=>s+v,0), avg=a=>sum(a)/a.length, sort=a=>[...a].sort((a,b)=>a-b);
const display=n=>String(n).replace(/^-/,'−'), list=a=>a.map(display).join(', '), textList=a=>list(a);
const nums=(ans,alts=[])=>[...new Set([ans,...alts,ans+1,ans+2,ans+3,ans-1,ans-2].map(display))].slice(0,4);
const mk=(t,p,e,a,opts,h,x,ox=false)=>{
 a=String(a);const c=ox?['O','X']:shuffle([...new Set([a,...opts.map(String)])].slice(0,TOPICS[t-1].choices||4));
 if(c.length!==(ox?2:TOPICS[t-1].choices||4))throw Error('선택지 부족');
 return {type:t,level:1,prompt:p,expr:e,correct:a,choices:c,reasons:Object.fromEntries(c.filter(v=>v!==a).map(v=>[v,ox?'concept':'calc'])),hint:h,explain:x,textExpr:true,ox,key:semanticKey(t,p,e)};
};
const qnum=(t,p,e,a,alts,h,x)=>mk(t,p,e,display(a),nums(a,alts),h,x);
const qox=(t,e,yes,h,x)=>mk(t,'다음 설명이 옳을까요?',e,yes?'O':'X',[],h,x,true);
const dataNear=(n,m)=>{let a=Array.from({length:n-1},()=>rand(-3,3));a.push(-sum(a));if(Math.abs(a[n-1])>5)return dataNear(n,m);return shuffle(a.map(d=>m+d))};
const median=a=>{let b=sort(a),m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2};
const variance=a=>avg(a.map(v=>(v-avg(a))**2));
const sqrtText=v=>Number.isInteger(Math.sqrt(v))?String(Math.sqrt(v)):rad(String(v));
const rootOptions=v=>[sqrtText(v),sqrtText(v+1),sqrtText(v+4),sqrtText(v+9),display(v),display(v+2),display(v+5)];

// new 2022 units
function generate71(t){
 let m=rand(10,30),d=rand(-8,8),x=m+d;
 if(t===1)return qnum(t,'평균이 '+m+'일 때, 변량 '+x+'의 편차를 구하세요.','변량: '+x+' / 평균: '+m,d,[-d,x,m],'편차 = 변량 − 평균','편차는 '+mark(x+'−'+m+'='+display(d))+'입니다.');
 if(t===2){
  let ds=[rand(-6,6),rand(-6,6),rand(-6,6)], ans=-sum(ds),a=shuffle([...ds,'□']);
  return qnum(t,'다음은 한 자료의 모든 편차입니다. □를 구하세요.',list(a),ans,[sum(ds),0,ans+1],'편차의 합은 항상 0입니다.','알려진 편차의 합은 '+display(sum(ds))+'입니다. 전체 합이 0이 되려면 □는 '+display(ans)+'입니다.');
 }
 if(t===3){
  let p=rand(0,8),q=rand(0,8),a=[m-p,m,m+p],b=[m-q,m,m+q],ans=p<q?'A 자료':p>q?'B 자료':'같다';
  return mk(t,'평균이 같은 두 자료 중 평균 주위에 더 모여 있는 것은?','A 자료: '+list(a)+'\nB 자료: '+list(b),ans,['A 자료','B 자료','같다'],'두 자료의 평균으로부터 각 값이 떨어진 정도를 비교하세요.','두 자료의 평균은 '+m+'입니다. 가장 멀리 떨어진 값의 거리는 각각 '+p+', '+q+'입니다. 이 두 대칭 자료에서는 '+(p===q?'퍼진 정도가 같습니다.':ans+'가 더 모여 있습니다.'));
 }
 if(t===4){
  let p=rand(1,7),a=shuffle([m-p,m,m+p]),ans=pick(a),v=ans-m;
  return qnum(t,'다음 자료에서 변량 '+ans+'의 편차를 구하세요.',list(a),v,[ans,m,-v],'자료의 평균을 먼저 구한 뒤 변량에서 평균을 빼세요.','평균은 '+m+'이므로 편차는 '+mark(ans+'−'+m+'='+display(v))+'입니다.');
 }
 let p=rand(0,8),q=rand(0,8),yes=rand(0,1)===1;
 switch(rand(0,3)){
 case 0:return qox(t,'평균이 '+m+'인 자료에서 변량 '+x+'의 편차는 '+display(yes?d:d+1)+'이다.',yes,'편차는 변량에서 평균을 뺀 값입니다.','편차는 '+mark(x+'−'+m+'='+display(d))+'입니다.');
 case 1:{let a=[m-p,m,m+p],b=[m-q,m,m+q],truth=p<q;return qox(t,'A 자료: '+list(a)+'\nB 자료: '+list(b)+'\nA 자료가 B 자료보다 평균 주위에 더 모여 있다.',truth,'평균에서 각 값까지의 거리를 살펴보세요.','평균은 둘 다 '+m+'이고 평균과 가장 먼 값 사이의 거리는 각각 '+p+', '+q+'입니다. 따라서 '+(truth?'A 자료가 더 모여 있습니다.':p===q?'퍼진 정도가 같습니다.':'B 자료가 더 모여 있습니다.'))}
 case 2:return qox(t,'편차가 '+display(yes?0:pick([-3,-2,-1,1,2,3]))+'이면 그 변량은 평균과 같다.',yes,'변량과 평균이 같을 때 편차를 생각하세요.','편차가 0일 때에만 변량이 평균과 같습니다.');
 default:return qox(t,'변량이 모두 '+m+'인 자료에서 산포도는 '+(yes?'0이다.':'0보다 크다.'),yes,'모든 변량이 같은 경우 흩어진 정도를 생각하세요.','모든 변량이 평균과 같으므로 흩어진 정도를 나타내는 산포도는 0입니다.');
 }
}

function recreate(type,seed){
 if(!TYPE_IDS.includes(type)||!Number.isInteger(seed)||seed<0||seed>4294967295)return null;
 const prior=seedState;seedState=seed;
 try{return {...generate71(type),seed}}finally{seedState=prior}
}
function generate(type){if(!TYPE_IDS.includes(type))throw Error("잘못된 유형");return recreate(type,Math.floor(Math.random()*4294967296))}
function checkDefault(){return {rounds:0,best:0,last:0,streak:0,mastered:false}}
function cleanChecks(obj){let out={};for(let level of [1,2,3]){let x=obj?.[level];if(!x||typeof x!=='object')continue;let c=checkDefault();c.rounds=countInt(x.rounds);c.best=Math.min(100,countInt(x.best));c.last=Math.min(100,countInt(x.last));c.streak=Math.min(2,c.rounds,countInt(x.streak));c.mastered=!!(x.mastered&&c.rounds>=2&&c.best>=90);if(c.streak===2)c.mastered=true;out[level]=c}return out}
function statDefault(){return {attempt:0,correct:0,best:0,rounds:0,level:1,run:0,errors:{},checks:{},checkAttempt:0,checkCorrect:0,roundHistory:[]}}
const countInt=(n,max=100000000)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
function cleanErrors(e){let out={};for(let k of Object.keys(CAUSES)){let n=countInt(e?.[k]);if(n)out[k]=n}return out}
function cleanStats(obj){let out={};for(let t of TOPICS){let v=obj?.[t.id];if(!v)continue;out[t.id]={...statDefault(),attempt:v.attempt,correct:v.correct,best:v.best,rounds:v.rounds,errors:{...v.errors},checks:v.checks[1]?{'1':{...v.checks[1]}}:{},roundHistory:[...v.roundHistory]}}return out}
function blankExamRecord(){return {unitId:UNIT_ID,attempts:0,bestCorrect:0,lastCorrect:0,history:[]}}
function cleanExamRecord(v){return {...blankExamRecord(),attempts:v.attempts,bestCorrect:v.bestCorrect,lastCorrect:v.lastCorrect,history:[...v.history]}}
const blank=()=>({version:VERSION,mode:10,difficulty:1,learning:'practice',stats:{},notebook:{},session:null,exam:null,lastCompletedExam:null,examRecord:blankExamRecord()});
function questionSnapshot(q){
 if(!q||q.level!==1||!Array.isArray(q.choices)||q.choices.length!==topic(q.type).choices||!q.choices.every(v=>typeof v==='string'&&v.length<=200)||new Set(q.choices.map(valueKey)).size!==q.choices.length)return null;
 let expected;try{expected=recreate(q.type,q.seed)}catch(e){return null}if(!expected)return null;
 for(const k of ['type','level','prompt','expr','correct','hint','explain','textExpr','ox','key','seed'])if(q[k]!==expected[k])return null;
 if(q.choices.length!==expected.choices.length||!q.choices.every(v=>expected.choices.includes(v))||!sameMap(q.reasons,expected.reasons))return null;
 // Reject every malformed or incomplete graph marker, not only fully closed matches.
 for(const text of [q.expr,q.correct,q.hint,q.explain,...q.choices]){
  let rest=text.replace(/\[\[(?:BOX|PLOT):[^\]]*\]\]/g,token=>(decodeBox(token)||decodePlot(token))?'':'[[INVALID]]');
  if(rest.includes('[[')||rest.includes(']]'))return null;
 }
 return {...expected,choices:[...q.choices]};
}
function examDistributionOK(qs){return qs.length===EXAM_SIZE&&TYPE_IDS.every(t=>qs.filter(q=>q.type===t).length===2)}
function cleanLocalExam(raw){
 if(!raw||typeof raw.finished!=='boolean'||!Number.isInteger(raw.index)||raw.index<0||raw.index>=EXAM_SIZE||typeof raw.id!=='string'||!raw.id.startsWith(UNIT_ID+'-')||raw.id.length>180||!Number.isFinite(raw.startedAt)||raw.startedAt<0||(raw.finished?(!Number.isFinite(raw.finishedAt)||raw.finishedAt<raw.startedAt):(raw.finishedAt!=null))||!Array.isArray(raw.questions)||raw.questions.length!==EXAM_SIZE||!Array.isArray(raw.answers)||raw.answers.length!==EXAM_SIZE)return null;
 let ids=new Set(),keys=new Set(),qs=[];
 for(let [i,q] of raw.questions.entries()){
  let snap=questionSnapshot(q);if(!snap||snap.level!==1||q.id!==raw.id+'-'+(i+1)||ids.has(q.id)||keys.has(snap.key))return null;
  ids.add(q.id);keys.add(snap.key);qs.push({...snap,id:q.id});
 }
 if(!examDistributionOK(qs)||!raw.answers.every((v,i)=>v===null||qs[i].choices.includes(v)))return null;
 if(raw.finished&&raw.answers.some(v=>v===null))return null;
 let n=raw.finished?qs.filter((q,i)=>q.correct===raw.answers[i]).length:0;if(raw.scoreCount!==n)return null;
 return {id:raw.id,questions:qs,answers:[...raw.answers],index:Math.min(EXAM_SIZE-1,countInt(raw.index)),finished:!!raw.finished,scoreCount:n,startedAt:Number.isFinite(raw.startedAt)?raw.startedAt:0,finishedAt:Number.isFinite(raw.finishedAt)?raw.finishedAt:null};
}
function noteKey(q){return JSON.stringify([semanticKey(q.type,q.prompt,q.expr),q.correct])}
function cleanNotebook(obj){
 let out={};if(!obj||typeof obj!=='object')return out;
 for(let raw of Object.values(obj)){let q=questionSnapshot(raw?.q);if(!q||!q.choices.includes(raw.lastSelected)||raw.lastSelected===q.correct)continue;
 let key=noteKey(q),wrongCount=Math.max(1,countInt(raw.wrongCount)),reviewStreak=Math.min(2,countInt(raw.reviewStreak)),updated=Number.isFinite(raw.updated)&&raw.updated>=0?raw.updated:0;
 out[key]={q,lastSelected:raw.lastSelected,wrongCount,reviewStreak,updated,lastSource:raw.lastSource==='check'?'check':raw.lastSource==='exam'?'exam':raw.lastSource==='notebook'?'notebook':'practice'};}
 return out;
}
function recordWrong(q,selected,source='practice'){
 let snap=questionSnapshot(q);if(!snap||!snap.choices.includes(selected)||selected===snap.correct)return null;
 let key=noteKey(snap),prior=data.notebook[key];
 data.notebook[key]={q:snap,lastSelected:selected,wrongCount:(prior?.wrongCount||0)+1,reviewStreak:0,updated:Date.now(),lastSource:source};return key;
}
function noteResolved(n){return n.reviewStreak>=2}
function noteCount(){return Object.values(data.notebook).filter(n=>!noteResolved(n)).length}
function captureAssessmentNotes(s){
 if(!s?.assessment||s.notesCaptured)return;
 for(let m of s.mistakes||[])recordWrong(m.q,m.selected,'check');
 s.notesCaptured=true;
}

let data=blank();
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const boundedInt=(x,hi=100000000)=>Number.isInteger(x)&&x>=0&&x<=hi;
function sameMap(a,b){return objectRecord(a)&&objectRecord(b)&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&a[k]===b[k])}
function sameArray(a,b){return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i])}
function addCount(o,k){o[k]=(o[k]||0)+1}
function roundSummary(history){
 let rounds=history.length,best=0,correct=0,c=checkDefault();
 for(const v of history){
  const aided=v>=11,score=aided?v-11:v;correct+=score;best=Math.max(best,score*10);
  if(!aided){c.rounds++;c.last=score*10;c.best=Math.max(c.best,c.last);c.streak=c.last>=90?Math.min(2,c.streak+1):0;if(c.streak===2)c.mastered=true}
 }
 return {rounds,best,correct,checks:c.rounds?{'1':c}:{}};
}
function examSummary(history){return {attempts:history.length,bestCorrect:history.reduce((m,v)=>Math.max(m,v),0),lastCorrect:history.length?history[history.length-1]:0}}
function validSession(s){
 const obj=objectRecord, n=boundedInt;
 if(!obj(s)||![...TYPE_IDS,MIX_ID].includes(s.topic)||s.difficulty!==1||s.assessment!==false||!n(s.limit,10)||s.limit<1||!n(s.attempt,s.limit)||!n(s.correct,s.attempt)||!n(s.hintCount,s.attempt)||typeof s.finished!=='boolean'||typeof s.logged!=='boolean'||typeof s.hint!=='boolean'||typeof s.hintUsed!=='boolean'||s.hint&&!s.hintUsed)return false;
 let q=questionSnapshot(s.q);
 if(!q||q.level!==1||s.q.key!==q.key||!(s.selected===null||q.choices.includes(s.selected))||(s.selected!==null&&s.attempt===0)||s.finished&&(s.attempt!==s.limit||s.selected===null)||s.attempt===s.limit&&s.selected===null)return false;
 if(!Array.isArray(s.retry)||!s.retry.every(x=>TYPE_IDS.includes(x))||new Set(s.retry).size!==s.retry.length||!Array.isArray(s.seen)||s.seen.length>10||!s.seen.every(x=>typeof x==='string'&&x.length<=900)||new Set(s.seen).size!==s.seen.length||!Array.isArray(s.reviewTypes)||!s.reviewTypes.every(x=>TYPE_IDS.includes(x))||!Array.isArray(s.history)||s.history.length!==s.attempt)return false;
 let counts={},errors={},wrong={},right=0,hints=0,seen=[],noteIds=[],wrongIds=[],byType={};
 for(let i=0;i<s.history.length;i++){
  let h=s.history[i],p=h&&recreate(h.type,h.seed);if(!p||typeof h.hintUsed!=='boolean'||!p.choices.includes(h.selected))return false;
  if(!s.notebookReview&&h.type!==s.topic)return false;
  addCount(counts,h.type);seen.push(p.key);noteIds.push(noteKey(p));if(h.hintUsed)hints++;
  const good=h.selected===p.correct;if(!byType[h.type])byType[h.type]={attempt:0,correct:0,errors:{}};let st=byType[h.type];st.attempt++;
  if(good){right++;st.correct++}else{const cause=p.reasons[h.selected]||'calc';addCount(errors,cause);addCount(wrong,h.type);addCount(st.errors,cause);const id=noteKey(p);if(!wrongIds.includes(id))wrongIds.push(id);if(!data.notebook[id])return false;}
 }
 if(s.selected===null){addCount(counts,q.type);seen.push(q.key);noteIds.push(noteKey(q))}
 else{let h=s.history[s.history.length-1];if(h.type!==q.type||h.seed!==q.seed||h.selected!==s.selected||h.hintUsed!==s.hintUsed)return false}
 if(right!==s.correct||hints!==s.hintCount||!sameMap(s.counts,counts)||!sameMap(s.errors,errors)||!sameMap(s.wrong,wrong)||!sameArray(s.wrongNoteIds||[],wrongIds))return false;
 for(let [id,a] of Object.entries(byType)){let st=data.stats[id];if(!st||st.attempt<a.attempt||st.correct<a.correct||st.attempt-st.correct<a.attempt-a.correct||Object.entries(a.errors).some(([k,n])=>(st.errors[k]||0)<n))return false;}
 if(s.notebookReview){
  return !!(s.review&&!s.logged&&Array.isArray(s.noteIds)&&s.noteIds.length===s.limit&&new Set(s.noteIds).size===s.limit&&s.noteIds.every(k=>Object.hasOwn(data.notebook,k))&&n(s.resolvedThisRun,s.correct)&&sameArray(s.noteIds.slice(0,noteIds.length),noteIds)&&s.currentNoteId===noteKey(q)&&data.notebook[s.currentNoteId]?.q.key===q.key&&s.seen.length===0);
 }
 const complete=s.attempt===10;
 if(s.limit!==10||!TYPE_IDS.includes(s.topic)||q.type!==s.topic||s.review||s.reviewTypes.length!==0||!sameArray(s.seen,seen)||new Set(seen).size!==seen.length||s.logged!==complete||s.masteryEvaluated!==(complete&&hints===0))return false;
 if(complete){let h=data.stats[s.topic]?.roundHistory;if(!h||h[h.length-1]!==right+(hints?11:0))return false;}
 return true;
}

function validBackup(o){
 const obj=objectRecord, integer=boundedInt;
 if(!obj(o)||o.app!==BACKUP_APP||o.unitId!==UNIT_ID||o.version!==VERSION||!obj(o.stats)||!obj(o.notebook)||!obj(o.examRecord))return false;
 let e=o.examRecord;
 if(e.unitId!==UNIT_ID||!Array.isArray(e.history)||e.history.length>100000||!e.history.every(x=>integer(x,EXAM_SIZE)))return false;
 const er=examSummary(e.history);if(e.attempts!==er.attempts||e.bestCorrect!==er.bestCorrect||e.lastCorrect!==er.lastCorrect)return false;
 for(let [id,v] of Object.entries(o.stats)){
  if(!TYPE_IDS.includes(Number(id))||String(Number(id))!==id||!obj(v)||!integer(v.attempt)||!integer(v.correct,v.attempt)||!obj(v.checks)||!obj(v.errors)||v.checkAttempt!==0||v.checkCorrect!==0||v.level!==1||v.run!==0||!Array.isArray(v.roundHistory)||v.roundHistory.length>100000||!v.roundHistory.every(x=>integer(x,21)))return false;
  const r=roundSummary(v.roundHistory);
  if(v.rounds!==r.rounds||v.best!==r.best||r.rounds*10>v.attempt||r.correct>v.correct||v.correct-r.correct>v.attempt-r.rounds*10||Object.keys(v.checks).length!==Object.keys(r.checks).length)return false;
  if(r.checks[1]&&!sameMap(v.checks[1],r.checks[1]))return false;
  for(let [k,n] of Object.entries(v.errors))if(!Object.hasOwn(CAUSES,k)||!integer(n,v.attempt-v.correct)||n===0)return false;
  if(sum(Object.values(v.errors))!==v.attempt-v.correct)return false;
 }
 if(e.attempts&&TYPE_IDS.some(t=>!o.stats[t]||o.stats[t].rounds<1||o.stats[t].best<90))return false;
 for(let [key,n] of Object.entries(o.notebook)){
  const q=questionSnapshot(n?.q);if(!q||key!==noteKey(q)||!q.choices.includes(n.lastSelected)||n.lastSelected===q.correct||!integer(n.wrongCount)||n.wrongCount<1||!integer(n.reviewStreak,2)||!Number.isFinite(n.updated)||n.updated<0||!['practice','exam','notebook'].includes(n.lastSource))return false;
 }
 if(e.attempts){let ex=cleanLocalExam(o.lastCompletedExam);if(!ex||!ex.finished||ex.scoreCount!==e.lastCorrect)return false}
 else if(o.lastCompletedExam!=null)return false;
 return true;
}

function validLesson(x){
 try{
 if(!objectRecord(x)||x.version!==VERSION||!validBackup({...x,app:BACKUP_APP,unitId:UNIT_ID}))return false;
 const qualified=TYPE_IDS.every(t=>x.stats[t]?.rounds>0&&x.stats[t].best>=90);
 if(x.exam!=null){
  const ex=cleanLocalExam(x.exam);if(!ex||!qualified)return false;
  if(ex.finished&&(!x.lastCompletedExam||JSON.stringify(ex)!==JSON.stringify(cleanLocalExam(x.lastCompletedExam))))return false;
 }
 if(x.session!=null){const previous=data;data=x;try{if(!validSession(x.session))return false}finally{data=previous}}
 return true;
 }catch{return false}
}
return Object.freeze({unit:1,key:KEY,unitId:UNIT_ID,topics:TOPICS,generate,recreate,snapshot:questionSnapshot,validLesson,esc,formula,prose,accessible,semanticKey});
})(),
(()=>{
const KEY='math_step_g3_7_2_variance_2022_v2', VERSION=9, UNIT_ID='grade3-7-2';
const TOPICS=[{"id":1,"title":"편차의 제곱 구하기","example":"예) 편차가 −3이면 제곱은 9","choices":4},{"id":2,"title":"편차의 제곱의 합 구하기","example":"예) 각 편차를 제곱하여 합하기","choices":4},{"id":3,"title":"편차로 분산 구하기","example":"예) −2, −1, 1, 2의 편차","choices":4},{"id":4,"title":"자료로 분산 구하기","example":"예) 4, 5, 7, 8의 분산","choices":4},{"id":5,"title":"표준편차 구하기","example":"예) 분산이 9일 때","choices":4},{"id":6,"title":"산포도 비교하기","example":"예) 분산 4와 9 비교","choices":3},{"id":7,"title":"자료에서 표준편차 구하기","example":"예) 평균 → 편차 → 분산 → 표준편차","choices":4},{"id":8,"title":"개념 확인 OX","example":"예) 편차·분산·표준편차","choices":2}];
const TYPE_COUNT=TOPICS.length, MIX_ID=TYPE_COUNT+1, EXAM_SIZE=TYPE_COUNT*2, TYPE_IDS=TOPICS.map(t=>t.id), BACKUP_APP="math-step-"+UNIT_ID;
const CAUSES={calc:'계산 및 자료 확인',concept:'개념 구별'};
const MESSAGES={calc:'자료와 조건을 다시 읽고 계산 과정 또는 그래프의 좌표를 확인해 보세요.',concept:'문제에 사용된 개념의 뜻과 조건을 확인해 보세요.'};
let seedState=null;
function randomUnit(){if(seedState===null)return Math.random();seedState=(seedState+0x6D2B79F5)>>>0;let t=seedState;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}
const app=document.querySelector('#app'), rand=(a,b)=>a+Math.floor(randomUnit()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"집중 복습"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){let b=decodeBox(s);if(b)return (b.label?b.label+" ":"")+"상자그림: "+b.a.join(", ");let p=decodePlot(s);if(p)return (p.label?p.label+' ':'')+'산점도 '+p.points.map(q=>'('+q.join(', ')+')').join(', ');return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□]$/.test(ch)?'op':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(s[i]==='²'&&a.length){i++;a[a.length-1]={k:'sq',base:a[a.length-1]}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>2</mn></msup>':'<span class="power">'+each(n.base)+'<sup>2</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){if(decodeBox(s))return boxHTML(s);if(decodePlot(s))return plotHTML(s);if(/[가-힣]/.test(String(s)))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}

function decodePlot(s){
 const m=String(s).match(/^\[\[PLOT:([AB]?)\|((?:\d,\d)(?:;\d,\d){2,8})\]\]$/);
 if(!m)return null;let points=m[2].split(';').map(p=>p.split(',').map(Number));
 if(points.some(p=>p.some(n=>!Number.isInteger(n)||n<0||n>9))||new Set(points.map(p=>p.join(','))).size!==points.length)return null;
 return {label:m[1],points};
}
function plotHTML(s){
 const p=decodePlot(s);if(!p)return esc(s);
 const x=v=>28+v*20,y=v=>220-v*20, ticks=range(1,9);
 const grid=ticks.map(v=>'<path d="M '+x(v)+' 20 V 220 M 28 '+y(v)+' H 228" stroke="#deded9" stroke-width=".75"/><text x="'+x(v)+'" y="235" text-anchor="middle">'+v+'</text><text x="20" y="'+(y(v)+3)+'" text-anchor="end">'+v+'</text>').join('');
 let pts=p.points.map(([a,b])=>'<circle cx="'+x(a)+'" cy="'+y(b)+'" r="4.4" fill="#245e56" stroke="#fff" stroke-width=".5"/>').join('');
 let desc=(p.label?p.label+' 산점도: ':'산점도: ')+p.points.map(q=>'('+q.join(', ')+')').join(', ');
 return '<span class="stat-plot">'+(p.label?'<span class="plot-label">'+esc(p.label)+'</span>':'')+'<svg class="scatter-chart" viewBox="0 0 250 248" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="250" height="248" rx="8" fill="white"/><g fill="#404040" font-family="system-ui,sans-serif" font-size="10">'+grid+'<path d="M 28 16 V 220 H 234 M 24 22 L 28 16 L 32 22 M 228 216 L 234 220 L 228 224" fill="none" stroke="#484848" stroke-width="1.3"/><text x="19" y="234">0</text><text x="238" y="222">x</text><text x="31" y="13">y</text>'+pts+'</g></svg></span>';
}

function decodeBox(s){
 const m=String(s).match(/^\[\[BOX:([AB]?)\|((?:\d{1,2}(?:\.5)?)(?:,\d{1,2}(?:\.5)?){4})\]\]$/);
 if(!m)return null;const a=m[2].split(',').map(Number);
 if(a.some((v,i)=>v<0||v>20||(i>0&&v<a[i-1])))return null;
 return {label:m[1],a};
}
function boxHTML(s){
 const p=decodeBox(s);if(!p)return esc(s);
 const [a,b,c,d,e]=p.a,x=v=>24+v*20;
 const ticks=range(0,20).map(v=>'<path d="M '+x(v)+' 74 V '+(v%2===0?82:78)+'" stroke="#555"/>'+(v%2===0?'<text x="'+x(v)+'" y="99" text-anchor="middle">'+v+'</text>':'')).join('');
 const desc=(p.label?p.label+' ':'')+'상자그림: 최솟값 '+a+', 제1사분위수 '+b+', 중앙값 '+c+', 제3사분위수 '+d+', 최댓값 '+e;
 return '<span class="stat-plot box-plot">'+(p.label?'<span class="plot-label">'+p.label+'</span>':'')+'<svg class="box-chart" viewBox="0 0 448 108" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect width="448" height="108" rx="8" fill="white"/><g font-family="system-ui,sans-serif" font-size="16" fill="#333"><path d="M 24 76 H 424" stroke="#555"/>'+ticks+'<path d="M '+x(a)+' 40 H '+x(e)+' M '+x(a)+' 27 V 53 M '+x(e)+' 27 V 53" stroke="#245e56" stroke-width="2" fill="none"/><rect x="'+x(b)+'" y="22" width="'+(x(d)-x(b))+'" height="36" fill="#dcece7" stroke="#245e56" stroke-width="2"/><path d="M '+x(c)+' 22 V 58" stroke="#245e56" stroke-width="3"/></g></svg></span>';
}

function tableHTML(s){const rows=String(s).split('\n');if(rows.length!==2)return null;const a=rows.map(r=>r.match(/^(자료|도수|x|y)\s*:\s*(.+)$/));if(!a.every(Boolean)||!((a[0][1]==='자료'&&a[1][1]==='도수')||(a[0][1]==='x'&&a[1][1]==='y')))return null;const values=a.map(m=>m[2].split(/\s+/));if(values[0].length!==values[1].length||values[0].length>9||values.some(r=>r.some(v=>!/^[-−]?\d+(?:\.\d+)?$/.test(v))))return null;return '<div class="stat-table-wrap"><table class="stat-table" aria-label="'+(a[0][1]==='x'?'두 변량의 자료':'도수 자료')+'"><tbody>'+a.map((m,i)=>'<tr><th scope="row">'+esc(m[1])+'</th>'+values[i].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
 function prose(s){const table=tableHTML(s);if(table)return table;return String(s).split(/(\[\[BOX:[AB]?\|[0-9,.]+\]\]|\[\[PLOT:[AB]?\|[0-9,;]+\]\]|⟦[^⟧]*⟧)/g).map(x=>decodeBox(x)?boxHTML(x):decodePlot(x)?plotHTML(x):x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
function semanticKey(t,p,e){
 let expr=String(e).replace(/−/g,'-');
 // Normalize unordered data lists, including blanks and text-labelled data.
 expr=expr.replace(/(?:-?\d+(?:\.\d+)?|□)(?:, (?:-?\d+(?:\.\d+)?|□)){2,}/g,s=>s.split(', ').sort((a,b)=>a==='□'?1:b==='□'?-1:Number(a)-Number(b)).join(','));
 expr=expr.replace(/\[\[PLOT:([AB]?)\|([0-9,;]+)\]\]/g,(_,lab,pts)=>'[[PLOT:'+lab+'|'+pts.split(';').sort().join(';')+']]');
 return t+'|'+p+'|'+expr;
}
function valueKey(s){let v=String(s).replace(/^−/,'-');if(/^-?\d+(?:\.\d+)?$/.test(v))return 'num:'+Number(v);let m=v.match(/^√\{(\d+(?:\.\d+)?)\}$/);if(m)return 'num:'+Math.sqrt(Number(m[1]));return 'text:'+v}
const sum=a=>a.reduce((s,v)=>s+v,0), avg=a=>sum(a)/a.length, sort=a=>[...a].sort((a,b)=>a-b);
const display=n=>String(n).replace(/^-/,'−'), list=a=>a.map(display).join(', '), textList=a=>list(a);
const nums=(ans,alts=[])=>[...new Set([ans,...alts,ans+1,ans+2,ans+3,ans-1,ans-2].map(display))].slice(0,4);
const mk=(t,p,e,a,opts,h,x,ox=false)=>{
 a=String(a);const c=ox?['O','X']:shuffle([...new Set([a,...opts.map(String)])].slice(0,TOPICS[t-1].choices||4));
 if(c.length!==(ox?2:TOPICS[t-1].choices||4))throw Error('선택지 부족');
 return {type:t,level:1,prompt:p,expr:e,correct:a,choices:c,reasons:Object.fromEntries(c.filter(v=>v!==a).map(v=>[v,ox?'concept':'calc'])),hint:h,explain:x,textExpr:true,ox,key:semanticKey(t,p,e)};
};
const qnum=(t,p,e,a,alts,h,x)=>mk(t,p,e,display(a),nums(a,alts),h,x);
const qox=(t,e,yes,h,x)=>mk(t,'다음 설명이 옳을까요?',e,yes?'O':'X',[],h,x,true);
const dataNear=(n,m)=>{let a=Array.from({length:n-1},()=>rand(-3,3));a.push(-sum(a));if(Math.abs(a[n-1])>5)return dataNear(n,m);return shuffle(a.map(d=>m+d))};
const median=a=>{let b=sort(a),m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2};
const variance=a=>avg(a.map(v=>(v-avg(a))**2));
const sqrtText=v=>Number.isInteger(Math.sqrt(v))?String(Math.sqrt(v)):rad(String(v));
const rootOptions=v=>[sqrtText(v),sqrtText(v+1),sqrtText(v+4),sqrtText(v+9),display(v),display(v+2),display(v+5)];

function generate72(t){
 let m=rand(7,25),d=rand(-6,6),x=m+d, ds,a,v,n,ans,k,ex;
 if(t===1){let ans=d*d;return qnum(t,'다음 편차의 제곱을 구하세요.','편차: '+display(d),ans,[d,-ans,2*ans],'편차 자체가 음수여도 제곱은 0 이상입니다.',mark('('+display(d)+')²='+ans)+'입니다.');}
 if(t===2){let p=rand(1,9),q=rand(1,9);ds=shuffle([-p,p,-q,q]);let ans=sum(ds.map(v=>v*v));return qnum(t,'다음 편차의 제곱의 합을 구하세요.',list(ds),ans,[0,ans/4,sum(ds.map(Math.abs))],'편차를 각각 제곱한 뒤 더하세요.','각 편차의 제곱은 '+list(ds.map(v=>v*v))+'입니다. 합은 '+ans+'입니다.');}
 if(t===3){
  let p=rand(1,9),q=rand(1,9);ds=shuffle([-p,p,-q,q]);v=avg(ds.map(u=>u*u));
  return qnum(t,'다음 편차로 분산을 구하세요.',list(ds),v,[sum(ds.map(u=>u*u)),0,v+1],'각 편차를 제곱하여 더한 뒤 편차의 개수로 나누세요.','편차의 제곱의 합은 '+sum(ds.map(u=>u*u))+'이고, 편차는 4개입니다. 분산은 '+mark(sum(ds.map(u=>u*u))+'÷4='+v)+'입니다.');
 }
 if(t===4){
  if(rand(0,3)===0){
   let d=pick([2,4]),f=rand(1,3),a=[m-d,m,m+d],freq=[f,8-2*f,f],sq=2*f*d*d,v=sq/8;
   return qnum(t,'다음 도수 자료의 분산을 구하세요.','자료: '+a.join('　')+'\n도수: '+freq.join('　'),v,[sq,m,d*d],'평균을 구하고, 각 편차의 제곱에 도수를 곱하여 더한 뒤 전체 도수로 나누세요.','평균은 '+m+'입니다. 편차는 '+list([-d,0,d])+'이고 편차 제곱에 도수를 곱한 합은 '+sq+'입니다. 분산은 '+mark(sq+'÷8='+v)+'입니다.');
  }
  let p=rand(1,7),q=rand(1,7);ds=shuffle([-p,p,-q,q]);a=ds.map(u=>u+m);v=variance(a);
  return qnum(t,'다음 자료의 분산을 구하세요.',list(a),v,[m,sum(ds.map(u=>u*u)),avg(a),Math.floor(v)+1],'먼저 평균, 그다음 편차를 구하고 편차의 제곱의 평균을 구하세요.','평균은 '+m+', 편차는 '+list(ds)+', 편차의 제곱의 합은 '+sum(ds.map(u=>u*u))+'입니다. 분산은 '+mark(sum(ds.map(u=>u*u))+'÷4='+v)+'입니다.');
 }
 if(t===5){
  v=pick([0,1,2,3,4,5,6,7,8,9,10,12,15,16,18,20,25,36,49,64,81]);ans=sqrtText(v);
  // Do not offer equivalent radical and integer forms.
  let vals=[v,v+1,v+4,v+9,v+16].map(sqrtText);
  return mk(t,'분산이 다음과 같을 때 표준편차를 구하세요.','분산: '+v,ans,vals,'표준편차는 분산의 음이 아닌 제곱근입니다.','표준편차는 '+mark(rad(String(v)))+(ans===rad(String(v))?'입니다.':' = '+ans+'입니다.'));
 }
 if(t===6){
  let p=rand(1,7),q=rand(0,6),v1=p*p,v2=q*q; if(rand(0,1)){[v1,v2]=[v2,v1]}
  let mode=rand(0,1),a1=mode?Math.sqrt(v1):v1,a2=mode?Math.sqrt(v2):v2,tag=mode?'표준편차':'분산',ans=v1<v2?'A 자료':v1>v2?'B 자료':'같다';
  return mk(t,'두 자료의 평균이 같을 때, 어느 자료의 산포도가 더 작은가요?','A 자료 '+tag+': '+a1+'\nB 자료 '+tag+': '+a2,ans,['A 자료','B 자료','같다'],tag+'가 작을수록 평균 주위에 더 모여 있습니다.',v1===v2?tag+'가 같으므로 산포도가 같습니다.':tag+'가 더 작은 '+ans+'가 평균 주위에 더 모여 있습니다.');
 }
 if(t===7){
  let m=rand(8,25),p=rand(0,7),q=pick(range(0,7).filter(x=>x%2===p%2)),ds=shuffle([-p,p,-q,q]),a=ds.map(x=>x+m);
  const v=ds.reduce((r,x)=>r+x*x,0)/ds.length,ans=sqrtText(v),alts=[v,v+1,v+4,v+9,v+16].map(sqrtText);
  return mk(t,'다음 자료의 표준편차를 구하세요.',list(a),ans,alts,'평균을 구하고 편차를 각각 제곱한 뒤 그 평균(분산)의 음이 아닌 제곱근을 구하세요.','평균: '+m+'\n편차: '+list(ds)+'\n편차의 제곱의 합: '+sum(ds.map(x=>x*x))+'\n분산: '+mark(sum(ds.map(x=>x*x))+'÷'+ds.length+'='+v)+'\n표준편차: '+mark(rad(String(v)))+(ans===rad(String(v))?'':' = '+ans));
 }
 let p=rand(0,11),yes=rand(0,1)===1;
 switch(rand(0,2)){
 case 0:return qox(t,'분산이 '+p*p+'이면 표준편차는 '+(yes?p:p+1)+'이다.',yes,'표준편차는 분산의 음이 아닌 제곱근입니다.','분산 '+p*p+'의 음이 아닌 제곱근은 '+p+'입니다.');
 case 1:return qox(t,'평균이 '+m+'이고 변량이 '+x+'이면 편차는 '+display(yes?d:d+1)+'이다.',yes,'변량에서 평균을 빼세요.','편차 = '+mark(x+'−'+m+'='+display(d))+'입니다.');
 default:return qox(t,'분산이 '+p+'인 자료의 모든 변량에 '+rand(1,10)+'을 더하면 분산은 '+(yes?p:p+1)+'이다.',yes,'모든 변량과 평균에 같은 수를 더하면 편차는 변하지 않아요.','각 변량과 평균이 똑같이 변하므로 각 편차와 분산은 변하지 않습니다.');
 }
}


function recreate(type,seed){
 if(!TYPE_IDS.includes(type)||!Number.isInteger(seed)||seed<0||seed>4294967295)return null;
 const prior=seedState;seedState=seed;
 try{return {...generate72(type),seed}}finally{seedState=prior}
}
function generate(type){if(!TYPE_IDS.includes(type))throw Error("잘못된 유형");return recreate(type,Math.floor(Math.random()*4294967296))}
function checkDefault(){return {rounds:0,best:0,last:0,streak:0,mastered:false}}
function cleanChecks(obj){let out={};for(let level of [1,2,3]){let x=obj?.[level];if(!x||typeof x!=='object')continue;let c=checkDefault();c.rounds=countInt(x.rounds);c.best=Math.min(100,countInt(x.best));c.last=Math.min(100,countInt(x.last));c.streak=Math.min(2,c.rounds,countInt(x.streak));c.mastered=!!(x.mastered&&c.rounds>=2&&c.best>=90);if(c.streak===2)c.mastered=true;out[level]=c}return out}
function statDefault(){return {attempt:0,correct:0,best:0,rounds:0,level:1,run:0,errors:{},checks:{},checkAttempt:0,checkCorrect:0,roundHistory:[]}}
const countInt=(n,max=100000000)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
function cleanErrors(e){let out={};for(let k of Object.keys(CAUSES)){let n=countInt(e?.[k]);if(n)out[k]=n}return out}
function cleanStats(obj){let out={};for(let t of TOPICS){let v=obj?.[t.id];if(!v)continue;out[t.id]={...statDefault(),attempt:v.attempt,correct:v.correct,best:v.best,rounds:v.rounds,errors:{...v.errors},checks:v.checks[1]?{'1':{...v.checks[1]}}:{},roundHistory:[...v.roundHistory]}}return out}
function blankExamRecord(){return {unitId:UNIT_ID,attempts:0,bestCorrect:0,lastCorrect:0,history:[]}}
function cleanExamRecord(v){return {...blankExamRecord(),attempts:v.attempts,bestCorrect:v.bestCorrect,lastCorrect:v.lastCorrect,history:[...v.history]}}
const blank=()=>({version:VERSION,mode:10,difficulty:1,learning:'practice',stats:{},notebook:{},session:null,exam:null,lastCompletedExam:null,examRecord:blankExamRecord()});
function questionSnapshot(q){
 if(!q||q.level!==1||!Array.isArray(q.choices)||q.choices.length!==topic(q.type).choices||!q.choices.every(v=>typeof v==='string'&&v.length<=200)||new Set(q.choices.map(valueKey)).size!==q.choices.length)return null;
 let expected;try{expected=recreate(q.type,q.seed)}catch(e){return null}if(!expected)return null;
 for(const k of ['type','level','prompt','expr','correct','hint','explain','textExpr','ox','key','seed'])if(q[k]!==expected[k])return null;
 if(q.choices.length!==expected.choices.length||!q.choices.every(v=>expected.choices.includes(v))||!sameMap(q.reasons,expected.reasons))return null;
 // Reject every malformed or incomplete graph marker, not only fully closed matches.
 for(const text of [q.expr,q.correct,q.hint,q.explain,...q.choices]){
  let rest=text.replace(/\[\[(?:BOX|PLOT):[^\]]*\]\]/g,token=>(decodeBox(token)||decodePlot(token))?'':'[[INVALID]]');
  if(rest.includes('[[')||rest.includes(']]'))return null;
 }
 return {...expected,choices:[...q.choices]};
}
function examDistributionOK(qs){return qs.length===EXAM_SIZE&&TYPE_IDS.every(t=>qs.filter(q=>q.type===t).length===2)}
function cleanLocalExam(raw){
 if(!raw||typeof raw.finished!=='boolean'||!Number.isInteger(raw.index)||raw.index<0||raw.index>=EXAM_SIZE||typeof raw.id!=='string'||!raw.id.startsWith(UNIT_ID+'-')||raw.id.length>180||!Number.isFinite(raw.startedAt)||raw.startedAt<0||(raw.finished?(!Number.isFinite(raw.finishedAt)||raw.finishedAt<raw.startedAt):(raw.finishedAt!=null))||!Array.isArray(raw.questions)||raw.questions.length!==EXAM_SIZE||!Array.isArray(raw.answers)||raw.answers.length!==EXAM_SIZE)return null;
 let ids=new Set(),keys=new Set(),qs=[];
 for(let [i,q] of raw.questions.entries()){
  let snap=questionSnapshot(q);if(!snap||snap.level!==1||q.id!==raw.id+'-'+(i+1)||ids.has(q.id)||keys.has(snap.key))return null;
  ids.add(q.id);keys.add(snap.key);qs.push({...snap,id:q.id});
 }
 if(!examDistributionOK(qs)||!raw.answers.every((v,i)=>v===null||qs[i].choices.includes(v)))return null;
 if(raw.finished&&raw.answers.some(v=>v===null))return null;
 let n=raw.finished?qs.filter((q,i)=>q.correct===raw.answers[i]).length:0;if(raw.scoreCount!==n)return null;
 return {id:raw.id,questions:qs,answers:[...raw.answers],index:Math.min(EXAM_SIZE-1,countInt(raw.index)),finished:!!raw.finished,scoreCount:n,startedAt:Number.isFinite(raw.startedAt)?raw.startedAt:0,finishedAt:Number.isFinite(raw.finishedAt)?raw.finishedAt:null};
}
function noteKey(q){return JSON.stringify([semanticKey(q.type,q.prompt,q.expr),q.correct])}
function cleanNotebook(obj){
 let out={};if(!obj||typeof obj!=='object')return out;
 for(let raw of Object.values(obj)){let q=questionSnapshot(raw?.q);if(!q||!q.choices.includes(raw.lastSelected)||raw.lastSelected===q.correct)continue;
 let key=noteKey(q),wrongCount=Math.max(1,countInt(raw.wrongCount)),reviewStreak=Math.min(2,countInt(raw.reviewStreak)),updated=Number.isFinite(raw.updated)&&raw.updated>=0?raw.updated:0;
 out[key]={q,lastSelected:raw.lastSelected,wrongCount,reviewStreak,updated,lastSource:raw.lastSource==='check'?'check':raw.lastSource==='exam'?'exam':raw.lastSource==='notebook'?'notebook':'practice'};}
 return out;
}
function recordWrong(q,selected,source='practice'){
 let snap=questionSnapshot(q);if(!snap||!snap.choices.includes(selected)||selected===snap.correct)return null;
 let key=noteKey(snap),prior=data.notebook[key];
 data.notebook[key]={q:snap,lastSelected:selected,wrongCount:(prior?.wrongCount||0)+1,reviewStreak:0,updated:Date.now(),lastSource:source};return key;
}
function noteResolved(n){return n.reviewStreak>=2}
function noteCount(){return Object.values(data.notebook).filter(n=>!noteResolved(n)).length}
function captureAssessmentNotes(s){
 if(!s?.assessment||s.notesCaptured)return;
 for(let m of s.mistakes||[])recordWrong(m.q,m.selected,'check');
 s.notesCaptured=true;
}

let data=blank();
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const boundedInt=(x,hi=100000000)=>Number.isInteger(x)&&x>=0&&x<=hi;
function sameMap(a,b){return objectRecord(a)&&objectRecord(b)&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&a[k]===b[k])}
function sameArray(a,b){return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i])}
function addCount(o,k){o[k]=(o[k]||0)+1}
function roundSummary(history){
 let rounds=history.length,best=0,correct=0,c=checkDefault();
 for(const v of history){
  const aided=v>=11,score=aided?v-11:v;correct+=score;best=Math.max(best,score*10);
  if(!aided){c.rounds++;c.last=score*10;c.best=Math.max(c.best,c.last);c.streak=c.last>=90?Math.min(2,c.streak+1):0;if(c.streak===2)c.mastered=true}
 }
 return {rounds,best,correct,checks:c.rounds?{'1':c}:{}};
}
function examSummary(history){return {attempts:history.length,bestCorrect:history.reduce((m,v)=>Math.max(m,v),0),lastCorrect:history.length?history[history.length-1]:0}}
function validSession(s){
 const obj=objectRecord, n=boundedInt;
 if(!obj(s)||![...TYPE_IDS,MIX_ID].includes(s.topic)||s.difficulty!==1||s.assessment!==false||!n(s.limit,10)||s.limit<1||!n(s.attempt,s.limit)||!n(s.correct,s.attempt)||!n(s.hintCount,s.attempt)||typeof s.finished!=='boolean'||typeof s.logged!=='boolean'||typeof s.hint!=='boolean'||typeof s.hintUsed!=='boolean'||s.hint&&!s.hintUsed)return false;
 let q=questionSnapshot(s.q);
 if(!q||q.level!==1||s.q.key!==q.key||!(s.selected===null||q.choices.includes(s.selected))||(s.selected!==null&&s.attempt===0)||s.finished&&(s.attempt!==s.limit||s.selected===null)||s.attempt===s.limit&&s.selected===null)return false;
 if(!Array.isArray(s.retry)||!s.retry.every(x=>TYPE_IDS.includes(x))||new Set(s.retry).size!==s.retry.length||!Array.isArray(s.seen)||s.seen.length>10||!s.seen.every(x=>typeof x==='string'&&x.length<=900)||new Set(s.seen).size!==s.seen.length||!Array.isArray(s.reviewTypes)||!s.reviewTypes.every(x=>TYPE_IDS.includes(x))||!Array.isArray(s.history)||s.history.length!==s.attempt)return false;
 let counts={},errors={},wrong={},right=0,hints=0,seen=[],noteIds=[],wrongIds=[],byType={};
 for(let i=0;i<s.history.length;i++){
  let h=s.history[i],p=h&&recreate(h.type,h.seed);if(!p||typeof h.hintUsed!=='boolean'||!p.choices.includes(h.selected))return false;
  if(!s.notebookReview&&h.type!==s.topic)return false;
  addCount(counts,h.type);seen.push(p.key);noteIds.push(noteKey(p));if(h.hintUsed)hints++;
  const good=h.selected===p.correct;if(!byType[h.type])byType[h.type]={attempt:0,correct:0,errors:{}};let st=byType[h.type];st.attempt++;
  if(good){right++;st.correct++}else{const cause=p.reasons[h.selected]||'calc';addCount(errors,cause);addCount(wrong,h.type);addCount(st.errors,cause);const id=noteKey(p);if(!wrongIds.includes(id))wrongIds.push(id);if(!data.notebook[id])return false;}
 }
 if(s.selected===null){addCount(counts,q.type);seen.push(q.key);noteIds.push(noteKey(q))}
 else{let h=s.history[s.history.length-1];if(h.type!==q.type||h.seed!==q.seed||h.selected!==s.selected||h.hintUsed!==s.hintUsed)return false}
 if(right!==s.correct||hints!==s.hintCount||!sameMap(s.counts,counts)||!sameMap(s.errors,errors)||!sameMap(s.wrong,wrong)||!sameArray(s.wrongNoteIds||[],wrongIds))return false;
 for(let [id,a] of Object.entries(byType)){let st=data.stats[id];if(!st||st.attempt<a.attempt||st.correct<a.correct||st.attempt-st.correct<a.attempt-a.correct||Object.entries(a.errors).some(([k,n])=>(st.errors[k]||0)<n))return false;}
 if(s.notebookReview){
  return !!(s.review&&!s.logged&&Array.isArray(s.noteIds)&&s.noteIds.length===s.limit&&new Set(s.noteIds).size===s.limit&&s.noteIds.every(k=>Object.hasOwn(data.notebook,k))&&n(s.resolvedThisRun,s.correct)&&sameArray(s.noteIds.slice(0,noteIds.length),noteIds)&&s.currentNoteId===noteKey(q)&&data.notebook[s.currentNoteId]?.q.key===q.key&&s.seen.length===0);
 }
 const complete=s.attempt===10;
 if(s.limit!==10||!TYPE_IDS.includes(s.topic)||q.type!==s.topic||s.review||s.reviewTypes.length!==0||!sameArray(s.seen,seen)||new Set(seen).size!==seen.length||s.logged!==complete||s.masteryEvaluated!==(complete&&hints===0))return false;
 if(complete){let h=data.stats[s.topic]?.roundHistory;if(!h||h[h.length-1]!==right+(hints?11:0))return false;}
 return true;
}

function validBackup(o){
 const obj=objectRecord, integer=boundedInt;
 if(!obj(o)||o.app!==BACKUP_APP||o.unitId!==UNIT_ID||o.version!==VERSION||!obj(o.stats)||!obj(o.notebook)||!obj(o.examRecord))return false;
 let e=o.examRecord;
 if(e.unitId!==UNIT_ID||!Array.isArray(e.history)||e.history.length>100000||!e.history.every(x=>integer(x,EXAM_SIZE)))return false;
 const er=examSummary(e.history);if(e.attempts!==er.attempts||e.bestCorrect!==er.bestCorrect||e.lastCorrect!==er.lastCorrect)return false;
 for(let [id,v] of Object.entries(o.stats)){
  if(!TYPE_IDS.includes(Number(id))||String(Number(id))!==id||!obj(v)||!integer(v.attempt)||!integer(v.correct,v.attempt)||!obj(v.checks)||!obj(v.errors)||v.checkAttempt!==0||v.checkCorrect!==0||v.level!==1||v.run!==0||!Array.isArray(v.roundHistory)||v.roundHistory.length>100000||!v.roundHistory.every(x=>integer(x,21)))return false;
  const r=roundSummary(v.roundHistory);
  if(v.rounds!==r.rounds||v.best!==r.best||r.rounds*10>v.attempt||r.correct>v.correct||v.correct-r.correct>v.attempt-r.rounds*10||Object.keys(v.checks).length!==Object.keys(r.checks).length)return false;
  if(r.checks[1]&&!sameMap(v.checks[1],r.checks[1]))return false;
  for(let [k,n] of Object.entries(v.errors))if(!Object.hasOwn(CAUSES,k)||!integer(n,v.attempt-v.correct)||n===0)return false;
  if(sum(Object.values(v.errors))!==v.attempt-v.correct)return false;
 }
 if(e.attempts&&TYPE_IDS.some(t=>!o.stats[t]||o.stats[t].rounds<1||o.stats[t].best<90))return false;
 for(let [key,n] of Object.entries(o.notebook)){
  const q=questionSnapshot(n?.q);if(!q||key!==noteKey(q)||!q.choices.includes(n.lastSelected)||n.lastSelected===q.correct||!integer(n.wrongCount)||n.wrongCount<1||!integer(n.reviewStreak,2)||!Number.isFinite(n.updated)||n.updated<0||!['practice','exam','notebook'].includes(n.lastSource))return false;
 }
 if(e.attempts){let ex=cleanLocalExam(o.lastCompletedExam);if(!ex||!ex.finished||ex.scoreCount!==e.lastCorrect)return false}
 else if(o.lastCompletedExam!=null)return false;
 return true;
}

function validLesson(x){
 try{
 if(!objectRecord(x)||x.version!==VERSION||!validBackup({...x,app:BACKUP_APP,unitId:UNIT_ID}))return false;
 const qualified=TYPE_IDS.every(t=>x.stats[t]?.rounds>0&&x.stats[t].best>=90);
 if(x.exam!=null){
  const ex=cleanLocalExam(x.exam);if(!ex||!qualified)return false;
  if(ex.finished&&(!x.lastCompletedExam||JSON.stringify(ex)!==JSON.stringify(cleanLocalExam(x.lastCompletedExam))))return false;
 }
 if(x.session!=null){const previous=data;data=x;try{if(!validSession(x.session))return false}finally{data=previous}}
 return true;
 }catch{return false}
}
return Object.freeze({unit:2,key:KEY,unitId:UNIT_ID,topics:TOPICS,generate,recreate,snapshot:questionSnapshot,validLesson,esc,formula,prose,accessible,semanticKey});
})(),
(()=>{
const KEY='math_step_g3_7_3_boxplot_2022_v2', VERSION=9, UNIT_ID='grade3-7-3';
const TOPICS=[{"id":1,"title":"제1사분위수 구하기","example":"예) 아래쪽 절반의 중앙값","choices":4},{"id":2,"title":"제2사분위수 구하기","example":"예) 전체 자료의 중앙값","choices":4},{"id":3,"title":"제3사분위수 구하기","example":"예) 위쪽 절반의 중앙값","choices":4},{"id":4,"title":"상자그림 읽기","example":"예) 다섯 값 읽기","choices":4},{"id":5,"title":"자료에 맞는 상자그림 고르기","example":"예) 다섯 값으로 나타내기","choices":4},{"id":6,"title":"두 상자그림 비교하기","example":"예) 중앙값과 상자의 길이 비교","choices":3},{"id":7,"title":"두 집단의 분포 해석하기","example":"예) 실제 기록의 중심과 퍼진 정도","choices":4},{"id":8,"title":"상자그림 구성하는 다섯 값 고르기","example":"예) 최솟값부터 최댓값까지","choices":4},{"id":9,"title":"개념 확인 OX","example":"예) 사분위수와 상자그림","choices":2}];
const TYPE_COUNT=TOPICS.length, MIX_ID=TYPE_COUNT+1, EXAM_SIZE=TYPE_COUNT*2, TYPE_IDS=TOPICS.map(t=>t.id), BACKUP_APP="math-step-"+UNIT_ID;
const CAUSES={calc:'계산 및 자료 확인',concept:'개념 구별'};
const MESSAGES={calc:'자료와 조건을 다시 읽고 계산 과정 또는 그래프의 좌표를 확인해 보세요.',concept:'문제에 사용된 개념의 뜻과 조건을 확인해 보세요.'};
let seedState=null;
function randomUnit(){if(seedState===null)return Math.random();seedState=(seedState+0x6D2B79F5)>>>0;let t=seedState;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}
const app=document.querySelector('#app'), rand=(a,b)=>a+Math.floor(randomUnit()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>BoxTask.clean(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"집중 복습"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){let b=decodeBox(s);if(b)return (b.label?b.label+" ":"")+"상자그림: "+b.a.join(", ");let p=decodePlot(s);if(p)return (p.label?p.label+' ':'')+'산점도 '+p.points.map(q=>'('+q.join(', ')+')').join(', ');return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□]$/.test(ch)?'op':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(s[i]==='²'&&a.length){i++;a[a.length-1]={k:'sq',base:a[a.length-1]}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>2</mn></msup>':'<span class="power">'+each(n.base)+'<sup>2</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){if(typeof s==='string'&&s.includes(', ')){
 const sketch=BoxTask.review(s);if(sketch)return sketch;
 }if(decodeBox(s))return boxHTML(s);if(decodePlot(s))return plotHTML(s);if(/[가-힣]/.test(String(s)))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}

function decodePlot(s){
 const m=String(s).match(/^\[\[PLOT:([AB]?)\|((?:\d,\d)(?:;\d,\d){2,8})\]\]$/);
 if(!m)return null;let points=m[2].split(';').map(p=>p.split(',').map(Number));
 if(points.some(p=>p.some(n=>!Number.isInteger(n)||n<0||n>9))||new Set(points.map(p=>p.join(','))).size!==points.length)return null;
 return {label:m[1],points};
}
function plotHTML(s){
 const p=decodePlot(s);if(!p)return esc(s);
 const x=v=>28+v*20,y=v=>220-v*20, ticks=range(1,9);
 const grid=ticks.map(v=>'<path d="M '+x(v)+' 20 V 220 M 28 '+y(v)+' H 228" stroke="#deded9" stroke-width=".75"/><text x="'+x(v)+'" y="235" text-anchor="middle">'+v+'</text><text x="20" y="'+(y(v)+3)+'" text-anchor="end">'+v+'</text>').join('');
 let pts=p.points.map(([a,b])=>'<circle cx="'+x(a)+'" cy="'+y(b)+'" r="4.4" fill="#245e56" stroke="#fff" stroke-width=".5"/>').join('');
 let desc=(p.label?p.label+' 산점도: ':'산점도: ')+p.points.map(q=>'('+q.join(', ')+')').join(', ');
 return '<span class="stat-plot">'+(p.label?'<span class="plot-label">'+esc(p.label)+'</span>':'')+'<svg class="scatter-chart" viewBox="0 0 250 248" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="250" height="248" rx="8" fill="white"/><g fill="#404040" font-family="system-ui,sans-serif" font-size="10">'+grid+'<path d="M 28 16 V 220 H 234 M 24 22 L 28 16 L 32 22 M 228 216 L 234 220 L 228 224" fill="none" stroke="#484848" stroke-width="1.3"/><text x="19" y="234">0</text><text x="238" y="222">x</text><text x="31" y="13">y</text>'+pts+'</g></svg></span>';
}

function decodeBox(s){
 const m=String(s).match(/^\[\[BOX:([AB]?)\|((?:\d{1,2}(?:\.5)?)(?:,\d{1,2}(?:\.5)?){4})\]\]$/);
 if(!m)return null;const a=m[2].split(',').map(Number);
 if(a.some((v,i)=>v<0||v>20||(i>0&&v<a[i-1])))return null;
 return {label:m[1],a};
}
function boxHTML(s){
 const p=decodeBox(s);if(!p)return esc(s);
 const [a,b,c,d,e]=p.a,x=v=>24+v*20;
 const halfTicks=range(0,39).map(i=>i/2+.5).filter(v=>!Number.isInteger(v)).map(v=>'<path d="M '+x(v)+' 76 V 79" stroke="#aaa"/>').join('');
 const ticks=range(0,20).map(v=>'<path d="M '+x(v)+' 74 V '+(v%2===0?82:78)+'" stroke="#555"/>'+(v%2===0?'<text x="'+x(v)+'" y="99" text-anchor="middle">'+v+'</text>':'')).join('');
 const desc=(p.label?p.label+' ':'')+'상자그림: 최솟값 '+a+', 제1사분위수 '+b+', 중앙값 '+c+', 제3사분위수 '+d+', 최댓값 '+e;
 return '<span class="stat-plot box-plot">'+(p.label?'<span class="plot-label">'+p.label+'</span>':'')+'<svg class="box-chart" viewBox="0 0 448 108" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect width="448" height="108" rx="8" fill="white"/><g font-family="system-ui,sans-serif" font-size="16" fill="#333"><path d="M 24 76 H 424" stroke="#555"/>'+halfTicks+ticks+[...new Set(p.a)].map(v=>'<path d="M '+x(v)+' 60 V 75" stroke="#9aa9a5" stroke-dasharray="2 2"/>').join('')+'<path d="M '+x(a)+' 40 H '+x(e)+' M '+x(a)+' 27 V 53 M '+x(e)+' 27 V 53" stroke="#245e56" stroke-width="2" fill="none"/><rect x="'+x(b)+'" y="22" width="'+(x(d)-x(b))+'" height="36" fill="#dcece7" stroke="#245e56" stroke-width="2"/><path d="M '+x(c)+' 22 V 58" stroke="#245e56" stroke-width="3"/></g></svg></span>';
}

function tableHTML(s){const rows=String(s).split('\n');if(rows.length!==2)return null;const a=rows.map(r=>r.match(/^(자료|도수|x|y)\s*:\s*(.+)$/));if(!a.every(Boolean)||!((a[0][1]==='자료'&&a[1][1]==='도수')||(a[0][1]==='x'&&a[1][1]==='y')))return null;const values=a.map(m=>m[2].split(/\s+/));if(values[0].length!==values[1].length||values[0].length>9||values.some(r=>r.some(v=>!/^[-−]?\d+(?:\.\d+)?$/.test(v))))return null;return '<div class="stat-table-wrap"><table class="stat-table" aria-label="'+(a[0][1]==='x'?'두 변량의 자료':'도수 자료')+'"><tbody>'+a.map((m,i)=>'<tr><th scope="row">'+esc(m[1])+'</th>'+values[i].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
 function prose(s){const table=tableHTML(s);if(table)return table;return String(s).split(/(\[\[BOX:[AB]?\|[0-9,.]+\]\]|\[\[PLOT:[AB]?\|[0-9,;]+\]\]|⟦[^⟧]*⟧)/g).map(x=>decodeBox(x)?boxHTML(x):decodePlot(x)?plotHTML(x):x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
function semanticKey(t,p,e){
 let expr=String(e).replace(/−/g,'-');
 // Normalize unordered data lists, including blanks and text-labelled data.
 expr=expr.replace(/(?:-?\d+(?:\.\d+)?|□)(?:, (?:-?\d+(?:\.\d+)?|□)){2,}/g,s=>s.split(', ').sort((a,b)=>a==='□'?1:b==='□'?-1:Number(a)-Number(b)).join(','));
 expr=expr.replace(/\[\[PLOT:([AB]?)\|([0-9,;]+)\]\]/g,(_,lab,pts)=>'[[PLOT:'+lab+'|'+pts.split(';').sort().join(';')+']]');
 return t+'|'+p+'|'+expr;
}
function valueKey(s){let v=String(s).replace(/^−/,'-');if(/^-?\d+(?:\.\d+)?$/.test(v))return 'num:'+Number(v);let m=v.match(/^√\{(\d+(?:\.\d+)?)\}$/);if(m)return 'num:'+Math.sqrt(Number(m[1]));return 'text:'+v}
const sum=a=>a.reduce((s,v)=>s+v,0), avg=a=>sum(a)/a.length, sort=a=>[...a].sort((a,b)=>a-b);
const display=n=>String(n).replace(/^-/,'−'), list=a=>a.map(display).join(', '), textList=a=>list(a);
const nums=(ans,alts=[])=>[...new Set([ans,...alts,ans+1,ans+2,ans+3,ans-1,ans-2].map(display))].slice(0,4);
const mk=(t,p,e,a,opts,h,x,ox=false)=>{
 a=String(a);const c=ox?['O','X']:shuffle([...new Set([a,...opts.map(String)])].slice(0,TOPICS[t-1].choices||4));
 if(c.length!==(ox?2:TOPICS[t-1].choices||4))throw Error('선택지 부족');
 return {type:t,level:1,prompt:p,expr:e,correct:a,choices:c,reasons:Object.fromEntries(c.filter(v=>v!==a).map(v=>[v,ox?'concept':'calc'])),hint:h,explain:x,textExpr:true,ox,key:semanticKey(t,p,e)};
};
const qnum=(t,p,e,a,alts,h,x)=>mk(t,p,e,display(a),nums(a,alts),h,x);
const qox=(t,e,yes,h,x)=>mk(t,'다음 설명이 옳을까요?',e,yes?'O':'X',[],h,x,true);
const dataNear=(n,m)=>{let a=Array.from({length:n-1},()=>rand(-3,3));a.push(-sum(a));if(Math.abs(a[n-1])>5)return dataNear(n,m);return shuffle(a.map(d=>m+d))};
const median=a=>{let b=sort(a),m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2};
const variance=a=>avg(a.map(v=>(v-avg(a))**2));
const sqrtText=v=>Number.isInteger(Math.sqrt(v))?String(Math.sqrt(v)):rad(String(v));
const rootOptions=v=>[sqrtText(v),sqrtText(v+1),sqrtText(v+4),sqrtText(v+9),display(v),display(v+2),display(v+5)];

const box=(a,label='')=>'[[BOX:'+label+'|'+a.join(',')+']]';
function quartiles(a){
 let b=sort(a),n=b.length,k=Math.floor(n/2);
 return [b[0],median(b.slice(0,k)),median(b),median(b.slice(n-k)),b[n-1]];
}
const quartileRule='사분위수 계산 약속: 자료를 크기순으로 정렬합니다. 홀수 개이면 가운데 값(Q2)을 두 절반에서 제외하고, 짝수 개이면 똑같은 개수로 나눕니다. 각 절반의 중앙값이 Q1과 Q3입니다. 중앙의 값이 두 개이면 그 평균을 사용합니다.';
const quartileHint=quartileRule;
function boxData(){
 const n=pick([7,8,9,10]), mode=rand(0,6);
 if(mode===0)return shuffle(range(0,20)).slice(0,n);
 let a=sort(Array.from({length:n},()=>rand(1,19)));
 if(mode===1){for(let i=0;i<=Math.ceil(Math.floor(n/2)/2);i++)a[i]=a[0];}
 if(mode===2){for(let i=n-1;i>=n-1-Math.ceil(Math.floor(n/2)/2);i--)a[i]=a[n-1];}
 if(mode===3){const k=Math.floor(n/2),v=a[k];for(let i=1;i<n-1;i++)a[i]=v;}
 if(mode===4){const v=rand(1,19);for(let i=0;i<n;i++)a[i]=v;}
 return shuffle(a);
}
function parseBoxInput(raw){
 const text=String(raw).trim();if(!text||text.length>160||!/^\d+(?:(?:\s*,\s*|\s+)\d+)*$/.test(text))return null;
 const a=text.split(/[\s,]+/).map(Number);return a.length>=4&&a.length<=20&&a.every(v=>Number.isInteger(v)&&v>=0&&v<=20)?a:null;
}
function randomSummary(){return quartiles(boxData())}
const validFive=a=>Array.isArray(a)&&a.length===5&&a.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=20&&Number.isInteger(v*2)&&(!i||v>=a[i-1]));
function boxCandidates(b){
 let c=[];
 for(let j=0;j<5;j++)for(let delta of [-2,-1,-.5,.5,1,2]){
  let v=[...b];v[j]+=delta;if(validFive(v)&&v.join()!==b.join())c.push(v);
 }
 let a=[b,...shuffle(c)].filter((v,i,all)=>all.findIndex(z=>z.join()===v.join())===i).slice(0,4);
 while(a.length<4){let v=randomSummary();if(!a.some(z=>z.join()===v.join()))a.push(v)}
 return a;
}
const boxTags=['최솟값','제1사분위수(Q1)','제2사분위수(Q2)','제3사분위수(Q3)','최댓값'];
const boxMetrics=[z=>z[2],z=>z[3]-z[1],z=>z[4]-z[0]];
const metricNames=['중앙값','상자의 길이(Q3 − Q1)','최댓값과 최솟값의 차'];
const metricExplanations=['가운데 선의 위치를 비교하세요.','상자의 양 끝 값의 차로 가운데 절반의 퍼진 정도를 비교하세요.','수염 양 끝 값의 차로 전체 범위를 비교하세요.'];
const cmp=(a,b)=>a>b?'A 자료':a<b?'B 자료':'같다';
function boxNumeric(t,p,e,a,alts,h,x){
 return qnum(t,p,e,a,[...new Set([...shuffle(alts),a-.5,a+.5,a-1,a+1,a-2,a+2,...shuffle(range(0,40).map(i=>i/2))])].filter(v=>v>=0&&v<=20&&v!==a),h,x);
}
function generate73box(t){
 let a=boxData(),b=quartiles(a),j=t,tag=boxTags;
 if(t<=3)return boxNumeric(t,'다음 자료의 '+tag[t]+'를 구하세요.',list(a),b[t],b.filter((_,i)=>i!==t),quartileHint,'정렬하면 '+list(sort(a))+'입니다. '+tag[t]+'는 '+b[t]+'입니다. '+quartileHint);
 if(t===4){
  b=randomSummary();j=rand(0,4);
  return boxNumeric(t,'다음 상자그림에서 '+tag[j]+'의 값을 읽으세요.',box(b),b[j],b.filter((_,i)=>i!==j),'왼쪽 수염 끝, 상자의 왼쪽 끝, 상자 안의 선, 상자의 오른쪽 끝, 오른쪽 수염 끝을 차례로 확인하세요. 일부 값은 서로 같을 수 있어요.','다섯 값은 '+list(b)+'입니다. '+tag[j]+'는 '+b[j]+'입니다.');
 }
 if(t===5){
  let choices=boxCandidates(b).map(v=>box(v));
  return mk(t,'다음 자료를 나타낸 상자그림을 고르세요.',list(a),box(b),choices,quartileHint,'정렬된 자료: '+list(sort(a))+'\n최솟값, Q1, Q2, Q3, 최댓값은 각각 '+list(b)+'입니다. '+box(b));
 }
 if(t===6){
  let u=randomSummary(),v=randomSummary(),mode=rand(0,2),x=boxMetrics[mode](u),y=boxMetrics[mode](v),which=metricNames[mode],ans=cmp(x,y);
  return mk(t,'다음 두 상자그림에서 '+which+'가 더 큰 자료는?',box(u,'A')+'\n'+box(v,'B'),ans,['A 자료','B 자료','같다'],metricExplanations[mode],which+'는 A가 '+x+', B가 '+y+'입니다. '+(x===y?'두 값이 같습니다.':ans+'가 더 큽니다.'));
 }
 if(t===7){
  let u=randomSummary(),v=randomSummary(),context=pick(['두 모둠의 20점 만점 퀴즈 점수(점)','두 학급의 독서 시간(분)','두 모둠의 줄넘기 기록(회)','두 반의 문제 풀이 완료 시간(분)']);
  const names=['중앙값','상자 길이(가운데 절반의 퍼진 정도)','전체 범위(최댓값−최솟값)'];
  const statements=names.map((name,i)=>{let x=boxMetrics[i](u),y=boxMetrics[i](v),r=x>y?0:x<y?1:2;return {true:['A의 '+name+'가 B보다 크다.','B의 '+name+'가 A보다 크다.','A와 B의 '+name+'가 같다.'][r],false:['A의 '+name+'가 B보다 크다.','B의 '+name+'가 A보다 크다.','A와 B의 '+name+'가 같다.'].filter((_,j)=>j!==r),x,y}});
  let i=rand(0,2),correct=statements[i].true,alts=statements.map(s=>pick(s.false));
  return mk(t,context+'를 조사했습니다. 옳은 해석을 고르세요.',box(u,'A')+'\n'+box(v,'B'),correct,alts,'중앙값은 중심, 상자 길이는 가운데 절반의 퍼진 정도, 전체 범위는 양 끝 수염 사이 거리를 비교합니다. 평균이나 정확한 학생 수는 상자그림만으로 확정할 수 없습니다.',statements.map((s,i)=>names[i]+': A '+s.x+', B '+s.y+' → '+s.true).join('\n'));
 }
 if(t===8){
  const choices=boxCandidates(b).map(v=>list(v));
  return mk(t,'상자그림을 그리기 위한 다섯 값(최솟값, Q1, Q2, Q3, 최댓값)을 순서대로 고르세요.',list(a),list(b),choices,quartileHint,'정렬된 자료: '+list(sort(a))+'\n다섯 값은 '+list(b)+'입니다. 이 값을 수직선에 표시하면 다음과 같습니다.\n'+box(b));
 }
 let yes=rand(0,1)===1;
 switch(rand(0,3)){
 case 0:{let j=rand(1,3),v=yes?b[j]:b[j]+.5;return qox(t,'자료: '+list(a)+'\n'+tag[j]+'는 '+v+'이다.',yes,quartileHint,'정렬된 자료: '+list(sort(a))+'입니다. '+tag[j]+'는 '+b[j]+'입니다.')}
 case 1:{let u=randomSummary(),v=u[3]-u[1];return qox(t,box(u)+'\n상자의 길이는 '+(yes?v:v+.5)+'이다.',yes,'상자의 오른쪽 끝(Q3)에서 왼쪽 끝(Q1)을 빼세요.','상자의 길이는 '+mark(u[3]+'−'+u[1]+'='+v)+'입니다.')}
 case 2:{let u=randomSummary(),j=pick([0,2,4]);return qox(t,box(u)+'\n'+tag[j]+'는 '+(yes?u[j]:u[j]+.5)+'이다.',yes,'상자그림의 다섯 대표 위치를 확인하세요.',tag[j]+'는 '+u[j]+'입니다.')}
 default:{let u=randomSummary(),v=randomSummary(),m=rand(0,2),x=boxMetrics[m](u),y=boxMetrics[m](v),truth=x>y;return qox(t,box(u,'A')+'\n'+box(v,'B')+'\nA 자료의 '+metricNames[m]+'가 B 자료보다 크다.',truth,metricExplanations[m],metricNames[m]+'는 A가 '+x+', B가 '+y+'입니다.')}
 }
}

function recreate(type,seed){
 if(!TYPE_IDS.includes(type)||!Number.isInteger(seed)||seed<0||seed>4294967295)return null;
 const prior=seedState;seedState=seed;
 try{return {...generate73box(type),seed}}finally{seedState=prior}
}
function generate(type){if(!TYPE_IDS.includes(type))throw Error("잘못된 유형");return recreate(type,Math.floor(Math.random()*4294967296))}
function checkDefault(){return {rounds:0,best:0,last:0,streak:0,mastered:false}}
function cleanChecks(obj){let out={};for(let level of [1,2,3]){let x=obj?.[level];if(!x||typeof x!=='object')continue;let c=checkDefault();c.rounds=countInt(x.rounds);c.best=Math.min(100,countInt(x.best));c.last=Math.min(100,countInt(x.last));c.streak=Math.min(2,c.rounds,countInt(x.streak));c.mastered=!!(x.mastered&&c.rounds>=2&&c.best>=90);if(c.streak===2)c.mastered=true;out[level]=c}return out}
function statDefault(){return {attempt:0,correct:0,best:0,rounds:0,level:1,run:0,errors:{},checks:{},checkAttempt:0,checkCorrect:0,roundHistory:[]}}
const countInt=(n,max=100000000)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
function cleanErrors(e){let out={};for(let k of Object.keys(CAUSES)){let n=countInt(e?.[k]);if(n)out[k]=n}return out}
function cleanStats(obj){let out={};for(let t of TOPICS){let v=obj?.[t.id];if(!v)continue;out[t.id]={...statDefault(),attempt:v.attempt,correct:v.correct,best:v.best,rounds:v.rounds,errors:{...v.errors},checks:v.checks[1]?{'1':{...v.checks[1]}}:{},roundHistory:[...v.roundHistory]}}return out}
function blankExamRecord(){return {unitId:UNIT_ID,attempts:0,bestCorrect:0,lastCorrect:0,history:[]}}
function cleanExamRecord(v){return {...blankExamRecord(),attempts:v.attempts,bestCorrect:v.bestCorrect,lastCorrect:v.lastCorrect,history:[...v.history]}}
const blank=()=>({version:VERSION,mode:10,difficulty:1,learning:'practice',stats:{},notebook:{},session:null,exam:null,lastCompletedExam:null,examRecord:blankExamRecord()});
function questionSnapshot(q){
 if(!q||q.level!==1||!Array.isArray(q.choices)||q.choices.length!==topic(q.type).choices||!q.choices.every(v=>typeof v==='string'&&v.length<=200)||new Set(q.choices.map(valueKey)).size!==q.choices.length)return null;
 let expected;try{expected=recreate(q.type,q.seed)}catch(e){return null}if(!expected)return null;
 for(const k of ['type','level','prompt','expr','correct','hint','explain','textExpr','ox','key','seed'])if(q[k]!==expected[k])return null;
 if(q.choices.length!==expected.choices.length||!q.choices.every(v=>expected.choices.includes(v))||!sameMap(q.reasons,expected.reasons))return null;
 // Reject every malformed or incomplete graph marker, not only fully closed matches.
 for(const text of [q.expr,q.correct,q.hint,q.explain,...q.choices]){
  let rest=text.replace(/\[\[(?:BOX|PLOT):[^\]]*\]\]/g,token=>(decodeBox(token)||decodePlot(token))?'':'[[INVALID]]');
  if(rest.includes('[[')||rest.includes(']]'))return null;
 }
 return {...expected,choices:[...q.choices]};
}
function examDistributionOK(qs){return qs.length===EXAM_SIZE&&TYPE_IDS.every(t=>qs.filter(q=>q.type===t).length===2)}
function cleanLocalExam(raw){
 if(!raw||typeof raw.finished!=='boolean'||!Number.isInteger(raw.index)||raw.index<0||raw.index>=EXAM_SIZE||typeof raw.id!=='string'||!raw.id.startsWith(UNIT_ID+'-')||raw.id.length>180||!Number.isFinite(raw.startedAt)||raw.startedAt<0||(raw.finished?(!Number.isFinite(raw.finishedAt)||raw.finishedAt<raw.startedAt):(raw.finishedAt!=null))||!Array.isArray(raw.questions)||raw.questions.length!==EXAM_SIZE||!Array.isArray(raw.answers)||raw.answers.length!==EXAM_SIZE)return null;
 let ids=new Set(),keys=new Set(),qs=[];
 for(let [i,q] of raw.questions.entries()){
  let snap=questionSnapshot(q);if(!snap||snap.level!==1||q.id!==raw.id+'-'+(i+1)||ids.has(q.id)||keys.has(snap.key))return null;
  ids.add(q.id);keys.add(snap.key);qs.push({...snap,id:q.id});
 }
 if(!BoxTask.drafts(raw)||!examDistributionOK(qs)||!raw.answers.every((v,i)=>v===null||BoxTask.accepts(qs[i],v)))return null;
 if(raw.finished&&raw.answers.some(v=>v===null))return null;
 let n=raw.finished?qs.filter((q,i)=>q.correct===raw.answers[i]).length:0;if(raw.scoreCount!==n)return null;
 return {...(raw.drawings?{drawings:raw.drawings}:{}),id:raw.id,questions:qs,answers:[...raw.answers],index:Math.min(EXAM_SIZE-1,countInt(raw.index)),finished:!!raw.finished,scoreCount:n,startedAt:Number.isFinite(raw.startedAt)?raw.startedAt:0,finishedAt:Number.isFinite(raw.finishedAt)?raw.finishedAt:null};
}
function noteKey(q){return JSON.stringify([semanticKey(q.type,q.prompt,q.expr),q.correct])}
function cleanNotebook(obj){
 let out={};if(!obj||typeof obj!=='object')return out;
 for(let raw of Object.values(obj)){let q=questionSnapshot(raw?.q);if(!q||!BoxTask.accepts(q,raw.lastSelected)||raw.lastSelected===q.correct)continue;
 let key=noteKey(q),wrongCount=Math.max(1,countInt(raw.wrongCount)),reviewStreak=Math.min(2,countInt(raw.reviewStreak)),updated=Number.isFinite(raw.updated)&&raw.updated>=0?raw.updated:0;
 out[key]={q,lastSelected:raw.lastSelected,wrongCount,reviewStreak,updated,lastSource:raw.lastSource==='check'?'check':raw.lastSource==='exam'?'exam':raw.lastSource==='notebook'?'notebook':'practice'};}
 return out;
}
function recordWrong(q,selected,source='practice'){
 let snap=questionSnapshot(q);if(!snap||!BoxTask.accepts(snap,selected)||selected===snap.correct)return null;
 let key=noteKey(snap),prior=data.notebook[key];
 data.notebook[key]={q:snap,lastSelected:selected,wrongCount:(prior?.wrongCount||0)+1,reviewStreak:0,updated:Date.now(),lastSource:source};return key;
}
function noteResolved(n){return n.reviewStreak>=2}
function noteCount(){return Object.values(data.notebook).filter(n=>!noteResolved(n)).length}
function captureAssessmentNotes(s){
 if(!s?.assessment||s.notesCaptured)return;
 for(let m of s.mistakes||[])recordWrong(m.q,m.selected,'check');
 s.notesCaptured=true;
}

let data=blank();
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const boundedInt=(x,hi=100000000)=>Number.isInteger(x)&&x>=0&&x<=hi;
function sameMap(a,b){return objectRecord(a)&&objectRecord(b)&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&a[k]===b[k])}
function sameArray(a,b){return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i])}
function addCount(o,k){o[k]=(o[k]||0)+1}
function roundSummary(history){
 let rounds=history.length,best=0,correct=0,c=checkDefault();
 for(const v of history){
  const aided=v>=11,score=aided?v-11:v;correct+=score;best=Math.max(best,score*10);
  if(!aided){c.rounds++;c.last=score*10;c.best=Math.max(c.best,c.last);c.streak=c.last>=90?Math.min(2,c.streak+1):0;if(c.streak===2)c.mastered=true}
 }
 return {rounds,best,correct,checks:c.rounds?{'1':c}:{}};
}
function examSummary(history){return {attempts:history.length,bestCorrect:history.reduce((m,v)=>Math.max(m,v),0),lastCorrect:history.length?history[history.length-1]:0}}
function validSession(s){
 const obj=objectRecord, n=boundedInt;
 if(!obj(s)||![...TYPE_IDS,MIX_ID].includes(s.topic)||s.difficulty!==1||s.assessment!==false||!n(s.limit,10)||s.limit<1||!n(s.attempt,s.limit)||!n(s.correct,s.attempt)||!n(s.hintCount,s.attempt)||typeof s.finished!=='boolean'||typeof s.logged!=='boolean'||typeof s.hint!=='boolean'||typeof s.hintUsed!=='boolean'||s.hint&&!s.hintUsed)return false;
 let q=questionSnapshot(s.q);
 if(s.plotted!==undefined&&(!BoxTask.drawing(q)||!BoxTask.valid(s.plotted)||s.selected!==null))return false;
 if(!q||q.level!==1||s.q.key!==q.key||!(s.selected===null||BoxTask.accepts(q,s.selected))||(s.selected!==null&&s.attempt===0)||s.finished&&(s.attempt!==s.limit||s.selected===null)||s.attempt===s.limit&&s.selected===null)return false;
 if(!Array.isArray(s.retry)||!s.retry.every(x=>TYPE_IDS.includes(x))||new Set(s.retry).size!==s.retry.length||!Array.isArray(s.seen)||s.seen.length>10||!s.seen.every(x=>typeof x==='string'&&x.length<=900)||new Set(s.seen).size!==s.seen.length||!Array.isArray(s.reviewTypes)||!s.reviewTypes.every(x=>TYPE_IDS.includes(x))||!Array.isArray(s.history)||s.history.length!==s.attempt)return false;
 let counts={},errors={},wrong={},right=0,hints=0,seen=[],noteIds=[],wrongIds=[],byType={};
 for(let i=0;i<s.history.length;i++){
  let h=s.history[i],p=h&&recreate(h.type,h.seed);if(!p||typeof h.hintUsed!=='boolean'||!BoxTask.accepts(p,h.selected))return false;
  if(!s.notebookReview&&h.type!==s.topic)return false;
  addCount(counts,h.type);seen.push(p.key);noteIds.push(noteKey(p));if(h.hintUsed)hints++;
  const good=h.selected===p.correct;if(!byType[h.type])byType[h.type]={attempt:0,correct:0,errors:{}};let st=byType[h.type];st.attempt++;
  if(good){right++;st.correct++}else{const cause=p.reasons[h.selected]||'calc';addCount(errors,cause);addCount(wrong,h.type);addCount(st.errors,cause);const id=noteKey(p);if(!wrongIds.includes(id))wrongIds.push(id);if(!data.notebook[id])return false;}
 }
 if(s.selected===null){addCount(counts,q.type);seen.push(q.key);noteIds.push(noteKey(q))}
 else{let h=s.history[s.history.length-1];if(h.type!==q.type||h.seed!==q.seed||h.selected!==s.selected||h.hintUsed!==s.hintUsed)return false}
 if(right!==s.correct||hints!==s.hintCount||!sameMap(s.counts,counts)||!sameMap(s.errors,errors)||!sameMap(s.wrong,wrong)||!sameArray(s.wrongNoteIds||[],wrongIds))return false;
 for(let [id,a] of Object.entries(byType)){let st=data.stats[id];if(!st||st.attempt<a.attempt||st.correct<a.correct||st.attempt-st.correct<a.attempt-a.correct||Object.entries(a.errors).some(([k,n])=>(st.errors[k]||0)<n))return false;}
 if(s.notebookReview){
  return !!(s.review&&!s.logged&&Array.isArray(s.noteIds)&&s.noteIds.length===s.limit&&new Set(s.noteIds).size===s.limit&&s.noteIds.every(k=>Object.hasOwn(data.notebook,k))&&n(s.resolvedThisRun,s.correct)&&sameArray(s.noteIds.slice(0,noteIds.length),noteIds)&&s.currentNoteId===noteKey(q)&&data.notebook[s.currentNoteId]?.q.key===q.key&&s.seen.length===0);
 }
 const complete=s.attempt===10;
 if(s.limit!==10||!TYPE_IDS.includes(s.topic)||q.type!==s.topic||s.review||s.reviewTypes.length!==0||!sameArray(s.seen,seen)||new Set(seen).size!==seen.length||s.logged!==complete||s.masteryEvaluated!==(complete&&hints===0))return false;
 if(complete){let h=data.stats[s.topic]?.roundHistory;if(!h||h[h.length-1]!==right+(hints?11:0))return false;}
 return true;
}

function validBackup(o){
 const obj=objectRecord, integer=boundedInt;
 if(!obj(o)||o.app!==BACKUP_APP||o.unitId!==UNIT_ID||o.version!==VERSION||!obj(o.stats)||!obj(o.notebook)||!obj(o.examRecord))return false;
 let e=o.examRecord;
 if(e.unitId!==UNIT_ID||!Array.isArray(e.history)||e.history.length>100000||!e.history.every(x=>integer(x,EXAM_SIZE)))return false;
 const er=examSummary(e.history);if(e.attempts!==er.attempts||e.bestCorrect!==er.bestCorrect||e.lastCorrect!==er.lastCorrect)return false;
 for(let [id,v] of Object.entries(o.stats)){
  if(!TYPE_IDS.includes(Number(id))||String(Number(id))!==id||!obj(v)||!integer(v.attempt)||!integer(v.correct,v.attempt)||!obj(v.checks)||!obj(v.errors)||v.checkAttempt!==0||v.checkCorrect!==0||v.level!==1||v.run!==0||!Array.isArray(v.roundHistory)||v.roundHistory.length>100000||!v.roundHistory.every(x=>integer(x,21)))return false;
  const r=roundSummary(v.roundHistory);
  if(v.rounds!==r.rounds||v.best!==r.best||r.rounds*10>v.attempt||r.correct>v.correct||v.correct-r.correct>v.attempt-r.rounds*10||Object.keys(v.checks).length!==Object.keys(r.checks).length)return false;
  if(r.checks[1]&&!sameMap(v.checks[1],r.checks[1]))return false;
  for(let [k,n] of Object.entries(v.errors))if(!Object.hasOwn(CAUSES,k)||!integer(n,v.attempt-v.correct)||n===0)return false;
  if(sum(Object.values(v.errors))!==v.attempt-v.correct)return false;
 }
 if(e.attempts&&TYPE_IDS.some(t=>!o.stats[t]||o.stats[t].rounds<1||o.stats[t].best<90))return false;
 for(let [key,n] of Object.entries(o.notebook)){
  const q=questionSnapshot(n?.q);if(!q||key!==noteKey(q)||!BoxTask.accepts(q,n.lastSelected)||n.lastSelected===q.correct||!integer(n.wrongCount)||n.wrongCount<1||!integer(n.reviewStreak,2)||!Number.isFinite(n.updated)||n.updated<0||!['practice','exam','notebook'].includes(n.lastSource))return false;
 }
 if(e.attempts){let ex=cleanLocalExam(o.lastCompletedExam);if(!ex||!ex.finished||ex.scoreCount!==e.lastCorrect)return false}
 else if(o.lastCompletedExam!=null)return false;
 return true;
}

function validLesson(x){
 try{
 if(!objectRecord(x)||x.version!==VERSION||!validBackup({...x,app:BACKUP_APP,unitId:UNIT_ID}))return false;
 const qualified=TYPE_IDS.every(t=>x.stats[t]?.rounds>0&&x.stats[t].best>=90);
 if(x.exam!=null){
  const ex=cleanLocalExam(x.exam);if(!ex||!qualified)return false;
  if(ex.finished&&(!x.lastCompletedExam||JSON.stringify(ex)!==JSON.stringify(cleanLocalExam(x.lastCompletedExam))))return false;
 }
 if(x.session!=null){const previous=data;data=x;try{if(!validSession(x.session))return false}finally{data=previous}}
 return true;
 }catch{return false}
}
return Object.freeze({unit:3,key:KEY,unitId:UNIT_ID,topics:TOPICS,generate,recreate,snapshot:questionSnapshot,validLesson,esc,formula,prose,accessible,semanticKey});
})(),
(()=>{
const KEY='math_step_g3_7_4_scatter_2022_v2', VERSION=9, UNIT_ID='grade3-7-4';
const TOPICS=[{"id":1,"title":"산점도에서 좌표 읽기","example":"예) x가 3인 점의 y값","choices":4},{"id":2,"title":"산점도에서 조건에 맞는 점 세기","example":"예) 주어진 두 조건을 만족하는 점","choices":4},{"id":3,"title":"표에 맞는 산점도 고르기","example":"예) 표의 x, y를 좌표평면에 표시","choices":4},{"id":4,"title":"상관관계 판단하기","example":"예) 양의 상관관계 · 음의 상관관계","choices":3},{"id":5,"title":"상관관계의 강약 비교하기","example":"예) 두 산점도의 점 분포 비교","choices":3},{"id":6,"title":"산점도에서 비율과 두 기록 비교","example":"예) 향상된 학생 수 · 조건을 만족하는 비율","choices":4},{"id":7,"title":"개념 확인 OX","example":"예) 산점도와 상관관계","choices":2}];
const TYPE_COUNT=TOPICS.length, MIX_ID=TYPE_COUNT+1, EXAM_SIZE=TYPE_COUNT*2, TYPE_IDS=TOPICS.map(t=>t.id), BACKUP_APP="math-step-"+UNIT_ID;
const CAUSES={calc:'계산 및 자료 확인',concept:'개념 구별'};
const MESSAGES={calc:'자료와 조건을 다시 읽고 계산 과정 또는 그래프의 좌표를 확인해 보세요.',concept:'문제에 사용된 개념의 뜻과 조건을 확인해 보세요.'};
let seedState=null;
function randomUnit(){if(seedState===null)return Math.random();seedState=(seedState+0x6D2B79F5)>>>0;let t=seedState;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}
const app=document.querySelector('#app'), rand=(a,b)=>a+Math.floor(randomUnit()*(b-a+1)), pick=a=>a[rand(0,a.length-1)];
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(0,i);[b[i],b[j]]=[b[j],b[i]]}return b};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rad=x=>'√{'+x+'}',frac=(n,d)=>'F{'+n+'/'+d+'}',neg=x=>x==='0'?'0':'−'+x,pm=x=>x==='0'?'0':'±'+x,mark=x=>'⟦'+x+'⟧';
const topic=id=>TOPICS.find(t=>t.id===id)||{id:MIX_ID,title:"집중 복습"},pct=(a,b)=>b?Math.round(a/b*100):0;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),gcd=(a,b)=>b?gcd(b,a%b):a;
function accessible(s){let b=decodeBox(s);if(b)return (b.label?b.label+" ":"")+"상자그림: "+b.a.join(", ");let p=decodePlot(s);if(p)return (p.label?p.label+' ':'')+'산점도 '+p.points.map(q=>'('+q.join(', ')+')').join(', ');return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let end=s.indexOf('}',i);if(end===-1)end=s.length;let [n,d]=s.slice(i,end).split('/');i=end+1;return {k:'frac',n:n||'0',d:d||'1'}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□]$/.test(ch)?'op':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(s[i]==='²'&&a.length){i++;a[a.length-1]={k:'sq',base:a[a.length-1]}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mn>'+esc(n.n)+'</mn><mn>'+esc(n.d)+'</mn></mfrac>':'<span class="fraction"><span>'+esc(n.n)+'</span><span>'+esc(n.d)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>2</mn></msup>':'<span class="power">'+each(n.base)+'<sup>2</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){if(decodeBox(s))return boxHTML(s);if(decodePlot(s))return plotHTML(s);if(/[가-힣]/.test(String(s)))return '<span class="plain-answer">'+esc(s)+'</span>';let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}

function decodePlot(s){
 const m=String(s).match(/^\[\[PLOT:([AB]?)\|((?:\d,\d)(?:;\d,\d){2,8})\]\]$/);
 if(!m)return null;let points=m[2].split(';').map(p=>p.split(',').map(Number));
 if(points.some(p=>p.some(n=>!Number.isInteger(n)||n<0||n>9))||new Set(points.map(p=>p.join(','))).size!==points.length)return null;
 return {label:m[1],points};
}
function plotHTML(s){
 const p=decodePlot(s);if(!p)return esc(s);
 const x=v=>28+v*20,y=v=>220-v*20, ticks=range(1,9);
 const grid=ticks.map(v=>'<path d="M '+x(v)+' 20 V 220 M 28 '+y(v)+' H 228" stroke="#deded9" stroke-width=".75"/><text x="'+x(v)+'" y="235" text-anchor="middle">'+v+'</text><text x="20" y="'+(y(v)+3)+'" text-anchor="end">'+v+'</text>').join('');
 let pts=p.points.map(([a,b])=>'<circle cx="'+x(a)+'" cy="'+y(b)+'" r="4.4" fill="#245e56" stroke="#fff" stroke-width=".5"/>').join('');
 let desc=(p.label?p.label+' 산점도: ':'산점도: ')+p.points.map(q=>'('+q.join(', ')+')').join(', ');
 return '<span class="stat-plot">'+(p.label?'<span class="plot-label">'+esc(p.label)+'</span>':'')+'<svg class="scatter-chart" viewBox="0 0 250 248" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="250" height="248" rx="8" fill="white"/><g fill="#404040" font-family="system-ui,sans-serif" font-size="10">'+grid+'<path d="M 28 16 V 220 H 234 M 24 22 L 28 16 L 32 22 M 228 216 L 234 220 L 228 224" fill="none" stroke="#484848" stroke-width="1.3"/><text x="19" y="234">0</text><text x="238" y="222">x</text><text x="31" y="13">y</text>'+pts+'</g></svg></span>';
}

function decodeBox(s){
 const m=String(s).match(/^\[\[BOX:([AB]?)\|((?:\d{1,2}(?:\.5)?)(?:,\d{1,2}(?:\.5)?){4})\]\]$/);
 if(!m)return null;const a=m[2].split(',').map(Number);
 if(a.some((v,i)=>v<0||v>20||(i>0&&v<a[i-1])))return null;
 return {label:m[1],a};
}
function boxHTML(s){
 const p=decodeBox(s);if(!p)return esc(s);
 const [a,b,c,d,e]=p.a,x=v=>24+v*20;
 const ticks=range(0,20).map(v=>'<path d="M '+x(v)+' 74 V '+(v%2===0?82:78)+'" stroke="#555"/>'+(v%2===0?'<text x="'+x(v)+'" y="99" text-anchor="middle">'+v+'</text>':'')).join('');
 const desc=(p.label?p.label+' ':'')+'상자그림: 최솟값 '+a+', 제1사분위수 '+b+', 중앙값 '+c+', 제3사분위수 '+d+', 최댓값 '+e;
 return '<span class="stat-plot box-plot">'+(p.label?'<span class="plot-label">'+p.label+'</span>':'')+'<svg class="box-chart" viewBox="0 0 448 108" role="img" aria-label="'+esc(desc)+'" xmlns="http://www.w3.org/2000/svg"><rect width="448" height="108" rx="8" fill="white"/><g font-family="system-ui,sans-serif" font-size="16" fill="#333"><path d="M 24 76 H 424" stroke="#555"/>'+ticks+'<path d="M '+x(a)+' 40 H '+x(e)+' M '+x(a)+' 27 V 53 M '+x(e)+' 27 V 53" stroke="#245e56" stroke-width="2" fill="none"/><rect x="'+x(b)+'" y="22" width="'+(x(d)-x(b))+'" height="36" fill="#dcece7" stroke="#245e56" stroke-width="2"/><path d="M '+x(c)+' 22 V 58" stroke="#245e56" stroke-width="3"/></g></svg></span>';
}

function tableHTML(s){const rows=String(s).split('\n');if(rows.length!==2)return null;const a=rows.map(r=>r.match(/^(자료|도수|x|y)\s*:\s*(.+)$/));if(!a.every(Boolean)||!((a[0][1]==='자료'&&a[1][1]==='도수')||(a[0][1]==='x'&&a[1][1]==='y')))return null;const values=a.map(m=>m[2].split(/\s+/));if(values[0].length!==values[1].length||values[0].length>9||values.some(r=>r.some(v=>!/^[-−]?\d+(?:\.\d+)?$/.test(v))))return null;return '<div class="stat-table-wrap"><table class="stat-table" aria-label="'+(a[0][1]==='x'?'두 변량의 자료':'도수 자료')+'"><tbody>'+a.map((m,i)=>'<tr><th scope="row">'+esc(m[1])+'</th>'+values[i].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
 function prose(s){const table=tableHTML(s);if(table)return table;return String(s).split(/(\[\[BOX:[AB]?\|[0-9,.]+\]\]|\[\[PLOT:[AB]?\|[0-9,;]+\]\]|⟦[^⟧]*⟧)/g).map(x=>decodeBox(x)?boxHTML(x):decodePlot(x)?plotHTML(x):x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}
function semanticKey(t,p,e){
 let expr=String(e).replace(/−/g,'-');
 // Normalize unordered data lists, including blanks and text-labelled data.
 expr=expr.replace(/(?:-?\d+(?:\.\d+)?|□)(?:, (?:-?\d+(?:\.\d+)?|□)){2,}/g,s=>s.split(', ').sort((a,b)=>a==='□'?1:b==='□'?-1:Number(a)-Number(b)).join(','));
 expr=expr.replace(/\[\[PLOT:([AB]?)\|([0-9,;]+)\]\]/g,(_,lab,pts)=>'[[PLOT:'+lab+'|'+pts.split(';').sort().join(';')+']]');
 return t+'|'+p+'|'+expr;
}
function valueKey(s){let v=String(s).replace(/^−/,'-');if(/^-?\d+(?:\.\d+)?$/.test(v))return 'num:'+Number(v);let m=v.match(/^√\{(\d+(?:\.\d+)?)\}$/);if(m)return 'num:'+Math.sqrt(Number(m[1]));return 'text:'+v}
const sum=a=>a.reduce((s,v)=>s+v,0), avg=a=>sum(a)/a.length, sort=a=>[...a].sort((a,b)=>a-b);
const display=n=>String(n).replace(/^-/,'−'), list=a=>a.map(display).join(', '), textList=a=>list(a);
const nums=(ans,alts=[])=>[...new Set([ans,...alts,ans+1,ans+2,ans+3,ans-1,ans-2].map(display))].slice(0,4);
const mk=(t,p,e,a,opts,h,x,ox=false)=>{
 a=String(a);const c=ox?['O','X']:shuffle([...new Set([a,...opts.map(String)])].slice(0,TOPICS[t-1].choices||4));
 if(c.length!==(ox?2:TOPICS[t-1].choices||4))throw Error('선택지 부족');
 return {type:t,level:1,prompt:p,expr:e,correct:a,choices:c,reasons:Object.fromEntries(c.filter(v=>v!==a).map(v=>[v,ox?'concept':'calc'])),hint:h,explain:x,textExpr:true,ox,key:semanticKey(t,p,e)};
};
const qnum=(t,p,e,a,alts,h,x)=>mk(t,p,e,display(a),nums(a,alts),h,x);
const qox=(t,e,yes,h,x)=>mk(t,'다음 설명이 옳을까요?',e,yes?'O':'X',[],h,x,true);
const dataNear=(n,m)=>{let a=Array.from({length:n-1},()=>rand(-3,3));a.push(-sum(a));if(Math.abs(a[n-1])>5)return dataNear(n,m);return shuffle(a.map(d=>m+d))};
const median=a=>{let b=sort(a),m=Math.floor(b.length/2);return b.length%2?b[m]:(b[m-1]+b[m])/2};
const variance=a=>avg(a.map(v=>(v-avg(a))**2));
const sqrtText=v=>Number.isInteger(Math.sqrt(v))?String(Math.sqrt(v)):rad(String(v));
const rootOptions=v=>[sqrtText(v),sqrtText(v+1),sqrtText(v+4),sqrtText(v+9),display(v),display(v+2),display(v+5)];

const plot=(pts,label='')=>'[[PLOT:'+label+'|'+pts.map(p=>p.join(',')).join(';')+']]';
const pointsText=pts=>pts.map(p=>'('+p.join(', ')+')').join(', ');
const randomPoints=(n=5)=>{let xs=shuffle(range(1,9)).slice(0,n).sort((a,b)=>a-b);return xs.map(x=>[x,rand(1,9)])};
function repeatedPoints(n=7){
 let grid=[];for(let x=1;x<=9;x++)for(let y=1;y<=9;y++)grid.push([x,y]);
 return shuffle(grid).slice(0,n).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
}
function correlationPoints(kind){
 const xs=[1,2,3,4,5,6,7,8,9];
 if(kind==='양의 상관관계')return xs.map(x=>[x,Math.max(1,Math.min(9,x+rand(-1,1)))]);
 if(kind==='음의 상관관계')return xs.map(x=>[x,Math.max(1,Math.min(9,10-x+rand(-1,1)))]);
 // Symmetric around x=5; y at x and 10-x is identical, so linear trend is exactly zero.
 let ys;for(let i=0;i<500;i++){const c=shuffle(range(1,9));const cov=sum(c.map((y,j)=>(j-4)*(y-5)));const dir=c.slice(1).map((y,j)=>Math.sign(y-c[j]));const turns=dir.slice(1).filter((d,j)=>d!==dir[j]).length;if(cov===0&&turns>=4){ys=c;break}}if(!ys){let a=pick([[1,9,3,7,5],[3,9,1,7,5],[9,1,7,3,5]]);ys=[...a,...a.slice(0,4).reverse()]}return xs.map((x,i)=>[x,ys[i]]);
}
function generate73(t){
 let pts=randomPoints(),p=pick(pts),a,ans,options,label,k;
 if(t===1){
  return qnum(t,'산점도에서 x = '+p[0]+'인 점의 y값을 구하세요.',plot(pts),p[1],[p[0],p[1]-1,p[1]+1], '가로축에서 '+p[0]+'를 찾은 뒤 그 점의 세로축 값을 읽으세요.','x = '+p[0]+'인 점의 좌표는 ('+p[0]+', '+p[1]+')이므로 y값은 '+p[1]+'입니다.');
 }
 if(t===2){
  pts=repeatedPoints(8);k=rand(2,8);let j=rand(0,2),filter=[p=>p[1]>=k,p=>p[0]<=k,p=>p[0]>=k&&p[1]>=k][j],condition=['y값이 '+k+' 이상','x값이 '+k+' 이하','x값과 y값이 모두 '+k+' 이상'][j];ans=pts.filter(filter).length;
  return qnum(t,'산점도에서 '+condition+'인 점은 몇 개인가요?',plot(pts),ans,shuffle(range(0,pts.length).filter(v=>v!==ans)),'좌표의 가로축과 세로축 값을 조건과 비교하세요.','조건을 만족하는 점은 '+(ans?pointsText(pts.filter(filter))+'입니다. 모두 '+ans+'개입니다.':'없으며, 0개입니다.'));
 }
 if(t===3){
  pts=repeatedPoints(4);let xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  let alt=[], seen=new Set([plot(pts)]);
  for(let i=0;i<40&&alt.length<3;i++){let b=pts.map(p=>[...p]),j=rand(0,b.length-1);b[j][1]=(b[j][1]-1+rand(1,8))%9+1;if(new Set(b.map(p=>p.join(','))).size!==b.length)continue;b.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let s=plot(b);if(!seen.has(s)){alt.push(s);seen.add(s)}}
  if(alt.length<3)return generate73(t);
  return mk(t,'표의 두 변량을 올바르게 나타낸 산점도를 고르세요.','x : '+xs.join('　')+'\ny : '+ys.join('　'),plot(pts),alt,'표의 같은 열에 있는 x와 y를 한 쌍의 좌표로 나타내세요.','표의 각 열은 '+pointsText(pts)+'을 뜻합니다. 이 점들을 좌표평면에 정확히 찍은 산점도가 정답입니다.');
 }
 if(t===4){
  if(rand(0,3)===0){
   const scenarios=[
    ['같은 일정한 속력으로 움직일 때 이동 시간이 길수록 이동 거리가 길어진다.','양의 상관관계'],
    ['전체 물의 양이 일정할 때 사용한 물의 양이 많을수록 남은 물의 양이 줄어든다.','음의 상관관계'],
    ['관찰한 자료에서 x가 증가해도 y가 증가하거나 감소하는 뚜렷한 경향이 없다.','상관관계 없음'],
    ['정사각형의 한 변의 길이가 길수록 둘레가 길어진다.','양의 상관관계'],
    ['둘레가 일정한 직사각형에서 가로가 길수록 세로가 짧아진다.','음의 상관관계'],
    ['한 개의 가격이 같은 연필을 많이 살수록 지불하는 금액이 늘어난다.','양의 상관관계'],
    ['정해진 거리를 이동할 때 일정한 속력이 빨라질수록 걸리는 시간이 짧아진다.','음의 상관관계']
   ];
   let [s,k]=pick(scenarios);return mk(t,'설명에서 두 변량의 상관관계를 고르세요.',s,k,['양의 상관관계','음의 상관관계','상관관계 없음'],'첫 번째 변량이 증가하면 두 번째 변량이 어떻게 변하는지 살펴보세요.',k==='양의 상관관계'?'한 변량이 증가할 때 다른 변량도 증가하므로 양의 상관관계입니다.':k==='음의 상관관계'?'한 변량이 증가할 때 다른 변량은 감소하므로 음의 상관관계입니다.':'뚜렷한 증가·감소 경향이 없으므로 상관관계가 없습니다.');
  }
  label=pick(['양의 상관관계','음의 상관관계','상관관계 없음']);pts=correlationPoints(label);
  let x=label==='양의 상관관계'?'x가 증가할 때 y도 대체로 증가합니다.':label==='음의 상관관계'?'x가 증가할 때 y는 대체로 감소합니다.':'x가 증가할 때 y가 일정하게 증가하거나 감소하는 경향이 없습니다.';
  return mk(t,'산점도에서 두 변량의 상관관계를 고르세요.',plot(pts),label,['양의 상관관계','음의 상관관계','상관관계 없음'],'점들의 전체적인 흐름을 왼쪽에서 오른쪽으로 살펴보세요.',x+' 따라서 '+(label==='상관관계 없음'?'상관관계가 없습니다.':label+'가 있습니다.'));
 }
 if(t===5){
  const positive=rand(0,1)===1,xs=range(1,9);
  const strong=xs.map(x=>[x,positive?x:10-x]);
  // Clear trend with alternate displacement versus points exactly on a straight line.
  const weak=xs.map((x,i)=>[x,Math.max(1,Math.min(9,(positive?x:10-x)+(i%2===0?rand(2,4):-rand(2,4))))]);
  let strongFirst=rand(0,1)===1, A=strongFirst?strong:weak,B=strongFirst?weak:strong;
  return mk(t,'두 산점도 중 상관관계가 더 강한 것은 무엇인가요?',plot(A,'A')+' '+plot(B,'B'),strongFirst?'A':'B',['A','B','같다'],'점들이 한 직선 주변에 얼마나 가깝게 모이는지 비교하세요.','산점도 '+(strongFirst?'A':'B')+'의 점들이 한 직선 위에 정확히 놓여 있으므로 상관관계가 더 강합니다.');
 }
 if(t===6){
  pts=repeatedPoints(pick([5,8]));let mode=rand(0,3),k=rand(2,8),filter=[p=>p[1]>p[0],p=>p[1]===p[0],p=>p[0]>=k&&p[1]>=k,p=>p[0]<=k||p[1]<=k][mode];
  let count=pts.filter(filter).length,criterion=['2차 점수가 1차보다 높은','두 점수가 같은','두 점수가 모두 '+k+'점 이상인','적어도 한 점수가 '+k+'점 이하인'][mode],percent=rand(0,1)===1,ans=percent?count/pts.length*100:count;
  // Compute in integer arithmetic to avoid floating-point representation noise.
  if(percent)ans=count*100/pts.length;
  return qnum(t,'1차(x)·2차(y) 퀴즈에서 '+criterion+' 학생'+(percent?'의 비율은 몇 %인가요?':'은 몇 명인가요?'),plot(pts),ans,shuffle(range(0,pts.length).filter(v=>v!==count).map(v=>percent?v*100/pts.length:v)),'각 점의 x, y를 비교하세요. 비율은 해당 학생 수 ÷ 전체 학생 수 × 100입니다.','해당하는 점은 '+(count?pointsText(pts.filter(filter))+'입니다.':'없습니다.')+' 전체 '+pts.length+'명 중 '+count+'명'+(percent?'이므로 '+mark(count+'÷'+pts.length+'×100='+ans)+'%입니다.':'입니다.'));
 }
 let label2=pick(['양의 상관관계','음의 상관관계','상관관계 없음']);pts=correlationPoints(label2);let yes=rand(0,1)===1;
 let claim=yes?label2:pick(['양의 상관관계','음의 상관관계','상관관계 없음'].filter(v=>v!==label2));
 return qox(t,plot(pts)+'\n두 변량 사이에 '+(claim==='상관관계 없음'?'상관관계가 없다.':claim+'가 있다.'),yes,'점들의 전체적인 증가·감소 경향을 확인하세요.','이 산점도에서는 '+(label2==='상관관계 없음'?'뚜렷한 증가·감소 경향이 없습니다.':label2+'가 있습니다.'));
}


function recreate(type,seed){
 if(!TYPE_IDS.includes(type)||!Number.isInteger(seed)||seed<0||seed>4294967295)return null;
 const prior=seedState;seedState=seed;
 try{return {...generate73(type),seed}}finally{seedState=prior}
}
function generate(type){if(!TYPE_IDS.includes(type))throw Error("잘못된 유형");return recreate(type,Math.floor(Math.random()*4294967296))}
function checkDefault(){return {rounds:0,best:0,last:0,streak:0,mastered:false}}
function cleanChecks(obj){let out={};for(let level of [1,2,3]){let x=obj?.[level];if(!x||typeof x!=='object')continue;let c=checkDefault();c.rounds=countInt(x.rounds);c.best=Math.min(100,countInt(x.best));c.last=Math.min(100,countInt(x.last));c.streak=Math.min(2,c.rounds,countInt(x.streak));c.mastered=!!(x.mastered&&c.rounds>=2&&c.best>=90);if(c.streak===2)c.mastered=true;out[level]=c}return out}
function statDefault(){return {attempt:0,correct:0,best:0,rounds:0,level:1,run:0,errors:{},checks:{},checkAttempt:0,checkCorrect:0,roundHistory:[]}}
const countInt=(n,max=100000000)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
function cleanErrors(e){let out={};for(let k of Object.keys(CAUSES)){let n=countInt(e?.[k]);if(n)out[k]=n}return out}
function cleanStats(obj){let out={};for(let t of TOPICS){let v=obj?.[t.id];if(!v)continue;out[t.id]={...statDefault(),attempt:v.attempt,correct:v.correct,best:v.best,rounds:v.rounds,errors:{...v.errors},checks:v.checks[1]?{'1':{...v.checks[1]}}:{},roundHistory:[...v.roundHistory]}}return out}
function blankExamRecord(){return {unitId:UNIT_ID,attempts:0,bestCorrect:0,lastCorrect:0,history:[]}}
function cleanExamRecord(v){return {...blankExamRecord(),attempts:v.attempts,bestCorrect:v.bestCorrect,lastCorrect:v.lastCorrect,history:[...v.history]}}
const blank=()=>({version:VERSION,mode:10,difficulty:1,learning:'practice',stats:{},notebook:{},session:null,exam:null,lastCompletedExam:null,examRecord:blankExamRecord()});
function questionSnapshot(q){
 if(!q||q.level!==1||!Array.isArray(q.choices)||q.choices.length!==topic(q.type).choices||!q.choices.every(v=>typeof v==='string'&&v.length<=200)||new Set(q.choices.map(valueKey)).size!==q.choices.length)return null;
 let expected;try{expected=recreate(q.type,q.seed)}catch(e){return null}if(!expected)return null;
 for(const k of ['type','level','prompt','expr','correct','hint','explain','textExpr','ox','key','seed'])if(q[k]!==expected[k])return null;
 if(q.choices.length!==expected.choices.length||!q.choices.every(v=>expected.choices.includes(v))||!sameMap(q.reasons,expected.reasons))return null;
 // Reject every malformed or incomplete graph marker, not only fully closed matches.
 for(const text of [q.expr,q.correct,q.hint,q.explain,...q.choices]){
  let rest=text.replace(/\[\[(?:BOX|PLOT):[^\]]*\]\]/g,token=>(decodeBox(token)||decodePlot(token))?'':'[[INVALID]]');
  if(rest.includes('[[')||rest.includes(']]'))return null;
 }
 return {...expected,choices:[...q.choices]};
}
function examDistributionOK(qs){return qs.length===EXAM_SIZE&&TYPE_IDS.every(t=>qs.filter(q=>q.type===t).length===2)}
function cleanLocalExam(raw){
 if(!raw||typeof raw.finished!=='boolean'||!Number.isInteger(raw.index)||raw.index<0||raw.index>=EXAM_SIZE||typeof raw.id!=='string'||!raw.id.startsWith(UNIT_ID+'-')||raw.id.length>180||!Number.isFinite(raw.startedAt)||raw.startedAt<0||(raw.finished?(!Number.isFinite(raw.finishedAt)||raw.finishedAt<raw.startedAt):(raw.finishedAt!=null))||!Array.isArray(raw.questions)||raw.questions.length!==EXAM_SIZE||!Array.isArray(raw.answers)||raw.answers.length!==EXAM_SIZE)return null;
 let ids=new Set(),keys=new Set(),qs=[];
 for(let [i,q] of raw.questions.entries()){
  let snap=questionSnapshot(q);if(!snap||snap.level!==1||q.id!==raw.id+'-'+(i+1)||ids.has(q.id)||keys.has(snap.key))return null;
  ids.add(q.id);keys.add(snap.key);qs.push({...snap,id:q.id});
 }
 if(!Scatter.drafts(raw)||!examDistributionOK(qs)||!raw.answers.every((v,i)=>v===null||Scatter.accepts(qs[i],v)))return null;
 if(raw.finished&&raw.answers.some(v=>v===null))return null;
 let n=raw.finished?qs.filter((q,i)=>q.correct===raw.answers[i]).length:0;if(raw.scoreCount!==n)return null;
 return {...(raw.drawings?{drawings:raw.drawings}:{}),id:raw.id,questions:qs,answers:[...raw.answers],index:Math.min(EXAM_SIZE-1,countInt(raw.index)),finished:!!raw.finished,scoreCount:n,startedAt:Number.isFinite(raw.startedAt)?raw.startedAt:0,finishedAt:Number.isFinite(raw.finishedAt)?raw.finishedAt:null};
}
function noteKey(q){return JSON.stringify([semanticKey(q.type,q.prompt,q.expr),q.correct])}
function cleanNotebook(obj){
 let out={};if(!obj||typeof obj!=='object')return out;
 for(let raw of Object.values(obj)){let q=questionSnapshot(raw?.q);if(!q||!Scatter.accepts(q,raw.lastSelected)||raw.lastSelected===q.correct)continue;
 let key=noteKey(q),wrongCount=Math.max(1,countInt(raw.wrongCount)),reviewStreak=Math.min(2,countInt(raw.reviewStreak)),updated=Number.isFinite(raw.updated)&&raw.updated>=0?raw.updated:0;
 out[key]={q,lastSelected:raw.lastSelected,wrongCount,reviewStreak,updated,lastSource:raw.lastSource==='check'?'check':raw.lastSource==='exam'?'exam':raw.lastSource==='notebook'?'notebook':'practice'};}
 return out;
}
function recordWrong(q,selected,source='practice'){
 let snap=questionSnapshot(q);if(!snap||!Scatter.accepts(snap,selected)||selected===snap.correct)return null;
 let key=noteKey(snap),prior=data.notebook[key];
 data.notebook[key]={q:snap,lastSelected:selected,wrongCount:(prior?.wrongCount||0)+1,reviewStreak:0,updated:Date.now(),lastSource:source};return key;
}
function noteResolved(n){return n.reviewStreak>=2}
function noteCount(){return Object.values(data.notebook).filter(n=>!noteResolved(n)).length}
function captureAssessmentNotes(s){
 if(!s?.assessment||s.notesCaptured)return;
 for(let m of s.mistakes||[])recordWrong(m.q,m.selected,'check');
 s.notesCaptured=true;
}

let data=blank();
const objectRecord=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const boundedInt=(x,hi=100000000)=>Number.isInteger(x)&&x>=0&&x<=hi;
function sameMap(a,b){return objectRecord(a)&&objectRecord(b)&&Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&a[k]===b[k])}
function sameArray(a,b){return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i])}
function addCount(o,k){o[k]=(o[k]||0)+1}
function roundSummary(history){
 let rounds=history.length,best=0,correct=0,c=checkDefault();
 for(const v of history){
  const aided=v>=11,score=aided?v-11:v;correct+=score;best=Math.max(best,score*10);
  if(!aided){c.rounds++;c.last=score*10;c.best=Math.max(c.best,c.last);c.streak=c.last>=90?Math.min(2,c.streak+1):0;if(c.streak===2)c.mastered=true}
 }
 return {rounds,best,correct,checks:c.rounds?{'1':c}:{}};
}
function examSummary(history){return {attempts:history.length,bestCorrect:history.reduce((m,v)=>Math.max(m,v),0),lastCorrect:history.length?history[history.length-1]:0}}
function validSession(s){
 const obj=objectRecord, n=boundedInt;
 if(!obj(s)||![...TYPE_IDS,MIX_ID].includes(s.topic)||s.difficulty!==1||s.assessment!==false||!n(s.limit,10)||s.limit<1||!n(s.attempt,s.limit)||!n(s.correct,s.attempt)||!n(s.hintCount,s.attempt)||typeof s.finished!=='boolean'||typeof s.logged!=='boolean'||typeof s.hint!=='boolean'||typeof s.hintUsed!=='boolean'||s.hint&&!s.hintUsed)return false;
 let q=questionSnapshot(s.q);
 if(s.plotted!==undefined&&(!Scatter.drawing(q)||!Scatter.valid(s.plotted)||s.selected!==null))return false;
 if(!q||q.level!==1||s.q.key!==q.key||!(s.selected===null||Scatter.accepts(q,s.selected))||(s.selected!==null&&s.attempt===0)||s.finished&&(s.attempt!==s.limit||s.selected===null)||s.attempt===s.limit&&s.selected===null)return false;
 if(!Array.isArray(s.retry)||!s.retry.every(x=>TYPE_IDS.includes(x))||new Set(s.retry).size!==s.retry.length||!Array.isArray(s.seen)||s.seen.length>10||!s.seen.every(x=>typeof x==='string'&&x.length<=900)||new Set(s.seen).size!==s.seen.length||!Array.isArray(s.reviewTypes)||!s.reviewTypes.every(x=>TYPE_IDS.includes(x))||!Array.isArray(s.history)||s.history.length!==s.attempt)return false;
 let counts={},errors={},wrong={},right=0,hints=0,seen=[],noteIds=[],wrongIds=[],byType={};
 for(let i=0;i<s.history.length;i++){
  let h=s.history[i],p=h&&recreate(h.type,h.seed);if(!p||typeof h.hintUsed!=='boolean'||!Scatter.accepts(p,h.selected))return false;
  if(!s.notebookReview&&h.type!==s.topic)return false;
  addCount(counts,h.type);seen.push(p.key);noteIds.push(noteKey(p));if(h.hintUsed)hints++;
  const good=h.selected===p.correct;if(!byType[h.type])byType[h.type]={attempt:0,correct:0,errors:{}};let st=byType[h.type];st.attempt++;
  if(good){right++;st.correct++}else{const cause=p.reasons[h.selected]||'calc';addCount(errors,cause);addCount(wrong,h.type);addCount(st.errors,cause);const id=noteKey(p);if(!wrongIds.includes(id))wrongIds.push(id);if(!data.notebook[id])return false;}
 }
 if(s.selected===null){addCount(counts,q.type);seen.push(q.key);noteIds.push(noteKey(q))}
 else{let h=s.history[s.history.length-1];if(h.type!==q.type||h.seed!==q.seed||h.selected!==s.selected||h.hintUsed!==s.hintUsed)return false}
 if(right!==s.correct||hints!==s.hintCount||!sameMap(s.counts,counts)||!sameMap(s.errors,errors)||!sameMap(s.wrong,wrong)||!sameArray(s.wrongNoteIds||[],wrongIds))return false;
 for(let [id,a] of Object.entries(byType)){let st=data.stats[id];if(!st||st.attempt<a.attempt||st.correct<a.correct||st.attempt-st.correct<a.attempt-a.correct||Object.entries(a.errors).some(([k,n])=>(st.errors[k]||0)<n))return false;}
 if(s.notebookReview){
  return !!(s.review&&!s.logged&&Array.isArray(s.noteIds)&&s.noteIds.length===s.limit&&new Set(s.noteIds).size===s.limit&&s.noteIds.every(k=>Object.hasOwn(data.notebook,k))&&n(s.resolvedThisRun,s.correct)&&sameArray(s.noteIds.slice(0,noteIds.length),noteIds)&&s.currentNoteId===noteKey(q)&&data.notebook[s.currentNoteId]?.q.key===q.key&&s.seen.length===0);
 }
 const complete=s.attempt===10;
 if(s.limit!==10||!TYPE_IDS.includes(s.topic)||q.type!==s.topic||s.review||s.reviewTypes.length!==0||!sameArray(s.seen,seen)||new Set(seen).size!==seen.length||s.logged!==complete||s.masteryEvaluated!==(complete&&hints===0))return false;
 if(complete){let h=data.stats[s.topic]?.roundHistory;if(!h||h[h.length-1]!==right+(hints?11:0))return false;}
 return true;
}

function validBackup(o){
 const obj=objectRecord, integer=boundedInt;
 if(!obj(o)||o.app!==BACKUP_APP||o.unitId!==UNIT_ID||o.version!==VERSION||!obj(o.stats)||!obj(o.notebook)||!obj(o.examRecord))return false;
 let e=o.examRecord;
 if(e.unitId!==UNIT_ID||!Array.isArray(e.history)||e.history.length>100000||!e.history.every(x=>integer(x,EXAM_SIZE)))return false;
 const er=examSummary(e.history);if(e.attempts!==er.attempts||e.bestCorrect!==er.bestCorrect||e.lastCorrect!==er.lastCorrect)return false;
 for(let [id,v] of Object.entries(o.stats)){
  if(!TYPE_IDS.includes(Number(id))||String(Number(id))!==id||!obj(v)||!integer(v.attempt)||!integer(v.correct,v.attempt)||!obj(v.checks)||!obj(v.errors)||v.checkAttempt!==0||v.checkCorrect!==0||v.level!==1||v.run!==0||!Array.isArray(v.roundHistory)||v.roundHistory.length>100000||!v.roundHistory.every(x=>integer(x,21)))return false;
  const r=roundSummary(v.roundHistory);
  if(v.rounds!==r.rounds||v.best!==r.best||r.rounds*10>v.attempt||r.correct>v.correct||v.correct-r.correct>v.attempt-r.rounds*10||Object.keys(v.checks).length!==Object.keys(r.checks).length)return false;
  if(r.checks[1]&&!sameMap(v.checks[1],r.checks[1]))return false;
  for(let [k,n] of Object.entries(v.errors))if(!Object.hasOwn(CAUSES,k)||!integer(n,v.attempt-v.correct)||n===0)return false;
  if(sum(Object.values(v.errors))!==v.attempt-v.correct)return false;
 }
 if(e.attempts&&TYPE_IDS.some(t=>!o.stats[t]||o.stats[t].rounds<1||o.stats[t].best<90))return false;
 for(let [key,n] of Object.entries(o.notebook)){
  const q=questionSnapshot(n?.q);if(!q||key!==noteKey(q)||!Scatter.accepts(q,n.lastSelected)||n.lastSelected===q.correct||!integer(n.wrongCount)||n.wrongCount<1||!integer(n.reviewStreak,2)||!Number.isFinite(n.updated)||n.updated<0||!['practice','exam','notebook'].includes(n.lastSource))return false;
 }
 if(e.attempts){let ex=cleanLocalExam(o.lastCompletedExam);if(!ex||!ex.finished||ex.scoreCount!==e.lastCorrect)return false}
 else if(o.lastCompletedExam!=null)return false;
 return true;
}

function validLesson(x){
 try{
 if(!objectRecord(x)||x.version!==VERSION||!validBackup({...x,app:BACKUP_APP,unitId:UNIT_ID}))return false;
 const qualified=TYPE_IDS.every(t=>x.stats[t]?.rounds>0&&x.stats[t].best>=90);
 if(x.exam!=null){
  const ex=cleanLocalExam(x.exam);if(!ex||!qualified)return false;
  if(ex.finished&&(!x.lastCompletedExam||JSON.stringify(ex)!==JSON.stringify(cleanLocalExam(x.lastCompletedExam))))return false;
 }
 if(x.session!=null){const previous=data;data=x;try{if(!validSession(x.session))return false}finally{data=previous}}
 return true;
 }catch{return false}
}
return Object.freeze({unit:4,key:KEY,unitId:UNIT_ID,topics:TOPICS,generate,recreate,snapshot:questionSnapshot,validLesson,esc,formula,prose,accessible,semanticKey});
})()];
