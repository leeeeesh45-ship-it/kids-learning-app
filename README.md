# 토닥토닥 한글·숫자 놀이터

인지장애가 있는 초등 학생을 위한 태블릿(갤럭시탭 A11+ 16:10 가로) 학습 프로그램입니다.
광고·유료·외부 로그인 없이 링크만 누르면 들어가고, 학습 기록은 각 기기 브라우저에 저장됩니다.

- `index.html` — 인트로 (국어 / 수학)
- `shared/` — 공통 틀 (테마, 소리, 기록·CSV, 교사용 메뉴, 인접 숫자 생성기, 음성 읽어주기 `TD.speak`)
- `shared/audio-map.js` — 국어 음성 사전(텍스트 → `assets/audio/kor/<hash>.mp3`) · 자모·이중모음 기호·마침표 없는 문장 별칭 포함 679키
- `assets/audio/kor/` — MP3 음성 572개(약 3.84MB): 전체 단일 목소리 `Kore`(모음 21개 자연 원본 분할 포함 · 문장 타일 128개 전원 단독 녹음 · 받침 추가 9개 · 받침 대표음 7개)
- `math/` — 수학 6단원 메뉴, 1~6단원(수 세기·수의 순서·모으기와 가르기·더하기/빼기·10이 되는 더하기)
- `korean/` — 국어 6단원 메뉴: 1 자모음 알기(`jamo.html`) · 2 글자 알기(`syllable.html`) · 3 낱말 놀이(`word.html`) · 4 받침 글자(`batchim.html`) · 5 받침 낱말(`batchim-word.html`) · 6 문장 읽기(`sentence.html`) + 점선 따라쓰기(`trace.html`, 자음·모음·글자·숫자)
- `PLAN.md` / `QA.md` — 진행 현황과 검수 기록

교사용 메뉴: 화면 오른쪽 아래 ⚙️를 2초 길게 누르기

## 📌 뮤즈 인수인계 메모 (2026-12-31g · 받침 대표음 7개 새 버전 교체·?v=20261231g)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `PLAN.md`에도 있습니다. 2026-12-31f 메모는 아래에 그대로 이어집니다)

- **시작 전 `git pull origin main` 필수** — 원격 `main`에 반영·배포된 최신본을 기준으로 작업하세요.
- **이번(2026-12-31g)에 바뀐 파일**: 받침 대표음 7개(`윽·은·읃·을·음·읍·응`) MP3만 교체 — `tts-tmp/batchim-coda-v2/<sha1>.mp3` 검증본(volumedetect **−13.2 ~ −15.7 dB**, 길이 **0.30~0.53s**)을 `assets/audio/kor/<sha1>.mp3` 동일 파일명으로 덮어쓰기. 파일 수 **572개**·`audio-map.js` **679키** 그대로. 총 **4,026,256바이트(약 3.84MB)**, 총 **452.8초**. 나머지 565개는 바이트 동일(`tts-tmp/kor-sha1-before-20261231g.json` 대조). `shared/audio-map.js` `TD_AUDIO_VERSION=\"20261231g\"`, `shared/app.js` `AUDIO_VERSION_FALLBACK=\"20261231g\"`, 모든 HTML 스크립트 캐시 쿼리 `?v=20261231g`(23개 태그). DESIGN LOCK 파일(`shared/style.css`·`assets/todak-*.png`·`assets/paper-*.png`·`math/*` 디자인·`korean/trace.html` 로직) 변경 없음.
- **받침 대표음 7개 새 버전**: `윽 2d43ce67c46a` 0.30s/3,116B/−15.0 dB · `은 38d20ff5c827` 0.49s/4,652B/−13.2 · `읃 5e60b5c406c4` 0.36s/3,500B/−14.9 · `을 90fb063bc59b` 0.52s/4,844B/−14.6 · `음 b837fba05039` 0.53s/5,036B/−14.6 · `읍 e37bc8aa2f18` 0.30s/3,116B/−15.7 · `응 99dcfded2429` 0.38s/3,692B/−13.8. 고정 해시 `tts-tmp/coda-sha1-20261231g.json`. 매니페스트 `tts-tmp/manifest-kore.json` 7개 항목 갱신(사본 `downloads/korean-qa-20261231g/kor-audio-manifest.json`, `variant: \"kore-coda-v2-20261231g\"`).
- **스크립트·검증**: `work/kor_content.py` `AUDIO_VERSION=\"20261231g\"` · `work/kor_validate.py`(받침 대표음 7개 고정 해시·작업 전 스냅샷 대조: 바뀐 파일 7개뿐/추가 0·`?v=20261231g` 통일) → `python3 work/kor_validate.py` **ERRORS: 0**. 상세 검증은 `QA.md`의 「받침 대표음 7개 새 버전」 절.

