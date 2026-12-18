/* لغة كل يوم — الإسبانية، المستوى A2 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});
  var L = (ES.lessons = ES.lessons || []);

  L.push({
    id: "sa2-1", level: "A2", title: "الماضي المحدد: pretérito indefinido", sub: "hablé — comí — viví", minutes: 14, basics: true,
    goals: ["تصرف الأفعال المنتظمة في الماضي المحدد", "تعرف أشهر الشواذ", "تحكي حاجة حصلت امبارح"],
    sections: [
      { h: "إيه هو", p: "الإسباني عنده أكتر من ماضي. الـ <b>pretérito indefinido</b> هو ماضي الحدث اللي خلص في وقت محدد: <b>Ayer comí una pizza</b> = أكلت بيتزا امبارح. ده ماضي الحكاية الأساسي." },
      { h: "المنتظم", p: "<b>-ar</b>: hablé, hablaste, habló, hablamos, hablasteis, hablaron. <b>-er/-ir</b>: comí, comiste, comió, comimos, comisteis, comieron. لاحظ إن الضغط على الآخر، وده اللي بيفرقه عن المضارع في السمع." },
      { h: "الشواذ", p: "أشهرها: <b>ser/ir → fui, fuiste, fue…</b> (نفس التصريف للاتنين!)، <b>tener → tuve</b>، <b>estar → estuve</b>، <b>hacer → hice</b>، <b>poder → pude</b>، <b>poner → puse</b>، <b>venir → vine</b>، <b>decir → dije</b>." },
      { h: "إمتى نستخدمه", p: "لحدث واحد خلص (ayer, la semana pasada, en 2019)، ولسلسلة أحداث في حكاية، ولحاجة قطعت خلفية. ولو الحكاية وصف أو عادة، ده شغل الـ imperfecto (اللي جاي في B1).", note: "لو الجملة فيها وقت محدد (ayer، el año pasado)، غالبًا indefinido." }
    ],
    examples: [
      { en: "Ayer comí una pizza.", ar: "أكلت بيتزا امبارح." },
      { en: "El año pasado viajé a España.", ar: "السنة اللي فاتت سافرت إسبانيا." },
      { en: "Fui al cine con mis amigos.", ar: "رحت السينما مع أصحابي." },
      { en: "¿Comiste ya?", ar: "أكلت خلاص؟" },
      { en: "No pude dormir.", ar: "مقدرتش أنام." },
      { en: "Ella dijo la verdad.", ar: "هي قالت الحقيقة." }
    ],
    simple: [
      { tag: "indefinido", title: "الماضي المحدد في سطر", text: "-ar: é, aste, ó, amos, asteis, aron. -er/-ir: í, iste, ió, imos, isteis, ieron." }
    ],
    exercises: [
      { id: "sa2-1-e1", type: "mcq", tag: "indefinido", q: "Ayer ____ una pizza. (comer)", options: ["comí", "como", "comía", "comeré"], answer: 0, why: "حدث محدد → comí." },
      { id: "sa2-1-e2", type: "mcq", tag: "indefinido", q: "El año pasado ____ a España. (viajar)", options: ["viajo", "viajé", "viajaba", "viajaré"], answer: 1, why: "viajé." },
      { id: "sa2-1-e3", type: "mcq", tag: "indefinido", q: "pretérito من ser/ir (yo)؟", options: ["fui", "era", "voy", "seré"], answer: 0, why: "ser و ir ليهم نفس الشكل: fui." },
      { id: "sa2-1-e4", type: "mcq", tag: "indefinido", q: "No ____ dormir. (poder)", options: ["puedo", "pude", "podía", "podré"], answer: 1, why: "poder → pude." },
      { id: "sa2-1-e5", type: "mcq", tag: "indefinido", q: "Ella ____ la verdad. (decir)", options: ["dice", "dijo", "decía", "dirá"], answer: 1, why: "decir → dijo." },
      { id: "sa2-1-e6", type: "mcq", tag: "indefinido", q: "أي كلمة إشارة للماضي المحدد؟", options: ["ayer", "siempre", "normalmente", "ahora"], answer: 0, why: "ayer = امبارح، وقت محدد." },
      { id: "sa2-1-w1", type: "write", tag: "indefinido", q: "اكمّل: Anoche ____ al cine. (ir، أنا)", accept: ["fui"], hint: "ir → fui", why: "fui al cine." },
      { id: "sa2-1-w2", type: "write", tag: "indefinido", q: "اكمّل: Ellos ____ la tarea. (hacer)", accept: ["hicieron"], hint: "hacer → hicieron", why: "hicieron." },
      { id: "sa2-1-w3", type: "write", tag: "indefinido", q: "اكتب «أكلت» (comer، أنا، ماضي)", accept: ["comí", "comi"], hint: "-er → í", why: "comí." }
    ],
    harder: [
      { id: "sa2-1-h1", type: "mcq", tag: "indefinido", q: "أي جملة من دول صح؟", options: ["Ayer he comido pizza", "Ayer comí pizza", "Ayer como pizza", "Ayer comía siempre pizza"], answer: 1, why: "مع ayer بنستخدم indefinido في إسبانيا." },
      { id: "sa2-1-h2", type: "mcq", tag: "indefinido", q: "pretérito من tener (yo)؟", options: ["tuve", "tenía", "tengo", "tendré"], answer: 0, why: "tener → tuve." },
      { id: "sa2-1-h3", type: "write", tag: "indefinido", q: "اكمّل: Ella ____ en casa ayer. (estar)", accept: ["estuvo"], hint: "estar → estuvo", why: "estuvo." }
    ]
  });

  L.push({
    id: "sa2-2", level: "A2", title: "الأفعال الانعكاسية والروتين", sub: "me levanto — se ducha", minutes: 13, basics: true,
    goals: ["تصرف الأفعال الانعكاسية", "تحكي يومك من الصبح", "تعرف الفرق بين levantarse و levantar"],
    sections: [
      { h: "إيه هي", p: "الأفعال الانعكاسية بترجع على الفاعل نفسه: <b>levantarse</b> (يقوم من السرير)، <b>ducharse</b> (يستحمى)، <b>vestirse</b> (يلبس). الفعل بياخد ضمير بيتغير مع الشخص: <b>me, te, se, nos, os, se</b>." },
      { h: "التصريف", p: "الضمير بييجي قبل الفعل: <b>me levanto</b>، <b>te levantas</b>، <b>se levanta</b>، <b>nos levantamos</b>، <b>os levantáis</b>، <b>se levantan</b>. وفي المصدر الضمير بيلزق في الآخر: levantarse." },
      { h: "الفرق عن غير الانعكاسي", p: "<b>Levanto la mesa</b> = برفع الترابيزة (الفعل واقع على حاجة تانية). <b>Me levanto</b> = بقوم (الفعل واقع عليّا). الضمير هو اللي بيفرق المعنى." },
      { h: "الروتين اليومي", p: "بأفعال الانعكاس تقدر تحكي يومك كله: <b>Me despierto a las siete, me ducho, me visto y desayuno</b>. و <b>acostarse</b> (ينام)، <b>despertarse</b> (يصحى)، <b>sentarse</b> (يقعد)، <b>irse</b> (يمشي)." },
      { h: "ملاحظة على الوقت", p: "الأفعال الانعكاسية كتير بتيجي مع <b>a las + الساعة</b>: <b>Me levanto a las siete</b>. و <b>por la mañana / por la tarde / por la noche</b> للتوقيت العام." }
    ],
    examples: [
      { en: "Me levanto a las siete.", ar: "بصحى الساعة سبعة." },
      { en: "Me ducho por la mañana.", ar: "بستحمى الصبح." },
      { en: "Nos acostamos tarde.", ar: "بننام متأخر." },
      { en: "¿A qué hora te despiertas?", ar: "بتصحى الساعة كام؟" },
      { en: "Se viste rápido.", ar: "هو بيلبس بسرعة." },
      { en: "Me llamo Omar.", ar: "اسمي عمر (فعل انعكاسي كمان)." }
    ],
    simple: [
      { tag: "reflexivo", title: "الانعكاسي في سطر", text: "me/te/se/nos/os/se قبل الفعل. levantarse = يقوم، levantar = يرفع." }
    ],
    exercises: [
      { id: "sa2-2-e1", type: "mcq", tag: "reflexivo", q: "____ levanto a las siete.", options: ["Me", "Te", "Se", "Nos"], answer: 0, why: "مع yo: me levanto." },
      { id: "sa2-2-e2", type: "mcq", tag: "reflexivo", q: "¿A qué hora ____ despiertas?", options: ["me", "te", "se", "nos"], answer: 1, why: "مع tú: te despiertas." },
      { id: "sa2-2-e3", type: "mcq", tag: "reflexivo", q: "Nosotros ____ acostamos tarde.", options: ["me", "te", "se", "nos"], answer: 3, why: "مع nosotros: nos." },
      { id: "sa2-2-e4", type: "mcq", tag: "reflexivo", q: "إيه الفرق بين levanto و me levanto؟", options: ["مفيش فرق", "me levanto = بقوم أنا، levanto = برفع حاجة", "levanto = بقوم", "me levanto = برفع حاجة"], answer: 1, why: "الضمير بيرجع الفعل على الفاعل." },
      { id: "sa2-2-e5", type: "mcq", tag: "reflexivo", q: "«بيلبس» (vestirse مع él) إزاي؟", options: ["se viste", "te vistes", "me visto", "se visten"], answer: 0, why: "él → se viste." },
      { id: "sa2-2-e6", type: "mcq", tag: "reflexivo", q: "«بننام» (acostarse مع nosotros) إزاي؟", options: ["nos acostamos", "se acuestan", "me acuesto", "os acostáis"], answer: 0, why: "nos acostamos." },
      { id: "sa2-2-w1", type: "write", tag: "reflexivo", q: "اكمّل: ____ ducho por la mañana. (أنا)", accept: ["me"], hint: "ضمير yo", why: "me ducho." },
      { id: "sa2-2-w2", type: "write", tag: "reflexivo", q: "اكمّل: Ella ____ viste rápido. (vestirse)", accept: ["se"], hint: "ضمير ella", why: "se viste." },
      { id: "sa2-2-w3", type: "write", tag: "reflexivo", q: "اكتب «بصحى» (despertarse، أنا)", accept: ["me despierto"], hint: "me + despierto", why: "me despierto." }
    ],
    harder: [
      { id: "sa2-2-h1", type: "mcq", tag: "reflexivo", q: "أي جملة سليمة؟", options: ["Yo me levanto a las siete", "Yo levanto me a las siete", "Me yo levanto a las siete", "Yo me levantar a las siete"], answer: 0, why: "الضمير قبل الفعل المصرف." },
      { id: "sa2-2-h2", type: "mcq", tag: "reflexivo", q: "¿Vosotros ____ acostáis tarde?", options: ["os", "se", "nos", "te"], answer: 0, why: "vosotros → os." },
      { id: "sa2-2-h3", type: "write", tag: "reflexivo", q: "اكمّل: Nosotros ____ vestimos rápido. (vestirse)", accept: ["nos"], hint: "ضمير nosotros", why: "nos vestimos." }
    ]
  });

  L.push({
    id: "sa2-3", level: "A2", title: "gustar وأخواتها", sub: "me gusta el café — me gustan los libros", minutes: 14, basics: true,
    goals: ["تفهم إن الفاعل في gustar هو الشيء المعجب", "تفرّق بين gusta و gustan", "تستخدم أفعال زي doler و encantar"],
    sections: [
      { h: "الفكرة المقلوبة", p: "في الإسباني مبنقولش «أنا بحب القهوة»، بنقول «القهوة بتعجبني»: <b>Me gusta el café</b>. الفاعل الحقيقي هو <b>el café</b>، و <b>me</b> هو اللي بيحصل له الإعجاب. عشان كده الفعل بيتبع الشيء مش الشخص." },
      { h: "gusta ولا gustan", p: "الشيء مفرد أو فعل في المصدر → <b>gusta</b>: <b>Me gusta el café</b>، <b>Me gusta leer</b>. والشيء جمع → <b>gustan</b>: <b>Me gustan los libros</b>. ده أهم تفصيلة في الدرس." },
      { h: "الضمائر", p: "<b>me, te, le, nos, os, les</b> + الفعل. ولو عايز تأكد بتضيف <b>a mí, a ti, a él…</b>: <b>A mí me gusta</b>. وده بيستخدم كتير للتوضيح أو المقارنة." },
      { h: "أفعال شبهها", p: "نفس التركيب بيستخدم مع: <b>encantar</b> (يعشق)، <b>doler</b> (يوجع)، <b>interesar</b> (يهتم)، <b>faltar</b> (ينقص)، <b>quedar</b> (يفضل). <b>Me duele la cabeza</b> = عندي صداع (حرفيًا: رأسي بيوجعني).", note: "أي فعل في المجموعة دي بيعامل الشيء كفاعل، فالفعل بيتبعه في العدد." },
      { h: "الفرق عن querer", p: "<b>Quiero el café</b> = عايز القهوة (طلب). <b>Me gusta el café</b> = بحب القهوة (تفضيل). الاتنين صح، لكن المعنى مختلف، والمطعم بيستخدم الأولى." }
    ],
    examples: [
      { en: "Me gusta el café.", ar: "بحب القهوة." },
      { en: "Me gustan los libros.", ar: "بحب الكتب." },
      { en: "¿Te gusta vivir en El Cairo?", ar: "بتحب تسكن في القاهرة؟" },
      { en: "Me duele la cabeza.", ar: "عندي صداع." },
      { en: "Nos encanta la playa.", ar: "بنعشق الشط." },
      { en: "A él le gusta el fútbol.", ar: "هو بيحب الكورة." }
    ],
    simple: [
      { tag: "gustar", title: "gustar في سطر", text: "me/te/le/nos/os/les + gusta (مفرد) أو gustan (جمع). الفاعل هو الشيء." }
    ],
    exercises: [
      { id: "sa2-3-e1", type: "mcq", tag: "gustar", q: "____ gusta el café.", options: ["Me", "Yo", "Mi", "Mí"], answer: 0, why: "me gusta." },
      { id: "sa2-3-e2", type: "mcq", tag: "gustar", q: "Me ____ los libros.", options: ["gusta", "gustan", "gusto", "gustas"], answer: 1, why: "los libros جمع → gustan." },
      { id: "sa2-3-e3", type: "mcq", tag: "gustar", q: "Me ____ leer.", options: ["gusta", "gustan", "gusto", "gustas"], answer: 0, why: "الفعل في المصدر بيعامل كمفرد → gusta." },
      { id: "sa2-3-e4", type: "mcq", tag: "gustar", q: "«عندي صداع» إزاي؟", options: ["Me duele la cabeza", "Me duelen la cabeza", "Tengo dolor cabeza", "Soy dolor de cabeza"], answer: 0, why: "doler: me duele la cabeza (المفرد)." },
      { id: "sa2-3-e5", type: "mcq", tag: "gustar", q: "A nosotros ____ la playa.", options: ["nos gusta", "nos gustan", "les gusta", "me gusta"], answer: 0, why: "nosotros → nos، والشط مفرد → gusta." },
      { id: "sa2-3-e6", type: "mcq", tag: "gustar", q: "¿____ gusta vivir en El Cairo?", options: ["Te", "Tú", "Ti", "Tu"], answer: 0, why: "te gusta." },
      { id: "sa2-3-w1", type: "write", tag: "gustar", q: "اكمّل: ____ gusta el fútbol. (أنا)", accept: ["me"], hint: "ضمير gustar", why: "me gusta." },
      { id: "sa2-3-w2", type: "write", tag: "gustar", q: "اكمّل: Me ____ los coches. (gustar)", accept: ["gustan"], hint: "جمع", why: "me gustan los coches." },
      { id: "sa2-3-w3", type: "write", tag: "gustar", q: "اكتب «بحب الكتب»", accept: ["me gustan los libros"], hint: "جمع", why: "Me gustan los libros." }
    ],
    harder: [
      { id: "sa2-3-h1", type: "mcq", tag: "gustar", q: "أي جملة مافيهاش غلطة؟", options: ["Yo gusto el café", "Me gusta el café", "Me gusto el café", "Yo me gusta el café"], answer: 1, why: "gustar بيتبع الشيء، والضمير me." },
      { id: "sa2-3-h2", type: "mcq", tag: "gustar", q: "A ellos ____ los deportes.", options: ["les gusta", "les gustan", "le gustan", "se gustan"], answer: 1, why: "ellos → les، والرياضات جمع → gustan." },
      { id: "sa2-3-h3", type: "write", tag: "gustar", q: "اكمّل: Me ____ las películas. (gustar)", accept: ["gustan"], hint: "جمع", why: "me gustan las películas." }
    ]
  });

  L.push({
    id: "sa2-4", level: "A2", title: "por و para", sub: "por qué — para qué", minutes: 14, basics: true,
    goals: ["تفرّق بين por و para", "تسأل ليه وبأي هدف", "تستخدم الاتنين في الكلام اليومي"],
    sections: [
      { h: "para", p: "<b>para</b> للهدف والمستفيد والوجهة والموعد النهائي: <b>Este regalo es para ti</b> (لأجلك)، <b>Salgo para Madrid</b> (ناحية مدريد)، <b>Es para mañana</b> (لبكرة). لو عايز تسأل «ليه/لأي هدف» بتقول <b>¿para qué?</b>" },
      { h: "por", p: "<b>por</b> للسبب والتبادل والمدة والمكان التقريبي: <b>Gracias por tu ayuda</b> (بسبب)، <b>Pagué 10 euros por el libro</b> (مقابل)، <b>Estudié por tres horas</b> (مدة)، <b>Caminé por el parque</b> (في/جوه). والسؤال <b>¿por qué?</b> = ليه." },
      { h: "الفخ", p: "الاتنين بيتنطقوا «پور»، والفرق في المعنى بس. الحيلة: <b>para</b> فيها حرف r في الآخر زي «إلى» (وجهة)، و <b>por</b> زي «بسبب». ولو الكلمة بعدها سبب → por، ولو هدف → para." },
      { h: "تعبيرات ثابتة", p: "فيه تعبيرات لازم تتحفظ كوحدة: <b>por favor</b> (لو سمحت)، <b>por la mañana</b> (الصبح)، <b>por teléfono</b> (بالتليفون)، <b>para siempre</b> (للأبد)، <b>para nada</b> (ولا حاجة)، <b>por eso</b> (عشان كده)." },
      { h: "في الكلام اليومي", p: "<b>¿Por qué estudias español?</b> — <b>Porque quiero trabajar en España</b> (سبب). <b>¿Para qué estudias español?</b> — <b>Para trabajar en España</b> (هدف). الاتنين قريبين، لكن الأول بيسأل عن السبب والتاني عن الهدف.", note: "porque (كلمة واحدة) = لأن. por qué (كلمتين) = ليه. مخلطهم غلطة شائعة جدًا." }
    ],
    examples: [
      { en: "Este regalo es para ti.", ar: "الهدية دي ليك." },
      { en: "Gracias por tu ayuda.", ar: "شكرًا على مساعدتك." },
      { en: "Estudio español para trabajar en España.", ar: "بدرس إسباني عشان أشتغل في إسبانيا." },
      { en: "Pagué diez euros por el libro.", ar: "دفعت عشرة يورو في الكتاب." },
      { en: "¿Por qué no vienes?", ar: "ليه مش جاي؟" },
      { en: "Por favor, siéntate.", ar: "لو سمحت، اقعد." }
    ],
    simple: [
      { tag: "por-para", title: "por و para في سطر", text: "para = هدف/مستفيد/وجهة. por = سبب/تبادل/مدة. ¿por qué? = ليه، ¿para qué? = لأي هدف." }
    ],
    exercises: [
      { id: "sa2-4-e1", type: "mcq", tag: "por-para", q: "Este regalo es ____ ti.", options: ["por", "para", "a", "de"], answer: 1, why: "المستفيد → para." },
      { id: "sa2-4-e2", type: "mcq", tag: "por-para", q: "Gracias ____ tu ayuda.", options: ["por", "para", "de", "en"], answer: 0, why: "السبب → por." },
      { id: "sa2-4-e3", type: "mcq", tag: "por-para", q: "Estudio ____ trabajar en España.", options: ["por", "para", "de", "en"], answer: 1, why: "الهدف → para." },
      { id: "sa2-4-e4", type: "mcq", tag: "por-para", q: "¿____ qué no vienes?", options: ["Por", "Para", "De", "En"], answer: 0, why: "السؤال عن السبب: ¿por qué?" },
      { id: "sa2-4-e5", type: "mcq", tag: "por-para", q: "Pagué diez euros ____ el libro.", options: ["por", "para", "de", "a"], answer: 0, why: "التبادل → por." },
      { id: "sa2-4-e6", type: "mcq", tag: "por-para", q: "«لو سمحت» إزاي؟", options: ["por favor", "para favor", "por nada", "para nada"], answer: 0, why: "تعبير ثابت: por favor." },
      { id: "sa2-4-w1", type: "write", tag: "por-para", q: "اكمّل: Este libro es ____ mi hermano. (لأخويا)", accept: ["para"], hint: "مستفيد", why: "para mi hermano." },
      { id: "sa2-4-w2", type: "write", tag: "por-para", q: "اكمّل: Gracias ____ todo.", accept: ["por"], hint: "سبب", why: "gracias por todo." },
      { id: "sa2-4-w3", type: "write", tag: "por-para", q: "اكتب «عشان كده» بالإسباني (تعبير ثابت)", accept: ["por eso"], hint: "por + …", why: "por eso." }
    ],
    harder: [
      { id: "sa2-4-h1", type: "mcq", tag: "por-para", q: "أي جملة مكتوبة صح؟", options: ["Estudio por trabajar en España", "Estudio para trabajar en España", "Gracias para tu ayuda", "Este regalo es por ti"], answer: 1, why: "الهدف بـ para." },
      { id: "sa2-4-h2", type: "mcq", tag: "por-para", q: "Estudié ____ tres horas.", options: ["por", "para", "de", "en"], answer: 0, why: "المدة → por." },
      { id: "sa2-4-h3", type: "write", tag: "por-para", q: "اكمّل: ¿____ qué estudias español? (السبب)", accept: ["por"], hint: "سبب", why: "¿por qué?" }
    ]
  });

  L.push({
    id: "sa2-5", level: "A2", kind: "review", title: "مراجعة A2", sub: "الماضي والانعكاسي وgustar وpor/para", minutes: 15, basics: false,
    goals: ["تثبّت الماضي المحدد", "تراجع gustar و por/para", "تتأكد إنك جاهز لـ B1"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الماضي المحدد، الأفعال الانعكاسية، gustar وأخواتها، و por/para." },
      { h: "أهم تلات حاجات", p: "الأولى: gustar بيتبع الشيء (gusta/gustan). التانية: por للسبب و para للهدف. التالتة: الضمير الانعكاسي قبل الفعل المصرف.", list: ["me gustan los libros", "gracias por، para ti", "me levanto"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ بتفتح B1، والغلط بيرجع في صفحة المراجعة." }
    ],
    examples: [
      { en: "Ayer me levanté tarde y perdí el autobús.", ar: "امبارح صحيت متأخر وفوّت الأتوبيس." },
      { en: "Me gustan mucho los libros de historia.", ar: "بحب كتب التاريخ جدًا." },
      { en: "Estudio español para viajar por Sudamérica.", ar: "بدرس إسباني عشان أسافر أمريكا الجنوبية." }
    ],
    simple: [
      { tag: "recap2", title: "ملخص A2 في سطر", text: "ماضي محدد، أفعال انعكاسية، gustar بالمقلوب، و por/para بالمعنى." }
    ],
    exercises: [
      { id: "sa2-5-e1", type: "mcq", tag: "recap2", q: "Ayer ____ al cine. (ir)", options: ["fui", "voy", "iba", "iré"], answer: 0, why: "ir → fui." },
      { id: "sa2-5-e2", type: "mcq", tag: "recap2", q: "Me ____ mucho los libros de historia.", options: ["gusta", "gustan", "gusto", "gustas"], answer: 1, why: "جمع → gustan." },
      { id: "sa2-5-e3", type: "mcq", tag: "recap2", q: "Compré este regalo ____ ti.", options: ["por", "para", "de", "a"], answer: 1, why: "المستفيد → para." },
      { id: "sa2-5-e4", type: "mcq", tag: "recap2", q: "____ levanto temprano todos los días.", options: ["Me", "Te", "Se", "Nos"], answer: 0, why: "me levanto." },
      { id: "sa2-5-e5", type: "mcq", tag: "recap2", q: "Gracias ____ todo tu apoyo.", options: ["por", "para", "de", "en"], answer: 0, why: "السبب → por." },
      { id: "sa2-5-e6", type: "mcq", tag: "recap2", q: "pretérito من hacer (ellos)؟", options: ["hicieron", "hacen", "hacían", "harán"], answer: 0, why: "hacer → hicieron." },
      { id: "sa2-5-w1", type: "write", tag: "recap2", q: "اكمّل: Anoche ____ una película. (ver، أنا)", accept: ["vi"], hint: "ver → vi", why: "vi una película." },
      { id: "sa2-5-w2", type: "write", tag: "recap2", q: "اكمّل: Ella ____ ducha por la mañana. (ducharse)", accept: ["se"], hint: "ضمير ella", why: "se ducha." },
      { id: "sa2-5-w3", type: "write", tag: "recap2", q: "اكمّل: A mí me ____ las películas españolas. (gustar)", accept: ["gustan"], hint: "جمع", why: "me gustan." }
    ],
    harder: [
      { id: "sa2-5-h1", type: "mcq", tag: "recap2", q: "أنهي جملة صح؟", options: ["Yo gusto el café", "Me gusta el café", "Me gusto el café", "Yo me gusta el café"], answer: 1, why: "gustar بالمقلوب." },
      { id: "sa2-5-h2", type: "mcq", tag: "recap2", q: "أي جملة فيها الغلط؟", options: ["Me duele la cabeza", "Me gustan los libros", "Estudio por trabajar en España", "Ayer comí pizza"], answer: 2, why: "الهدف بـ para: estudio para trabajar." },
      { id: "sa2-5-h3", type: "write", tag: "recap2", q: "اكمّل: Nosotros ____ acostamos tarde. (acostarse)", accept: ["nos"], hint: "ضمير nosotros", why: "nos acostamos." }
    ]
  });
})();
