# PLAN — 토닥토닥 한글·숫자 놀이터 진행 현황

- 기준 설계서: `PROMPT.md`
- 결정 기록: `DECISIONS.md`
- 검수/오류 목록: `QA.md`

## 🔒 디자인 고정 규칙 (DESIGN LOCK)

> 확정된 **종이 콜라주 테마**(자잘한 구김지 배경 · `Jua` 둥근 글꼴 · 흰색 두꺼운 오린 종이 테두리 · 부드러운 층 그림자 · 5종 종이 스티커)는 사용자(이세흠)의 승인 없이 바꾸지 않는다. (2026-12-30 확정)

- **수정 금지 파일·요소**
  - `index.html` (인트로 화면) 및 `assets/todaktodak-intro.png`
  - `assets/todaktodak-bg.png` (하위 페이지 구김지 배경 이미지)
  - `assets/paper-*.png` (5종 스티커: `paper-strawberry`·`paper-flower`·`paper-butterfly`·`paper-cloud`·`paper-sun`)
  - `shared/style.css`의 배경 · `Jua` 글꼴 · 흰색 두꺼운 테두리(최소 3~4px `#ffffff`) · 그림자 · 색상 토큰(크림 종이 `#fffdf6` 등)
- **새 단원(국어 등)을 추가할 때**: 기존 `shared/style.css` · `shared/app.js` · `assets/todaktodak-bg.png` · `shared/strawberry.js`(5종 무작위 대상물: 딸기·꽃·나비·구름·해님)를 그대로 재사용한다. 평면 CSS 배경/도형(`linear-gradient` 하늘·잔디, `.scenery` 등)으로 덮어쓰지 않는다.
- **디자인 변경이 필요하면** 반드시 사용자(이세흠)에게 먼저 승인받는다.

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

## 다음 할 일 (1줄)
점선 따라쓰기 도구 (수학 6단원·국어 6단원 완료 · 2026-12-31 받침 글자·받침 낱말 단원 추가, 기존 음성 키만 사용)

## 체크리스트

### 0단계: 기획 · 시안
- [x] 앱 제목 확정 (`토닥토닥 한글·숫자 놀이터`)
- [x] 최종 제작 프롬프트 확정 (`PROMPT.md`)
- [x] 확정 인트로 이미지 시안 (`downloads/todaktodak-intro.png`)
- [x] 기존 카테고리 시안 (`downloads/playground-korean.png`, `downloads/playground-math-fixed.png`)
- [x] 16:10 가르기 미니앱 프로토타입 (`mini-apps/math-split-sample/index.html`)
- [ ] 수학 6단원(3×2) 메뉴 시안 이미지 (선택)

### 1단계: 공통 틀 (`shared/`)
- [x] 16:10 가로 화면 프레임 + 세로 회전 안내 오버레이
- [x] 종이 콜라주 테마 CSS/SVG(큰 글자·넓은 터치 영역 64px+·1회성 작은 피드백)
- [x] 사운드 켜기/끄기 (WebAudio)
- [x] `localStorage` 저장·불러오기(날짜·활동·범위·첫 시도 정답·재시도 횟수·학생명) + CSV 내보내기
- [x] 교사용 숨김 메뉴(모서리 2초 길게 누르기)
- [x] 인접 숫자 3개 생성기(정답 위치 왼쪽/가운데/오른쪽 랜덤, 연속 반복 방지, `0·1·2` / `9·10·11` 허용)
- [x] `[색연필] / [터치]` 전환 도구 및 캔버스 레이어(색 변경·되돌리기·전체 지우기)
- [ ] 점선 따라쓰기 도구(오인식 방지 + 교사 통과 버튼 옵션)

### 2단계: 연결 화면
- [x] `index.html` 인트로(`국어` / `수학` 클릭 버튼 + 교사용 메뉴)
- [x] `math/index.html` 수학 6단원 3×2 메뉴 + `처음으로`
- [x] `korean/index.html` 국어 6단원 메뉴(`자모음 알기` / `글자 알기` / `낱말 놀이` / `받침 글자` / `받침 낱말` / `문장 읽기`) — 2026-12-31 받침 2단원 삽입으로 3×2

