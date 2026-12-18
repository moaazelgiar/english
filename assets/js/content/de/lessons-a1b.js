/* لغة كل يوم — الألمانية، A1 (تكملة) وبداية A2 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});
  var L = (DE.lessons = DE.lessons || []);

  L.push({
    id: "da1-4", level: "A1", title: "sein و haben وترتيب الجملة", sub: "الفعل في المكان التاني — دايمًا", minutes: 13, basics: true,
    goals: ["تصرف sein و haben", "تعرف قاعدة الفعل في المكان التاني", "تبني جملة صح مهما بدأت بإيه"],
    sections: [
      { h: "sein: الفعل الأهم", p: "<b>ich bin</b>، <b>du bist</b>، <b>er/sie/es ist</b>، <b>wir sind</b>، <b>ihr seid</b>، <b>sie/Sie sind</b>. بيستخدم للتعريف بالنفس والصفة والمكان: <b>Ich bin Ägypter</b>، <b>Er ist müde</b>، <b>Wir sind hier</b>." },
      { h: "haben", p: "<b>ich habe</b>، <b>du hast</b>، <b>er/sie/es hat</b>، <b>wir haben</b>، <b>ihr habt</b>، <b>sie/Sie haben</b>. للملكية والسن: <b>Ich habe ein Auto</b>، <b>Ich habe 25 Jahre</b> — السن في الألماني بـ haben مش sein، عكس العربي اللي بيقول «عندي ٢٥ سنة»." },
      { h: "قاعدة الفعل التاني", p: "أهم قاعدة في الألماني: <b>الفعل المصرف بيقف في المكان التاني دايمًا</b> في الجملة الخبرية. لو بدأت بالزمن، الفاعل بييجي بعده: <b>Ich fahre heute nach Kairo</b> أو <b>Heute fahre ich nach Kairo</b>. الفعل فضل تاني في الحالتين.", note: "الغلطة الشائعة: «Heute ich fahre» — الفعل بقى تالت، وده ممنوع في الألماني." },
      { h: "السؤال والنفي", p: "السؤال بأداة استفهام: الأداة أول، والفعل تاني، والفاعل تالت: <b>Wo wohnst du?</b>. والسؤال اللي إجابته أيوه/لأ: الفعل في الأول: <b>Wohnst du in Kairo?</b>. والنفي <b>nicht</b> بتروح آخر الجملة أو قبل الصفة: <b>Ich verstehe das nicht</b>." },
      { h: "الضمائر", p: "<b>ich, du, er, sie, es, wir, ihr, sie, Sie</b>. لاحظ إن <b>sie</b> معناها «هي» أو «هم» حسب الفعل: <b>sie ist</b> (هي) و <b>sie sind</b> (هم). و <b>ihr</b> للجمع المخاطب، زي «أنتم»." }
    ],
    examples: [
      { en: "Ich bin Student und ich habe 22 Jahre.", ar: "أنا طالب وعندي ٢٢ سنة." },
      { en: "Heute fahre ich nach Alexandria.", ar: "النهاردة بسافر إسكندرية." },
      { en: "Wo wohnst du?", ar: "أنت ساكن فين؟" },
      { en: "Wir sind nicht müde.", ar: "احنا مش تعبانين." },
      { en: "Hast du Zeit?", ar: "عندك وقت؟" },
      { en: "Sie sind aus Deutschland.", ar: "هم من ألمانيا." }
    ],
    simple: [
      { tag: "sein", title: "sein و haben في سطر", text: "bin/bist/ist/sind/seid/sind — habe/hast/hat/haben/habt/haben. والسن بـ haben." },
      { tag: "wortstellung", title: "ترتيب الجملة في سطر", text: "الفعل تاني دايمًا. لو بدأت بالزمن، الفاعل بييجي بعد الفعل." }
    ],
    exercises: [
      { id: "da1-4-e1", type: "mcq", tag: "sein", q: "Ich ____ Ägypter.", options: ["bin", "bist", "ist", "sind"], answer: 0, why: "ich bin." },
      { id: "da1-4-e2", type: "mcq", tag: "haben", q: "Er ____ zwei Brüder.", options: ["habe", "hast", "hat", "haben"], answer: 2, why: "er hat." },
      { id: "da1-4-e3", type: "mcq", tag: "wortstellung", q: "أي جملة صح؟", options: ["Heute ich gehe ins Kino", "Heute gehe ich ins Kino", "Ich heute gehe ins Kino", "Gehe heute ich ins Kino"], answer: 1, why: "الفعل تاني: Heute gehe ich…" },
      { id: "da1-4-e4", type: "mcq", tag: "haben", q: "«عندي ٢٠ سنة» إزاي؟", options: ["Ich bin 20 Jahre", "Ich habe 20 Jahre", "Mir ist 20 Jahre", "Ich 20 Jahre habe"], answer: 1, why: "السن بـ haben: ich habe 20 Jahre (أو ich bin 20 Jahre alt)." },
      { id: "da1-4-e5", type: "mcq", tag: "frage", q: "«إنت ساكن فين؟» إزاي؟", options: ["Wo du wohnst?", "Wo wohnst du?", "Wohnst wo du?", "Du wohnst wo?"], answer: 1, why: "أداة الاستفهام أول، والفعل تاني." },
      { id: "da1-4-e6", type: "mcq", tag: "negation", q: "«أنا مش فاهم ده» إزاي؟", options: ["Ich nicht verstehe das", "Ich verstehe das nicht", "Ich verstehe nicht das", "Nicht ich verstehe das"], answer: 1, why: "nicht بتروح آخر الجملة غالبًا." },
      { id: "da1-4-w1", type: "write", tag: "sein", q: "اكمّل: Wir ____ aus Ägypten.", accept: ["sind"], hint: "sein مع wir", why: "wir sind." },
      { id: "da1-4-w2", type: "write", tag: "haben", q: "اكمّل: ____ du Geschwister?", accept: ["hast"], hint: "haben مع du", why: "hast du…؟" },
      { id: "da1-4-w3", type: "write", tag: "wortstellung", q: "رتّب: (Zeit / ich / habe / keine) — اكتب الجملة كاملة", accept: ["ich habe keine zeit", "zeit habe ich keine"], hint: "الفعل تاني", why: "Ich habe keine Zeit. (أو Zeit habe ich keine.)" }
    ],
    harder: [
      { id: "da1-4-h1", type: "mcq", tag: "wortstellung", q: "أي جملة فيها غلطة؟", options: ["Morgen arbeite ich", "Ich arbeite morgen", "Morgen ich arbeite", "Arbeite ich morgen?"], answer: 2, why: "«Morgen ich arbeite» — الفعل بقى تالت." },
      { id: "da1-4-h2", type: "mcq", tag: "sein", q: "Ihr ____ sehr freundlich.", options: ["seid", "sind", "bist", "ist"], answer: 0, why: "ihr seid." },
      { id: "da1-4-h3", type: "write", tag: "wortstellung", q: "اكتب «بكرة بشتغل» (morgen + arbeiten + ich)", accept: ["morgen arbeite ich", "ich arbeite morgen"], hint: "الفعل تاني", why: "Morgen arbeite ich." }
    ]
  });

  L.push({
    id: "da1-5", level: "A1", kind: "review", title: "مراجعة A1", sub: "أصوات وأدوات وترتيب جملة", minutes: 15, basics: false,
    goals: ["تتأكد إن الأصوات والأدوات وترتيب الجملة راسخين", "تكتشف نقطة ضعف واحدة", "تعدّي المراجعة عشان تفتح A2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "تلات دروس: الأصوات (ch و sch و ei/ie و w/v)، التحيات و du/Sie، وأدوات التعريف والجمع، وبعدين sein و haben وترتيب الجملة. المراجعة دي بتختبر الأربعة مع بعض." },
      { h: "أكتر تلات غلطات", p: "الأولى: نطق ie زي ei. التانية: نسيان إن الفعل لازم يبقى تاني. التالتة: استخدام أداة غلط للاسم. لو عرفتهم، انت جاهز لـ A2.", list: ["ie = إي، ei = آي", "الفعل تاني دايمًا", "اتعلم الاسم بأداته"] }
    , { h: "إزاي تعدّي", p: "المراجعة فيها ٩ أسئلة أساسية و٣ أصعب. لو جبت ٨٠٪ أو أكتر، المستوى اللي بعده بيفتح لوحده، والأسئلة اللي غلطت فيها بترجعلك في صفحة المراجعة." },],
    examples: [
      { en: "Guten Tag, ich heiße Nour und ich komme aus Ägypten.", ar: "صباح الخير، اسمي نور وأنا من مصر." },
      { en: "Heute habe ich keine Zeit.", ar: "النهاردة معنديش وقت." },
      { en: "Die Kinder sind in der Schule.", ar: "الأطفال في المدرسة." }
    ],
    simple: [
      { tag: "recap", title: "ملخص A1 في سطر", text: "أصوات، أدوات der/die/das، sein و haben، والفعل في المكان التاني." }
    ],
    exercises: [
      { id: "da1-5-e1", type: "mcq", tag: "recap", q: "كلمة sie بتتنطق إزاي؟", options: ["ساي", "زي", "زيه", "سي"], answer: 1, why: "ie = إي طويلة، و s في الأول = ز: «زي»." },
      { id: "da1-5-e2", type: "mcq", tag: "recap", q: "____ Schule ist groß.", options: ["Der", "Die", "Das", "Den"], answer: 1, why: "Schule مؤنث → die." },
      { id: "da1-5-e3", type: "mcq", tag: "recap", q: "أول مرة تقابل المدير، بتقول إيه؟", options: ["Hallo, wie geht's?", "Guten Tag, wie geht es Ihnen?", "Na, du?", "Hi!"], answer: 1, why: "Sie + Guten Tag مع الرسمي." },
      { id: "da1-5-e4", type: "mcq", tag: "recap", q: "Ich ____ 25 Jahre alt.", options: ["bin", "habe", "ist", "hat"], answer: 0, why: "مع alt بنستخدم sein: ich bin 25 Jahre alt." },
      { id: "da1-5-e5", type: "mcq", tag: "recap", q: "أي جملة من دول صح؟", options: ["Heute ich lerne Deutsch", "Heute lerne ich Deutsch", "Ich heute lerne Deutsch", "Lerne heute ich Deutsch"], answer: 1, why: "الفعل تاني." },
      { id: "da1-5-e6", type: "mcq", tag: "recap", q: "«الأطفال» بالألماني إيه؟", options: ["die Kinder", "die Kinds", "die Kinde", "die Kindern"], answer: 0, why: "das Kind → die Kinder." },
      { id: "da1-5-w1", type: "write", tag: "recap", q: "اكتب «شكرًا» بالألماني", accept: ["danke"], hint: "خمس حروف", why: "danke." },
      { id: "da1-5-w2", type: "write", tag: "recap", q: "اكمّل: Wir ____ Studenten.", accept: ["sind"], hint: "sein مع wir", why: "wir sind." },
      { id: "da1-5-w3", type: "write", tag: "recap", q: "اكتب «الكتاب» بالأداة", accept: ["das buch"], hint: "Buch محايد", why: "das Buch." }
    ],
    harder: [
      { id: "da1-5-h1", type: "mcq", tag: "recap", q: "أي كلمة فيها ch غليظة؟", options: ["ich", "nicht", "Buch", "Milch"], answer: 2, why: "بعد u بتطلع غليظة." },
      { id: "da1-5-h2", type: "mcq", tag: "recap", q: "أي جملة فيها الغلط؟", options: ["Morgen fahre ich nach Berlin", "Ich fahre morgen nach Berlin", "Morgen ich fahre nach Berlin", "Fahre ich morgen nach Berlin?"], answer: 2, why: "الفعل لازم يبقى تاني." },
      { id: "da1-5-h3", type: "write", tag: "recap", q: "اكتب «عندي سؤال» (Frage مؤنث)", accept: ["ich habe eine frage"], hint: "eine", why: "Ich habe eine Frage." }
    ]
  });

  L.push({
    id: "da2-1", level: "A2", title: "حالة النصب: Akkusativ", sub: "der → den — ein → einen", minutes: 14, basics: true,
    goals: ["تعرف إمتى الاسم بيبقى في حالة النصب", "تغيّر الأداة صح", "تفرّق بين الفاعل والمفعول في الجملة"],
    sections: [
      { h: "الفكرة", p: "الألماني بيغيّر شكل الأداة حسب وظيفة الاسم في الجملة. الفاعل (اللي بيعمل الفعل) في حالة <b>Nominativ</b>، والمفعول به (اللي بيحصل عليه الفعل) في حالة <b>Akkusativ</b>. <b>Der Mann kauft den Apfel</b> — الراجل بيشتري التفاحة." },
      { h: "اللي بيتغير", p: "في النصب المذكر بس هو اللي بيتغير: <b>der → den</b>، و <b>ein → einen</b>. المؤنث والحياد والجمع مش بيتغيروا خالص: die Frau → die Frau، das Buch → das Buch، die Kinder → die Kinder.", list: ["der Mann → den Mann", "ein Mann → einen Mann", "die Frau → die Frau", "das Kind → das Kind"] },
      { h: "أفعال النصب", p: "أفعال كتير بتاخد مفعول مباشر: haben، kaufen، sehen، lesen، essen، trinken، brauchen، suchen، finden، mögen. <b>Ich sehe den Mann</b>، <b>Ich brauche einen Stift</b>." },
      { h: "حروف جر بالنصب", p: "فيه حروف جر بتفرض النصب دايمًا: <b>durch</b> (عن طريق)، <b>für</b> (عشان)، <b>gegen</b> (ضد)، <b>ohne</b> (من غير)، <b>um</b> (حول). <b>Das ist für den Vater</b>، <b>Ich komme ohne meinen Bruder</b>." },
      { h: "ضمائر النصب", p: "<b>mich, dich, ihn, sie, es, uns, euch, sie/Sie</b>. <b>Ich sehe ihn</b> = أنا شايفه. <b>Kennst du sie?</b> = تعرفها؟ لاحظ إن <b>sie</b> في النصب ممكن تكون «هي» أو «هم» حسب السياق." }
    ],
    examples: [
      { en: "Ich kaufe den Apfel.", ar: "بشتري التفاحة." },
      { en: "Er liest ein Buch.", ar: "هو بيقرأ كتاب." },
      { en: "Wir sehen die Kinder.", ar: "احنا شايفين الأطفال." },
      { en: "Das Geschenk ist für meinen Bruder.", ar: "الهدية لأخويا." },
      { en: "Ich brauche einen Stift.", ar: "محتاج قلم." },
      { en: "Kennst du ihn?", ar: "تعرفه؟" }
    ],
    simple: [
      { tag: "akk", title: "النصب في سطر", text: "المذكر بس بيتغير: der → den، ein → einen. والباقي زي ما هو." }
    ],
    exercises: [
      { id: "da2-1-e1", type: "mcq", tag: "akk", q: "Ich sehe ____ Mann.", options: ["der", "den", "dem", "des"], answer: 1, why: "المفعول به مذكر → den." },
      { id: "da2-1-e2", type: "mcq", tag: "akk", q: "Ich brauche ____ Stift.", options: ["ein", "einen", "einem", "eines"], answer: 1, why: "Stift مذكر في النصب → einen." },
      { id: "da2-1-e3", type: "mcq", tag: "akk", q: "Wir kaufen ____ Buch.", options: ["ein", "einen", "eine", "einem"], answer: 0, why: "Buch محايد، والنصب مش بيغيّره: ein Buch." },
      { id: "da2-1-e4", type: "mcq", tag: "akk", q: "Das ist für ____ Vater.", options: ["der", "den", "dem", "des"], answer: 1, why: "für بتاخد Akkusativ: für den Vater." },
      { id: "da2-1-e5", type: "mcq", tag: "pronomen", q: "«أنا شايفه» إزاي؟", options: ["Ich sehe er", "Ich sehe ihn", "Ich sehe ihm", "Ich ihn sehe"], answer: 1, why: "ضمير النصب للمذكر هو ihn." },
      { id: "da2-1-e6", type: "mcq", tag: "akk", q: "Er liest ____ Zeitung.", options: ["der", "die", "den", "dem"], answer: 1, why: "Zeitung مؤنث، والنصب مش بيغيّرها: die Zeitung." },
      { id: "da2-1-w1", type: "write", tag: "akk", q: "اكمّل: Ich trinke ____ Kaffee. (der)", accept: ["den"], hint: "Kaffee مذكر في النصب", why: "den Kaffee." },
      { id: "da2-1-w2", type: "write", tag: "akk", q: "اكمّل: Ich habe ____ Frage. (ein)", accept: ["eine"], hint: "Frage مؤنث", why: "eine Frage." },
      { id: "da2-1-w3", type: "write", tag: "akk", q: "اكمّل: Ich komme ohne ____ Bruder. (mein)", accept: ["meinen"], hint: "ohne + Akkusativ", why: "ohne meinen Bruder." }
    ],
    harder: [
      { id: "da2-1-h1", type: "mcq", tag: "akk", q: "أي جملة سليمة؟", options: ["Der Mann kauft den Auto", "Der Mann kauft das Auto", "Der Mann kauft dem Auto", "Der Mann kauft des Auto"], answer: 1, why: "Auto محايد، والنصب مش بيغيّره." },
      { id: "da2-1-h2", type: "mcq", tag: "akk", q: "Ich sehe ____ Kinder.", options: ["die", "den", "der", "dem"], answer: 0, why: "الجمع في النصب بيفضل die." },
      { id: "da2-1-h3", type: "write", tag: "akk", q: "اكمّل: Wir brauchen ____ Tisch. (ein)", accept: ["einen"], hint: "Tisch مذكر", why: "einen Tisch." }
    ]
  });

  L.push({
    id: "da2-2", level: "A2", title: "حالة الجر: Dativ", sub: "dem / der / dem / den", minutes: 14, basics: true,
    goals: ["تعرف إمتى الاسم بياخد Dativ", "تغيّر الأدوات في الحالات الأربعة", "تستخدم حروف الجر اللي بتفرض الجر"],
    sections: [
      { h: "الفكرة", p: "الـ Dativ هو حالة «اللي بيحصل له الفعل بشكل غير مباشر»: الشخص اللي بنيدي له، أو بنكلمه، أو بنروح عنده. <b>Ich gebe dem Mann das Buch</b> — بدي الكتاب للراجل. الكتاب مفعول مباشر (Akkusativ)، والراجل مفعول غير مباشر (Dativ)." },
      { h: "الأدوات", p: "المذكر <b>dem</b>، المؤنث <b>der</b>، المحايد <b>dem</b>، والجمع <b>den</b> + نون في آخر الاسم: <b>den Kindern</b>. والنكرة: <b>einem</b> (مذكر ومحايد) و <b>einer</b> (مؤنث).", list: ["der Mann → dem Mann", "die Frau → der Frau", "das Kind → dem Kind", "die Kinder → den Kindern"] },
      { h: "حروف جر بالجر", p: "المجموعة اللي لازم تحفظها: <b>aus</b> (من)، <b>bei</b> (عند)، <b>mit</b> (مع)، <b>nach</b> (بعد / إلى)، <b>seit</b> (منذ)، <b>von</b> (من)، <b>zu</b> (إلى). <b>mit dem Bus</b>، <b>nach der Arbeit</b>، <b>bei meiner Mutter</b>." },
      { h: "أفعال بالجر", p: "فيه أفعال بتاخد Dativ: helfen، danken، gehören، gefallen، passen، antworten. <b>Ich helfe dir</b>، <b>Das Buch gehört mir</b>، <b>Wie gefällt dir die Stadt?</b>" },
      { h: "ضمائر الجر", p: "<b>mir, dir, ihm, ihr, ihm, uns, euch, ihnen</b>. <b>Kannst du mir helfen?</b> = ممكن تساعدني؟ و <b>Wie geht es dir?</b> = إزيك؟ — دي أشهر جملة فيها Dativ في الألماني." }
    ],
    examples: [
      { en: "Ich fahre mit dem Bus.", ar: "بروح بالأتوبيس." },
      { en: "Nach der Arbeit gehe ich nach Hause.", ar: "بعد الشغل بروح البيت." },
      { en: "Ich helfe meinem Bruder.", ar: "بساعد أخويا." },
      { en: "Das Buch gehört der Lehrerin.", ar: "الكتاب بتاع المدرسة." },
      { en: "Wie geht es dir?", ar: "إزيك؟" },
      { en: "Ich wohne bei meinen Eltern.", ar: "ساكن عند والديّ." }
    ],
    simple: [
      { tag: "dat", title: "الجر في سطر", text: "dem / der / dem / den + ن. وحروف: aus, bei, mit, nach, seit, von, zu." }
    ],
    exercises: [
      { id: "da2-2-e1", type: "mcq", tag: "dat", q: "Ich fahre mit ____ Bus.", options: ["der", "dem", "den", "das"], answer: 1, why: "mit + Dativ، و Bus مذكر → dem." },
      { id: "da2-2-e2", type: "mcq", tag: "dat", q: "Ich helfe ____ Frau.", options: ["die", "der", "den", "dem"], answer: 1, why: "helfen + Dativ، و Frau مؤنث → der." },
      { id: "da2-2-e3", type: "mcq", tag: "dat", q: "Das Geschenk ist von ____ Kindern.", options: ["die", "den", "der", "dem"], answer: 1, why: "von + Dativ جمع → den Kindern." },
      { id: "da2-2-e4", type: "mcq", tag: "dat", q: "Nach ____ Arbeit gehe ich ins Kaffee.", options: ["die", "der", "den", "dem"], answer: 1, why: "nach + Dativ، و Arbeit مؤنث → der." },
      { id: "da2-2-e5", type: "mcq", tag: "pronomen", q: "«ممكن تساعدني؟» إزاي؟", options: ["Kannst du mich helfen?", "Kannst du mir helfen?", "Kannst du ich helfen?", "Kannst du mein helfen?"], answer: 1, why: "helfen + Dativ → mir." },
      { id: "da2-2-e6", type: "mcq", tag: "dat", q: "Wie geht es ____ ?", options: ["du", "dich", "dir", "dein"], answer: 2, why: "es geht + Dativ: wie geht es dir؟" },
      { id: "da2-2-w1", type: "write", tag: "dat", q: "اكمّل: Ich wohne bei ____ Eltern. (mein)", accept: ["meinen"], hint: "bei + Dativ جمع", why: "bei meinen Eltern." },
      { id: "da2-2-w2", type: "write", tag: "dat", q: "اكمّل: Ich fahre zu ____ Arzt. (der)", accept: ["dem"], hint: "zu + Dativ", why: "zu dem Arzt (أو zum Arzt)." },
      { id: "da2-2-w3", type: "write", tag: "dat", q: "اكمّل: Das Buch gehört ____ Lehrer. (der)", accept: ["dem"], hint: "gehören + Dativ", why: "dem Lehrer." }
    ],
    harder: [
      { id: "da2-2-h1", type: "mcq", tag: "dat", q: "أي جملة مافيهاش غلطة؟", options: ["Ich helfe den Mann", "Ich helfe dem Mann", "Ich helfe der Mann", "Ich helfe das Mann"], answer: 1, why: "helfen + Dativ مذكر → dem." },
      { id: "da2-2-h2", type: "mcq", tag: "dat", q: "Ich gebe ____ Kindern die Bücher.", options: ["die", "der", "den", "dem"], answer: 2, why: "جمع في Dativ → den + ن في الاسم." },
      { id: "da2-2-h3", type: "write", tag: "dat", q: "اكمّل: Kannst du ____ helfen? (ich)", accept: ["mir"], hint: "Dativ لـ ich", why: "mir." }
    ]
  });
})();
