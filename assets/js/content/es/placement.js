/* لغة كل يوم — اختبار تحديد المستوى، النسخة الإسبانية
   ٣٠ سؤال، خمسة نطاقات (A1 → C1)، ستة لكل نطاق، خمسة منهم سماع.
   الأسئلة على الفخاخ الإسبانية: ser/estar، por/para، الزمنين الماضيين،
   الـ a الشخصية، والأفعال زي gustar. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});

  var BANDS = [
    { code: "A1", name: "مبتدئ", desc: "بتفهم كلمات وجمل إسبانية قصيرة جدًا" },
    { code: "A2", name: "أساسي", desc: "بتتعامل مع مواقف يومية بسيطة" },
    { code: "B1", name: "متوسط", desc: "بتتكلم عن خبراتك وأفكارك بجمل مترابطة" },
    { code: "B2", name: "متوسط متقدم", desc: "بتناقش وتفهم نصوص معقدة" },
    { code: "C1", name: "متقدم", desc: "بتستخدم الإسباني بمرونة في العمل والدراسة" }
  ];

  var Q = [
    /* ---------- A1 ---------- */
    { id: "sp01", level: "A1", skill: "قواعد", q: "Yo ____ egipcio.", options: ["soy", "eres", "es", "estoy"], answer: 0, why: "الجنسية بـ ser: yo soy." },
    { id: "sp02", level: "A1", skill: "قواعد", q: "____ casa es grande.", options: ["El", "La", "Los", "Un"], answer: 1, why: "casa مؤنث → la." },
    { id: "sp03", level: "A1", skill: "قواعد", q: "Él ____ en El Cairo.", options: ["vivo", "vives", "vive", "viven"], answer: 2, why: "مع él: vive." },
    { id: "sp04", level: "A1", skill: "قواعد", q: "¿Cómo te ____?", options: ["llamo", "llamas", "llama", "llaman"], answer: 1, why: "¿cómo te llamas? = اسمك إيه؟" },
    { id: "sp05", level: "A1", skill: "قواعد", q: "Tengo ____ hermano.", options: ["un", "una", "unos", "unas"], answer: 0, why: "hermano مذكر مفرد → un." },
    { id: "sp06", level: "A1", skill: "سماع", type: "listen", audio: "Buenos días, me llamo Ana. Tengo veinticinco años y vivo en Madrid.", q: "اسمع الجملة. عندها كام سنة؟", options: ["خمسة وعشرين", "خمسة عشر", "تلاتين", "اتنين وعشرين"], answer: 0, why: "قالت veinticinco — خمسة وعشرين." },

    /* ---------- A2 ---------- */
    { id: "sp07", level: "A2", skill: "قواعد", q: "Ayer ____ una pizza.", options: ["como", "comí", "comía", "comeré"], answer: 1, why: "حدث محدد في الماضي → pretérito indefinido: comí." },
    { id: "sp08", level: "A2", skill: "قواعد", q: "La casa ____ en 1990.", options: ["se construyó", "se construye", "construyó se", "es construido"], answer: 0, why: "المجهول بـ se: se construyó." },
    { id: "sp09", level: "A2", skill: "قواعد", q: "____ gusta el café.", options: ["Me", "Yo", "Mi", "Mí"], answer: 0, why: "gustar: me gusta (القهوة بتعجبني)." },
    { id: "sp10", level: "A2", skill: "مفردات", q: "إيه معنى «la estación»؟", options: ["المحطة", "المحل", "المكتبة", "الصيدلية"], answer: 0, why: "la estación = المحطة." },
    { id: "sp11", level: "A2", skill: "قواعد", q: "Este regalo es ____ ti.", options: ["por", "para", "a", "de"], answer: 1, why: "para = عشان (الهدف/المستفيد)." },
    { id: "sp12", level: "A2", skill: "سماع", type: "listen", audio: "Tome la segunda calle a la derecha, la farmacia está frente al ayuntamiento.", q: "اسمع الجملة. الصيدلية فين؟", options: ["مقابل البلدية", "جنب البنك", "جوه السوق", "ورا الكنيسة"], answer: 0, why: "frente al ayuntamiento — مقابل البلدية." },

    /* ---------- B1 ---------- */
    { id: "sp13", level: "B1", skill: "قواعد", q: "Cuando ____ pequeño, jugaba al fútbol.", options: ["era", "fui", "estaba", "soy"], answer: 0, why: "وصف حالة في الماضي → imperfecto: era." },
    { id: "sp14", level: "B1", skill: "قواعد", q: "Mañana ____ a Madrid.", options: ["voy", "iré", "iría", "iba"], answer: 1, why: "المستقبل: iré." },
    { id: "sp15", level: "B1", skill: "قواعد", q: "Veo ____ mi hermano todos los días.", options: ["a", "de", "en", "por"], answer: 0, why: "الـ a الشخصية قبل مفعول عاقل: veo a mi hermano." },
    { id: "sp16", level: "B1", skill: "قواعد", q: "Espero que ____ bien.", options: ["estás", "estés", "estarás", "estabas"], answer: 1, why: "esperar que + subjuntivo: estés." },
    { id: "sp17", level: "B1", skill: "قواعد", q: "____ dos hermanos.", options: ["Tengo", "Soy", "Estoy", "Hay"], answer: 0, why: "الملكية بـ tener: tengo dos hermanos." },
    { id: "sp18", level: "B1", skill: "سماع", type: "listen", audio: "Busco un piso que sea tranquilo, no muy caro y cerca del metro.", q: "اسمع الجملة. إيه أهم الشروط؟", options: ["هادي ومش غالي وقريب من المترو", "كبير وفيه بلكونة", "في الدور الأرضي", "مفروش"], answer: 0, why: "tranquilo, no muy caro, cerca del metro." },

    /* ---------- B2 ---------- */
    { id: "sp19", level: "B2", skill: "قواعد", q: "Si ____ tiempo, viajaría más.", options: ["tuviera", "tengo", "tendré", "tenía"], answer: 0, why: "si + imperfecto de subjuntivo → condicional." },
    { id: "sp20", level: "B2", skill: "قواعد", q: "No creo que ____ verdad.", options: ["es", "sea", "será", "era"], answer: 1, why: "no creer que + subjuntivo: sea." },
    { id: "sp21", level: "B2", skill: "قواعد", q: "El informe ____ por el director.", options: ["fue escrito", "fue escribido", "es escribido", "ha escribido"], answer: 0, why: "المجهول: fue escrito (participio شاذ)." },
    { id: "sp22", level: "B2", skill: "قواعد", q: "La chica ____ hablé es mi hermana.", options: ["que", "con la que", "quien", "cual"], answer: 1, why: "hablar con → con la que." },
    { id: "sp23", level: "B2", skill: "قواعد", q: "«Me dio el libro» بالضمائر إزاي؟", options: ["Me lo dio", "Me le dio", "Lo me dio", "Se lo dio a mí"], answer: 0, why: "me + lo = me lo." },
    { id: "sp24", level: "B2", skill: "سماع", type: "listen", audio: "Si hubiera sabido que el tren tenía retraso, habría salido más tarde.", q: "اسمع الجملة. إيه اللي حصل؟", options: ["لو كان عرف كان خرج متأخر", "سافر في وقته", "القطر كان ملغي", "وصل بدري"], answer: 0, why: "si hubiera sabido → habría salido más tarde." },

    /* ---------- C1 ---------- */
    { id: "sp25", level: "C1", skill: "قواعد", q: "____ de que llegue tarde, no pasa nada.", options: ["A menos", "En caso", "Por", "Sin"], answer: 0, why: "a menos que + subjuntivo = إلا لو." },
    { id: "sp26", level: "C1", skill: "قواعد", q: "No es que no ____ , es que no puedo.", options: ["quiero", "quiera", "querré", "quería"], answer: 1, why: "no es que + subjuntivo: quiera." },
    { id: "sp27", level: "C1", skill: "قواعد", q: "Ojalá ____ mañana.", options: ["llueve", "llueva", "lloverá", "llovía"], answer: 1, why: "ojalá + subjuntivo للتمني: llueva." },
    { id: "sp28", level: "C1", skill: "قواعد", q: "De haberlo ____ , habría venido.", options: ["sabido", "sé", "saber", "sabía"], answer: 0, why: "de haber + participio = لو كان: de haberlo sabido." },
    { id: "sp29", level: "C1", skill: "مفردات", q: "إيه معنى «por lo visto»؟", options: ["على ما يبدو", "على حد علمي", "زي ما قلت", "من غير شك"], answer: 0, why: "por lo visto = على ما يبدو." },
    { id: "sp30", level: "C1", skill: "سماع", type: "listen", audio: "No solo rechazó la propuesta, sino que además dimitió del comité.", q: "اسمع الجملة. هو عمل إيه؟", options: ["رفض العرض واستقال من اللجنة", "وافق على العرض", "طلب وقت للتفكير", "انضم للجنة"], answer: 0, why: "رفض (rechazó) واستقال (dimitió)." }
  ];

  ES.placement = { bands: BANDS, questions: Q };
})();