### 3단계: 수학 6단원 제작
- [x] 1단원: 수 세기 (1~10 범위, 무작위 카드, 대상 수별 슬롯 묶음 배치, 그림 고정, 색연필/터치 전환)
- [x] 2단원: 수의 순서 (1~10 범위, 정순/역순, 빈칸 위치·개수 무작위)
- [x] 3단원: 모으기 · 가르기 (10 이하, `0` 미허용, 1단계 텐프레임 미사용, 교사 토글로 텐프레임 ON/OFF)
- [x] 4단원: 5 이하 더하기 · 빼기 (`+`, `-`, `=` 도입, 더하기/빼기/혼합 선택, 빼기 `0` 허용)
- [x] 5단원: 10 이하 더하기 · 빼기 (더하기/빼기/혼합 선택, 더하기 합 10 이하, 빼기 10 이하의 수에서 빼기 & `0` 허용)
- [x] 6단원: 10이 되는 더하기 (보수, 1~9 대상, 텐프레임 토글 연계)

### 4단계: 배포 및 현장 적용
- [x] GitHub Pages 등 정적 웹 호스팅 업로드 (kids-learning-app 공개 전환 + Pages 배포, 2026-12-30)
- [ ] 갤럭시탭 A11+ 4대 브라우저 1개 고정 + 홈 화면 바로가기 추가 + OS 자동회전 잠금
- [x] 국어 세부 단계 설계 및 제작 (2026-12-31 사용자 합의: 자모음 알기→글자 알기(받침 없는 글자)→낱말 놀이→문장 읽기, 누르면 태블릿 음성으로 소리)
- [x] 국어 4단원 검수 지적 일괄 수정 + 1학년 교과서 문장 12개 교체 + 밝은 선생님(`ko-kr-assistant-3`) MP3 음성 226개 사전 생성·`TD.speak` 연동 (2026-12-31, 커밋 `d970b7a` → 최종본은 `git log -1`)
- [x] 국어 4단원 사용자 피드백 4건: 차분한 선생님(`ko-kr-storyteller-9`) MP3 314개·`?v=20261231b` · `ㅏ~ㅣ`(및 `ㄱ~ㅎ`) 기호 별칭 24키 · `word.html` 마지막 글자 소리→효과음→낱말 순서 · `sentence.html` 문장 36개·직전 5문제 겹침 방지 (2026-12-31, 커밋 `401c671` → 최종본은 `git log -1`)

