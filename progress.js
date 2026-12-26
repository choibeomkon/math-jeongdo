'use strict';
(() => {
  const FORMAT='mathkoni-learning-backup', VERSION=1, SIGNAL='mathkoni.progress.restore.v1', LIMIT=12*1024*1024;
  // The curriculum is the single registry for progress, trophies and backup.
  // Add a published lesson to its grade/semester/major unit and define its validator.
  // Each lesson: storage key, title, file, schema, optional exam metadata, cache version.
  const curriculum=[
    {grade:1,semesters:[{semester:1,groups:[]},{semester:2,groups:[]}]},
    {grade:2,semesters:[{semester:1,groups:[]},{semester:2,groups:[]}]},
    {grade:3,semesters:[
      {semester:1,groups:[
        {id:1,title:'Ⅰ. 실수와 그 계산',units:[
          ['math_step_sqrt_v1','1-1. 제곱근의 뜻과 표현','sqrt-meaning.html','sqrt',{id:'grade3-1-1',size:14},'24'],
          ['math_step_sqrt_properties_v1','1-2. 제곱근의 성질과 대소 관계','sqrt-properties.html','properties',{id:'grade3-1-2',size:14},'24'],
          ['math_step_grade3_u1_3_unified_v1','1-3. 무리수와 실수','irrational-real.html','irrational',{id:'grade3-1-3',size:14},'24','math_step_irrational_real_v1',7],
          ['math_step_grade3_u1_4_standard_v7','1-4. 제곱근의 곱셈','sqrt-multiplication.html','multiplication',{id:'grade3-1-4',size:14},'24','mathkoni-sqrt-multiplication-v1',7],
          ['math_step_grade3_u1_5_standard_v7','1-5. 제곱근의 나눗셈과 분모의 유리화','sqrt-division.html','division',{id:'grade3-1-5',size:14},'24','mathkoni.sqrt-division.v1',7],
          ['math_step_grade3_u1_6_standard_v7','1-6. 제곱근의 덧셈과 뺄셈','sqrt-addition-subtraction.html','addition',{id:'grade3-1-6',size:10},'24','mathkoni_grade3_sqrt_addsub_v1',7],
          ['math_step_grade3_u1_7_unified_v1','1-7. 실수의 대소 관계','real-number-comparison.html','comparison',{id:'grade3-1-7',size:14},'24','mathkoni.real-comparison.v1',5]
        ]},
        {id:2,title:'Ⅱ. 다항식의 곱셈과 인수분해',units:[
          ["mathkoni_poly_step_2_1_v2.trophy80.v1","2-1. 다항식의 곱셈","2-1_%EB%8B%A4%ED%95%AD%EC%8B%9D%EC%9D%98_%EA%B3%B1%EC%85%88_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-1","size":14},"24",null,7],
          ["mathkoni_grade3_poly_square_2_2_v1.trophy80.v1","2-2. 합의 제곱과 차의 제곱","2-2_%EB%8B%A4%ED%95%AD%EC%8B%9D%EC%9D%98_%EC%A0%9C%EA%B3%B1%EC%9D%98_%EC%A0%84%EA%B0%9C_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-2","size":32},"24",null,16],
          ["math_step_conjugate_2_3_v1.trophy80.v1","2-3. 합과 차의 곱","2-3_%ED%95%A9%EA%B3%BC_%EC%B0%A8%EC%9D%98_%EA%B3%B1%EC%9D%98_%EC%A0%84%EA%B0%9C_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-3","size":30},"24",null,15],
          ["mathdegree.ms3.2-4.v1.trophy80.v1","2-4. 두 일차식의 곱","2-4_%EB%91%90_%EC%9D%BC%EC%B0%A8%EC%8B%9D%EC%9D%98_%EA%B3%B1%EC%9D%98_%EC%A0%84%EA%B0%9C_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-4","size":12},"24",null,6],
          ["mathkoni.factor-meaning.v2.trophy80.v1","2-5. 인수분해의 뜻과 공통인수","2-5_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4%EC%9D%98_%EB%9C%BB_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-5","size":20},"24",null,10],
          ["mathkoni.middle3.factor-perfect-square.v1.trophy80.v1","2-6. 완전제곱식의 인수분해","2-6_%EC%99%84%EC%A0%84%EC%A0%9C%EA%B3%B1%EC%8B%9D%EC%9D%98_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-6","size":30},"24",null,15],
          ["math_step_difference_square_v2.trophy80.v1","2-7. 두 제곱의 차를 이용한 인수분해","2-7_%EC%A0%9C%EA%B3%B1%EC%9D%98_%EC%B0%A8%EC%9D%98_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-7","size":36},"25",null,18],
          ["mathkoni-grade3-2-8-v1.trophy80.v1","2-8. 두 일차식의 곱으로 인수분해","2-8_%EB%91%90_%EC%9D%BC%EC%B0%A8%EC%8B%9D%EC%9D%98_%EA%B3%B1%EC%9C%BC%EB%A1%9C_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-2-8","size":30},"25",null,15],
          ["mathkoni_app_2_9_v1.trophy80.v1","2-9. 인수분해의 활용","2-9_인수분해의_활용_최종확정.html","trophy80-v8",{"id":"grade3-2-9","size":10},"24",null,5]
        ]},
        {id:3,title:'Ⅲ. 이차방정식',units:[
          ["math-jeongdo-middle3-3-1-v1.trophy80.v1","3-1. 이차방정식과 그 해","3-1_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EA%B3%BC_%EA%B7%B8_%ED%95%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-3-1","size":18},"24",null,9],
          ["mathkoni.quadratic-factor.3-2.v1.trophy80.v1","3-2. 인수분해를 이용한 이차방정식의 풀이","3-2_%EC%9D%B8%EC%88%98%EB%B6%84%ED%95%B4%EB%A5%BC_%EC%9D%B4%EC%9A%A9%ED%95%9C_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EC%9D%98_%ED%92%80%EC%9D%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-3-2","size":32},"24",null,16],
          ["mathkoni_grade3_quadratic_square_v1.trophy80.v1","3-3. 제곱근을 이용한 이차방정식의 풀이","3-3_%EC%A0%9C%EA%B3%B1%EA%B7%BC%EC%9D%84_%EC%9D%B4%EC%9A%A9%ED%95%9C_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EC%9D%98_%ED%92%80%EC%9D%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-3-3","size":26},"24",null,13],
          ["mathkoni.quadratic-formula.v1.trophy80.v1","3-4. 근의 공식을 이용한 이차방정식의 풀이","3-4_%EA%B7%BC%EC%9D%98_%EA%B3%B5%EC%8B%9D%EC%9D%84_%EC%9D%B4%EC%9A%A9%ED%95%9C_%EC%9D%B4%EC%B0%A8%EB%B0%A9%EC%A0%95%EC%8B%9D%EC%9D%98_%ED%92%80%EC%9D%B4_%EC%B5%9C%EC%A2%85%ED%99%95%EC%A0%95.html","trophy80-v8",{"id":"grade3-3-4","size":26},"24",null,13],
          ["mathkoni_app_3_5_v1.trophy80.v1","3-5. 이차방정식의 활용","3-5_이차방정식의_활용_최종확정.html","trophy80-v8",{"id":"grade3-3-5","size":10},"24",null,5]
        ]},
        {id:4,title:'Ⅳ. 이차함수',units:[
          ["math_step_grade3_4_1_v1","4-1. 이차함수의 뜻","4-1_이차함수의_뜻_최종확정.html","quadratic-v7",{"id":"grade3-4-1","size":12},"24"],
          ["math_step_grade3_4_2_v1","4-2. 이차함수 y=x², y=−x²의 그래프","4-2_이차함수_y=x²와_y=-x²의_그래프_최종확정.html","quadratic-v7",{"id":"grade3-4-2","size":10},"24"],
          ["math_step_grade3_4_3_v1","4-3. 이차함수 y=ax²의 그래프","4-3_이차함수_y=ax²의_그래프_최종확정.html","quadratic-v7",{"id":"grade3-4-3","size":12},"24"],
          ["math_step_grade3_4_4_v1","4-4. 이차함수 y=ax²+q의 그래프","4-4_이차함수_y=ax²+q의_그래프_최종확정.html","quadratic-v7",{"id":"grade3-4-4","size":12},"24"],
          ["math_step_grade3_4_5_v1","4-5. 이차함수 y=a(x−p)²의 그래프","4-5_이차함수_y=a(x-p)²의_그래프_최종확정.html","quadratic-v7",{"id":"grade3-4-5","size":12},"24"],
          ["math_step_grade3_4_6_v1","4-6. 이차함수 y=a(x−p)²+q의 그래프","4-6_이차함수_y=a(x-p)²+q의_그래프_최종확정.html","quadratic-v7",{"id":"grade3-4-6","size":14},"24"],
          ["math_step_grade3_4_7_v1","4-7. 이차함수 y=ax²+bx+c의 그래프","4-7_이차함수_y=ax²+bx+c의_그래프_최종확정.html","quadratic-v7",{"id":"grade3-4-7","size":14},"24"],
          ["math_step_grade3_4_8_v1","4-8. 이차함수의 최댓값과 최솟값","4-8_이차함수의_최댓값과_최솟값_최종확정.html","quadratic-v7",{"id":"grade3-4-8","size":14},"24"]
        ]}
      ]},
      {semester:2,groups:[
        {id:5,title:'Ⅴ. 삼각비',units:[
          ['math_step_grade3_5_1_v1','5-1. 삼각비의 뜻','5-1_삼각비의_뜻_최종확정.html','trig',{id:'grade3-5-1',size:14},'24'],
          ['math_step_grade3_5_2_v1','5-2. 30°, 45°, 60°의 삼각비의 값','5-2_30도_45도_60도의_삼각비의_값_최종확정.html','trig',{id:'grade3-5-2',size:10},'24'],
          ['math_step_grade3_5_3_v1','5-3. 여러 가지 각의 삼각비의 값','5-3_예각의_삼각비의_값_최종확정.html','trig',{id:'grade3-5-3',size:10},'24'],
          ['math_step_grade3_5_4_v1','5-4. 삼각비의 활용','5-4_삼각비의_활용_최종확정.html','trig',{id:'grade3-5-4',size:16},'24']
        ]},
        {id:6,title:'Ⅵ. 원의 성질',units:[["math_step_grade3_6_1_v1","6-1. 원과 현","6-1_원과_현_최종확정.html","circle6",{"id":"grade3-6-1","size":14},"24"],["math_step_grade3_6_2_v1","6-2. 원의 접선","6-2_원과_접선_최종확정.html","circle6",{"id":"grade3-6-2","size":14},"24"],["math_step_grade3_6_3_v1","6-3. 원주각의 성질","6-3_원주각_최종확정.html","circle6",{"id":"grade3-6-3","size":14},"24"],["math_step_grade3_6_4_v1","6-4. 원주각의 활용","6-4_원주각의_활용_최종확정.html","circle6",{"id":"grade3-6-4","size":14},"24"]]},
        {id:7,title:'Ⅶ. 통계',units:[["math_step_g3_7_1_dispersion_2022_v2","7-1. 산포도와 편차","7-1_산포도_2022개정_최종확정.html","statistics-v9",{"id":"grade3-7-1","size":10},"24"],["math_step_g3_7_2_variance_2022_v2","7-2. 분산과 표준편차","7-2_분산과_표준편차_2022개정_최종확정.html","statistics-v9",{"id":"grade3-7-2","size":16},"24"],["math_step_g3_7_3_boxplot_2022_v2","7-3. 사분위수와 상자그림","7-3_사분위수와_상자그림_2022개정_최종확정.html","statistics-v9",{"id":"grade3-7-3","size":18},"24"],["math_step_g3_7_4_scatter_2022_v2","7-4. 산점도와 상관관계","7-4_산점도와_상관관계_2022개정_최종확정.html","statistics-v9",{"id":"grade3-7-4","size":14},"24"]]}
      ]}
    ]}
  ];
  const semesterUnits=semester=>semester.groups.flatMap(group=>group.units);
  const gradeUnits=grade=>grade.semesters.flatMap(semesterUnits);
  const units=curriculum.flatMap(gradeUnits);
  const majorExam=[Major1.KEY,'1단원 종합시험','unit1-exam.html','major1',null,'1'];
  const majorExam5=[Major5.KEY,'5단원 종합시험','unit5-exam.html','major5',null,'1'];
  const majorExams=[{unit:majorExam,model:Major1,id:1},{unit:[Major2.KEY,"2단원 종합시험","unit2-exam.html","major2",null,"1"],model:Major2,id:2},{unit:[Major3.KEY,"3단원 종합시험","unit3-exam.html","major3",null,"1"],model:Major3,id:3},{unit:[Major4.KEY,"4단원 종합시험","unit4-exam.html","major4",null,"1"],model:Major4,id:4},{unit:[Major5.KEY,"5단원 종합시험","unit5-exam.html","major5",null,"1"],model:Major5,id:5},{unit:[Major6.KEY,"6단원 종합시험","unit6-exam.html","major6",null,"1"],model:Major6,id:6},{unit:[Major7.KEY,"7단원 종합시험","unit7-exam.html","major7",null,"1"],model:Major7,id:7}];
  const backupUnits=[...units,...majorExams.map(x=>x.unit)];
  const keys=unit=>[unit[0],...(unit[6]?[unit[6]]:[])];
  const registry=new Map(backupUnits.flatMap(unit=>keys(unit).map(key=>[key,unit])));
  const $=id=>document.getElementById(id);
  const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const num=x=>Number.isSafeInteger(x)&&x>=0;
  const blankSession=x=>x===null||x===undefined||obj(x);
  const arr=Array.isArray;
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
  function validLegacy(unit,x){
    if(!obj(x)||!blankSession(x.session)||!safeTree(x))return false;
    switch(unit[3]){
      case 'sqrt': return [1,2,3,4,5,6,7].includes(x.version)&&obj(x.stats)&&(x.notebook===undefined||obj(x.notebook))&&blankSession(x.exam)&&(x.examRecord===undefined||(obj(x.examRecord)&&x.examRecord.unitId==='grade3-1-1'&&num(x.examRecord.attempts)&&num(x.examRecord.bestCorrect)&&x.examRecord.bestCorrect<=14&&num(x.examRecord.lastCorrect)&&x.examRecord.lastCorrect<=x.examRecord.bestCorrect));
      case 'properties':return [1,4,8].includes(x.version)&&obj(x.stats)&&(x.notebook===undefined||obj(x.notebook))&&blankSession(x.exam)&&blankSession(x.lastExam)&&(x.examRecord===undefined||(obj(x.examRecord)&&x.examRecord.unitId==='grade3-1-2'&&num(x.examRecord.attempts)&&num(x.examRecord.bestCorrect)&&x.examRecord.bestCorrect<=14&&num(x.examRecord.lastCorrect)&&x.examRecord.lastCorrect<=x.examRecord.bestCorrect));
      case 'irrational':return x.version===1&&num(x.total)&&num(x.correct)&&x.correct<=x.total&&obj(x.records)&&obj(x.topicStats)&&arr(x.notes)&&arr(x.history);
      case 'multiplication':return x.v===1&&obj(x.stats)&&obj(x.typeStats)&&obj(x.notes)&&obj(x.checks);
      case 'division':return x.v===1&&obj(x.stats)&&arr(x.notes)&&arr(x.history);
      case 'addition':return x.version===1&&obj(x.stats)&&arr(x.notes);
      case 'comparison':return x.version===1&&arr(x.records)&&arr(x.notes);
      default:return false;
    }
  }
  function valid(unit,x,key=unit[0]){
    if(unit[3]==='major1')return Major1.valid(x);
    if(unit[3]==='major5')return Major5.valid(x);
    if(unit[3]==='major2')return Major2.valid(x);
    if(unit[3]==='major3')return Major3.valid(x);
    if(unit[3]==='major6')return Major6.valid(x);
    if(unit[3]==='major4')return safeTree(x)&&Major4.valid(x);
    if(unit[3]==='major7')return safeTree(x)&&Major7.valid(x);
    if(unit[3]==='quadratic-v7')return safeTree(x)&&Major4.validLesson(x,unit[4].size/2,unit[4].id);
    if(unit[3]==='statistics-v9')return safeTree(x)&&!!window.Major7Bank.find(b=>b.unitId===unit[4].id)?.validLesson(x);

    if(unit[3]==='trig')return TrigValidator.valid(unit,x);
    if(unit[3]==='circle6')return CircleValidator.valid(unit,x);
    if(unit[3]==='trophy80-v8')return V8Validator.valid(unit,x);
    if(!unit[6]||key===unit[6])return validLegacy(unit,x);
    if(!obj(x)||!blankSession(x.session)||!blankSession(x.exam)||!obj(x.stats)||!obj(x.notebook))return false;
    // Embedded legacy record is checked as parsed JSON, not as a potentially large escaped string.
    const archive=x.legacyWebsite, rest={...x};delete rest.legacyWebsite;
    if(!safeTree(rest))return false;
    const versions=['irrational','multiplication'].includes(unit[3])?[4,7]:unit[3]==='comparison'?[4,5]:[1,2,3,4,5,6,7];
    if(!versions.includes(x.version))return false;
    const r=x.examRecord;
    if(r!==undefined&&(!obj(r)||r.unitId!==unit[4].id||!num(r.attempts)||!num(r.bestCorrect)||r.bestCorrect>unit[4].size||!num(r.lastCorrect)||r.lastCorrect>r.bestCorrect))return false;
    if(archive!==null&&archive!==undefined){
      if(!obj(archive)||archive.sourceKey!==unit[6]||typeof archive.raw!=='string'||archive.raw.length>1500000||!num(archive.importedAttempts)||archive.importedAttempts>100000000)return false;
      try{if(!validLegacy(unit,JSON.parse(archive.raw)))return false}catch{return false}
    }
    return true;
  }
  function readKey(unit,key){
    const raw=localStorage.getItem(key); if(raw===null)return null;
    let value;try{value=JSON.parse(raw)}catch{throw Error(unit[1]+' 기록 형식을 확인할 수 없습니다.')}
    if(!valid(unit,value,key))throw Error(unit[1]+' 기록 형식을 확인할 수 없습니다.');
    return value;
  }
  function read(unit){
    const current=readKey(unit,unit[0]),old=unit[6]?readKey(unit,unit[6]):null;
    return {value:current||old,legacy:!current&&!!old};
  }
  function count(unit,x,legacy=false){
    if(!x)return [0,0];
    let pairs=[];
    if(['trig','circle6','trophy80-v8','quadratic-v7','statistics-v9'].includes(unit[3])||(unit[6]&&!legacy))pairs=Object.entries(x.stats).filter(([k])=>Number(k)>=1&&Number(k)<=unit[4].size/2).map(([,s])=>[s?.attempt,s?.correct]);
    else switch(unit[3]){
      case 'sqrt':case 'properties':pairs=Object.entries(x.stats).filter(([k])=>/^[1-7]$/.test(k)).map(([,s])=>[s?.attempt,s?.correct]);break;
      case 'irrational':return [x.total,x.correct];
      case 'multiplication':pairs=Object.values(x.stats).map(s=>[s?.attempt,s?.correct]);break;
      case 'division':pairs=Object.values(x.stats).map(s=>[s?.n,s?.ok]);break;
      case 'addition':pairs=Object.values(x.stats).map(s=>[s?.total,s?.correct]);break;
      case 'comparison':pairs=x.records.map(s=>[s?.total,s?.correct]);break;
    }
    return pairs.reduce((a,p)=>num(p[0])&&num(p[1])&&p[1]<=p[0]?[a[0]+p[0],a[1]+p[1]]:a,[0,0]);
  }
  const message=t=>{$('message').textContent=t;$('message').hidden=!t};
  let staged=null;
  const el=(tag,cls,str)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(str!==undefined)node.textContent=str;return node};
  const format=n=>n.toLocaleString('ko-KR');
  const examActive=(unit,x)=>!!(unit[4]&&x?.exam&&!x.exam.finished);
  // Historical totals belong to each score, not to the currently published test.
  const denom=(unit,r,key)=>{
    const id=unit[4].id;
    if(window.Grade3Plan[id]||/^grade3-6-[1-3]$/.test(id))return r[key+'Size']??(id.startsWith('grade3-6-')?12:unit[4].size);
    return unit[4].size;
  };
  const earned=(unit,x)=>!!(unit[4]&&x?.examRecord?.attempts>0&&x.examRecord.bestCorrect>=Math.ceil(denom(unit,x.examRecord,'best')*.8));
  function groupInfo(group,records){
    const eligible=group.filter(u=>u[4]);
    const got=eligible.filter(u=>earned(u,records.get(u[0])?.value)).length;
    if(eligible.length)return {text:'🏆 '+got+'/'+eligible.length,cls:got?'summary-meta trophy-earned':'summary-meta'};
    if(group.length)return {text:group.length+'개 소단원',cls:'summary-meta'};
    return {text:'준비 중',cls:'summary-meta'};
  }
  function panel(id,kind,title,meta,openState,initialOpen=false){
    const details=el('details','tree-panel '+kind);
    details.dataset.panelId=id;
    details.open=openState.has(id)?openState.get(id):initialOpen;
    const summary=el('summary','tree-summary');
    summary.append(el('span','summary-name',title),el('span',meta.cls,meta.text),el('span','tree-chevron'));
    summary.lastChild.setAttribute('aria-hidden','true');
    details.append(summary);
    const body=el('div','tree-body');details.append(body);
    return {details,body};
  }
  function pending(title){
    const row=el('div','tree-summary pending-row');row.append(el('span','summary-name',title),el('span','summary-meta','준비 중'));return row;
  }
  function metric(label,value){
    const box=el('div','topic-metric');box.append(el('span','metric-label',label),el('strong','metric-value',value));return box;
  }
  function topicPanel(unit,record,openState){
    const x=record.value,invalid=record.invalid,legacy=record.legacy,got=earned(unit,x),active=examActive(unit,x);
    const meta=invalid?{text:'기록 확인 필요',cls:'summary-meta'}:
      got?{text:'🏆 획득',cls:'summary-meta trophy-earned'}:
      legacy?{text:'이전 기록',cls:'summary-meta'}:
      unit[4]?{text:active?'시험 진행 중':'미획득',cls:'summary-meta'}:
      {text:x?'기록 있음':'학습 전',cls:'summary-meta'};
    const item=panel('topic:'+unit[0],'topic-panel',unit[1],meta,openState);
    const content=item.body;
    if(invalid)content.append(el('p','record-note','기존 기록을 읽을 수 없습니다. 해당 학습 도구에서 기록을 확인하세요.'));
    else{
      const [total,correct]=count(unit,x,legacy);
      if(legacy)content.append(el('p','record-note','학습하기를 누르면 호환되는 이전 풀이 기록이 이전되고 원본은 보관됩니다.'));
      if(!x)content.append(el('p','record-note','아직 저장된 학습 기록이 없습니다.'));
      const grid=el('div','topic-metrics');
      grid.append(metric('누적 풀이',format(total)+'문항'),metric('정답률',total?Math.round(correct/total*100)+'%':'—'));
      if(unit[4]){
        const r=x?.examRecord;
        grid.append(metric('종합시험 최고점',r?.attempts?Math.round(r.bestCorrect/denom(unit,r,'best')*100)+'점':'—'));
      }
      content.append(grid);
      const core=window.Grade3Plan[unit[4]?.id];
      if(core&&core.length<unit[4].size/2){
        const achieved=core.filter(t=>x?.stats?.[t]?.rounds>0&&x.stats[t].best>=90).length;
        const extra=Object.entries(x?.stats||{}).filter(([k,v])=>+k>0&&+k<=unit[4].size/2&&!core.includes(+k)&&v.attempt>0).length;
        content.append(el('p','record-note','기본 유형 90% 달성 '+achieved+'/'+core.length+'개 · 추가 연습 '+extra+'개 유형 학습'));
      }
      if(unit[4]&&x?.examRecord?.attempts>0){
        const r=x.examRecord;
        content.append(el('p','record-note','응시 '+format(r.attempts)+'회 · 최근 '+Math.round(r.lastCorrect/denom(unit,r,'last')*100)+'점'+(active?' · 시험 진행 중':'')));
      }else if(active)content.append(el('p','record-note','종합시험 진행 중'));
    }
    const a=el('a','progress-link',!legacy&&(x?.session&&!x.session.finished||active)?'이어서 학습':'학습하기');
    a.href='learn/'+unit[2]+'?v='+unit[5];
    a.setAttribute('aria-label',unit[1]+' '+a.textContent);
    content.append(a);
    return item.details;
  }
  function majorExamPanel(record,openState,entry){
    const M=entry.model,id=entry.id,required=M.units.length,total=M.TOTAL;
    const d=record.value,got=M.earned(d),active=!!d?.active;
    const meta={text:record.invalid?'기록 확인 필요':got?'🏆 획득':active?'시험 진행 중':'미획득',cls:got?'summary-meta trophy-earned':'summary-meta'};
    const item=panel('major-exam:grade3-unit'+id,'topic-panel major-exam-panel',id+'단원 종합시험',meta,openState);
    const content=item.body;
    if(record.invalid)content.append(el('p','record-note','시험 기록을 읽을 수 없습니다.'));
    else{
      const grid=el('div','topic-metrics');
      grid.append(metric('최고점',d?.attempts?M.percent(d.bestCorrect,M.bestSize?.(d))+'점':'—'),metric('최근 점수',d?.attempts?M.percent(d.lastCorrect,M.lastSize?.(d))+'점':'—'),metric('응시 횟수',format(d?.attempts||0)+'회'));
      content.append(grid);
      const n=M.prerequisites().filter(Boolean).length;
      content.append(el('p','record-note',active?'시험 진행 중 · '+d.active.answers.filter(a=>a!==null).length+'/'+d.active.questions.length+'문항 응답':n===required?'응시 가능 · '+total+'문항':'소단원 트로피 '+n+'/'+required+'개 · '+required+'개 획득 시 응시 가능'));
    }
    const a=el('a','progress-link',active?'이어서 응시':'종합시험 보기');a.href='learn/'+entry.unit[2]+'?v='+(entry.id===2?'25':'24');a.setAttribute('aria-label',entry.unit[1]+' '+a.textContent);content.append(a);
    return item.details;
  }
  function render(){
    const list=$('unit-list');
    const openState=new Map(Array.from(list.querySelectorAll('details[data-panel-id]'),node=>[node.dataset.panelId,node.open]));
    list.replaceChildren();
    const records=new Map();let recorded=0,invalid=0;
    for(const unit of units){
      try{const r=read(unit);if(r.value)recorded++;records.set(unit[0],{...r,invalid:false})}
      catch{records.set(unit[0],{value:null,invalid:true});invalid++}
    }
    const majorRecords=new Map();
    for(const entry of majorExams){
      try{majorRecords.set(entry.id,{value:readKey(entry.unit,entry.model.KEY),invalid:false})}
      catch{majorRecords.set(entry.id,{value:null,invalid:true});invalid++}
    }
    $('major-trophy-total').textContent=majorExams.filter(entry=>entry.model.earned(majorRecords.get(entry.id).value)).length+' / '+majorExams.length+'개';
    const eligible=units.filter(u=>u[4]),got=eligible.filter(u=>earned(u,records.get(u[0]).value)).length;
    $('trophy-total').textContent=got+' / '+eligible.length+'개';
    $('unit-count').textContent=recorded+' / '+units.length+'개';
    const firstGrade=curriculum.find(g=>gradeUnits(g).length)?.grade;
    for(const grade of curriculum){
      const group=gradeUnits(grade);
      if(!group.length){list.append(pending('중학교 '+grade.grade+'학년'));continue}
      const g=panel('grade:'+grade.grade,'grade-panel','중학교 '+grade.grade+'학년',groupInfo(group,records),openState,grade.grade===firstGrade);
      const firstSemester=grade.semesters.find(s=>semesterUnits(s).length)?.semester;
      for(const semester of grade.semesters){
        const su=semesterUnits(semester),id='grade:'+grade.grade+':semester:'+semester.semester;
        if(!semester.groups.length){g.body.append(pending(semester.semester+'학기'));continue}
        const sm=panel(id,'semester-panel',semester.semester+'학기',groupInfo(su,records),openState,semester.semester===firstSemester);
        for(const major of semester.groups){
          if(!major.units.length){sm.body.append(pending(major.title));continue}
          const m=panel(id+':unit:'+major.id,'major-panel',major.title,groupInfo(major.units,records),openState);
          for(const unit of major.units)m.body.append(topicPanel(unit,records.get(unit[0]),openState));
          if(grade.grade===3){const entry=majorExams.find(e=>e.id===major.id);if(entry)m.body.append(majorExamPanel(majorRecords.get(entry.id),openState,entry));}
          sm.body.append(m.details);
        }
        g.body.append(sm.details);
      }
      list.append(g.details);
    }
    $('backup').disabled=(recorded===0&&![...majorRecords.values()].some(r=>r.value))||invalid>0;
    if(invalid)message('일부 기록을 읽을 수 없습니다. 기존 기록을 보호하기 위해 백업을 중지했습니다.');
  }
  function snapshot(){
    const records={};
    for(const unit of backupUnits)for(const key of keys(unit)){const value=readKey(unit,key);if(value!==null){
      records[key]=value;
    }}
    if(!Object.keys(records).length)throw Error('백업할 학습 기록이 없습니다.');
    return {format:FORMAT,version:VERSION,createdAt:new Date().toISOString(),records};
  }
  function download(){
    try{
      const json=JSON.stringify(snapshot()),blob=new Blob([json],{type:'application/json'});
      if(blob.size>LIMIT)throw Error('백업 파일이 너무 큽니다.');
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      const d=new Date(),date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('');
      a.href=url;a.download='수학의정도_학습현황_'+date+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
      message('백업 파일을 다운로드했습니다. 다른 기기에서 이 파일을 선택해 복원할 수 있습니다.');
    } catch(e){message(e.message||'백업 파일을 만들 수 없습니다.')}
  }
  function validate(file){
    if(!obj(file)||file.format!==FORMAT||file.version!==VERSION||!obj(file.records)||typeof file.createdAt!=='string'||!Number.isFinite(Date.parse(file.createdAt)))throw Error('수학의 정도에서 만든 전체 학습현황 백업 파일을 선택해 주세요.');
    const entries=Object.entries(file.records);
    if(!entries.length||entries.length>registry.size)throw Error('백업에 복원할 학습 기록이 없습니다.');
    for(const [key,value] of entries){const unit=registry.get(key);if(!unit||!valid(unit,value,key))throw Error('백업 파일의 기록 형식이 잘못되었거나 지원하지 않습니다.')}
    return entries;
  }
  function restoreUnits(entries){return [...new Set(entries.map(([key])=>registry.get(key)))];}
  function clearPreview(){staged=null;$('preview').hidden=true;$('preview-list').replaceChildren();$('file').value=''}
  async function select(){
    const f=$('file').files?.[0];if(!f)return;
    clearPreview();
    try{
      if(f.size>LIMIT)throw Error('백업 파일이 너무 큽니다.');
      const payload=JSON.parse(await f.text()),entries=validate(payload);staged=entries;
      const affected=restoreUnits(entries);
      $('preview-info').textContent=affected.length+'개 학습 기록 · 백업 날짜 '+new Date(payload.createdAt).toLocaleString('ko-KR');
      for(const unit of affected){const li=document.createElement('li');li.textContent=unit[1]+(keys(unit).some(key=>localStorage.getItem(key)!==null)?' (현재 기록 교체)':' (새 기록)');$('preview-list').append(li)}
      $('preview').hidden=false;message('복원할 기록을 확인해 주세요. 아직 현재 기록은 변경되지 않았습니다.');
      $('restore').focus();
    }catch(e){clearPreview();message(e instanceof SyntaxError?'파일을 읽을 수 없습니다. 올바른 JSON 백업 파일을 선택해 주세요.':e.message||'백업 파일을 확인할 수 없습니다.')}
  }
  function restore(){
    if(!staged)return;
    const old=new Map(),changed=[],affected=restoreUnits(staged),incoming=new Map(staged);
    try{
      for(const unit of affected)for(const key of keys(unit))old.set(key,localStorage.getItem(key));
      // Restore all known keys of the selected logical units, including removal of keys
      // absent from their backup. Other units are never changed.
      for(const key of old.keys()){if(incoming.has(key))localStorage.setItem(key,JSON.stringify(incoming.get(key)));else localStorage.removeItem(key);changed.push(key)}
      localStorage.setItem(SIGNAL,JSON.stringify({keys:changed,at:Date.now()}));
    }catch(e){
      let rollback=true;for(const key of changed){try{const previous=old.get(key);if(previous===null)localStorage.removeItem(key);else localStorage.setItem(key,previous)}catch{rollback=false}}
      message(rollback?'저장 공간 부족 또는 브라우저 제한으로 복원하지 못했습니다. 기존 기록은 유지했습니다.':'복원이 중단되었습니다. 백업 파일을 보관하고 저장 공간을 확인한 뒤 다시 시도하세요.');return;
    }
    const n=affected.length;clearPreview();render();message(n+'개 학습 기록을 복원했습니다. 학습하기 또는 종합시험을 눌러 이어서 공부하세요.');
  }
  $('backup').addEventListener('click',download);
  $('upload').addEventListener('click',()=>$('file').click());
  $('file').addEventListener('change',select);
  $('restore').addEventListener('click',restore);
  $('cancel').addEventListener('click',()=>{clearPreview();message('복원을 취소했습니다. 현재 기록은 그대로입니다.')});
  window.addEventListener('storage',()=>{if(!staged)render()});
  window.addEventListener('pageshow',()=>{if(!staged)render()});
  try{localStorage.getItem(SIGNAL);render()}catch{$('backup').disabled=true;$('upload').disabled=true;message('이 브라우저에서는 저장소를 사용할 수 없습니다. 일반 브라우저 창에서 다시 열어 주세요.')}
})();
