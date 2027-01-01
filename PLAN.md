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

## 📌 뮤즈 인수인계 메모 (2026-12-31g · 받침 대표음 7개 새 버전 교체·?v=20261231g)

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `README.md`에도 있습니다. 2026-12-31f 메모는 아래에 그대로 이어집니다)

- **시작 전 `git pull origin main` 필수** — 원격 `main`에 반영·배포된 최신본을 기준으로 작업하세요.
- **이번(2026-12-31g)에 바뀐 파일**: 받침 대표음 7개(`윽·은·읃·을·음·읍·응`) MP3만 교체 — `tts-tmp/batchim-coda-v2/<sha1>.mp3` 검증본(volumedetect **−13.2 ~ −15.7 dB**, 길이 **0.30~0.53s**)을 `assets/audio/kor/<sha1>.mp3` 동일 파일명으로 덮어쓰기. 파일 수 **572개**·`audio-map.js` **679키** 그대로. 총 **4,026,256바이트(약 3.84MB)**, 총 **452.8초**. 나머지 565개는 바이트 동일(`tts-tmp/kor-sha1-before-20261231g.json` 대조). `shared/audio-map.js` `TD_AUDIO_VERSION=\"20261231g\"`, `shared/app.js` `AUDIO_VERSION_FALLBACK=\"20261231g\"`, 모든 HTML 스크립트 캐시 쿼리 `?v=20261231g`(23개 태그 — 내용 변경은 문서뿐, HTML은 쿼리만). DESIGN LOCK 파일(`shared/style.css`·`assets/todak-*.png`·`assets/paper-*.png`·`math/*` 디자인·`korean/trace.html` 로직) 변경 없음.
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

> 다음 작업을 맡는 뮤즈는 이 섹션을 먼저 읽어 주세요. (같은 내용이 `README.md`에도 있습니다. 2026-12-31d 통일 메모는 아래에 그대로 이어집니다)

- **시작 전 `git pull origin main` 필수** — 원격 `main`에 반영·배포된 최신본을 기준으로 작업하세요.
- **이번(2026-12-31e)에 바뀐 파일**: `assets/audio/kor/*.mp3`에 **9개 추가**(총 **566개**, 약 **3.82MB** — `응`·`내`·`일`·`채`·`감`·`소풍`·`수영`·`단풍`·`아침`, 기존 557개는 바이트 동일(`tts-tmp/kor-sha1-before-20261231e.json` 대조)). `책`은 문장 보기 낱말(choice-word)로 이미 있어 새 파일 없이 재사용. `shared/audio-map.js`(**673키** = 항목 566 + 별칭 107, `TD_AUDIO_VERSION="20261231e"`), `shared/app.js`(`AUDIO_VERSION_FALLBACK="20261231e"`·주석만), 모든 HTML 스크립트 캐시 쿼리 `?v=20261231e`(23개 태그, `trace.html`은 쿼리 2줄만). 내용이 바뀐 HTML은 `korean/batchim.html`·`korean/batchim-word.html`뿐. DESIGN LOCK 파일 변경 없음.
- **추가 이유**: 사용자 요청 **"음성이없어 빼는 경우가 많은데 '공'은 없으면 안되는 단어야"**. 2026-12-31f 검수 수정에서 `ㅇ` 받침 대표음을 `이응`으로 대신하던 것(그리고 `책`·`감`·`소풍`·`수영`·`단풍`·`아침`·`내일` 제외)을 새 음성으로 해소.
- **`korean/batchim.html`**: `ITEMS` 17 → **19개**(`가+ㅁ=감`, `채+ㄱ=책` 추가, `고+ㅇ=공`·`바+ㅇ=방` 유지), `FINAL_SOUNDS["ㅇ"]="응"`. `korean/batchim-word.html`: `WORDS` 39 → **43개**(`소풍`·`수영`·`단풍`·`아침`), `FIND_WORDS` 22 → **26개**(`내일` 포함 — `내`·`일` 음성 추가됨; `소풍`·`수영`·`아침`도 받침 글자 1개라 포함, `단풍`은 받침 2개라 제외).
- **새 음성 9개 생성 규칙(2026-12-31d와 동일)**: `speech "<텍스트>" --voice Kore` 개별 호출 → `tts-tmp/raw-kore/<sha1>.mp3` → 후처리(에너지 −45dB 바깥 앞뒀 무음만 정리: 앞 0.02s·뒤 0.06s 여유, fade-in 8ms/fade-out 30ms → `highpass=f=85` → `loudnorm` 2-pass `I=-16:TP=-1.5:LRA=11` → 64k/24kHz/mono). 매니페스트 `tts-tmp/manifest-kore.json`(사본 `downloads/korean-qa-20261231e/kor-audio-manifest.json`)에 `cat: "batchim-extra"` 9개 추가.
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

