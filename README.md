# 수학의 정도(正道) | MATHKONI

반복의 끝에는 실력이 있다.

기초 개념 이해와 반복, 숙달, 성취 중심의 수학 학습 사이트입니다.

## 파일
- `index.html`: 홈페이지
- `style.css`: 공통 스타일
- `grade3.html`: 중학교 3학년 단원 페이지 (2022 개정 교육과정)
- `grade3.css`: 단원 페이지 전용 스타일
- `logo.png`: 투명 배경 로고
- `learn/`: 추후 개별 학습 도구(HTML) 배치 예정

GitHub Pages에서 `main` 브랜치의 루트(/)를 배포하도록 설정합니다.
현재 홈페이지와 중학교 3학년(2022 개정 교육과정) 단원 목록을 공개하며, 학습 도구를 추후 추가합니다. 학생 개인정보와 학습 기록을 공개 저장소에 넣지 않습니다.

## 사용 서체
- 강원교육모두체 Light·Bold (강원특별자치도교육청 × 헤움디자인)
- [공식 서체 및 이용 안내](https://www.gwe.go.kr/main/content.do?key=m2307211207715)
- [웹폰트 출처](https://github.com/fonts-archive/GangwonEduModu)
- 웹 사용 가능, 서체 자체의 유료 양도 및 판매 금지. 폰트 파일은 홈페이지 렌더링을 위해 자체 호스팅합니다.

## 중3 학습 도구 추가 방법
1. 자체 제작한 HTML을 `learn/`에 저장합니다.
2. `grade3.html`에서 해당 `data-topic` 값을 찾고, 해당 항목 내에 `<a class="topic-link" href="learn/파일명.html">학습하기 →</a>`를 추가합니다. 아직 연결할 학습 도구가 없는 주제는 일반 텍스트로 유지합니다.
3. main 브랜치에 커밋하면 GitHub Pages에서 자동 배포됩니다.
