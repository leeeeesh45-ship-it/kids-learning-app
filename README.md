# 토닥토닥 한글·숫자 놀이터

인지장애가 있는 초등 학생을 위한 태블릿(갤럭시탭 A11+ 16:10 가로) 학습 프로그램입니다.
광고·유료·외부 로그인 없이 링크만 누르면 들어가고, 학습 기록은 각 기기 브라우저에 저장됩니다.

- `index.html` — 인트로 (국어 / 수학)
- `shared/` — 공통 틀 (테마, 소리, 기록·CSV, 교사용 메뉴, 인접 숫자 생성기, 음성 읽어주기 `TD.speak`)
- `shared/audio-map.js` — 국어 음성 사전(텍스트 → `assets/audio/kor/<hash>.mp3`) · 자모·이중모음 기호·마침표 없는 문장 별칭 포함 664키
- `assets/audio/kor/` — MP3 음성 557개(약 3.08MB): 차분한 선생님(`ko-kr-storyteller-9`) + 모음 21개만 `Kore`
- `math/` — 수학 6단원 메뉴, 1~6단원(수 세기·수의 순서·모으기와 가르기·더하기/빼기·10이 되는 더하기)
- `korean/` — 국어 6단원 메뉴: 1 자모음 알기(`jamo.html`) · 2 글자 알기(`syllable.html`) · 3 낱말 놀이(`word.html`) · 4 받침 글자(`batchim.html`) · 5 받침 낱말(`batchim-word.html`) · 6 문장 읽기(`sentence.html`) + 점선 따라쓰기(`trace.html`, 자음·모음·글자·숫자)
- `PLAN.md` / `QA.md` — 진행 현황과 검수 기록

교사용 메뉴: 화면 오른쪽 아래 ⚙️를 2초 길게 누르기

## 📌 뮤즈 인수인계 메모 (2026-12-31c · Kore 모음 21개·낱말 109개·문장 72개·자음 음가·타일 분할)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `README.md`에도 있습니다)

- **시작 전 `git pull origin main` 필수** — 로컬에 남은 옛 사본으로 덮어쓰지 마세요(원격 `main`에 반영·배포됨).
- **이번에 바뀐 파일**: `assets/audio/kor/*.mp3`(총 **557개**, 약 3.08MB) · `shared/audio-map.js`(**664키** = 실제 항목 557 + 별칭 107[자음 기호 14 · 모음 기호 10 · 이중모음 기호 11 · 마침표 없는 문장 72], `TD_AUDIO_VOICE`·`TD_AUDIO_VOWEL_VOICE`·`TD_AUDIO_VERSION` 포함) · `shared/app.js`(`?v=20261231c`, 주석) · `korean/word.html`(낱말 109·직전 10문제 방지·3글자 만들기) · `korean/sentence.html`(문장 72: 2어절 40+3어절 32·`RECENT_MAX=10`) · `korean/syllable.html`(자음 음가 `그~흐`, ㅇ 무음 배지) · 모든 HTML 캐시 쿼리 `?v=20261231c`(`index.html`, `math/*.html`은 쿼리만 변경). 스크립트: `work/kor_content.py`·`work/kor_tts_gen.py`·`work/kor_audio_map.py`·`work/kor_validate.py`·`work/vowel_kore.py`·`work/kor_split.py`.
- **목소리 규칙**: `TD_AUDIO_VOICE`는 전체 `ko-kr-storyteller-9`(차분한 선생님), **단 모음 21개(기본모음 10 `아~이` + 이중모음 11 `애·얘·에·예·와·왜·외·워·웨·위·의`)만 `Kore`**(단단하고 명료한 톤, `<글자>.` 마침표 표기 + `highpass=f=85` + `loudnorm` 2-pass, 공격적 silenceremove 없이 앞뒤 무음만 가볍게 정리). 사용자가 storyteller-9 모음의 바람 소리 때문에 직접 골랐다. 모음 21개는 `work/vowel_kore.py`(take = `tts-tmp/vowel-samples/kore-takes/<글자>-<n>.mp3`, `PICKS` 표)로 생성, 미리듣기 `downloads/vowel-voices-20261231/vowels-10-kore-preview.mp3`·`diphthongs-11-kore-preview.mp3`. `Kore` 목소리로 기본모음 10개 + 이중모음 11개 = 모음 총 21개 MP3 및 기호 별칭 모두 준비됨(다음 `이중모음 단원`/`jamo.html` 확장에서 바로 사용 가능).
- **기호 별칭**: `ㅏ~ㅣ`→`아~이`(10), `ㅐ·ㅒ·ㅔ·ㅖ·ㅘ·ㅙ·ㅚ·ㅝ·ㅞ·ㅟ·ㅢ`→`애·얘·에·예·와·왜·외·워·웨·위·의`(11), `ㄱ~ㅎ`→`기역~히읗`(14, `jamo.html` 자음 이름용). `의`는 원래 낱말 낱자 추가로 있던 것을 Kore 이중모음으로 통합.
- **낱말 놀이(`korean/word.html`)**: 받침 없는 2~3글자 낱말 **109개**(기존 30 + 새 79; 전부 프로그램으로 받침 0 확인). `RECENT_MAX=10`으로 직전 10문제 반복 방지(`recentWords`). 글자 차례로 만들기는 **2글자·3글자 모두** 출제: 슬롯 = 글자 수만큼, 보기 = 낱말 글자 전부 + 다른 글자 2개(5개일 때 `.choices.five`로 한 줄에 들어가게). 마지막 글자 규칙(글자 소리 → ~550ms 효과음 → ~1150ms 낱말) 유지.
- **문장 읽기(`korean/sentence.html`)**: 문장 **72개** = 기존 36(2어절) + 새 36(3어절 32 + 2어절 4) → 2어절 40·3어절 32. 조사(은/는/이/가/을/를/에/에서)와 마침표, 질문 1·정답 1·오답 2(중복 0), `RECENT_MAX=10`. 3타일도 한 줄에 들어가게 flex-wrap. 문장을 고치면 `work/kor_content.py`의 `SENTENCES`와 `sentence.html`의 `SENTENCES`를 **함께** 고치고 `kor_validate.py`로 대조(마지막 타일을 뺀 모든 어절 타일에 대해 조사 검사).
- **문장 타일 음원 = 어절 경계 분할 우선**: 각 문장 전체 raw(ko-kr-storyteller-9)에서 `work/kor_split.py`가 10ms dB 프레임으로 내부 무음 경계(≤-35dB, ≥0.03s, 최저 ≤-42dB)를 찾아 어절 수-1 개 조합이 음절 비율(마지막 어절 1.4배)·음절당 유성 길이(0.08~0.65s)에 맞고 유일하면 그 경계로 문장 소리를 잘라 타일 MP3로 저장(`source: "split"`, `split_from` 기록). 깨끗하지 않거나 애매하면 단독 생성 음성 폴백(`source: "standalone"`). 이번 결과: 문장 39개 split(75타일) / 33개는 폴백(스탠드얼론 타일 53개), 상세 `downloads/korean-qa-20261231c/tile-split-stats.json`·`kor-audio-manifest.json`.
- **글자 알기(`korean/syllable.html`)**: 자음 타일 소리는 이름(`기역`)이 아니라 **음가** `그·느·드·르·므·브·스·즈·츠·크·트·프·흐`(`CONSONANT_SOUNDS`, 합성 글자 130개 안의 `ㅇ+ㅡ`류 MP3 재사용 → 추가 생성 0). **초성 ㅇ은 무음**: 타일에 `소리 없음` 배지(`.tile.silent::after`), 누르면 소리 대신 안내 `ㅇ은 소리가 없어요`(파란 `#hint.info`). `jamo.html`은 자음 이름(`기역~히읗`) 그대로.
- **재생성 순서**: 텍스트 수정 → `python3 work/vowel_kore.py`(모음 미리듣기/리포트) → `python3 work/kor_tts_gen.py 0 N 6`(새 텍스트 raw 생성·트림·loudnorm; 전체 범위면 모음·분할·정리까지) → `python3 work/kor_audio_map.py` → `python3 work/kor_validate.py`(0오류 확인) → `?v=`·`TD_AUDIO_VERSION` 갱신 → push.
- **음성 주의**: 0.4초 미만 클립은 `ebur128` I값이 −70 LUFS로 찍히지만 실제 소리는 있고, loudnorm 2-pass 측정이 불가해 RMS −16 dBFS·피크 −1.5 dBFS 상한으로 폴백한다(`vowel_clear.rms_normalize`).
- **DESIGN LOCK 유지** — `index.html`(쿼리만), `assets/todaktodak-*.png`, `assets/paper-*.png`, `shared/style.css`, `math/*`(쿼리만) 변경 없음.

