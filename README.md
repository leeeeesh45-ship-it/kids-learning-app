# 토닥토닥 한글·숫자 놀이터

인지장애가 있는 초등 학생을 위한 태블릿(갤럭시탭 A11+ 16:10 가로) 학습 프로그램입니다.
광고·유료·외부 로그인 없이 링크만 누르면 들어가고, 학습 기록은 각 기기 브라우저에 저장됩니다.

- `index.html` — 인트로 (국어 / 수학)
- `shared/` — 공통 틀 (테마, 소리, 기록·CSV, 교사용 메뉴, 인접 숫자 생성기)
- `math/` — 수학 6단원 메뉴, 1단원 수 세기, 2단원 수의 순서
- `korean/` — 국어 메뉴 (준비 중)
- `PLAN.md` / `QA.md` — 진행 현황과 검수 기록

교사용 메뉴: 화면 오른쪽 아래 ⚙️를 2초 길게 누르기

## 🔒 디자인 고정 규칙 (DESIGN LOCK)

확정된 **종이 콜라주 테마**는 사용자(이세흠)의 승인 없이 변경하지 않는다.

- **수정 금지**: `index.html`, `assets/todaktodak-intro.png`, `assets/todaktodak-bg.png`, `assets/paper-*.png`(5종 스티커: 딸기·꽃·나비·구름·해님), `shared/style.css`의 배경·`Jua` 글꼴·흰색 두꺼운 테두리·그림자·색상 토큰.
- **새 단원(국어 등)을 추가할 때**: 반드시 기존 `shared/style.css`·`shared/app.js`·`assets/todaktodak-bg.png`·`shared/strawberry.js`(5종 무작위 대상물)를 그대로 재사용하고, 평면 CSS 배경/도형으로 덮어쓰지 않는다.
- **디자인 변경이 필요하면** 반드시 사용자(이세흠)에게 먼저 승인받는다. 자세한 내용은 `PLAN.md`의 DESIGN LOCK 섹션 참고.
