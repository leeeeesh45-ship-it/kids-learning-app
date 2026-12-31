# 토닥토닥 한글·숫자 놀이터

인지장애가 있는 초등 학생을 위한 태블릿(갤럭시탭 A11+ 16:10 가로) 학습 프로그램입니다.
광고·유료·외부 로그인 없이 링크만 누르면 들어가고, 학습 기록은 각 기기 브라우저에 저장됩니다.

- `index.html` — 인트로 (국어 / 수학)
- `shared/` — 공통 틀 (테마, 소리, 기록·CSV, 교사용 메뉴, 인접 숫자 생성기, 음성 읽어주기 `TD.speak`)
- `shared/audio-map.js` — 국어 음성 사전(텍스트 → `assets/audio/kor/<hash>.mp3`)
- `assets/audio/kor/` — 밝은 선생님(`ko-kr-assistant-3`) MP3 음성 226개(약 1MB)
- `math/` — 수학 6단원 메뉴, 1~6단원(수 세기·수의 순서·모으기와 가르기·더하기/빼기·10이 되는 더하기)
- `korean/` — 국어 4단원 메뉴: 1 자모음 알기(`jamo.html`) · 2 글자 알기(`syllable.html`) · 3 낱말 놀이(`word.html`) · 4 문장 읽기(`sentence.html`)
- `PLAN.md` / `QA.md` — 진행 현황과 검수 기록

교사용 메뉴: 화면 오른쪽 아래 ⚙️를 2초 길게 누르기

## 📌 뮤즈 인수인계 메모 (2026-12-31)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `PLAN.md` 상단에도 있습니다)

- **시작 전 `git pull origin main` 필수** — 로컬에 남은 옛 사본으로 덮어쓰지 마세요(이미 원격 `main`에 반영·배포됨).
- **이번에 바뀐 파일**: `shared/app.js`(TD.speak MP3 우선 재생+폴백, 소리 끔 시 재생 정지) · `shared/audio-map.js`(신규, 238개 키) · `assets/audio/kor/*.mp3`(신규 226개, `ko-kr-assistant-3`) · `korean/jamo.html` · `korean/syllable.html` · `korean/word.html` · `korean/sentence.html` · `korean/index.html`(번호 배지 테두리·그림자) · 모든 HTML의 `shared/app.js?v=20261231a` 캐시 쿼리 통일(`index.html`, `math/*.html`은 쿼리만 변경).
- **새로 바뀐 규칙**
  1. 자음 이름은 표준 표기 **`지읒`** (`지읏` 금지). `korean/jamo.html`·`korean/syllable.html`.
  2. 조사는 받침 유무로 자동 선택 — `korean/syllable.html`의 `hasBatchim()`·`withJosa()`로 **`ㅅ과 ㅡ를`**(낱자 자음은 이름이 받침으로 끝나 `과`, 모음은 받침이 없어 `와/를`). 문구를 새로 만들 때도 이 헬퍼를 쓸 것.
  3. `korean/sentence.html` 문장은 **초등 1학년 국어 교과서식 12문장** — 조사(`에/를/가`)와 마침표(`.`)를 타일 끝까지 포함한 2타일 문장(예: `바다에` + `가요.`, 질문 `어디에 가요?`, 정답 `바다`). 낱말은 `word.html` 30개 범위.
  4. **`TD.speak(text)`**: `shared/audio-map.js`의 `ko-kr-assistant-3` MP3를 먼저 `Audio`로 재생하고, 맵에 없거나 재생 실패일 때만 `speechSynthesis`(ko-KR)로 폴백. 재생 전 이전 MP3/TTS는 즉시 중지. 새 텍스트를 넣을 때는 ⓐ `speech "<텍스트>" --voice ko-kr-assistant-3 --out assets/audio/kor/<hash>.mp3`로 생성 → ⓑ `shared/audio-map.js`에 `"텍스트": "assets/audio/kor/<hash>.mp3"` 한 줄 추가(경로는 사이트 루트 기준, 페이지 위치는 자동 판별) → ⓒ `audio-map.js?v=` 쿼리 숫자 올리기. 마침표 유무는 `TD.speak`가 자동 호환.
  5. **소리 OFF**(`TD.settings.soundOn === false`)면 `hear` 유형(소리 듣고 고르기) 대신 시각 유형으로 자동 전환: `jamo`→같은 글자 찾기(`same`), `syllable`→합치기(`combine`), `word`→글자 차례로 만들기(`build`, 만들 낱말 글자 표시·스피커 숨김). 페이지의 `syncSoundMode()`가 소리 토글을 감지해 문제를 다시 낸다.
  6. 오답 힌트는 질문(`#msg`)을 지우지 않고 아래 `#hint` 보조 안내로 4초간 보여 준다. 정답 시에는 효과음 뒤 650ms에 음성 **한 번만** 재생(중복 재생 금지).
  7. **기존 DESIGN LOCK 유지** — `index.html`(스크립트 캐시 쿼리만 변경), `assets/todaktodak-*.png`, `assets/paper-*.png`, `shared/style.css`, `math/*`(캐시 쿼리만 변경)의 디자인은 건드리지 않는다.

## 🔒 디자인 고정 규칙 (DESIGN LOCK)

확정된 **종이 콜라주 테마**는 사용자(이세흠)의 승인 없이 변경하지 않는다.

- **수정 금지**: `index.html`, `assets/todaktodak-intro.png`, `assets/todaktodak-bg.png`, `assets/paper-*.png`(5종 스티커: 딸기·꽃·나비·구름·해님), `shared/style.css`의 배경·`Jua` 글꼴·흰색 두꺼운 테두리·그림자·색상 토큰.
- **새 단원(국어 등)을 추가할 때**: 반드시 기존 `shared/style.css`·`shared/app.js`·`assets/todaktodak-bg.png`·`shared/strawberry.js`(5종 무작위 대상물)를 그대로 재사용하고, 평면 CSS 배경/도형으로 덮어쓰지 않는다.
- **디자인 변경이 필요하면** 반드시 사용자(이세흠)에게 먼저 승인받는다. 자세한 내용은 `PLAN.md`의 DESIGN LOCK 섹션 참고.

## 음성 안내

- 국어 4단원의 모든 소리는 `shared/audio-map.js`에 등록된 **밝은 선생님(`ko-kr-assistant-3`) MP3**(`assets/audio/kor/`)가 먼저 나오고, 없으면 태블릿 기본 TTS(`speechSynthesis`, ko-KR)로 넘어갑니다.
- 소리 버튼(🔊/🔇)을 끄면 음성이 멈추고, 듣기 문제는 글자·조합·만들기 같은 시각 문제로 바뀝니다.
- 음성 목록·용량 점검: `shared/audio-map.js` 238키(226개 MP3, 약 1.0MB) — 자음 이름 14 · 모음 소리 10 · 낱말 30 · 문장 타일 24 · 문장 12 · 합성 글자 130 · 낱말 낱자 추가 6 · 마침표 없는 문장 별칭 12.
