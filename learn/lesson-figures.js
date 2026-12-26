'use strict';
// Draw from the givens, never from the learner's answer or imported markup.
window.LessonFigures=(()=>{
 const rad=Math.PI/180, f=x=>Math.round(100*x)/100;
 const point=(p,r,d)=>[p[0]+r*Math.cos(d*rad),p[1]-r*Math.sin(d*rad)];
 const xy=p=>p.map(f).join(' ');
 const path=(d,color='#41413f',w=1.9)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const line=(ps,color,w)=>path('M'+ps.map(xy).join('L'),color,w);
 const circle=(p,r)=>'<circle cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="'+f(r)+'" stroke="#616467" stroke-width="1.7" fill="none"/>';
 const blue='#356284',amber='#98611a';
 const text=(p,v,size=15,color='#262624')=>v!==''&&v!=null?'<text x="'+f(p[0])+'" y="'+f(p[1])+'" fill="'+color+'" font-size="'+size+'" stroke="white" stroke-width="3" paint-order="stroke" dy=".33em">'+String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</text>':'';
 const arc=(p,r,d,h,c=amber,w=2)=>path('M'+xy(point(p,r,d))+' A'+f(r)+' '+f(r)+' 0 '+(h>180?1:0)+' 0 '+xy(point(p,r,d+h)),c,w);
 const svg=(w,h,label,body,cls='geometry-diagram')=>'<svg xmlns="http://www.w3.org/2000/svg" class="'+cls+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'"><g text-anchor="middle" font-family="system-ui,sans-serif" font-weight="500">'+body+'</g></svg>';
 function triangle(v,expr){
  const [A,B,C]=v.labels,alpha=v.angle===A,a=+v.a,b=+v.b,c=+v.c;
  let theta=37;
  const ratio=String(expr).match(/(sin|cos|tan)\s+A\s*=\s*⟦?F\{(\d+)\/(\d+)\}/);
  if(v.alabel)theta=alpha?parseFloat(v.alabel):90-parseFloat(v.alabel);
  else if(a>0&&b>0)theta=Math.atan2(b,a)/rad;
  else if(a>0&&c>a)theta=Math.acos(a/c)/rad;
  else if(b>0&&c>b)theta=Math.asin(b/c)/rad;
  else if(ratio)theta=({sin:Math.asin,cos:Math.acos,tan:Math.atan})[ratio[1]](+ratio[2]/+ratio[3])/rad;
  const slope=Math.tan(theta*rad),w=Math.min(216,148/slope),h=w*slope,x=157-w/2,y=Math.max(118,101+h/2);
  const pa=[x,y],pb=[x+w,y-h],pc=[x+w,y],m=[x+w/2,y-h/2],s=Math.min(12,w*.18,h*.18);
  const radius=Math.min(29, (alpha?w:h)*.44);
  let g=line([pa,pb,pc,pa])+line([[x+w-s,y],[x+w-s,y-s],[x+w,y-s]],'#666',1.45);
  g+=alpha?arc(pa,radius,0,theta):arc(pb,radius,180+theta,90-theta);
  g+=text([x-13,y+6],A)+text([x+w+9,y-h-11],B)+text([x+w+13,y+6],C);
  g+=text([m[0],y+18],v.a,16)+text([x+w+20,m[1]],v.b,16)+text(point(m,21,theta+90),v.c,16);
  if(v.alabel)g+=text(alpha?point(pa,57,theta/2):point(pb,57,225+theta/2),v.alabel,14,amber);
  return svg(320,208,'직각삼각형 '+A+B+C+', 직각은 '+C+', 기준 각은 '+v.angle,g,'trig-diagram');
 }
 // For a pair of arcs use two views of one circle: the arcs may overlap.
 function arcs(s){
  const deg=Array.from(s.matchAll(/(\d+)°/g),m=>+m[1]);
  const angles=[deg[0],deg[1]||deg[0]*Number(s.match(/(\d+)배/)[1])];
  function view(i){
   const o=[76+i*152,77],r=54,d=angles[i],color=i?blue:amber;
   const pt=t=>point(o,r,t),a=-90-d,b=-90+d;
   return circle(o,r)+line([pt(a),pt(90),pt(b)])+arc(o,r,a,2*d,color,3)+text(point(o,r+13,a),i?'C':'A',14)+text(point(o,r+13,b),i?'D':'B',14)+text([o[0],156],i?'호 CD':'호 AB',15,color);
  }
  return svg(304,172,'같은 원에서 두 호와 각각에 대한 원주각을 나누어 그린 그림',view(0)+view(1));
 }
 function tangentQuad(s){
  const [ab,bc,da]=s.match(/\d+/g).map(Number);
  // Tangent lengths add to each given side. Pick an interior feasible split.
  const a=(Math.max(0,ab-bc)+Math.min(ab,da))/2,b=ab-a,c=bc-b,d=da-a;
  const r=Math.sqrt((a*b*c+a*b*d+a*c*d+b*c*d)/(a+b+c+d));
  let angle=90;
  const v=[a,b,c,d].map(t=>{
   const half=Math.atan(t/r)/rad;
   const p=point([0,0],Math.hypot(r,t),angle+half);
   angle+=2*half;return p;
  });
  const scale=86/Math.max(...v.map(p=>Math.max(Math.abs(p[0]),Math.abs(p[1]))));
  const pts=v.map(([x,y])=>[145+x*scale,111+y*scale]);
  return svg(290,222,'사각형 ABCD의 네 변에 접하는 원',circle([145,111],r*scale)+line([...pts,pts[0]])+pts.map(([x,y],i)=>text([x+(x<145?-10:10),y+(y<111?-10:10)],'ABCD'[i])).join(''));
 }
 function geometry(unit,q){
  const t=q.type,s=q.expr;
  if(unit===2&&t===5&&s.startsWith('사각형'))return tangentQuad(s);
  if(unit===3&&t===5)return arcs(s);
  const o=[145,106],r=78,at=d=>point(o,r,d),letter=(d,l)=>text(point(o,r+15,d),l);
  const n=Number(s.match(/\d+/)?.[0]);let name='',g=circle(o,r);
  if(unit===1&&t===5&&s.includes('∠BAC')){
   name='중심에서 거리가 같은 두 현 AB와 AC';
   const b=-90-n,c=-90+n,a=90;
   g+=line([at(a),at(b),at(c),at(a)])+letter(a,'A')+letter(b,'B')+letter(c,'C')+text(o,'O',13);
  }else if(unit===4&&t===2){
   name='한 직선 위의 S, A, T와 현 AB, 원 위의 점 C';
   const a=-90,b=-90+2*n,c=90+n;
   g+=line([[31,184],[259,184]],blue,2.3)+line([at(a),at(b),at(c),at(a)])+
      arc(at(a),23,n,180-n)+letter(a,'A')+letter(b,'B')+letter(c,'C')+
      text([25,184],'S',16,blue)+text([265,184],'T',16,blue);
  }else if(unit===4&&t===3){
   name='현 AB의 같은 쪽에 점 C와 D가 놓인 그림';
   const a=-90-n,b=-90+n,c=90-(180-n)*.45,d=180-c;
   g+=line([at(a),at(b)],'#858585',1.4)+line([at(a),at(c),at(b)])+line([at(a),at(d),at(b)],blue,2)+
     letter(a,'A')+letter(b,'B')+letter(c,'C')+letter(d,'D');
  }else if(unit===4&&t===6){
   name='원에 내접하는 사각형의 마주 보는 두 각 A와 C';
   const a=90,c=-90,h=(180+2*n)/3,b=c-h,d=c+h;
   g+=line([at(a),at(b),at(c),at(d),at(a)])+
    arc(at(a),20,270-h/2,h,blue)+arc(at(c),20,h/2,180-h)+
    letter(a,'A')+letter(b,'B')+letter(c,'C')+letter(d,'D');
  }else return '';
  return svg(290,212,name,g);
 }
 return Object.freeze({triangle,geometry});
})();