- 2026-12-30: 전체 종이 콜라주 테마 적용·배포 — 하위 페이지(`korean/index.html`·`math/index.html`·수학 1~6단원) 배경을 확정 배경 `assets/todaktodak-bg.png`(16:10)로 채우고 평면 `.scenery` 숨김, `Jua` 글꼴(Google Fonts) 적용, 크림 종이 `#fffdf6`·흰 두꺼운 테두리·층 그림자 토큰으로 모든 카드·문제판·선택지·접시·배지·다음 버튼·색연필 도구 바 정리. 대상물을 딸기 고정에서 **종이 스티커 5종(딸기·꽃·나비·구름·해님) 문제마다 무작위(연속 중복 금지)**로 교체(`shared/strawberry.js` `PAPER_ITEMS`·`pickPaperItem()`), 안내 문구도 대상물에 맞춰 `…가/이 몇 개일까요?` 등으로 자동 변경, 모든 대상물 `object-fit: contain`+윤곽 그림자. DESIGN LOCK을 `PLAN.md`·`README.md`·`shared/style.css` 상단에 명시. `index.html`·`assets/todaktodak-intro.png`는 변경 없음. 라이브 검증 중 `split.html` 대상물 변수 가림 오류 수정(`paperItem`), 진행 배지 가독성 보강, `split.html` 스티커 비율별 크기 보정.
- 2026-12-30: QA에서 찾은 UI 버그 4건 수정 — 수학 메뉴 4·5번 라벨 두 줄 정돈(`math/index.html`), 6단원·5단원 접시 개수 배지를 딸기 영역 밖(접시 왼쪽 칸)으로 옮겨 배지-딸기 겹침 0(`make10.html`·`addsub10.html`·`addsub5.html`), 1단원 색연필 모드에서 하단 도구 바 자리 확보 및 `지우기`/`되돌리기` 한 줄 처리·정답 도장 축소(`count.html`). 기능·로직·인트로 이미지는 그대로. 라이브 URL에서 4곳 재검증(겹침 0, 첫 딸기 클릭 정상), QA.md에 기록.
- 2026-12-30: `shared/` 공통 틀 + `index.html` 인트로 + `math/` 6단원 메뉴 + `korean/` 메뉴 자리 + `math/count.html` 1단원 수 세기 제작. 미완성 단원은 '준비 중' 표시. 배포(GitHub Pages)는 사용자 확인 후 별도 진행.
- 2026-12-30: `math/order.html` 2단원 수의 순서 제작. 교사용 메뉴에 수의 순서 범위(기본 1~10, 최소 4개 숫자 확보)와 정순/역순 선택 추가, 빈칸 1~3개 무작위(앞/중간/뒤, 가능하면 비인접)를 왼쪽부터 차례로 인접 숫자 3개 고르기로 채우기, 빈칸별 첫 시도/재시도 구분 기록. 수학 메뉴 2단원 연결. 배포는 사용자 확인 후 별도 진행.
- 2026-12-30: 인트로 확정 종이 콜라주 이미지 적용 커밋(f2b4789, 노랑이) 동기화 — 로컬 `index.html`을 원격 최신본으로 교체(수정 없음), `assets/todaktodak-intro.png`는 건드리지 않음. `math/split.html` 3단원 모으기·가르기 제작: 모으기/가르기 큰 버튼 전환, 딸기 끌어다 놓기(슬롯 스냅·겹침 없음·접시별 개수 배지), 0 미허용(양쪽 최소 1개 강제), 단계 순차 진행(담기 → 각 개수/전체 개수 인접 숫자 3개 고르기 → 확인 문장), 텐프레임 기본 OFF·교사 토글 ON 시에만 10칸 틀 표시, 교사용 메뉴에 모으기·가르기 최대 수(3~10) 설정 추가, 공통 스타일을 크림색 둥근 카드·부드러운 그림자·시스템 둥근 글꼴 스택으로 다듬어 인트로 분위기와 맞춤(1·2단원에도 적용). 수학 메뉴 3단원 연결.
- 2026-12-30: `math/addsub5.html` 4단원 5 이하 더하기·빼기 제작. `+`·`-`·`=` 기호 첫 도입, 교사용 메뉴에 더하기/빼기/혼합 모드 선택 추가(기본 혼합, 혼합 시 같은 연산 3연속 방지). 더하기는 색 구분한 두 접시(합 5 이하), 빼기는 전체 접시에서 빼는 만큼 흐리게+× 표시(결과 0 허용), 딸기 톡 눌러 세기 번호 배지, 식 `a＋b=?`/`a−b=?` 아래 표시 후 인접 숫자 3개 고르기, 정답 시 식 완성 확인. 기록은 더하기/빼기 구분+모드 기록. 수학 메뉴 4단원 연결.
- 2026-12-30: `math/make10.html` 6단원 10이 되는 더하기 제작. `a＋□=10` 짝꿍 수(보수) 1~9 대상, 같은 수 연속 반복 방지. 텐프레임 교사 토글(3단원과 공유, 기본 OFF) ON이면 10칸 틀에 주어진 수만큼 딸기를 채워 보여주고 빈칸을 톡 눌러 세기, OFF면 빨강 접시 딸기+빈 파랑 접시(?)로 제시. 식 `a＋?=10` 아래 표시 후 인접 숫자 3개 고르기(답 1~9, 보기 경계값 허용), 정답 시 빈칸/빈 접시가 채워져 10개 완성 확인. 기록은 식과 텐프레임 켜짐/꺼짐 구분. 수학 메뉴 6단원 연결.
- 2026-12-30: `math/addsub10.html` 5단원 10 이하 더하기·빼기 제작으로 수학 6단원 완성. 4단원과 같은 방식 확장(색 구분 두 접시 합 10 이하 / 전체 접시에서 빼는 만큼 흐리게+×, 결과 0 허용), 교사용 메뉴에 4단원과 별도인 더하기/빼기/혼합 모드 추가(기본 혼합, 같은 연산 3연속 방지), 딸기 최대 10개 2줄 배치. 수학 메뉴 5단원 연결(준비 중 전부 해제). 남은 것: 점선 따라쓰기 도구, 국어 세부 설계·제작, 갤럭시탭 4대 설정.
- 2026-12-30: 수학 5단원과 6단원 순서 맞바꿈 — 5단원 = `10 이하 더하기·빼기`(`math/addsub10.html`), 6단원 = `10이 되는 더하기`(`math/make10.html`). 파일명은 기존 링크 호환을 위해 그대로 유지. 수학 메뉴 카드 번호·아이콘·링크 순서, PLAN·QA의 단원 번호 표기 갱신.
- 2026-12-30: 모든 버튼·화면 이동 링크에 터치 반응 추가 — `shared/style.css`·`shared/app.js`: pointerdown 즉시 `.is-pressed` 눌림(translateY(.35cqw)·scale(.96)·그림자 납작·brightness(.97)), 75ms pop 효과음(TD.sound.playTap, 중복 재생 방지), 내부 `a[href]` 클릭 시 `열고 있어요...` 로딩 오버레이와 `pageshow`(뒤로 가기) 자동 해제, 인트로 hotspot 흰빛 하이라이트. 라이브 1920×945 검증·회귀 4건 없음, QA.md 기록.
- 2026-12-31: 국어 4단원 제작·배포. 원격 최신본(DESIGN LOCK·종이 콜라주 테마)에 맞춰 로컬 공통 파일을 동기화한 뒤, `shared/app.js`에 음성 읽어주기(TD.speak, 태블릿 기본 TTS ko-KR·오프라인·소리 토글 연동) 추가. `korean/jamo.html` 1단원 자모음 알기(소리 듣고 고르기/같은 글자 찾기 번갈아, 자음 14·모음 10), `korean/syllable.html` 2단원 글자 알기(자음+모음 합치기/소리 듣고 고르기, 받침 없는 글자만, 오답 보기는 같은 자음·다른 모음/같은 모음·다른 자음), `korean/word.html` 3단원 낱말 놀이(받침 없는 낱말 30개, 소리 듣고 고르기/글자 차례로 눌러 만들기), `korean/sentence.html` 4단원 문장 읽기(짧은 문장 12개, 낱말 눌러 듣기→문장 전체 듣기→이해 문제). 공통 규칙은 수학과 동일(큰 글자·넓은 터치·1회성 작은 움직임·오답 시 다시 기회·첫 시도/재시도 기록), 디자인 토큰은 DESIGN LOCK(크림 #fffdf6·흰 테두리·Jua·구김지 배경) 재사용. `index.html`·`assets/`는 건드리지 않음. 남은 것: 점선 따라쓰기 도구, 갤럭시탭 4대 설정·실기기 확인(특히 TTS 한국어 음성).
- 2026-12-31: 국어 4단원 검수 지적 수정·음성 개선·1학년 교과서 문장. ① `지읏`→`지읒`(`jamo.html`·`syllable.html`) ② 받침 조사 헬퍼 `hasBatchim`·`withJosa`로 `ㅅ과 ㅡ를` 등 자동 선택(`syllable.html` 질문·힌트) ③ 소리 OFF 시 `hear` 유형 자동 시각 전환(`jamo` 같은 글자 찾기·`syllable` 합치기·`word` 글자 만들기, `syncSoundMode`가 토글 감지·재시작, 소리 끔 `word` 만들기에서는 만들 낱말 글자 표시·스피커 숨김) ④ 오답 힌트를 `#hint` 보조 안내로 분리(질문 `#msg` 유지, 4초) ⑤ 정답 시 효과음 뒤 650ms에 음성 한 번만(중복 재생 제거: `syllable`·`word`·`jamo`, `word` 만들기 마지막 글자는 낱말만) ⑥ `korean/sentence.html` 12문장을 조사·마침표 포함 1학년 교과서식으로 교체(`바다에 가요.` 등 2타일 × 12, 정답·보기 30낱말 범위) ⑦ 밝은 선생님 `ko-kr-assistant-3` MP3 226개(238키) 생성(`assets/audio/kor/<hash>.mp3`, 무음 트림+라우드니스 정규화, 약 1.0MB) → `shared/audio-map.js` → `TD.speak`가 `Audio` 우선 재생·실패/미등록 시 `speechSynthesis` 폴백·이전 재생 즉시 정지 ⑧ 모든 HTML `shared/app.js?v=20261231a` 통일, `korean/index.html` 번호 배지에 흰 테두리·그림자(math와 동일 톤). DESIGN LOCK 파일(`shared/style.css`·`assets/*.png`·`math/*` 디자인)은 변경 없음.
- 2026-12-31b: 국어 4단원 사용자 피드백 4건 반영. ① 사용자 "차분한 선생님으로 바꾸고" → `assets/audio/kor/`의 밝은 선생님(ko-kr-assistant-3) 226개를 전부 걷어내고 차분한 선생님 `ko-kr-storyteller-9`로 다시 생성(무음 트림 + loudnorm 2-pass −16 LUFS/−1.5 dBTP, sha1 12자리 파일명 유지) + 새 문장 타일 42·새 문장 24·새 보기 낱말 22 = **314개**(약 1.62MB, 374키/별칭 60 포함). `TD.speak` MP3 URL에 `?v=20261231b`(`TD_AUDIO_VERSION`) ② "ㅏ 소리가 아 소리로 등록하면 자연스러울 것 같아" → `audio-map.js`에 모음 기호 별칭 10개(`ㅏ→아.mp3 … ㅣ→이.mp3`)와 자음 기호 별칭 14개(`ㄱ→기역.mp3 … ㅎ→히읗.mp3`) 등록, `jamo.html`·`syllable.html` 모음 타일·스피커 클릭이 `아~이` MP3로 재생됨을 라이브 확인 ③ "낱말 맞추기 두 번째 글자는 정답 효과음이 먼저 나와 들을 수 없다" → `word.html` 글자 차례로 만들기 마지막 글자 정답 시 `TD.speak(ch)` 즉시 → ~550ms 뒤 `TD.playSound("correct")` → ~1150ms 뒤 `TD.speak(word)`(라이브 실측 +552ms/+1161ms), 예약 타이머 `after()`·`clearSoundTimers()`로 문제 전환 시 정리 ④ "문장은 샘플이 적어 반복되는 느낌, 국어는 다양한 경험으로 확장" → `sentence.html` 문장 12→**36개**(기존 12 + 학교·교실·집·가족·친구·동물·과일·음식·날씨·자연·탈것·놀이·몸·감정 24, 조사·마침표 정확·보기 중복 0) + 직전 5문제 겹침 방지 `pickSentence()`. 모든 HTML `?v=20261231b` 통일, DESIGN LOCK 파일(`shared/style.css`·`assets/*.png`·`math/*` 디자인)은 쿼리 외 변경 없음. QA.md·README·PLAN 갱신.

- 2026-12-31c: 국어 4단원 사용자 피드백 2차 반영("모음 소리가 자연스럽지 않네. 낱말이 훨씬 더 많아야 해" → "모음 소리에 바람 소리가 많으면 안 돼" → 최종 모음 목소리 직접 선택). ① 모음 21개 = 기본모음 10(`아~이`) + 이중모음 11(`애·얘·에·예·와·왜·외·워·웨·위·의`)를 `Kore` 목소리·`"<글자>."`·`highpass=f=85`·`loudnorm` 2-pass로 생성(공격적 silenceremove 없이 앞뒤 무음만 정리, `work/vowel_kore.py`), 기호 별칭 21개(ㅏ~ㅣ·ㅐ~ㅢ) 등록, 미리듣기 `downloads/vowel-voices-20261231/vowels-10-kore-preview.mp3`·`diphthongs-11-kore-preview.mp3` ② `word.html` 낱말 30→**109개**(받침 없는 2~3글자, 기존 30+새 79, 받침 0 전수 확인) + `RECENT_MAX=10` + 글자 차례로 만들기 3글자 낱말 지원(슬롯 3·보기 5 `.choices.five`) ③ `sentence.html` 문장 36→**72개**(기존 36 2어절 + 새 36 = 3어절 32·2어절 4 → 2어절 40·3어절 32), 조사·마침표·보기 검증, `RECENT_MAX=10`, 3타일 레이아웃 확인 ④ 문장 타일 = 문장 전체 raw에서 어절 경계 무음 분할 우선(`work/kor_split.py`): 문장 39개 split(75타일)·33개 폴백(단독 53타일), `kor-audio-manifest.json`에 `source: split/standalone`·`split_from` 기록 ⑤ `syllable.html` 자음 타일 소리 = 음가 `그~흐`(이름 `기역` 제거), 초성 `ㅇ`은 무음·`소리 없음` 배지·안내(`jamo.html`은 자음 이름 유지) ⑥ MP3 557개(약 3.08MB)·`audio-map.js` 664키(별칭 107)·`?v=20261231c`·`TD_AUDIO_VERSION=20261231c`·`TD_AUDIO_VOWEL_VOICE="Kore"` ⑦ `work/kor_content.py`·`kor_tts_gen.py`·`kor_audio_map.py`·`kor_validate.py` 갱신(0오류), QA.md·README·PLAN 갱신. DESIGN LOCK 파일 변경 없음.

- 2026-12-31d: 국어 받침 단원 2개 추가(합의된 6단계 체계의 4·5단계, 문장 읽기는 6단원). `korean/batchim.html` 4단원 받침 글자: 완성 글자·받침 없는 짝 글자·받침 낱자 모두 기존 음성 키가 있는 17개(공·꽃·눈·달·물·발·밥·방·별·봄·북·산·손·역·옷·집·풀)만 사용, 받침 붙이기(받침 타일이 아래에서 올라오는 움직임 1회)/소리 듣고 고르기 번갈아, 오답 보기는 같은 짝 글자·같은 받침 글자 우선. `책`은 짝 글자 `채` 음성이 없어 제외. `korean/batchim-word.html` 5단원 받침 낱말: 낱말 전체 음성 키가 있는 생활 낱말 39개(학교·친구·가방 등), 소리 듣고 고르기/받침 있는 글자 찾기(받침 글자 정확히 1개인 23개) 번갈아, `RECENT_MAX=10`, 글자 소리는 음성 키가 있을 때만 읽고 없으면 낱말 전체 소리로 대신. `소풍·수영·단풍·아침`은 조사 붙은 형태만 음성이 있어 제외. `korean/index.html` 메뉴 3×2 6단원으로 변경(문장 읽기 6번). 새 음성 생성 없음, DESIGN LOCK 파일(`index.html`·`assets/*.png`·`shared/style.css`·`shared/app.js`) 변경 없음, 캐시 쿼리 `?v=20261231c` 유지. 남은 것: 점선 따라쓰기 도구, 갤럭시탭 4대 설정·실기기 확인, 받침 음성 확장 시 `채·소풍·수영·단풍·아침`과 받침 낱말 낱자 음성 추가 검토.
