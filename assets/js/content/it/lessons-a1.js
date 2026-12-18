/* لغة كل يوم — الإيطالية، المستوى A1 (البدايات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});
  var L = (IT.lessons = IT.lessons || []);

  L.push({
    id: "ia1-1", level: "A1", title: "أصوات الإيطالي: الحروف المضاعفة و gli و gn", sub: "doppie — gli — gn — sc — c / g", minutes: 12, basics: true,
    goals: ["تنطق الحروف المضاعفة بطولها الصح", "تنطق gli و gn", "تعرف إمتى c و g بيتنطقوا ناعمين وإمتى خشنين"],
    sections: [
      { h: "ليه نبدأ بالصوت", p: "الإيطالي بيتكتب بحروف واضحة وقواعد نطق ثابتة، وده اللي بيخليه أسهل من الإنجليزي في القراءة. المشكلة الوحيدة للمصري هي <b>الحروف المضاعفة</b>: حرفين ورا بعض بيتنطقوا أطول، والفرق بينهم بيغيّر المعنى." },
      { h: "الحروف المضاعفة", p: "لما تلاقي حرفين زي <b>tt</b> أو <b>pp</b>، بتقف عليهم لحظة وتنطقهم أطول شوية. <b>pala</b> (كورة) ≠ <b>palla</b> (كورة قدم/بالونة)، و <b>casa</b> (بيت) ≠ <b>cassa</b> (كاشير). الفرق مش شكلي، ده بيغير الكلمة.", note: "جرّب تقول «كازا» وتوقف لحظة على الزاي، وبعدها «كاسّا» بضغط أقوى على السين. ده الفرق." },
      { h: "gli", p: "<b>gli</b> صوت مش موجود في العربي: قريب من «لي» بس اللسان بيلزق في سقف الحلق. زي <b>figlio</b> (ابن) و <b>maglia</b> (بلوفر) و <b>luglio</b> (يوليو). لو قلتها «ليو» الألمان والإيطالي هيفهموك، بس بلكنة." },
      { h: "gn", p: "<b>gn</b> = «ني» مدغومة، زي حرف ñ في الإسباني: <b>gnocchi</b>، <b>bagno</b> (حمام)، <b>signore</b> (سيد). اللسان بيلزق في الحنك والنون بتطلع من الأنف شوية." },
      { h: "sc و c و g", p: "<b>sc</b> قبل i أو e = «ش»: <b>scienza</b>، <b>pesce</b>. و <b>c</b> قبل i/e = «تش»: <b>ciao</b>، <b>cena</b>. و <b>c</b> قبل a/o/u = «ك»: <b>casa</b>. و <b>g</b> قبل i/e = «ج»: <b>gelato</b>، وقبل a/o/u = «ج» خشن زي «go» الإنجليزي: <b>gatto</b>.", list: ["ciao = تشاو", "casa = كازا", "gelato = جيلاتو", "gatto = جاتّو"] },
      { h: "الحروف المكسورة", p: "<b>h</b> في الإيطالي ساكتة دايمًا: <b>hotel</b> = أوتيل، <b>ho</b> = أو. و <b>z</b> بتتنطق «تس» أو «دز» حسب الكلمة: <b>pizza</b> = پيتسا، <b>zero</b> = دزيرو." }
    ],
    examples: [
      { en: "Ciao, mi chiamo Omar.", ar: "أهلاً، اسمي عمر." },
      { en: "Il mio figlio si chiama Ali.", ar: "ابني اسمه علي." },
      { en: "Vorrei un gelato, per favore.", ar: "عايز آيس كريم، لو سمحت." },
      { en: "La casa è grande.", ar: "البيت كبير." },
      { en: "Il bagno è a destra.", ar: "الحمام على اليمين." },
      { en: "Ho un pesce rosso.", ar: "عندي سمكة حمراء." }
    ],
    simple: [
      { tag: "doppie", title: "المضاعفة في سطر", text: "حرفين = وقفة وضغط. pala ≠ palla. من غير الضغط الكلمة بتتغير." },
      { tag: "gli", title: "gli و gn في سطر", text: "gli = لام في سقف الحلق، gn = نون مدغومة زي ñ." }
    ],
    exercises: [
      { id: "ia1-1-e1", type: "mcq", tag: "doppie", q: "إيه الفرق بين pala و palla؟", options: ["مفيش فرق", "palla فيها لام مضاعفة أطول", "pala فيها لام أطول", "الاتنين نفس الكلمة"], answer: 1, why: "palla فيها ll مضاعفة، والمعنى مختلف خالص." },
      { id: "ia1-1-e2", type: "mcq", tag: "gli", q: "كلمة figlio فيها صوت:", options: ["جليو عادي", "gli (لام في سقف الحلق)", "فيليو", "فيجليو"], answer: 1, why: "gli صوت خاص، مش لام عادية." },
      { id: "ia1-1-e3", type: "mcq", tag: "gn", q: "كلمة bagno بتتنطق إزاي؟", options: ["بانيو", "باجنو", "بانيو بنون مدغومة", "باكو"], answer: 2, why: "gn = نون مدغومة زي ñ." },
      { id: "ia1-1-e4", type: "mcq", tag: "letters", q: "ciao بتبدأ بصوت:", options: ["ك", "تش", "س", "ش"], answer: 1, why: "c قبل i = تش." },
      { id: "ia1-1-e5", type: "mcq", tag: "letters", q: "casa بتبدأ بصوت:", options: ["ك", "تش", "ش", "ج"], answer: 0, why: "c قبل a = ك." },
      { id: "ia1-1-e6", type: "mcq", tag: "letters", q: "gelato بتبدأ بصوت:", options: ["ج", "ج خشن زي go", "ك", "تش"], answer: 0, why: "g قبل e = ج." },
      { id: "ia1-1-w1", type: "write", tag: "letters", q: "اكتب الكلمة الإيطالية اللي معناها «بيت» (casa)", accept: ["casa", "la casa"], hint: "أربع حروف", why: "casa = بيت." },
      { id: "ia1-1-w2", type: "write", tag: "letters", q: "اكتب الكلمة الإيطالية اللي معناها «أهلاً» (ciao)", accept: ["ciao"], hint: "بتبدأ بتش", why: "ciao = أهلاً / سلام." },
      { id: "ia1-1-w3", type: "write", tag: "letters", q: "اكتب الكلمة الإيطالية اللي معناها «حمام» (bagno)", accept: ["bagno", "il bagno"], hint: "فيها gn", why: "bagno = حمام." }
    ],
    harder: [
      { id: "ia1-1-h1", type: "mcq", tag: "doppie", q: "أي كلمة فيها سين مضاعفة؟", options: ["casa", "cassa", "cena", "cosa"], answer: 1, why: "cassa فيها ss مضاعفة." },
      { id: "ia1-1-h2", type: "mcq", tag: "letters", q: "pesce فيها صوت:", options: ["سك", "ش", "ك", "تش"], answer: 1, why: "sc قبل e = ش: پيشّه." },
      { id: "ia1-1-h3", type: "write", tag: "letters", q: "اكتب الكلمة الإيطالية اللي معناها «ابن» (figlio)", accept: ["figlio", "il figlio"], hint: "فيها gli", why: "figlio = ابن." }
    ]
  });

  L.push({
    id: "ia1-2", level: "A1", title: "التحيات و tu / Lei", sub: "buongiorno — ciao — tu ولا Lei؟", minutes: 11, basics: true,
    goals: ["تسلّم وتعرّف بنفسك", "تفرّق بين tu و Lei", "تسأل سؤال بسيط وتفهم الجواب"],
    sections: [
      { h: "التحيات", p: "<b>Buongiorno</b> رسمية بالنهار، و <b>Buonasera</b> بعد المغرب، و <b>Ciao</b> بين الأصحاب (تحية ووداع في نفس الوقت). والوداع الرسمي <b>Arrivederci</b>." },
      { h: "tu ولا Lei؟", p: "<b>Lei</b> للغرباء والناس الأكبر والمدير (وبتاخد الفعل في صيغة هو/هي)، و <b>tu</b> للأصحاب والعيلة. زي الفرنسي والألماني بالظبط. و <b>Lei</b> بتتكتب بحرف كبير عشان تفرقها عن lei (هي).", list: ["مع الدكتور: Lei", "مع صاحبك: tu", "مع حد في نفس سنك أول مرة: Lei، ولو قالك diamoci del tu، وقتها tu"] },
      { h: "تعرّف بنفسك", p: "<b>Mi chiamo …</b> = اسمي، و <b>Sono …</b> = أنا (جنسية أو شغل)، و <b>Vengo dall'Egitto</b> = أنا من مصر. والرد المهذب: <b>Piacere</b> = تشرّفت." },
      { h: "السؤال عن الحال", p: "<b>Come sta?</b> رسمي، و <b>Come stai?</b> بين الأصحاب. والرد: <b>Bene, grazie</b> أو <b>Molto bene, e Lei?</b> — وردّ التحية بيمشي بنفس المستوى." },
      { h: "الشكر والاعتذار", p: "<b>Grazie</b> = شكرًا، و <b>Grazie mille</b> = شكرًا جزيلًا. والرد <b>Prego</b> (العفو، ونفس الكلمة معناها اتفضل). والاعتذار <b>Scusi</b> (رسمي) أو <b>Scusa</b> (بين الأصحاب)." },
      { h: "جمل بتنجدك", p: "<b>Parla inglese?</b> بتتكلم إنجليزي؟ و <b>Non capisco</b> أنا مش فاهم. و <b>Può ripetere, per favore?</b> ممكن تعيد؟ الجمل التلاتة دول بينقذوك في أول شهر." }
    ],
    examples: [
      { en: "Buongiorno, mi chiamo Karim.", ar: "صباح الخير، اسمي كريم." },
      { en: "Piacere, io sono Sofia.", ar: "تشرّفت، أنا صوفيا." },
      { en: "Come sta? — Bene, grazie.", ar: "إزيك؟ — بخير، شكرًا." },
      { en: "Ciao, come stai? — Bene, e tu?", ar: "أهلاً، إيه الأخبار؟ — تمام، وأنت؟" },
      { en: "Scusi, dov'è la stazione?", ar: "لو سمحت، فين المحطة؟" },
      { en: "Non capisco. Può ripetere?", ar: "أنا مش فاهم. ممكن تعيد؟" }
    ],
    simple: [
      { tag: "tu-lei", title: "tu و Lei في سطر", text: "Lei = احترام، والفعل بيبقى زي هو/هي. tu = قرب. ولو شاكك، استخدم Lei." },
      { tag: "intro", title: "تعريف النفس في سطر", text: "Mi chiamo + الاسم. Vengo da + البلد. Piacere." }
    ],
    exercises: [
      { id: "ia1-2-e1", type: "mcq", tag: "tu-lei", q: "بتقابل مدير الشركة أول مرة. تقوله إيه؟", options: ["Ciao, come stai?", "Buongiorno, come sta?", "Ehi, tutto bene?", "Ciao bello!"], answer: 1, why: "مع الرسمي: Buongiorno + Lei (sta)." },
      { id: "ia1-2-e2", type: "mcq", tag: "intro", q: "«اسمي كريم» إزاي؟", options: ["Sono Karim", "Mi chiamo Karim", "Ho Karim", "Io Karim"], answer: 1, why: "mi chiamo = اسمي." },
      { id: "ia1-2-e3", type: "mcq", tag: "greet", q: "إيه معنى «Buonasera»؟", options: ["صباح الخير", "مساء الخير", "تصبح على خير", "أهلاً"], answer: 1, why: "Buonasera للتحية بعد المغرب." },
      { id: "ia1-2-e4", type: "mcq", tag: "tu-lei", q: "صاحبك قالك «come stai?». ترد إزاي؟", options: ["Bene, e Lei?", "Bene, e tu?", "Come sta?", "Non capisco"], answer: 1, why: "هو قال بصيغة tu، فترد بـ tu." },
      { id: "ia1-2-e5", type: "mcq", tag: "polite", q: "واحد قالك grazie. ترد إيه؟", options: ["Prego", "Ciao", "Scusi", "Buongiorno"], answer: 0, why: "prego = العفو." },
      { id: "ia1-2-e6", type: "mcq", tag: "polite", q: "عايز تسأل حد في الشارع، تبدأ بإيه؟", options: ["Ehi!", "Scusi", "Grazie", "Ciao"], answer: 1, why: "Scusi هي المدخل المهذب." },
      { id: "ia1-2-w1", type: "write", tag: "greet", q: "اكتب كلمة «شكرًا» بالإيطالي", accept: ["grazie"], hint: "ستة حروف", why: "grazie = شكرًا." },
      { id: "ia1-2-w2", type: "write", tag: "intro", q: "اكتب «اسمي» بالإيطالي (أول كلمتين)", accept: ["mi chiamo"], hint: "Mi ch…", why: "mi chiamo." },
      { id: "ia1-2-w3", type: "write", tag: "polite", q: "اكتب كلمة «العفو / لو سمحت» (نفس الكلمة)", accept: ["prego"], hint: "خمس حروف", why: "prego." }
    ],
    harder: [
      { id: "ia1-2-h1", type: "mcq", tag: "tu-lei", q: "«diamoci del tu» معناها إيه؟", options: ["خلينا نتكلم رسمي", "خلينا نتكلم بـ tu", "ممكن أسألك؟", "ممكن نمشي؟"], answer: 1, why: "معناها نستخدم tu مع بعض." },
      { id: "ia1-2-h2", type: "mcq", tag: "greet", q: "إمتى تقول «Buonanotte»؟", options: ["الصبح", "بعد الغدا", "قبل النوم", "في الشغل"], answer: 2, why: "Buonanotte وداع قبل النوم بس." },
      { id: "ia1-2-h3", type: "write", tag: "intro", q: "اكتب «أنا من مصر» بالإيطالي", accept: ["vengo dall'egitto", "sono egiziano", "sono egiziana", "vengo dall egitto"], hint: "Vengo da…", why: "Vengo dall'Egitto / Sono egiziano." }
    ]
  });

  L.push({
    id: "ia1-3", level: "A1", title: "الجنس والجمع", sub: "-o / -a / -e — i / gli / le", minutes: 13, basics: true,
    goals: ["تعرف جنس الاسم من نهايته", "تعمل الجمع الصح", "تختار الأداة الصح للمفرد والجمع"],
    sections: [
      { h: "القاعدة الأساسية", p: "الأسماء اللي بتخلص بـ <b>-o</b> غالبًا مذكر: <b>libro</b>، <b>gatto</b>، <b>tavolo</b>. واللي بتخلص بـ <b>-a</b> غالبًا مؤنث: <b>casa</b>، <b>donna</b>، <b>pizza</b>. وفيه مجموعة بتخلص بـ <b>-e</b> وبتكون مذكر أو مؤنث، ودي محتاجة حفظ: <b>il fiore</b> (مذكر)، <b>la notte</b> (مؤنث)." },
      { h: "الجمع", p: "<b>-o → -i</b>: libro → libri. <b>-a → -e</b>: casa → case. <b>-e → -i</b>: fiore → fiori، notte → notti. لاحظ إن الجمع بياخد نفس النهاية (<b>-i</b>) للمذكر والمؤنث اللي خلصوا بـ -e." },
      { h: "الأدوات", p: "المفرد: <b>il</b> (مذكر عادي)، <b>lo</b> (مذكر قبل s+ساكن أو z أو gn)، <b>l'</b> (قبل حرف علة)، <b>la</b> (مؤنث)، <b>l'</b> (مؤنث قبل علة). والجمع: <b>i</b> (مذكر)، <b>gli</b> (مذكر قبل علة أو s+ساكن أو z)، <b>le</b> (مؤنث).", list: ["il libro → i libri", "lo studente → gli studenti", "la casa → le case", "l'amico → gli amici"] },
      { h: "أدوات النكرة", p: "<b>un</b> للمذكر، <b>una</b> للمؤنث، و <b>uno</b> للمذكر اللي بيبدأ بـ s+ساكن أو z (زي lo). وقبل حرف العلة المؤنث بتبقى <b>un'</b> بشرطة: un'amica." },
      { h: "شواذ مهمة", p: "فيه كلمات بتحافظ على شكلها: <b>il bar → i bar</b>، <b>il film → i film</b>. وكلمات بتخلص بـ -ca/-ga بتحتفظ بالـ h في الجمع عشان تفضل النطق خشن: <b>amica → amiche</b>، <b>amica → amiche</b> (مش amice).", note: "أي كلمة جديدة، اتعلمها بأداتها: «la casa» مش «casa». الأداة جزء من الكلمة." }
    ],
    examples: [
      { en: "Il libro è sul tavolo.", ar: "الكتاب على الترابيزة." },
      { en: "Le case sono grandi.", ar: "البيوت كبيرة." },
      { en: "Gli studenti sono in classe.", ar: "الطلبة في الفصل." },
      { en: "Ho una sorella e un fratello.", ar: "عندي أخت وأخ." },
      { en: "L'amico di Marco è simpatico.", ar: "صاحب ماركو لطيف." },
      { en: "Le amiche di Anna sono qui.", ar: "صحاب آنا هنا." }
    ],
    simple: [
      { tag: "genere", title: "الجنس في سطر", text: "-o مذكر غالبًا، -a مؤنث غالبًا، -e حسب الكلمة. والجمع: i / gli / le." },
      { tag: "plurale", title: "الجمع في سطر", text: "-o → -i، -a → -e، -e → -i. و -ca → -che للحفاظ على النطق." }
    ],
    exercises: [
      { id: "ia1-3-e1", type: "mcq", tag: "genere", q: "____ libro è nuovo.", options: ["Il", "La", "Lo", "Le"], answer: 0, why: "libro مذكر عادي → il." },
      { id: "ia1-3-e2", type: "mcq", tag: "genere", q: "____ studente è italiano.", options: ["Il", "Lo", "La", "L'"], answer: 1, why: "studente بيبدأ بـ st → lo." },
      { id: "ia1-3-e3", type: "mcq", tag: "plurale", q: "جمع «la casa» إيه؟", options: ["le case", "i case", "le casi", "gli case"], answer: 0, why: "casa → case، والأداة le." },
      { id: "ia1-3-e4", type: "mcq", tag: "plurale", q: "جمع «il libro» إيه؟", options: ["i libri", "gli libri", "le libri", "i libro"], answer: 0, why: "libro → libri، والأداة i." },
      { id: "ia1-3-e5", type: "mcq", tag: "plurale", q: "جمع «l'amico» إيه؟", options: ["gli amici", "i amici", "le amiche", "gli amichi"], answer: 0, why: "أداة الجمع المذكر قبل العلة gli: gli amici." },
      { id: "ia1-3-e6", type: "mcq", tag: "plurale", q: "جمع «l'amica» إيه؟", options: ["le amiche", "gli amici", "le amice", "i amiche"], answer: 0, why: "amica → amiche (بحفاظ على الصوت)، والأداة le." },
      { id: "ia1-3-w1", type: "write", tag: "genere", q: "اكتب «البيت» بالأداة (casa)", accept: ["la casa"], hint: "casa مؤنث", why: "la casa." },
      { id: "ia1-3-w2", type: "write", tag: "plurale", q: "اكتب جمع «il gatto» بالأداة", accept: ["i gatti"], hint: "-o → -i", why: "i gatti." },
      { id: "ia1-3-w3", type: "write", tag: "genere", q: "اكتب «صاحب» (مذكر) بالأداة النكرة", accept: ["un amico", "un'amica"], hint: "قبل العلة", why: "un amico (مذكر)، un'amica (مؤنث)." }
    ],
    harder: [
      { id: "ia1-3-h1", type: "mcq", tag: "genere", q: "أي كلمة مؤنثة؟", options: ["il fiore", "la notte", "il pane", "il colore"], answer: 1, why: "notte مؤنث رغم إنها بتخلص بـ -e." },
      { id: "ia1-3-h2", type: "mcq", tag: "plurale", q: "جمع «il film» إيه؟", options: ["i filmi", "i film", "gli films", "le film"], answer: 1, why: "الكلمات الأجنبية بتفضل زي ما هي: i film." },
      { id: "ia1-3-h3", type: "write", tag: "plurale", q: "اكتب جمع «la città» بالأداة", accept: ["le città", "le citta"], hint: "الكلمات المنتهية بحرف مشدد مابتتغيرش", why: "le città." }
    ]
  });

  L.push({
    id: "ia1-4", level: "A1", title: "essere و avere والضمائر", sub: "sono / ho — والفاعل اللي بيتشال", minutes: 13, basics: true,
    goals: ["تصرف essere و avere", "تعرف إن الإيطالي بيسقط ضمير الفاعل", "تبني جملة ونفي وسؤال"],
    sections: [
      { h: "essere", p: "<b>io sono</b>، <b>tu sei</b>، <b>lui/lei è</b>، <b>noi siamo</b>، <b>voi siete</b>، <b>loro sono</b>. للتعريف والصفة والمكان: <b>Sono egiziano</b>، <b>È a casa</b>." },
      { h: "avere", p: "<b>io ho</b>، <b>tu hai</b>، <b>lui/lei ha</b>، <b>noi abbiamo</b>، <b>voi avete</b>، <b>loro hanno</b>. للملكية والسن: <b>Ho una macchina</b>، <b>Ho venticinque anni</b> — السن في الإيطالي بـ avere." },
      { h: "الفاعل بيتشال", p: "أهم فرق بين الإيطالي والإنجليزي والألماني: <b>مش لازم تقول الضمير</b>، لأن نهاية الفعل بتقول مين الفاعل. <b>Sono egiziano</b> كافية، مش لازم «Io sono egiziano». الضمير بيتقال للتأكيد أو المقارنة بس: <b>Io sono egiziano, lui è italiano</b>.", note: "لو قلت الضمير دايمًا، الكلام هيبان تقيل ومترجم. سيب الفعل يتكلم." },
      { h: "النفي", p: "النفي بسيط جدًا: <b>non</b> قبل الفعل. <b>Non sono stanco</b>، <b>Non ho tempo</b>. مفيش حاجة تانية، ومفيش فعل مساعد." },
      { h: "السؤال", p: "السؤال بنفس ترتيب الجملة، والفرق في النبرة أو علامة الاستفهام: <b>Sei italiano?</b> — مفيش قلب للفعل زي الإنجليزي. ولو عايز تسأل بأداة: <b>Dove abiti?</b>، <b>Come ti chiami?</b>، <b>Quanti anni hai?</b>" }
    ],
    examples: [
      { en: "Sono studente e ho ventidue anni.", ar: "أنا طالب وعندي ٢٢ سنة." },
      { en: "Lei è a casa.", ar: "هي في البيت." },
      { en: "Abbiamo due fratelli.", ar: "احنا عندنا أخين." },
      { en: "Non sono stanco.", ar: "أنا مش تعبان." },
      { en: "Hai tempo? — Sì, ho tempo.", ar: "عندك وقت؟ — أيوه، عندي وقت." },
      { en: "Dove abiti?", ar: "أنت ساكن فين؟" }
    ],
    simple: [
      { tag: "essere", title: "essere و avere في سطر", text: "sono/sei/è/siamo/siete/sono — ho/hai/ha/abbiamo/avete/hanno. والسن بـ avere." },
      { tag: "soggetto", title: "الفاعل في سطر", text: "نهاية الفعل بتقول مين الفاعل، فالضمير بيتشال. Sono italiano كافية." }
    ],
    exercises: [
      { id: "ia1-4-e1", type: "mcq", tag: "essere", q: "____ egiziano.", options: ["Sono", "Sei", "È", "Siamo"], answer: 0, why: "المتكلم: sono." },
      { id: "ia1-4-e2", type: "mcq", tag: "avere", q: "Lui ____ due fratelli.", options: ["ha", "ho", "hai", "hanno"], answer: 0, why: "lui ha." },
      { id: "ia1-4-e3", type: "mcq", tag: "soggetto", q: "أي جملة أكتر طبيعية في الإيطالي؟", options: ["Io sono italiano", "Sono italiano", "Io italiano sono", "Sono io italiano"], answer: 1, why: "الضمير بيتشال لأن الفعل بيقول الفاعل." },
      { id: "ia1-4-e4", type: "mcq", tag: "avere", q: "«عندي ٢٠ سنة» إزاي؟", options: ["Sono 20 anni", "Ho 20 anni", "Mi sono 20 anni", "Sono 20 anni vecchio"], answer: 1, why: "السن بـ avere: ho 20 anni." },
      { id: "ia1-4-e5", type: "mcq", tag: "negazione", q: "«أنا مش تعبان» إزاي؟", options: ["Non sono stanco", "Sono non stanco", "Non stanco sono", "Sono stanco non"], answer: 0, why: "non قبل الفعل." },
      { id: "ia1-4-e6", type: "mcq", tag: "domanda", q: "«إنت ساكن فين؟» إزاي؟", options: ["Dove abiti?", "Abiti dove?", "Dove tu abiti?", "Tu dove?"], answer: 0, why: "أداة الاستفهام + الفعل، من غير ضمير." },
      { id: "ia1-4-w1", type: "write", tag: "essere", q: "اكمّل: ____ italiani. (احنا)", accept: ["siamo"], hint: "essere مع noi", why: "siamo italiani." },
      { id: "ia1-4-w2", type: "write", tag: "avere", q: "اكمّل: ____ tempo? (أنت)", accept: ["hai"], hint: "avere مع tu", why: "hai tempo؟" },
      { id: "ia1-4-w3", type: "write", tag: "negazione", q: "اكتب «معنديش وقت»", accept: ["non ho tempo"], hint: "non + ho", why: "Non ho tempo." }
    ],
    harder: [
      { id: "ia1-4-h1", type: "mcq", tag: "soggetto", q: "إمتى نقول الضمير؟", options: ["دايمًا", "أبدًا", "للتأكيد أو المقارنة", "في الأسئلة بس"], answer: 2, why: "الضمير للتأكيد: Io sono egiziano, lui è italiano." },
      { id: "ia1-4-h2", type: "mcq", tag: "essere", q: "Voi ____ molto gentili.", options: ["siete", "siamo", "sono", "sei"], answer: 0, why: "voi siete." },
      { id: "ia1-4-h3", type: "write", tag: "avere", q: "اكمّل: Loro ____ una casa grande.", accept: ["hanno"], hint: "avere مع loro", why: "loro hanno." }
    ]
  });

  L.push({
    id: "ia1-5", level: "A1", kind: "review", title: "مراجعة A1", sub: "أصوات وأدوات وفعلين أساسيين", minutes: 15, basics: false,
    goals: ["تتأكد إن الأصوات والأدوات والفعلين راسخين", "تكتشف نقطة ضعف واحدة", "تعدّي المراجعة عشان تفتح A2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الأصوات (المضاعفة و gli و gn)، التحيات و tu/Lei، الجنس والجمع والأدوات، و essere/avere مع إسقاط الضمير." },
      { h: "أكتر تلات غلطات", p: "الأولى: نسيان الحرف المضاعف (pala ≠ palla). التانية: استخدام أداة غلط للاسم. التالتة: تكرار الضمير في كل جملة، وده بيخلي الكلام مترجم مش إيطالي.", list: ["doppie بتغيّر المعنى", "اتعلم الاسم بأداته", "سيب الفعل يقول الفاعل"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ أو أكتر بتفتح A2، والأسئلة الغلط بترجعلك في صفحة المراجعة." }
    ],
    examples: [
      { en: "Buongiorno, mi chiamo Nour e sono egiziana.", ar: "صباح الخير، اسمي نور وأنا مصرية." },
      { en: "Le case sono grandi.", ar: "البيوت كبيرة." },
      { en: "Non ho tempo oggi.", ar: "معنديش وقت النهاردة." }
    ],
    simple: [
      { tag: "recap", title: "ملخص A1 في سطر", text: "أصوات، أدوات il/lo/la، essere و avere، والفاعل بيتشال." }
    ],
    exercises: [
      { id: "ia1-5-e1", type: "mcq", tag: "recap", q: "أي كلمة فيها لام مضاعفة؟", options: ["pala", "palla", "casa", "gatto"], answer: 1, why: "palla فيها ll." },
      { id: "ia1-5-e2", type: "mcq", tag: "recap", q: "____ casa è grande.", options: ["Il", "La", "Lo", "Gli"], answer: 1, why: "casa مؤنث → la." },
      { id: "ia1-5-e3", type: "mcq", tag: "recap", q: "أول مرة تقابل المدير، بتقول إيه؟", options: ["Ciao, come stai?", "Buongiorno, come sta?", "Ehi tu", "Tutto bene?"], answer: 1, why: "Lei + Buongiorno." },
      { id: "ia1-5-e4", type: "mcq", tag: "recap", q: "____ venticinque anni.", options: ["Sono", "Ho", "È", "Ha"], answer: 1, why: "السن بـ avere." },
      { id: "ia1-5-e5", type: "mcq", tag: "recap", q: "«أنا مش إيطالي» إزاي؟", options: ["Non sono italiano", "Sono non italiano", "Non italiano sono", "Sono italiano non"], answer: 0, why: "non قبل الفعل." },
      { id: "ia1-5-e6", type: "mcq", tag: "recap", q: "«البيوت» بالإيطالي إيه؟", options: ["le case", "i case", "le casi", "gli case"], answer: 0, why: "casa → case، والأداة le." },
      { id: "ia1-5-w1", type: "write", tag: "recap", q: "اكتب «شكرًا» بالإيطالي", accept: ["grazie"], hint: "ستة حروف", why: "grazie." },
      { id: "ia1-5-w2", type: "write", tag: "recap", q: "اكمّل: ____ studenti. (احنا)", accept: ["siamo"], hint: "essere مع noi", why: "siamo studenti." },
      { id: "ia1-5-w3", type: "write", tag: "recap", q: "اكتب «الكتاب» بالأداة", accept: ["il libro"], hint: "libro مذكر", why: "il libro." }
    ],
    harder: [
      { id: "ia1-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة؟", options: ["Sono a casa", "Ho fame", "Sono fame", "Non ho fame"], answer: 2, why: "الجوع بـ avere: ho fame." },
      { id: "ia1-5-h2", type: "mcq", tag: "recap", q: "أداة «studente» إيه؟", options: ["il", "lo", "la", "l'"], answer: 1, why: "st → lo studente." },
      { id: "ia1-5-h3", type: "write", tag: "recap", q: "اكتب «عندي سؤال» (domanda مؤنث)", accept: ["ho una domanda"], hint: "una", why: "Ho una domanda." }
    ]
  });
})();
