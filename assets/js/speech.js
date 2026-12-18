/* ==========================================================================
   لغة كل يوم — الصوت (نطق الكلمات والجمل)
   10 شخصيات صوتية، كل واحدة بسرعة ونبرة مختلفة، وبتختار أفضل صوت متاح
   على الجهاز للغة المختارة. لو الجهاز ما عندوش غير صوت واحد، السرعة
   والنبرة بيعملوا الفرق بين الشخصيات.
   ========================================================================== */
(function () {
  "use strict";

  var LANGS = [
    { code: "en-US", label: "الإنجليزية (أمريكي)", sample: "Learning a language is a daily habit." },
    { code: "en-GB", label: "الإنجليزية (بريطاني)", sample: "Learning a language is a daily habit." },
    { code: "fr-FR", label: "الفرنسية", sample: "Apprendre une langue est une habitude quotidienne." },
    { code: "es-ES", label: "الإسبانية", sample: "Aprender un idioma es un hábito diario." },
    { code: "de-DE", label: "الألمانية", sample: "Eine Sprache zu lernen ist eine tägliche Gewohnheit." },
    { code: "it-IT", label: "الإيطالية", sample: "Imparare una lingua è un'abitudine quotidiana." },
    { code: "tr-TR", label: "التركية", sample: "Dil öğrenmek günlük bir alışkanlıktır." },
    { code: "ru-RU", label: "الروسية", sample: "Учить язык — это ежедневная привычка." },
    { code: "ja-JP", label: "اليابانية", sample: "言語を学ぶことは毎日の習慣です。" },
    { code: "zh-CN", label: "الصينية", sample: "学习一门语言是一种日常习惯。" }
  ];

  // الشخصيات العشرة. prefer: أسماء أصوات حقيقية بندوّر عليها الأول.
  var PROFILES = [
    { id: "v1", name: "هدوء", desc: "نطق واضح وبطيء شوية — مناسب للبداية", rate: 0.78, pitch: 1.0, prefer: ["Samantha", "Google US English", "Microsoft Aria"] },
    { id: "v2", name: "سارة", desc: "صوت نسائي دافئ", rate: 0.9, pitch: 1.18, prefer: ["Google UK English Female", "Samantha", "Karen", "Microsoft Zira"] },
    { id: "v3", name: "أدم", desc: "صوت رجالي عميق", rate: 0.9, pitch: 0.72, prefer: ["Google UK English Male", "Daniel", "Alex", "Microsoft David"] },
    { id: "v4", name: "طبيعي", desc: "سرعة الكلام العادية", rate: 1.0, pitch: 1.0, prefer: ["Google US English", "Samantha", "Alex"] },
    { id: "v5", name: "معلمة", desc: "بطيء جدًا وواضح — لتعلّم النطق", rate: 0.62, pitch: 1.05, prefer: ["Google UK English Female", "Microsoft Zira", "Samantha"] },
    { id: "v6", name: "مدرّس", desc: "نطق مدرسي مرتب", rate: 0.86, pitch: 0.88, prefer: ["Daniel", "Google UK English Male", "Microsoft Mark"] },
    { id: "v7", name: "سريع", desc: "زي الأفلام — تدريب على السرعة", rate: 1.18, pitch: 1.0, prefer: ["Google US English", "Alex"] },
    { id: "v8", name: "ليلى", desc: "صوت بناتي خفيف", rate: 0.95, pitch: 1.32, prefer: ["Microsoft Zira", "Google UK English Female", "Victoria"] },
    { id: "v9", name: "خالد", desc: "نبرة هادئة رزينة", rate: 0.8, pitch: 0.8, prefer: ["Microsoft David", "Google UK English Male", "Daniel"] },
    { id: "v10", name: "راديو", desc: "نبرة إذاعية واثقة", rate: 1.04, pitch: 0.92, prefer: ["Microsoft Mark", "Alex", "Google US English"] }
  ];

  var cache = [];

  function refresh() {
    try { cache = window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : []; }
    catch (e) { cache = []; }
    return cache;
  }

  function norm(s) { return (s || "").toLowerCase(); }

  function pickVoice(profile, lang) {
    var voices = cache.length ? cache : refresh();
    if (!voices.length) return null;
    var exact = voices.filter(function (v) { return norm(v.lang).replace("_", "-") === norm(lang); });
    var base = lang.split("-")[0];
    var near = voices.filter(function (v) { return norm(v.lang).indexOf(base) === 0; });
    var pool = exact.length ? exact : near.length ? near : voices;
    for (var i = 0; i < profile.prefer.length; i++) {
      var p = norm(profile.prefer[i]);
      for (var j = 0; j < pool.length; j++) {
        if (norm(pool[j].name).indexOf(p) >= 0) return pool[j];
      }
    }
    return pool[0];
  }

  var Speech = {
    langs: LANGS,
    profiles: PROFILES,
    available: function () { return cache.length ? cache : refresh(); },
    profile: function (id) {
      for (var i = 0; i < PROFILES.length; i++) if (PROFILES[i].id === id) return PROFILES[i];
      return PROFILES[0];
    },
    langLabel: function (code) {
      for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i].label;
      return code;
    },
    speak: function (text, opts) {
      opts = opts || {};
      if (!text || !window.speechSynthesis) return false;
      try { window.speechSynthesis.cancel(); } catch (e) {}
      var profile = this.profile(opts.profileId || (window.App && App.data && App.data.profile.settings.voice) || "v1");
      var lang = opts.lang || (window.App && App.data && App.data.profile.settings.lang) || "en-US";
      var u = new SpeechSynthesisUtterance(text);
      var v = pickVoice(profile, lang);
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = lang; }
      u.rate = Math.max(0.4, Math.min(1.6, (profile.rate || 1) * (opts.rate || 1)));
      u.pitch = Math.max(0.4, Math.min(1.8, profile.pitch || 1));
      u.volume = 1;
      window.speechSynthesis.speak(u);
      return true;
    },
    stop: function () { try { window.speechSynthesis.cancel(); } catch (e) {} }
  };

  if (window.speechSynthesis) {
    refresh();
    window.speechSynthesis.onvoiceschanged = refresh;
  }

  window.App = window.App || {};
  window.App.speech = Speech;
})();
