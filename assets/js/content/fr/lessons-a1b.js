/* لغة كل يوم — الفرنسية، المستوى A1 (تكملة) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var L = (FR.lessons = FR.lessons || []);

  L.push({
    id: "fa1-4", level: "A1", title: "être و avoir: الفعلين اللي كل حاجة بتتبني عليهم", sub: "suis / es / est — ai / as / a — النفي", minutes: 14, basics: true,
    goals: ["تصرف être و avoir في المضارع من غير تفكير", "تكوّن نفي بسيط بـ ne … pas", "تسأل سؤال بسيط وتجاوب عليه"],
    sections: [
      { h: "ليه الاتنين دول الأول", p: "في الفرنسي كل جملة تقريبًا فيها <b>être</b> (يكون) أو <b>avoir</b> (يملك). وهما كمان الأفعال المساعدة اللي بيتكوّن بيها الماضي. لو عرفتهم صح، نص الجملة اللي جاية في دمك." },
      { h: "être في المضارع", p: "الصيغ ستة وبس: <b>je suis</b>، <b>tu es</b>، <b>il / elle est</b>، <b>nous sommes</b>، <b>vous êtes</b>، <b>ils / elles sont</b>. لاحظ إن الصيغ مش شبه بعض، فمحتاجة حفظ مش قياس.", list: ["je suis — أنا", "tu es — أنت", "il / elle est — هو / هي", "nous sommes — احنا", "vous êtes — أنتم / حضرتك", "ils / elles sont — هم"] },
      { h: "avoir في المضارع", p: "<b>j'ai</b>، <b>tu as</b>، <b>il a</b>، <b>nous avons</b>، <b>vous avez</b>، <b>ils ont</b>. خد بالك من الحذف: <b>je ai</b> غلط، لازم <b>j'ai</b>. ونفس الحاجة مع الحروف الساكتة اللي بتصحى: <b>vous avez</b> بتتنطق vou-zavé." },
      { h: "إمتى être وإمتى avoir", p: "être للحالة والصفة والمكان: <b>Je suis égyptien</b>، <b>Il est à la maison</b>. و avoir للملكية والسن: <b>J'ai une voiture</b>، <b>J'ai vingt ans</b>. غلطة شائعة: «أنا جعان» مش je suis faim، الصح <b>j'ai faim</b> — الجوع في الفرنسي حاجة «عندك».", note: "قاعدة صغيرة: السن والجوع والعطش والخوف كلهم بـ avoir، مش بـ être." },
      { h: "النفي", p: "النفي في الفرنسي بيلف الفعل: <b>ne</b> قبله و <b>pas</b> بعده. <b>Je ne suis pas fatigué</b>، <b>Il n'a pas de temps</b>. قبل حرف علة الـ ne بتتحول لـ <b>n'</b>. وفي الكلام السريع ناس كتير بتسقط الـ ne، لكن في الكتابة لازم تفضل." },
      { h: "السؤال", p: "أسهل طريقة للسؤال إنك تحط الاستفهام في الأول: <b>Est-ce que tu es prêt ?</b> أو تحط الفعل قبل الضمير: <b>Es-tu prêt ?</b> (رسمي). وللأشياء: <b>Qu'est-ce que c'est ?</b> — إيه ده؟" }
    ],
    examples: [
      { en: "Je suis étudiant et j'ai vingt ans.", ar: "أنا طالب وعندي عشرين سنة." },
      { en: "Elle est à la maison.", ar: "هي في البيت." },
      { en: "Nous avons deux frères.", ar: "احنا عندنا أخين." },
      { en: "Je ne suis pas fatigué.", ar: "أنا مش تعبان." },
      { en: "Tu as faim ? — Oui, j'ai très faim.", ar: "أنت جعان؟ — أيوه، أنا جعان جدًا." },
      { en: "Ils ne sont pas français.", ar: "هم مش فرنساويين." }
    ],
    simple: [
      { tag: "etre", title: "être في سطر", text: "suis، es، est، sommes، êtes، sont. أول تلاتة أصعب حاجة، احفظهم بصوت عالي." },
      { tag: "negation", title: "النفي في سطر", text: "ne + الفعل + pas. قبل حرف علة: n'. مثال: je ne sais pas / je n'ai pas." }
    ],
    exercises: [
      { id: "fa1-4-e1", type: "mcq", tag: "etre", q: "Je ____ égyptien.", options: ["suis", "es", "est", "sommes"], answer: 0, why: "مع je: suis." },
      { id: "fa1-4-e2", type: "mcq", tag: "avoir", q: "Nous ____ une grande maison.", options: ["avons", "avez", "ont", "as"], answer: 0, why: "مع nous: avons." },
      { id: "fa1-4-e3", type: "mcq", tag: "avoir", q: "«عندي عشرين سنة» بالفرنسي إزاي؟", options: ["Je suis vingt ans", "J'ai vingt ans", "Je vingt ans", "Moi vingt ans"], answer: 1, why: "السن في الفرنسي بـ avoir: j'ai vingt ans." },
      { id: "fa1-4-e4", type: "mcq", tag: "negation", q: "«أنا مش فرنساوي» إزاي؟", options: ["Je suis pas français", "Je ne suis pas français", "Je pas suis français", "Ne je suis français pas"], answer: 1, why: "ne قبل الفعل و pas بعده." },
      { id: "fa1-4-e5", type: "mcq", tag: "negation", q: "Il ____ pas de temps.", options: ["ne a", "n'a", "na", "ne"], answer: 1, why: "ne قبل حرف العلة بتبقى n': il n'a pas." },
      { id: "fa1-4-e6", type: "mcq", tag: "question", q: "إزاي تسأل «إنت جاهز؟» بطريقة سهلة؟", options: ["Tu es prêt ?", "Est-ce que tu es prêt ?", "Prêt tu es ?", "Es prêt ?"], answer: 1, why: "est-ce que أسهل وأوضح طريقة للسؤال." },
      { id: "fa1-4-w1", type: "write", tag: "etre", q: "اكمّل: Nous ____ à l'école.", accept: ["sommes"], hint: "صيغة nous من être", why: "nous sommes." },
      { id: "fa1-4-w2", type: "write", tag: "avoir", q: "اكمّل: Ils ____ deux enfants.", accept: ["ont"], hint: "صيغة ils من avoir", why: "ils ont." },
      { id: "fa1-4-w3", type: "write", tag: "negation", q: "اكتب «أنا مش جعان» بالفرنسي", accept: ["je n'ai pas faim", "je n ai pas faim", "j'ai pas faim"], hint: "n' + ai + pas", why: "je n'ai pas faim — الجوع بـ avoir." }
    ],
    harder: [
      { id: "fa1-4-h1", type: "mcq", tag: "avoir", q: "أي جملة غلط؟", options: ["J'ai soif", "J'ai peur", "Je suis faim", "J'ai froid"], answer: 2, why: "الصح j'ai faim — الجوع بـ avoir مش être." },
      { id: "fa1-4-h2", type: "mcq", tag: "etre", q: "Vous ____ prêts ?", options: ["êtes", "sont", "sommes", "avez"], answer: 0, why: "مع vous: êtes." },
      { id: "fa1-4-h3", type: "write", tag: "negation", q: "اكتب «هو مش هنا» بالفرنسي", accept: ["il n'est pas ici", "il n est pas ici", "il est pas ici"], hint: "n' + est + pas", why: "il n'est pas ici." }
    ]
  });

  L.push({
    id: "fa1-5", level: "A1", kind: "review", title: "مراجعة A1", sub: "كل أساسيات البداية في اختبار واحد", minutes: 15, basics: false,
    goals: ["تتأكد إن الأصوات والأدوات والفعلين الأساسيين راسخين", "تكتشف نقطة ضعف واحدة تصلحها قبل A2", "تعدّي المراجعة عشان تفتح المستوى اللي بعده"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الأصوات (الأنفية والحروف الساكتة والـ liaison)، التحيات و tu / vous، الجنس وأدوات التعريف، و être و avoir مع النفي والسؤال. المراجعة دي مش درس جديد، دي تشيك على اللي فات." },
      { h: "أكتر تلات غلطات بتتكرر", p: "الأول: نطق النون في آخر الكلمة الأنفية. التاني: استخدام tu مع حد رسمي. التالت: نسيان الحذف قبل حرف العلة (l'école مش la école). لو عرفت دول، انت جاهز تكمل.", list: ["bon مش «بون»", "مع المدير: vous", "l'ami مش le ami"] },
      { h: "إزاي تعدّي", p: "المراجعة فيها نفس نظام الدروس: ٩ أسئلة أساسية و٣ أصعب. لو جبت ٨٠٪ أو أكتر، الدرس اللي بعده بيفتح لوحده. ولو غلطت، الأسئلة الغلط بترجعلك في صفحة المراجعة بعدين." }
    ],
    examples: [
      { en: "Bonjour, je m'appelle Nour et je suis égyptienne.", ar: "صباح الخير، اسمي نور وأنا مصرية." },
      { en: "L'école est près de la maison.", ar: "المدرسة قريبة من البيت." },
      { en: "Je n'ai pas de voiture.", ar: "أنا معنديش عربية." }
    ],
    simple: [
      { tag: "recap", title: "ملخص A1 في سطر", text: "أصوات أنفية، أدوات le/la/l'، فعلين être و avoir، ونفي بـ ne … pas. دي البداية كلها." }
    ],
    exercises: [
      { id: "fa1-5-e1", type: "mcq", tag: "recap", q: "أي كلمة فيها صوت أنفي؟", options: ["table", "bon", "porte", "rouge"], answer: 1, why: "bon فيها on الأنفية." },
      { id: "fa1-5-e2", type: "mcq", tag: "recap", q: "____ école est grande.", options: ["Le", "La", "L'", "Les"], answer: 2, why: "حذف إجباري قبل حرف العلة." },
      { id: "fa1-5-e3", type: "mcq", tag: "recap", q: "مع مديرك أول مرة تقول:", options: ["Salut, ça va ?", "Bonjour, comment allez-vous ?", "Hé toi", "Ça va ?"], answer: 1, why: "vous + bonjour مع الرسمي." },
      { id: "fa1-5-e4", type: "mcq", tag: "recap", q: "Elle ____ vingt ans.", options: ["est", "a", "sont", "as"], answer: 1, why: "السن بـ avoir: elle a vingt ans." },
      { id: "fa1-5-e5", type: "mcq", tag: "recap", q: "«أنا مش تعبان» إزاي؟", options: ["Je suis pas fatigué", "Je ne suis pas fatigué", "Je ne pas suis fatigué", "Je suis ne pas fatigué"], answer: 1, why: "ne + فعل + pas." },
      { id: "fa1-5-e6", type: "mcq", tag: "recap", q: "جمع «la table» إيه؟", options: ["les tables", "las tables", "des table", "la tables"], answer: 0, why: "الجمع بياخد les + s." },
      { id: "fa1-5-w1", type: "write", tag: "recap", q: "اكتب «شكرًا» بالفرنسي", accept: ["merci"], hint: "خمس حروف", why: "merci." },
      { id: "fa1-5-w2", type: "write", tag: "recap", q: "اكمّل: Nous ____ étudiants.", accept: ["sommes"], hint: "être مع nous", why: "nous sommes." },
      { id: "fa1-5-w3", type: "write", tag: "recap", q: "اكتب «الكتاب» بالأداة", accept: ["le livre"], hint: "livre مذكر", why: "le livre." }
    ],
    harder: [
      { id: "fa1-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة؟", options: ["Je suis à Paris", "J'ai faim", "Je suis faim", "Je n'ai pas faim"], answer: 2, why: "الصح j'ai faim." },
      { id: "fa1-5-h2", type: "mcq", tag: "recap", q: "أي كلمة الحرف الأخير فيها بيتنطق؟", options: ["petit", "vous", "avec", "grand"], answer: 2, why: "avec من استثناءات CaReFuL." },
      { id: "fa1-5-h3", type: "write", tag: "recap", q: "اكتب «اسمي» بالفرنسي (أول كلمتين)", accept: ["je m'appelle", "je mappelle", "je m appelle"], hint: "Je m'a…", why: "je m'appelle." }
    ]
  });
})();
