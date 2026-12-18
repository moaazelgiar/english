/* لغة كل يوم — اختبار تحديد المستوى
   30 سؤال، خمسة نطاقات (A1 → C1)، ستة أسئلة لكل نطاق.
   أربعة أسئلة سماع بيتقرأوا بصوت الجهاز. الترتيب من الأسهل للأصعب
   عشان الاختبار يبقى تجربة تدريجية زي اختبارات المستوى الحقيقية. */
(function () {
  "use strict";
  window.App = window.App || {};

  var BANDS = [
    { code: "A1", name: "مبتدئ", desc: "بتفهم كلمات وجمل قصيرة جدًا" },
    { code: "A2", name: "أساسي", desc: "بتتعامل مع مواقف يومية بسيطة" },
    { code: "B1", name: "متوسط", desc: "بتتكلم عن خبراتك وأفكارك بجمل مترابطة" },
    { code: "B2", name: "متوسط متقدم", desc: "بتناقش وتفهم نصوص معقدة" },
    { code: "C1", name: "متقدم", desc: "بتستخدم اللغة بمرونة ودقة عالية" }
  ];

  var Q = [
    /* ---------- A1 ---------- */
    { id: "p1", level: "A1", skill: "قواعد", q: "She ____ a teacher.", options: ["am", "is", "are", "be"], answer: 1 },
    { id: "p2", level: "A1", skill: "مفردات", q: "أي عبارة تستخدمها لما تقابل حد الصبح؟", options: ["Good night", "Good morning", "Good bye", "See you"], answer: 1 },
    { id: "p3", level: "A1", skill: "سماع", type: "listen", audio: "I have two brothers and one sister.", q: "اسمع الجملة. كم أخ عند المتكلم؟", options: ["واحد", "اتنين", "تلاتة", "أربعة"], answer: 1 },
    { id: "p4", level: "A1", skill: "قواعد", q: "جمع كلمة city:", options: ["citys", "cities", "cityes", "city"], answer: 1 },
    { id: "p5", level: "A1", skill: "قواعد", q: "I eat ____ apple every day.", options: ["a", "an", "the", "—"], answer: 1 },
    { id: "p6", level: "A1", skill: "حروف جر", q: "I go to school ____ bus.", options: ["with", "by", "on", "in"], answer: 1 },

    /* ---------- A2 ---------- */
    { id: "p7", level: "A2", skill: "قواعد", q: "Yesterday I ____ to the market with my mother.", options: ["go", "went", "gone", "going"], answer: 1 },
    { id: "p8", level: "A2", skill: "قواعد", q: "He ____ TV at the moment.", options: ["watches", "is watching", "watch", "watched"], answer: 1 },
    { id: "p9", level: "A2", skill: "سماع", type: "listen", audio: "She usually gets up at half past six.", q: "اسمع الجملة. هي بتصحى الساعة كام؟", options: ["6:00", "6:15", "6:30", "7:30"], answer: 2 },
    { id: "p10", level: "A2", skill: "قواعد", q: "I have lived in this flat ____ 2019.", options: ["for", "since", "from", "ago"], answer: 1 },
    { id: "p11", level: "A2", skill: "مفردات", q: "This bag is ____ than that one.", options: ["cheap", "cheaper", "cheapest", "more cheap"], answer: 1 },
    { id: "p12", level: "A2", skill: "قواعد", q: "You ____ smoke here. It's a hospital.", options: ["don't have to", "mustn't", "shouldn't", "couldn't"], answer: 1 },

    /* ---------- B1 ---------- */
    { id: "p13", level: "B1", skill: "قواعد", q: "I ____ my keys. I can't get into the house.", options: ["lose", "lost", "have lost", "am losing"], answer: 2 },
    { id: "p14", level: "B1", skill: "قواعد", q: "If it ____ tomorrow, we will cancel the trip.", options: ["will rain", "rains", "rained", "would rain"], answer: 1 },
    { id: "p15", level: "B1", skill: "سماع", type: "listen", audio: "The meeting has been moved to Thursday at ten.", q: "اسمع الجملة. إمتى الاجتماع دلوقتي؟", options: ["الخميس الساعة 10", "التلات الساعة 10", "الخميس الساعة 12", "الأربع الساعة 10"], answer: 0 },
    { id: "p16", level: "B1", skill: "قواعد", q: "The letter ____ yesterday morning.", options: ["sent", "was sent", "is sent", "has sent"], answer: 1 },
    { id: "p17", level: "B1", skill: "قواعد", q: "He said he ____ very busy that week.", options: ["is", "was", "will be", "be"], answer: 1 },
    { id: "p18", level: "B1", skill: "مفردات", q: "She is the ____ student in the class.", options: ["better", "best", "good", "most good"], answer: 1 },

    /* ---------- B2 ---------- */
    { id: "p19", level: "B2", skill: "قواعد", q: "If I ____ you, I would take that offer.", options: ["am", "was", "were", "will be"], answer: 2 },
    { id: "p20", level: "B2", skill: "قواعد", q: "The main road ____ at the moment, so expect delays.", options: ["repairs", "is repairing", "is being repaired", "has repaired"], answer: 2 },
    { id: "p21", level: "B2", skill: "سماع", type: "listen", audio: "Despite the heavy rain, the match continued until the final whistle.", q: "اسمع الجملة. إيه اللي حصل في الماتش؟", options: ["اتلغى", "اتأجل", "كمّل لحد آخر صافرة", "وقف في النص"], answer: 2 },
    { id: "p22", level: "B2", skill: "قواعد", q: "Although he was exhausted, ____", options: ["but he finished the report.", "he finished the report.", "however he finished the report.", "so he finished the report."], answer: 1 },
    { id: "p23", level: "B2", skill: "قواعد", q: "The man ____ car was stolen reported it to the police.", options: ["who", "which", "whose", "where"], answer: 2 },
    { id: "p24", level: "B2", skill: "قواعد", q: "By the time we arrived, the film ____.", options: ["started", "has started", "had started", "was starting"], answer: 2 },

    /* ---------- C1 ---------- */
    { id: "p25", level: "C1", skill: "قواعد", q: "Had I known about the deadline, I ____ differently.", options: ["would act", "would have acted", "will act", "had acted"], answer: 1 },
    { id: "p26", level: "C1", skill: "قواعد", q: "The proposal, ____ was submitted after the deadline, was rejected.", options: ["that", "which", "who", "what"], answer: 1 },
    { id: "p27", level: "C1", skill: "سماع", type: "listen", audio: "Not until the final report was published did the public learn the truth.", q: "اسمع الجملة. إمتى الجمهور عرف الحقيقة؟", options: ["قبل التقرير", "بعد ما التقرير اتنشر", "في نفس يوم التقرير", "أبدًا"], answer: 1 },
    { id: "p28", level: "C1", skill: "قواعد", q: "He is said ____ the country last week.", options: ["to leave", "to have left", "leaving", "that he left"], answer: 1 },
    { id: "p29", level: "C1", skill: "قواعد", q: "Scarcely ____ down when the phone rang.", options: ["I had sat", "had I sat", "I sat", "did I sat"], answer: 1 },
    { id: "p30", level: "C1", skill: "قواعد", q: "Were it not for her help, we ____ the project on time.", options: ["would not finish", "would not have finished", "will not finish", "had not finished"], answer: 1 }
  ];

  window.App.PLACEMENT = { bands: BANDS, questions: Q };
})();
