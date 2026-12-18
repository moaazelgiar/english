/* لغة كل يوم — اختبار تحديد المستوى، النسخة الإيطالية
   ٣٠ سؤال، خمسة نطاقات (A1 → C1)، ستة لكل نطاق، خمسة منهم سماع.
   الأسئلة على الفخاخ الإيطالية: الجنس والجمع، المساعدين في الماضي،
   مطابقة اسم المفعول، الضمائر المدمجة، والـ congiuntivo. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});

  var BANDS = [
    { code: "A1", name: "مبتدئ", desc: "بتفهم كلمات وجمل إيطالية قصيرة جدًا" },
    { code: "A2", name: "أساسي", desc: "بتتعامل مع مواقف يومية بسيطة" },
    { code: "B1", name: "متوسط", desc: "بتتكلم عن خبراتك وأفكارك بجمل مترابطة" },
    { code: "B2", name: "متوسط متقدم", desc: "بتناقش وتفهم نصوص معقدة" },
    { code: "C1", name: "متقدم", desc: "بتستخدم الإيطالي بمرونة في العمل والدراسة" }
  ];

  var Q = [
    /* ---------- A1 ---------- */
    { id: "ip01", level: "A1", skill: "قواعد", q: "Io ____ italiano.", options: ["sono", "sei", "è", "siamo"], answer: 0, why: "مع io الفعل essere بيبقى sono." },
    { id: "ip02", level: "A1", skill: "قواعد", q: "____ casa è grande.", options: ["Il", "La", "Lo", "Le"], answer: 1, why: "casa مؤنث، وأداتها la." },
    { id: "ip03", level: "A1", skill: "قواعد", q: "Lui ____ a Roma.", options: ["abito", "abiti", "abita", "abitano"], answer: 2, why: "مع lui: abita." },
    { id: "ip04", level: "A1", skill: "قواعد", q: "Come ti ____?", options: ["chiamo", "chiami", "chiama", "chiamate"], answer: 1, why: "come ti chiami؟ = اسمك إيه؟" },
    { id: "ip05", level: "A1", skill: "قواعد", q: "Ho ____ fratello.", options: ["un", "una", "uno", "un'"], answer: 0, why: "fratello مذكر عادي، فبياخد un." },
    { id: "ip06", level: "A1", skill: "سماع", type: "listen", audio: "Buongiorno, mi chiamo Anna. Ho venticinque anni e abito a Milano.", q: "اسمع الجملة. عندها كام سنة؟", options: ["خمسة وعشرين", "خمسة عشر", "تلاتين", "اتنين وعشرين"], answer: 0, why: "قالت venticinque — خمسة وعشرين." },

    /* ---------- A2 ---------- */
    { id: "ip07", level: "A2", skill: "قواعد", q: "Ieri ____ mangiato una pizza.", options: ["ho", "sono", "hai", "ha"], answer: 0, why: "mangiare بياخد avere: ho mangiato." },
    { id: "ip08", level: "A2", skill: "قواعد", q: "Lei è ____ a Roma ieri.", options: ["andato", "andata", "andati", "andate"], answer: 1, why: "andare بـ essere، والمؤنث بياخد -a: andata." },
    { id: "ip09", level: "A2", skill: "قواعد", q: "Vado ____ cinema stasera.", options: ["a il", "al", "alla", "ai"], answer: 1, why: "a + il بتندمج وتبقى al." },
    { id: "ip10", level: "A2", skill: "مفردات", q: "إيه معنى «la stazione»؟", options: ["المحطة", "المحل", "المكتبة", "الصيدلية"], answer: 0, why: "la stazione = المحطة." },
    { id: "ip11", level: "A2", skill: "قواعد", q: "Vorrei ____ pane, per favore.", options: ["del", "dei", "della", "delle"], answer: 0, why: "pane مذكر غير معدود → del." },
    { id: "ip12", level: "A2", skill: "سماع", type: "listen", audio: "Prenda la seconda strada a destra, la farmacia è di fronte al comune.", q: "اسمع الجملة. الصيدلية فين؟", options: ["مقابل البلدية", "جنب البنك", "جوه السوق", "ورا الكنيسة"], answer: 0, why: "di fronte al comune — مقابل البلدية." },

    /* ---------- B1 ---------- */
    { id: "ip13", level: "B1", skill: "قواعد", q: "Quando ____ piccolo, giocavo a calcio.", options: ["ero", "sono stato", "fui", "sarò"], answer: 0, why: "وصف حالة في الماضي → imperfetto: ero." },
    { id: "ip14", level: "B1", skill: "قواعد", q: "Domani ____ a Roma.", options: ["vado", "andrò", "andrei", "andavo"], answer: 1, why: "المستقبل: andrò." },
    { id: "ip15", level: "B1", skill: "قواعد", q: "Sei mai ____ in Italia?", options: ["ci andato", "andato ci", "ne andato", "andato"], answer: 0, why: "ci = هناك: ci sei andato؟" },
    { id: "ip16", level: "B1", skill: "قواعد", q: "Me lo ____ prestare? (tu)", options: ["puoi", "posso", "può", "potete"], answer: 0, why: "me lo = ليّا هو، والفاعل tu → puoi." },
    { id: "ip17", level: "B1", skill: "قواعد", q: "Quanti fratelli hai? — ____ due.", options: ["Ne ho", "Li ho", "Ci ho", "Gli ho"], answer: 0, why: "العدد من شيء → ne: ne ho due." },
    { id: "ip18", level: "B1", skill: "سماع", type: "listen", audio: "Cerco un appartamento che sia tranquillo, non troppo caro e vicino alla metro.", q: "اسمع الجملة. إيه أهم الشروط؟", options: ["هادي ومش غالي وقريب من المترو", "كبير وفيه بلكونة", "في الدور الأرضي", "مفروش بالكامل"], answer: 0, why: "tranquillo, non troppo caro, vicino alla metro." },

    /* ---------- B2 ---------- */
    { id: "ip19", level: "B2", skill: "قواعد", q: "Penso che lui ____ ragione.", options: ["ha", "abbia", "avrà", "aveva"], answer: 1, why: "pensare che + congiuntivo: abbia." },
    { id: "ip20", level: "B2", skill: "قواعد", q: "Se avessi tempo, ____ in Italia.", options: ["verrei", "verrò", "venivo", "vengo"], answer: 0, why: "se + congiuntivo imperfetto → condizionale: verrei." },
    { id: "ip21", level: "B2", skill: "قواعد", q: "Il libro ____ scritto da lui.", options: ["è stato", "ha stato", "era stato scritto da", "è essere"], answer: 0, why: "المجهول في الماضي: è stato scritto." },
    { id: "ip22", level: "B2", skill: "قواعد", q: "La ragazza ____ ho parlato è mia sorella.", options: ["che", "cui", "a cui", "la quale"], answer: 2, why: "parlare a → a cui." },
    { id: "ip23", level: "B2", skill: "قواعد", q: "«Gli ho dato il libro» بالضمير المدمج إزاي؟", options: ["Gliel'ho dato", "Gli lo ho dato", "Lo gli ho dato", "Glielo ho dato"], answer: 0, why: "gli + lo = glielo، وقبل حرف علة gliel'." },
    { id: "ip24", level: "B2", skill: "سماع", type: "listen", audio: "Se avessi saputo che il treno aveva un ritardo, sarei partito più tardi.", q: "اسمع الجملة. إيه اللي حصل؟", options: ["سافر متأخر عن اللي كان مخطط", "لو كان عرف كان سافر متأخر", "القطر كان ملغي", "سافر في وقته"], answer: 1, why: "شرط مستحيل في الماضي: avessi saputo → sarei partito più tardi." },

    /* ---------- C1 ---------- */
    { id: "ip25", level: "C1", skill: "قواعد", q: "Se ____ ricco, viaggerei tutto l'anno.", options: ["fossi", "ero", "sarei", "sia"], answer: 0, why: "congiuntivo imperfetto من essere: fossi." },
    { id: "ip26", level: "C1", skill: "قواعد", q: "Nonostante ____ stanco, ha continuato a lavorare.", options: ["è", "sia", "era", "sarà"], answer: 1, why: "nonostante + congiuntivo: sia." },
    { id: "ip27", level: "C1", skill: "قواعد", q: "Si dice che lui ____ già partito.", options: ["è", "sia", "era", "sarà"], answer: 1, why: "si dice che + congiuntivo: sia partito." },
    { id: "ip28", level: "C1", skill: "قواعد", q: "Vorrei due biglietti. — Quanti? — Ne avrei ____ due.", options: ["voluti", "voluto", "volute", "volendo"], answer: 0, why: "مع ne المطابقة بتحصل مع المفعول: ne avrei voluti due (biglietti مذكر جمع)." },
    { id: "ip29", level: "C1", skill: "مفردات", q: "إيه معنى «per quanto mi riguarda»؟", options: ["بالنسبة ليّا", "على حد علمي", "زي ما قلت", "قد ما تحب"], answer: 0, why: "تعبير ثابت معناه بالنسبة ليّا." },
    { id: "ip30", level: "C1", skill: "سماع", type: "listen", audio: "Non solo ha rifiutato la proposta, ma si è anche dimesso dal comitato.", q: "اسمع الجملة. هو عمل إيه؟", options: ["رفض العرض واستقال من اللجنة", "وافق على العرض", "طلب وقت للتفكير", "انضم للجنة"], answer: 0, why: "رفض العرض (ha rifiutato) واستقال (si è dimesso)." }
  ];

  IT.placement = { bands: BANDS, questions: Q };
})();
