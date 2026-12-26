'use strict';
window.Grade3Plan=Object.freeze({
  'grade3-2-1': Object.freeze([1,2,7]),
  'grade3-2-2': Object.freeze([1,2,3,5,6]),
  'grade3-2-3': Object.freeze([1,2,3,4]),
  'grade3-2-4': Object.freeze([1,2,4,6]),
  'grade3-2-5': Object.freeze([1,2,3,4,5]),
  'grade3-2-6': Object.freeze([1,2,4,5,8]),
  'grade3-2-7': Object.freeze([1,2,3,4,5]),
  'grade3-2-8': Object.freeze([1,2,3,5]),
  'grade3-2-9': Object.freeze([1,2,3,4,5]),
  'grade3-3-1': Object.freeze([1,2,3,4,5,6,7]),
  'grade3-3-2': Object.freeze([1,2,3,4,5,6,7,8,15]),
  'grade3-3-3': Object.freeze([1,2,3,4,5,6,7,12]),
  'grade3-3-4': Object.freeze([1,2,3,4,5,6]),
  'grade3-3-5': Object.freeze([1,2,3,4,5])
});
// Render saved and new prompts consistently without changing a notebook key.
window.lessonWording=s=>{
 const tag=' (정답 조합을 선택하세요.)';
 if(s.endsWith(tag)){
  const v=s.slice(0,-tag.length);
  if(v.startsWith('이차방정식인 것'))return '두 식이 모두 이차방정식인 보기를 고르세요.';
  if(v.startsWith('중근을 갖는'))return '두 이차방정식이 모두 중근을 갖는 보기를 고르세요.';
  if(v.startsWith('A와 B의 곱'))return '세 경우 모두 A와 B의 곱이 0인 보기를 고르세요.';
  if(v.startsWith('−3 ≤'))return '−3 이상 3 이하의 정수 중 이 방정식의 해를 모두 모은 보기를 고르세요.';
  if(v.startsWith('등식이 모든 x'))return '등식이 모든 x에 대해 성립하는 두 쌍의 (A, B)를 묶은 보기를 고르세요.';
  if(v.startsWith('인수분해가 잘못된'))return '인수분해가 잘못된 식만 모두 모은 보기를 고르세요.';
  if(v.includes('인수'))return '다음 다항식의 인수만 모두 모은 보기를 고르세요.';
  return v.replace('모두 고르세요.', '모두 모은 보기를 고르세요.');
 }
 return s.replace('다음 식에서 a, b, c의 값을 각각 구하시오.', '다음 식을 ax² + bx + c = 0과 비교하여 a, b, c의 값을 구하세요.')
  .replace(/다음 방정식이 x = (.+?)을\(를\) 중근으로 가질 때/, '다음 방정식의 중근이 x = $1일 때')
  .replace(/다음 다항식이 (.+?)을\(를\) 인수로 가질 때,/, '다음 다항식의 한 인수가 $1일 때,')
  .replace(/구하여라\.|구하시오\./g,'구하세요.').replace(/고르시오\./g,'고르세요.').replace(/전개하여라\./g,'전개하세요.').replace(/푸시오\./g,'푸세요.');
};
