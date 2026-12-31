# 토닥토닥 한글·숫자 놀이터

인지장애가 있는 초등 학생을 위한 태블릿(갤럭시탭 A11+ 16:10 가로) 학습 프로그램입니다.
광고·유료·외부 로그인 없이 링크만 누르면 들어가고, 학습 기록은 각 기기 브라우저에 저장됩니다.

- `index.html` — 인트로 (국어 / 수학)
- `shared/` — 공통 틀 (테마, 소리, 기록·CSV, 교사용 메뉴, 인접 숫자 생성기, 음성 읽어주기 `TD.speak`)
- `shared/audio-map.js` — 국어 음성 사전(텍스트 → `assets/audio/kor/<hash>.mp3`) · 자모 기호·마침표 없는 문장 별칭 포함 374키
- `assets/audio/kor/` — 차분한 선생님(`ko-kr-storyteller-9`) MP3 음성 314개(약 1.62MB)
- `math/` — 수학 6단원 메뉴, 1~6단원(수 세기·수의 순서·모으기와 가르기·더하기/빼기·10이 되는 더하기)
- `korean/` — 국어 4단원 메뉴: 1 자모음 알기(`jamo.html`) · 2 글자 알기(`syllable.html`) · 3 낱말 놀이(`word.html`) · 4 문장 읽기(`sentence.html`)
- `PLAN.md` / `QA.md` — 진행 현황과 검수 기록

교사용 메뉴: 화면 오른쪽 아래 ⚙️를 2초 길게 누르기

## 📌 뮤즈 인수인계 메모 (2026-12-31 · 차분한 선생님·문장 36개)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `PLAN.md` 상단에도 있습니다)

- **시작 전 `git pull origin main` 필수** — 로컬에 남은 옛 사본으로 덮어쓰지 마세요(이미 원격 `main`에 반영·배포됨).
- **이번에 바뀐 파일**: `assets/audio/kor/*.mp3`(밝은 선생님 226개를 전부 걷어내고 차분한 선생님 `ko-kr-storyteller-9` 314개로 교체, 약 1.62MB) · `shared/audio-map.js`(374키 = 실제 항목 314 + 자모 기호 별칭 24 + 마침표 없는 문장 별칭 36, `TD_AUDIO_VOICE`·`TD_AUDIO_VERSION` 포함) · `shared/app.js`(TD.speak MP3 URL에 `?v=20261231b` 부착) · `korean/word.html`(글자 만들기 마지막 글자 소리 순서·타이머 정리) · `korean/sentence.html`(문장 36개·직전 5문제 겹침 방지) · 모든 HTML의 `app.js`·`audio-map.js?v=20261231b` 캐시 쿼리 통일(`index.html`, `math/*.html`은 쿼리만 변경).
- **새로 바뀐 규칙 / 꼭 지킬 것**
  1. **목소리는 차분한 선생님 `ko-kr-storyteller-9`** — 밝은 선생님(`ko-kr-assistant-3`) 파일은 남아 있지 않다. 새 음성은 `work/kor_content.py`의 텍스트 목록에 추가 → `python3 work/kor_tts_gen.py`(차분한 선생님으로 생성, 무음 트림 + loudnorm 2-pass `I=-16:TP=-1.5`) → `python3 work/kor_audio_map.py`(audio-map 재생성) → `python3 work/kor_validate.py`(누락 0 검증) → 캐시 쿼리(`?v=`)와 `TD_AUDIO_VERSION` 올리기.
  2. **모음·자음 기호 별칭** — `shared/audio-map.js`에 `"ㅏ"→아.mp3 … "ㅣ"→이.mp3`(10개), `"ㄱ"→기역.mp3 … "ㅎ"→히읗.mp3`(14개) 별칭이 있다. `jamo.html`·`syllable.html`은 이미 `아~이`·`기역~히읗`으로 `TD.speak`를 부르므로, 기호를 넘겨도 같은 MP3가 난다.
  3. **`korean/word.html` 글자 차례로 만들기 마지막 글자** — 맞히면 즉시 `TD.speak(ch)` → `~550ms` 뒤 `TD.playSound("correct")` → `~1150ms` 뒤 `TD.speak(word)`. 예약 타이머는 `after()`/`clearSoundTimers()`로 관리하고 `newProblem()`에서 모두 취소(+`TD.stopSpeak()`)한다. 듣기 유형 정답은 기존대로 효과음 → 650ms 뒤 낱말 한 번.
  4. **`korean/sentence.html` 문장은 36개** — 초등 1학년 교과서식 2타일 문장(조사+마침표), 질문 1·정답 1·오답 2(중복 0). 소재: 바다·동물(기존 12) + 날씨·가족·친구·음식·교실·놀이·자연·탈것·몸·감정(새 24). `pickSentence()`가 직전 5문제(`RECENT_MAX=5`, `recentIdx`)와 겹치지 않게 뽑는다. 문장을 고치면 `work/kor_content.py`와 `sentence.html`의 `SENTENCES`를 **함께** 고치고 `kor_validate.py`로 대조할 것.
  5. **`TD.speak(text)`**: `shared/audio-map.js`의 `ko-kr-storyteller-9` MP3를 `new Audio(경로 + "?v=" + TD_AUDIO_VERSION)`로 먼저 재생하고, 맵에 없거나 재생 실패일 때만 `speechSynthesis`(ko-KR)로 폴백. 재생 전 이전 MP3/TTS는 즉시 중지. 마침표 유무는 자동 호환.
  6. 자음 이름 표준 표기 **`지읒`**, 받침 조사 헬퍼 `hasBatchim()`·`withJosa()`(`ㅅ과 ㅡ를`), 소리 OFF 시 시각 유형 자동 전환(`syncSoundMode`), 오답 힌트 `#hint` 4초·질문 유지 — 이전 규칙 그대로.
  7. **기존 DESIGN LOCK 유지** — `index.html`(스크립트 캐시 쿼리만 변경), `assets/todaktodak-*.png`, `assets/paper-*.png`, `shared/style.css`, `math/*`(캐시 쿼리만 변경)의 디자인·로직은 건드리지 않는다(이번에도 `app.js`만 공통 스크립트 수정).
  8. 음성 주의: 0.4초 미만의 짧은 파일은 `ebur128` 측정기가 −70 LUFS로 표시하지만(측정 블록 하한), 실제로는 소리가 들어 있다(`volumedetect` 평균 −14~−16 dB).