## 📌 뮤즈 인수인계 메모 (2026-12-31f · 모음 21개 자연 원본 분할 교체·받침 대표음 7종·?v=20261231f)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `PLAN.md`에도 있습니다. 2026-12-31e 메모는 아래에 그대로 이어집니다)

- **시작 전 `git pull origin main` 필수** — 원격 `main`에 반영·배포된 최신본을 기준으로 작업하세요.
- **이번(2026-12-31f)에 바뀐 파일**: `assets/audio/kor/*.mp3` — 모음 21개 교체(기본모음 10 `아~이` = `tts-tmp/vowel-split-kore-v2` 검증본, 이중모음 11 `애·얘·에·예·와·왜·외·워·웨·위·의` = `downloads/vowel-voices-20261231/diphthongs11-kore.mp3` 자연 원본 11구간 `atrim` 분할) + 받침 대표음 6개(`윽·은·읃·을·음·읍`) 추가 → 총 **572개**, 약 **3.85MB**(4,036,624바이트, 총 454.1초). 나머지 545개는 바이트 동일(`tts-tmp/kor-sha1-before-20261231f.json` 대조). `shared/audio-map.js`(**679키** = 항목 572 + 별칭 107, `TD_AUDIO_VERSION="20261231f"`), `shared/app.js`(`AUDIO_VERSION_FALLBACK="20261231f"`·주석만), 모든 HTML 스크립트 캐시 쿼리 `?v=20261231f`(23개 태그 — 내용이 바뀐 HTML은 `korean/batchim.html`뿐, `trace.html`·`index.html`·`math/*.html`은 쿼리만). DESIGN LOCK 파일 변경 없음.
- **모음 21개 자연 원본 분할**: 기본모음 10개는 `tts-tmp/vowel-split-kore-v2/<sha1>.mp3` 10개(volumedetect −13.7~−20.1 dB)를 동일 파일명으로 교체. 이중모음 11개는 `diphthongs11-kore.mp3`(11.32초)에서 11개 유성 구간(10ms 홉·20ms 창 RMS > −45 dB, 0.15s 미만 틈 합침) 탐지 → `atrim=start=onset-0.05:end=offset+0.12,asetpts=PTS-STARTPTS` + `afade` in 0.015s / out dur−0.06:0.06 → 64k/24kHz/mono(`work/vowel_split_f.py`). 11개 전수 volumedetect **−15.0 ~ −20.1 dB**(-10~−25 통과), 미리듣기 `downloads/audio-check-20261231/diphthongs-11-fixed-preview.mp3`(10.07초, 0.35s 간격), 리포트 `downloads/audio-check-20261231/vowel-split-f-report.json`.
- **받침 대표음 7종**: `tts-tmp/batchim-coda/norm-<sha1>.mp3` 6개(`윽 2d43ce67c46a`·`은 38d20ff5c827`·`읃 5e60b5c406c4`·`을 90fb063bc59b`·`음 b837fba05039`·`읍 e37bc8aa2f18`)를 그대로 복사(`응 99dcfded2429`은 2026-12-31e 기존). 매니페스트 `tts-tmp/manifest-kore.json`에 `cat: "batchim-coda"` 6개 추가(사본 `downloads/korean-qa-20261231f/kor-audio-manifest.json`). `korean/batchim.html` `FINAL_SOUNDS` = ㄱ→윽, ㄴ→은, ㄷ→읃, ㄹ→을, ㅁ→음, ㅂ→읍, ㅅ·ㅊ→읃, ㅇ→응(주석도 대표음 7종 기준). `ITEMS` 19개 그대로.
- **스크립트·검증**: `work/kor_content.py`(`BATCHIM_CODA`·`BATCHIM_FINAL_SOUNDS`·`AUDIO_VERSION="20261231f"`) · `work/kor_tts_gen.py`(build_items에 batchim-coda) · `work/kor_audio_map.py`(batchim-coda 카테고리) · `work/kor_validate.py`(679키/572개·작업 전 스냅샷 대조·모음 21개 고정 해시 `tts-tmp/vowel-sha1-20261231f.json`·FINAL_SOUNDS 7종 대조) → `python3 work/kor_validate.py` **ERRORS: 0**. 상세 검증은 `QA.md`의 「모음 21개 자연 원본 분할·받침 대표음 7종」 절.