## 다음 할 일 (1줄)
갤럭시탭 4대 설정·실기기 확인 (수학 13단원·국어 6단원·점선 따라쓰기 완료, 수학 7~13단원 라이브 QA는 노랑이)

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
- [x] 점선 따라쓰기 도구 (`korean/trace.html`, 자음 14·모음 10·글자 14·숫자 10, 획 순서대로 색 채우기, 넉넉한 허용 범위)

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

### 3-2단계: 수학 7~13단원 제작 (100 미만 두 자리 수·세로셈 확장, 2027-01-01)
- [x] 7단원: 10씩 묶고 낱개 세기 (`math/bundle10.html`, 11~99, 낱개 10개 묶기 터치, 십의 자리·일의 자리 구분)
- [x] 8단원: 몇십과 10의 보수 (`math/tens.html`, 몇십 순서·크기 비교·`10+□`·몇십+한 자리·10이 되는 두 수)
- [x] 9단원: 받아올림 (한 자리)+(한 자리) (`math/carry1.html`, 합 11~18, 10 만들어 더하기)
- [x] 10단원: 받아내림 (십몇)-(한 자리) (`math/borrow1.html`, 피감수 11~18, 10에서 빌려 빼기 + 세로셈 자리 칸 맛보기)
- [x] 11단원: 받아올림·내림 없는 두 자리 수 세로셈 (`math/vertical1.html`, 몇십±몇십·(두 자리)±(한 자리)·(두 자리)±(두 자리))
- [x] 12단원: 받아올림 있는 두 자리 수 덧셈 세로셈 (`math/vertical-carry.html`, (두 자리)+(한 자리)→(두 자리)+(두 자리), 합 ≤99, 올림 칸 `+1` 터치)
- [x] 13단원: 받아내림 있는 두 자리 수 뺄셈 세로셈 (`math/vertical-borrow.html`, (두 자리)-(한 자리)→(두 자리)-(두 자리)→일의 자리 0인 빼기, 빌려오기 사선·`-1`·`10` 표시)
- [x] 공통: 객관식 숫자 타일 5개(정답 위치 무작위), 수 모형(10묶음 막대+낱개) ON/OFF 토글, 세로셈 십의 자리·일의 자리 배경색 고정·일의 자리 먼저 활성화 잠금·올림/빌림 보조 칸 ON/OFF, 덧셈 합 ≤99·뺄셈 결과 0~99, 스크립트 쿼리 `?v=20261231g` 유지, DESIGN LOCK·수학 1~6단원·국어·음성 파일 변경 없음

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