## 🔒 디자인 고정 규칙 (DESIGN LOCK)

확정된 **종이 콜라주 테마**는 사용자(이세흠)의 승인 없이 변경하지 않는다.

- **수정 금지**: `index.html`, `assets/todaktodak-intro.png`, `assets/todaktodak-bg.png`, `assets/paper-*.png`(5종 스티커: 딸기·꽃·나비·구름·해님), `shared/style.css`의 배경·`Jua` 글꼴·흰색 두꺼운 테두리·그림자·색상 토큰.
- **새 단원(국어 등)을 추가할 때**: 반드시 기존 `shared/style.css`·`shared/app.js`·`assets/todaktodak-bg.png`·`shared/strawberry.js`(5종 무작위 대상물)를 그대로 재사용하고, 평면 CSS 배경/도형으로 덮어쓰지 않는다.
- **디자인 변경이 필요하면** 반드시 사용자(이세흠)에게 먼저 승인받는다. 자세한 내용은 `PLAN.md`의 DESIGN LOCK 섹션 참고.

## 음성 안내

- 국어 6단원의 모든 소리는 `shared/audio-map.js`에 등록된 MP3(`assets/audio/kor/`)가 먼저 나오고, 없으면 태블릿 기본 TTS(`speechSynthesis`, ko-KR)로 넘어갑니다. MP3 URL에는 `?v=20261231c`(=`TD_AUDIO_VERSION`)가 붙어 이전 목소리 캐시를 피합니다.
- 목소리: **전체 `ko-kr-storyteller-9`(차분한 선생님), 단 기본모음 10개(`아~이`)와 이중모음 11개(`애·얘·에·예·와·왜·외·워·웨·위·의`)는 명료도 때문에 `Kore`**(`TD_AUDIO_VOWEL_VOICE="Kore"`).
- 소리 버튼(🔊/🔇)을 끄면 음성이 멈추고, 듣기 문제는 글자·조합·만들기 같은 시각 문제로 바뀝니다.
- 음성 목록·용량: `shared/audio-map.js` **664키**(MP3 **557개**, 약 **3.08MB**) — 자음 이름 14 · 기본모음 10(Kore) · 이중모음 11(Kore) · 낱말 109 · 문장 타일 128(분할 75·단독 53) · 문장 72 · 합성 글자 130 · 낱말 낱자 추가 24 · 문장 보기 낱말 59 + 별칭 107(자음 기호 14 · 모음 기호 10 · 이중모음 기호 11 · 마침표 없는 문장 72). 검증 기록은 `QA.md`의 「Kore 모음 21개 · 낱말 109개 · 문장 72개」 절, 생성 목록은 `downloads/korean-qa-20261231c/kor-audio-manifest.json`.