## 📌 뮤즈 인수인계 메모 (2026-12-31e · 받침 빠진 Kore 음성 9개 추가·받침 19/43개·?v=20261231e)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `PLAN.md`에도 있습니다. 2026-12-31d 통일 메모는 아래에 그대로 이어집니다)

- **시작 전 `git pull origin main` 필수** — 원격 `main`에 반영·배포된 최신본을 기준으로 작업하세요.
- **이번(2026-12-31e)에 바뀐 파일**: `assets/audio/kor/*.mp3`에 **9개 추가**(총 **566개**, 약 **3.82MB** — `응`·`내`·`일`·`채`·`감`·`소풍`·`수영`·`단풍`·`아침`, 기존 557개는 바이트 동일(`tts-tmp/kor-sha1-before-20261231e.json` 대조)). `책`은 문장 보기 낱말(choice-word)로 이미 있어 새 파일 없이 재사용. `shared/audio-map.js`(**673키** = 항목 566 + 별칭 107, `TD_AUDIO_VERSION="20261231e"`), `shared/app.js`(`AUDIO_VERSION_FALLBACK="20261231e"`·주석만), 모든 HTML 스크립트 캐시 쿼리 `?v=20261231e`(23개 태그, `trace.html`은 쿼리 2줄만). 내용이 바뀐 HTML은 `korean/batchim.html`·`korean/batchim-word.html`뿐. DESIGN LOCK 파일 변경 없음.
- **추가 이유**: 사용자 요청 **"음성이없어 빼는 경우가 많은데 '공'은 없으면 안되는 단어야"**. 2026-12-31f 검수 수정에서 `ㅇ` 받침 대표음을 `이응`으로 대신하던 것(그리고 `책`·`감`·`소풍`·`수영`·`단풍`·`아침`·`내일` 제외)을 새 음성으로 해소.
- **`korean/batchim.html`**: `ITEMS` 17 → **19개**(`가+ㅁ=감`, `채+ㄱ=책` 추가, `고+ㅇ=공`·`바+ㅇ=방` 유지), `FINAL_SOUNDS["ㅇ"]="응"`. `korean/batchim-word.html`: `WORDS` 39 → **43개**(`소풍`·`수영`·`단풍`·`아침`), `FIND_WORDS` 22 → **26개**(`내일` 포함 — `내`·`일` 음성 추가됨; `소풍`·`수영`·`아침`도 받침 글자 1개라 포함, `단풍`은 받침 2개라 제외).
- **새 음성 9개 생성 규칙(2026-12-31d와 동일)**: `speech "<텍스트>" --voice Kore` 개별 호출 → `tts-tmp/raw-kore/<sha1>.mp3` → 후처리(에너지 −45dB 바깥 앞뒤 무음만 정리: 앞 0.02s·뒤 0.06s 여유, fade-in 8ms/fade-out 30ms → `highpass=f=85` → `loudnorm` 2-pass `I=-16:TP=-1.5:LRA=11` → 64k/24kHz/mono). 매니페스트 `tts-tmp/manifest-kore.json`(사본 `downloads/korean-qa-20261231e/kor-audio-manifest.json`)에 `cat: "batchim-extra"` 9개 추가.
- **추가분 재생성 순서**: `work/kor_content.py`의 `BATCHIM_EXTRA`에 텍스트 추가 → `python3 work/kor_tts_gen.py 0 1000 8`(새 raw만 생성, 기존 raw 캐시) → 받침 추가분만 `process_all` 후처리(기존 557개 MP3 재인코딩 금지) → `python3 work/kor_audio_map.py` → `python3 work/kor_validate.py`(ERRORS 0) → `?v=`·`TD_AUDIO_VERSION` 갱신 → push.
- **음성 주의**: 새 9개 중 `소풍`(−19.1 LUFS)·`단풍`(−19.1)은 피크 상한(−1.5 dBTP)에 걸려 다른 항목보다 조금 작게 들릴 수 있음(기존 긴 낱말과 같은 현상). 실제 청감은 실기기 스피커로 사람이 확인 필요. 상세 검증은 `QA.md`의 「받침 빠진 Kore 음성 추가」 절.

