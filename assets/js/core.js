/* ==========================================================================
   لغة كل يوم — النواة: الحالة، التنقل، الأدوات المشتركة
   ========================================================================== */
(function () {
  "use strict";
  var App = (window.App = window.App || {});
  var P = null;

  /* ---------------- أيقونات ---------------- */
  var PATHS = {
    home: '<path d="M3 10.6 12 3l9 7.6V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 17.5h16"/>',
    quote: '<path d="M4 6h16M4 12h11M4 18h7"/>',
    word: '<path d="M4 6V4h16v2M12 4v16M9 20h6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/>',
    bag: '<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    bell: '<path d="M18 9a6 6 0 1 0-12 0c0 6-3 7-3 7h18s-3-1-3-7"/><path d="M10.5 21a2 2 0 0 0 3 0"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    arrow: '<path d="M15 5l-7 7 7 7"/>',
    play: '<path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    star: '<path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9z"/>',
    flame: '<path d="M12 3s5 4.6 5 8.6a5 5 0 0 1-10 0c0-1.6.6-2.7.6-2.7s.2 2 2 2c1.6 0 .4-5 2.4-7.9z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 1.9"/>'
  };

  function icon(name, cls) {
    var p = PATHS[name] || PATHS.star;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + ">" + p + "</svg>";
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* نص مختلط: بيلف أي مقطع بلغة لاتينية أو سيريلية أو صينية في bdi عشان
     علامات الترقيم وترتيب الكلمات ما يتقلبش جوه سياق عربي (RTL).
     المدى لازم يغطي كل حروف اللغات اللي بندرّسها:
       Latin-1 + Latin Extended-A/B (فرنسي، ألماني، إسباني، إيطالي، تركي، بولندي)
       Greek (يوناني)، Cyrillic (روسي، أوكراني، بلغاري)
       CJK: كانا وكانجي وهانغول + ترقيم CJK
     لو حرف من لغة جديدة مش داخل المدى، بيتقطع المقطع ويتقلب — عشان كده
     فيه اختبار بيعدّ كل حرف في كل حزمة وبيتأكد إنه مغطى. */
  var MIX_LTR = "A-Za-z\\u00C0-\\u02AF\\u0370-\\u03FF\\u0400-\\u052F" +
    "\\u3000-\\u303F\\u3040-\\u30FF\\u3400-\\u4DBF\\u4E00-\\u9FFF" +
    "\\uAC00-\\uD7AF\\uFF01-\\uFF60\\uFF66-\\uFF9F";
  var MIX_WORD = new RegExp(
    "([" + MIX_LTR + "]" +
    "[" + MIX_LTR + "0-9 ,.!?'\"()\\/_:;\\-\\u2013\\u2014]*" +
    "[" + MIX_LTR + ".!?)]" + "|[" + MIX_LTR + "])"
  );

  function mix(text) {
    if (text == null) return "";
    var parts = String(text).split(MIX_WORD);
    var out = "";
    for (var i = 0; i < parts.length; i++) {
      if (i % 2) out += '<bdi dir="ltr">' + esc(parts[i]) + "</bdi>";
      else out += esc(parts[i]);
    }
    return out;
  }

  /* ---------------- توست ومودال ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  function modal(opts) {
    var m = document.getElementById("modal");
    document.getElementById("modalTitle").textContent = opts.title || "";
    document.getElementById("modalBody").innerHTML = opts.body || "";
    var acts = document.getElementById("modalActions");
    acts.innerHTML = "";
    (opts.actions || [{ label: "تمام", primary: true }]).forEach(function (a) {
      var b = document.createElement("button");
      b.className = "btn " + (a.primary ? "" : "ghost");
      b.textContent = a.label;
      b.onclick = function () {
        closeModal();
        if (a.act) a.act();
      };
      acts.appendChild(b);
    });
    m.hidden = false;
    m.querySelector(".modal-backdrop").onclick = closeModal;
  }
  function closeModal() { document.getElementById("modal").hidden = true; }

  /* ---------------- إشعارات محلية (المرحلة الأولى) ---------------- */
  var NKEY = "lky.notifications.v3";
  function notify(title, body) {
    var list = [];
    try { list = JSON.parse(localStorage.getItem(NKEY) || "[]"); } catch (e) {}
    list.unshift({
      id: "n" + Date.now(),
      from: "لغة كل يوم",
      title: title,
      body: body,
      at: new Date().toISOString(),
      read: false
    });
    try { localStorage.setItem(NKEY, JSON.stringify(list.slice(0, 50))); } catch (e) {}
  }

  /* صيغة الجمع العربي: 1 / 2 / 3-10 / 11+ */
  function plural(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return few.replace("%n", n);
    return many.replace("%n", n);
  }

  /* ---------------- حالة ---------------- */
  function profile() { return P; }

  function levelOf() {
    if (!P) return "A1";
    return P.placement.level || "A1";
  }

  function monthGoalProgress() {
    if (!P.month.goal) return 0;
    return Math.min(100, Math.round((P.month.points / P.month.goal) * 100));
  }

  function nextLesson() {
    var list = App.LESSONS;
    var level = levelOf();
    var start = -1;
    for (var k = 0; k < list.length; k++) {
      if (start < 0 && list[k].level === level) start = k;
    }
    if (start > 0) {
      for (var j = start; j < list.length; j++) {
        if (!P.completed[list[j].id] && j <= P.unlocked) return list[j];
      }
    }
    for (var i = 0; i < list.length; i++) {
      if (!P.completed[list[i].id] && i <= P.unlocked) return list[i];
    }
    return list[list.length - 1];
  }

  function titleOf() {
    var id = P.shop.title;
    if (!id) return "";
    for (var i = 0; i < App.SHOP.length; i++) if (App.SHOP[i].id === id) return App.SHOP[i].name;
    return "";
  }

  /* ---------------- التنقل ---------------- */
  var NAV = [
    { href: "#/home", label: "الرئيسية", icon: "home" },
    { href: "#/lessons", label: "الدروس", icon: "book" },
    { href: "#/review", label: "مراجعة الأخطاء", icon: "refresh" },
    { href: "#/monthly", label: "الاختبار الشهري", icon: "chart" },
    { href: "#/sentences", label: "أهم الجمل", icon: "quote" },
    { href: "#/words", label: "أهم الكلمات", icon: "word" },
    { href: "#/shop", label: "متجر النقاط", icon: "bag" },
    { href: "#/notifications", label: "الإشعارات", icon: "bell" },
    { href: "#/settings", label: "الإعدادات", icon: "gear" }
  ];
  var TABS = ["#/home", "#/lessons", "#/sentences", "#/words", "#/settings"];

  function drawChrome() {
    var route = (location.hash || "#/home").split("/").slice(0, 2).join("/");
    var side = document.getElementById("topbarSide");
    side.innerHTML =
      '<span class="pill accent">' + levelOf() + "</span>" +
      '<span class="pill gold">' + (P.points || 0) + " نقطة</span>";

    var unread = 0;
    try {
      var list = JSON.parse(localStorage.getItem(NKEY) || "[]");
      unread = list.filter(function (n) { return !n.read; }).length;
    } catch (e) {}

    document.getElementById("rail").innerHTML =
      '<div class="rail-sep">التعلّم</div>' +
      NAV.slice(0, 4).map(function (n) {
        return railLink(n, route);
      }).join("") +
      '<div class="rail-sep">المكتبة</div>' +
      NAV.slice(4, 6).map(function (n) { return railLink(n, route); }).join("") +
      '<div class="rail-sep">حاجات تانية</div>' +
      NAV.slice(6).map(function (n) {
        var extra = n.href === "#/notifications" && unread ? ' <span class="badge new">' + unread + "</span>" : "";
        return railLink(n, route, extra);
      }).join("") +
      '<div class="rail-note">' + (titleOf() ? "لقبك الحالي: <b>" + esc(titleOf()) + "</b>" : "اجمع نقاط وافتح ألقاب من متجر النقاط.") + "</div>";

    document.getElementById("tabbar").innerHTML = TABS.map(function (h) {
      var n = null;
      NAV.forEach(function (x) { if (x.href === h) n = x; });
      var on = route === h;
      return '<a class="tab ' + (on ? "on" : "") + '" href="' + h + '">' + icon(n.icon) + "<span>" + n.label + "</span></a>";
    }).join("");
  }

  function railLink(n, route, extra) {
    var on = route === n.href;
    return '<a class="rail-link ' + (on ? "on" : "") + '" href="' + n.href + '">' + icon(n.icon) + "<span>" + n.label + (extra || "") + "</span></a>";
  }

  /* ---------------- التوجيه ---------------- */
  var ROUTES = {};

  function route() {
    var hash = location.hash || "#/home";
    var parts = hash.replace(/^#\//, "").split("/");
    var name = parts[0] || "home";
    var arg = parts[1] || "";
    if (!P.name && name !== "welcome") { location.hash = "#/welcome"; return; }
    document.body.classList.toggle("bare", name === "welcome");
    document.body.classList.toggle("focused", name === "placement" || name === "lesson");
    drawChrome();
    var view = document.getElementById("view");
    var fn = ROUTES[name] || ROUTES.home;
    fn(view, arg);
    view.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* سطر اللغات الجاهزة: لو كل اللغات المسجّلة جاهزة، مفيش داعي نقول إن فيه
     لغات بتتفتح واحدة واحدة — الكلام ده بيبقى صح بس لما فيه لغة لسه بتتجهّز. */
  function langsLine() {
    var all = (App.lang.list || []);
    var names = App.lang.readyNames().join(" و") || "الإنجليزية";
    var pending = all.filter(function (l) { return App.lang.stateOf(l) !== "ready"; });
    if (!pending.length) return "اللغات كلها جاهزة بالكامل.";
    return names + " جاهزة بالكامل. باقي اللغات بتتفتح واحدة واحدة.";
  }

  function go(hash) { location.hash = hash; }

  /* لو data.js ما اتحمّلش لأي سبب (404 في لحظة النشر، كاش بايظ، نت قطع)،
     بنحاول نحمّله مرة تانية بكسر كاش، ولو فشل بنقول للمستخدم بدل شاشة فاضية. */
  var dataLoad = null;   /* محاولة تحميل واحدة بس، حتى لو الإقلاع اتنادى مرتين */
  function loadData() {
    if (dataLoad) return dataLoad;
    dataLoad = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "assets/js/data.js?v=" + Date.now();
      s.onload = function () {
        if (App.data && typeof App.data.init === "function") resolve();
        else reject(new Error("data.js loaded but App.data missing"));
      };
      s.onerror = function () { reject(new Error("data.js failed to load")); };
      document.head.appendChild(s);
    });
    return dataLoad;
  }

  function bootError() {
    var host = document.getElementById("app") || document.body;
    host.innerHTML =
      '<div style="max-width:520px;margin:16vh auto;padding:24px;text-align:center">' +
        '<h1 style="font-size:20px;margin:0 0 10px">الصفحة ما فتحتش صح</h1>' +
        '<p style="line-height:1.9;color:#666">ملف بيانات التطبيق مالوش وصول دلوقتي. اضغط تحديث وجرّب تاني — تقدمك محفوظ على جهازك ومش هيضيع.</p>' +
        '<button id="bootRetry" style="margin-top:16px;padding:12px 22px;border-radius:12px;border:0;background:#0f5c56;color:#fff;font:inherit;cursor:pointer">حدّث الصفحة</button>' +
      "</div>";
    var btn = document.getElementById("bootRetry");
    if (btn) btn.onclick = function () { location.reload(); };
  }

  /* ---------------- الإقلاع ---------------- */
  var booted = false;
  async function boot() {
    if (booted) return;   /* إقلاع واحد بس */
    booted = true;
    try {
      if (!App.data || typeof App.data.init !== "function") await loadData();
      await App.data.init();
    } catch (e) {
      bootError();
      return;
    }
    P = App.data.profile;
    if (!P.month.goal) P.month.goal = 0;
    App.content.capture();
    App.content.use(App.lang.course().base);
    App.engine.build();
    App.engine.ui = App.ui;
    App.lang.applyContent();
    document.title = "لغة كل يوم — " + App.lang.course().name;
    window.addEventListener("hashchange", route);
    if (!location.hash) location.hash = P.name ? "#/home" : "#/welcome";
    route();
    // حفظ احتياطي عند قفل الصفحة
    window.addEventListener("pagehide", function () { App.data.flush(); });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") App.data.flush();
    });
  }

  /* شاشة «قيد الإضافة» لأي لغة لسه محتواها ما جاهزش */
  /* الأرقام اللي شاشة «قيد الإضافة» بتعرضها بتتاخد من أكمل حزمة جاهزة،
     مش من رقم مكتوب بالإيد ولا من الإنجليزية بس (الإنجليزية ١٩٢ تمرين
     واللغات اللي بعدها ٢٤٠، فالأمانة إننا نعرض الأكبر الفعلي). */
  function reference() {
    var best = { lessons: 0, reviews: 0, exercises: 0, words: 0, sentences: 0, placement: 0 };
    (App.lang.list || []).forEach(function (l) {
      if (!App.content.has(l.base)) return;
      var inv = App.content.count(l.base);
      var bundle = (App.content.raw() || {})[l.base] || {};
      var lessons = (bundle.lessons || []).filter(function (x) { return x.kind !== "review"; }).length;
      var reviews = (bundle.lessons || []).filter(function (x) { return x.kind === "review"; }).length;
      inv.lessons = lessons;
      inv.reviews = reviews;
      ["lessons", "reviews", "exercises", "words", "sentences", "placement"].forEach(function (k) {
        if ((inv[k] || 0) > (best[k] || 0)) best[k] = inv[k];
      });
    });
    if (!best.lessons) best = App.lang.inventory("en");
    return best;
  }

  function langGate(view, what) {
    if (App.lang.ready()) return false;
    var l = App.lang.course();
    var inv = reference();
    var ready = App.lang.list.filter(function (x) { return App.lang.stateOf(x) === "ready"; });
    view.innerHTML =
      '<div class="page-head"><span class="eyebrow">قيد الإضافة</span>' +
      "<h1>" + esc(l.name) + " لسه بتتجهّز</h1>" +
      "<p>اللغات بتتفتح واحدة واحدة، وكل لغة بتخلص بالكامل قبل اللي بعدها.</p></div>" +
      '<div class="card pad-lg">' +
        '<div class="row" style="gap:12px;margin-bottom:14px">' +
          '<span class="lang-chip">' + esc(l.chip) + "</span>" +
          '<div><b style="font-size:17px">' + esc(l.name) + '</b><div class="tiny muted">' + esc(l.native) + "</div></div>" +
        "</div>" +
        "<p class='small' style='color:var(--ink-2)'>" + (what ? esc(what) + " " : "") +
          "لما اللغة دي تفتح، هتلاقي فيها نفس اللي في اللغات الجاهزة بالظبط:</p>" +
        '<div class="grid two" style="margin:14px 0">' +
          '<div class="kv"><span>دروس مشروحة</span><b>' + inv.lessons + "</b></div>" +
          '<div class="kv"><span>مراجعات</span><b>' + inv.reviews + "</b></div>" +
          '<div class="kv"><span>تمارين</span><b>' + inv.exercises + "</b></div>" +
          '<div class="kv"><span>اختبار مستوى (سؤال)</span><b>' + inv.placement + "</b></div>" +
          '<div class="kv"><span>كلمات</span><b>' + inv.words + "</b></div>" +
          '<div class="kv"><span>جمل</span><b>' + inv.sentences + "</b></div>" +
        "</div>" +
        '<button class="btn block" id="backEn">كمّل بالإنجليزية دلوقتي</button>' +
        '<button class="btn ghost block" id="toSettings" style="margin-top:8px">غيّر اللغة من الإعدادات</button>' +
      "</div>";
    view.querySelector("#backEn").onclick = function () {
      var p = App.data.profile;
      p.settings.course = "en-US";
      p.settings.lang = "en-US";
      App.data.save();
      setTimeout(function () { location.reload(); }, 200);
    };
    view.querySelector("#toSettings").onclick = function () { location.hash = "#/settings"; };
    return true;
  }

  App.langGate = langGate;
  /* أرقام عربية-هندية للعرض جوه نص عربي */
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }

  App.ui = { icon: icon, esc: esc, mix: mix, toast: toast, modal: modal, closeModal: closeModal, plural: plural, arNum: arNum, langsLine: langsLine };
  App.profile = profile;
  App.notify = notify;
  App.levelOf = levelOf;
  App.monthGoalProgress = monthGoalProgress;
  App.nextLesson = nextLesson;
  App.titleOf = titleOf;
  App.go = go;
  App.route = route;
  App.routes = ROUTES;
  App.drawChrome = drawChrome;
  App.NKEY = NKEY;
  App.boot = boot;
})();
