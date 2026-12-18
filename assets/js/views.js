/* ==========================================================================
   لغة كل يوم — الشاشات الرئيسية
   ========================================================================== */
(function () {
  "use strict";
  var App = window.App;
  var ui = App.ui;
  var esc = ui.esc, icon = ui.icon;

  /* ---------------- بيانات المتجر ---------------- */
  App.SHOP = [
    { id: "t1", name: "مبتدئ مجتهد", cost: 150, desc: "أول لقب. بيتحط تحت اسمك في الرئيسية." },
    { id: "t2", name: "طالب منتظم", cost: 300, desc: "لمين بيفتح التطبيق كل يوم مش لما يفتكر." },
    { id: "t3", name: "متحدث واثق", cost: 600, desc: "لمين بقى يتكلم من غير ما يترجم في دماغه." },
    { id: "t4", name: "سفير اللغة", cost: 1000, desc: "لقب المستوى المتقدم." },
    { id: "t5", name: "نجم الشهر", cost: 1500, desc: "لأعلى إنجاز في الشهر." }
  ];

  var DAYS = ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"];
  var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  function arNum(n) { return String(n); }

  function dateLine() {
    var d = new Date();
    return DAYS[d.getDay()] + "، " + d.getDate() + " " + MONTHS[d.getMonth()];
  }

  /* =============================== الترحيب =============================== */
  App.routes.welcome = function (view) {
    var P = App.profile();
    view.innerHTML =
      '<div class="welcome">' +
        '<div class="mark">ل</div>' +
        "<h1>أهلاً بيك في «لغة كل يوم»</h1>" +
        '<p class="lead">تطبيق واحد بياخدك من أول حرف لآخر جملة: شرح عربي واضح، تدريبات بتصحّح نفسها، ' +
        "ومراجعة للأخطاء اللي بتعملها لحد ما تثبت. مش محتاج معلم ولا حصص.</p>" +
        '<div class="form">' +
          '<label class="lbl">هتتعلم أنهي لغة؟</label>' +
          '<div class="lang-chips" id="chips">' +
            App.lang.list.map(function (l) {
              var on = App.lang.course().code === l.code;
              return '<button class="lchip ' + (on ? "on" : "") + '" data-pick="' + l.code + '">' +
                '<span class="lang-chip">' + esc(l.chip) + "</span>" + esc(l.name) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="hintline" id="chipNote" style="margin:6px 0 18px">' + (App.lang.readyNames().join(" و") || "الإنجليزية") + " جاهزة بالكامل. باقي اللغات بتتفتح واحدة واحدة.</div>" +
          '<label class="lbl" for="nm">اسمك إيه؟ (هيظهر في الترحيب وفي شهاداتك)</label>' +
          '<input class="name-input" id="nm" placeholder="اكتب اسمك الأول" autocomplete="off" value="' + esc(P.name || "") + '">' +
          '<div class="hintline">الاسم بيتحفظ على جهازك بس، ومش بيتبعت لأي مكان.</div>' +
          '<button class="btn block" id="start" style="margin-top:16px" disabled>يلا نبدأ</button>' +
        "</div>" +
      "</div>";

    var input = view.querySelector("#nm");
    var btn = view.querySelector("#start");
    var picked = App.lang.course().code;

    Array.prototype.forEach.call(view.querySelectorAll("[data-pick]"), function (c) {
      c.onclick = function () {
        var l = App.lang.get(c.dataset.pick);
        if (App.lang.stateOf(l) !== "ready") {
          ui.modal({
            title: l.name + " — قيد الإضافة",
            body: "اللغة دي مسجّلة في التطبيق لكن محتواها لسه بيتكتب. اللغات بتتفتح واحدة واحدة، " +
              "وكل لغة بتاخد نفس محتوى الإنجليزية: دروس مشروحة، تمارين، اختبار مستوى، ١٠٠٠ كلمة و٣٠٠ جملة." +
              "<br><br>تقدر تختارها من الإعدادات في أي وقت، والتطبيق هيفضل شغال بالإنجليزية لحد ما تخلص.",
            actions: [{ label: "تمام", primary: true }]
          });
          return;
        }
        picked = l.code;
        Array.prototype.forEach.call(view.querySelectorAll("[data-pick]"), function (x) { x.classList.remove("on"); });
        c.classList.add("on");
        view.querySelector("#chipNote").textContent = l.name + " — جاهزة بالكامل.";
      };
    });
    function sync() { btn.disabled = !input.value.trim(); }
    input.oninput = sync;
    sync();
    input.onkeydown = function (e) { if (e.key === "Enter" && !btn.disabled) btn.click(); };
    btn.onclick = function () {
      P.name = input.value.trim().slice(0, 24);
      App.data.save();
      App.drawChrome();
      location.hash = "#/placement";
      if (picked !== App.lang.course().code) App.lang.set(picked);
    };
    setTimeout(function () { input.focus(); }, 120);
  };

  /* =============================== الرئيسية =============================== */
  App.routes.home = function (view) {
    if (App.langGate(view, "لغتك المختارة لسه بتتجهّز، والإنجليزية جاهزة دلوقتي.")) return;
    var P = App.profile();
    var next = App.nextLesson();
    var goalPct = App.monthGoalProgress();
    var done = Object.keys(P.completed).length;
    var totalLessons = App.LESSONS.length;
    var level = App.levelOf();
    var band = null;
    (App.PLACEMENT.bands || []).forEach(function (b) { if (b.code === level) band = b; });

    var goalBlock = P.month.goal
      ? '<div class="card goal-card">' +
          '<div class="ring">' +
            '<svg width="74" height="74"><circle cx="37" cy="37" r="32" fill="none" stroke="var(--line)" stroke-width="7"/>' +
            '<circle cx="37" cy="37" r="32" fill="none" stroke="' + (goalPct >= 100 ? "var(--gold)" : "var(--green)") + '" stroke-width="7" stroke-linecap="round" ' +
            'stroke-dasharray="' + (2 * Math.PI * 32).toFixed(1) + '" stroke-dashoffset="' + (2 * Math.PI * 32 * (1 - goalPct / 100)).toFixed(1) + '"/></svg>' +
            '<div class="val">' + goalPct + '<small>%</small></div>' +
          "</div>" +
          '<div style="flex:1;min-width:0">' +
            '<div class="row spread"><h2 style="font-size:16px">هدف الشهر</h2>' +
            '<button class="linkbtn" id="editGoal">تغيير</button></div>' +
            '<p class="small muted">' + P.month.points + " من " + P.month.goal + " نقطة هذا الشهر" +
            (goalPct >= 100 ? " — وصلت الهدف!" : "") + "</p>" +
          "</div>" +
        "</div>"
      : '<div class="card stack-sm">' +
          "<h2 style='font-size:16px'>حدّد هدف الشهر</h2>" +
          '<p class="small muted">هدف واحد بسيط بيخلي الالتزام أسهل. اختار اللي يناسبك، وتقدر تغيّره في أي وقت.</p>' +
          '<div class="row wrap" style="margin-top:6px">' +
            [200, 400, 700].map(function (g) {
              return '<button class="btn sm ghost" data-goal="' + g + '">' + g + " نقطة</button>";
            }).join("") +
          "</div>" +
        "</div>";

    var mistakeCount = P.mistakes.length;

    view.innerHTML =
      '<div class="greet">' +
        "<div>" +
          '<span class="eyebrow">' + dateLine() + "</span>" +
          "<h1>أهلاً يا " + esc(P.name) + "</h1>" +
          '<div class="sub">' + (App.titleOf() ? App.titleOf() + " · " : "") +
          "مستواك " + level + (band ? " — " + band.name : "") +
          " · " + esc(App.lang.course().name) + "</div>" +
        "</div>" +
        '<div class="pill warm">' + icon("flame") + " " + (P.streak.count || 0) + " يوم متواصل</div>" +
      "</div>" +

      '<div class="stats">' +
        '<div class="stat gold"><b>' + P.points + "</b><span>نقطة</span></div>" +
        '<div class="stat green"><b>' + done + "</b><span>درس مكتمل</span></div>" +
        '<div class="stat warm"><b>' + mistakeCount + "</b><span>" + (mistakeCount === 1 ? "سؤال للمراجعة" : "أسئلة للمراجعة") + "</span></div>" +
      "</div>" +

      '<div class="hero" style="margin-top:16px">' +
        '<span class="eyebrow">' + (P.completed[next.id] ? "مراجعة" : "الدرس الجاي") + "</span>" +
        "<h2>" + esc(next.title) + "</h2>" +
        '<p class="small muted">' + esc(next.sub || "") + "</p>" +
        '<div class="meta"><span>المستوى ' + next.level + "</span><span>" + next.minutes + " دقايق</span><span>" +
          (next.kind === "review" ? "مراجعة شاملة" : (next.exercises || []).length + " تمرين") + "</span></div>" +
        '<button class="btn" id="cont" style="align-self:flex-start">' +
          (P.completed[next.id] ? "راجع الدرس" : "ابدأ الدرس") + " " + icon("arrow") + "</button>" +
      "</div>" +

      '<div class="section-title"><h2>الشهر</h2><span>' + MONTHS[new Date().getMonth()] + "</span></div>" +
      goalBlock +

      (mistakeCount
        ? '<div class="card" style="margin-top:14px"><div class="row spread"><div><h2 style="font-size:16px">عندك ' +
          ui.plural(mistakeCount, "سؤال واحد محتاج مراجعة", "سؤالين محتاجين مراجعة", "%n أسئلة محتاجة مراجعة", "%n سؤال محتاج مراجعة") + "</h2>" +
          '<p class="small muted">الأسئلة اللي غلطت فيها بترجعلك بنفس شكلها لحد ما تتقنها.</p></div>' +
          '<a class="btn sm" href="#/review">راجع</a></div></div>'
        : "") +

      '<div class="section-title"><h2>متابعة</h2><span>' + done + " من " + totalLessons + " درس</span></div>" +
      '<div class="bar" style="margin-bottom:8px"><i style="width:' + Math.round((done / totalLessons) * 100) + '%"></i></div>' +
      '<div class="grid two" style="margin-top:14px">' +
        '<a class="card" href="#/lessons" style="display:block"><div class="row"><span class="pill accent">' + icon("book") + "</span>" +
          '<div><b>كل الدروس</b><div class="tiny muted">مرتّبة بالمستوى، وكل درس بيفتح اللي بعده</div></div></div></a>' +
        '<a class="card" href="#/monthly" style="display:block"><div class="row"><span class="pill green">' + icon("chart") + "</span>" +
          '<div><b>الاختبار الشهري</b><div class="tiny muted">امتحان على كل اللي درسته الشهر ده</div></div></div></a>' +
      "</div>";

    view.querySelector("#cont").onclick = function () { location.hash = "#/lesson/" + next.id; };
    var edit = view.querySelector("#editGoal");
    if (edit) edit.onclick = function () {
      ui.modal({
        title: "هدف الشهر",
        body: '<div class="stack-sm">' + [200, 400, 700, 1000].map(function (g) {
          return '<button class="btn ghost block" data-g="' + g + '">' + g + " نقطة</button>";
        }).join("") + "</div>",
        actions: [{ label: "إلغاء" }]
      });
      Array.prototype.forEach.call(document.getElementById("modalBody").querySelectorAll("[data-g]"), function (b) {
        b.onclick = function () {
          App.profile().month.goal = Number(b.dataset.g);
          App.data.save();
          ui.closeModal();
          App.route();
        };
      });
    };
    Array.prototype.forEach.call(view.querySelectorAll("[data-goal]"), function (b) {
      b.onclick = function () {
        App.profile().month.goal = Number(b.dataset.goal);
        App.data.save();
        ui.toast("الهدف اتحدد: " + b.dataset.goal + " نقطة");
        App.route();
      };
    });
  };

  /* =============================== الدروس =============================== */
  App.routes.lessons = function (view) {
    if (App.langGate(view, "دروس اللغة دي لسه بتتكتب.")) return;
    var P = App.profile();
    var byLevel = {};
    App.LESSONS.forEach(function (l, i) {
      l._i = i;
      (byLevel[l.level] = byLevel[l.level] || []).push(l);
    });

    var levels = ["A1", "A2", "B1", "B2"];
    var names = { A1: "البدايات", A2: "الأساسيات", B1: "التواصل", B2: "الطلاقة" };

    var html =
      '<div class="page-head"><span class="eyebrow">المحتوى</span><h1>الدروس</h1>' +
      "<p>مرتّبة بالمستوى، وكل درس بيفتح اللي بعده بعد ما تخلّصه. نتيجة اختبار المستوى بتفتحلك الدروس لحد مستواك على طول.</p></div>";

    levels.forEach(function (lv) {
      var list = byLevel[lv] || [];
      if (!list.length) return;
      html += '<div class="level-head"><span class="level-tag">' + lv + "</span><h2>" + names[lv] +
        '</h2><span class="line"></span><span class="count">' + list.length + " دروس</span></div>";
      list.forEach(function (l) {
        var locked = l._i > P.unlocked;
        var done = P.completed[l.id];
        html +=
          '<button class="lesson-row ' + (locked ? "locked" : "") + " " + (done ? "done" : "") + '" ' +
            (locked ? 'data-locked="1"' : 'data-id="' + l.id + '"') + ">" +
            '<span class="lnum">' + (locked ? icon("lock") : done ? icon("check") : l._i + 1) + "</span>" +
            '<span class="lbody"><h3>' + esc(l.title) + "</h3><p>" + esc(l.sub || "") + "</p></span>" +
            '<span class="lend">' +
              (done
                ? '<span class="badge done">' + icon("check") + " مكتمل</span>" +
                  '<span class="score-tag">' + done.best + "%</span>"
                : locked
                  ? '<span class="badge lock">' + icon("lock") + " مقفول</span>"
                  : (l.basics ? '<span class="badge basics">أساسي</span>' : l.kind === "review" ? '<span class="badge rev">مراجعة</span>' : "") +
                    '<span class="dur" title="' + l.minutes + ' دقيقة">' + icon("clock") + l.minutes + "</span>") +
            "</span>" +
          "</button>";
      });
    });

    view.innerHTML = html;

    Array.prototype.forEach.call(view.querySelectorAll("[data-id]"), function (b) {
      b.onclick = function () { location.hash = "#/lesson/" + b.dataset.id; };
    });
    Array.prototype.forEach.call(view.querySelectorAll("[data-locked]"), function (b) {
      b.onclick = function () {
        ui.toast("الدرس ده بيفتح بعد ما تخلّص اللي قبله");
      };
    });
  };

  /* =============================== الجمل =============================== */
  App.routes.sentences = function (view) {
    if (App.langGate(view, "الجمل هنا إنجليزي، وكل لغة بتاخد مجموعتها.")) return;
    var data = App.SENTENCES;
    var total = data.reduce(function (a, t) { return a + t.s.length; }, 0);
    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">المكتبة</span><h1>أهم الجمل</h1>' +
      "<p>" + total + " جملة في " + data.length + " موضوع، من الأكثر استخدامًا في الكلام اليومي للأقل. " +
      "كل جملة بترجمتها وزرار نطق. متاحة كلها في أي وقت، مش مربوطة بمستواك.</p></div>" +
      '<div class="search">' + icon("search") + '<input id="q" placeholder="دوّر على جملة أو كلمة…" autocomplete="off"></div>' +
      '<div id="list"></div>';

    var list = view.querySelector("#list");

    function draw(filter) {
      var f = (filter || "").trim().toLowerCase();
      var out = "";
      data.forEach(function (topic, idx) {
        var rows = topic.s.filter(function (p) {
          return !f || p[0].toLowerCase().indexOf(f) >= 0 || p[1].indexOf(f) >= 0;
        });
        if (!rows.length) return;
        out +=
          '<div class="topic ' + (f ? "open" : "") + '">' +
            '<button class="topic-head"><span class="n">' + (idx + 1) + "</span><h3>" + esc(topic.t) +
            '</h3><span class="cnt">' + rows.length + " جملة</span>" + icon("arrow") + "</button>" +
            '<div class="topic-body">' +
              rows.map(function (p) {
                return '<div class="sent"><div class="txt"><span class="en">' + esc(p[0]) + "</span>" +
                  '<span class="ar">' + esc(p[1]) + "</span></div>" +
                  '<button class="playbtn sm" data-say="' + esc(p[0]) + '" aria-label="اسمع">' + icon("play") + "</button></div>";
              }).join("") +
            "</div>" +
          "</div>";
      });
      list.innerHTML = out || '<div class="empty">مفيش نتايج. جرّب كلمة تانية.</div>';
      Array.prototype.forEach.call(list.querySelectorAll(".topic-head"), function (h) {
        h.onclick = function () { h.parentNode.classList.toggle("open"); };
      });
      Array.prototype.forEach.call(list.querySelectorAll("[data-say]"), function (b) {
        b.onclick = function (e) { e.stopPropagation(); App.speech.speak(b.dataset.say); };
      });
    }

    draw("");
    var q = view.querySelector("#q");
    var t = null;
    q.oninput = function () { clearTimeout(t); t = setTimeout(function () { draw(q.value); }, 140); };
  };

  /* =============================== الكلمات =============================== */
  App.routes.words = function (view) {
    if (App.langGate(view, "الكلمات هنا إنجليزي، وكل لغة بتاخد قايمتها.")) return;
    var data = App.WORDS;
    var total = data.reduce(function (a, t) { return a + t.w.length; }, 0);
    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">المكتبة</span><h1>أهم الكلمات</h1>' +
      "<p>" + App.ui.arNum(total) + " كلمة في " + App.ui.arNum(data.length) + " مجموعة، مرتّبة من الأكثر استخدامًا في الكلام والكتابة اليومية. " +
      "كل كلمة بمعناها العربي وزرار نطق. المجموعات بتكبر مع الوقت لحد ما توصل المكتبة الكاملة.</p></div>" +
      '<div class="search">' + icon("search") + '<input id="q" placeholder="دوّر على كلمة بالعربي أو بالـ' + esc(App.lang.course().name.replace("الإنجليزية ", "")) + '…" autocomplete="off"></div>' +
      '<div id="list"></div>';

    var list = view.querySelector("#list");
    function draw(filter) {
      var f = (filter || "").trim().toLowerCase();
      var out = "";
      data.forEach(function (topic, idx) {
        var rows = topic.w.filter(function (p) {
          return !f || p[0].toLowerCase().indexOf(f) >= 0 || p[1].indexOf(f) >= 0;
        });
        if (!rows.length) return;
        out +=
          '<div class="topic ' + (f ? "open" : "") + '">' +
            '<button class="topic-head"><span class="n">' + (idx + 1) + "</span><h3>" + esc(topic.t) +
            '</h3><span class="cnt">' + rows.length + " كلمة</span>" + icon("arrow") + "</button>" +
            '<div class="topic-body"><div class="word-grid">' +
              rows.map(function (p) {
                return '<div class="word"><div class="txt"><div class="en">' + esc(p[0]) + "</div>" +
                  '<div class="ar">' + esc(p[1]) + "</div></div>" +
                  '<button class="playbtn sm" data-say="' + esc(p[0]) + '" aria-label="اسمع">' + icon("play") + "</button></div>";
              }).join("") +
            "</div></div></div>";
      });
      list.innerHTML = out || '<div class="empty">مفيش نتايج. جرّب كلمة تانية.</div>';
      Array.prototype.forEach.call(list.querySelectorAll(".topic-head"), function (h) {
        h.onclick = function () { h.parentNode.classList.toggle("open"); };
      });
      Array.prototype.forEach.call(list.querySelectorAll("[data-say]"), function (b) {
        b.onclick = function (e) { e.stopPropagation(); App.speech.speak(b.dataset.say); };
      });
    }
    draw("");
    var q = view.querySelector("#q"), t = null;
    q.oninput = function () { clearTimeout(t); t = setTimeout(function () { draw(q.value); }, 140); };
  };

  /* =============================== المتجر =============================== */
  App.routes.shop = function (view) {
    var P = App.profile();
    var owned = P.shop.owned || [];
    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">النقاط</span><h1>متجر النقاط</h1>' +
      "<p>النقاط بتتجمّع من التدريبات. بتفتح بيها ألقاب بتظهر تحت اسمك في الرئيسية. رصيدك دلوقتي " +
      "<b>" + P.points + "</b> نقطة.</p></div>" +
      '<div class="shop-grid">' +
        App.SHOP.map(function (it) {
          var has = owned.indexOf(it.id) >= 0;
          var equipped = P.shop.title === it.id;
          return '<div class="shop-item ' + (has ? "owned" : "") + '">' +
            '<div class="row spread"><span class="ttl">' + esc(it.name) + "</span>" +
            '<span class="cost">' + it.cost + " نقطة</span></div>" +
            '<div class="dsc">' + esc(it.desc) + "</div>" +
            (equipped
              ? '<button class="btn sm ghost" disabled>مستخدم دلوقتي</button>'
              : has
                ? '<button class="btn sm soft" data-equip="' + it.id + '">استخدمه</button>'
                : '<button class="btn sm" data-buy="' + it.id + '" ' + (P.points < it.cost ? "disabled" : "") + ">" +
                  (P.points < it.cost ? "ناقص " + (it.cost - P.points) + " نقطة" : "افتحه") + "</button>") +
          "</div>";
        }).join("") +
      "</div>" +
      '<div class="card tint" style="margin-top:18px"><b class="small">النقاط بتيجي منين؟</b>' +
      '<p class="small muted" style="margin-top:4px">+10 لكل إجابة صح في التدريبات، و+15 في «تدريبات أكثر»، ' +
      "و+100 لو نجحت في الاختبار الشهري. وبتزيد مع كل درس بتخلصه.</p></div>";

    Array.prototype.forEach.call(view.querySelectorAll("[data-buy]"), function (b) {
      b.onclick = function () {
        var id = b.dataset.buy;
        var item = null;
        App.SHOP.forEach(function (x) { if (x.id === id) item = x; });
        if (!item) return;
        var p = App.profile();
        if (p.points < item.cost) return ui.toast("النقاط مش كفاية");
        p.points -= item.cost;
        p.shop.owned = (p.shop.owned || []).concat([id]);
        p.shop.title = id;
        App.data.save();
        ui.toast("اتفتح: " + item.name);
        App.route();
      };
    });
    Array.prototype.forEach.call(view.querySelectorAll("[data-equip]"), function (b) {
      b.onclick = function () {
        var p = App.profile();
        p.shop.title = b.dataset.equip === p.shop.title ? "" : b.dataset.equip;
        App.data.save();
        App.route();
      };
    });
  };

  /* =============================== الإشعارات =============================== */
  App.routes.notifications = function (view) {
    var list = [];
    try { list = JSON.parse(localStorage.getItem(App.NKEY) || "[]"); } catch (e) {}
    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">صندوقك</span><h1>الإشعارات</h1>' +
      "<p>رسايل من التطبيق بخصوص تقدمك. في المرحلة الجاية هتيجي هنا كمان رسايل المعلّم ودرجاتك من لوحة الإدارة.</p></div>" +
      (list.length
        ? '<div class="stack">' + list.map(function (n) {
            return '<div class="card" style="padding:16px">' +
              '<div class="row spread"><b>' + esc(n.title) + "</b>" +
              '<span class="tiny muted">' + new Date(n.at).toLocaleDateString("ar-EG") + "</span></div>" +
              '<p class="small muted" style="margin-top:4px">' + esc(n.body) + "</p>" +
              '<div class="tiny muted" style="margin-top:6px">من: ' + esc(n.from) + "</div>" +
            "</div>";
          }).join("") + "</div>"
        : '<div class="card empty">' + icon("bell") + "<p>مفيش رسايل لسه.</p>" +
          '<p class="tiny">لما تخلص درس بنتيجة عالية، هتلاقي رسالة هنا.</p></div>') +
      (list.length ? '<button class="btn ghost block" id="read" style="margin-top:16px">علّم الكل كمقروء</button>' : "");

    var r = view.querySelector("#read");
    if (r) r.onclick = function () {
      list.forEach(function (n) { n.read = true; });
      localStorage.setItem(App.NKEY, JSON.stringify(list));
      App.drawChrome();
      ui.toast("اتعلّم كمقروء");
    };
  };

  /* =============================== الإعدادات =============================== */
  App.routes.settings = function (view) {
    var P = App.profile();
    var langs = App.speech.langs;
    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">إعداداتك</span><h1>الإعدادات</h1>' +
      "<p>الصوت، واللغة، والاسم، وبياناتك.</p></div>" +

      '<div class="card"><div class="row spread"><h2 style="font-size:16px">لغة التعلّم</h2>' +
      '<button class="btn sm ghost" id="testLang">' + icon("play") + " اسمع عيّنة</button></div>" +
      '<p class="small muted" style="margin:4px 0 14px">' + (App.lang.readyNames().join(" و") || "الإنجليزية") + " جاهزة بالكامل. باقي اللغات بتتفتح واحدة واحدة، وكل واحدة بتخلص قبل اللي بعدها.</p>" +
      App.lang.list.map(function (l) {
        var on = App.lang.course().code === l.code;
        return '<div class="lang-row ' + (on ? "on" : "") + '" data-lang="' + l.code + '">' +
          '<span class="lang-chip">' + esc(l.chip) + "</span>" +
          '<span class="nm"><b>' + esc(l.name) + "</b><span>" + esc(l.native) + "</span></span>" +
          (App.lang.stateOf(l) === "ready"
            ? '<span class="badge basics">متاحة</span>'
            : '<span class="badge soon">قيد الإضافة</span>') +
          '<span class="tick"></span>' +
        "</div>";
      }).join("") +
      '<p class="tiny muted" style="margin-top:12px">الصوت بيقرأ باللغة اللي تختارها هنا.</p></div>' +
      (function () {
        var b = App.content.raw()[App.lang.course().base] || {};
        if (!b.notes) return "";
        return '<div class="card" style="margin-top:14px"><div class="row spread"><h2 style="font-size:16px">' +
          esc(b.notes.title) + '</h2><span class="badge basics">' + esc(App.lang.course().chip) + "</span></div>" +
          '<ul class="plist" style="margin-top:10px">' +
          b.notes.lines.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
          "</ul></div>";
      })() +

      '<div class="card"><div class="row spread"><h2 style="font-size:16px">صوت قراءة الكلمات</h2>' +
      '<button class="linkbtn" id="sampleAll">اسمع عيّنة</button></div>' +
      '<p class="small muted" style="margin:4px 0 14px">عشرة أصوات مختلفة. اختار اللي بيوصل لودانك أوضح، وجرّبه قبل ما تختار.</p>' +
      '<div id="voices">' +
        App.speech.profiles.map(function (v) {
          var on = P.settings.voice === v.id;
          return '<div class="voice-row ' + (on ? "on" : "") + '" data-v="' + v.id + '">' +
            '<button class="playbtn sm" data-play="' + v.id + '" aria-label="اسمع">' + icon("play") + "</button>" +
            '<div class="nm"><b>' + esc(v.name) + "</b><span>" + esc(v.desc) + "</span></div>" +
            '<span class="tick"></span></div>';
        }).join("") +
      "</div></div>" +



      '<div class="card" style="margin-top:14px"><h2 style="font-size:16px">الشكل</h2>' +
        '<div class="switch"><div><div class="t">الوضع الداكن</div><div class="d">أريح للعين بالليل</div></div>' +
        '<button class="tgl ' + (P.settings.theme === "dark" ? "on" : "") + '" id="theme" aria-label="الوضع الداكن"></button></div>' +
        '<div class="switch"><div><div class="t">نطق تلقائي للأمثلة</div><div class="d">يقرأ المثال أول ما يظهر</div></div>' +
        '<button class="tgl ' + (P.settings.autoPlay ? "on" : "") + '" id="auto" aria-label="النطق التلقائي"></button></div>' +
      "</div>" +

      '<div class="card" style="margin-top:14px"><h2 style="font-size:16px">اسمك</h2>' +
      '<div class="row" style="margin-top:10px"><input class="field" id="name" value="' + esc(P.name) + '" maxlength="24">' +
      '<button class="btn sm" id="saveName">حفظ</button></div>' +
      '<p class="tiny muted" style="margin-top:8px">بيظهر في الترحيب بس، ومحفوظ على جهازك.</p></div>' +

      '<div class="card" style="margin-top:14px"><h2 style="font-size:16px">بياناتك</h2>' +
      '<p class="small muted" style="margin:4px 0 12px">كل تقدمك محفوظ على جهازك دلوقتي. لما الحسابات تتفتح، التقدم هيتزامن مع حسابك.</p>' +
      '<div class="kv"><span>المستوى</span><b>' + App.levelOf() + "</b></div>" +
      '<div class="kv"><span>الدروس المكتملة</span><b>' + Object.keys(P.completed).length + "</b></div>" +
      '<div class="kv"><span>إجمالي الإجابات</span><b>' + P.stats.answered + "</b></div>" +
      '<div class="kv"><span>نسبة الصح</span><b>' + (P.stats.answered ? Math.round((P.stats.correct / P.stats.answered) * 100) : 0) + "%</b></div>" +
      '<div class="row wrap" style="margin-top:14px"><button class="btn sm ghost" id="retake">أعد اختبار المستوى</button>' +
      '<button class="btn sm ghost" id="reset" style="color:var(--danger)">مسح كل التقدم</button></div></div>' +

      '<p class="tiny muted center" style="margin-top:22px">لغة كل يوم — نسخة 1.0<br>تطوير: معاذ محمد الجيار</p>';

    Array.prototype.forEach.call(view.querySelectorAll(".voice-row"), function (row) {
      row.onclick = function () {
        App.profile().settings.voice = row.dataset.v;
        App.data.save();
        Array.prototype.forEach.call(view.querySelectorAll(".voice-row"), function (r) { r.classList.remove("on"); });
        row.classList.add("on");
        App.speech.speak("This is how I read English words.", { profileId: row.dataset.v });
      };
    });
    Array.prototype.forEach.call(view.querySelectorAll("[data-play]"), function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        App.speech.speak("Learning a language is a daily habit.", { profileId: b.dataset.play });
      };
    });
    view.querySelector("#sampleAll").onclick = function () {
      App.speech.speak("This is how I read English words.");
    };
    Array.prototype.forEach.call(view.querySelectorAll("[data-lang]"), function (row) {
      row.onclick = function () {
        var code = row.dataset.lang;
        var l = App.lang.get(code);
        if (l.code === App.lang.course().code) return;
        if (App.lang.stateOf(l) === "ready") {
          App.lang.set(code);
          ui.toast("اتغيرت لـ " + l.name);
        } else {
          ui.modal({
            title: l.name + " — قيد الإضافة",
            body: "اللغة دي مسجّلة وبنيتها جاهزة، لكن محتواها لسه بيتكتب. " +
              "اللغات بتتفتح واحدة واحدة، وكل لغة بتاخد نفس محتوى الإنجليزية: دروس مشروحة، تمارين، " +
              "اختبار مستوى، ١٠٠٠ كلمة و٣٠٠ جملة.<br><br>" +
              "لو اخترتها دلوقتي، التطبيق هيفضل شغال بالإنجليزية وتقدر ترجع في أي وقت.",
            actions: [
              { label: "أفضل الإنجليزية" },
              { label: "اختارها برضه", primary: true, act: function () { App.lang.set(code); } }
            ]
          });
        }
      };
    });
    view.querySelector("#testLang").onclick = function () {
      var l = App.lang.course();
      App.speech.speak(l.native || "Hello", { lang: l.speech });
    };
    view.querySelector("#theme").onclick = function () {
      var p = App.profile();
      p.settings.theme = p.settings.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", p.settings.theme);
      App.data.save();
      this.classList.toggle("on");
    };
    view.querySelector("#auto").onclick = function () {
      var p = App.profile();
      p.settings.autoPlay = !p.settings.autoPlay;
      App.data.save();
      this.classList.toggle("on");
    };
    view.querySelector("#saveName").onclick = function () {
      var v = view.querySelector("#name").value.trim();
      if (!v) return ui.toast("اكتب اسمك الأول");
      App.profile().name = v.slice(0, 24);
      App.data.save();
      App.drawChrome();
      ui.toast("الاسم اتحدث");
    };
    view.querySelector("#retake").onclick = function () { location.hash = "#/placement"; };
    view.querySelector("#reset").onclick = function () {
      ui.modal({
        title: "مسح كل التقدم؟",
        body: "هتمسح النقاط والدروس وكل حاجة، ومش هينفع نرجّعها. الاسم هيفضل.",
        actions: [
          { label: "إلغاء" },
          { label: "امسح", primary: true, act: function () {
              var name = App.profile().name;
              var fresh = App.blankProfile();
              fresh.name = name;
              App.data.profile = fresh;
              App.data.save().then(function () { location.hash = "#/home"; location.reload(); });
            } }
        ]
      });
    };
  };
})();