## 📌 뮤즈 인수인계 메모 (2026-12-31d · 전체 Kore 단일 목소리·문장 타일 128개 전원 단독 녹음·?v=20261231d)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `README.md`에도 있습니다)

- **시작 전 `git pull origin main` 필수** — 로컬에 남은 옛 사본으로 덮어쓰지 마세요(원격 `main`에 반영·배포됨).
- **이번(2026-12-31d)에 바뀐 파일**: `assets/audio/kor/*.mp3`(총 **557개**, 약 **3.78MB** — 모음 21개는 2026-12-31c 확정본 그대로, 나머지 536개를 `Kore`로 새로 생성) · `shared/audio-map.js`(**664키** = 실제 항목 557 + 별칭 107[자음 기호 14 · 모음 기호 10 · 이중모음 기호 11 · 마침표 없는 문장 72], `TD_AUDIO_VOICE="Kore"`·`TD_AUDIO_VOWEL_VOICE="Kore"`·`TD_AUDIO_VERSION="20261231d"`) · `shared/app.js`(`AUDIO_VERSION_FALLBACK="20261231d"`·주석만) · 모든 HTML 스크립트 캐시 쿼리 `?v=20261231d`(23개 태그: `index.html` 1, `math/*.html` 7, `korean/*.html` 15 — 각 HTML은 쿼리만 변경). 화면·로직·디자인 변경 없음. 스크립트: `work/kor_content.py`·`work/kor_tts_gen.py`·`work/kor_audio_map.py`·`work/kor_validate.py`·`work/vowel_kore.py`·`work/kor_sample.py`(`work/kor_split.py`는 제거).
- **목소리 규칙(2026-12-31d 확정)**: **전체 단일 목소리 `Kore`** — 모음 21개(기본모음 10 `아~이` + 이중모음 11 `애·얘·에·예·와·왜·외·워·웨·위·의`)와 나머지 536개(자음 이름 14 · 낱말 109 · 문장 타일 128 · 문장 72 · 합성 글자 130 · 낱말 낱자 추가 24 · 문장 보기 낱말 59) 전부 `--voice Kore`. 사용자가 모음 `Kore` + 나머지 `ko-kr-storyteller-9` 혼용이 어색하다고 피드백 → "문장 타일 단독 녹음 + 전체 목소리 Kore 하나로 통일" 제안에 2026-12-31 21:11 **"그렇게 하자"** 확정.
  - **모음 21개는 2026-12-31c 확정 MP3 그대로 유지**(재생성·재인코딩 금지; 작업 전후 sha1 동일 확인, `work/vowel_kore.py` → `tts-tmp/vowel-samples/kore-takes/<글자>-<n>.mp3`, `"<글자>."` 표기). 미리듣기 `downloads/vowel-voices-20261231/vowels-10-kore-preview.mp3`·`diphthongs-11-kore-preview.mp3`.
  - **나머지 536개**: `speech "<텍스트>" --voice Kore` 항목별 개별 호출(병렬 8 → `tts-tmp/raw-kore/<sha1>.mp3`, 536/536 성공) → 후처리 `work/kor_tts_gen.py`: 에너지(−45dB, 10ms 홉·20ms 창) 바깥의 앞뒤 무음만 부드럽게 정리(**앞 0.02s·뒤 0.06s 여유, fade-in 8ms / fade-out 30ms** — 공격적인 `-45dB silenceremove`로 끝 여운을 자르지 않음) → `highpass=f=85` → `loudnorm` 2-pass `I=-16:TP=-1.5:LRA=11` → 64k/24kHz/mono.
