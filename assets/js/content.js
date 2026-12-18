/* ==========================================================================
   لغة كل يوم — حِزم المحتوى (Content bundles)
   --------------------------------------------------------------------------
   كل لغة ليها حزمة محتوى مستقلة:
     { lessons: [], words: [], sentences: [], placement: { bands, questions } }
   الإنجليزية موجودة دلوقتي. لما نضيف لغة جديدة، بنعمل ملف محتوى بيبني
   App.RAW.<code> بنفس الشكل، وبس. الواجهة والتمارين والاختبارات كلها
   بتشتغل على الحزمة النشطة، فمفيش أي كود جديد محتاج يتكتب.

   مثال ملف لغة جديدة:
     App.RAW.fr = {
       lessons: [ ...نفس شكل دروس الإنجليزية... ],
       words: [ { t: "الأكثر استخدامًا ١–٥٠", w: [["bonjour","صباح الخير"], ...] } ],
       sentences: [ { t: "التحيات", s: [["Bonjour, ça va ?","أهلاً، إزيك؟"], ...] } ],
       placement: { bands: [...], questions: [...] }
     };
   ========================================================================== */
(function () {
  "use strict";
  var App = (window.App = window.App || {});
  var RAW = (App.RAW = App.RAW || {});

  var Content = {
    /* بياخد المحتوى المحمّل من ملفات الإنجليزية ويحفظه كحزمة "en" */
    capture() {
      RAW.en = {
        lessons: App.LESSONS || [],
        words: App.WORDS || [],
        sentences: App.SENTENCES || [],
        placement: App.PLACEMENT || { bands: [], questions: [] }
      };
      return RAW.en;
    },

    /* الحزمة بتتحسب جاهزة بس لما تكتمل: ٢٠ درس، ١٠٠٠ كلمة، ٣٠٠ جملة، ٣٠ سؤال.
       كده أي شغل ناقص ما بيظهرش للطالب كشاشة فاضية أو ناقصة. */
    has(base) {
      var b = RAW[base];
      if (!b || !b.lessons || !b.placement) return false;
      var words = 0, sents = 0;
      (b.words || []).forEach(function (g) { words += (g.w || []).length; });
      (b.sentences || []).forEach(function (g) { sents += (g.s || []).length; });
      return b.lessons.length >= 20 &&
        words >= 1000 &&
        sents >= 300 &&
        (b.placement.questions || []).length >= 30;
    },

    /* عدد اللي موجود فعليًا في الحزمة (للتقارير وللشاشة) */
    count(base) {
      var b = RAW[base] || {};
      var words = 0, sents = 0, ex = 0;
      (b.words || []).forEach(function (g) { words += (g.w || []).length; });
      (b.sentences || []).forEach(function (g) { sents += (g.s || []).length; });
      (b.lessons || []).forEach(function (l) {
        ex += (l.exercises || []).length + (l.harder || []).length;
      });
      return {
        lessons: (b.lessons || []).length,
        exercises: ex,
        words: words,
        sentences: sents,
        placement: ((b.placement || {}).questions || []).length
      };
    },

    /* بيمسك الحزمة النشطة ويحطها في المتغيرات العامة اللي التطبيق بيقرأ منها */
    use(base) {
      if (!this.has(base)) return false;
      var b = RAW[base];
      App.LESSONS = b.lessons;
      App.WORDS = b.words;
      App.SENTENCES = b.sentences;
      App.PLACEMENT = b.placement;
      return true;
    },

    raw() { return RAW; }
  };

  App.content = Content;
})();
