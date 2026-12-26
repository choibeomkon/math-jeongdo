'use strict';
window.Unit6Math=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function accessible(s){return String(s).replace(/F\{(\d+)\/(\d+)\}/g,'$2분의 $1').replace(/√\{/g,'제곱근 ').replace(/\}/g,' ').replace(/²/g,'의 제곱').replace(/±/g,'플러스 마이너스 ').replace(/−/g,'마이너스 ')}
// A small, offline formula renderer: native MathML and a complete CSS fallback.
function parseFormula(source){
 const s=String(source);let i=0;
 function token(){let ch=s[i];if(ch==='√'&&s[i+1]==='{'){i+=2;let children=seq('}');if(s[i]==='}')i++;return {k:'root',children}}
 if(ch==='F'&&s[i+1]==='{'){i+=2;let start=i,depth=0,slash=-1;while(i<s.length){let c=s[i];if(c==='{' )depth++;else if(c==='}'){if(depth===0)break;depth--}else if(c==='/'&&depth===0)slash=i;i++}let end=i;i++;return {k:'frac',n:parseFormula(s.slice(start,slash<0?end:slash)||'0'),d:parseFormula(slash<0?'1':s.slice(slash+1,end)||'1')}}
 if(ch==='('){i++;let children=seq(')');if(s[i]===')')i++;return {k:'group',children}}
 let word=s.slice(i).match(/^(?:sin|cos|tan|[가-힣]+(?: [가-힣]+)*)/);if(word){i+=word[0].length;return {k:'text',v:word[0]}}
 let m=s.slice(i).match(/^\d+(?:\.\d+)?/);if(m){i+=m[0].length;return {k:'num',v:m[0]}}
 i++;return {k:/^[+−±=×÷□]$/.test(ch)?'op':'text',v:ch}}
 function seq(stop){let a=[];while(i<s.length&&s[i]!==stop){if(s[i]===' '){i++;continue}if(s[i]==='²'&&a.length){i++;a[a.length-1]={k:'sq',base:a[a.length-1]}}else a.push(token())}return a}
 return seq('');
}
function renderNodes(nodes,native){
 const each=(n)=>{if(n.k==='num')return native?'<mn>'+esc(n.v)+'</mn>':esc(n.v);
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
try{if(typeof CSS!=='undefined'&&CSS.supports('math-style','normal'))document.documentElement.classList.add('has-mathml')}catch(e){}function renderVisual(v){
 if(!v)return '';
 if(v.kind==='table')return '<div class="trig-table-wrap"><table class="trig-table" aria-label="삼각비 표 (소수 넷째 자리까지)"><thead><tr><th scope="col">각도</th><th scope="col">sin</th><th scope="col">cos</th><th scope="col">tan</th></tr></thead><tbody>'+v.rows.map(r=>'<tr><th scope="row">'+r[0]+'°</th>'+r.slice(1).map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const text=(x,y,t,extra='')=>'<text x="'+x+'" y="'+y+'" '+extra+'>'+esc(t)+'</text>';
 const line=(x1,y1,x2,y2,extra='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+extra+'/>';
 let g='',label='',W=320,H=190;
 if(v.kind==='triangle'){
  let [A,B,C]=v.labels;let bx=252,by=32,ax=48,ay=153,alpha=v.angle===A;
  label='직각삼각형 '+A+B+C+', 직각은 '+C+', 기준 각은 '+v.angle+'. '+A+C+' '+v.a+', '+B+C+' '+v.b+', '+A+B+' '+v.c;
  g='<path d="M48 153 L252 32 L252 153 Z" fill="#fff" stroke="#494949" stroke-width="2.4"/><path d="M238 153 V139 H252" fill="none" stroke="#555" stroke-width="1.8"/>'+
  (alpha?'<path d="M79 153 A31 31 0 0 0 75 137" fill="none" stroke="#9a651e" stroke-width="2"/>':'<path d="M252 60 A28 28 0 0 1 228 46" fill="none" stroke="#9a651e" stroke-width="2"/>')+
  text(34,164,A,'text-anchor="end"')+text(259,22,B)+text(260,166,C)+
  text(150,169,v.a,'text-anchor="middle"')+text(263,93,v.b)+text(140,81,v.c,'text-anchor="middle"')+
  (v.alabel?text(alpha?86:222,alpha?137:68,v.alabel,'fill="#8c5e1f" text-anchor="middle"'):'');
 }else if(v.kind==='quadrant'){
  const angle=v.angle*Math.PI/180,ox=38,oy=165,rr=104,px=ox+rr*Math.cos(angle),py=oy-rr*Math.sin(angle);
  // Separate tangent-extension panel represented by the consistently scaled geometry.
  const z=Math.tan(angle),s=Math.min(rr,128/z),cx=ox+s,dy=oy-s*z;
  W=320;H=200;label='원점 O를 중심으로 반지름 1인 사분원, A에서 x축으로 내린 수선의 발 B, C는 x축과 원의 교점, D는 OA 연장선과 C의 수직선의 교점.';
  // Use one uniform scale to keep the tangent intersection geometrically correct.
  const R=Math.min(124,130/z),X=ox+R*Math.cos(angle),Y=oy-R*Math.sin(angle),C=ox+R,D=oy-R*z;
  g=line(ox,oy,295,oy,'stroke="#777"')+line(ox,oy,ox,15,'stroke="#777"')+
  '<path d="M'+ox+' '+(oy-R)+' A'+R+' '+R+' 0 0 1 '+C+' '+oy+'" fill="none" stroke="#777" stroke-width="2"/>'+
  line(ox,oy,C,D,'stroke="#444" stroke-width="2"')+line(X,Y,X,oy,'stroke="#777" stroke-dasharray="4 3"')+line(C,oy,C,D,'stroke="#444" stroke-width="2"')+
  text(ox-8,oy+17,'O','text-anchor="end"')+text(X-9,Y-7,'A','text-anchor="end"')+
  (X-ox<25?line(X,oy,ox+24,oy+22,'stroke="#777" stroke-width="1"')+text(ox+26,oy+30,'B'):text(X,oy+17,'B','text-anchor="middle"'))+
  (C-X<28?line(C,oy,C+19,oy+14,'stroke="#777" stroke-width="1"')+text(C+21,oy+22,'C'):text(C+3,oy+17,'C'))+text(C+7,D+3,'D')+
  text(C+13,(D+oy)/2,'CD')+text(ox+23,oy-11,v.angle+'°')+text(288,oy+16,'x')+text(ox-11,18,'y');
 }else if(v.kind==='altitude'){
  const rad=Math.PI/180,hh=110,dx1=hh/Math.tan(v.a*rad),dx2=hh/Math.tan(v.b*rad),s=Math.min(1,248/(dx1+dx2)),baseY=153,ax=(W-(dx1+dx2)*s)/2,hx=ax+dx1*s,cx=hx+dx2*s,by=baseY-hh*s;
  label='삼각형 ABC에서 BH는 AC에 수직이고 H는 AC 내부에 있습니다.';
  g='<path d="M'+ax+' '+baseY+' L'+hx+' '+by+' L'+cx+' '+baseY+' Z" fill="#fff" stroke="#444" stroke-width="2.4"/>'+line(hx,by,hx,baseY,'stroke="#777" stroke-dasharray="4 3"')+
  '<path d="M'+(hx-12)+' '+baseY+' v-12 h12" fill="none" stroke="#555"/>'+text(ax-5,baseY+19,'A')+text(hx,by-9,'B','text-anchor="middle"')+text(cx+4,baseY+19,'C')+text(hx,baseY+19,'H','text-anchor="middle"')+text(hx+8,(by+baseY)/2,v.h+' cm')+text(ax+19,baseY-8,v.a+'°')+text(cx-38,baseY-8,v.b+'°');
 }else if(v.kind==='area'){
  const angle=v.a*Math.PI/180,dx=v.b*Math.cos(angle),dy=v.b*Math.sin(angle),scale=Math.min(210/(Math.max(v.c,dx)-Math.min(dx,0)),115/dy),ax=45-Math.min(dx,0)*scale,ay=153,bx=ax+dx*scale,by=ay-dy*scale,cx=ax+v.c*scale;
  label='삼각형 ABC에서 AB와 AC의 끼인각은 '+v.a+'도입니다.';
  g='<path d="M'+ax+' '+ay+' L'+bx+' '+by+' L'+cx+' '+ay+' Z" fill="#fff" stroke="#444" stroke-width="2.4"/>'+text(ax,ay+19,'A','text-anchor="middle"')+text(bx,by-9,'B','text-anchor="middle"')+text(cx,ay+19,'C','text-anchor="middle"')+text((ax+bx)/2,(ay+by)/2-12,v.b+' cm','text-anchor="middle"')+text((ax+cx)/2,ay+19,v.c+' cm','text-anchor="middle"')+text(ax+15,ay-8,v.a+'°','fill="#8c5e1f"');
 }
 return '<svg class="trig-diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(label)+'"><g fill="#333" font-size="13" font-family="system-ui,sans-serif">'+g+'</g></svg>';
}
const answer=v=>/[가-힣]/.test(v)&&!/[√F]\{/.test(v)?esc(v):formula(v);
const answerLabel=v=>accessible(v);
const circle=q=>'<div class="canonical-circle">'+(window.Major6Bank.find(b=>b.unit===q.unit)?.svgs[q.id]||LessonFigures.geometry(q.unit,q))+'</div>';
return Object.freeze({esc,formula,prose,accessible,answer,answerLabel,renderVisual:circle});
})();
