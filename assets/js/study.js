/* ==========================================================================
   لغة كل يوم — اختبار المستوى، مراجعة الأخطاء، الاختبار الشهري
   ========================================================================== */
(function () {
  "use strict";
  var App = window.App;
  var ui = App.ui;
  var esc = ui.esc, icon = ui.icon;

  /* =============================== الدرس =============================== */
  App.routes.lesson = function (view, id) {
    if (App.langGate(view, "الدرس ده بالإنجليزي، ولغتك المختارة لسه بتتجهّز.")) return;
    var P = App.profile();
    var idx = -1;
    App.LESSONS.forEach(function (l, i) { if (l.id === id) idx = i; });
    if (idx < 0) { location.hash = "#/lessons"; return; }
    if (idx > P.unlocked) {
      ui.toast("الدرس ده لسه مقفول");
      location.hash = "#/lessons";
      return;
    }
    App.engine.open(view, id);
  };

  /* =============================== اختبار المستوى =============================== */
  App.routes.placement = function (view) {
    if (App.langGate(view, "اختبار المستوى بيتكتب لكل لغة على حدة.")) return;
    var P = App.profile();
    var Q = App.PLACEMENT.questions;
    var bands = App.PLACEMENT.bands;

    function intro() {
      var listenCount = Q.filter(function (x) { return x.type === "listen"; }).length;
      view.innerHTML =
        '<div class="page-head"><span class="eyebrow">قبل ما تبدأ</span><h1>اختبار تحديد المستوى</h1>' +
        "<p>الاختبار ده مش امتحان. هدفه يعرف إنت فين دلوقتي، عشان الدروس تبدأ من المكان الصح بدل ما تضيع وقتك في حاجات عارفها.</p></div>" +
        '<div class="card pad-lg">' +
          '<div class="intro-list">' +
            '<div class="intro-item"><span class="dot">30</span><div><b>٣٠ سؤال</b> من A1 لـ C1، الترتيب من الأسهل للأصعب.</div></div>' +
            '<div class="intro-item"><span class="dot">12</span><div><b>حوالي ١٢ دقيقة</b> لو ركّزت. مش لازم تستعجل.</div></div>' +
            '<div class="intro-item"><span class="dot">' + listenCount + '</span><div><b>' + listenCount + ' أسئلة سماع</b> بتتقرأ بصوت الجهاز — اتأكد إن الصوت شغال.</div></div>' +
            '<div class="intro-item"><span class="dot">!</span><div>مش هتشوف الإجابة الصح أثناء الاختبار. النتيجة في الآخر مع تفصيل لكل مستوى.</div></div>' +
          "</div>" +
          '<div class="note">لو مش عارف سؤال، اختار أقرب إجابة. التخمين العشوائي بيقلل دقة النتيجة، بس السؤال الفاضي مش بيوقف حاجة.</div>' +
          '<button class="btn block" id="start" style="margin-top:16px">ابدأ الاختبار</button>' +
        "</div>";
      view.querySelector("#start").onclick = start;
    }

    function start() {
      var answers = [];
      var i = 0;

      function draw() {
        if (i >= Q.length) return finish(answers);
        var q = Q[i];
        view.innerHTML =
          '<div class="stage-top">' +
            '<button class="iconbtn back" id="quit" aria-label="خروج">' + icon("close") + "</button>" +
            '<div class="mid"><h1>اختبار المستوى</h1>' +
            '<div class="sub">' + (bands.filter(function (b) { return b.code === q.level; })[0] || {}).name + " · " + q.skill + "</div>" +
            '<div class="steps"><i style="flex:' + (i / Q.length) * 100 + ';background:var(--accent)"></i><i style="flex:' + (1 - i / Q.length) * 100 + '"></i></div></div>' +
            '<span class="pill">' + (i + 1) + " من " + Q.length + "</span>" +
          "</div>" +
          '<div class="q-card">' +
            (q.type === "listen"
              ? '<div class="row" style="margin-bottom:12px"><button class="playbtn" id="play" aria-label="تشغيل">' + icon("play") + "</button>" +
                '<span class="small muted">اسمع الجملة، وتقدر تسمعها تاني.</span></div>'
              : "") +
            '<div class="q-text">' + ui.mix(q.q) + "</div>" +
            '<div class="opts" id="opts">' +
              q.options.map(function (o, k) {
                return '<button class="opt" data-k="' + k + '"><span class="key">' + "ABCD"[k] + "</span><span>" + ui.mix(o) + "</span></button>";
              }).join("") +
            "</div>" +
            '<div class="q-foot"><span class="tiny muted">' + (q.level) + "</span>" +
              '<button class="btn" id="next" disabled>التالي</button></div>' +
          "</div>";

        var chosen = -1;
        var next = view.querySelector("#next");
        if (q.type === "listen") {
          view.querySelector("#play").onclick = function () { App.speech.speak(q.audio); };
          if (App.profile().settings.autoPlay) setTimeout(function () { App.speech.speak(q.audio); }, 350);
        }
        Array.prototype.forEach.call(view.querySelectorAll(".opt"), function (b) {
          b.onclick = function () {
            Array.prototype.forEach.call(view.querySelectorAll(".opt"), function (x) { x.classList.remove("sel"); });
            b.classList.add("sel");
            chosen = Number(b.dataset.k);
            next.disabled = false;
          };
        });
        view.querySelector("#quit").onclick = function () {
          ui.modal({
            title: "تخرج من الاختبار؟",
            body: "لو خرجت دلوقتي، مش هيتحفظ أي تقدم من الاختبار.",
            actions: [{ label: "كمّل" }, { label: "خروج", primary: true, act: function () { location.hash = "#/home"; } }]
          });
        };
        next.onclick = function () {
          answers.push(chosen);
          i++;
          draw();
        };
      }

      draw();
    }

    function finish(answers) {
      var per = {};
      bands.forEach(function (b) { per[b.code] = { right: 0, total: 0 }; });
      Q.forEach(function (q, k) {
        per[q.level].total++;
        if (answers[k] === q.answer) per[q.level].right++;
      });

      // المستوى = أعلى نطاق فيه 70% صح على الأقل
      var level = "A1";
      bands.forEach(function (b) {
        var p = per[b.code];
        if (p.total && p.right / p.total >= 0.7) level = b.code;
      });

      var totalRight = 0, totalQ = Q.length;
      bands.forEach(function (b) { totalRight += per[b.code].right; });

      P.placement = {
        done: true,
        level: level,
        score: totalRight,
        total: totalQ,
        bands: per,
        date: new Date().toISOString()
      };
      // فتح الدروس لحد أول درس في المستوى ده.
      // لو المستوى أعلى من أعلى محتوى عندنا، بنفتح كل الدروس.
      var firstIdx = -1;
      App.LESSONS.forEach(function (l, i) { if (firstIdx < 0 && l.level === level) firstIdx = i; });
      var topLevel = App.LESSONS.length ? App.LESSONS[App.LESSONS.length - 1].level : "A1";
      var beyond = firstIdx < 0;
      if (beyond) firstIdx = App.LESSONS.length - 1;
      if (P.unlocked < firstIdx) P.unlocked = firstIdx;
      P.placement.beyond = beyond;
      P.placement.topLevel = topLevel;
      P.points += 20;
      App.data.save();
      App.drawChrome();

      var band = bands.filter(function (b) { return b.code === level; })[0];
      view.innerHTML =
        '<div class="page-head"><span class="eyebrow">النتيجة</span><h1>مستواك: ' + level + " — " + band.name + "</h1>" +
        "<p>جاوبت " + totalRight + " صح من " + totalQ + "</p></div>" +
        '<div class="card pad-lg">' +
          '<div class="result" style="margin-bottom:18px"><div class="level-badge">' + level +
            '</div><div class="lbl" style="margin-top:8px">' + band.desc + "</div></div>" +
          bands.map(function (b) {
            var p = per[b.code];
            var pct = p.total ? Math.round((p.right / p.total) * 100) : 0;
            return '<div class="band"><span class="name">' + b.code + '</span><div class="bar"><i style="width:' + pct + '%"></i></div>' +
              '<span class="pc"><bdi dir="ltr">' + p.right + "/" + p.total + "</bdi></span></div>";
          }).join("") +
          (P.placement.beyond
            ? '<div class="note" style="margin-top:18px">مستواك أعلى من أعلى محتوى في التطبيق دلوقتي (' + P.placement.topLevel + ')، فكل الدروس مفتوحة ليك. ابدأ من أي درس، والمراجعة هتفيدك في التفاصيل.</div>'
            : '<div class="note" style="margin-top:18px">الأسئلة اللي غلطت فيها اتضافت لمراجعة الأخطاء، وهترجعلك تاني لحد ما تتقنها.</div>') +
          '<button class="btn block" id="go" style="margin-top:16px">ابدأ من مستوى ' + level + " " + icon("arrow") + "</button>" +
          '<button class="btn ghost block" id="home" style="margin-top:8px">الرئيسية</button>' +
        "</div>";

      // أسئلة غلط تروح لقائمة المراجعة
      Q.forEach(function (q, k) {
        if (answers[k] !== q.answer && P.mistakes.indexOf(q.id) < 0) P.mistakes.push(q.id);
      });
      App.data.save();

      view.querySelector("#go").onclick = function () { location.hash = "#/lessons"; };
      view.querySelector("#home").onclick = function () { location.hash = "#/home"; };
    }

    if (P.placement.done) {
      // إعادة الاختبار: نفس الشاشة مع تنبيه
      intro();
      var b = view.querySelector("#start");
      b.textContent = "أعد الاختبار";
      view.querySelector(".card").insertAdjacentHTML("afterbegin",
        '<div class="note warn" style="margin-bottom:14px">عملت الاختبار قبل كده ونتيجتك ' + P.placement.level +
        ". لو أعدته، المستوى هيتحدّث بس تقدمك في الدروس هيفضل زي ما هو.</div>");
    } else {
      intro();
    }
  };

  /* =============================== مراجعة الأخطاء =============================== */
  App.routes.review = function (view) {
    if (App.langGate(view, "مراجعة الأخطاء بتحتاج دروس اللغة المختارة.")) return;
    var P = App.profile();
    var items = [];
    P.mistakes.forEach(function (id) {
      var ex = App.engine.index[id];
      if (ex) items.push(ex);
    });

    if (!items.length) {
      view.innerHTML =
        '<div class="page-head"><span class="eyebrow">المراجعة</span><h1>مراجعة الأخطاء</h1></div>' +
        '<div class="card empty">' + icon("check") +
          "<h2 style='font-size:17px;margin-bottom:6px'>مفيش أخطاء متراكمة</h2>" +
          '<p class="small">أي سؤال تغلط فيه في أي درس أو اختبار، بيتسجّل هنا ويرجعلك بنفس شكله لحد ما تثبت إنك اتقنته.</p>' +
          '<a class="btn" href="#/lessons" style="margin-top:16px">روح للدروس</a></div>';
      return;
    }

    var byLesson = {};
    items.forEach(function (ex) {
      var l = null;
      App.LESSONS.forEach(function (x) { if (x.id === ex.lessonId) l = x; });
      var key = l ? l.title : "أسئلة تانية";
      byLesson[key] = (byLesson[key] || 0) + 1;
    });

    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">المراجعة</span><h1>مراجعة الأخطاء</h1>' +
      "<p>" + ui.plural(items.length, "سؤال واحد محتاج مراجعة", "سؤالين محتاجين مراجعة", "%n أسئلة محتاجة مراجعة", "%n سؤال محتاج مراجعة") +
      ". هنعيدهم عليك بنفس الشكل اللي جايين منه، وبعد كل مرة صح بيتشالوا من القايمة.</p></div>" +
      '<div class="card">' +
        Object.keys(byLesson).map(function (k) {
          return '<div class="kv"><span>' + esc(k) + "</span><b>" + ui.plural(byLesson[k], "سؤال واحد", "سؤالين", "%n أسئلة", "%n سؤال") + "</b></div>";
        }).join("") +
        '<button class="btn block" id="start" style="margin-top:16px">ابدأ المراجعة (' + Math.min(10, items.length) + " أسئلة)</button>" +
      "</div>" +
      '<div class="note" style="margin-top:14px">لو غلطت تاني في نفس النقطة، هتلاقي شرح مبسّط بيظهرلك قبل السؤال.</div>';

    view.querySelector("#start").onclick = function () {
      var set = App.engine.shuffle(items).slice(0, 10);
      App.engine.run(view, {
        title: "مراجعة الأخطاء",
        sub: "الأسئلة اللي غلطت فيها",
        items: set,
        steps: [1], stepIndex: 0,
        pointsPer: 8,
        onBack: function () { location.hash = "#/review"; }
      }).then(function (r) {
        var p = App.profile();
        r.wrong.forEach(function (w) {
          if (p.mistakes.indexOf(w.id) < 0) p.mistakes.push(w.id);
        });
        // اللي جاوبته صح بيتشال
        set.forEach(function (s) {
          var wasWrong = r.wrong.indexOf(s) >= 0;
          if (!wasWrong) {
            var k = p.mistakes.indexOf(s.id);
            if (k >= 0) p.mistakes.splice(k, 1);
          }
        });
        App.data.save();
        ui.modal({
          title: "خلصت المراجعة",
          body: "جاوبت " + r.correct + " صح من " + r.total + ". " +
            (r.wrong.length ? "الـ " + r.wrong.length + " اللي غلطت فيهم فضلوا في القايمة." : "القايمة فضيت — تمام كده."),
          actions: [{ label: "تمام", primary: true, act: function () { location.hash = "#/review"; } }]
        });
      });
    };
  };

  /* =============================== الاختبار الشهري =============================== */
  App.routes.monthly = function (view) {
    if (App.langGate(view, "الاختبار الشهري بيتبني من دروس اللغة المختارة.")) return;
    var P = App.profile();
    var mk = App.data.month();
    var done = Object.keys(P.completed);
    var thisMonth = done.filter(function (id) {
      var c = P.completed[id];
      return c && c.date && c.date.slice(0, 7) === mk;
    });
    var last = P.monthlyTests[mk] || null;
    var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    var mName = MONTHS[new Date().getMonth()];

    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">' + mName + " " + new Date().getFullYear() + '</span><h1>الاختبار الشهري</h1>' +
      "<p>امتحان على كل اللي درسته الشهر ده. نتيجته بتوريك الحقيقة: إيه اللي ثبت، وإيه اللي محتاج مراجعة.</p></div>" +
      '<div class="card">' +
        '<div class="kv"><span>دروس خلصتها الشهر ده</span><b>' + thisMonth.length + "</b></div>" +
        '<div class="kv"><span>دروس خلصتها بشكل عام</span><b>' + done.length + "</b></div>" +
        '<div class="kv"><span>نتيجة آخر اختبار</span><b>' + (last ? last.score + "%" : "—") + "</b></div>" +
        (done.length >= 3
          ? '<button class="btn block" id="start" style="margin-top:16px">' + (last ? "أعد الاختبار" : "ابدأ الاختبار") + "</button>"
          : '<div class="note" style="margin-top:14px">الاختبار بيفتح بعد ما تخلّص ٣ دروس على الأقل، عشان يبقى عنده حاجة يسألك فيها.</div>') +
      "</div>" +
      (last ? '<div class="note" style="margin-top:14px">آخر محاولة: ' + new Date(last.date).toLocaleDateString("ar-EG") +
        " بنتيجة " + last.score + "%. الاختبار بيتبني من الدروس اللي خلصتها، فكل مرة بيختلف.</div>" : "");

    var start = view.querySelector("#start");
    if (!start) return;

    start.onclick = function () {
      var pool = [];
      done.forEach(function (id) {
        var l = null;
        App.LESSONS.forEach(function (x) { if (x.id === id) l = x; });
        if (!l) return;
        (l.exercises || []).forEach(function (e) { pool.push(e); });
        (l.harder || []).forEach(function (e) { pool.push(e); });
      });
      if (pool.length < 6) return ui.toast("محتاج دروس أكتر الأول");
      var set = App.engine.shuffle(pool).slice(0, 12);
      App.engine.run(view, {
        title: "الاختبار الشهري — " + mName,
        sub: "١٢ سؤال من كل اللي درسته",
        items: set,
        steps: [1], stepIndex: 0,
        pointsPer: 6,
        onBack: function () { location.hash = "#/monthly"; }
      }).then(function (r) {
        var p = App.profile();
        if (!p.monthlyTests[mk] || p.monthlyTests[mk].score < r.pct) {
          p.monthlyTests[mk] = { score: r.pct, date: new Date().toISOString() };
        }
        if (r.pct >= 70) {
          p.points += 100;
          p.month.points += 100;
          App.notify("نجحت في الاختبار الشهري", "نتيجتك " + r.pct + "% في اختبار " + mName + ". +100 نقطة.");
        }
        App.data.save();
        ui.modal({
          title: "نتيجة الاختبار الشهري",
          body: "<div style='text-align:center;margin:6px 0 10px'><div style='font-size:38px;font-weight:800;font-family:Inter'>" + r.pct + "%</div>" +
            "<div class='small muted'>" + r.correct + " صح من " + r.total + "</div></div>" +
            (r.pct >= 70 ? "عدّيت. +100 نقطة على حسابك." : "محتاج تراجع شوية. الأسئلة اللي غلطت فيها في مراجعة الأخطاء."),
          actions: [{ label: "تمام", primary: true, act: function () { location.hash = "#/monthly"; } }]
        });
      });
    };
  };

  /* =============================== الإقلاع =============================== */
  document.addEventListener("DOMContentLoaded", function () {
    var p = App.profile;
    // الثيم قبل الرسم
    try {
      var raw = JSON.parse(localStorage.getItem("lky.profile.v3") || "null");
      if (raw && raw.settings && raw.settings.theme) document.documentElement.setAttribute("data-theme", raw.settings.theme);
    } catch (e) {}
    App.boot();
  });
})();