- 2026-12-31d(음성 통일): 사용자 피드백("문장 타일을 문장에서 잘라 쓰니 어색하고 목소리 혼용도 어색하다") → "문장 타일 단독 녹음 + 전체 목소리 Kore 하나로 통일" 제안에 **"그렇게 하자"** 확정. ① 모음 21개(기본 10+이중모음 11)는 2026-12-31c 확정 `Kore` MP3 **그대로 유지**(sha1 동일, 재생성 0) ② 나머지 **536개 전부 `--voice Kore`**로 항목별 개별 생성(`tts-tmp/raw-kore`, 병렬 8, 536/536 성공) — 후처리: 에너지(−45dB) 바깥 앞뒤 무음만 정리(앞 0.02s·뒤 0.06s·fade-in 8ms/fade-out 30ms) + `highpass=f=85` + `loudnorm` 2-pass `I=-16:TP=-1.5:LRA=11`(64k/24kHz/mono), 공격적 silenceremove 제거 ③ **문장 타일 128개 전원 단독 녹음**(`source: "standalone"`, split 0 · `kor_split.py` 제거) ④ `audio-map.js` 664키 유지·`TD_AUDIO_VOICE="Kore"`·`TD_AUDIO_VOWEL_VOICE="Kore"`·`TD_AUDIO_VERSION="20261231d"`, 모든 HTML 23개 스크립트 태그 `?v=20261231d`(받침 2페이지·trace 포함), `shared/app.js` 폴백 버전·주석만 ⑤ MP3 557개(약 3.78MB, 총 445.8초)·전 항목 `voice: "Kore"` ⑥ 통일 톤 미리듣기 `downloads/vowel-voices-20261231/kore-unified-sample.mp3`(10.84초: 사과·기러기·형이·우유를·마셔요.·형이 우유를 마셔요.·토끼가 당근을 먹어요., 0.45초 간격) ⑦ `work/kor_content.py`·`kor_tts_gen.py`·`kor_audio_map.py`·`kor_validate.py` 갱신(ERRORS 0)·`kor_sample.py` 추가, QA.md·README·PLAN 갱신. DESIGN LOCK 파일 변경 없음.
- 2026-12-31e: 점선 따라쓰기 추가. `korean/trace.html` 자음 14·모음 10·글자 14(가~하, 자음+ㅏ 획 합성)·숫자 0~9 총 48개, 획 순서대로 점선 색 채우기, 시작 점에 획 번호, 허용 범위 캔버스 너비 13%, 다시 그리기·다음 글자, 별·도장·기록(첫 시도/재시도). 국어·수학 메뉴 아래에 따라쓰기 입구 카드 추가(6단원 구조 유지). 자음·모음·글자는 기존 음성 키 사용, 숫자는 음성 키가 없어 효과음만(숫자 이름 음성 생성 시 확장 가능). DESIGN LOCK 파일 변경 없음, 캐시 쿼리 `?v=20261231d` 유지. 남은 것: 갤럭시탭 4대 설정·실기기 터치 확인.
- 2026-12-31f: 받침 4·5단원·점선 따라쓰기 검수 8건 수정. ① trace 모음 ㅓ·ㅕ 짧은 가로획 먼저→긴 세로획, 원(ㅇ·ㅎ·아·0·8) 위에서 시작·시계 반대 방향 ② 숫자 획순 표준화(4 맨 아래 시작·5 오→왼·9 왼쪽 아래 시작 꼬리 없음·3·8 한 획 연속) ③ 다시 그리기 후 완료해도 retries 유지(reset(keepRetries)) ④ 세 페이지 정답 뒤 650ms 음성 타이머를 문제 전환 시 취소+지역 변수 고정(듣기 350ms·완성 낱말 900ms 타이머 포함) ⑤ trace 하단 버튼 ⚙️ 겹침 여백·768 세로 최소 높이 축소 ⑥ 국어 메뉴 2·4번 카드 배지·아이콘 겹침 해소, 예시 고+ㅇ=공으로 교체(받침 글자 제목 포함) ⑦ 정답 문구 받침 유무 따라 이에요!/예요! ⑧ 받침 타일 발음을 이름 대신 대표음(그·느·르·므·브·드, ㅇ은 '응' 음성이 없어 이응)으로, 내일은 내·일 낱자 음성 키가 없어 받침 글자 찾기 유형에서 제외(듣기 유지). 새 음성 없음, DESIGN LOCK 변경 없음.
- 2026-12-31g: trace 재검수 3건 수정(trace.html만). ① 숫자 8 가로 무한대 모양을 세로 8 한 획(위 중심 시작→위 원→가운데 교차→아래 원)으로 ② 4 대각→가로→세로, 5 윗가로획 왼→오, 9 위 원 반시계→세로 꼬리 ③ 하단 버튼 2줄 깨짐: @media를 스타일 맨 뒤로, nowrap·폰트/패딩 조정, padding-right 축소. 음성 파일·audio-map은 별도 작업(피클 Kore 10개)과 겹치지 않게 변경 없음.
- 2026-12-31h(받침 음성·?v=20261231e): 사용자 "음성이없어 빼는 경우가 많은데 '공'은 없으면 안되는 단어야" → 받침 빠진 Kore 음성 9개 추가(`응`·`내`·`일`·`채`·`감`·`소풍`·`수영`·`단풍`·`아침`, `--voice Kore` 항목별 개별 생성 후 기존과 같은 후처리; `책`은 choice-word `62cc8ca815d0.mp3` 재사용) ① `batchim.html` ITEMS 17→**19개**(`가+ㅁ=감`·`채+ㄱ=책` 추가, `고+ㅇ=공`·`바+ㅇ=방` 유지), `FINAL_SOUNDS["ㅇ"]="응"`(`이응` 제거) ② `batchim-word.html` WORDS 39→**43개**(`소풍`·`수영`·`단풍`·`아침`), FIND_WORDS 22→**26개**(`내일`·`소풍`·`수영`·`아침` — `단풍`은 받침 2개라 제외) ③ MP3 566개(약 3.82MB)·`audio-map.js` 673키(별칭 107)·`?v=20261231e`·`TD_AUDIO_VERSION="20261231e"` ④ `work/kor_content.py`(`BATCHIM_EXTRA`)·`kor_tts_gen.py`·`kor_audio_map.py`·`kor_validate.py` 갱신(ERRORS 0, 기존 557개 해시 동일) ⑤ `trace.html`은 쿼리 2줄만 변경, DESIGN LOCK 파일·나머지 HTML 내용 변경 없음.

