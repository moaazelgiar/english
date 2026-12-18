/* لغة كل يوم — الفرنسية، المستوى B1 (تكملة) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var L = (FR.lessons = FR.lessons || []);

  L.push({
    id: "fb1-2", level: "B1", title: "المستقبل: futur proche و futur simple", sub: "je vais partir / je partirai", minutes: 14, basics: true,
    goals: ["تفرّق بين المستقبل القريب والبعيد", "تكوّن الاتنين من أي فعل", "تتكلم عن خططك بالأسبوع"],
    sections: [
      { h: "مستقبلين مش واحد", p: "الفرنسي عنده مستقبل قريب <b>futur proche</b>: aller + المصدر، وده للخطط القريبة والنية: <b>Je vais partir</b> = هروح دلوقتي/قريبًا. ومستقبل بسيط <b>futur simple</b> للبعيد والرسمي والوعود: <b>Je partirai demain</b>." },
      { h: "futur proche", p: "بسيط جدًا: <b>aller</b> مصرف + الفعل في المصدر. <b>Je vais manger</b>، <b>Tu vas voir</b>، <b>Nous allons partir</b>. مفيش أي حاجة تتحفظ غير تصريف aller اللي انت عارفه." },
      { h: "futur simple", p: "بناخد المصدر ونزوّد النهايات: <b>-ai, -as, -a, -ons, -ez, -ont</b>. <b>parler → je parlerai</b>، <b>finir → je finirai</b>. والأفعال المنتهية بـ -re بتفقد الـ e: <b>prendre → je prendrai</b>." },
      { h: "أفعال شاذة في المستقبل", p: "فيه جذور شاذة لازم تتحفظ: <b>être → ser-</b>، <b>avoir → aur-</b>، <b>aller → ir-</b>، <b>faire → fer-</b>، <b>venir → viendr-</b>، <b>voir → verr-</b>، <b>pouvoir → pourr-</b>، <b>savoir → saur-</b>. دول أكتر أفعال هتستخدمها." },
      { h: "إمتى أي واحد", p: "لو الخطة قريبة أو القرار اتاخد دلوقتي: futur proche. لو وعد أو توقع أو حاجة بعيدة أو كلام مكتوب: futur simple. وفي الكلام اليومي، الفرنساويين بيستخدموا futur proche أكتر بكتير.", note: "فرق لطيف: «Je vais t'appeler» وعد قريب، «Je t'appellerai» وعد أهدى وأبعد." }
    ],
    examples: [
      { en: "Je vais partir dans cinq minutes.", ar: "هروح بعد خمس دقايق." },
      { en: "L'année prochaine, j'irai en France.", ar: "السنة الجاية هروح فرنسا." },
      { en: "Nous allons manger ensemble ce soir.", ar: "هناكل مع بعض النهاردة بالليل." },
      { en: "Il fera beau demain.", ar: "الجو هيبقى حلو بكرة." },
      { en: "Tu auras une réponse demain.", ar: "هيوصلك رد بكرة." },
      { en: "Ils viendront avec nous.", ar: "هم هيجوا معانا." }
    ],
    simple: [
      { tag: "futur", title: "المستقبل في سطر", text: "قريب: aller + مصدر. بعيد: مصدر + ai/as/a/ons/ez/ont. والشواذ: ser-, aur-, ir-, fer-, viendr-." }
    ],
    exercises: [
      { id: "fb1-2-e1", type: "mcq", tag: "futur", q: "Je ____ manger. (مستقبل قريب)", options: ["vais", "suis", "ai", "ferai"], answer: 0, why: "aller + مصدر = futur proche." },
      { id: "fb1-2-e2", type: "mcq", tag: "futur", q: "Demain, je ____ au cinéma. (aller، futur simple)", options: ["vais", "irai", "allais", "suis allé"], answer: 1, why: "aller في المستقبل البسيط: j'irai." },
      { id: "fb1-2-e3", type: "mcq", tag: "futur", q: "مستقبل être مع il؟", options: ["il sera", "il être", "il ira", "il aura"], answer: 0, why: "être → ser-: il sera." },
      { id: "fb1-2-e4", type: "mcq", tag: "futur", q: "مستقبل avoir مع nous؟", options: ["nous aurons", "nous avons", "nous serons", "nous aurions"], answer: 0, why: "avoir → aur-: nous aurons." },
      { id: "fb1-2-e5", type: "mcq", tag: "futur", q: "«هوصل بكرة» (رسمي) إزاي؟", options: ["J'arrive demain", "J'arriverai demain", "Je vais arriver hier", "Je suis arrivé demain"], answer: 1, why: "المستقبل البسيط للوعد: j'arriverai." },
      { id: "fb1-2-e6", type: "mcq", tag: "futur", q: "مستقبل faire مع ils؟", options: ["ils feront", "ils font", "ils seront", "ils feront pas"], answer: 0, why: "faire → fer-: ils feront." },
      { id: "fb1-2-w1", type: "write", tag: "futur", q: "اكمّل: Nous ____ partir. (aller، مستقبل قريب)", accept: ["allons"], hint: "aller مع nous", why: "nous allons partir." },
      { id: "fb1-2-w2", type: "write", tag: "futur", q: "اكمّل: Tu ____ la réponse demain. (avoir، مستقبل بسيط)", accept: ["auras"], hint: "aur- + as", why: "tu auras." },
      { id: "fb1-2-w3", type: "write", tag: "futur", q: "اكتب «هيجي» (venir، il، مستقبل بسيط)", accept: ["il viendra"], hint: "viendr- + a", why: "il viendra." }
    ],
    harder: [
      { id: "fb1-2-h1", type: "mcq", tag: "futur", q: "أي جملة أقرب للكلام اليومي عن خطة بكرة؟", options: ["Je partirai demain", "Je vais partir demain", "Je partais demain", "Je suis parti demain"], answer: 1, why: "الخطط القريبة في الكلام اليومي بـ futur proche." },
      { id: "fb1-2-h2", type: "mcq", tag: "futur", q: "مستقبل pouvoir مع je؟", options: ["je pourrai", "je peux", "je pourrais", "je pouvais"], answer: 0, why: "pouvoir → pourr-: je pourrai (من غير s، الـ s دي شرطية)." },
      { id: "fb1-2-h3", type: "write", tag: "futur", q: "اكمّل: Ils ____ ensemble. (manger، مستقبل بسيط)", accept: ["mangeront"], hint: "manger + ont", why: "ils mangeront." }
    ]
  });

  L.push({
    id: "fb1-3", level: "B1", title: "y و en: الضميرين اللي بيلخبطوا الكل", sub: "j'y vais — j'en veux", minutes: 15, basics: true,
    goals: ["تعرف إن y بتعوّض المكان وحاجات بـ à", "تعرف إن en بتعوّض de والكمية", "تحط الاتنين في مكانهم الصح"],
    sections: [
      { h: "y", p: "<b>y</b> بتعوّض مكان أو حاجة قبلها <b>à</b>. <b>Je vais à Paris → J'y vais.</b> و <b>Je pense à mon travail → J'y pense.</b> بتتنطق «إي» خفيفة زي الحرف الإنجليزي y في yes." },
      { h: "en", p: "<b>en</b> بتعوّض حاجة قبلها <b>de</b>، أو كمية. <b>Je reviens de Paris → J'en reviens.</b> و <b>Tu veux du café ? → J'en veux.</b> و <b>Tu as des frères ? → J'en ai deux.</b> لاحظ إن العدد بيفضل بعد الفعل." },
      { h: "المكان في الجملة", p: "زي باقي الضمائر: قبل الفعل المصرف. <b>J'y vais</b>، <b>Je n'y vais pas</b>، <b>J'en ai parlé</b>. ومهم: مع y و en مفيش مطابقة لاسم المفعول لأنهم مش مفعول مباشر." },
      { h: "فخ y مع الأفعال", p: "أفعال كتير في الفرنسي بتاخد <b>à</b> حتى لو معناها في العربي مش محتاج حرف: penser à، répondre à، réussir à، s'intéresser à. كلهم بياخدوا <b>y</b> في التعويض. وده واحد من أكتر الأخطاء اللي بتفضح الطالب." },
      { h: "تعبيرات ثابتة", p: "فيه تعبيرات فيها y و en لازم تتحفظ كوحدة: <b>il y a</b> (فيه)، <b>j'y arrive</b> (بقدر/بوصل)، <b>j'en ai marre</b> (زهقت)، <b>tu en penses quoi ?</b> (إيه رأيك؟)." }
    ],
    examples: [
      { en: "Tu vas à la gare ? — Oui, j'y vais.", ar: "رايح المحطة؟ — أيوه، رايحها." },
      { en: "Tu veux du thé ? — Oui, j'en veux.", ar: "عايز شاي؟ — أيوه، عايز." },
      { en: "J'en ai deux.", ar: "عندي اتنين (منهم)." },
      { en: "Il y a beaucoup de monde.", ar: "فيه ناس كتير." },
      { en: "Je pense souvent à toi → Je pense souvent à toi / J'y pense.", ar: "بفكر فيك كتير." },
      { en: "Elle en est fière.", ar: "هي فخورة بيه/بها." }
    ],
    simple: [
      { tag: "yen", title: "y و en في سطر", text: "y = مكان أو à + حاجة. en = de + حاجة أو كمية. الاتنين قبل الفعل، ومفيش مطابقة معاهم." }
    ],
    exercises: [
      { id: "fb1-3-e1", type: "mcq", tag: "yen", q: "Tu vas à Paris ? — Oui, j'____ vais.", options: ["y", "en", "le", "lui"], answer: 0, why: "مكان → y." },
      { id: "fb1-3-e2", type: "mcq", tag: "yen", q: "Tu veux du café ? — Oui, j'____ veux.", options: ["y", "en", "le", "la"], answer: 1, why: "du café = de + كمية → en." },
      { id: "fb1-3-e3", type: "mcq", tag: "yen", q: "Tu as des frères ? — Oui, j'____ ai deux.", options: ["y", "en", "les", "leur"], answer: 1, why: "كمية + de → en، والعدد بيفضل." },
      { id: "fb1-3-e4", type: "mcq", tag: "yen", q: "Je pense à mon travail → j'____ pense.", options: ["y", "en", "le", "lui"], answer: 0, why: "penser à → y." },
      { id: "fb1-3-e5", type: "mcq", tag: "yen", q: "Je reviens de Paris → j'____ reviens.", options: ["y", "en", "le", "la"], answer: 1, why: "revenir de → en." },
      { id: "fb1-3-e6", type: "mcq", tag: "yen", q: "«فيه ناس كتير» إزاي؟", options: ["Il y a beaucoup de monde", "Il en a beaucoup de monde", "Il est beaucoup de monde", "Il a y beaucoup"], answer: 0, why: "il y a تعبير ثابت معناه فيه." },
      { id: "fb1-3-w1", type: "write", tag: "yen", q: "اكمّل: Tu vas au marché ? — Oui, j'____ vais.", accept: ["y"], hint: "مكان", why: "j'y vais." },
      { id: "fb1-3-w2", type: "write", tag: "yen", q: "اكمّل: Tu bois de l'eau ? — Oui, j'____ bois.", accept: ["en"], hint: "de + كمية", why: "j'en bois." },
      { id: "fb1-3-w3", type: "write", tag: "yen", q: "اكتب «فيه» بالفرنسي (تعبير ثابت)", accept: ["il y a", "ilya", "il ya"], hint: "il + y + a", why: "il y a." }
    ],
    harder: [
      { id: "fb1-3-h1", type: "mcq", tag: "yen", q: "Elle est fière de son travail → elle ____ est fière.", options: ["y", "en", "le", "la"], answer: 1, why: "fier de → en." },
      { id: "fb1-3-h2", type: "mcq", tag: "yen", q: "أي جملة من دول مكتوبة غلط؟", options: ["J'y vais", "J'en veux", "J'y pense", "J'en vais à Paris"], answer: 3, why: "aller à → y مش en." },
      { id: "fb1-3-h3", type: "write", tag: "yen", q: "اكمّل: Il ____ a beaucoup de monde ici.", accept: ["y"], hint: "il y a", why: "il y a." }
    ]
  });

  L.push({
    id: "fb1-4", level: "B1", title: "الشرط: si + مضارع / si + imparfait", sub: "si j'ai le temps — si j'avais le temps", minutes: 16, basics: true,
    goals: ["تكوّن شرط حقيقي وشرط خيالي", "تعرف إن si مبياخدش مستقبل بعدها", "تعبر عن نصيحة واقتراح"],
    sections: [
      { h: "الشرط الحقيقي", p: "لو الحاجة ممكنة: <b>si + مضارع، + مضارع أو مستقبل أو أمر</b>. <b>Si j'ai le temps, je viendrai.</b> — لو عندي وقت، هاجي. ده شرط واقعي، النتيجة متوقعة." },
      { h: "القاعدة اللي الكل بيغلط فيها", p: "بعد <b>si</b> مينفعش مستقبل أبدًا. مبنقولش «si j'aurai»، بنقول <b>si j'ai</b>. المستقبل بيقف في الجزء التاني بس. دي من أشهر غلطات الطلبة المصريين." },
      { h: "الشرط الخيالي", p: "لو الحاجة مش واقعية أو عكس الواقع: <b>si + imparfait، + conditionnel</b>. <b>Si j'avais de l'argent, je voyagerais.</b> — لو كان معايا فلوس، كنت سافرت. الـ imparfait هنا مش ماضي، ده أسلوب شرط." },
      { h: "النصيحة", p: "لو عايز تنصح حد: <b>Si j'étais toi, je partirais.</b> — لو كنت مكانك، كنت مشيت. وده أسلوب مهذب جدًا في الفرنسي، مش مباشر." },
      { h: "الندم (نظرة B2)", p: "فيه مستوى تالت للماضي: <b>si + plus-que-parfait، + conditionnel passé</b>. <b>Si j'avais su, je serais venu.</b> — لو كنت عرفت، كنت جيت. ده للندم على حاجة فاتت، وهنشوفه بالتفصيل في B2." }
    ],
    examples: [
      { en: "Si j'ai le temps, je viendrai.", ar: "لو عندي وقت، هاجي." },
      { en: "Si tu veux, on peut partir maintenant.", ar: "لو عايز، نقدر نمشي دلوقتي." },
      { en: "Si j'avais de l'argent, je voyagerais.", ar: "لو كان معايا فلوس، كنت سافرت." },
      { en: "Si j'étais toi, je partirais.", ar: "لو كنت مكانك، كنت مشيت." },
      { en: "S'il pleut, nous resterons à la maison.", ar: "لو مطرت، هنقعد في البيت." },
      { en: "Si elle étudiait plus, elle réussirait.", ar: "لو كانت بتدرس أكتر، كانت نجحت." }
    ],
    simple: [
      { tag: "si", title: "الشرط في سطر", text: "si + مضارع → مضارع/مستقبل (واقعي). si + imparfait → conditionnel (خيالي). ومفيش مستقبل بعد si." }
    ],
    exercises: [
      { id: "fb1-4-e1", type: "mcq", tag: "si", q: "Si j'____ le temps, je viendrai.", options: ["ai", "aurai", "avais", "aurais"], answer: 0, why: "بعد si مفيش مستقبل: si j'ai." },
      { id: "fb1-4-e2", type: "mcq", tag: "si", q: "Si j'avais de l'argent, je ____.", options: ["voyage", "voyagerai", "voyagerais", "voyageais"], answer: 2, why: "si + imparfait → conditionnel." },
      { id: "fb1-4-e3", type: "mcq", tag: "si", q: "أنهي جملة فيها الغلط؟", options: ["Si tu veux, on part", "Si tu voudras, on part", "Si tu voulais, on partirait", "S'il pleut, on reste"], answer: 1, why: "si + مستقبل غلط دايمًا." },
      { id: "fb1-4-e4", type: "mcq", tag: "si", q: "«لو كنت مكانك، كنت مشيت» إزاي؟", options: ["Si j'étais toi, je partirais", "Si je suis toi, je pars", "Si j'étais toi, je partirai", "Si je serais toi, je partirais"], answer: 0, why: "si + imparfait، والجواب conditionnel." },
      { id: "fb1-4-e5", type: "mcq", tag: "si", q: "S'il pleut, nous ____ à la maison.", options: ["restons", "resterons", "resterions", "restions"], answer: 1, why: "شرط واقعي: si + مضارع، والجواب مستقبل." },
      { id: "fb1-4-e6", type: "mcq", tag: "si", q: "Si elle étudiait plus, elle ____.", options: ["réussit", "réussira", "réussirait", "réussissait"], answer: 2, why: "si + imparfait → conditionnel: réussirait." },
      { id: "fb1-4-w1", type: "write", tag: "si", q: "اكمّل: Si j'____ le temps, je viendrai. (avoir، مضارع)", accept: ["ai"], hint: "مفيش مستقبل بعد si", why: "si j'ai." },
      { id: "fb1-4-w2", type: "write", tag: "si", q: "اكمّل: Si j'étais toi, je ____. (partir، conditionnel)", accept: ["partirais"], hint: "مصدر + ais", why: "je partirais." },
      { id: "fb1-4-w3", type: "write", tag: "si", q: "اكتب «لو عايز» (si + vouloir، مضارع)", accept: ["si tu veux"], hint: "si + مضارع", why: "si tu veux." }
    ],
    harder: [
      { id: "fb1-4-h1", type: "mcq", tag: "si", q: "أنهي جملة أصح؟", options: ["Si j'aurais le temps, je viendrai", "Si j'ai le temps, je viendrai", "Si j'aurai le temps, je viendrais", "Si j'avais le temps, je viendrai"], answer: 1, why: "si + مضارع، والجواب مستقبل." },
      { id: "fb1-4-h2", type: "mcq", tag: "si", q: "«لو كنت عرفت، كنت جيت» إزاي؟", options: ["Si j'avais su, je serais venu", "Si je savais, je venais", "Si j'ai su, je suis venu", "Si je saurais, je viendrais"], answer: 0, why: "plus-que-parfait + conditionnel passé." },
      { id: "fb1-4-h3", type: "write", tag: "si", q: "اكمّل: S'il ____ beau, nous sortirons. (faire، مضارع)", accept: ["fait"], hint: "مضارع", why: "s'il fait beau." }
    ]
  });

  L.push({
    id: "fb1-5", level: "B1", kind: "review", title: "مراجعة B1", sub: "الأزمنة والضمائر والشرط", minutes: 15, basics: false,
    goals: ["تفرّق بين الأزمنة الأربعة في سياق واحد", "تراجع y و en", "تتأكد إنك جاهز لـ B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الـ imparfait مقابل الـ passé composé، المستقبل بنوعيه، الضميرين y و en، والشرط بنوعيه. المراجعة دي بتختبر الاختيار بينهم، لأن ده أصعب جزء في B1." },
      { h: "خريطة سريعة", p: "حدث خلص في وقت محدد؟ passé composé. وصف أو عادة؟ imparfait. خطة قريبة؟ futur proche. وعد أو توقع؟ futur simple. شرط واقعي؟ si + مضارع. شرط خيالي؟ si + imparfait + conditionnel.", list: ["حدث محدد → passé composé", "خلفية/عادة → imparfait", "خطة قريبة → futur proche", "شرط خيالي → si + imparfait + conditionnel"] },
      { h: "اللي جاي في B2", p: "الـ subjonctif، والمبني للمجهول، والكلام غير المباشر، والضمائر النسبية المركبة. دول اللي بيخلوا الفرنسي بتاعك يبان متعلم مش محفوظ." }
    ],
    examples: [
      { en: "Quand j'étais à Paris, j'ai visité le Louvre.", ar: "لما كنت في باريس، زرت اللوفر." },
      { en: "Si tu veux, on y va demain.", ar: "لو عايز، نروح بكرة." },
      { en: "J'en ai déjà parlé avec elle.", ar: "أنا اتكلمت معاها في ده قبل كده." }
    ],
    simple: [
      { tag: "recap3", title: "ملخص B1 في سطر", text: "أربع أزمنة، ضميرين مكان، وشرطين. الاختيار بينهم هو المهارة الحقيقية." }
    ],
    exercises: [
      { id: "fb1-5-e1", type: "mcq", tag: "recap3", q: "Quand j'étais petit, j'____ au Caire.", options: ["ai habité", "habitais", "habiterai", "habite"], answer: 1, why: "فترة في الماضي = وصف → imparfait." },
      { id: "fb1-5-e2", type: "mcq", tag: "recap3", q: "Hier soir, nous ____ un film.", options: ["regardions", "avons regardé", "regarderons", "regardons"], answer: 1, why: "حدث محدد خلص → passé composé." },
      { id: "fb1-5-e3", type: "mcq", tag: "recap3", q: "Tu vas au bureau ? — Oui, j'____ vais.", options: ["en", "y", "le", "lui"], answer: 1, why: "مكان → y." },
      { id: "fb1-5-e4", type: "mcq", tag: "recap3", q: "Si j'avais le temps, je ____.", options: ["viendrai", "viendrais", "viens", "venais"], answer: 1, why: "si + imparfait → conditionnel." },
      { id: "fb1-5-e5", type: "mcq", tag: "recap3", q: "Demain, il ____ beau.", options: ["fait", "fera", "faisait", "ferait"], answer: 1, why: "توقع للمستقبل → futur simple." },
      { id: "fb1-5-e6", type: "mcq", tag: "recap3", q: "Tu as du pain ? — Oui, j'____ ai.", options: ["y", "en", "le", "les"], answer: 1, why: "كمية بـ de → en." },
      { id: "fb1-5-w1", type: "write", tag: "recap3", q: "اكمّل: Je ____ partir maintenant. (aller، مستقبل قريب)", accept: ["vais"], hint: "aller مع je", why: "je vais partir." },
      { id: "fb1-5-w2", type: "write", tag: "recap3", q: "اكمّل: Nous ____ au cinéma hier. (aller، ماضي)", accept: ["sommes allés", "sommes alles"], hint: "être + مطابقة", why: "nous sommes allés." },
      { id: "fb1-5-w3", type: "write", tag: "recap3", q: "اكتب «فيه» بالفرنسي", accept: ["il y a", "il ya", "ilya"], hint: "تعبير ثابت", why: "il y a." }
    ],
    harder: [
      { id: "fb1-5-h1", type: "mcq", tag: "recap3", q: "أي جملة مافيهاش غلطة؟", options: ["Si j'aurai le temps, je viendrai", "Si j'ai le temps, je viendrai", "Si j'ai le temps, je viendrais", "Si j'aurais le temps, je viendrais"], answer: 1, why: "si + مضارع، والجواب مستقبل." },
      { id: "fb1-5-h2", type: "mcq", tag: "recap3", q: "Il pleuvait quand je ____ de la maison.", options: ["suis sorti", "sortais", "sortirai", "sors"], answer: 0, why: "الحدث اللي قطع الخلفية → passé composé." },
      { id: "fb1-5-h3", type: "write", tag: "recap3", q: "اكمّل: Elle ____ fière de son travail. (en، مع être)", accept: ["en est"], hint: "en + est", why: "elle en est fière." }
    ]
  });
})();
