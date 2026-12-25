# 수학의 정도(正道) | MATHKONI

반복의 끝에는 실력이 있다.

기초 개념 이해와 반복, 숙달, 성취 중심의 수학 학습 사이트입니다.

## 파일
- `index.html`: 홈페이지
- `style.css`: 공통 스타일
- `grade3.html`: 중학교 3학년 단원 페이지 (2022 개정 교육과정, 2027학년도 적용)
- `grade3.css`: 단원 페이지 전용 스타일
- `logo.png`: 투명 배경 로고
- `learn/`: 개별 학습 도구(HTML)
  - `learn/sqrt-meaning.html`: 중3 실수와 그 계산 — 제곱근의 뜻과 표현

GitHub Pages에서 `main` 브랜치의 루트(/)를 배포하도록 설정합니다.
현재 홈페이지와 중학교 3학년(2022 개정 교육과정, 2027학년도 적용) 단원 목록 및 제곱근의 뜻과 표현 도구를 공개하며, 나머지 학습 도구를 순차적으로 추가합니다. 학생 개인정보와 학습 기록을 공개 저장소에 넣지 않습니다.

## 사용 서체
- 강원교육모두체 Light·Bold (강원특별자치도교육청 × 헤움디자인)
- [공식 서체 및 이용 안내](https://www.gwe.go.kr/main/content.do?key=m2307211207715)
- [웹폰트 출처](https://github.com/fonts-archive/GangwonEduModu)
- 웹 사용 가능, 서체 자체의 유료 양도 및 판매 금지. 폰트 파일은 홈페이지 렌더링을 위해 자체 호스팅합니다.

## 중3 학습 도구 추가 방법
1. 자체 제작한 HTML을 `learn/`에 저장합니다.
2. `grade3.html`에서 해당 `data-topic` 값을 찾고, 해당 항목 내에 `<a class="topic-link" href="learn/파일명.html">학습하기 →</a>`를 추가합니다. 아직 연결할 학습 도구가 없는 주제는 일반 텍스트로 유지합니다.
3. main 브랜치에 커밋하면 GitHub Pages에서 자동 배포됩니다.

## 배포 버전 관리
- 홈페이지 및 학년 페이지의 내부 이동 URL과 CSS에 동일한 배포 버전 문자열을 사용합니다. 수정본 배포 시 두 HTML의 버전 문자열을 함께 변경합니다.
- 공개 주소에 버전 쿼리를 포함하면 이전에 저장된 HTML과 CSS의 캐시 사용을 줄일 수 있습니다. GitHub Pages의 기존 URL 자체에 남은 캐시는 브라우저 새로고침 또는 일정 시간 후 만료됩니다.
- 중3 이차함수의 최댓값과 최솟값은 정의역이 실수 전체인 경우에 한하여 학습 도구를 제작합니다.

- 첫 학습 도구는 `g3-u1-t1`에 연결되어 있습니다. 저장 키 `math_step_sqrt_v1`은 그대로 유지하며, 학생별 기록은 각 브라우저의 로컬 저장소에서만 관리합니다. 다른 학습 도구의 저장 키는 별도로 관리합니다.


### 공통 서체 (r5)
- 제목·버튼: 강원교육튼튼체, 본문·소단원: 강원교육현옥샘체. `typography.css`로 통일.
- 웹폰트는 저장소에 직접 보관하며 외부 CDN이 없어도 로드됩니다. 강원특별자치도교육청 × 헤움디자인. [공식 라이선스](https://open.gwe.go.kr/main/content.do?key=bTIzMDcyMTEyMDc3MTU%3D) — 웹 사용 허용, 서체 자체 유료 판매 금지.
- WOFF2 출처: [튼튼체](https://github.com/fonts-archive/GangwonEduPower), [현옥샘체](https://github.com/sweetherofonts/fontshero_pack2/tree/main/gangwoneduhyeonokt_otfmediuma).
- 향후 새 학습 도구는 기존 스타일 다음에 `../typography.css`를 연결하고 body에 `math-tool` 클래스를 추가합니다. 수식 렌더링과 저장 키는 유지합니다.


### 공통 서체 및 학습 도구 안내 (r6)
- 학습 도구 메뉴와 학습 도구 살펴보기는 학년 선택 페이지 `learning.html`로 연결합니다. 로고는 홈페이지로, 학습 도구의 단원 목록 링크는 해당 단원으로 이동합니다.
- 큰 제목: 강원교육튼튼체. 소단원과 짧은 학습 소개: 강원교육현옥샘체(표시 크기 135%). 학습 안내, 긴 해설, 메뉴, 버튼: Pretendard Regular 및 강조 굵기. 수식 글꼴 유지.
- Pretendard Regular는 [공식 GitHub](https://github.com/orioncactus/pretendard)에서 배포한 WOFF2이며 SIL Open Font License 1.1은 `Pretendard-LICENSE.txt`에 포함합니다.
- 공통 CSS 링크 `typography.css?v=20261225-r6`로 버전을 맞춥니다. 신규 학습 도구는 body에 `math-tool` 클래스를 붙이고 링크를 `../typography.css?v=20261225-r6`로 연결합니다. 기존 학생 기록 및 학습 로직에는 변화가 없습니다.


### 실수와 그 계산 (r7)
- `learn/sqrt-properties.html`: 중3 1학기 — 제곱근의 성질과 대소 관계 (`g3-u1-t2`).
- 공통 서체는 r6 그대로 사용하고 페이지 및 내부 링크는 r7로 갱신했습니다.
- 별도 로컬 저장 키 `math_step_sqrt_properties_v1`: 제곱근의 뜻과 표현 도구와 기록이 서로 충돌하지 않습니다.

### 실수와 그 계산 (r8)
- `learn/irrational-real.html`: 중3 1학기 — 무리수와 실수 (`g3-u1-t3`).
- 공통 서체 r6 유지, 페이지 및 내부 링크 r8.
- 로컬 저장 키 `math_step_irrational_real_v1` 유지: 앞선 두 학습 도구와 별도로 저장됩니다.

### 교육 철학 (r9)
- `philosophy.html`: 교육철학 전문 전용 페이지. 기존 공통 헤더·서체 유지, 긴 글에 적합한 본문 폭·줄간격 및 모바일 스타일(`philosophy.css`).
- 홈페이지 교육철학 요약에서 전문으로 이동하며 전체 페이지 상단의 교육 철학 메뉴를 전용 페이지에 연결했습니다.

### 실수와 그 계산 (r10)
- Ⅰ단원 소단원 1~7 전부 연결. 4는 제곱근의 곱셈, 5는 제곱근의 나눗셈(분모의 유리화 포함), 6은 제곱근의 덧셈과 뺄셈, 7은 실수의 대소 관계.
- 각 학습 도구의 기존 문제 생성·채점·저장 키를 유지하고 메뉴, 공통 서체와 단원 목록 복귀 링크를 적용합니다.
