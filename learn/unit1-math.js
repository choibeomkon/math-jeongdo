'use strict';
window.Unit1Math=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function accessible(s){
 const ops={'−':'마이너스','+':'더하기','±':'플러스 마이너스','×':'곱하기','÷':'나누기','=':'같다','<':'작다','>':'크다','≤':'이하','≥':'이상','□':'빈칸',',':'쉼표'};
 function read(nodes){return nodes.map(n=>{
  if(n.k==='root')return '제곱근 시작 '+read(n.children)+' 제곱근 끝';
  if(n.k==='frac')return read(n.d)+'분의 '+read(n.n);
  if(n.k==='group')return '괄호 열기 '+read(n.children)+' 괄호 닫기';
  if(n.k==='sq')return read([n.base])+'의 제곱';
  return ops[n.v]||n.v||'';
 }).join(' ').replace(/\s+/g,' ').trim()}
 return read(parseFormula(s))
}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let start=i,depth=0,split=-1;while(i<s.length){let c=s[i];if(c==='{'||c==='(')depth++;else if(c==='}'||c===')'){if(c==='}'&&depth===0)break;depth--}else if(c==='/'&&depth===0&&split<0)split=i;i++}let n=split<0?s.slice(start,i):s.slice(start,split),d=split<0?'1':s.slice(split+1,i);if(s[i]==='}')i++;return {k:'frac',n:parseFormula(n||'0'),d:parseFormula(d||'1')}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□<>≤≥,]$/.test(ch)?'op':/^[a-zA-Z]$/.test(ch)?'var':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(s[i]==='²'&&a.length){i++;a[a.length-1]={k:'sq',base:a[a.length-1]}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
 if(n.k==='var')return native?'<mi>'+esc(n.v)+'</mi>':'<i>'+esc(n.v)+'</i>';
 if(n.k==='op'||n.k==='text')return native?'<'+(n.k==='op'?'mo':'mtext')+'>'+esc(n.v)+'</'+(n.k==='op'?'mo':'mtext')+'>':'<span>'+esc(n.v)+'</span>';
 if(n.k==='root')return native?'<msqrt><mrow>'+renderNodes(n.children,true)+'</mrow></msqrt>':'<span class="r-fallback"><span class="r-glyph">√</span><span class="r-body">'+renderNodes(n.children,false)+'</span></span>';
 if(n.k==='frac')return native?'<mfrac><mrow>'+renderNodes(n.n,true)+'</mrow><mrow>'+renderNodes(n.d,true)+'</mrow></mfrac>':'<span class="fraction"><span>'+renderNodes(n.n,false)+'</span><span>'+renderNodes(n.d,false)+'</span></span>';
 if(n.k==='group')return native?'<mrow><mo>(</mo>'+renderNodes(n.children,true)+'<mo>)</mo></mrow>':'<span class="mgroup">('+renderNodes(n.children,false)+')</span>';
 if(n.k==='sq')return native?'<msup>'+each(n.base)+'<mn>2</mn></msup>':'<span class="power">'+each(n.base)+'<sup>2</sup></span>';
 return ''};
 return nodes.map(each).join('');
}
function formula(s){let n=parseFormula(s);return '<span class="formula" role="math" aria-label="'+esc(accessible(s))+'"><math class="native-math" xmlns="http://www.w3.org/1998/Math/MathML" aria-hidden="true"><mrow>'+renderNodes(n,true)+'</mrow></math><span class="math-fallback" aria-hidden="true">'+renderNodes(n,false)+'</span></span>'}
function prose(s){return String(s).split(/(⟦[^⟧]*⟧)/g).map(x=>x.startsWith('⟦')&&x.endsWith('⟧')?formula(x.slice(1,-1)):esc(x)).join('')}
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}

