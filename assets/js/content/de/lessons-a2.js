/* لغة كل يوم — الألمانية، A2 (تكملة) وبداية B1 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});
  var L = (DE.lessons = DE.lessons || []);

  L.push({
    id: "da2-3", level: "A2", title: "الأفعال المنفصلة", sub: "aufstehen — ich stehe … auf", minutes: 13, basics: true,
    goals: ["تعرف الأفعال المنفصلة من شكلها", "تحط البادئة في مكانها الصح", "تفرّق بينها وبين الأفعال اللي مابتتفصلش"],
    sections: [
      { h: "إيه هي", p: "فيه أفعال ألمانية بتبدأ ببادئة زي <b>auf-, an-, aus-, ein-, mit-, zu-, ab-, vor-</b>، ودي بتفصل عن الفعل في الجملة العادية وتروح آخر الجملة. <b>aufstehen</b> = يقوم من السرير: <b>Ich stehe um sieben Uhr auf</b>." },
      { h: "إزاي تعرفها", p: "لو البادئة من المجموعة اللي فوق ومعناها بيتغير (stehen = يقف، aufstehen = يقوم)، يبقى الفعل منفصل. ولو البادئة <b>be-, ge-, er-, ver-, ent-, emp-, miss-</b>، الفعل مابيتفصلش أبدًا: <b>verstehen</b> = يفهم، وبتفضل كلمة واحدة: <b>Ich verstehe dich</b>." },
      { h: "في الجملة", p: "الفعل المصرف بيقف تاني، والبادئة بتروح الآخر: <b>Ich stehe früh auf</b>، <b>Er ruft mich abends an</b> (يتصل)، <b>Wir kaufen im Supermarkt ein</b> (بنشتري). وده بيخلي المستمع يستنى البادئة لآخر الجملة عشان يعرف المعنى." },
      { h: "في الماضي والجملة الثانوية", p: "في الـ Perfekt البادئة بترجع تتلزق: <b>Ich bin früh aufgestanden</b> — لاحظ <b>auf</b> + <b>ge</b> + <b>standen</b>. وفي الجملة الثانوية الفعل بيرجع كامل آخر الجملة: <b>…, weil ich früh aufstehe</b>." },
      { h: "أشهر عشرة", p: "دول بيتكرروا كل يوم: <b>aufstehen</b> (يقوم)، <b>anrufen</b> (يتصل)، <b>einkaufen</b> (يشتري)، <b>aufmachen</b> (يفتح)، <b>zumachen</b> (يقفل)، <b>mitkommen</b> (يجي معاه)، <b>anfangen</b> (يبدأ)، <b>aufhören</b> (يبطل)، <b>einladen</b> (يعزم)، <b>zurückkommen</b> (يرجع)." }
    ],
    examples: [
      { en: "Ich stehe jeden Tag um sechs Uhr auf.", ar: "بصحى كل يوم الساعة ستة." },
      { en: "Er ruft seine Mutter jeden Abend an.", ar: "بيتصل بأمه كل ليلة." },
      { en: "Wir kaufen samstags ein.", ar: "بنشتري السبت." },
      { en: "Mach bitte das Fenster auf.", ar: "افتح الشباك لو سمحت." },
      { en: "Ich bin gestern spät zurückgekommen.", ar: "رجعت امبارح متأخر." },
      { en: "Wann fängt der Film an?", ar: "الفيلم بيبدأ إمتى؟" }
    ],
    simple: [
      { tag: "trennbar", title: "المنفصلة في سطر", text: "بادئة (auf/an/aus/ein/mit/zu/ab/vor) بتروح آخر الجملة. و be/ge/er/ver/ent مابتفصلش." }
    ],
    exercises: [
      { id: "da2-3-e1", type: "mcq", tag: "trennbar", q: "Ich stehe um sieben Uhr ____ .", options: ["auf", "an", "aus", "ein"], answer: 0, why: "aufstehen: البادئة auf بتروح الآخر." },
      { id: "da2-3-e2", type: "mcq", tag: "trennbar", q: "Er ruft dich später ____ .", options: ["an", "auf", "mit", "zu"], answer: 0, why: "anrufen = يتصل، والبادئة an." },
      { id: "da2-3-e3", type: "mcq", tag: "trennbar", q: "أي فعل مابيتفصلش؟", options: ["aufstehen", "verstehen", "einkaufen", "anrufen"], answer: 1, why: "ver- بادئة غير منفصلة: verstehen." },
      { id: "da2-3-e4", type: "mcq", tag: "perfekt", q: "اسم المفعول من aufstehen؟", options: ["aufgestanden", "geaufstanden", "aufgesteht", "gestanden auf"], answer: 0, why: "ge بين البادئة والأصل: auf-ge-standen." },
      { id: "da2-3-e5", type: "mcq", tag: "trennbar", q: "«بنبدأ الساعة تمانية» إزاي؟", options: ["Wir anfangen um acht", "Wir fangen um acht an", "Wir fangen an um acht", "An wir fangen um acht"], answer: 1, why: "anfangen: الفعل تاني والبادئة آخر الجملة." },
      { id: "da2-3-e6", type: "mcq", tag: "trennbar", q: "«افتح الباب» (أمر) إزاي؟", options: ["Mach die Tür auf", "Aufmach die Tür", "Mach auf die Tür", "Die Tür aufmachen"], answer: 0, why: "في الأمر البادئة بتروح الآخر." },
      { id: "da2-3-w1", type: "write", tag: "trennbar", q: "اكمّل: Ich kaufe im Supermarkt ____ . (einkaufen)", accept: ["ein"], hint: "بادئة einkaufen", why: "Ich kaufe … ein." },
      { id: "da2-3-w2", type: "write", tag: "trennbar", q: "اكمّل: Wann fängt der Kurs ____ ? (anfangen)", accept: ["an"], hint: "بادئة anfangen", why: "fängt … an." },
      { id: "da2-3-w3", type: "write", tag: "trennbar", q: "اكتب «بيتصل» (anrufen مع er، مضارع)", accept: ["er ruft an"], hint: "الفعل تاني والبادئة آخر", why: "er ruft an." }
    ],
    harder: [
      { id: "da2-3-h1", type: "mcq", tag: "trennbar", q: "أي جملة مكتوبة صح؟", options: ["Ich aufstehe um sechs", "Ich stehe um sechs auf", "Ich stehe auf um sechs", "Auf ich stehe um sechs"], answer: 1, why: "البادئة آخر الجملة." },
      { id: "da2-3-h2", type: "mcq", tag: "nebensatz", q: "…, weil ich früh ____ .", options: ["aufstehe", "stehe auf", "auf stehen", "stehe"], answer: 0, why: "في الجملة الثانوية الفعل بيرجع كامل آخر الجملة." },
      { id: "da2-3-h3", type: "write", tag: "perfekt", q: "اكمّل: Ich bin spät ____ . (zurückkommen)", accept: ["zurückgekommen", "zuruckgekommen"], hint: "ge بين البادئة والأصل", why: "zurückgekommen." }
    ]
  });

  L.push({
    id: "da2-4", level: "A2", title: "الماضي: Perfekt", sub: "ich habe gemacht — ich bin gefahren", minutes: 15, basics: true,
    goals: ["تكوّن الماضي ب haben و sein", "تعرف امتى sein وامتى haben", "تحكي حاجة حصلت امبارح"],
    sections: [
      { h: "إزاي بيتكوّن", p: "الماضي في الكلام اليومي هو <b>Perfekt</b>: فعل مساعد (<b>haben</b> أو <b>sein</b>) في المكان التاني + <b>Partizip II</b> في آخر الجملة. <b>Ich habe einen Film gesehen</b> = شفت فيلم." },
      { h: "Partizip II", p: "الأفعال الضعيفة: <b>ge-</b> + الأصل + <b>-t</b>: machen → <b>gemacht</b>، kaufen → <b>gekauft</b>، arbeiten → <b>gearbeitet</b>. والأفعال القوية بتغيّر الحرف الداخلي: sehen → <b>gesehen</b>، trinken → <b>getrunken</b>، gehen → <b>gegangen</b>. والأفعال اللي بتبدأ بـ be/ver/er مابتاخدش ge-: verstehen → <b>verstanden</b>." },
      { h: "sein ولا haben؟", p: "القاعدة: <b>sein</b> مع أفعال الحركة من مكان لمكان (gehen, fahren, fliegen, kommen) ومع تغيّر الحالة (aufstehen, einschlafen, sterben) ومع <b>sein</b> و <b>bleiben</b> نفسهم. وكل الباقي <b>haben</b>.", list: ["ich bin gefahren", "ich bin aufgestanden", "ich habe gemacht", "ich habe gelesen"] },
      { h: "المكان في الجملة", p: "الفعل المساعد تاني، والـ Partizip آخر الجملة: <b>Ich habe gestern ein Buch gelesen</b>. لو الجملة فيها مفعول وتوقيت، الترتيب عادة: توقيت ثم مفعول ثم Partizip." },
      { h: "ملاحظة مهمة", p: "الألماني مالوش صيغة مستمرة زي ing في الإنجليزي. <b>Ich lese</b> معناها «بقرأ» أو «أنا بقرأ دلوقتي» حسب السياق، ومفيش شكل تاني للاستمرار. لو عايز تأكد إنك بتعمل الحاجة دلوقتي، بتضيف <b>gerade</b>: <b>Ich lese gerade</b>." }
    ],
    examples: [
      { en: "Ich habe gestern einen Film gesehen.", ar: "شفت فيلم امبارح." },
      { en: "Wir sind nach Alexandria gefahren.", ar: "سافرنا إسكندرية." },
      { en: "Er hat viel gearbeitet.", ar: "هو اشتغل كتير." },
      { en: "Sie ist früh aufgestanden.", ar: "هي صحيت بدري." },
      { en: "Hast du schon gegessen?", ar: "أكلت خلاص؟" },
      { en: "Ich bin zu Hause geblieben.", ar: "قعدت في البيت." }
    ],
    simple: [
      { tag: "perfekt", title: "Perfekt في سطر", text: "haben/sein تاني + Partizip آخر. الحركة وتغيّر الحالة بـ sein، والباقي بـ haben." }
    ],
    exercises: [
      { id: "da2-4-e1", type: "mcq", tag: "perfekt", q: "Ich ____ gestern einen Film gesehen.", options: ["bin", "habe", "hat", "war"], answer: 1, why: "sehen بياخد haben." },
      { id: "da2-4-e2", type: "mcq", tag: "perfekt", q: "Wir ____ nach Berlin gefahren.", options: ["haben", "sind", "waren", "hat"], answer: 1, why: "fahren فعل حركة → sein." },
      { id: "da2-4-e3", type: "mcq", tag: "partizip", q: "Partizip II من machen؟", options: ["gemacht", "machte", "gemachen", "macht"], answer: 0, why: "ge- + macht = gemacht." },
      { id: "da2-4-e4", type: "mcq", tag: "partizip", q: "Partizip II من verstehen؟", options: ["geverstanden", "verstanden", "verstehte", "gestanden"], answer: 1, why: "ver- مابتاخدش ge-: verstanden." },
      { id: "da2-4-e5", type: "mcq", tag: "perfekt", q: "Sie ____ früh aufgestanden.", options: ["hat", "ist", "sind", "haben"], answer: 1, why: "aufstehen تغيّر حالة → sein: sie ist aufgestanden." },
      { id: "da2-4-e6", type: "mcq", tag: "perfekt", q: "«أكلت خلاص؟» إزاي؟", options: ["Hast du schon gegessen?", "Bist du schon gegessen?", "Hast du schon essen?", "Du hast schon gegessen?"], answer: 0, why: "essen بـ haben، والسؤال بالفعل في الأول." },
      { id: "da2-4-w1", type: "write", tag: "perfekt", q: "اكمّل: Ich ____ viel gearbeitet.", accept: ["habe"], hint: "arbeiten بـ haben", why: "ich habe gearbeitet." },
      { id: "da2-4-w2", type: "write", tag: "partizip", q: "اكتب Partizip II من trinken", accept: ["getrunken"], hint: "فعل قوي", why: "getrunken." },
      { id: "da2-4-w3", type: "write", tag: "perfekt", q: "اكتب «رحت البيت» (gehen، ich)", accept: ["ich bin nach hause gegangen", "ich bin gegangen"], hint: "sein + gegangen", why: "Ich bin nach Hause gegangen." }
    ],
    harder: [
      { id: "da2-4-h1", type: "mcq", tag: "perfekt", q: "أنهي جملة صح؟", options: ["Ich habe nach Kairo gefahren", "Ich bin nach Kairo gefahren", "Ich bin nach Kairo gefahrt", "Ich habe nach Kairo gefahrt"], answer: 1, why: "fahren بـ sein + gefahren." },
      { id: "da2-4-h2", type: "mcq", tag: "perfekt", q: "Er ____ zu Hause geblieben.", options: ["hat", "ist", "sind", "war"], answer: 1, why: "bleiben بـ sein: er ist geblieben." },
      { id: "da2-4-h3", type: "write", tag: "perfekt", q: "اكمّل: Wir ____ gestern viel gelernt.", accept: ["haben"], hint: "lernen بـ haben", why: "wir haben gelernt." }
    ]
  });

  L.push({
    id: "da2-5", level: "A2", kind: "review", title: "مراجعة A2", sub: "الحالات والمنفصلة والماضي", minutes: 15, basics: false,
    goals: ["تثبّت Akkusativ و Dativ", "تراجع الأفعال المنفصلة", "تتأكد إنك جاهز لـ B1"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: حالة النصب، حالة الجر، الأفعال المنفصلة، والماضي. المراجعة دي بتخلطهم في جمل زي اللي هتلاقيها في الشارع." },
      { h: "أهم تلات حاجات", p: "الأولى: المذكر بس بيتغير في النصب (der → den). التانية: Dativ بيغيّر التلاتة (dem/der/dem/den). التالتة: البادئة المنفصلة بتروح آخر الجملة، وفي الـ Perfekt بترجع تتلزق مع ge.", list: ["den للمذكر في النصب", "dem/der/dem/den في الجر", "auf … gestanden"] }
    , { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ بتفتح B1، والغلط بيرجع في المراجعة عشان تصلحه قبل ما تكمل." },],
    examples: [
      { en: "Ich habe gestern mit meinem Bruder einen Film gesehen.", ar: "شفت فيلم امبارح مع أخويا." },
      { en: "Sie steht früh auf und fährt mit dem Bus.", ar: "بتصحى بدري وبتروح بالأتوبيس." },
      { en: "Ich habe dem Kind geholfen.", ar: "ساعدت الطفل." }
    ],
    simple: [
      { tag: "recap2", title: "ملخص A2 في سطر", text: "Akkusativ للفاعل التاني المباشر، Dativ للي بيحصل له، منفصلة آخر الجملة، وPerfekt بفعل مساعد + Partizip." }
    ],
    exercises: [
      { id: "da2-5-e1", type: "mcq", tag: "recap2", q: "Ich sehe ____ Mann jeden Tag.", options: ["der", "den", "dem", "des"], answer: 1, why: "مفعول مباشر مذكر → den." },
      { id: "da2-5-e2", type: "mcq", tag: "recap2", q: "Ich helfe ____ Frau jeden Tag.", options: ["die", "der", "den", "dem"], answer: 1, why: "helfen + Dativ مؤنث → der." },
      { id: "da2-5-e3", type: "mcq", tag: "recap2", q: "Ich stehe um sechs Uhr ____ .", options: ["auf", "an", "aus", "ein"], answer: 0, why: "aufstehen." },
      { id: "da2-5-e4", type: "mcq", tag: "recap2", q: "Wir ____ nach Kairo gefahren.", options: ["haben", "sind", "hat", "waren"], answer: 1, why: "fahren بـ sein." },
      { id: "da2-5-e5", type: "mcq", tag: "recap2", q: "Er hat einen Kaffee ____ .", options: ["getrinkt", "getrunken", "trinken", "getranken"], answer: 1, why: "trinken → getrunken." },
      { id: "da2-5-e6", type: "mcq", tag: "recap2", q: "Das Geschenk ist für ____ Vater.", options: ["der", "den", "dem", "des"], answer: 1, why: "für + Akkusativ." },
      { id: "da2-5-w1", type: "write", tag: "recap2", q: "اكمّل: Ich fahre mit ____ Bus. (der)", accept: ["dem"], hint: "mit + Dativ", why: "mit dem Bus." },
      { id: "da2-5-w2", type: "write", tag: "recap2", q: "اكمّل: Ich habe viel ____ . (arbeiten، Partizip)", accept: ["gearbeitet"], hint: "ge- + arbeit + et", why: "gearbeitet." },
      { id: "da2-5-w3", type: "write", tag: "recap2", q: "اكتب «قعدت في البيت» (bleiben، ich)", accept: ["ich bin zu hause geblieben", "ich bin geblieben"], hint: "bleiben بـ sein", why: "Ich bin zu Hause geblieben." }
    ],
    harder: [
      { id: "da2-5-h1", type: "mcq", tag: "recap2", q: "أي جملة تعدّها صح؟", options: ["Ich habe dem Kind geholfen", "Ich habe den Kind geholfen", "Ich habe das Kind geholfen", "Ich habe der Kind geholfen"], answer: 0, why: "helfen + Dativ، و Kind محايد → dem." },
      { id: "da2-5-h2", type: "mcq", tag: "recap2", q: "فين الجملة الغلط؟", options: ["Ich bin früh aufgestanden", "Ich habe einen Film gesehen", "Ich bin mit dem Bus gefahren", "Ich habe nach Berlin gefahren"], answer: 3, why: "fahren فعل حركة → sein مش haben." },
      { id: "da2-5-h3", type: "write", tag: "recap2", q: "اكمّل: Er gibt ____ Kindern die Bücher. (die)", accept: ["den"], hint: "جمع Dativ", why: "den Kindern." }
    ]
  });

  L.push({
    id: "db1-1", level: "B1", title: "الماضي البسيط: Präteritum", sub: "ich war — ich hatte — ich ging", minutes: 15, basics: true,
    goals: ["تفرّق بين Präteritum و Perfekt", "تصرف أشهر أفعال الـ Präteritum", "تحكي وتكتب بالماضي الصح"],
    sections: [
      { h: "الفرق عن Perfekt", p: "الاتنين ماضي، بس الاستخدام مختلف: <b>Perfekt</b> في الكلام اليومي، و <b>Präteritum</b> في الكتابة والأخبار والحكايات. يعني في الشارع هتسمع «Ich habe gestern gearbeitet»، وفي الجورنال هتقرأ «Er arbeitete gestern»." },
      { h: "الأفعال الضعيفة", p: "بنضيف <b>-te</b> للأصل: machen → <b>machte</b>، kaufen → <b>kaufte</b>، arbeiten → <b>arbeitete</b>. وبعدها نهايات: ich -، du -st، er -، wir -n، ihr -t، sie -n. <b>Ich machte, du machtest, er machte, wir machten</b>." },
      { h: "الأفعال القوية", p: "بتغيّر الحرف الداخلي ومابتدّيش -te: gehen → <b>ging</b>، sehen → <b>sah</b>، kommen → <b>kam</b>، finden → <b>fand</b>، geben → <b>gab</b>، schreiben → <b>schrieb</b>، fahren → <b>fuhr</b>." },
      { h: "الأهم: sein و haben و Modalverben", p: "التلاتة دول بتستعمل Präteritum حتى في الكلام اليومي، مش Perfekt: <b>war</b> (كان)، <b>hatte</b> (كان عنده)، <b>konnte</b>، <b>musste</b>، <b>wollte</b>، <b>durfte</b>، <b>sollte</b>. مبنقولش «ich habe gewesen» في الكلام العادي." },
      { h: "إزاي تختار", p: "قاعدة عملية: في الكلام استخدم Perfekt، ما عدا war و hatte و modal verbs. وفي الكتابة والقصص استخدم Präteritum. لو مش متأكد في الكلام، Perfekt هو الآمن.", note: "كل الأفعال في النفي والحكايات في B1 بتختلط، فخليك مركز على war/hatte/konnte لأنهم الأكثر استخدامًا." }
    ],
    examples: [
      { en: "Ich war gestern zu Hause.", ar: "كنت في البيت امبارح." },
      { en: "Er hatte keine Zeit.", ar: "مكنش عنده وقت." },
      { en: "Wir konnten nicht kommen.", ar: "مقدرناش نيجي." },
      { en: "Sie ging früh ins Bett.", ar: "هي نامت بدري." },
      { en: "Ich machte die Tür auf.", ar: "فتحت الباب." },
      { en: "Es gab ein Problem.", ar: "كان فيه مشكلة." }
    ],
    simple: [
      { tag: "praet", title: "Präteritum في سطر", text: "الضعيف: -te. القوي: بيغيّر الحرف. و war/hatte/konnte بتستعمل في الكلام دايمًا." }
    ],
    exercises: [
      { id: "db1-1-e1", type: "mcq", tag: "praet", q: "Ich ____ gestern zu Hause.", options: ["war", "bin gewesen", "hatte", "wurde"], answer: 0, why: "sein في الـ Präteritum: war." },
      { id: "db1-1-e2", type: "mcq", tag: "praet", q: "Er ____ keine Zeit.", options: ["hatte", "hat gehabt", "war", "hat"], answer: 0, why: "haben في الـ Präteritum: hatte." },
      { id: "db1-1-e3", type: "mcq", tag: "praet", q: "Präteritum من machen (ich)؟", options: ["machte", "gemacht", "mache", "machte ge"], answer: 0, why: "الضعيف بياخد -te: machte." },
      { id: "db1-1-e4", type: "mcq", tag: "praet", q: "Präteritum من gehen (er)؟", options: ["gehte", "ging", "gegangen", "gang"], answer: 1, why: "فعل قوي: ging." },
      { id: "db1-1-e5", type: "mcq", tag: "praet", q: "«مقدرناش نيجي» إزاي؟", options: ["Wir konnten nicht kommen", "Wir haben nicht gekonnt kommen", "Wir können nicht kommen", "Wir konnte nicht kommen"], answer: 0, why: "können في الـ Präteritum: konnten، والمصدر آخر الجملة." },
      { id: "db1-1-e6", type: "mcq", tag: "praet", q: "إمتى نستخدم Perfekt أكتر؟", options: ["في الجورنال", "في الكلام اليومي", "في القصص", "في الكتب"], answer: 1, why: "Perfekt هو ماضي الكلام اليومي." },
      { id: "db1-1-w1", type: "write", tag: "praet", q: "اكمّل: Wir ____ müde. (sein، Präteritum)", accept: ["waren"], hint: "sein مع wir", why: "wir waren." },
      { id: "db1-1-w2", type: "write", tag: "praet", q: "اكتب Präteritum من sehen (ich)", accept: ["sah"], hint: "فعل قوي", why: "ich sah." },
      { id: "db1-1-w3", type: "write", tag: "praet", q: "اكمّل: Sie ____ nicht kommen. (können، Präteritum)", accept: ["konnte", "konnten"], hint: "können في الماضي", why: "sie konnte / konnten." }
    ],
    harder: [
      { id: "db1-1-h1", type: "mcq", tag: "praet", q: "أي جملة طبيعية في الكلام اليومي؟", options: ["Ich bin gestern zu Hause gewesen", "Ich war gestern zu Hause", "Ich war gewesen zu Hause", "Ich habe zu Hause gewesen"], answer: 1, why: "sein بيتستخدم Präteritum حتى في الكلام." },
      { id: "db1-1-h2", type: "mcq", tag: "praet", q: "Präteritum من geben (er)؟", options: ["gebte", "gab", "gegeben", "gibte"], answer: 1, why: "geben → gab." },
      { id: "db1-1-h3", type: "write", tag: "praet", q: "اكمّل: Es ____ ein Problem. (geben، Präteritum)", accept: ["gab"], hint: "es gab", why: "Es gab ein Problem." }
    ]
  });
})();
