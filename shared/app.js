/* 토닥토닥 한글·숫자 놀이터 — 공통 모듈
   설정·기록(localStorage), 사운드(WebAudio), 인접 숫자 3개 생성기,
   교사용 숨김 메뉴, 색연필 캔버스 도구, 세로 회전 안내. 외부 네트워크 없음. */
(function () {
  "use strict";
  var SETTINGS_KEY = "todaktodak.settings.v1";
  var RECORDS_KEY = "todaktodak.records.v1";
  var DEFAULTS = {
    studentName: "",
    countMin: 1,
    countMax: 10,
    orderMin: 1,
    orderMax: 10,
    orderDirection: "forward",
    splitMax: 10,
    addSub5Mode: "mixed",
    addSub10Mode: "mixed",
    soundOn: true,
    tenFrame: false,
    showStickers: true
  };

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 저장 실패 무시 */ }
  }

  var settings = Object.assign({}, DEFAULTS, loadJSON(SETTINGS_KEY, {}));
  function saveSettings() { saveJSON(SETTINGS_KEY, settings); }

  /* ---------- 기록 ---------- */
  function getRecords() { return loadJSON(RECORDS_KEY, []); }
  function addRecord(rec) {
    var records = getRecords();
    records.push({
      date: new Date().toISOString(),
      student: settings.studentName || "",
      activity: rec.activity,
      range: rec.range || "",
      total: rec.total != null ? rec.total : 1,
      firstTryCorrect: rec.firstTryCorrect || 0,
      retries: rec.retries || 0,
      completed: rec.completed != null ? rec.completed : 1
    });
    saveJSON(RECORDS_KEY, records);
  }
  function csvCell(v) {
    var s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function exportCSV() {
    var rows = [["날짜", "학생", "활동", "범위", "문제수", "첫시도정답", "재시도횟수", "완료"]];
    getRecords().forEach(function (r) {
      var d = new Date(r.date);
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      var when = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
        " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
      rows.push([when, r.student, r.activity, r.range, r.total, r.firstTryCorrect, r.retries, r.completed]);
    });
    var csv = "﻿" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "todaktodak-records.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- 사운드 (WebAudio, 파일 없음) ---------- */
  var audioCtx = null;
  var lastTapAt = 0;
  var tapSuppressed = false;
  var tapSuppressTimer = null;
  function tone(freq, startAt, dur) {
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.22, startAt + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(startAt);
    osc.stop(startAt + dur + 0.05);
  }
  /* 짧고 가벼운 클릭 pop음 (75ms) — 손가락이 닿는 순간 바로 들린다 */
  function popTone(startAt) {
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(760, startAt);
    osc.frequency.exponentialRampToValueAtTime(520, startAt + 0.055);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.16, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.075);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(startAt);
    osc.stop(startAt + 0.09);
  }
  function playSound(kind) {
    if (!settings.soundOn) return;
    if (kind !== "correct" && kind !== "wrong") {
      /* tap: 포인터다운에서 이미 눌림 소리를 낸 누름이면, 같은 누름의
         클릭 핸들러(TD.playSound("tap"))가 다시 울리지 않게 건너뛴다. */
      if (tapSuppressed) return;
      var now = (window.performance && performance.now) ? performance.now() : Date.now();
      if (now - lastTapAt < 110) return; /* 겹쳐 울림 방지 */
      lastTapAt = now;
      kind = "tap";
    }
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t = audioCtx.currentTime;
      if (kind === "correct") { tone(659, t, 0.22); tone(784, t + 0.14, 0.22); tone(1047, t + 0.28, 0.34); }
      else if (kind === "wrong") { tone(330, t, 0.25); }
      else { popTone(t); } /* tap */
    } catch (e) { /* 사운드 실패 무시 */ }
  }
  /* 눌림 pop 소리를 내고, 뒤따라오는 클릭 핸들러의 tap 소리는 한 번만 울리도록 잠근다 */
  function playPressTap() {
    if (!settings.soundOn) return;
    tapSuppressed = false;
    playSound("tap");
    tapSuppressed = true;
    if (tapSuppressTimer) clearTimeout(tapSuppressTimer);
    tapSuppressTimer = setTimeout(function () { tapSuppressed = false; tapSuppressTimer = null; }, 800);
  }


  /* ---------- 음성 읽어주기 ----------
     우선순위: shared/audio-map.js의 MP3(전체 차분한 선생님 ko-kr-storyteller-9 · 모음 21개만 Kore) → 미등록·재생 실패 시에만
     태블릿 기본 TTS(speechSynthesis, ko-KR, 오프라인)로 폴백. 소리 토글을 따르고,
     새로 읽을 때는 이전에 재생 중이던 MP3/TTS를 즉시 멈춘다. 국어 단원에서 사용.
     MP3 URL에는 audio-map.js의 TD_AUDIO_VERSION(?v=20261231c)을 붙여 이전 목소리 파일 캐시를 피한다. */
  var AUDIO_VERSION_FALLBACK = "20261231c";
  var currentAudio = null;  /* 지금 재생 중인 MP3 Audio 객체 */
  var speakToken = 0;       /* 이전 요청의 늦은 폴백이 새 재생을 덮지 않게 하는 번호표 */
  function stopSpeaking() {
    speakToken++;
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) { /* 무시 */ }
      currentAudio = null;
    }
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) { /* 무시 */ }
  }
  function audioBase() {
    /* korean/*.html·math/*.html은 한 단계 아래(../), 루트 index.html은 그대로 */
    var p = location.pathname || "";
    if (/\/korean\/[^\/]*$/.test(p) || /\/math\/[^\/]*$/.test(p)) return "../";
    return "";
  }
  function audioPathFor(text) {
    var map = window.TD_AUDIO_MAP;
    if (!map) return "";
    var key = String(text);
    if (map[key]) return map[key];
    /* 문장부호(.)가 붙거나 빠진 키도 호환 */
    var stripped = key.replace(/[\s.!?~]+$/g, "");
    if (stripped && map[stripped]) return map[stripped];
    if (map[key + "."]) return map[key + "."];
    return "";
  }
  function deviceSpeak(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "ko-KR";
      u.rate = 0.85;
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.indexOf("ko") === 0) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.speak(u);
    } catch (e) { /* 음성 실패 무시 */ }
  }
  function speak(text) {
    if (!settings.soundOn || !text) return;
    stopSpeaking();
    var token = speakToken;
    var rel = audioPathFor(text);
    if (rel && typeof Audio !== "undefined") {
      try {
        var ver = window.TD_AUDIO_VERSION || AUDIO_VERSION_FALLBACK;
        var el = new Audio(audioBase() + rel + "?v=" + ver);
        currentAudio = el;
        el.addEventListener("ended", function () { if (currentAudio === el) currentAudio = null; });
        var p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            if (currentAudio === el) currentAudio = null;
            /* 재생 실패(파일 없음·자동재생 차단) 시에만, 이 요청이 아직 최신일 때 TTS로 폴백 */
            if (token === speakToken && settings.soundOn) deviceSpeak(text);
          });
        }
        return;
      } catch (e) { currentAudio = null; }
    }
    deviceSpeak(text);
  }

  /* ---------- 인접 숫자 3개 생성기 ----------
     연속된 3개 숫자를 오름차순으로. 정답 위치(왼/중/오)는 무작위,
     직전 문제와 같은 위치 연속 반복 방지. 0·1·2 / 9·10·11 허용, 음수 제외. */
  var lastChoicePos = -1;
  function adjacentChoices(answer) {
    var positions = [0, 1, 2].filter(function (pos) { return answer - pos >= 0; });
    var candidates = positions.filter(function (pos) { return pos !== lastChoicePos; });
    if (!candidates.length) candidates = positions;
    var pos = candidates[Math.floor(Math.random() * candidates.length)];
    lastChoicePos = pos;
    var start = answer - pos;
    return [start, start + 1, start + 2];
  }

  /* 0~10 범위에서 중복 없는 5개 숫자 보기(정답 포함, 오름차순). 5단원용 */
  function fiveChoices(answer) {
    var pool = [];
    for (var n = 0; n <= 10; n++) if (n !== answer) pool.push(n);
    /* 0~10에서 정답을 제외한 4개를 무작위로 뽑아 정답과 함께 오름차순 정렬 */
    pool = shuffle(pool);
    pool = pool.slice(0, 4);
    pool.push(answer);
    pool.sort(function (x, y) { return x - y; });
    return pool;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function randInt(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }

  /* ---------- 색연필 캔버스 도구 ----------
     획을 정규화 좌표로 저장해 크기 변경에도 유지. 색 변경·되돌리기·전체 지우기. */
  function createPencil(canvas) {
    var ctx = canvas.getContext("2d");
    var strokes = [];
    var current = null;
    var color = "#e53935";
    var enabled = false;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      redraw();
    }
    function redraw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      strokes.concat(current ? [current] : []).forEach(function (s) {
        if (s.points.length < 1) return;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = Math.max(4, canvas.width * 0.008);
        ctx.beginPath();
        s.points.forEach(function (p, i) {
          var x = p[0] * canvas.width, y = p[1] * canvas.height;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        if (s.points.length === 1) ctx.lineTo(s.points[0][0] * canvas.width + 0.1, s.points[0][1] * canvas.height + 0.1);
        ctx.stroke();
      });
    }
    function pointOf(e) {
      var rect = canvas.getBoundingClientRect();
      return [(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height];
    }
    canvas.addEventListener("pointerdown", function (e) {
      if (!enabled) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      current = { color: color, points: [pointOf(e)] };
      redraw();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!enabled || !current) return;
      current.points.push(pointOf(e));
      redraw();
    });
    function finish() {
      if (current) { strokes.push(current); current = null; redraw(); }
    }
    canvas.addEventListener("pointerup", finish);
    canvas.addEventListener("pointercancel", finish);
    window.addEventListener("resize", resize);
    resize();

    return {
      setEnabled: function (on) {
        enabled = !!on;
        canvas.style.pointerEvents = enabled ? "auto" : "none";
        canvas.style.touchAction = enabled ? "none" : "";
      },
      setColor: function (c) { color = c; },
      undo: function () { strokes.pop(); redraw(); },
      clear: function () { strokes = []; current = null; redraw(); },
      refresh: resize
    };
  }

  /* ---------- 화면 공통 요소 주입 ---------- */
  function injectScenery(stage) {
    var s = document.createElement("div");
    s.className = "scenery";
    s.setAttribute("aria-hidden", "true");
    var flowers = [[8, 88, "#ff8fab"], [20, 94, "#ffd54f"], [88, 90, "#ff8fab"], [76, 95, "#ffffff"], [45, 96, "#ffb74d"]];
    s.innerHTML = '<div class="sun"></div><div class="cloud c1"></div><div class="cloud c2"></div>' +
      '<div class="cloud c3"></div><div class="hill h1"></div><div class="hill h2"></div>' +
      flowers.map(function (f) {
        return '<div class="flower" style="left:' + f[0] + '%;top:' + f[1] + '%;background:' + f[2] + '"></div>';
      }).join("");
    stage.insertBefore(s, stage.firstChild);
  }

  function injectRotateOverlay() {
    var ALLOW_PORTRAIT_KEY = "todaktodak_allow_portrait";
    var o = document.createElement("div");
    o.className = "rotate-overlay";
    o.innerHTML = '<div class="r-icon">🔄</div><div class="r-text">가로로 돌려주세요</div>' +
      '<button type="button" class="r-dismiss">세로로 그냥 보기</button>';
    document.body.appendChild(o);
    try {
      if (sessionStorage.getItem(ALLOW_PORTRAIT_KEY) === "1") {
        document.body.classList.add("allow-portrait");
      }
    } catch (e) { /* 스토리지 차단 무시 */ }
    o.querySelector(".r-dismiss").addEventListener("click", function () {
      try { sessionStorage.setItem(ALLOW_PORTRAIT_KEY, "1"); } catch (e) { /* 무시 */ }
      document.body.classList.add("allow-portrait");
      fitPortraitStage();
    });
  }

  /* ---------- 세로로 그냥 보기: 16:10 화면을 태블릿 기준 크기(1000×625)로 그린 뒤
     화면 폭에 맞게 축소한다. 세로+allow-portrait일 때만 적용되어 가로 화면에는 영향 0. */
  var PORTRAIT_BASE_W = 1000;
  var PORTRAIT_BASE_H = 625;
  function fitPortraitStage() {
    var stage = document.querySelector(".stage");
    if (!stage) return;
    var portrait = window.matchMedia("(orientation: portrait)").matches;
    var allowed = document.body.classList.contains("allow-portrait");
    var wasFit = document.body.classList.contains("portrait-fit");
    var prevW = stage.style.width, prevH = stage.style.height, prevT = stage.style.transform;
    if (!portrait || !allowed) {
      document.body.classList.remove("portrait-fit");
      stage.style.width = "";
      stage.style.height = "";
      stage.style.flex = "";
      stage.style.transform = "";
    } else {
      var scale = Math.min(window.innerWidth / PORTRAIT_BASE_W, window.innerHeight / PORTRAIT_BASE_H);
      document.body.classList.add("portrait-fit");
      stage.style.width = PORTRAIT_BASE_W + "px";
      stage.style.height = PORTRAIT_BASE_H + "px";
      stage.style.flex = "none";
      stage.style.transform = "scale(" + scale + ")";
      stage.style.transformOrigin = "center center";
    }
    var changed = wasFit !== document.body.classList.contains("portrait-fit") ||
      prevW !== stage.style.width || prevH !== stage.style.height || prevT !== stage.style.transform;
    /* 스테이지 크기·배율이 바뀌면 페이지들이 좌표를 다시 계산하도록 resize를 알린다
       (다음 호출에서는 changed=false라 재진입하지 않음) */
    if (changed) window.dispatchEvent(new Event("resize"));
  }

  function soundButton() {
    var b = document.createElement("button");
    b.className = "sound-btn";
    b.type = "button";
    b.setAttribute("aria-label", "소리 켜기/끄기");
    function render() { b.textContent = settings.soundOn ? "🔊" : "🔇"; }
    b.addEventListener("click", function () {
      settings.soundOn = !settings.soundOn;
      saveSettings();
      render();
      if (settings.soundOn) playSound("tap"); else stopSpeaking();
    });
    render();
    return b;
  }

  /* ---------- 교사용 숨김 메뉴 (모서리 2초 길게 누르기) ---------- */
  function injectTeacherMenu(stage, onSettingsChanged) {
    var corner = document.createElement("button");
    corner.className = "teacher-corner";
    corner.type = "button";
    corner.textContent = "⚙️";
    corner.setAttribute("aria-label", "교사용 메뉴 (길게 누르기)");
    stage.appendChild(corner);

    var modal = document.createElement("div");
    modal.className = "teacher-modal";
    modal.innerHTML =
      '<div class="teacher-box" role="dialog" aria-label="교사용 메뉴">' +
      "<h2>⚙️ 교사용 메뉴</h2>" +
      '<div class="teacher-row"><label for="t-name">학생 이름/번호</label>' +
      '<input type="text" id="t-name" maxlength="20" placeholder="예: 1번"></div>' +
      '<div class="teacher-row"><label>수 세기 범위</label>' +
      '<select id="t-min"></select><span>~</span><select id="t-max"></select></div>' +
      '<div class="teacher-row"><label>수의 순서 범위</label>' +
      '<select id="t-order-min"></select><span>~</span><select id="t-order-max"></select>' +
      '<button type="button" class="t-btn" id="t-order-dir"></button></div>' +
      '<div class="teacher-row"><label>모으기·가르기 최대 수</label>' +
      '<select id="t-split-max"></select><span>(3부터 이 수까지)</span></div>' +
      '<div class="teacher-row"><label>5 이하 더하기·빼기</label>' +
      '<button type="button" class="t-btn" id="t-addsub5-mode"></button></div>' +
      '<div class="teacher-row"><label>10 이하 더하기·빼기</label>' +
      '<button type="button" class="t-btn" id="t-addsub10-mode"></button></div>' +
      '<div class="teacher-row"><label>소리</label>' +
      '<button type="button" class="t-btn" id="t-sound"></button>' +
      '<label style="min-width:auto">텐프레임</label>' +
      '<button type="button" class="t-btn" id="t-ten"></button>' +
      '<label style="min-width:auto">스티커 보기</label>' +
      '<button type="button" class="t-btn" id="t-stickers"></button></div>' +
      '<div class="teacher-row"><button type="button" class="t-btn primary" id="t-save">저장하고 닫기</button></div>' +
      "<h3>학습 기록</h3>" +
      '<div class="record-list" id="t-records"></div>' +
      '<div class="teacher-row" style="margin-top:16px">' +
      '<button type="button" class="t-btn" id="t-csv">기록 내보내기 (CSV)</button>' +
      '<button type="button" class="t-btn danger" id="t-reset">기록·설정 초기화</button>' +
      '<button type="button" class="t-btn" id="t-close">닫기</button></div>' +
      "</div>";
    document.body.appendChild(modal);

    var minSel = modal.querySelector("#t-min");
    var maxSel = modal.querySelector("#t-max");
    var orderMinSel = modal.querySelector("#t-order-min");
    var splitMaxSel = modal.querySelector("#t-split-max");
    var orderMaxSel = modal.querySelector("#t-order-max");
    for (var i = 1; i <= 10; i++) {
      minSel.appendChild(new Option(String(i), String(i)));
      maxSel.appendChild(new Option(String(i), String(i)));
      orderMinSel.appendChild(new Option(String(i), String(i)));
      orderMaxSel.appendChild(new Option(String(i), String(i)));
      if (i >= 3) splitMaxSel.appendChild(new Option(String(i), String(i)));
    }
    var nameInput = modal.querySelector("#t-name");
    var soundBtn = modal.querySelector("#t-sound");
    var tenBtn = modal.querySelector("#t-ten");
    var stickersBtn = modal.querySelector("#t-stickers");
    var orderDirBtn = modal.querySelector("#t-order-dir");
    var addSub5ModeBtn = modal.querySelector("#t-addsub5-mode");
    var addSub10ModeBtn = modal.querySelector("#t-addsub10-mode");

    function renderToggles() {
      soundBtn.textContent = settings.soundOn ? "켜짐 🔊" : "꺼짐 🔇";
      tenBtn.textContent = settings.tenFrame ? "켜짐" : "꺼짐";
      stickersBtn.textContent = settings.showStickers !== false ? "켜짐" : "꺼짐";
      orderDirBtn.textContent = settings.orderDirection === "backward" ? "역순 10→1" : "정순 1→10";
      addSub5ModeBtn.textContent = settings.addSub5Mode === "add" ? "더하기만 ＋"
        : settings.addSub5Mode === "sub" ? "빼기만 −" : "혼합 ＋ −";
      addSub10ModeBtn.textContent = settings.addSub10Mode === "add" ? "더하기만 ＋"
        : settings.addSub10Mode === "sub" ? "빼기만 −" : "혼합 ＋ −";
    }
    function renderRecords() {
      var records = getRecords();
      var box = modal.querySelector("#t-records");
      if (!records.length) { box.textContent = "아직 기록이 없어요."; return; }
      var total = 0, first = 0, retries = 0;
      records.forEach(function (r) { total += r.total; first += r.firstTryCorrect; retries += r.retries; });
      var recent = records.slice(-8).reverse().map(function (r) {
        var d = new Date(r.date);
        return (d.getMonth() + 1) + "/" + d.getDate() + " " + r.activity +
          " (" + r.range + ") 첫 시도 정답 " + r.firstTryCorrect + "/" + r.total +
          ", 재시도 " + r.retries + "회";
      });
      box.innerHTML = "<b>전체 " + total + "문제 · 첫 시도 정답 " + first + " · 재시도 " + retries + "회</b><br>" +
        recent.map(function (s) { return s.replace(/</g, "&lt;"); }).join("<br>");
    }
    function open() {
      nameInput.value = settings.studentName;
      minSel.value = String(settings.countMin);
      maxSel.value = String(settings.countMax);
      orderMinSel.value = String(settings.orderMin);
      orderMaxSel.value = String(settings.orderMax);
      splitMaxSel.value = String(Math.max(3, Math.min(10, settings.splitMax || 10)));
      renderToggles();
      renderRecords();
      modal.classList.add("open");
    }
    function close() { modal.classList.remove("open"); }

    soundBtn.addEventListener("click", function () {
      settings.soundOn = !settings.soundOn;
      renderToggles();
      if (!settings.soundOn) stopSpeaking();
    });
    tenBtn.addEventListener("click", function () { settings.tenFrame = !settings.tenFrame; renderToggles(); });
    stickersBtn.addEventListener("click", function () {
      settings.showStickers = settings.showStickers === false ? true : false;
      renderToggles();
    });
    orderDirBtn.addEventListener("click", function () {
      settings.orderDirection = settings.orderDirection === "backward" ? "forward" : "backward";
      renderToggles();
    });
    addSub5ModeBtn.addEventListener("click", function () {
      settings.addSub5Mode = settings.addSub5Mode === "mixed" ? "add"
        : settings.addSub5Mode === "add" ? "sub" : "mixed";
      renderToggles();
    });
    addSub10ModeBtn.addEventListener("click", function () {
      settings.addSub10Mode = settings.addSub10Mode === "mixed" ? "add"
        : settings.addSub10Mode === "add" ? "sub" : "mixed";
      renderToggles();
    });
    modal.querySelector("#t-save").addEventListener("click", function () {
      var lo = parseInt(minSel.value, 10), hi = parseInt(maxSel.value, 10);
      if (lo > hi) { var t = lo; lo = hi; hi = t; }
      var oLo = parseInt(orderMinSel.value, 10), oHi = parseInt(orderMaxSel.value, 10);
      if (oLo > oHi) { var ot = oLo; oLo = oHi; oHi = ot; }
      /* 수의 순서는 빈칸 앞뒤를 볼 수 있게 최소 4개 숫자를 확보 */
      if (oHi - oLo < 3) { oHi = Math.min(10, oLo + 3); oLo = oHi - 3; }
      settings.studentName = nameInput.value.trim();
      settings.countMin = lo;
      settings.countMax = hi;
      settings.orderMin = oLo;
      settings.orderMax = oHi;
      settings.splitMax = Math.max(3, Math.min(10, parseInt(splitMaxSel.value, 10) || 10));
      saveSettings();
      close();
      if (onSettingsChanged) onSettingsChanged(settings);
    });
    modal.querySelector("#t-csv").addEventListener("click", exportCSV);
    modal.querySelector("#t-reset").addEventListener("click", function () {
      if (!window.confirm("기록과 설정을 모두 지울까요?")) return;
      try {
        localStorage.removeItem(RECORDS_KEY);
        localStorage.removeItem(SETTINGS_KEY);
      } catch (e) { /* 무시 */ }
      settings = Object.assign({}, DEFAULTS);
      renderToggles();
      renderRecords();
      nameInput.value = "";
      minSel.value = "1"; maxSel.value = "10";
      orderMinSel.value = "1"; orderMaxSel.value = "10"; splitMaxSel.value = "10";
      if (onSettingsChanged) onSettingsChanged(settings);
    });
    modal.querySelector("#t-close").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });

    var timer = null;
    corner.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      timer = setTimeout(open, 2000);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
      corner.addEventListener(ev, function () { if (timer) { clearTimeout(timer); timer = null; } });
    });
    return { open: open };
  }

  /* ---------- 공통 터치(눌림) 피드백 + 페이지 이동 로딩 표시 ----------
     - pointerdown 즉시 .is-pressed: 모바일 웹뷰/터치스크린에서 :active가 씹혀도 항상 보인다.
     - a[href] 내부 이동 클릭 시 즉시 '열고 있어요...' 종이 카드 + 통통 튀는 점 오버레이.
     - pageshow(bfcache 뒤로 가기) 시 오버레이를 자동으로 숨긴다. */
  var PRESS_SELECTOR = "button, a[href], [role='button'], .big-card, .choice, .next-btn, .home-btn, " +
    ".pill-btn, .sound-btn, .mode-btn, .done-btn, .color-dot, .t-btn, .r-dismiss, .hotspot, " +
    ".menu-card, .tool-btn, .back-btn, a.card, .berry-wrap, .tf-cell";
  var SOUND_SELECTOR = "button, a[href], .big-card, .choice, .next-btn, .home-btn, .pill-btn, " +
    ".sound-btn, .mode-btn, .done-btn, .color-dot, .t-btn, .r-dismiss, .hotspot, .menu-card, " +
    ".tool-btn, .back-btn, a.card";
  var pressedEl = null;
  var pressedAt = 0;
  var releaseTimer = null;
  var feedbackReady = false;
  var loadingEl = null;
  var loadingTimer = null;

  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  function isPressable(el) {
    if (!el || el.disabled) return false;
    if (el.getAttribute && el.getAttribute("aria-disabled") === "true") return false;
    if (el.classList && el.classList.contains("gone")) return false;
    return true;
  }
  function pressStart(el, withSound) {
    if (!isPressable(el)) return;
    if (releaseTimer) { clearTimeout(releaseTimer); releaseTimer = null; }
    if (pressedEl && pressedEl !== el) pressedEl.classList.remove("is-pressed");
    pressedEl = el;
    pressedAt = nowMs();
    el.classList.add("is-pressed");
    if (withSound && el.matches(SOUND_SELECTOR) && !el.classList.contains("teacher-corner")) {
      playPressTap();
    }
  }
  function scheduleRelease() {
    if (!pressedEl) return;
    var el = pressedEl;
    var wait = Math.max(0, 120 - (nowMs() - pressedAt)); /* 짧은 탭도 120ms는 보이게 */
    if (releaseTimer) clearTimeout(releaseTimer);
    releaseTimer = setTimeout(function () {
      if (pressedEl === el) pressedEl = null;
      el.classList.remove("is-pressed");
      releaseTimer = null;
    }, wait);
  }
  function onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("input, select, textarea, option")) return;
    var el = t.closest(PRESS_SELECTOR);
    if (!el) return;
    pressStart(el, true);
  }
  function onPointerEnd(e) {
    if (!pressedEl) return;
    if (e && e.pointerType === "mouse" && e.button !== 0) return;
    scheduleRelease();
  }
  function onPointerMove(e) {
    if (!pressedEl || releaseTimer) return;
    var t = e.target;
    if (t && t.contains && pressedEl.contains(t)) return;
    /* 마우스로 버튼 밖으로 끌고 나가면 눌림 해제 */
    if (e.pointerType === "mouse") scheduleRelease();
  }

  function injectLoadingOverlay() {
    if (loadingEl) return;
    loadingEl = document.createElement("div");
    loadingEl.className = "td-loading";
    loadingEl.id = "td-loading";
    loadingEl.setAttribute("role", "status");
    loadingEl.setAttribute("aria-live", "polite");
    loadingEl.setAttribute("aria-hidden", "true");
    loadingEl.innerHTML = '<div class="td-loading-card">' +
      '<span class="td-loading-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="td-loading-text">열고 있어요...</span></div>';
    document.body.appendChild(loadingEl);
  }
  function showLoading() {
    injectLoadingOverlay();
    loadingEl.classList.add("show");
    loadingEl.setAttribute("aria-hidden", "false");
    if (loadingTimer) clearTimeout(loadingTimer);
    loadingTimer = setTimeout(hideLoading, 15000); /* 이동이 오래 걸려도 갇히지 않게 */
  }
  function hideLoading() {
    if (loadingTimer) { clearTimeout(loadingTimer); loadingTimer = null; }
    if (loadingEl) {
      loadingEl.classList.remove("show");
      loadingEl.setAttribute("aria-hidden", "true");
    }
    if (releaseTimer) { clearTimeout(releaseTimer); releaseTimer = null; }
    if (pressedEl) { pressedEl.classList.remove("is-pressed"); pressedEl = null; }
  }

  function shouldShowLoading(a, e) {
    if (e.defaultPrevented || e.button !== 0) return false;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
    if (a.hasAttribute("download") || a.hasAttribute("data-no-loading")) return false;
    if (a.target && a.target !== "_self") return false;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return false; }
    if (url.protocol !== location.protocol || url.host !== location.host) return false;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return false;
    return true;
  }

  function onClick(e) {
    /* 클릭 버블 단계(요소 핸들러 다음): 이번 누름의 tap 잠금을 풀어 다음 누름을 준비 */
    tapSuppressed = false;
    if (tapSuppressTimer) { clearTimeout(tapSuppressTimer); tapSuppressTimer = null; }

    var t = e.target;
    if (!t || !t.closest) return;
    var el = t.closest(PRESS_SELECTOR);
    /* 키보드(Enter/Space, detail 0)로 눌렀을 때도 짧게 눌림 표시 + 소리 */
    if (el && isPressable(el) && e.detail === 0) {
      pressStart(el, false);
      if (el.matches(SOUND_SELECTOR) && !el.classList.contains("teacher-corner")) playPressTap();
      scheduleRelease();
    }
    var a = t.closest("a[href]");
    if (a && shouldShowLoading(a, e)) showLoading();
  }

  function initTouchFeedback() {
    if (feedbackReady) return;
    feedbackReady = true;
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("pointerup", onPointerEnd, true);
    document.addEventListener("pointercancel", onPointerEnd, true);
    document.addEventListener("pointermove", onPointerMove, true);
    document.addEventListener("click", onClick, false);
    window.addEventListener("pageshow", hideLoading); /* bfcache 뒤로 가기: 로딩 화면 해제 */
    window.addEventListener("popstate", hideLoading);
    window.addEventListener("blur", function () { if (pressedEl) scheduleRelease(); });
  }

  /* ---------- 초기화 ---------- */
  function init(opts) {
    opts = opts || {};
    var stage = document.querySelector(".stage");
    if (stage) {
      injectScenery(stage);
      injectTeacherMenu(stage, opts.onSettingsChanged);
    }
    injectRotateOverlay();
    fitPortraitStage();
    window.addEventListener("resize", fitPortraitStage);
    window.addEventListener("orientationchange", fitPortraitStage);
    var slot = document.querySelector("[data-sound-slot]");
    if (slot) slot.appendChild(soundButton());
    injectLoadingOverlay();
    initTouchFeedback();
  }

  window.TD = {
    init: init,
    get settings() { return settings; },
    saveSettings: saveSettings,
    addRecord: addRecord,
    getRecords: getRecords,
    exportCSV: exportCSV,
    playSound: playSound,
    speak: speak,
    stopSpeak: stopSpeaking,
    playTap: function () { playSound("tap"); },
    sound: {
      playTap: function () { playSound("tap"); },
      play: playSound
    },
    showLoading: showLoading,
    hideLoading: hideLoading,
    adjacentChoices: adjacentChoices,
    fiveChoices: fiveChoices,
    shuffle: shuffle,
    randInt: randInt,
    createPencil: createPencil
  };
})();
