/* لغة كل يوم — الألمانية، المستوى B1 (تكملة) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});
  var L = (DE.lessons = DE.lessons || []);

  L.push({
    id: "db1-2", level: "B1", title: "الجملة الثانوية: الفعل في الآخر", sub: "weil — dass — wenn — ob", minutes: 16, basics: true,
    goals: ["تعرف إمتى الفعل بيروح آخر الجملة", "تفرّق بين weil و denn", "تستخدم dass و wenn صح"],
    sections: [
      { h: "القاعدة", p: "في الجملة الثانوية (بعد weil, dass, wenn, ob, obwohl, damit) الفعل المصرف بيروح <b>آخر الجملة</b>. <b>Ich bleibe zu Hause, weil ich krank bin</b> — bin في الآخر خالص، مش تاني." },
      { h: "الفرق بين weil و denn", p: "الاتنين معناهم «لأن»، لكن weil جملة ثانوية والفعل بيروح الآخر، و <b>denn</b> حرف تنسيقي عادي والفعل بيفضل تاني: <b>Ich bleibe zu Hause, weil ich krank bin</b> / <b>Ich bleibe zu Hause, denn ich bin krank</b>. الاتنين صح، والفرق في التركيب بس.", note: "لو نسيت القاعدة في الامتحان، استخدم denn — أسهل ومابتحتاجش تغيّر ترتيب." },
      { h: "dass", p: "<b>dass</b> = «إنّ» وبتفتح جملة ثانوية: <b>Ich glaube, dass er kommt</b>. لاحظ إن الفعل راح الآخر، وإن الفاعل (er) جه قبله." },
      { h: "wenn و ob", p: "<b>wenn</b> = لو / لما (شرط أو تكرار)، و <b>ob</b> = إذا (في السؤال غير المباشر). <b>Wenn ich Zeit habe, komme ich</b> — وبعد الجملة الثانوية الفعل بيفضل تاني في الجملة الرئيسية (komme ich)." },
      { h: "ترتيب الجملتين", p: "لو الجملة الثانوية جت الأول، بتبقى كتلة واحدة في المكان الأول، فالفعل في الجملة الرئيسية بييجي بعدها مباشرة: <b>Weil ich krank bin, bleibe ich zu Hause</b>. لاحظ <b>bleibe ich</b> مش «ich bleibe»." },
      { h: "الأفعال المنفصلة جوه الثانوية", p: "لو الجملة الثانوية فيها فعل منفصل، بيرجع كامل آخر الجملة: <b>…, weil ich früh aufstehe</b> — مش «stehe … auf». ونفس الحاجة مع الفعل المساعد: <b>…, weil ich das gemacht habe</b>." }
    ],
    examples: [
      { en: "Ich bleibe zu Hause, weil ich krank bin.", ar: "هقعد في البيت لأني عيان." },
      { en: "Ich glaube, dass er Recht hat.", ar: "أظن إنه معاه حق." },
      { en: "Wenn ich Zeit habe, komme ich mit.", ar: "لو عندي وقت، هاجي معاك." },
      { en: "Ich weiß nicht, ob er kommt.", ar: "معرفش إذا كان جاي." },
      { en: "Obwohl es regnet, gehen wir spazieren.", ar: "رغم إنها بتمطر، احنا خارجين نتمشى." },
      { en: "Ich bleibe zu Hause, denn ich bin krank.", ar: "هقعد في البيت، لأني عيان." }
    ],
    simple: [
      { tag: "nebensatz", title: "الجملة الثانوية في سطر", text: "weil/dass/wenn/ob → الفعل آخر الجملة. ولو الثانوية الأول، الفعل بعدها على طول." }
    ],
    exercises: [
      { id: "db1-2-e1", type: "mcq", tag: "nebensatz", q: "Ich bleibe zu Hause, weil ich krank ____ .", options: ["bin", "bist", "ist", "sein"], answer: 0, why: "الفعل آخر الجملة الثانوية: weil ich krank bin." },
      { id: "db1-2-e2", type: "mcq", tag: "nebensatz", q: "Ich glaube, dass er morgen ____ .", options: ["kommt", "kommen", "komme", "kam"], answer: 0, why: "dass + الفعل آخر الجملة، لكنه مصرف: dass er kommt." },
      { id: "db1-2-e3", type: "mcq", tag: "nebensatz", q: "من الجمل دي، أنهي واحدة صح؟", options: ["Ich bleibe zu Hause, denn ich krank bin", "Ich bleibe zu Hause, denn ich bin krank", "Ich bleibe zu Hause, weil ich bin krank", "Ich bleibe zu Hause, weil bin ich krank"], answer: 1, why: "denn بتخلي الفعل تاني." },
      { id: "db1-2-e4", type: "mcq", tag: "nebensatz", q: "Wenn ich Zeit ____ , komme ich mit.", options: ["habe", "hab", "hat", "hätte"], answer: 0, why: "wenn + الفعل آخر: wenn ich Zeit habe." },
      { id: "db1-2-e5", type: "mcq", tag: "nebensatz", q: "Ich weiß nicht, ____ er kommt.", options: ["dass", "ob", "weil", "wenn"], answer: 1, why: "سؤال غير مباشر → ob." },
      { id: "db1-2-e6", type: "mcq", tag: "nebensatz", q: "Weil ich krank ____ , bleibe ich zu Hause.", options: ["bin", "ist", "sein", "bist"], answer: 0, why: "الثانوية الأول، والفعل (bin) آخرها." },
      { id: "db1-2-w1", type: "write", tag: "nebensatz", q: "اكمّل: …, weil er keine Zeit ____ . (haben)", accept: ["hat"], hint: "الفعل آخر الجملة", why: "weil er keine Zeit hat." },
      { id: "db1-2-w2", type: "write", tag: "nebensatz", q: "اكمّل: Ich glaube, ____ das stimmt.", accept: ["dass"], hint: "إنّ", why: "dass das stimmt." },
      { id: "db1-2-w3", type: "write", tag: "nebensatz", q: "اكمّل: …, weil ich früh ____ . (aufstehen)", accept: ["aufstehe"], hint: "الفعل كامل آخر الجملة", why: "weil ich früh aufstehe." }
    ],
    harder: [
      { id: "db1-2-h1", type: "mcq", tag: "nebensatz", q: "أي جملة مكتوبة غلط؟", options: ["Ich komme nicht, weil ich keine Zeit habe", "Ich komme nicht, denn ich habe keine Zeit", "Ich komme nicht, weil ich habe keine Zeit", "Ich komme nicht, obwohl ich Zeit habe"], answer: 2, why: "weil + الفعل آخر: … weil ich keine Zeit habe." },
      { id: "db1-2-h2", type: "mcq", tag: "nebensatz", q: "Wenn es morgen regnet, ____ wir zu Hause.", options: ["bleiben", "bleibe", "bleibt", "geblieben"], answer: 0, why: "بعد الثانوية الفعل تاني: bleiben wir." },
      { id: "db1-2-h3", type: "write", tag: "nebensatz", q: "اكمّل: Ich weiß, dass du das ____ . (machen، ماضي مساعد)", accept: ["gemacht hast", "hast gemacht"], hint: "الفعل المساعد آخر", why: "…, dass du das gemacht hast." }
    ]
  });

  L.push({
    id: "db1-3", level: "B1", title: "الأفعال المساعدة: Modalverben", sub: "können — müssen — wollen — dürfen — sollen — mögen", minutes: 14, basics: true,
    goals: ["تصرف الستة", "تعرف مكان الفعل الأصلي في الجملة", "تفرّق بين müssen و dürfen"],
    sections: [
      { h: "الستة", p: "<b>können</b> (يقدر)، <b>müssen</b> (لازم)، <b>wollen</b> (عايز بقوة)، <b>dürfen</b> (مسموح له)، <b>sollen</b> (المفروض عليه)، <b>mögen</b> (بيحب). كلهم بيعملوا نفس الحاجة: بيقفوا في المكان التاني، والفعل الأصلي بيروح آخر الجملة في المصدر." },
      { h: "التصريف", p: "لاحظ إن ich و er نفس الصيغة، ومفيش نهاية في الأول والثالث: <b>ich kann / er kann</b> (مش kanne). و <b>ich muss / er muss</b>، <b>ich will / er will</b>، <b>ich darf / er darf</b>. والجمع عادي: können, könnt, können." },
      { h: "مكان الفعل الأصلي", p: "<b>Ich kann heute nicht kommen</b> — kann تاني، و kommen آخر الجملة في المصدر. ومهم: الفعل الأصلي مابيتصرفش خالص، بيفضل مصدر." },
      { h: "müssen ولا dürfen؟", p: "<b>müssen</b> = لازم تعمل (إجبار)، و <b>dürfen</b> = مسموح تعمل (إذن). والنفي بيفرقهم: <b>nicht müssen</b> = مش لازم (اختياري)، و <b>nicht dürfen</b> = ممنوع. <b>Du musst nicht kommen</b> (مش لازم تيجي) ≠ <b>Du darfst nicht kommen</b> (ممنوع تيجي).", note: "الغلطة دي بتغيّر المعنى تمامًا، وبتتكرر من المصريين كتير لأن العربي بيسهل الخلط." },
      { h: "في الماضي", p: "الـ Modalverben بتستعمل Präteritum حتى في الكلام: <b>konnte, musste, wollte, durfte, sollte</b>. <b>Ich musste gestern arbeiten</b> = كان لازم أشتغل امبارح." }
    ],
    examples: [
      { en: "Ich kann heute nicht kommen.", ar: "مش هقدر أجي النهاردة." },
      { en: "Du musst mehr schlafen.", ar: "لازم تنام أكتر." },
      { en: "Hier darf man nicht rauchen.", ar: "التدخين ممنوع هنا." },
      { en: "Ich will Deutsch lernen.", ar: "عايز أتعلم ألماني." },
      { en: "Du musst nicht kommen, wenn du keine Zeit hast.", ar: "مش لازم تيجي لو معندكش وقت." },
      { en: "Ich musste gestern lange arbeiten.", ar: "كان لازم أشتغل كتير امبارح." }
    ],
    simple: [
      { tag: "modal", title: "المودال في سطر", text: "الفعل المساعد تاني، والفعل الأصلي آخر الجملة في المصدر. nicht müssen = مش لازم، nicht dürfen = ممنوع." }
    ],
    exercises: [
      { id: "db1-3-e1", type: "mcq", tag: "modal", q: "Ich ____ heute nicht kommen.", options: ["kann", "kannst", "könne", "können"], answer: 0, why: "مع ich: kann." },
      { id: "db1-3-e2", type: "mcq", tag: "modal", q: "Du ____ mehr schlafen. (لازم)", options: ["musst", "darfst", "willst", "kannst"], answer: 0, why: "الإجبار بـ müssen: du musst." },
      { id: "db1-3-e3", type: "mcq", tag: "modal", q: "Hier ____ man nicht rauchen. (ممنوع)", options: ["muss", "darf", "will", "mag"], answer: 1, why: "المنع بـ dürfen: man darf nicht." },
      { id: "db1-3-e4", type: "mcq", tag: "modal", q: "«مش لازم تيجي» إزاي؟", options: ["Du darfst nicht kommen", "Du musst nicht kommen", "Du kannst nicht kommen", "Du willst nicht kommen"], answer: 1, why: "nicht müssen = مش لازم (اختياري)." },
      { id: "db1-3-e5", type: "mcq", tag: "modal", q: "Er ____ gut Deutsch sprechen.", options: ["kann", "kannst", "können", "könnt"], answer: 0, why: "er kann — نفس صيغة ich." },
      { id: "db1-3-e6", type: "mcq", tag: "modal", q: "«كان لازم أشتغل امبارح» إزاي؟", options: ["Ich musste gestern arbeiten", "Ich habe gemusst arbeiten", "Ich muss gestern arbeiten", "Ich hatte müssen arbeiten"], answer: 0, why: "المودال في الماضي بـ Präteritum: musste." },
      { id: "db1-3-w1", type: "write", tag: "modal", q: "اكمّل: Ich ____ nach Berlin fahren. (عايز)", accept: ["will"], hint: "wollen مع ich", why: "ich will." },
      { id: "db1-3-w2", type: "write", tag: "modal", q: "اكمّل: ____ du mir helfen? (تقدر)", accept: ["kannst"], hint: "können مع du", why: "kannst du…؟" },
      { id: "db1-3-w3", type: "write", tag: "modal", q: "اكتب «ممنوع تدخن هنا» (man)", accept: ["man darf hier nicht rauchen", "hier darf man nicht rauchen"], hint: "dürfen + nicht", why: "Hier darf man nicht rauchen." }
    ],
    harder: [
      { id: "db1-3-h1", type: "mcq", tag: "modal", q: "أنهي جملة فيها غلطة؟", options: ["Ich kann gut kochen", "Er muss heute arbeiten", "Ich will nach Hause gehen", "Ich kann heute nicht kommen gearbeitet"], answer: 3, why: "الفعل الأصلي بيفضل مصدر: kommen." },
      { id: "db1-3-h2", type: "mcq", tag: "modal", q: "«ممنوع تيجي» معناها إيه؟", options: ["Du musst nicht kommen", "Du darfst nicht kommen", "Du willst nicht kommen", "Du kannst nicht kommen"], answer: 1, why: "dürfen + nicht = ممنوع." },
      { id: "db1-3-h3", type: "write", tag: "modal", q: "اكمّل: Wir ____ gestern länger bleiben. (كان لازم)", accept: ["mussten"], hint: "müssen في الماضي مع wir", why: "wir mussten." }
    ]
  });

  L.push({
    id: "db1-4", level: "B1", title: "حروف الجر المزدوجة: in, an, auf", sub: "Wo? Dativ — Wohin? Akkusativ", minutes: 15, basics: true,
    goals: ["تعرف إمتى Dativ وإمتى Akkusativ مع نفس الحرف", "تسأل Wo و Wohin صح", "توصف المكان والحركة"],
    sections: [
      { h: "المجموعة", p: "فيه تسعة حروف بتاخد الحالتين حسب المعنى: <b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>. القاعدة واحدة: لو فيه <b>حركة لهدف</b> (Wohin?) يبقى <b>Akkusativ</b>، ولو فيه <b>مكان ثابت</b> (Wo?) يبقى <b>Dativ</b>." },
      { h: "Wo? → Dativ", p: "<b>Ich bin in der Schule</b> (أنا في المدرسة — مكان ثابت). <b>Das Buch liegt auf dem Tisch</b>. <b>Er wohnt neben der Bank</b>. لاحظ dem/der/den." },
      { h: "Wohin? → Akkusativ", p: "<b>Ich gehe in die Schule</b> (بروح المدرسة — حركة لهدف). <b>Ich lege das Buch auf den Tisch</b>. <b>Er fährt in den Urlaub</b>." },
      { h: "أزواج بتفرق", p: "فيه أفعال بتظهر في الحالتين، والفرق في المفعول: <b>liegen</b> (مستلقي — Dativ) مقابل <b>legen</b> (بيحط — Akkusativ)، و <b>stehen</b> مقابل <b>stellen</b>، و <b>sitzen</b> مقابل <b>setzen</b>. <b>Das Buch liegt auf dem Tisch</b> / <b>Ich lege das Buch auf den Tisch</b>.", note: "الحيلة: لو الفعل بيقول «فين الحاجة» → Dativ. لو بيقول «بيحركها فين» → Akkusativ." },
      { h: "اختصارات مهمة", p: "في الكلام بنختصر: <b>in dem → im</b>، <b>in das → ins</b>، <b>an dem → am</b>، <b>an das → ans</b>. <b>Ich bin im Büro</b>، <b>Ich gehe ins Büro</b>." }
    ],
    examples: [
      { en: "Ich bin in der Schule.", ar: "أنا في المدرسة." },
      { en: "Ich gehe in die Schule.", ar: "بروح المدرسة." },
      { en: "Das Buch liegt auf dem Tisch.", ar: "الكتاب على الترابيزة." },
      { en: "Ich lege das Buch auf den Tisch.", ar: "بحط الكتاب على الترابيزة." },
      { en: "Er wohnt neben der Bank.", ar: "ساكن جنب البنك." },
      { en: "Wir fahren in den Urlaub.", ar: "مسافرين في أجازة." }
    ],
    simple: [
      { tag: "wechsel", title: "الحروف المزدوجة في سطر", text: "Wo? → Dativ. Wohin? → Akkusativ. liegen/stehen/sitzen + Dativ، legen/stellen/setzen + Akkusativ." }
    ],
    exercises: [
      { id: "db1-4-e1", type: "mcq", tag: "wechsel", q: "Ich bin ____ Schule.", options: ["in die", "in der", "in den", "ins"], answer: 1, why: "مكان ثابت (Wo?) → Dativ: in der Schule." },
      { id: "db1-4-e2", type: "mcq", tag: "wechsel", q: "Ich gehe ____ Schule.", options: ["in der", "in die", "im", "in dem"], answer: 1, why: "حركة لهدف (Wohin?) → Akkusativ: in die Schule." },
      { id: "db1-4-e3", type: "mcq", tag: "wechsel", q: "Das Buch liegt ____ Tisch.", options: ["auf den", "auf dem", "auf der", "auf das"], answer: 1, why: "liegen = مكان ثابت → Dativ: auf dem Tisch." },
      { id: "db1-4-e4", type: "mcq", tag: "wechsel", q: "Ich lege das Buch ____ Tisch.", options: ["auf dem", "auf den", "auf der", "auf des"], answer: 1, why: "legen = حركة → Akkusativ: auf den Tisch." },
      { id: "db1-4-e5", type: "mcq", tag: "wechsel", q: "Er wohnt ____ Bank.", options: ["neben der", "neben die", "neben dem", "neben den"], answer: 0, why: "wohnen = مكان ثابت، و Bank مؤنث → neben der." },
      { id: "db1-4-e6", type: "mcq", tag: "wechsel", q: "«أنا في المكتب» إزاي؟", options: ["Ich bin im Büro", "Ich bin ins Büro", "Ich gehe im Büro", "Ich bin in das Büro"], answer: 0, why: "in dem = im، والمكان الثابت بـ Dativ." },
      { id: "db1-4-w1", type: "write", tag: "wechsel", q: "اكمّل: Ich gehe ____ Kino. (in + das)", accept: ["ins"], hint: "in das = ins", why: "ins Kino." },
      { id: "db1-4-w2", type: "write", tag: "wechsel", q: "اكمّل: Das Buch liegt ____ Tisch. (auf + der/dem)", accept: ["auf dem"], hint: "مكان ثابت", why: "auf dem Tisch." },
      { id: "db1-4-w3", type: "write", tag: "wechsel", q: "اكمّل: Wir fahren ____ Urlaub. (in + den)", accept: ["in den"], hint: "حركة", why: "in den Urlaub." }
    ],
    harder: [
      { id: "db1-4-h1", type: "mcq", tag: "wechsel", q: "أي جملة شكلها صح؟", options: ["Ich stelle die Flasche auf dem Tisch", "Ich stelle die Flasche auf den Tisch", "Ich stelle die Flasche auf der Tisch", "Ich stelle die Flasche auf des Tisch"], answer: 1, why: "stellen = حركة → Akkusativ: auf den Tisch." },
      { id: "db1-4-h2", type: "mcq", tag: "wechsel", q: "Wo ____ du? — Ich bin im Büro.", options: ["gehst", "bist", "legst", "fährst"], answer: 1, why: "Wo? بيسأل عن المكان الثابت، فالجواب بـ sein." },
      { id: "db1-4-h3", type: "write", tag: "wechsel", q: "اكمّل: Er hängt das Bild ____ Wand. (an + die)", accept: ["an die"], hint: "حركة → Akkusativ", why: "an die Wand." }
    ]
  });

  L.push({
    id: "db1-5", level: "B1", kind: "review", title: "مراجعة B1", sub: "الماضي والثانوية والمودال والحروف", minutes: 15, basics: false,
    goals: ["تفرّق بين الأزمنة والتراكيب", "تراجع ترتيب الجملة في كل الحالات", "تتأكد إنك جاهز لـ B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الـ Präteritum، الجملة الثانوية والفعل في الآخر، الأفعال المساعدة، وحروف الجر المزدوجة. المراجعة دي بتختبر الاختيار بينهم، لأن ده أصعب جزء في B1." },
      { h: "خريطة سريعة", p: "كلام يومي؟ Perfekt. كتابة أو war/hatte؟ Präteritum. جملة بـ weil/dass/wenn؟ الفعل آخر. مودال؟ الفعل الأصلي مصدر في الآخر. مكان ثابت؟ Dativ. حركة؟ Akkusativ.", list: ["weil/dass/wenn → الفعل آخر", "Modalverb → مصدر آخر", "Wo → Dativ، Wohin → Akkusativ"] }
    , { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ بتفتح B2، وده آخر مستوى في المسار، فخد وقتك في المراجعة دي." },],
    examples: [
      { en: "Ich war gestern zu Hause, weil ich krank war.", ar: "كنت في البيت امبارح لأني كنت عيان." },
      { en: "Wenn ich Zeit habe, kann ich dir helfen.", ar: "لو عندي وقت، أقدر أساعدك." },
      { en: "Ich habe das Buch auf den Tisch gelegt.", ar: "حطيت الكتاب على الترابيزة." }
    ],
    simple: [
      { tag: "recap3", title: "ملخص B1 في سطر", text: "زمنين للماضي، ثانوية بالفعل الآخر، مودال بالمصدر الآخر، وحروف مزدوجة بالحالة حسب الحركة." }
    ],
    exercises: [
      { id: "db1-5-e1", type: "mcq", tag: "recap3", q: "Ich ____ gestern keine Zeit.", options: ["hatte", "habe gehabt", "hat", "war"], answer: 0, why: "haben في الـ Präteritum: hatte." },
      { id: "db1-5-e2", type: "mcq", tag: "recap3", q: "Ich bleibe hier, weil ich müde ____ .", options: ["bin", "bist", "sein", "ist"], answer: 0, why: "الفعل آخر الجملة الثانوية." },
      { id: "db1-5-e3", type: "mcq", tag: "recap3", q: "Du ____ nicht rauchen. (ممنوع)", options: ["musst", "darfst", "willst", "magst"], answer: 1, why: "dürfen + nicht = ممنوع." },
      { id: "db1-5-e4", type: "mcq", tag: "recap3", q: "Ich bin ____ Büro.", options: ["ins", "im", "in den", "in die"], answer: 1, why: "مكان ثابت: im Büro." },
      { id: "db1-5-e5", type: "mcq", tag: "recap3", q: "Er ____ nach Berlin gefahren.", options: ["ist", "hat", "war", "hatte"], answer: 0, why: "fahren بـ sein في الـ Perfekt." },
      { id: "db1-5-e6", type: "mcq", tag: "recap3", q: "Ich weiß nicht, ____ er heute kommt.", options: ["dass", "ob", "weil", "denn"], answer: 1, why: "سؤال غير مباشر → ob." },
      { id: "db1-5-w1", type: "write", tag: "recap3", q: "اكمّل: Wenn ich Zeit ____ , komme ich. (haben)", accept: ["habe"], hint: "الفعل آخر", why: "wenn ich Zeit habe." },
      { id: "db1-5-w2", type: "write", tag: "recap3", q: "اكمّل: Ich lege das Buch ____ Tisch. (auf + den)", accept: ["auf den"], hint: "حركة", why: "auf den Tisch." },
      { id: "db1-5-w3", type: "write", tag: "recap3", q: "اكتب «كان لازم أشتغل» (müssen، ich، ماضي)", accept: ["ich musste arbeiten"], hint: "musste + مصدر", why: "Ich musste arbeiten." }
    ],
    harder: [
      { id: "db1-5-h1", type: "mcq", tag: "recap3", q: "اختار الجملة الصح:", options: ["Ich glaube, dass er hat Recht", "Ich glaube, dass er Recht hat", "Ich glaube, dass er Recht habe", "Ich glaube, er hat dass Recht"], answer: 1, why: "dass + الفعل آخر." },
      { id: "db1-5-h2", type: "mcq", tag: "recap3", q: "أي جملة من دول فيها خطأ؟", options: ["Ich musste gestern arbeiten", "Ich habe gestern gearbeitet", "Ich musste gestern gearbeitet", "Ich war gestern zu Hause"], answer: 2, why: "بعد المودال الفعل مصدر: arbeiten مش gearbeitet." },
      { id: "db1-5-h3", type: "write", tag: "recap3", q: "اكمّل: …, weil ich jeden Tag früh ____ . (aufstehen)", accept: ["aufstehe"], hint: "الفعل كامل آخر الجملة", why: "weil ich früh aufstehe." }
    ]
  });
})();
