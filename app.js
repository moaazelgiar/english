/* إنجليزي كل يوم — التطبيق */
(function () {
  "use strict";
  var KEY = "ekd_v1";
  var COURSE = window.COURSE;
  var app = document.getElementById("app");
  var toastEl = document.getElementById("toast");
  var state = load();
  var view = { name: "home" };
  var lesson = null;

  /* ---------- state ---------- */
  function load() {
    var d = { xp: 0, streak: 0, last: null, done: {}, lastLesson: null };
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var p = JSON.parse(raw); for (var k in d) if (p[k] !== undefined) d[k] = p[k]; }
    } catch (e) {}
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function today() {
    var n = new Date();
    return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  }
  function yesterday() {
    var n = new Date(); n.setDate(n.getDate() - 1);
    return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  }
  function touchStreak() {
    var t = today();
    if (state.last === t) return;
    state.streak = state.last === yesterday() ? (state.streak || 0) + 1 : 1;
    state.last = t;
  }
  function allLessons() { var out = []; COURSE.units.forEach(function (u) { u.lessons.forEach(function (l) { out.push({ unit: u, lesson: l }); }); }); return out; }
  function doneCount() { return allLessons().filter(function (x) { return state.done[x.lesson.id]; }).length; }

  /* ---------- helpers ---------- */
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  var ICONS = {
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c.5 3.2-.8 4.7-2.3 6.2C8 10.1 5.8 12 5.8 15.1a6.2 6.2 0 0 0 12.4 0c0-2.3-1-3.9-2.3-5.4-.5 1.1-1.2 1.8-2.1 2.2.4-3-.5-5.8-1.8-7.6-.9-1.3-1.9-2.2-2-2.1z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.95 6.1 6.65.92-4.85 4.62 1.2 6.6L12 17.5l-5.95 3.14 1.2-6.6L2.4 9.42l6.65-.92z"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.2h3.6L13 5v14l-5.4-4.2H4z"/><path d="M16 8.6a5 5 0 0 1 0 6.8M18.4 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h11v2H20v3.2a4.2 4.2 0 0 1-4.2 4.2h-.5A5.6 5.6 0 0 1 13 15.4V17.5h2.6V20H8.4v-2.5H11v-2.1a5.6 5.6 0 0 1-2.3-3h-.5A4.2 4.2 0 0 1 4 8.2V5h2.5V3zm0 4H6v1.2c0 .7.5 1.2 1.2 1.2H7V7zm11 0v2.4h-.2c.7 0 1.2-.5 1.2-1.2V7H17.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 17.3 4.8 12.5l1.9-1.9 2.9 2.9 7.7-7.7 1.9 1.9z"/></svg>'
  };
  function icon(name, cls) { return '<span class="ic' + (cls ? " " + cls : "") + '">' + ICONS[name] + '</span>'; }

  function norm(s) {
    return String(s).toLowerCase().replace(/[.,!?;:'"’]/g, "").replace(/\s+/g, " ").trim();
  }

  /* ---------- speech ---------- */
  var voice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = window.speechSynthesis.getVoices() || [];
    voice = vs.filter(function (v) { return /^en[-_]/i.test(v.lang); }).sort(function (a, b) {
      var score = function (v) { return (v.lang.toLowerCase() === "en-us" ? 2 : 0) + (v.localService ? 1 : 0); };
      return score(b) - score(a);
    })[0] || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) { toast("جهازك مش بيدعم النطق"); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.85; u.pitch = 1;
      if (voice) u.voice = voice;
      window.speechSynthesis.speak(u);
    } catch (e) { toast("مش قادر يشغّل الصوت"); }
  }

  /* ---------- top bar ---------- */
  function topBar() {
    return el(
      '<div class="top">' +
        '<div class="brand"><div class="logo">A</div><div><h1>إنجليزي كل يوم</h1><span>دروس قصيرة بالعربي</span></div></div>' +
        '<div class="stats">' +
          '<div class="stat">' + icon("flame", "flame") + '<span>' + (state.streak || 0) + '</span></div>' +
          '<div class="stat">' + icon("star", "star") + '<span>' + (state.xp || 0) + '</span></div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ---------- home ---------- */
  function renderHome() {
    view = { name: "home" };
    app.innerHTML = "";
    app.appendChild(topBar());

    var total = allLessons().length, done = doneCount();
    var pct = Math.round((done / total) * 100);
    var hour = new Date().getHours();
    var hello = hour < 12 ? "صباح الخير" : hour < 18 ? "نهارك سعيد" : "مساء الخير";

    var hero = el(
      '<div class="hero">' +
        '<h2>' + hello + '</h2>' +
        '<p>' + (done === 0 ? "أول درس بياخد ٥ دقايق بس. يلا نبدأ." : done === total ? "خلصت الكورس كله. جامد!" : "كمّل من حيث ما وقفت، درس كل مرة.") + '</p>' +
        '<div class="hero-row">' +
          '<div class="pill"><b>' + done + " من " + total + '</b><span>دروس خلصتها</span></div>' +
          '<div class="pill"><b>' + (state.streak || 0) + '</b><span>يوم ورا بعض</span></div>' +
          '<div class="pill"><b>' + (state.xp || 0) + '</b><span>نقطة</span></div>' +
        '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '</div>'
    );
    app.appendChild(hero);

    var nextBtnWrap = el('<div></div>');
    var next = allLessons().filter(function (x) { return !state.done[x.lesson.id]; })[0];
    if (next) {
      var b = el('<button class="btn gold">' + (done === 0 ? "ابدأ أول درس" : "كمّل: " + esc(next.lesson.title)) + '</button>');
      b.onclick = function () { openLesson(next.lesson); };
      nextBtnWrap.appendChild(b);
      nextBtnWrap.style.marginTop = "4px";
      app.appendChild(nextBtnWrap);
    }

    app.appendChild(el('<div class="sec-title"><h3>الكورس</h3><span>' + total + ' درس</span></div>'));

    COURSE.units.forEach(function (u, ui) {
      var unitDone = u.lessons.filter(function (l) { return state.done[l.id]; }).length;
      var box = el(
        '<div class="unit">' +
          '<div class="unit-head"><div class="num">' + (ui + 1) + '</div>' +
            '<div><h4>' + esc(u.title) + '</h4><small>' + esc(u.subtitle) + ' · ' + unitDone + "/" + u.lessons.length + '</small></div>' +
          '</div>' +
        '</div>'
      );
      u.lessons.forEach(function (l) {
        var isDone = !!state.done[l.id];
        var row = el(
          '<button class="lesson' + (isDone ? " done" : "") + '">' +
            '<span class="dot">' + (isDone ? "✓" : "▶") + '</span>' +
            '<span class="txt"><b>' + esc(l.title) + '</b><small>' + esc(l.subtitle) + '</small></span>' +
            '<span class="go">‹</span>' +
          '</button>'
        );
        row.onclick = function () { openLesson(l); };
        box.appendChild(row);
      });
      app.appendChild(box);
    });

    app.appendChild(el('<p class="center-note">كل حاجة محفوظة على موبايلك لوحده.<br>مفيش حساب ولا تسجيل ولا سيرفر.</p>'));
  }

  /* ---------- lesson ---------- */
  function buildSteps(l) {
    var steps = [];
    l.vocab.forEach(function (v) { steps.push({ kind: "vocab", v: v }); });
    steps.push({ kind: "grammar" });
    l.exercises.forEach(function (e, i) { steps.push({ kind: "ex", e: e, n: i }); });
    return steps;
  }

  function openLesson(l) {
    lesson = { data: l, steps: buildSteps(l), i: 0, correct: 0, total: l.exercises.length, xp: 0, answered: {} };
    state.lastLesson = l.id; save();
    renderStep();
  }

  function progressPct() {
    return Math.round((lesson.i / lesson.steps.length) * 100);
  }

  function lessonHeader() {
    var wrap = el('<div class="lesson-top"></div>');
    var back = el('<button class="icon-btn" aria-label="رجوع">✕</button>');
    back.onclick = function () { if (confirm("تحب تخرج من الدرس؟ تقدمك في الدرس ده هيبدأ من الأول.")) renderHome(); };
    wrap.appendChild(back);
    var p = el('<div class="prog"><i style="width:' + progressPct() + '%"></i></div>');
    wrap.appendChild(p);
    return wrap;
  }

  function renderStep() {
    app.innerHTML = "";
    app.appendChild(lessonHeader());
    var step = lesson.steps[lesson.i];
    if (!step) return renderResult();
    if (step.kind === "vocab") return renderVocab(step.v);
    if (step.kind === "grammar") return renderGrammar();
    return renderExercise(step.e, step.n);
  }

  function nextStep() { lesson.i++; renderStep(); window.scrollTo({ top: 0, behavior: "smooth" }); }

  function renderVocab(v) {
    var card = el(
      '<div class="card">' +
        '<p class="sub">كلمة جديدة · اضغط على الزرار تسمع النطق</p>' +
        '<div class="word">' +
          '<div><div class="en-big en">' + esc(v.en) + '</div><div class="ar-big">' + esc(v.ar) + '</div></div>' +
          '<button class="speak" aria-label="اسمع النطق">' + icon("speaker") + '</button>' +
        '</div>' +
        '<div class="example">' +
          '<div class="ex-row"><button class="mini" aria-label="اسمع المثال">' + icon("speaker") + '</button>' +
          '<span class="en">' + esc(v.ex) + '</span></div>' +
          '<div class="ar">' + esc(v.exAr) + '</div>' +
        '</div>' +
      '</div>'
    );
    card.querySelectorAll(".speak, .mini").forEach(function (b, idx) {
      b.onclick = function () { speak(idx === 0 ? v.en : v.ex); };
    });
    app.appendChild(card);
    var btn = el('<button class="btn">التالي</button>');
    btn.onclick = nextStep;
    app.appendChild(btn);
  }

  function renderGrammar() {
    var g = lesson.data.grammar;
    var card = el('<div class="card"><h2>' + esc(g.title) + '</h2><div class="g-body">' + g.html + '</div></div>');
    app.appendChild(card);
    var btn = el('<button class="btn">فهمت، يلا التدريبات</button>');
    btn.onclick = nextStep;
    app.appendChild(btn);
  }

  function renderExercise(e, n) {
    var card = el('<div class="card"></div>');
    card.appendChild(el('<p class="sub">تدريب ' + (n + 1) + ' من ' + lesson.total + '</p>'));

    if (e.t === "choice") {
      card.appendChild(el('<p class="q-en en">' + esc(e.q).replace(/___/g, '<span class="blank"></span>') + '</p>'));
      card.appendChild(el('<p class="q-ar">' + esc(e.ar) + '</p>'));
      var opts = el('<div class="opts"></div>');
      var picked = -1;
      e.opts.forEach(function (o, i) {
        var b = el('<button class="opt"><span class="k">' + (i + 1) + '</span><span class="en">' + esc(o) + '</span></button>');
        b.onclick = function () {
          if (card.dataset.locked) return;
          picked = i;
          opts.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
          checkBtn.disabled = false;
        };
        opts.appendChild(b);
      });
      card.appendChild(opts);
      var checkBtn = el('<button class="btn" disabled>تحقق</button>');
      var fb = el('<div class="fb"></div>');
      card.appendChild(fb);
      card.appendChild(checkBtn);
      checkBtn.onclick = function () {
        if (card.dataset.locked) { nextStep(); return; }
        var ok = picked === e.a;
        card.dataset.locked = "1";
        opts.querySelectorAll(".opt").forEach(function (x, i) {
          if (i === e.a) x.classList.add("ok");
          else if (i === picked) x.classList.add("bad");
        });
        showFeedback(fb, ok, e, e.opts[e.a]);
        checkBtn.textContent = lesson.i + 1 >= lesson.steps.length ? "خلص الدرس" : "التالي";
        checkBtn.disabled = false;
        if (ok) score(true, fb);
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      };
    }

    if (e.t === "type") {
      card.appendChild(el('<p class="q-en en">' + esc(e.q).replace(/___/g, '<span class="blank"></span>') + '</p>'));
      card.appendChild(el('<p class="q-ar">' + esc(e.ar) + '</p>'));
      var inp = el('<input class="answer" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="اكتب الإجابة بالإنجليزي">');
      card.appendChild(inp);
      if (e.hint) card.appendChild(el('<p class="q-ar" style="margin:10px 0 0">مساعدة: ' + esc(e.hint) + '</p>'));
      var checkBtn2 = el('<button class="btn" disabled>تحقق</button>');
      var fb2 = el('<div class="fb"></div>');
      card.appendChild(fb2); card.appendChild(checkBtn2);
      inp.addEventListener("input", function () { checkBtn2.disabled = inp.value.trim() === ""; });
      inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && !checkBtn2.disabled) checkBtn2.click(); });
      checkBtn2.onclick = function () {
        if (card.dataset.locked) { nextStep(); return; }
        var val = inp.value;
        var ok = (e.a || []).some(function (x) { return norm(x) === norm(val); });
        card.dataset.locked = "1";
        inp.classList.add(ok ? "ok" : "bad");
        inp.disabled = true;
        showFeedback(fb2, ok, e, e.a[0]);
        checkBtn2.textContent = lesson.i + 1 >= lesson.steps.length ? "خلص الدرس" : "التالي";
        if (ok) score(true, fb2);
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      };
    }

    if (e.t === "order") {
      card.appendChild(el('<p class="q-ar">' + esc(e.q) + '</p>'));
      card.appendChild(el('<p class="q-ar" style="margin:0 0 14px">' + esc(e.ar) + '</p>'));
      var slot = el('<div class="slot"></div>');
      var pool = el('<div class="words"></div>');
      card.appendChild(slot); card.appendChild(pool);
      var chosen = [];
      var shuffled = e.words.slice().sort(function () { return Math.random() - 0.5; });
      shuffled.forEach(function (w, i) {
        var c = el('<button class="chip en">' + esc(w) + '</button>');
        c.onclick = function () {
          if (card.dataset.locked || c.classList.contains("used")) return;
          c.classList.add("used");
          var sc = el('<button class="chip en">' + esc(w) + '</button>');
          sc.onclick = function () {
            if (card.dataset.locked) return;
            sc.remove(); c.classList.remove("used");
            chosen = chosen.filter(function (x) { return x !== sc; });
            checkBtn3.disabled = chosen.length !== e.words.length;
          };
          slot.appendChild(sc); chosen.push(sc);
          checkBtn3.disabled = chosen.length !== e.words.length;
        };
        pool.appendChild(c);
      });
      var checkBtn3 = el('<button class="btn" disabled>تحقق</button>');
      var fb3 = el('<div class="fb"></div>');
      card.appendChild(fb3); card.appendChild(checkBtn3);
      checkBtn3.onclick = function () {
        if (card.dataset.locked) { nextStep(); return; }
        var sent = chosen.map(function (c) { return c.textContent; }).join(" ");
        var ok = norm(sent) === norm(e.a);
        card.dataset.locked = "1";
        showFeedback(fb3, ok, e, e.a);
        checkBtn3.textContent = lesson.i + 1 >= lesson.steps.length ? "خلص الدرس" : "التالي";
        if (ok) score(true, fb3);
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      };
    }

    app.appendChild(card);
  }

  function score(ok) {
    if (!ok) return;
    lesson.xp += 10;
  }

  function showFeedback(fb, ok, e, correctText) {
    fb.className = "fb show " + (ok ? "good" : "bad");
    fb.innerHTML = ok
      ? '<b>' + icon("check") + ' صح</b>' + esc(e.why || "")
      : '<b>مش أوي</b>الإجابة الصح: <span class="en">' + esc(correctText) + '</span>' + (e.why ? " — " + esc(e.why) : "");
  }

  function renderResult() {
    var total = lesson.total;
    var correct = lesson.steps.filter(function (s) { return s.kind === "ex"; });
    var earned = lesson.xp;
    var wasDone = !!state.done[lesson.data.id];
    state.xp = (state.xp || 0) + earned;
    state.done[lesson.data.id] = true;
    touchStreak();
    save();

    app.innerHTML = "";
    app.appendChild(lessonHeader());
    var card = el(
      '<div class="card result">' +
        '<div class="big">' + icon("trophy") + '</div>' +
        '<h2>' + (wasDone ? "مراجعة حلوة" : "خلصت الدرس") + '</h2>' +
        '<p class="score">' + esc(lesson.data.title) + '</p>' +
        '<div class="xp">' + icon("star", "star") + '<span>كسبت ' + earned + ' نقطة</span></div>' +
        '<p class="center-note">إجمالي نقاطك: <b>' + state.xp + '</b> · أيام ورا بعض: <b>' + state.streak + '</b></p>' +
      '</div>'
    );
    app.appendChild(card);

    var idx = allLessons().findIndex(function (x) { return x.lesson.id === lesson.data.id; });
    var nxt = allLessons()[idx + 1];
    if (nxt) {
      var b = el('<button class="btn">الدرس الجاي: ' + esc(nxt.lesson.title) + '</button>');
      b.onclick = function () { openLesson(nxt.lesson); };
      app.appendChild(b);
    }
    var h = el('<button class="btn ghost">الرئيسية</button>');
    h.onclick = renderHome;
    app.appendChild(h);
  }

  /* روابط مباشرة: #/l/<lesson-id> أو #/l/<id>/<step> */
  function fromHash() {
    var m = /^#\/l\/([a-z0-9]+)(?:\/(\d+))?/.exec(location.hash || "");
    if (!m) return false;
    var found = allLessons().filter(function (x) { return x.lesson.id === m[1]; })[0];
    if (!found) return false;
    openLesson(found.lesson);
    if (m[2] !== undefined) {
      var n = parseInt(m[2], 10);
      if (n >= 0 && n < lesson.steps.length) { lesson.i = n; renderStep(); }
    }
    return true;
  }
  if (!fromHash()) renderHome();
})();