const N=n=>String(n).replace(/-/g,'−');
function renderVisual(q,interactive=false){
 const v=q.visual;if(!v)return '';
 if(v.kind==='table')return '<div class="visual-scroll"><table class="sqrt-table"><caption>제곱근표의 일부 (소수점 아래 셋째 자리까지 반올림)</caption><thead><tr><th scope="col">수</th>'+[0,1,2,3].map(i=>'<th scope="col">'+(i*(v.rows[0].label.includes('.')?0.01:0.1)).toFixed(v.rows[0].label.includes('.')?2:1)+'</th>').join('')+'</tr></thead><tbody>'+v.rows.map(r=>'<tr><th scope="row">'+esc(r.label)+'</th>'+r.values.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 if(v.kind==='calculator')return interactive?'<div class="sqrt-calc"><label for="calcInput">제곱근 계산기</label><div class="calc-row"><input id="calcInput" type="text" inputmode="decimal" autocomplete="off" placeholder="0 이상의 수" maxlength="18"><button class="secondary small-btn" id="calcRun">√ 계산</button></div><output id="calcOutput" aria-live="polite">수를 입력하세요.</output></div>':'';
 if(v.kind==='line'){let posA=v.dir>0?25:75,posP=v.dir>0?75:25;return '<svg class="lesson-diagram" viewBox="0 0 320 95" role="img" aria-label="수직선 위 점 A와 점 P. A에서 P까지의 거리와 방향이 표시됨"><path d="M18 50H302m-9 -5 9 5 -9 5" fill="none" stroke="currentColor" stroke-width="1.6"/>'+[[posA,'A'],[posP,'P']].map(([p,t])=>'<circle cx="'+p*3.2+'" cy="50" r="4" fill="currentColor"/><text x="'+p*3.2+'" y="73" text-anchor="middle">'+t+'</text>').join('')+'<path d="M80 34V28H240V34" stroke="#555" fill="none"/><text x="160" y="22" text-anchor="middle">거리 √'+v.n+'</text><text x="'+posA*3.2+'" y="89" text-anchor="middle">'+esc(N(v.shift))+'</text></svg>'}
 if(v.kind==='range')return '<svg class="lesson-diagram" viewBox="0 0 320 72" role="img" aria-label="수직선 위 연속한 정수"><path d="M18 35H302m-9 -5 9 5 -9 5" fill="none" stroke="currentColor" stroke-width="1.6"/>'+[-1,0,1,2].map((x,i)=>'<path d="M'+(55+i*70)+' 30v10" stroke="currentColor"/><text x="'+(55+i*70)+'" y="60" text-anchor="middle">'+(v.lo+x)+'</text>').join('')+'</svg>';
 if(v.kind==='triangle'){
  const scale=Math.min(150/v.u,90/v.v),w=v.u*scale,h=v.v*scale,x=160-w/2,y=113,top=y-h,r=Math.min(12,w/4,h/4);
  const pt=n=>String(Math.round(n*100)/100);
  return '<svg class="lesson-diagram" viewBox="0 0 320 145" role="img" aria-label="직각삼각형, 직각을 이루는 두 변의 길이는 각각 '+v.u+'cm와 '+v.v+'cm"><path d="M'+pt(x)+' '+pt(y)+'H'+pt(x+w)+'L'+pt(x)+' '+pt(top)+'Z" fill="#f4f3ef" stroke="#555" stroke-width="2"/><path d="M'+pt(x)+' '+pt(y-r)+'h'+pt(r)+'v'+pt(r)+'" fill="none" stroke="#555"/><text x="'+pt(x+w/2)+'" y="135" text-anchor="middle">'+v.u+' cm</text><text x="'+pt(x-10)+'" y="'+pt(y-h/2+4)+'" text-anchor="end">'+v.v+' cm</text><text x="'+pt(x+w/2+12)+'" y="'+pt(y-h/2-10)+'">?</text></svg>';
 }
 return '';
}

function bindCalculator(){
 const input=document.getElementById('calcInput'),run=document.getElementById('calcRun'),out=document.getElementById('calcOutput');if(!input||!run||!out)return;
 const calculate=()=>{let v=input.value.trim(),x=Number(v);out.textContent=/^\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(x)&&x>=0&&x<=1e12?Math.sqrt(x).toFixed(10).replace(/0+$/,'').replace(/\.$/,''):'0 이상 1조 이하의 수를 입력하세요.'};
 run.onclick=calculate;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();calculate()}}
}
const answer=v=>/[가-힣]/.test(v)?esc(v):formula(v);
const answerLabel=v=>/[가-힣]/.test(v)?v:accessible(v);
return Object.freeze({esc,formula,prose,accessible,answer,answerLabel,renderVisual,bindCalculator});
})();
