/* لغة كل يوم — الفرنسية، المستوى A1 (البدايات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var L = (FR.lessons = FR.lessons || []);

  L.push({
    id: "fa1-1", level: "A1", title: "أصوات الفرنسي: الأنفية والحروف اللي مبتتنطقش", sub: "on / an / in — e muet — الحروف الأخيرة", minutes: 12, basics: true,
    goals: ["تنطق الأصوات الأنفية الأربعة من غير ما تقلبها نون عادية", "تعرف إمتى الحرف الأخير بيتنطق وإمتى بيتشال", "تقرأ كلمة فرنسية جديدة من غير ما تخمّن"],
    sections: [
      { h: "ليه نبدأ بالصوت؟", p: "الفرنسي بيتكتب بحروف كتير مش بتتنطق، وبيتنطق بأصوات مش موجودة في العربي. عشان كده الطالب بيكتب صح وبيتقال له «مش فاهمك». الدرس الأول مش قواعد، ده تدريب أذن: تعرف شكل الكلمة المكتوبة وإزاي بتطلع من البق." },
      { h: "الأصوات الأنفية", p: "أشهر أربعة أصوات في الفرنسي كلها خارجة من الأنف: <b>on</b> زي bon، و <b>an</b> زي grand، و <b>in</b> زي vin، و <b>un</b> زي brun. الغلط الشائع إننا نقول «بون» أو «ڤان» بنون واضحة في الآخر. الحقيقة إن الهوا بيخرج من الأنف والباقي مقفول: مفيش نون منفصلة في آخر الكلمة.", note: "جرّب تقول bon وأنت قافل مناخيرك. لو الصوت اتغير يبقى نطقتها صح من الأنف." },
      { h: "الحرف الأخير غالبًا ساكت", p: "قاعدة عملية تريحك: أغلب الحروف الساكنة في آخر الكلمة مبتتنطقش. <b>petit</b> بتتقال pəti، و <b>grand</b> بتتقال gran، و <b>vous</b> بتتقال vou. الاستثناءات بتيجي مع الحروف الستة في كلمة CaReFuL (c, r, f, l) وبعض الكلمات زي avec و sept.", list: ["petit → pəti (التاء ساكتة)", "grand → gran (الدال ساكتة)", "vous → vou (السين ساكتة)", "avec → avèk (الكاف بتتنطق، استثناء)"] },
      { h: "الـ e الميتة", p: "الـ e في آخر الكلمة أو في وسطها غالبًا مبتتنطقش خالص، وبس بتخلي الحرف اللي قبلها ينطق: <b>petite</b> بتتقال pətit، و <b>le</b> بتتقال بسرعة زي «لـ». وده اللي بيخلي الفرنسي يبان سريع ومتصل." },
      { h: "الـ liaison", p: "لو كلمة خلصت بحرف ساكن وكلمة بعدها بادئة بحرف علة، الحرف الساكن بيسدّ الفراغ وينطق: <b>vous avez</b> بتتقال vou-zavé، و <b>les amis</b> بتتقال lé-zami. دي مش قاعدة تحفظها، دي حاجة الأذن بتتعود عليها بالسمع." },
      { h: "الأكسان مش زينة", p: "الشرطة الصغيرة فوق الحرف بتغيّر النطق مش بس الشكل: <b>é</b> مقفولة زي «إيه»، و <b>è</b> مفتوحة زي «إه»، و <b>ê</b> أطول. كلمة <b>élève</b> فيها الاتنين ورا بعض: إيلېڤ." }
    ],
    examples: [
      { en: "Bonjour, comment allez-vous ?", ar: "صباح الخير، إزيك؟" },
      { en: "Je m'appelle Amélie.", ar: "اسمي أميلي." },
      { en: "Le petit garçon est grand.", ar: "الولد الصغير طويل." },
      { en: "Vous avez un vin blanc ?", ar: "عندكم نبيت أبيض؟" },
      { en: "Les amis sont à Paris.", ar: "الأصحاب في باريس." },
      { en: "Elle est très petite.", ar: "هي قصيرة جدًا." }
    ],
    simple: [
      { tag: "nasal", title: "الصوت الأنفي في سطر", text: "اقفل مناخيرك بإيدك وقول bon. لو حسّيت بضيق في الأنف، يبقى الصوت صح. لو النون طلعت عادية، لسه بتقولها غلط." },
      { tag: "silent", title: "الحرف الأخير في سطر", text: "شوف الكلمة: لو آخرها t, d, s, x, p — ارميها. لو آخرها c, r, f, l — انطقها." }
    ],
    exercises: [
      { id: "fa1-1-e1", type: "mcq", tag: "nasal", q: "كلمة bon بتتنطق إزاي؟", options: ["بون بنون واضحة", "بون بصوت خارج من الأنف", "بوني", "بان"], answer: 1, why: "on صوت أنفي واحد، مفيش نون منفصلة في الآخر." },
      { id: "fa1-1-e2", type: "mcq", tag: "silent", q: "كلمة petit بتتنطق إزاي؟", options: ["بيتيت", "پوتي", "پيتي", "بيتا"], answer: 1, why: "الـ t الأخيرة ساكتة، والـ e الأولى خفيفة: pəti." },
      { id: "fa1-1-e3", type: "mcq", tag: "silent", q: "أي كلمة الحرف الأخير فيها بيتنطق؟", options: ["grand", "vous", "avec", "petit"], answer: 2, why: "avec من استثناءات CaReFuL، الكاف بتتنطق." },
      { id: "fa1-1-e4", type: "mcq", tag: "liaison", q: "vous avez بتتنطق إزاي؟", options: ["ڤو أڤي", "ڤوزاڤي", "ڤوس أڤيز", "ڤوهافي"], answer: 1, why: "السين الساكتة بتصحى قبل حرف العلة: vou-zavé." },
      { id: "fa1-1-e5", type: "mcq", tag: "accent", q: "إيه الفرق بين é و è؟", options: ["مفيش فرق في النطق", "é مقفولة و è مفتوحة", "é طويلة و è قصيرة", "é للمؤنث و è للمذكر"], answer: 1, why: "é مقفولة زي «إيه»، و è مفتوحة زي «إه»." },
      { id: "fa1-1-e6", type: "mcq", tag: "nasal", q: "أي كلمة فيها صوت أنفي؟", options: ["table", "vin", "porte", "rouge"], answer: 1, why: "vin فيها الصوت الأنفي in." },
      { id: "fa1-1-w1", type: "write", tag: "silent", q: "اكتب الكلمة الفرنسية اللي معناها «كبير / طويل» (grand)", accept: ["grand"], hint: "أربع حروف، آخرها دال ساكتة", why: "grand = كبير / طويل، والدال مبتتنطقش." },
      { id: "fa1-1-w2", type: "write", tag: "nasal", q: "اكتب الكلمة الفرنسية اللي معناها «خبز» (pain)", accept: ["pain"], hint: "فيها صوت أنفي in", why: "pain = خبز، وبتتنطق «پان» بصوت أنفي." },
      { id: "fa1-1-w3", type: "write", tag: "liaison", q: "اكتب الكلمة الفرنسية اللي معناها «أصدقاء» (جمع)", accept: ["amis", "les amis"], hint: "لو حطيت les قبلها، السين بتتنطق", why: "amis = أصدقاء، و les amis بتتنطق lé-zami." }
    ],
    harder: [
      { id: "fa1-1-h1", type: "mcq", tag: "silent", q: "كام حرف بيتنطق في كلمة beaucoup؟", options: ["كل الحروف", "أربعة تقريبًا: بو-كو", "حرفين", "ستة"], answer: 1, why: "beaucoup بتتقال بو-كو، والـ p والـ u الأخيرة مش بنسمعها واضحة." },
      { id: "fa1-1-h2", type: "mcq", tag: "nasal", q: "أي زوج بيتنطق بنفس الصوت الأنفي؟", options: ["bon / banc", "vin / vent", "un / une", "grand / grande"], answer: 0, why: "bon و banc قريبين جدًا في النطق (on / an بيفرقوا بشفايف مفتوحة أكتر في banc)." },
      { id: "fa1-1-h3", type: "write", tag: "accent", q: "اكتب الكلمة الفرنسية اللي معناها «مدرسة» (école)", accept: ["école", "ecole"], hint: "بتبدأ بأكسان حاد", why: "école = مدرسة، والـ é في الأول مقفولة." }
    ]
  });

  L.push({
    id: "fa1-2", level: "A1", title: "التحيات و tu / vous", sub: "bonjour — salut — tu ولا vous؟", minutes: 11, basics: true,
    goals: ["تسلّم وتعرّف بنفسك في أول دقيقة", "تفرّق بين tu و vous وتعرف إمتى تستخدم كل واحد", "تسأل سؤال بسيط وتفهم الجواب"],
    sections: [
      { h: "أول كلمتين لازم تعرفهم", p: "الفرنسي عنده تحيتين: <b>bonjour</b> ودي الرسمية اللي تنفع في أي وقت بالنهار، و <b>salut</b> ودي بين الأصحاب والشباب. لو دخلت محل أو كلمت حد أكبر منك، bonjour هي الصح دايمًا. و <b>bonsoir</b> بعد المغرب." },
      { h: "tu ولا vous؟", p: "ده أهم قرار اجتماعي في الفرنسي. <b>vous</b> للغرباء، وللناس الأكبر، وللمدير، ولأي حد مش تعرفه كويس. <b>tu</b> للأصحاب والعيلة وأي حد في نفس سنك بعد ما يسمحوا لك. الغلط هنا مش لغوي، ده سوء أدب.", list: ["مع الدكتور أو البائع: vous دايمًا", "مع صاحبك أو أخوك: tu", "مع حد في نفس سنك أول مرة: vous، ولو قالك on peut se tutoyer، وقتها tu"] },
      { h: "تعرّف بنفسك", p: "التركيبة ثابتة: <b>Je m'appelle + اسمك</b>. وبعدها <b>Je suis + جنسيتك أو شغلك</b>. ولما حد يعرّف نفسه، الرد المهذب: <b>enchanté</b> (لو أنت راجل) و <b>enchantée</b> (لو أنت ست — بتتكتب بتاء زيادة وبتتنطق زي ما هي)." },
      { h: "السؤال عن الحال", p: "<b>Comment allez-vous ?</b> رسمي، و <b>Ça va ?</b> بين الأصحاب. الرد دايمًا أسهل من السؤال: <b>Ça va, merci</b> أو <b>Très bien, et vous ?</b> — وردّ التحية بيمشي في الاتجاه التاني بنفس المستوى: لو قالك vous، رد بـ vous." },
      { h: "الشكر والاعتذار", p: "<b>Merci</b> = شكرًا، و <b>merci beaucoup</b> = شكرًا جزيلًا. والرد <b>de rien</b> أو <b>je vous en prie</b> (رسمي أكتر). والاعتذار <b>pardon</b> لو خبطت في حد، و <b>excusez-moi</b> لو عايز تلفت نظره." },
      { h: "إزاي تسأل عن حاجة", p: "السؤال المهذب بيبدأ بـ <b>excusez-moi</b> وبعده <b>où est… ?</b> (فين…)، أو <b>vous parlez anglais ?</b> (بتتكلم إنجليزي؟). ولو مفهمتش: <b>Je ne comprends pas</b> و <b>Pouvez-vous répéter, s'il vous plaît ?</b> — الجملتين دول بينقذوك في أي موقف." }
    ],
    examples: [
      { en: "Bonjour, je m'appelle Karim.", ar: "صباح الخير، اسمي كريم." },
      { en: "Enchanté, moi c'est Sophie.", ar: "تشرّفت، أنا صوفي." },
      { en: "Comment allez-vous ? — Très bien, merci.", ar: "إزيك؟ — بخير جدًا، شكرًا." },
      { en: "Salut, ça va ? — Ça va et toi ?", ar: "أهلاً، إيه الأخبار؟ — تمام وأنت؟" },
      { en: "Excusez-moi, où est la gare ?", ar: "لو سمحت، فين محطة القطر؟" },
      { en: "Pouvez-vous répéter, s'il vous plaît ?", ar: "ممكن تعيد تاني، لو سمحت؟" }
    ],
    simple: [
      { tag: "tu-vous", title: "tu و vous في سطر", text: "vous = مسافة واحترام، ومعاه الفعل بياخد -ez. tu = قرب، ومعاه الفعل بياخد -s. لو شاكك، استخدم vous." },
      { tag: "intro", title: "تعريف النفس في سطر", text: "Je m'appelle + الاسم. خلاص. وبعدها Je suis égyptien / égyptienne." }
    ],
    exercises: [
      { id: "fa1-2-e1", type: "mcq", tag: "tu-vous", q: "بتقابل مدير الشركة أول مرة. تقوله إيه؟", options: ["Salut, ça va ?", "Bonjour, comment allez-vous ?", "Hé, toi !", "Bonjour, ça va toi ?"], answer: 1, why: "مع حد رسمي أول مرة: bonjour + vous." },
      { id: "fa1-2-e2", type: "mcq", tag: "intro", q: "«اسمي كريم» بالفرنسي إزاي؟", options: ["Je suis Karim", "Je m'appelle Karim", "Moi Karim", "J'ai Karim"], answer: 1, why: "je m'appelle = اسمي. أما je suis فمعناها أنا (بصفة)." },
      { id: "fa1-2-e3", type: "mcq", tag: "greet", q: "إيه معنى «bonsoir»؟", options: ["صباح الخير", "مساء الخير", "تصبح على خير", "أهلاً"], answer: 1, why: "bonsoir للتحية بعد المغرب. أما bonne nuit فقبل النوم." },
      { id: "fa1-2-e4", type: "mcq", tag: "tu-vous", q: "صاحبك قالك «ça va ?». ترد إزاي؟", options: ["Ça va, et vous ?", "Ça va, et toi ?", "Comment allez-vous ?", "Je ne comprends pas"], answer: 1, why: "هو قال ça va (صيغة tu)، فترد بـ toi مش vous." },
      { id: "fa1-2-e5", type: "mcq", tag: "polite", q: "واحد قالك merci. ترد إيه؟", options: ["S'il vous plaît", "De rien", "Pardon", "Bonjour"], answer: 1, why: "de rien = العفو. و je vous en prie أرقى شوية." },
      { id: "fa1-2-e6", type: "mcq", tag: "polite", q: "لو عايز تسأل حد في الشارع عن الطريق، تبدأ بإيه؟", options: ["Hé !", "Excusez-moi", "Merci", "Salut toi"], answer: 1, why: "excusez-moi هي المدخل المهذب لأي سؤال." },
      { id: "fa1-2-w1", type: "write", tag: "greet", q: "اكتب كلمة «شكرًا» بالفرنسي", accept: ["merci"], hint: "خمس حروف", why: "merci = شكرًا." },
      { id: "fa1-2-w2", type: "write", tag: "intro", q: "اكتب «اسمي» بالفرنسي (أول كلمتين)", accept: ["je m'appelle", "je mappelle", "je m appelle"], hint: "Je m'a…", why: "je m'appelle = اسمي." },
      { id: "fa1-2-w3", type: "write", tag: "polite", q: "اكتب كلمة «لو سمحت» بالفرنسي", accept: ["s'il vous plaît", "s il vous plait", "s'il te plaît", "sil vous plait"], hint: "s'il vous…", why: "s'il vous plaît = لو سمحت (رسمي)، و s'il te plaît بين الأصحاب." }
    ],
    harder: [
      { id: "fa1-2-h1", type: "mcq", tag: "tu-vous", q: "حد قالك «on peut se tutoyer ?» — معناها إيه؟", options: ["ممكن نتكلم رسمي؟", "ممكن نتكلم بـ tu؟", "ممكن أسألك سؤال؟", "ممكن نمشي؟"], answer: 1, why: "se tutoyer = نستخدم tu مع بعض، يعني خلاص بقى بينا قرب." },
      { id: "fa1-2-h2", type: "mcq", tag: "greet", q: "إمتى تقول «bonne nuit»؟", options: ["الصبح", "بعد الغدا", "قبل ما تنام", "في الشغل"], answer: 2, why: "bonne nuit وداع قبل النوم بس، مش تحية مساء." },
      { id: "fa1-2-h3", type: "write", tag: "intro", q: "اكتب «أنا مصري» (لو أنت ولد) بالفرنسي", accept: ["je suis égyptien", "je suis egyptien"], hint: "Je suis + …", why: "je suis égyptien، ولو بنت: je suis égyptienne." }
    ]
  });

  L.push({
    id: "fa1-3", level: "A1", title: "الجنس وأدوات التعريف", sub: "le / la / les — un / une / des", minutes: 13, basics: true,
    goals: ["تعرف إن كل اسم فرنسي له جنس", "تختار le أو la أو l' من غير تخمين", "تفرّق بين أداة التعريف وأداة التنكير"],
    sections: [
      { h: "كل كلمة لها جنس", p: "في الفرنسي مفيش كلمة محايدة: كل اسم يا مذكر يا مؤنث، حتى الأشياء. الترابيزة مؤنثة (la table)، والكتاب مذكر (le livre). ودي مش رفاهية، الجنس بيغيّر الأدوات والصفات والضمائر في الجملة كلها." },
      { h: "أدوات التعريف", p: "المذكر <b>le</b>، والمؤنث <b>la</b>، والجمع <b>les</b> للاتنين. والجمع مبيفرقش بين مذكر ومؤنث خالص: <b>les livres</b> و <b>les tables</b> بنفس الأداة.", list: ["le livre — الكتاب", "la table — الترابيزة", "les livres — الكتب", "les tables — الترابيزات"] },
      { h: "الحذف: l'", p: "لو الاسم بدأ بحرف علة (a, e, i, o, u) أو بـ h ساكتة، الـ le و la بيتحذفوا ويبقوا <b>l'</b> بمجرد شرطة: <b>l'ami</b>، <b>l'école</b>، <b>l'hôtel</b>. الحذف ده إجباري، ومفيش استثناء." },
      { h: "التنكير", p: "<b>un</b> للمذكر و <b>une</b> للمؤنث، و <b>des</b> للجمع. الفرق عن أدوات التعريف إن التنكير بيتكلم عن حاجة من غير تحديد: <b>un livre</b> = كتاب (أي كتاب)، <b>le livre</b> = الكتاب (اللي احنا عارفينه)." },
      { h: "إزاي تعرف الجنس", p: "مفيش قاعدة كاملة، بس فيه إشارات بتنفع غالبًا: الكلمات اللي بتخلص بـ <b>-tion</b> و <b>-té</b> و <b>-ure</b> مؤنثة (la nation, la beauté, la voiture)، واللي بتخلص بـ <b>-ment</b> و <b>-age</b> و <b>-eau</b> مذكرة (le moment, le voyage, le bureau).", note: "أي كلمة جديدة تتعلّمها، اتعلّمها مع أداتها: مش «table» لوحدها، لكن «la table». الجنس جزء من الكلمة." },
      { h: "الجمع", p: "الجمع في النطق غالبًا مش بيتغير: <b>le livre</b> و <b>les livres</b> بيتنطقوا زي بعض تقريبًا. اللي بيفرق الأداة: le بقت les. عشان كده الأداة أهم من علامة الجمع المكتوبة." }
    ],
    examples: [
      { en: "Le livre est sur la table.", ar: "الكتاب على الترابيزة." },
      { en: "L'école est loin.", ar: "المدرسة بعيدة." },
      { en: "J'ai une voiture et un vélo.", ar: "عندي عربية وعجلة." },
      { en: "Les amis arrivent demain.", ar: "الأصحاب هيوصلوا بكرة." },
      { en: "C'est l'hôtel de la gare.", ar: "ده فندق المحطة." },
      { en: "Voici des fleurs pour toi.", ar: "دي ورد ليك." }
    ],
    simple: [
      { tag: "gender", title: "الجنس في سطر", text: "le للمذكر، la للمؤنث، ولو الكلمة بدأت بحرف علة الاتنين بيتحولوا لـ l'. والجمع les للاتنين." },
      { tag: "elision", title: "الحذف في سطر", text: "أول حرف علة؟ اشيل الـ e من le أو الـ a من la وحط شرطة: l'ami، l'école، l'hôtel." }
    ],
    exercises: [
      { id: "fa1-3-e1", type: "mcq", tag: "gender", q: "____ table est grande.", options: ["Le", "La", "Les", "Un"], answer: 1, why: "table مؤنث، فبتاخد la." },
      { id: "fa1-3-e2", type: "mcq", tag: "elision", q: "____ école est neuve.", options: ["Le", "La", "L'", "Les"], answer: 2, why: "école بتبدأ بحرف علة، فالحذف إجباري: l'école." },
      { id: "fa1-3-e3", type: "mcq", tag: "article", q: "عايز تقول «كتاب» من غير تحديد. تقول إيه؟", options: ["le livre", "un livre", "les livres", "l'livre"], answer: 1, why: "التنكير للمذكر المفرد هو un." },
      { id: "fa1-3-e4", type: "mcq", tag: "gender", q: "أي كلمة غالبًا مؤنثة؟", options: ["le moment", "la nation", "le voyage", "le bureau"], answer: 1, why: "الكلمات اللي بتخلص بـ -tion مؤنثة غالبًا." },
      { id: "fa1-3-e5", type: "mcq", tag: "plural", q: "جمع «le livre» إيه؟", options: ["les livres", "las livres", "des livre", "le livres"], answer: 0, why: "الجمع بياخد les، والاسم بياخد s." },
      { id: "fa1-3-e6", type: "mcq", tag: "elision", q: "____ hôtel est cher.", options: ["Le", "La", "L'", "Les"], answer: 2, why: "hôtel بتبدأ بـ h ساكتة، فبتتحسب حرف علة: l'hôtel." },
      { id: "fa1-3-w1", type: "write", tag: "gender", q: "اكتب «الترابيزة» بالأداة", accept: ["la table"], hint: "la + …", why: "table مؤنث: la table." },
      { id: "fa1-3-w2", type: "write", tag: "article", q: "اكتب «عربية» (من غير تحديد)", accept: ["une voiture"], hint: "une + …", why: "voiture مؤنث، فبتاخد une." },
      { id: "fa1-3-w3", type: "write", tag: "elision", q: "اكتب «المدرسة» بالأداة", accept: ["l'école", "l ecole", "lécole"], hint: "فيها حذف", why: "l'école — الحذف إجباري قبل حرف العلة." }
    ],
    harder: [
      { id: "fa1-3-h1", type: "mcq", tag: "gender", q: "أي جملة صح؟", options: ["Le maison est blanche", "La maison est blanche", "Les maison est blanche", "L'maison est blanche"], answer: 1, why: "maison مؤنث: la maison، والصفة blanche مؤنث كمان." },
      { id: "fa1-3-h2", type: "mcq", tag: "article", q: "«عندي كتب» — إيه الصح؟", options: ["J'ai des livres", "J'ai les livres", "J'ai un livres", "J'ai de les livres"], answer: 0, why: "جمع غير محدد بياخد des." },
      { id: "fa1-3-h3", type: "write", tag: "gender", q: "اكتب «الفندق» بالأداة", accept: ["l'hôtel", "l hotel", "lhotel", "l'hôtel"], hint: "h ساكتة", why: "l'hôtel — الـ h الساكتة بتتحسب حرف علة." }
    ]
  });
})();