## 🔒 디자인 고정 규칙 (DESIGN LOCK)

확정된 **종이 콜라주 테마**는 사용자(이세흠)의 승인 없이 변경하지 않는다.

- **수정 금지**: `index.html`, `assets/todaktodak-intro.png`, `assets/todaktodak-bg.png`, `assets/paper-*.png`(5종 스티커: 딸기·꽃·나비·구름·해님), `shared/style.css`의 배경·`Jua` 글꼴·흰색 두꺼운 테두리·그림자·색상 토큰.
- **새 단원(국어 등)을 추가할 때**: 반드시 기존 `shared/style.css`·`shared/app.js`·`assets/todaktodak-bg.png`·`shared/strawberry.js`(5종 무작위 대상물)를 그대로 재사용하고, 평면 CSS 배경/도형으로 덮어쓰지 않는다.
- **디자인 변경이 필요하면** 반드시 사용자(이세흠)에게 먼저 승인받는다. 자세한 내용은 `PLAN.md`의 DESIGN LOCK 섹션 참고.

## 음성 안내

- 국어 4단원의 모든 소리는 `shared/audio-map.js`에 등록된 **차분한 선생님(`ko-kr-storyteller-9`) MP3**(`assets/audio/kor/`)가 먼저 나오고, 없으면 태블릿 기본 TTS(`speechSynthesis`, ko-KR)로 넘어갑니다. MP3 URL에는 `?v=20261231b`(=`TD_AUDIO_VERSION`)가 붙어 이전 목소리 캐시를 피합니다.
- 소리 버튼(🔊/🔇)을 끄면 음성이 멈추고, 듣기 문제는 글자·조합·만들기 같은 시각 문제로 바뀝니다.
- 음성 목록·용량: `shared/audio-map.js` **374키**(MP3 **314개**, 약 **1.62MB**) — 자음 이름 14 · 모음 소리 10 · 낱말 30 · 문장 타일 66 · 문장 36 · 합성 글자 130 · 낱말 낱자 추가 6 · 문장 보기 낱말 22 + 별칭 60(자음 기호 14 `ㄱ~ㅎ` · 모음 기호 10 `ㅏ~ㅣ` · 마침표 없는 문장 36). 검증 기록은 `QA.md`의 「차분한 선생님 음성 314개 · 문장 36개」 절, 생성 목록은 `downloads/korean-qa-20261231b/kor-audio-manifest.json`.
