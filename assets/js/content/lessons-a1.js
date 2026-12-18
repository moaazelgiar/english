/* لغة كل يوم — محتوى المستوى A1 (البدايات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var L = (window.App.LESSONS = window.App.LESSONS || []);

  L.push({
    id: "a1-1", level: "A1", title: "أصوات إنجليزي مش موجودة في العربي", sub: "p / b / v / f / th", minutes: 12, basics: true,
    goals: ["تفرّق بين p و b في النطق والسمع", "تنطق v و f صح", "تعرف صوت th وتنطقه"],
    sections: [
      { h: "ليه نبدأ بالصوت؟", p: "أي حد بيتعلّم إنجليزي بيقابل نفس المشكلة: بيكتب الكلمة صح، لكن لما ينطقها حد مش بيفهمه. السبب غالبًا مش الكلمة، السبب صوت واحد ناقص أو صوتين بيتلخبطوا. أول درس عندنا مش قواعد، ده تدريب أذن ولسان." },
      { h: "أصوات عربية ما فيهاش مقابل", p: "الإنجليزي فيه أصوات مش موجودة في العربي خالص. العربي ما فيهوش p ولا v ولا th. عشان كده بنستبدلها بأقرب صوت عندنا: بنقول b بدل p، و f بدل v، و s أو z بدل th. ده اللي بيخلي الكلام يبان غريب.", list: ["p زي pen — نطقها b من غير ما تحس", "v زي very — نطقها f", "th زي think — نطقها s أو t"] },
      { h: "p مقابل b", p: "الاتنين شفايف مقفولة، والفرق في النفس. مع p فيه نفس خارج بيدفع ورقة لو حطيتها قدام بقك. مع b مفيش نفس. جرّب: <b>pen</b> / <b>Ben</b>، <b>pack</b> / <b>back</b>، <b>cap</b> / <b>cab</b>.", note: "جرب تحط ورقة قدام بقك وقول pen. لو الورقة اتحركت يبقى نطقتها صح." },
      { h: "v مقابل f", p: "الاتنين الشفة السفلية بتلمس الأسنان العلوية. الفرق إن v فيها اهتزاز في الزور، و f من غير اهتزاز. حط إيدك على رقبتك: <b>fan</b> من غير اهتزاز، <b>van</b> فيها اهتزاز.", list: ["very / ferry", "vest / fest", "save / safe"] },
      { h: "th", p: "لسانك بيخرج شوية بين سنانك. فيه نوعين: th مضمومة زي <b>think</b> و <b>three</b> (زي حرف الثاء)، و th مفتوحة زي <b>this</b> و <b>mother</b> (زي حرف الذال). العربي فيه الصوتين دول فعلًا، فمش صعب، بس لازم اللسان يبان.", note: "لو حسّيت إن لسانك مش خارج، يبقى بتقول s أو d. جرّب think: ثينك." },
      { h: "التشديد", p: "الكلمة الإنجليزية مش بتتقرأ مقطعين متساويين. دايمًا مقطع واحد أعلى وأطول. <b>TAble</b> مش taBLE، و <b>comPUter</b> مش COMputer. الغلط في التشديد بيخلي الكلمة مش مفهومة أكتر من الغلط في الصوت نفسه." }
    ],
    examples: [
      { en: "I bought a pen.", ar: "اشتريت قلم." },
      { en: "Ben is my brother.", ar: "بن أخويا." },
      { en: "This is a very good van.", ar: "دي عربية نقل جيدة جدًا." },
      { en: "I think this is three.", ar: "أنا أظن إن ده ثلاثة." },
      { en: "My mother is fine.", ar: "أمي بخير." },
      { en: "Please put the book on the table.", ar: "من فضلك حط الكتاب على الترابيزة." }
    ],
    simple: [
      { tag: "sound-p", title: "p و b في سطر واحد", text: "b صوت من غير نفس. p صوت معاه نفس. جرب: صوت b وأنت قافل بقك (ب), وصوت p وأنت بتزف هوا (پ)." },
      { tag: "sound-v", title: "v و f في سطر واحد", text: "f زي الفاء العربي بس الشفة على السنان. v نفس الوضع لكن الزور بيهتز. حط إيدك على رقبتك وحاول تحس بالفرق." }
    ],
    exercises: [
      { id: "a1-1-e1", type: "mcq", tag: "sound-p", q: "أي كلمة فيها صوت /p/؟", options: ["back", "pen", "van", "this"], answer: 1, why: "pen بتبدأ بـ p. أما back فـ b، و van فيها v." },
      { id: "a1-1-e2", type: "mcq", tag: "sound-v", q: "أي كلمة فيها صوت /v/؟", options: ["fan", "safe", "very", "three"], answer: 2, why: "very فيها v. fan و safe فيهم f بس." },
      { id: "a1-1-e3", type: "mcq", tag: "sound-th", q: "كلمة think بتبدأ بصوت زي أي حرف عربي؟", options: ["س", "ث", "ت", "ش"], answer: 1, why: "think بتبدأ بـ th مضمومة، قريبة من الثاء." },
      { id: "a1-1-e4", type: "mcq", tag: "sound-th", q: "كلمة this فيها th قريبة من أي حرف عربي؟", options: ["ث", "ذ", "ز", "د"], answer: 1, why: "this فيها th مفتوحة، قريبة من الذال." },
      { id: "a1-1-e5", type: "mcq", tag: "sound-p", q: "عايز تقول «قبعة». أي واحدة صح؟", options: ["cab", "cap", "gap", "cat"], answer: 1, why: "cap هي القبعة، وبآخرها p." },
      { id: "a1-1-e6", type: "mcq", tag: "stress", q: "الكلمة computer بتتشدد على أي مقطع؟", options: ["الأول COM", "التاني pu", "التالت ter", "كله واحد"], answer: 1, why: "comPUter — التشديد على المقطع التاني." },
      { id: "a1-1-w1", type: "write", tag: "sound-p", q: "اكتب الكلمة الإنجليزية بمعنى «قلم»", accept: ["pen"], hint: "ثلاث حروف", why: "pen = قلم." },
      { id: "a1-1-w2", type: "write", tag: "sound-v", q: "اكتب الكلمة الإنجليزية بمعنى «عربية نقل» (van)", accept: ["van"], hint: "بتبدأ بـ v", why: "van = عربية نقل / فان." },
      { id: "a1-1-w3", type: "write", tag: "sound-th", q: "اكتب الكلمة الإنجليزية بمعنى «أمي»", accept: ["mother", "mum", "mom"], hint: "فيها th مفتوحة", why: "mother = أم. و mum / mom بمعنى ماما." }
    ],
    harder: [
      { id: "a1-1-h1", type: "mcq", tag: "sound-p", q: "في جملة «I have a big bag» — كام صوت /b/؟", options: ["1", "2", "3", "4"], answer: 2, why: "big و bag — صوتين b." },
      { id: "a1-1-h2", type: "mcq", tag: "sound-v", q: "أي زوج الكلمات بيتنطق بنفس الشكل تقريبًا لو غلطت في v؟", options: ["very / ferry", "pen / Ben", "think / sink", "cat / cut"], answer: 0, why: "لو نطقت v زي f، very هتبقى ferry." },
      { id: "a1-1-h3", type: "write", tag: "stress", q: "اكتب الكلمة الإنجليزية اللي معناها «ترابيزة» (table)", accept: ["table"], hint: "التشديد على أول مقطع", why: "table = ترابيزة، والتشديد على TA." }
    ]
  });

  L.push({
    id: "a1-2", level: "A1", title: "الضمائر وفعل be", sub: "I am / you are / he is", minutes: 13, basics: true,
    goals: ["تعرف ضمائر الفاعل السبعة", "تصرّف be مع كل ضمير", "تعمل نفي وسؤال بـ be"],
    sections: [
      { h: "ضمائر الفاعل", p: "الإنجليزي عنده سبع ضمائر فاعل، وكل جملة لازم يبقى فيها فاعل مذكور. العربي بيقول «رجعت» من غير ضمير، الإنجليزي لازم يقول <b>I came back</b>.", list: ["I = أنا", "you = أنت / أنتم", "he = هو / she = هي / it = هو أو هي لغير العاقل", "we = إحنا / they = هم"] },
      { h: "فعل be", p: "be هو الفعل الوحيد اللي بيتصرف بالشكل ده في المضارع: <b>am</b> مع I، <b>are</b> مع you / we / they، <b>is</b> مع he / she / it. مفيش قاعدة غير كده، ومفيش «be» بتتكتب لوحدها في المضارع.", note: "أشهر غلطة: «I am student» — لازم a student. الدرس الجاي هيحل الموضوع ده." },
      { h: "الاختصارات", p: "في الكلام العادي بنختصر: I am = I'm، you are = you're، he is = he's، she is = she's، it is = it's، we are = we're، they are = they're. الاختصار ده هو الطبيعي، والكلام الكامل بيبقى للتأكيد بس.", list: ["I'm from Egypt.", "She's a teacher.", "They're at home."] },
      { h: "النفي", p: "بنحط not بعد be: <b>I am not</b>، <b>he is not</b>، <b>they are not</b>. والاختصار: isn't، aren't. ملاحظة مهمة: مفيش اختصار لـ am not في الإنجليزي القياسي، بنقول I'm not." },
      { h: "السؤال", p: "بنقلب be قبل الفاعل: <b>Are you ready?</b> — <b>Is he your brother?</b> والإجابة القصيرة: Yes, I am / No, I'm not / Yes, he is / No, he isn't." }
    ],
    examples: [
      { en: "I'm a student.", ar: "أنا طالب." },
      { en: "She's from Cairo.", ar: "هي من القاهرة." },
      { en: "We're ready.", ar: "إحنا جاهزين." },
      { en: "He isn't at home.", ar: "هو مش في البيت." },
      { en: "Are you tired?", ar: "إنت تعبان؟" },
      { en: "They aren't teachers.", ar: "هم مش مدرسين." }
    ],
    simple: [
      { tag: "be-verb", title: "لو نسيت، افتكر الجدول", text: "I → am، he/she/it → is، you/we/they → are. جملة إنجليزي من غير فعل مرفوضة، فلو مفيش فعل حركة، حط be." },
      { tag: "be-neg", title: "النفي أبسط مما تتخيل", text: "حط not بعد be وخلاص. is + not = isn't، are + not = aren't، am + not = I'm not." }
    ],
    exercises: [
      { id: "a1-2-e1", type: "mcq", tag: "be-verb", q: "She ____ a doctor.", options: ["am", "is", "are", "be"], answer: 1, why: "she بتاخد is." },
      { id: "a1-2-e2", type: "mcq", tag: "be-verb", q: "We ____ from Egypt.", options: ["is", "am", "are", "be"], answer: 2, why: "we بتاخد are." },
      { id: "a1-2-e3", type: "mcq", tag: "be-verb", q: "I ____ tired today.", options: ["is", "are", "am", "be"], answer: 2, why: "I بتاخد am." },
      { id: "a1-2-e4", type: "mcq", tag: "be-neg", q: "أي جملة نفيها صح؟", options: ["He not is here.", "He isn't here.", "He don't here.", "He no is here."], answer: 1, why: "not بعد be، والاختصار isn't." },
      { id: "a1-2-e5", type: "mcq", tag: "be-q", q: "حوّل «You are ready» لسؤال:", options: ["You are ready?", "Are you ready?", "Do you ready?", "Is you ready?"], answer: 1, why: "بنقلب be قبل الفاعل." },
      { id: "a1-2-e6", type: "mcq", tag: "pronouns", q: "«الكتاب جديد» — أي ضمير نستخدم للكتاب؟", options: ["he", "she", "it", "they"], answer: 2, why: "غير العاقل بياخد it." },
      { id: "a1-2-w1", type: "write", tag: "be-verb", q: "كمّل: They ____ my friends. (اكتب الفعل بس)", accept: ["are"], hint: "they", why: "they are." },
      { id: "a1-2-w2", type: "write", tag: "be-neg", q: "اكتب الاختصار: is not = ____", accept: ["isn't", "isnt"], hint: "حرف apostrophe بين is و n't", why: "is not = isn't." },
      { id: "a1-2-w3", type: "write", tag: "be-verb", q: "ترجم: «أنا من مصر.» (اكتب الجملة بالإنجليزي)", accept: ["i am from egypt", "i'm from egypt", "im from egypt"], hint: "I + be + from", why: "I am from Egypt. / I'm from Egypt." }
    ],
    harder: [
      { id: "a1-2-h1", type: "mcq", tag: "be-q", q: "الرد المختصر الصح على «Is she your sister?» لو الجواب لا:", options: ["No, she isn't.", "No, she not.", "No, she doesn't.", "No, she aren't."], answer: 0, why: "الإجابة القصيرة بتعيد نفس فعل السؤال: isn't." },
      { id: "a1-2-h2", type: "mcq", tag: "pronouns", q: "«معاذ وأنا في الفصل» تبقى:", options: ["Them are in class.", "We are in class.", "They is in class.", "Us are in class."], answer: 1, why: "أنا + حد = we." },
      { id: "a1-2-h3", type: "write", tag: "be-neg", q: "اكتب جملة نفي: They are students.", accept: ["they aren't students", "they are not students", "they arent students"], hint: "not بعد are", why: "They aren't students." }
    ]
  });

  L.push({
    id: "a1-3", level: "A1", title: "a / an / the والمفرد والجمع", sub: "أدوات التعريف وأسرارها", minutes: 14, basics: true,
    goals: ["تختار a أو an صح", "تعرف امتى تستخدم the وامتى تسيبها", "تجمع الأسماء صح"],
    sections: [
      { h: "a و an", p: "بنستخدم a أو an قبل اسم مفرد قابل للعد لما بنتكلم عن حاجة مش محددة. الاختيار مش حسب الحرف اللي مكتوب، الاختيار حسب الصوت اللي بتسمعه.", list: ["a قبل صوت ساكن: a book, a car, a university (الـ u هنا صوت /y/)", "an قبل صوت متحرك: an apple, an hour (الـ h صامتة), an idea"] },
      { h: "the", p: "the لما الحاجة معروفة للسامع: إما اتكلمنا عنها قبل كده، أو فيه حاجة واحدة بس منها، أو حددناها.", list: ["I saw a cat. The cat was black. (اتكلمنا عنها)", "The sun is hot. (واحدة بس)", "The book on the table is mine. (حددناها)"] },
      { h: "لما نسيبها فاضية", p: "مفيش أداة خالص في حالات: الجمع العام (Cats are nice)، الأسماء اللي مش بتتعد (Water is life)، والأسماء المجردة (Life is hard). الغلطة الشائعة إن الطالب يحط the في كل مكان." },
      { h: "الجمع", p: "القاعدة العامة: زوّد s. لكن فيه شواذ لازم تحفظها.", list: ["book → books، car → cars", "box → boxes، watch → watches (بعد s, x, ch, sh)", "city → cities، baby → babies (ساكن + y)", "man → men، woman → women، child → children، person → people", "foot → feet، tooth → teeth"] },
      { h: "أسماء مش بتتجمع", p: "فيه أسماء في الإنجليزي مفرد دايمًا: information, advice, news, money, water, bread. ما ينفعش تقول informations أو advices.", note: "«معلومات» = information، من غير s. و«نصيحة» = advice، والجمع برضه advice." }
    ],
    examples: [
      { en: "I need a pen and an eraser.", ar: "محتاج قلم وممحاة." },
      { en: "She is an engineer.", ar: "هي مهندسة." },
      { en: "The teacher is in the class.", ar: "المدرس في الفصل." },
      { en: "There are three children here.", ar: "فيه تلات أطفال هنا." },
      { en: "I need some information about the course.", ar: "محتاج معلومات عن الكورس." },
      { en: "Books are expensive in Egypt.", ar: "الكتب غالية في مصر." }
    ],
    simple: [
      { tag: "articles", title: "قاعدة سريعة", text: "أول مرة تتكلم عن حاجة → a/an. تاني مرة → the. حاجة عامة بالجمع → من غير أداة." },
      { tag: "plural", title: "لو نسيت الجمع", text: "زوّد s في الآخر. لو الكلمة بتخلص بـ s/x/ch/sh زوّد es. لو بتخلص بساكن + y، حوّل الـ y لـ ies." }
    ],
    exercises: [
      { id: "a1-3-e1", type: "mcq", tag: "articles", q: "I have ____ apple.", options: ["a", "an", "the", "—"], answer: 1, why: "apple بتبدأ بصوت متحرك، فـ an." },
      { id: "a1-3-e2", type: "mcq", tag: "articles", q: "He is ____ university student.", options: ["a", "an", "the", "—"], answer: 0, why: "university صوتها بيبدأ بـ /y/، يعني ساكن." },
      { id: "a1-3-e3", type: "mcq", tag: "articles", q: "I saw a film yesterday. ____ film was very long.", options: ["A", "An", "The", "—"], answer: 2, why: "تاني ذكر لفيلم معروف، فـ the." },
      { id: "a1-3-e4", type: "mcq", tag: "plural", q: "جمع box:", options: ["boxs", "boxes", "boxies", "box"], answer: 1, why: "بعد x بنزوّد es." },
      { id: "a1-3-e5", type: "mcq", tag: "plural", q: "جمع child:", options: ["childs", "childes", "children", "childrens"], answer: 2, why: "child شاذة، جمعها children." },
      { id: "a1-3-e6", type: "mcq", tag: "articles", q: "أي جملة صح؟", options: ["I need informations.", "I need an information.", "I need information.", "I need the informations."], answer: 2, why: "information مش بتتجمع وبتيجي من غير أداة." },
      { id: "a1-3-w1", type: "write", tag: "articles", q: "حط الأداة الصح: I eat ____ egg every morning.", accept: ["an"], hint: "صوت متحرك", why: "an egg." },
      { id: "a1-3-w2", type: "write", tag: "plural", q: "اكتب جمع city", accept: ["cities"], hint: "ساكن + y", why: "city → cities." },
      { id: "a1-3-w3", type: "write", tag: "plural", q: "اكتب جمع person", accept: ["people", "persons"], hint: "شاذة", why: "person → people (و persons بتستخدم في السياق الرسمي بس)." }
    ],
    harder: [
      { id: "a1-3-h1", type: "mcq", tag: "articles", q: "He waited for ____ hour.", options: ["a", "an", "the", "—"], answer: 1, why: "hour بتبدأ بصوت متحرك لأن h صامتة." },
      { id: "a1-3-h2", type: "mcq", tag: "articles", q: "أي جملة فيها غلطة؟", options: ["The sun is hot.", "I like music.", "She is a honest person.", "We need an umbrella."], answer: 2, why: "honest بتبدأ بصوت متحرك، الصح an honest person." },
      { id: "a1-3-h3", type: "write", tag: "plural", q: "اكتب جمع woman", accept: ["women"], hint: "شاذة", why: "woman → women (نطقها ويمِن)." }
    ]
  });

  L.push({
    id: "a1-4", level: "A1", title: "الأرقام والوقت والتاريخ", sub: "من 1 لـ 100، والساعة، والشهور", minutes: 12, basics: true,
    goals: ["تعدّ وتقرأ الأرقام", "تسأل وتقول الساعة", "تكتب التاريخ والشهر صح"],
    sections: [
      { h: "الأرقام", p: "من 1 لـ 12 لازم تحفظهم. من 13 لـ 19 بنضيف teen والتشديد على الآخر. العقود بتنتهي بـ ty والتشديد على الأول. الفرق بين thirteen و thirty هو الفرق بين 13 و 30، والتشديد هو اللي بيفرّق.", list: ["13 thirteen / 30 thirty", "14 fourteen / 40 forty", "15 fifteen / 50 fifty", "100 = a hundred، 1000 = a thousand"] },
      { h: "الساعة", p: "فيه طريقتين: رقمية (seven fifteen) وتقليدية (quarter past seven). الاتنين مفهومين، والتقليدية أكتر في الكلام اليومي.", list: ["7:00 → seven o'clock", "7:15 → quarter past seven", "7:30 → half past seven", "7:45 → quarter to eight", "7:20 → twenty past seven"] },
      { h: "السؤال عن الوقت", p: "«كام الساعة؟» = What time is it? أو What's the time? والرد بيبدأ بـ It's: <b>It's half past six.</b>", note: "لو عايز تسأل عن ميعاد حاجة: What time does it start?" },
      { h: "التاريخ", p: "الشهور بحرف كبير: January, February... والتاريخ بيتقرأ بالترتيب الشهر ثم اليوم: <b>December 2nd</b> أو <b>the 2nd of December</b>. السنة بتتقري رقمين رقمين: 2026 = twenty twenty-six.", list: ["الأيام: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday", "حروف الجر: on Monday، in December، at 7 o'clock"] }
    ],
    examples: [
      { en: "I have twenty-three books.", ar: "عندي تلاتة وعشرين كتاب." },
      { en: "It's half past nine.", ar: "الساعة تسعة ونص." },
      { en: "My birthday is on December 2nd.", ar: "عيد ميلادي يوم 2 ديسمبر." },
      { en: "The class starts at eight o'clock.", ar: "الحصة بتبدأ الساعة تمانية." },
      { en: "We will meet on Friday.", ar: "هنتقابل يوم الجمعة." },
      { en: "There are thirty students in the class.", ar: "فيه تلاتين طالب في الفصل." }
    ],
    simple: [
      { tag: "numbers", title: "لو بتلخبط 13 و 30", text: "thirTEEN فيها تشديد في الآخر ومدّة أطول. THIRty فيها تشديد في الأول. اسمع الآخر: teen = عشرات صغيرة، ty = عقود." },
      { tag: "time", title: "الساعة بسهولة", text: "الدقايق الأولى (1-30) بتقول past الساعة اللي قبلها. الدقايق (31-59) بتقول to الساعة اللي بعدها. وربع = quarter، ونص = half." }
    ],
    exercises: [
      { id: "a1-4-e1", type: "mcq", tag: "numbers", q: "«forty» معناها إيه؟", options: ["14", "4", "40", "44"], answer: 2, why: "forty = 40، و fourteen = 14." },
      { id: "a1-4-e2", type: "mcq", tag: "numbers", q: "إزاي بنكتب 15 بالإنجليزي؟", options: ["fifty", "fifteen", "fiveteen", "fifth"], answer: 1, why: "fifteen = 15، و fifty = 50." },
      { id: "a1-4-e3", type: "mcq", tag: "time", q: "الساعة 6:30 بتتقال إزاي؟", options: ["half past six", "quarter past six", "half to six", "six half"], answer: 0, why: "half past six = ستة ونص." },
      { id: "a1-4-e4", type: "mcq", tag: "time", q: "الساعة 8:45 بتتقال إزاي؟", options: ["quarter past eight", "quarter to nine", "half past eight", "quarter to eight"], answer: 1, why: "ربع إلا تسعة = quarter to nine." },
      { id: "a1-4-e5", type: "mcq", tag: "dates", q: "أي حرف جر صح: ____ Monday", options: ["in", "on", "at", "of"], answer: 1, why: "الأيام بتاخد on." },
      { id: "a1-4-e6", type: "mcq", tag: "dates", q: "أي حرف جر صح: ____ 7 o'clock", options: ["in", "on", "at", "by"], answer: 2, why: "الساعات بتاخد at." },
      { id: "a1-4-w1", type: "write", tag: "numbers", q: "اكتب الرقم 30 بالحروف", accept: ["thirty"], hint: "بـ ty", why: "thirty = 30." },
      { id: "a1-4-w2", type: "write", tag: "time", q: "كمّل: It's quarter ____ seven. (7:15)", accept: ["past"], hint: "الدقايق الأولانية", why: "quarter past seven = 7:15." },
      { id: "a1-4-w3", type: "write", tag: "dates", q: "اكتب اسم الشهر الأول في السنة بالإنجليزي", accept: ["january"], hint: "بيبدأ بـ J", why: "January = يناير." }
    ],
    harder: [
      { id: "a1-4-h1", type: "mcq", tag: "numbers", q: "«three hundred and five» = ", options: ["305", "350", "3005", "35"], answer: 0, why: "three hundred = 300، plus five = 305." },
      { id: "a1-4-h2", type: "mcq", tag: "dates", q: "أي جملة مكتوبة صح؟", options: ["I was born in 2 December.", "I was born on December 2nd.", "I was born at December 2.", "I was born December on 2."], answer: 1, why: "التاريخ الكامل بياخد on." },
      { id: "a1-4-h3", type: "write", tag: "time", q: "اكتب 9:45 بالطريقة التقليدية (كلمتين + الساعة)", accept: ["quarter to ten"], hint: "ربع إلا عشرة", why: "quarter to ten = 9:45." }
    ]
  });

  L.push({
    id: "r-a1", level: "A1", kind: "review", title: "مراجعة المستوى A1", sub: "كل أساسيات البداية في اختبار واحد", minutes: 15,
    covers: ["a1-1", "a1-2", "a1-3", "a1-4"],
    sections: [
      { h: "قبل ما تبدأ", p: "المراجعة دي مش درس جديد. دي أسئلة من الأربع دروس اللي فاتوا، مخلوطة ومرتّبة بشكل مختلف، عشان نتأكد إن اللي اتعلمته ثبت مش مجرد إنك عدّيت الدرس." },
      { h: "نصيحة", p: "لو غلطت في سؤال، مش مشكلة. السؤال هيرجعلك تاني في «مراجعة الأخطاء» بعد يوم أو اتنين، وهتفضل ترجعله لحد ما تثبت." }
    ],
    examples: [],
    simple: [],
    exercises: [],
    harder: []
  });
})();