- **문장 타일 128개 전원 단독 녹음**: 문장 분할(`split_tiles`·`kor_split.py`)을 사용하지 않고 타일 어절 텍스트를 그대로 `--voice Kore`로 개별 생성(`source: "standalone"`, split 0). 매니페스트 `tts-tmp/manifest-kore.json`(작업본 `downloads/korean-qa-20261231d/kor-audio-manifest.json`)에 전 항목 `voice: "Kore"` 기록.
- **통일 톤 미리듣기 샘플**: `downloads/vowel-voices-20261231/kore-unified-sample.mp3`(10.84초, 87KB) — 낱말 `사과`·`기러기`, 타일 `형이`·`우유를`·`마셔요.`, 문장 `형이 우유를 마셔요.`·`토끼가 당근을 먹어요.`을 0.45초 간격으로 이어 붙임(리포트 `kore-unified-sample-report.json`).
- **기호 별칭**: `ㅏ~ㅣ`→`아~이`(10), `ㅐ·ㅒ·ㅔ·ㅖ·ㅘ·ㅙ·ㅚ·ㅝ·ㅞ·ㅟ·ㅢ`→`애·얘·에·예·와·왜·외·워·웨·위·의`(11), `ㄱ~ㅎ`→`기역~히읗`(14, `jamo.html` 자음 이름용). `의`는 원래 낱말 낱자 추가로 있던 것을 Kore 이중모음으로 통합.
- **낱말 놀이(`korean/word.html`)**: 받침 없는 2~3글자 낱말 **109개**(기존 30 + 새 79; 전부 프로그램으로 받침 0 확인). `RECENT_MAX=10`으로 직전 10문제 반복 방지(`recentWords`). 글자 차례로 만들기는 **2글자·3글자 모두** 출제: 슬롯 = 글자 수만큼, 보기 = 낱말 글자 전부 + 다른 글자 2개(5개일 때 `.choices.five`로 한 줄에 들어가게). 마지막 글자 규칙(글자 소리 → ~550ms 효과음 → ~1150ms 낱말) 유지.
- **문장 읽기(`korean/sentence.html`)**: 문장 **72개** = 기존 36(2어절) + 새 36(3어절 32 + 2어절 4) → 2어절 40·3어절 32. 조사(은/는/이/가/을/를/에/에서)와 마침표, 질문 1·정답 1·오답 2(중복 0), `RECENT_MAX=10`. 3타일도 한 줄에 들어가게 flex-wrap. 문장을 고치면 `work/kor_content.py`의 `SENTENCES`와 `sentence.html`의 `SENTENCES`를 **함께** 고치고 `kor_validate.py`로 대조(마지막 타일을 뺀 모든 어절 타일에 대해 조사 검사).
- **받침 단원(`korean/batchim.html`·`korean/batchim-word.html`)·점선 따라쓰기(`korean/trace.html`)(2026-12-31d·e 별도 작업)**: 기존 음성 키만 사용, 새 음성 없음. 세 페이지 스크립트 쿼리도 `?v=20261231d`(받침 2페이지는 `?v=20261231c`로 추가된 것을 d로 통일).
- **글자 알기(`korean/syllable.html`)**: 자음 타일 소리는 이름(`기역`)이 아니라 **음가** `그·느·드·르·므·브·스·즈·츠·크·트·프·흐`(`CONSONANT_SOUNDS`, 합성 글자 130개 안의 `ㅇ+ㅡ`류 MP3 재사용 → 추가 생성 0). **초성 ㅇ은 무음**: 타일에 `소리 없음` 배지(`.tile.silent::after`), 누르면 소리 대신 안내 `ㅇ은 소리가 없어요`(파란 `#hint.info`). `jamo.html`은 자음 이름(`기역~히읗`) 그대로.
- **재생성 순서(2026-12-31d 파이프라인)**: 텍스트 수정 → `python3 work/kor_tts_gen.py 0 N 8`(Kore raw 생성, 기존 raw는 재사용) → `python3 work/kor_tts_gen.py --process`(후처리·`tts-tmp/manifest-kore.json` 갱신, 모음 21개는 손대지 않음) → `python3 work/kor_audio_map.py` → `python3 work/kor_validate.py`(0오류) → `python3 work/kor_sample.py`(통일 톤 샘플) → `?v=`·`TD_AUDIO_VERSION` 갱신 → push. 모음 21개는 이미 확정된 MP3가 있으면 덮어쓰지 않는다.
- **음성 주의**: 0.4초 미만 38개는 `ebur128` I값이 −70 LUFS로 찍히지만 실제 소리 있음(RMS −18.6~−11.5 dB). 피크 상한(−1.5 dBTP)에 걸린 일부 긴 자음·낱말은 −17~−24.4 LUFS(가장 낮음 `크` −24.4). mp3 인코딩 오버슈트 5개(`칠판` −1.0·`집` −1.1·`체` −1.3·`라디오` −1.3·`코` −1.4 dBFS). 실제 청감(톤 통일)은 실기기 스피커로 사람이 확인 필요.
- **DESIGN LOCK 유지** — `index.html`(쿼리만), `assets/todaktodak-*.png`, `assets/paper-*.png`, `shared/style.css`, `math/*`(쿼리만) 변경 없음.