- 2026-12-31i(모음 분할·받침 대표음·?v=20261231f): 모음 21개를 자연 원본 낭독 분할본으로 교체 — 기본모음 10개는 `tts-tmp/vowel-split-kore-v2` 검증본(volumedetect −13.7~−20.1 dB), 이중모음 11개(`애·얘·에·예·와·왜·외·워·웨·위·의`)는 `downloads/vowel-voices-20261231/diphthongs11-kore.mp3`의 11개 유성 구간(10ms 홉·20ms 창 RMS > −45 dB)을 `atrim=start=onset-0.05:end=offset+0.12,asetpts=PTS-STARTPTS`+`afade` in 0.015/out dur−0.06:0.06 → 64k/24kHz/mono로 분할(`work/vowel_split_f.py`, 11개 전수 volumedetect −15.0~−20.1 dB, 미리듣기 `downloads/audio-check-20261231/diphthongs-11-fixed-preview.mp3`). 받침 대표음 7종 `tts-tmp/batchim-coda/norm-*.mp3` 6개(`윽·은·읃·을·음·읍`) 추가(`응`은 2026-12-31e 기존) → `korean/batchim.html` `FINAL_SOUNDS` = ㄱ→윽·ㄴ→은·ㄷ→읃·ㄹ→을·ㅁ→음·ㅂ→읍·ㅅ·ㅊ→읃·ㅇ→응. ① MP3 566→**572개**(4,036,624바이트 약 3.85MB, 총 454.1초, 기존 545개 바이트 동일) ② `audio-map.js` 673→**679키**(항목 572 + 별칭 107, `batchim-coda` 6, `TD_AUDIO_VERSION="20261231f"`) ③ 모든 HTML `?v=20261231f`(23개 태그, 내용 변경은 `batchim.html`뿐) · `shared/app.js` 폴백 `20261231f` ④ `work/kor_content.py`(`BATCHIM_CODA`·`BATCHIM_FINAL_SOUNDS`)·`kor_tts_gen.py`·`kor_audio_map.py`·`kor_validate.py` 갱신 **ERRORS: 0** ⑤ DESIGN LOCK 파일 변경 없음.
- 2026-12-31j(받침 대표음 7개 v2·?v=20261231g): 받침 대표음 7종(`윽·은·읃·을·음·읍·응`)을 검증 완료된 자연 원본 분할본 `tts-tmp/batchim-coda-v2/<sha1>.mp3` 7개로 교체(volumedetect −13.2~−15.7 dB, 0.30~0.53s 전수 통과: 윽 3,116B·은 4,652B·읃 3,500B·을 4,844B·음 5,036B·읍 3,116B·응 3,692B). ① MP3 572개·679키 유지, 총 4,026,256바이트(약 3.84MB)·452.8초, 바뀐 파일 7개뿐(`tts-tmp/kor-sha1-before-20261231g.json` 대조) ② `TD_AUDIO_VERSION=\"20261231g\"`·`app.js` 폴백 `20261231g`·모든 HTML `?v=20261231g`(23개 태그) ③ `work/kor_content.py`·`kor_validate.py` 갱신 **ERRORS: 0**(받침 7개 고정 해시 `tts-tmp/coda-sha1-20261231g.json`) ④ `manifest-kore.json` 7개 항목 갱신 ⑤ DESIGN LOCK 파일 변경 없음.
- 2027-01-01: 수학 7~13단원 추가(100 미만 두 자리 수·세로셈 확장). 원격 최신본 `65ace20`(`?v=20261231g`, MP3 572개) 기준으로 `math/bundle10.html`·`math/tens.html`·`math/carry1.html`·`math/borrow1.html`·`math/vertical1.html`·`math/vertical-carry.html`·`math/vertical-borrow.html` 신규 + `math/index.html` 카드 13개(5열×3행). 공통 규칙: 객관식 숫자 타일 5개·정답 위치 무작위, 상단 알약 토글로 수 모형(10묶음 막대+낱개 스티커) ON/OFF(OFF면 숫자만), 세로셈(11~13단원)은 십의 자리 파랑·일의 자리 장미 배경색 고정, 일의 자리 먼저 활성화 후 십의 자리 잠금 해제, 올림/빌림 보조 칸 ON/OFF 토글. 12단원은 일의 자리 합 ≥10일 때 십의 자리 위 올림 칸 터치로 `+1` 입력 후 십의 자리 세 수 더하기, 13단원은 빌려오기 터치 시 십의 자리 사선+`-1`·일의 자리 위 `10` 표시, 마지막 하위 단계로 일의 자리 0인 빼기 분리. 범위 검증: 단원별 문제 생성 20,000회씩 자동 검사로 덧셈 합 ≤99·뺄셈 결과 0~99·받아올림/내림 조건·자리 답 일치 확인. 수학 1~6단원·국어 전체·`shared/style.css`·`assets/todaktodak-*.png`·`assets/paper-*.png`·`assets/audio/kor/` 변경 없음, 모든 새 스크립트 태그 `?v=20261231g`. 라이브 버그·겹침·로직 범위 QA는 노랑이 담당.
- 2027-01-01: 수학 7~13단원 QA 화면·문구 버그 수정(로직·100 미만·DESIGN LOCK 무변경, `?v=20261231g` 유지). ① 12·13단원 탑바 한 줄 고정(nowrap·제목 축약 `받아올림 덧셈`/`받아내림 뺄셈`), 세로셈 수 모형 축소(막대·낱개 크기↓, visual 60%·equation 36%, 모형 한 줄)로 보드 넘침·보기 겹침 해소 ② `빌려오기` 보조 칸 nowrap·글자 축소로 한 줄 ③ 10단원 세로셈 맛보기 `.vert-sm` 축소로 가로 식 겹침 해소 ④ `numJosa()` 공통 헬퍼(끝자리 0·1·3·6·7·8 받침 → 이/을/은/이에요, 2·4·5·9 → 가/를/는/예요)로 7~13단원 조사·서술어 전부 교정 ⑤ 12단원 유형 중복 제거((두 자리)+(한 자리) → (두 자리)+(두 자리) 2단계) ⑥ 7단원 묶기 전 식은 묶기 전 상태로 표시, 묶은 뒤 식 교체(답 노출 방지) ⑦ 8단원 몇십 문제 보기를 몇십만으로 제한, 비교 정답 후 `60 > 10` 표기, 10의 보수 파란 점 대신 `?` 상자(정답 노출 방지) ⑧ 9단원 합을 11~18 균등 선택으로 바꿔 합 11 편중 완화. 검증: 단원별 문제 생성 20,000회 조사·범위·조건 자동 검사 통과, JS 문법 통과. 라이브 재검수는 노랑이 담당.
- 2027-01-01: 수학 7~13단원 재검수(`29146b5`) 마지막 1곳 수정. `math/borrow1.html` 세로셈 맛보기 prompt 조사를 `numJosa(b,"eun")`으로 교정(`15-8는` → `15-8은`), 정답 후 미리보기 `? ?`칸을 실제 답(십의 자리 빈칸·일의 자리 답)으로 채움. 검증: 맛보기 전 조합 36개 조사·정답 칸 자동 검사 오류 0, JS 문법 통과. 기존 단원·국어·DESIGN LOCK·`?v=20261231g` 무변경.
