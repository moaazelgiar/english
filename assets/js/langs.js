/* ==========================================================================
   لغة كل يوم — اللغات: السجل، فروق الإنجليزية (أمريكي/بريطاني)، وتطبيقها
   --------------------------------------------------------------------------
   الإنجليزية هي اللغة الجاهزة دلوقتي. الاتنين (أمريكي وبريطاني) بيشاركوا نفس
   الدروس، والفرق بينهم في تلات حاجات: الإملاء، والمفردات، والصوت اللي بيقرأ.
   باقي اللغات مسجّلة بحالتها «قيد الإضافة» وبتظهر بشاشة واضحة مش فاضية.
   ========================================================================== */
(function () {
  "use strict";
  var App = (window.App = window.App || {});

  var LANGS = [
    { code: "en-GB", base: "en", name: "الإنجليزية البريطانية", chip: "UK", native: "English (UK)", status: "ready", speech: "en-GB", variant: "uk" },
    { code: "en-US", base: "en", name: "الإنجليزية الأمريكية", chip: "US", native: "English (US)", status: "ready", speech: "en-US", variant: "us" },
    { code: "fr", base: "fr", name: "الفرنسية", chip: "FR", native: "Français", status: "ready", speech: "fr-FR", variant: null },
    { code: "de", base: "de", name: "الألمانية", chip: "DE", native: "Deutsch", status: "ready", speech: "de-DE", variant: null },
    { code: "it", base: "it", name: "الإيطالية", chip: "IT", native: "Italiano", status: "soon", speech: "it-IT", variant: null },
    { code: "es", base: "es", name: "الإسبانية", chip: "ES", native: "Español", status: "soon", speech: "es-ES", variant: null },
    { code: "tr", base: "tr", name: "التركية", chip: "TR", native: "Türkçe", status: "soon", speech: "tr-TR", variant: null },
    { code: "zh", base: "zh", name: "الصينية", chip: "ZH", native: "中文", status: "soon", speech: "zh-CN", variant: null },
    { code: "ru", base: "ru", name: "الروسية", chip: "RU", native: "Русский", status: "soon", speech: "ru-RU", variant: null },
    { code: "ja", base: "ja", name: "اليابانية", chip: "JA", native: "日本語", status: "soon", speech: "ja-JP", variant: null }
  ];

  /* فروق الإملاء: بتتطبق على كل النصوص الإنجليزية (آمنة، الكلمة واحدة المعنى) */
  var SPELL = [
    ["color", "colour"], ["favorite", "favourite"], ["honor", "honour"], ["labor", "labour"],
    ["neighbor", "neighbour"], ["behavior", "behaviour"], ["flavor", "flavour"], ["humor", "humour"],
    ["rumor", "rumour"], ["center", "centre"], ["theater", "theatre"], ["meter", "metre"],
    ["liter", "litre"], ["fiber", "fibre"], ["organize", "organise"], ["realize", "realise"],
    ["apologize", "apologise"], ["recognize", "recognise"], ["traveling", "travelling"],
    ["traveled", "travelled"], ["canceled", "cancelled"], ["modeling", "modelling"],
    ["labeled", "labelled"], ["gray", "grey"], ["defense", "defence"], ["offense", "offence"],
    ["jewelry", "jewellery"], ["aluminum", "aluminium"], ["catalog", "catalogue"], ["analyze", "analyse"]
  ];

  /* فروق المفردات: بتتطبق على قايمة الكلمات بس، لأنها كلمات ليها معنى واحد
     في القايمة، لكن في جملة عادية ممكن الكلمة يكون ليها معنى تاني (flat = مستوي) */
  var VOCAB = [
    ["apartment", "flat"], ["closet", "wardrobe"], ["faucet", "tap"], ["gas", "petrol"],
    ["trash", "rubbish"], ["cookie", "biscuit"], ["sidewalk", "pavement"],
    ["movie", "film"], ["truck", "lorry"], ["elevator", "lift"], ["soccer", "football"],
    ["diaper", "nappy"], ["math", "maths"], ["mom", "mum"], ["subway", "underground"],
    ["fries", "chips"], ["parking lot", "car park"]
  ];

  /* كل زوج [أمريكي، بريطاني]. الخرايط بتتحول من الشكل الحالي للشكل المطلوب. */
  function buildToUK(pairs) {
    var m = {};
    for (var i = 0; i < pairs.length; i++) m[pairs[i][0]] = pairs[i][1];
    return m;
  }
  function buildToUS(pairs) {
    var m = {};
    for (var i = 0; i < pairs.length; i++) m[pairs[i][1]] = pairs[i][0];
    return m;
  }

  var SPELL_TO_UK = buildToUK(SPELL);
  var SPELL_TO_US = buildToUS(SPELL);
  var VOCAB_TO_UK = buildToUK(VOCAB);
  var VOCAB_TO_US = buildToUS(VOCAB);

  function keepCase(src, rep) {
    if (!src || !rep) return rep;
    if (src === src.toUpperCase() && src.length > 1) return rep.toUpperCase();
    if (src[0] === src[0].toUpperCase()) return rep.charAt(0).toUpperCase() + rep.slice(1);
    return rep;
  }

  function replaceWords(text, map) {
    if (!text) return text;
    return String(text).replace(/[A-Za-z]+/g, function (w) {
      var k = w.toLowerCase();
      if (!map[k]) return w;
      return keepCase(w, map[k]);
    });
  }

  var Lang = {
    list: LANGS,

    get(code) {
      for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
      return LANGS[1];
    },

    course() {
      var code = (App.data && App.data.profile && App.data.profile.settings.course) || "en-US";
      return this.get(code);
    },

    ready() {
      var b = this.course();
      if (App.content && App.content.has(b.base)) return true;
      return b.status === "ready";
    },

    readyNames() {
      return LANGS.filter(function (l) { return App.content && App.content.has(l.base); })
        .map(function (l) { return l.name; });
    },

    /* حالة اللغة للعرض: متاحة لو حزمتها موجودة */
    stateOf(l) {
      if (App.content && App.content.has(l.base)) return "ready";
      return l.status;
    },

    variant() { return this.course().variant; },

    /* نص إنجليزي بالشكل المناسب للنسخة المختارة */
    spell(text) {
      var v = this.variant();
      if (!v || !text) return text;
      return replaceWords(text, v === "uk" ? SPELL_TO_UK : SPELL_TO_US);
    },

    /* كلمة من قايمة الكلمات، مع فروق المفردات كمان */
    word(text) {
      var v = this.variant();
      if (!v || !text) return text;
      var out = replaceWords(text, v === "uk" ? SPELL_TO_UK : SPELL_TO_US);
      if (out.indexOf(" ") === -1) {
        out = replaceWords(out, v === "uk" ? VOCAB_TO_UK : VOCAB_TO_US);
      }
      return out;
    },

    /* بيطبّق الفروق على المحتوى المحمّل مرة واحدة عند التشغيل */
    applyContent() {
      var self = this;
      var v = this.variant();
      if (!v) return;
      var sp = function (s) { return self.spell(s); };

      (App.SENTENCES || []).forEach(function (t) {
        t.s.forEach(function (p) { p[0] = sp(p[0]); });
      });
      (App.WORDS || []).forEach(function (t) {
        t.w.forEach(function (p) { p[0] = self.word(p[0]); });
      });
      (App.LESSONS || []).forEach(function (l) {
        (l.examples || []).forEach(function (e) { e.en = sp(e.en); });
        ["exercises", "harder"].forEach(function (k) {
          (l[k] || []).forEach(function (ex) {
            if (ex.options) ex.options = ex.options.map(sp);
            if (ex.accept) ex.accept = ex.accept.map(sp);
            if (ex.audio) ex.audio = sp(ex.audio);
            if (ex.q) ex.q = sp(ex.q);
            if (ex.why) ex.why = sp(ex.why);
          });
        });
      });
      var P = App.PLACEMENT;
      if (P) {
        P.questions.forEach(function (q) {
          if (q.options) q.options = q.options.map(sp);
          if (q.audio) q.audio = sp(q.audio);
          if (q.q) q.q = sp(q.q);
        });
      }
    },

    /* تغيير اللغة: بيحفظ ويحدّث الصوت ويعيد تحميل الصفحة عشان المحتوى يتظبط */
    set(code) {
      var l = this.get(code);
      var p = App.data.profile;
      p.settings.course = l.code;
      p.settings.lang = l.speech;
      App.data.save();
      setTimeout(function () { location.reload(); }, 250);
    },

    /* اللي المفروض يتعمل في اللغة الجديدة، بنفس حجم الإنجليزية */
    inventory(base) {
      if (base && App.content && App.content.count) return App.content.count(base);
      var lessons = (App.LESSONS || []).filter(function (l) { return l.kind !== "review"; }).length;
      var reviews = (App.LESSONS || []).filter(function (l) { return l.kind === "review"; }).length;
      var ex = 0;
      (App.LESSONS || []).forEach(function (l) { ex += (l.exercises || []).length + (l.harder || []).length; });
      var words = (App.WORDS || []).reduce(function (a, t) { return a + t.w.length; }, 0);
      var sent = (App.SENTENCES || []).reduce(function (a, t) { return a + t.s.length; }, 0);
      return {
        lessons: lessons, reviews: reviews, exercises: ex,
        words: words, sentences: sent,
        placement: (App.PLACEMENT && App.PLACEMENT.questions.length) || 0
      };
    }
  };

  App.lang = Lang;
})();