## 🔒 디자인 고정 규칙 (DESIGN LOCK)

확정된 **종이 콜라주 테마**는 사용자(이세흠)의 승인 없이 변경하지 않는다.

- **수정 금지**: `index.html`, `assets/todaktodak-intro.png`, `assets/todaktodak-bg.png`, `assets/paper-*.png`(5종 스티커: 딸기·꽃·나비·구름·해님), `shared/style.css`의 배경·`Jua` 글꼴·흰색 두꺼운 테두리·그림자·색상 토큰.
- **새 단원(국어 등)을 추가할 때**: 반드시 기존 `shared/style.css`·`shared/app.js`·`assets/todaktodak-bg.png`·`shared/strawberry.js`(5종 무작위 대상물)를 그대로 재사용하고, 평면 CSS 배경/도형으로 덮어쓰지 않는다.
- **디자인 변경이 필요하면** 반드시 사용자(이세흠)에게 먼저 승인받는다. 자세한 내용은 `PLAN.md`의 DESIGN LOCK 섹션 참고.

## 음성 안내

- 국어 6단원의 모든 소리는 `shared/audio-map.js`에 등록된 MP3(`assets/audio/kor/`)가 먼저 나오고, 없으면 태블릿 기본 TTS(`speechSynthesis`, ko-KR)로 넘어갑니다. MP3 URL에는 `?v=20261231g`(=`TD_AUDIO_VERSION`)가 붙어 이전 목소리 캐시를 피합니다.
- 목소리: **전체 단일 목소리 `Kore`** — 기본모음 10개(`아~이`)·이중모음 11개(`애·얘·에·예·와·왜·외·워·웨·위·의`)·나머지 551개(자음 이름·낱말·문장 타일·문장·합성 글자·받침 추가 9개·받침 대표음 7개 등) 모두 같은 `Kore`(`TD_AUDIO_VOICE="Kore"`·`TD_AUDIO_VOWEL_VOICE="Kore"`). 모음 21개는 자연 원본 낭독(vowels10-kore·diphthongs11-kore)을 구간 분할했고, 문장 타일 128개는 문장 분할 없이 전부 단독 녹음.
- 소리 버튼(🔊/🔇)을 끄면 음성이 멈추고, 듣기 문제는 글자·조합·만들기 같은 시각 문제로 바뀝니다.
- 음성 목록·용량: `shared/audio-map.js` **679키**(MP3 **572개**, 약 **3.84MB**, 총 452.8초) — 자음 이름 14 · 기본모음 10(Kore 자연 원본 분할) · 이중모음 11(Kore 자연 원본 분할) · 낱말 109 · 문장 타일 128(전원 단독) · 문장 72 · 합성 글자 130 · 낱말 낱자 추가 24 · 문장 보기 낱말 59 · 받침 추가 9(응·내·일·채·감·소풍·수영·단풍·아침) · 받침 대표음 7(윽·은·읃·을·음·읍·응 — 응은 받침 추가 9에 포함) + 별칭 107(자음 기호 14 · 모음 기호 10 · 이중모음 기호 11 · 마침표 없는 문장 72). 검증 기록은 `QA.md`의 「전체 Kore 단일 목소리」·「받침 빠진 Kore 음성 추가」·「모음 21개 자연 원본 분할·받침 대표음 7종」·「받침 대표음 7개 새 버전」 절, 생성 목록은 `downloads/korean-qa-20261231g/kor-audio-manifest.json`, 모음 분할 미리듣기 `downloads/audio-check-20261231/diphthongs-11-fixed-preview.mp3`.
