/* لغة كل يوم — محتوى المستوى B1 (التواصل) */
(function () {
  "use strict";
  window.App = window.App || {};
  var L = (window.App.LESSONS = window.App.LESSONS || []);

  L.push({
    id: "b1-1", level: "B1", title: "المضارع التام مقابل الماضي البسيط", sub: "have done / did", minutes: 16,
    goals: ["تفرّق بين الزمنين بقاعدة واضحة", "تستخدم for و since صح", "تتكلم عن خبرة في حياتك"],
    sections: [
      { h: "السؤال الحاسم", p: "قبل أي جملة، اسأل: أنا بتكلم عن <b>وقت محدد في الماضي</b> ولا عن <b>نتيجة بتأثر على دلوقتي</b>؟ الوقت المحدد (yesterday, in 2019, last week) بيجبرك تستخدم الماضي البسيط. مفيش وقت محدد + النتيجة مهمة = مضارع تام." },
      { h: "شكل المضارع التام", p: "<b>have / has + التصريف التالت</b>. التصريف التالت هو الشكل اللي بييجي بعد have: seen, gone, done, eaten, written. الأفعال المنتظمة بتاخد ed زي الماضي، والشاذة ليها شكل تالت مختلف.", list: ["go → went → gone", "see → saw → seen", "write → wrote → written", "do → did → done", "take → took → taken"] },
      { h: "for و since", p: "for + مدة (for three years)، since + نقطة بداية (since 2020). الاتنين مع المضارع التام، مش مع الماضي البسيط.", note: "«أنا ساكن هنا من 2020» = I have lived here since 2020. مش I live here since." },
      { h: "ever / never / just / already / yet", p: "الكلمات دي بتدل على المضارع التام في الخبرة والنتيجة القريبة: <b>Have you ever been to Alexandria?</b> — <b>I've just finished.</b> — <b>She hasn't arrived yet.</b>", list: ["yet في النفي والسؤال بس", "already في الإثبات", "just = حالًا / من شوية"] },
      { h: "الفرق في المعنى", p: "«I lost my keys» — ضاعت مني (وقت محدد، الموقف خلص). «I've lost my keys» — ضاعت ومعايا مشكلة دلوقتي. نفس الحدث، لكن النتيجة اللي بتهم السامع مختلفة." }
    ],
    examples: [
      { en: "I have lived in Cairo for ten years.", ar: "ساكن في القاهرة من عشر سنين." },
      { en: "She has just finished her work.", ar: "هي خلصت شغلها حالًا." },
      { en: "Have you ever eaten sushi?", ar: "جربت السوشي قبل كده؟" },
      { en: "We went to Alexandria last summer.", ar: "رُحنا إسكندرية الصيف اللي فات." },
      { en: "I haven't seen him since Monday.", ar: "مشوفتهوش من يوم الاتنين." },
      { en: "He has already left.", ar: "هو مشي خلاص." }
    ],
    simple: [
      { tag: "present-perfect", title: "لو نسيت الفرق", text: "شوف الجملة فيها وقت محدد؟ آه → ماضي بسيط. لا، والنتيجة بتأثر دلوقتي → مضارع تام (have + تصريف تالت)." },
      { tag: "for-since", title: "for و since", text: "for + مدة (سنتين، 3 أيام). since + يوم أو سنة بدأت منها. الاتنين مع المضارع التام." }
    ],
    exercises: [
      { id: "b1-1-e1", type: "mcq", tag: "present-perfect", q: "I ____ my keys. I can't open the door.", options: ["lost", "have lost", "lose", "am losing"], answer: 1, why: "النتيجة بتأثر دلوقتي (مش قادر أفتح)، فمضارع تام." },
      { id: "b1-1-e2", type: "mcq", tag: "present-perfect", q: "She ____ to Paris in 2019.", options: ["has been", "went", "has gone", "goes"], answer: 1, why: "وقت محدد (2019) = ماضي بسيط." },
      { id: "b1-1-e3", type: "mcq", tag: "for-since", q: "We have known each other ____ 2018.", options: ["for", "since", "from", "during"], answer: 1, why: "since + نقطة بداية." },
      { id: "b1-1-e4", type: "mcq", tag: "for-since", q: "He has worked here ____ five years.", options: ["since", "for", "from", "ago"], answer: 1, why: "for + مدة." },
      { id: "b1-1-e5", type: "mcq", tag: "present-perfect", q: "____ you ever ____ a horse?", options: ["Did / ride", "Have / ridden", "Have / rode", "Has / ride"], answer: 1, why: "ever مع المضارع التام، والتصريف التالت ridden." },
      { id: "b1-1-e6", type: "mcq", tag: "present-perfect", q: "أي جملة مافيهاش غلطة؟", options: ["I have seen him yesterday.", "I saw him yesterday.", "I have saw him yesterday.", "I did seen him yesterday."], answer: 1, why: "yesterday وقت محدد = ماضي بسيط." },
      { id: "b1-1-w1", type: "write", tag: "present-perfect", q: "كمّل: He ____ (finish) his homework. (مضارع تام)", accept: ["has finished"], hint: "has + تصريف تالت", why: "He has finished." },
      { id: "b1-1-w2", type: "write", tag: "for-since", q: "كمّل: I have lived here ____ 2020.", accept: ["since"], hint: "نقطة بداية", why: "since 2020." },
      { id: "b1-1-w3", type: "write", tag: "present-perfect", q: "اكتب التصريف التالت: write", accept: ["written"], hint: "شاذ", why: "write → wrote → written." }
    ],
    harder: [
      { id: "b1-1-h1", type: "mcq", tag: "present-perfect", q: "إيه الفرق بين «I have eaten» و«I ate»؟", options: ["مفيش فرق", "التانية بوقت محدد في الماضي", "الأولى للمستقبل", "التانية غلط"], answer: 1, why: "ate مرتبطة بوقت ماضي محدد أو موقف خلص." },
      { id: "b1-1-h2", type: "mcq", tag: "present-perfect", q: "She hasn't called me ____.", options: ["yet", "already", "just", "ever"], answer: 0, why: "yet في النفي." },
      { id: "b1-1-h3", type: "write", tag: "present-perfect", q: "ترجم: «أنا عشت في القاهرة لخمس سنين» (لسه ساكن)", accept: ["i have lived in cairo for five years", "i've lived in cairo for five years", "ive lived in cairo for five years"], hint: "have + lived", why: "I have lived in Cairo for five years." }
    ]
  });

  L.push({
    id: "b1-2", level: "B1", title: "المستقبل: will و going to", sub: "قرار / خطة / توقع", minutes: 14,
    goals: ["تفرّق بين will و going to", "تستخدم المضارع المستمر للمواعيد", "تتكلم عن توقعاتك"],
    sections: [
      { h: "will", p: "بنستخدم will في ثلاث حالات: قرار لحظي (اتاخد وقت الكلام)، وعد، وتوقع مبني على رأي. <b>I'll help you</b> (قرار في اللحظة). <b>I'll call you tomorrow</b> (وعد). <b>I think it will rain</b> (توقع)." },
      { h: "going to", p: "بنستخدم going to لخطة اتقررت قبل الكلام، أو توقع مبني على دليل شايفه قدامك. <b>I'm going to study medicine</b> (خطة قديمة). <b>Look at those clouds — it's going to rain</b> (دليل).", note: "الفرق مش في الوقت، الفرق في «إمتى اتقرر» أو «إيه اللي بنى التوقع»." },
      { h: "المضارع المستمر للمواعيد", p: "لو الميعاد متحدد مع حد أو في جدول، المضارع المستمر أنسب: <b>I'm meeting Ahmed at 6</b>. ده أوضح من I will meet." },
      { h: "النفي والسؤال", p: "will not = won't. والسؤال: Will you...? و going to: Are you going to...? الإجابة القصيرة: Yes, I will / No, I'm not." }
    ],
    examples: [
      { en: "I'll answer the phone.", ar: "هرد على التليفون. (قرار لحظي)" },
      { en: "We're going to move next month.", ar: "هننتقل الشهر الجاي. (خطة)" },
      { en: "Look! He's going to fall.", ar: "بص! هو هيقع. (دليل قدامنا)" },
      { en: "I'm seeing the doctor on Tuesday.", ar: "هشوف الدكتور يوم التلات. (ميعاد)" },
      { en: "I won't tell anyone.", ar: "مش هقول لحد." },
      { en: "Will you come with us?", ar: "هتيجي معانا؟" }
    ],
    simple: [
      { tag: "future", title: "will ولا going to؟", text: "قرار في اللحظة أو وعد → will. خطة متقررة قبل الكلام أو دليل شايفه → going to. ميعاد متحدد → مضارع مستمر." },
      { tag: "future-neg", title: "النفي", text: "will not = won't. am/is/are not going to = مش هعمل." }
    ],
    exercises: [
      { id: "b1-2-e1", type: "mcq", tag: "future", q: "The phone is ringing. I ____ it.", options: ["am going to answer", "will answer", "answer", "answered"], answer: 1, why: "قرار لحظي = will." },
      { id: "b1-2-e2", type: "mcq", tag: "future", q: "We ____ visit our uncle next Friday. (خطة متفق عليها)", options: ["are going to", "will", "are", "going"], answer: 0, why: "خطة متفق عليها = going to." },
      { id: "b1-2-e3", type: "mcq", tag: "future", q: "Look at the sky! It ____ rain.", options: ["will", "is going to", "is", "would"], answer: 1, why: "توقع بدليل شايفه = going to." },
      { id: "b1-2-e4", type: "mcq", tag: "future", q: "I ____ meet him at 7. We agreed yesterday.", options: ["will", "am meeting", "meet", "am going"], answer: 1, why: "ميعاد متحدد = مضارع مستمر." },
      { id: "b1-2-e5", type: "mcq", tag: "future-neg", q: "اختصار will not إيه؟", options: ["willn't", "won't", "wont'", "will not't"], answer: 1, why: "won't." },
      { id: "b1-2-e6", type: "mcq", tag: "future", q: "أي جملة اتكتبت صح؟", options: ["I will going to travel.", "I am going to travel.", "I going to travel.", "I will to travel."], answer: 1, why: "be + going to + مصدر." },
      { id: "b1-2-w1", type: "write", tag: "future-neg", q: "كمّل: I ____ tell anyone. (will + not)", accept: ["won't", "will not", "wont"], hint: "اختصار", why: "I won't tell anyone." },
      { id: "b1-2-w2", type: "write", tag: "future", q: "كمّل: She ____ (going to / study) medicine.", accept: ["is going to study"], hint: "is + going to", why: "She is going to study medicine." },
      { id: "b1-2-w3", type: "write", tag: "future", q: "ترجم: «هتصل بيك بكرة» (وعد)", accept: ["i will call you tomorrow", "i'll call you tomorrow", "ill call you tomorrow", "i will call you tomorrow."], hint: "will", why: "I'll call you tomorrow." }
    ],
    harder: [
      { id: "b1-2-h1", type: "mcq", tag: "future", q: "«أنا هسافر الشهر الجاي» — السفر متخطط له من زمان:", options: ["I'll travel next month.", "I'm going to travel next month.", "I travel next month.", "I would travel next month."], answer: 1, why: "خطة سابقة = going to." },
      { id: "b1-2-h2", type: "mcq", tag: "future", q: "في أي جملة will غلط؟", options: ["I'll help you with that.", "I think she will pass.", "I'll meet the manager at 5 — we agreed.", "It will probably rain."], answer: 2, why: "ميعاد متفق عليه = مضارع مستمر أو going to." },
      { id: "b1-2-h3", type: "write", tag: "future", q: "اكتب سؤال: (you / going to / come) ?", accept: ["are you going to come"], hint: "Are + you + going to", why: "Are you going to come?" }
    ]
  });

  L.push({
    id: "b1-3", level: "B1", title: "المقارنة والتفضيل", sub: "bigger / the biggest", minutes: 13,
    goals: ["تقارن بين حاجتين", "تختار الأفضل من مجموعة", "تستخدم as ... as"],
    sections: [
      { h: "المقارنة بين اتنين", p: "صفة قصيرة (مقطع واحد) → زوّد er + than: <b>bigger than</b>. صفة طويلة (تلات مقاطع أو أكتر) → more + الصفة: <b>more expensive than</b>. الصفات اللي بتخلص بـ y بتحوّل الـ y لـ i: happy → happier.", list: ["fast → faster", "easy → easier", "beautiful → more beautiful", "good → better / bad → worse / far → further"] },
      { h: "التفضيل", p: "الأفضل من مجموعة: the + est للقصيرة، the most للطويلة. <b>the biggest</b>، <b>the most interesting</b>. وشواذ: the best، the worst." },
      { h: "as ... as", p: "للمساواة: as + صفة + as. <b>She is as tall as her brother.</b> والنفي: not as ... as = أقل من." },
      { h: "أخطاء شائعة", p: "مينفعش تجمع الاتنين: «more bigger» غلط. ومينفعش er مع صفة طويلة: «beautifuler» غلط.", note: "قاعدة سريعة: لو الصفة أكتر من مقطعين، استخدم more / the most وارتاح." }
    ],
    examples: [
      { en: "Cairo is bigger than Alexandria.", ar: "القاهرة أكبر من إسكندرية." },
      { en: "This book is more interesting than that one.", ar: "الكتاب ده أمتع من ده." },
      { en: "She is the best student in the class.", ar: "هي أحسن طالبة في الفصل." },
      { en: "My phone is as fast as yours.", ar: "موبايلي سريع زي بتاعك." },
      { en: "Today is hotter than yesterday.", ar: "النهاردة أحر من امبارح." },
      { en: "It's the most expensive restaurant in town.", ar: "ده أغلى مطعم في البلد." }
    ],
    simple: [
      { tag: "comparatives", title: "قاعدة واحدة", text: "صفة قصيرة → er + than. صفة طويلة → more + صفة + than. التفضيل → the + est أو the most." },
      { tag: "comparatives-common", title: "الشواذ اللي لازم تحفظها", text: "good → better → the best. bad → worse → the worst. far → further → the furthest." }
    ],
    exercises: [
      { id: "b1-3-e1", type: "mcq", tag: "comparatives", q: "This car is ____ than mine.", options: ["expensive", "more expensive", "most expensive", "expensiver"], answer: 1, why: "صفة طويلة → more." },
      { id: "b1-3-e2", type: "mcq", tag: "comparatives", q: "He is ____ than his brother.", options: ["tall", "taller", "more tall", "tallest"], answer: 1, why: "صفة قصيرة → er." },
      { id: "b1-3-e3", type: "mcq", tag: "comparatives", q: "She is the ____ student in the school.", options: ["better", "best", "good", "more good"], answer: 1, why: "good → best في التفضيل." },
      { id: "b1-3-e4", type: "mcq", tag: "comparatives", q: "فين الغلط في الجمل دي؟", options: ["This is more bigger.", "This is bigger.", "This is the biggest.", "This is as big as that."], answer: 0, why: "مينفعش more + er." },
      { id: "b1-3-e5", type: "mcq", tag: "comparatives", q: "My bag is ____ yours.", options: ["as heavy as", "as heavy than", "so heavy as", "heavy as"], answer: 0, why: "as + صفة + as للمساواة." },
      { id: "b1-3-e6", type: "mcq", tag: "comparatives", q: "مقارنة happy إزاي؟", options: ["happyer", "happier", "more happy", "happiest"], answer: 1, why: "y → ier." },
      { id: "b1-3-w1", type: "write", tag: "comparatives", q: "اكتب مقارنة: bad → ____", accept: ["worse"], hint: "شاذ", why: "bad → worse → the worst." },
      { id: "b1-3-w2", type: "write", tag: "comparatives", q: "كمّل: It's the ____ (interesting) film I've seen.", accept: ["most interesting"], hint: "صفة طويلة", why: "the most interesting." },
      { id: "b1-3-w3", type: "write", tag: "comparatives", q: "ترجم: «ده أرخص من ده» (cheap)", accept: ["this is cheaper than that", "this is cheaper than this", "it is cheaper than that"], hint: "cheap → cheaper", why: "This is cheaper than that." }
    ],
    harder: [
      { id: "b1-3-h1", type: "mcq", tag: "comparatives", q: "أنهي جملة صح؟", options: ["He is the most tall in the team.", "He is the tallest in the team.", "He is taller in the team.", "He is most tallest."], answer: 1, why: "tall قصيرة → tallest." },
      { id: "b1-3-h2", type: "mcq", tag: "comparatives", q: "«النهاردة أقل حر من امبارح»:", options: ["Today is not as hot as yesterday.", "Today is not hot as yesterday.", "Today is not as hotter as yesterday.", "Today is not the hottest yesterday."], answer: 0, why: "not as + صفة + as." },
      { id: "b1-3-h3", type: "write", tag: "comparatives", q: "اكتب تفضيل: good → the ____", accept: ["best"], hint: "شاذ", why: "the best." }
    ]
  });

  L.push({
    id: "b1-4", level: "B1", title: "الأفعال الناقصة", sub: "can / could / should / must / have to", minutes: 15,
    goals: ["تفرّق بين القدرة والسماح والالتزام", "تستخدم must و have to صح", "تعطي نصيحة بـ should"],
    sections: [
      { h: "can و could", p: "can = قادر أو مسموح: <b>I can swim</b>، <b>Can I go out?</b> could = القدرة في الماضي أو طلب مؤدب: <b>I could swim at five</b>، <b>Could you help me?</b>", note: "بعد الأفعال دي الفعل بيبقى مصدر من غير to: I can swim مش to swim." },
      { h: "must و have to", p: "الاتنين بيعنوا التزام، بس المصدر مختلف. must من المتكلم نفسه أو قاعدة داخلية: <b>I must call my mother</b>. have to من ظرف خارجي: <b>I have to wear a uniform at work</b>. والنفي مختلف تمامًا: mustn't = ممنوع، don't have to = مش لازم." },
      { h: "should", p: "للنصيحة: <b>You should sleep earlier.</b> النفي shouldn't = الأفضل ما تعملش. دي ألطف طريقة تنصح بيها حد من غير ما تفرض عليه." },
      { h: "might و may", p: "لاحتمال: <b>It might rain</b>، <b>She may be late</b>. النسبة أقل من will، ومش أكيد.", list: ["must = متأكد جدًا إنه صح", "might / may = ممكن", "can't = مستحيل / متأكد إنه غلط"] }
    ],
    examples: [
      { en: "I can speak a little English.", ar: "أقدر أتكلم إنجليزي شوية." },
      { en: "Could you open the window?", ar: "ممكن تفتح الشباك؟" },
      { en: "You should drink more water.", ar: "لازم تشرب مية أكتر. (نصيحة)" },
      { en: "I must finish this today.", ar: "لازم أخلص ده النهاردة." },
      { en: "You mustn't smoke here.", ar: "ممنوع التدخين هنا." },
      { en: "We don't have to come early.", ar: "مش لازم نيجي بدري." }
    ],
    simple: [
      { tag: "modals", title: "لو خلطت بينهم", text: "قدرة → can. نصيحة → should. التزام منك → must. التزام من برة → have to. ممنوع → mustn't. مش لازم → don't have to." },
      { tag: "modals-neg", title: "أخطر فرق", text: "mustn't = ممنوع تعملها. don't have to = ممكن تعملها بس مش مطلوبة. الاتنين مش نفس الحاجة." }
    ],
    exercises: [
      { id: "b1-4-e1", type: "mcq", tag: "modals", q: "You ____ see a doctor. You look ill.", options: ["should", "can", "mustn't", "might"], answer: 0, why: "نصيحة = should." },
      { id: "b1-4-e2", type: "mcq", tag: "modals", q: "I ____ swim when I was five.", options: ["can", "could", "must", "should"], answer: 1, why: "قدرة في الماضي = could." },
      { id: "b1-4-e3", type: "mcq", tag: "modals-neg", q: "You ____ smoke in the hospital. It's forbidden.", options: ["don't have to", "mustn't", "shouldn't", "can"], answer: 1, why: "ممنوع = mustn't." },
      { id: "b1-4-e4", type: "mcq", tag: "modals-neg", q: "It's a holiday, so we ____ get up early.", options: ["mustn't", "don't have to", "shouldn't", "can't"], answer: 1, why: "مش لازم = don't have to." },
      { id: "b1-4-e5", type: "mcq", tag: "modals", q: "____ you help me with this bag, please?", options: ["Could", "Must", "Should", "May"], answer: 0, why: "طلب مؤدب = Could." },
      { id: "b1-4-e6", type: "mcq", tag: "modals", q: "أي جملة من دول مكتوبة غلط؟", options: ["I can swim.", "I can to swim.", "I could swim.", "I should swim."], answer: 1, why: "بعد can الفعل مصدر من غير to." },
      { id: "b1-4-w1", type: "write", tag: "modals", q: "كمّل: You ____ study more. (نصيحة)", accept: ["should"], hint: "نصيحة", why: "You should study more." },
      { id: "b1-4-w2", type: "write", tag: "modals-neg", q: "كمّل: You ____ park here. It's not allowed. (ممنوع)", accept: ["mustn't", "must not", "mustnt"], hint: "ممنوع", why: "mustn't." },
      { id: "b1-4-w3", type: "write", tag: "modals", q: "ترجم: «ممكن تساعدني؟»", accept: ["can you help me", "could you help me", "can you help me?", "could you help me?"], hint: "Can / Could", why: "Can you help me? / Could you help me?" }
    ],
    harder: [
      { id: "b1-4-h1", type: "mcq", tag: "modals-neg", q: "«مش لازم تجيب كتاب» تبقى:", options: ["You mustn't bring a book.", "You don't have to bring a book.", "You can't bring a book.", "You shouldn't bring a book."], answer: 1, why: "مش لازم = don't have to." },
      { id: "b1-4-h2", type: "mcq", tag: "modals", q: "أنهي جملة بتعبر عن أعلى درجة تأكد؟", options: ["It might rain.", "It may rain.", "It must be raining — the ground is wet.", "It could rain."], answer: 2, why: "must هنا استنتاج قوي من دليل." },
      { id: "b1-4-h3", type: "write", tag: "modals", q: "كمّل: She ____ (have to) work on Saturday.", accept: ["has to"], hint: "she", why: "She has to work on Saturday." }
    ]
  });

  L.push({
    id: "r-b1", level: "B1", kind: "review", title: "مراجعة المستوى B1", sub: "الأزمنة المركّبة والمقارنات والنصائح", minutes: 16,
    covers: ["b1-1", "b1-2", "b1-3", "b1-4"],
    sections: [
      { h: "قبل ما تبدأ", p: "المراجعة دي بتختبر حاجة واحدة أهم من القواعد: هل بتعرف تختار الزمن المناسب في موقف حقيقي؟ الأسئلة هنا مواقف، مش قواعد مجردة." }
    ],
    examples: [], simple: [], exercises: [], harder: []
  });
})();
