/* لغة كل يوم — الألمانية، المستوى A1 (البدايات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});
  var L = (DE.lessons = DE.lessons || []);

  L.push({
    id: "da1-1", level: "A1", title: "أصوات الألماني اللي مالهاش مقابل في العربي", sub: "ch — sch — ei / ie — w / v — ü / ö", minutes: 12, basics: true,
    goals: ["تنطق ch بنوعيها", "تفرّق بين ei و ie في القراءة", "تعرف إن w بتنطق v و v بتنطق f"],
    sections: [
      { h: "ليه نبدأ بالصوت", p: "الألماني بيتكتب بحروف لاتينية، لكن كل حرف تقريبًا ليه نطق مختلف عن الإنجليزي. عشان كده اللي بيتعلم ألماني بيكتب صح وبيتقال له «مش فاهمك». أول درس عندنا تدريب أذن ولسان قبل أي قواعد." },
      { h: "ch: صوتين مش صوت واحد", p: "بعد a, o, u, au الصوت غليظ من الزور: <b>Buch</b>، <b>Nacht</b>، <b>noch</b> — قريب من الخاء. وبعد i, e, ä, ö, ü والصواريخ بيبقى رفيع: <b>ich</b>، <b>nicht</b>، <b>Milch</b> — قريب من «ش» خفيفة جدًا. العربي فيه الخاء، فالنوع الأول سهل، والتاني هو اللي محتاج تدريب.", note: "جرّب تقول ich وأنت بتبتسم شوية. لو طلعت «إش» خفيفة، يبقى قربت." },
      { h: "sch و sp و st", p: "<b>sch</b> = «ش» عادية: <b>Schule</b>، <b>Fisch</b>. و <b>sp</b> في أول الكلمة بتتنطق «شپ»: <b>Sport</b> = شپورت. و <b>st</b> في الأول «شت»: <b>Stadt</b> = شتات. في وسط الكلمة بتفضل s عادية." },
      { h: "ei و ie: العكس", p: "دي أشهر غلطة للمبتدئ: <b>ei</b> بتتنطق «آي» زي <b>mein</b> و <b>eins</b>، و <b>ie</b> بتتنطق «إي» طويلة زي <b>sie</b> و <b>Bier</b>. يعني الحرفين بنفس الترتيب بس النطق بيتقلب.", list: ["ei = آي: mein, eins, klein", "ie = إي طويلة: sie, wir, Liebe", "eu / äu = أوي: neu, Häuser"] },
      { h: "w و v و z", p: "<b>w</b> بتنطق «ڤ»: <b>Wasser</b> = ڤاسر. و <b>v</b> في أغلب الكلمات بتنطق «ف»: <b>Vater</b> = فارتر. و <b>z</b> بتنطق «تس»: <b>Zeit</b> = تسايت. و <b>ß</b> هي s مضاعفة وتتنطق s عادية." },
      { h: "الحروف المضمومة ü و ö", p: "مش موجودين في العربي. <b>ü</b> = شفايفك مدورة زي ما بتقول «أو» لكن لسانك بيقول «إي». <b>ö</b> = نفس الفكرة مع «إيه». كلمات زي <b>müssen</b> و <b>schön</b> محتاجة الشفايف تتقدم شوية. لو قلتها «مو» أو «شون» الألماني هيفهمك، بس بلكنة واضحة." }
    ],
    examples: [
      { en: "Ich heiße Omar.", ar: "اسمي عمر." },
      { en: "Das Buch ist neu.", ar: "الكتاب جديد." },
      { en: "Die Schule ist nicht weit.", ar: "المدرسة مش بعيدة." },
      { en: "Wir trinken Wasser.", ar: "احنا بنشرب مية." },
      { en: "Mein Vater ist Lehrer.", ar: "أبويا مدرس." },
      { en: "Wie spät ist es?", ar: "الساعة كام؟" }
    ],
    simple: [
      { tag: "ch", title: "ch في سطر", text: "بعد a/o/u = خاء غليظة (Buch). بعد i/e = ش خفيفة (ich)." },
      { tag: "ei-ie", title: "ei و ie في سطر", text: "ei = آي. ie = إي طويلة. الترتيب هو اللي بيفرق." }
    ],
    exercises: [
      { id: "da1-1-e1", type: "mcq", tag: "ch", q: "كلمة Buch بتتنطق إزاي في آخرها؟", options: ["بوش", "بوخ", "بوك", "بوتش"], answer: 1, why: "بعد u الصوت خاء غليظة: بوخ." },
      { id: "da1-1-e2", type: "mcq", tag: "ch", q: "كلمة ich بتتنطق إزاي؟", options: ["إخ", "إش خفيفة", "إك", "إتش"], answer: 1, why: "بعد i الصوت رفيع، قريب من ش خفيفة." },
      { id: "da1-1-e3", type: "mcq", tag: "ei-ie", q: "كلمة mein فيها صوت إيه؟", options: ["إي طويلة", "آي", "أوي", "أو"], answer: 1, why: "ei = آي." },
      { id: "da1-1-e4", type: "mcq", tag: "ei-ie", q: "كلمة sie فيها صوت إيه؟", options: ["آي", "إي طويلة", "أو", "إيه قصيرة"], answer: 1, why: "ie = إي طويلة." },
      { id: "da1-1-e5", type: "mcq", tag: "letters", q: "حرف w في الألماني بيتنطق إيه؟", options: ["و", "ڤ", "ف", "ب"], answer: 1, why: "w = ڤ: Wasser = ڤاسر." },
      { id: "da1-1-e6", type: "mcq", tag: "letters", q: "حرف z بيتنطق إيه؟", options: ["ز", "تس", "س", "دز"], answer: 1, why: "z = تس: Zeit = تسايت." },
      { id: "da1-1-w1", type: "write", tag: "letters", q: "اكتب الكلمة الألمانية اللي معناها «مدرسة» (Schule)", accept: ["schule", "die schule"], hint: "بتبدأ بـ sch", why: "Schule = مدرسة." },
      { id: "da1-1-w2", type: "write", tag: "letters", q: "اكتب الكلمة الألمانية اللي معناها «مية» (Wasser)", accept: ["wasser", "das wasser"], hint: "بتبدأ بـ w = ڤ", why: "Wasser = مية." },
      { id: "da1-1-w3", type: "write", tag: "letters", q: "اكتب الكلمة الألمانية اللي معناها «كتاب» (Buch)", accept: ["buch", "das buch"], hint: "فيها ch غليظة", why: "Buch = كتاب." }
    ],
    harder: [
      { id: "da1-1-h1", type: "mcq", tag: "ch", q: "أي كلمة فيها ch رفيعة؟", options: ["Nacht", "Buch", "nicht", "noch"], answer: 2, why: "nicht فيها ch بعد i، فبتطلع رفيعة." },
      { id: "da1-1-h2", type: "mcq", tag: "letters", q: "كلمة Sport بتتنطق إزاي في أولها؟", options: ["سپورت", "شپورت", "إسپورت", "زپورت"], answer: 1, why: "sp في أول الكلمة = شپ." },
      { id: "da1-1-h3", type: "write", tag: "letters", q: "اكتب الكلمة الألمانية اللي معناها «وقت» (Zeit)", accept: ["zeit", "die zeit"], hint: "z = تس", why: "Zeit = وقت." }
    ]
  });

  L.push({
    id: "da1-2", level: "A1", title: "التحيات و du / Sie", sub: "Guten Tag — Hallo — du ولا Sie؟", minutes: 11, basics: true,
    goals: ["تسلّم وتعرّف بنفسك", "تفرّق بين du و Sie", "تسأل سؤال بسيط وتفهم الجواب"],
    sections: [
      { h: "التحيات", p: "<b>Guten Tag</b> هي التحية الرسمية في أي وقت بالنهار، و <b>Guten Morgen</b> الصبح، و <b>Guten Abend</b> بالليل. و <b>Hallo</b> بين الأصحاب والشباب. و <b>Tschüss</b> للوداع بين الأصحاب، و <b>Auf Wiedersehen</b> للوداع الرسمي." },
      { h: "du ولا Sie؟", p: "زي الفرنسي بالظبط: <b>Sie</b> للغرباء والناس الأكبر والمدير، و <b>du</b> للأصحاب والعيلة والزملاء المقربين. و <b>Sie</b> دايمًا بحرف كبير حتى في وسط الجملة، وده اللي بيفرقها عن sie (هي).", list: ["مع الدكتور أو البائع: Sie", "مع صاحبك: du", "مع زميل في نفس السن: du غالبًا، ولو مش متأكد ابدأ بـ Sie"] },
      { h: "تعرّف بنفسك", p: "<b>Ich heiße …</b> = اسمي، و <b>Ich bin …</b> = أنا (اسم أو صفة أو جنسية). و <b>Ich komme aus …</b> = أنا من. الرد المهذب لما حد يعرّف نفسه: <b>Freut mich</b> = تشرّفت." },
      { h: "السؤال عن الحال", p: "<b>Wie geht es Ihnen?</b> رسمي، و <b>Wie geht's?</b> بين الأصحاب. والرد: <b>Gut, danke</b> أو <b>Sehr gut, und Ihnen?</b> — وردّ التحية بيمشي بنفس المستوى: لو قالك Ihnen، رد بـ Ihnen." },
      { h: "الشكر والاعتذار", p: "<b>Danke</b> = شكرًا، و <b>Danke schön</b> أجمل. والرد <b>Bitte</b> (العفو، ونفس الكلمة معناها لو سمحت). والاعتذار <b>Entschuldigung</b> لو خبطت في حد أو عايز تلفت نظره." },
      { h: "جمل بتنجدك", p: "<b>Sprechen Sie Englisch?</b> بتتكلم إنجليزي؟ و <b>Ich verstehe nicht</b> أنا مش فاهم. و <b>Können Sie das wiederholen?</b> ممكن تعيد؟ الجمل التلاتة دول بينقذوك في أي موقف في أول شهر." }
    ],
    examples: [
      { en: "Guten Tag, ich heiße Karim.", ar: "صباح الخير، اسمي كريم." },
      { en: "Freut mich, ich bin Sophie.", ar: "تشرّفت، أنا صوفي." },
      { en: "Wie geht es Ihnen? — Gut, danke.", ar: "إزيك؟ — بخير، شكرًا." },
      { en: "Hallo, wie geht's? — Super, und dir?", ar: "أهلاً، إيه الأخبار؟ — تمام، وأنت؟" },
      { en: "Entschuldigung, wo ist der Bahnhof?", ar: "لو سمحت، فين محطة القطر؟" },
      { en: "Ich verstehe nicht. Können Sie das wiederholen?", ar: "أنا مش فاهم. ممكن تعيد؟" }
    ],
    simple: [
      { tag: "du-sie", title: "du و Sie في سطر", text: "Sie = مسافة واحترام، والفعل بياخد -en. du = قرب، والفعل بياخد -st. لو شاكك، استخدم Sie." },
      { tag: "intro", title: "تعريف النفس في سطر", text: "Ich heiße + الاسم. Ich komme aus + البلد. خلاص." }
    ],
    exercises: [
      { id: "da1-2-e1", type: "mcq", tag: "du-sie", q: "بتقابل مدير الشركة أول مرة. تقوله إيه؟", options: ["Hallo, wie geht's?", "Guten Tag, wie geht es Ihnen?", "Hi, alles klar?", "Na, du?"], answer: 1, why: "مع الرسمي: Guten Tag + Ihnen." },
      { id: "da1-2-e2", type: "mcq", tag: "intro", q: "«اسمي كريم» بالألماني إزاي؟", options: ["Ich bin Karim", "Ich heiße Karim", "Mir Karim", "Ich habe Karim"], answer: 1, why: "ich heiße = اسمي." },
      { id: "da1-2-e3", type: "mcq", tag: "greet", q: "إيه معنى «Guten Abend»؟", options: ["صباح الخير", "مساء الخير", "تصبح على خير", "أهلاً"], answer: 1, why: "Guten Abend للتحية بعد المغرب." },
      { id: "da1-2-e4", type: "mcq", tag: "du-sie", q: "صاحبك قالك «wie geht's?». ترد إزاي؟", options: ["Gut, und Ihnen?", "Gut, und dir?", "Wie geht es Ihnen?", "Ich verstehe nicht"], answer: 1, why: "هو قال بصيغة du، فترد بـ dir." },
      { id: "da1-2-e5", type: "mcq", tag: "polite", q: "واحد قالك danke. ترد إيه؟", options: ["Bitte", "Tschüss", "Entschuldigung", "Hallo"], answer: 0, why: "bitte = العفو، ونفس الكلمة معناها لو سمحت." },
      { id: "da1-2-e6", type: "mcq", tag: "polite", q: "عايز تسأل حد في الشارع، تبدأ بإيه؟", options: ["Hey!", "Entschuldigung", "Danke", "Tschüss"], answer: 1, why: "Entschuldigung هي المدخل المهذب." },
      { id: "da1-2-w1", type: "write", tag: "greet", q: "اكتب كلمة «شكرًا» بالألماني", accept: ["danke"], hint: "خمس حروف", why: "danke = شكرًا." },
      { id: "da1-2-w2", type: "write", tag: "intro", q: "اكتب «اسمي» بالألماني (أول كلمتين)", accept: ["ich heiße", "ich heisse"], hint: "Ich hei…", why: "ich heiße = اسمي." },
      { id: "da1-2-w3", type: "write", tag: "polite", q: "اكتب كلمة «آسف / لو سمحت» (الاعتذار)", accept: ["entschuldigung"], hint: "طويلة وبتبدأ بـ Ent…", why: "Entschuldigung." }
    ],
    harder: [
      { id: "da1-2-h1", type: "mcq", tag: "du-sie", q: "إيه الفرق بين «sie» و «Sie» في الكتابة؟", options: ["مفيش فرق", "Sie بحرف كبير = حضرتك", "sie بحرف كبير = حضرتك", "Sie للجمع بس"], answer: 1, why: "الاحترام دايمًا بحرف كبير: Sie." },
      { id: "da1-2-h2", type: "mcq", tag: "greet", q: "إمتى تقول «Gute Nacht»؟", options: ["الصبح", "بعد الغدا", "قبل النوم", "في الشغل"], answer: 2, why: "Gute Nacht وداع قبل النوم بس." },
      { id: "da1-2-h3", type: "write", tag: "intro", q: "اكتب «أنا من مصر» بالألماني", accept: ["ich komme aus ägypten", "ich komme aus agypten", "ich komme aus egypten"], hint: "Ich komme aus …", why: "ich komme aus Ägypten." }
    ]
  });

  L.push({
    id: "da1-3", level: "A1", title: "der / die / das والجمع", sub: "كل اسم ألماني له أداة… والجمع بيتغير", minutes: 13, basics: true,
    goals: ["تحط الأداة الصح لأي اسم", "تعرف إن الجمع مالوش قاعدة واحدة", "تتعلم الاسم مع أداته دايمًا"],
    sections: [
      { h: "تلات أجناس مش اتنين", p: "الألماني عنده مذكر <b>der</b>، ومؤنث <b>die</b>، ومحايد <b>das</b>. والحياد مش «بلا جنس»، ده جنس تالت ليه أداته: <b>das Kind</b> (الطفل)، <b>das Buch</b> (الكتاب)، <b>das Haus</b> (البيت)." },
      { h: "إزاي تعرف الجنس", p: "فيه إشارات بتنفع غالبًا: اللي بيخلص بـ <b>-ung</b> و <b>-heit</b> و <b>-keit</b> و <b>-schaft</b> مؤنث (die Wohnung، die Freiheit)، واللي بيخلص بـ <b>-er</b> و <b>-ling</b> غالبًا مذكر (der Lehrer)، واللي بيخلص بـ <b>-chen</b> و <b>-lein</b> محايد دايمًا (das Mädchen).", note: "القاعدة الذهبية: متتعلمش الاسم لوحده. اتعلمه بأداته: die Wohnung، مش Wohnung." },
      { h: "الجمع: خمس طرق", p: "الجمع في الألماني مش بزيادة s زي الإنجليزي، فيه خمس نهايات: <b>-e</b> (der Tisch → die Tische)، <b>-er</b> (das Kind → die Kinder)، <b>-n/-en</b> (die Frau → die Frauen)، <b>-s</b> (das Auto → die Autos)، وبلا نهاية (der Lehrer → die Lehrer). وأحيانًا الحرف الداخلي بيتغير: der Mann → die Männer، das Haus → die Häuser." },
      { h: "أداة الجمع واحدة", p: "مهما كان جنس الاسم، أداة الجمع دايمًا <b>die</b>: die Tische، die Kinder، die Frauen، die Autos. عشان كده لو عرفت الجمع، عرفت الأداة، وبس محتاج تعرف الجنس للمفرد." },
      { h: "الأداة النكرة", p: "<b>ein</b> للمذكر والمحايد، و <b>eine</b> للمؤنث. <b>ein Tisch</b>، <b>ein Buch</b>، <b>eine Frau</b>. وفي النفي بنستخدم <b>kein / keine</b> بنفس التقسيم: kein Tisch، kein Buch، keine Frau." }
    ],
    examples: [
      { en: "Der Tisch ist groß.", ar: "الترابيزة كبيرة." },
      { en: "Die Wohnung ist neu.", ar: "الشقة جديدة." },
      { en: "Das Buch ist interessant.", ar: "الكتاب مشوق." },
      { en: "Die Kinder spielen im Garten.", ar: "الأطفال بيلعبوا في الجنينة." },
      { en: "Ich habe eine Frage.", ar: "عندي سؤال." },
      { en: "Das ist kein Problem.", ar: "دي مش مشكلة." }
    ],
    simple: [
      { tag: "artikel", title: "الأدوات في سطر", text: "der مذكر، die مؤنث، das محايد، و die للجمع كله. والنكرة: ein / eine." },
      { tag: "plural", title: "الجمع في سطر", text: "خمس نهايات: -e، -er، -n/en، -s، أو بلا نهاية. والأداة دايمًا die." }
    ],
    exercises: [
      { id: "da1-3-e1", type: "mcq", tag: "artikel", q: "____ Wohnung ist klein.", options: ["Der", "Die", "Das", "Den"], answer: 1, why: "Wohnung مؤنث (بسبب -ung) → die." },
      { id: "da1-3-e2", type: "mcq", tag: "artikel", q: "____ Buch liegt auf dem Tisch.", options: ["Der", "Die", "Das", "Den"], answer: 2, why: "Buch محايد → das." },
      { id: "da1-3-e3", type: "mcq", tag: "plural", q: "جمع «das Kind» إيه؟", options: ["die Kinds", "die Kinder", "die Kindes", "die Kinden"], answer: 1, why: "Kind بياخد -er في الجمع: die Kinder." },
      { id: "da1-3-e4", type: "mcq", tag: "plural", q: "جمع «die Frau» إيه؟", options: ["die Fraus", "die Frauen", "die Fräue", "die Fraue"], answer: 1, why: "أغلب الكلمات المؤنثة بتاخد -en في الجمع." },
      { id: "da1-3-e5", type: "mcq", tag: "artikel", q: "إيه أداة «Mädchen»؟", options: ["der", "die", "das", "den"], answer: 2, why: "أي كلمة بـ -chen محايدة دايمًا: das Mädchen، حتى لو معناها بنت." },
      { id: "da1-3-e6", type: "mcq", tag: "negation", q: "«دي مش مشكلة» إزاي؟", options: ["Das ist nicht Problem", "Das ist kein Problem", "Das ist keine Problem", "Das ist nicht ein Problem"], answer: 1, why: "Problem محايد، فنفيه بـ kein." },
      { id: "da1-3-w1", type: "write", tag: "artikel", q: "اكتب «الترابيزة» بالأداة (Tisch)", accept: ["der tisch"], hint: "Tisch مذكر", why: "der Tisch." },
      { id: "da1-3-w2", type: "write", tag: "artikel", q: "اكتب «الشقة» بالأداة (Wohnung)", accept: ["die wohnung"], hint: "-ung مؤنث", why: "die Wohnung." },
      { id: "da1-3-w3", type: "write", tag: "plural", q: "اكتب جمع «das Auto» بالأداة", accept: ["die autos"], hint: "الكلمات الأجنبية بتاخد -s", why: "die Autos." }
    ],
    harder: [
      { id: "da1-3-h1", type: "mcq", tag: "artikel", q: "أي كلمة مؤنثة؟", options: ["der Lehrer", "die Freiheit", "das Mädchen", "der Garten"], answer: 1, why: "-heit مؤنث دايمًا: die Freiheit." },
      { id: "da1-3-h2", type: "mcq", tag: "plural", q: "جمع «das Haus» إيه؟", options: ["die Hause", "die Häuser", "die Hausen", "die Hauser"], answer: 1, why: "الحرف الداخلي بيتغير: das Haus → die Häuser." },
      { id: "da1-3-h3", type: "write", tag: "negation", q: "اكتب «عندي مفيش وقت» (Ich habe … Zeit)", accept: ["keine zeit"], hint: "Zeit مؤنث", why: "ich habe keine Zeit." }
    ]
  });
})();
