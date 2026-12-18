/* لغة كل يوم — محتوى المستوى A2 (الأساسيات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var L = (window.App.LESSONS = window.App.LESSONS || []);

  L.push({
    id: "a2-1", level: "A2", title: "المضارع البسيط", sub: "do / does في المضارع البسيط", minutes: 15, basics: true,
    goals: ["تستخدم المضارع البسيط للعادات والحقائق", "تضيف s مع he / she / it", "تعمل سؤال ونفي بـ do / does"],
    sections: [
      { h: "إمتى نستخدمه؟", p: "المضارع البسيط مش معناه «دلوقتي». معناه: حاجة بتحصل بشكل متكرر، أو حقيقة ثابتة، أو حالة مستمرة. لو تقدر تحط «كل يوم» أو «دايمًا» في الجملة، يبقى الزمن ده هو الصح.", list: ["I study English every day. (عادة)", "Water boils at 100 degrees. (حقيقة)", "She lives in Cairo. (حالة ثابتة)"] },
      { h: "قاعدة الـ s", p: "مع I / you / we / they الفعل بيبقى زي ما هو. مع he / she / it بنزوّد s. دي أهم قاعدة في الدرس، وهي أكتر حاجة الطلاب بينسوها في الكلام.", list: ["I play → he plays", "you go → she goes (بعد o)", "we watch → he watches (بعد ch)", "they study → she studies (ساكن + y)"] },
      { h: "النفي", p: "بنستخدم don't مع I / you / we / they، و doesn't مع he / she / it. وأهم نقطة: الفعل بعد doesn't بيرجع للمصدر من غير s. الغلطة الشهيرة: «She doesn't likes coffee» — الصح doesn't like." },
      { h: "السؤال", p: "Do / Does في أول الجملة، والفعل مصدر: <b>Do you work here?</b> — <b>Does he speak Arabic?</b> والإجابة القصيرة: Yes, I do / No, she doesn't." },
      { h: "ظروف التكرار", p: "always, usually, often, sometimes, rarely, never. مكانها قبل الفعل الأساسي وبعد be: <b>I always drink tea</b> لكن <b>I am always tired</b>.", note: "never لوحدها نفي، فمينفعش تقول I don't never." }
    ],
    examples: [
      { en: "I drink coffee every morning.", ar: "بشرب قهوة كل صباح." },
      { en: "She works in a hospital.", ar: "هي بتشتغل في مستشفى." },
      { en: "He doesn't like fish.", ar: "هو مش بيحب السمك." },
      { en: "Do you speak English?", ar: "بتتكلم إنجليزي؟" },
      { en: "We usually study at night.", ar: "إحنا عادة بندرس بالليل." },
      { en: "My father goes to work by bus.", ar: "أبويا بيروح الشغل بالباص." }
    ],
    simple: [
      { tag: "present-simple-s", title: "لو نسيت الـ s", text: "he / she / it → الفعل بياخد s. غير كده من غير s. جرب تقول الجملة وتحط صباعك على «هو» أو «هي» — لو حطيت، زوّد s." },
      { tag: "present-simple-do", title: "السؤال والنفي", text: "do مع أنا/إنت/إحنا/هم. does مع هو/هي. ولما تحط does، الفعل بيرجع بسيط من غير s." }
    ],
    exercises: [
      { id: "a2-1-e1", type: "mcq", tag: "present-simple-s", q: "My brother ____ football every Friday.", options: ["play", "plays", "playing", "is play"], answer: 1, why: "brother = he، فالفعل بياخد s." },
      { id: "a2-1-e2", type: "mcq", tag: "present-simple-do", q: "____ she work with you?", options: ["Do", "Does", "Is", "Are"], answer: 1, why: "she بتاخد does في السؤال." },
      { id: "a2-1-e3", type: "mcq", tag: "present-simple-do", q: "He doesn't ____ TV in the morning.", options: ["watches", "watch", "watching", "watched"], answer: 1, why: "بعد doesn't الفعل مصدر من غير s." },
      { id: "a2-1-e4", type: "mcq", tag: "present-simple-s", q: "She ____ to school by bus.", options: ["go", "goes", "gos", "going"], answer: 1, why: "go + es مع she." },
      { id: "a2-1-e5", type: "mcq", tag: "present-simple-use", q: "أي جملة فيها استخدام صح للمضارع البسيط؟", options: ["I am knowing him.", "I know him very well.", "I knowing him.", "I do know him yesterday."], answer: 1, why: "know فعل حالة، بييجي في المضارع البسيط ومش في المستمر." },
      { id: "a2-1-e6", type: "mcq", tag: "present-simple-s", q: "They ____ in Cairo.", options: ["lives", "live", "living", "is live"], answer: 1, why: "they من غير s." },
      { id: "a2-1-w1", type: "write", tag: "present-simple-s", q: "كمّل: She ____ (study) English every day.", accept: ["studies"], hint: "ساكن + y", why: "study → studies." },
      { id: "a2-1-w2", type: "write", tag: "present-simple-do", q: "كمّل: ____ you like tea? (اكتب الفعل المساعد)", accept: ["do"], hint: "you", why: "Do you like tea?" },
      { id: "a2-1-w3", type: "write", tag: "present-simple-do", q: "حوّل للنفي: She likes coffee.", accept: ["she doesn't like coffee", "she does not like coffee", "she doesnt like coffee"], hint: "doesn't + مصدر", why: "She doesn't like coffee." }
    ],
    harder: [
      { id: "a2-1-h1", type: "mcq", tag: "present-simple-do", q: "أي جملة فيها الغلط؟", options: ["Does he play tennis?", "She doesn't eat meat.", "Do they lives here?", "I don't understand."], answer: 2, why: "بعد do الفعل مصدر: Do they live here?" },
      { id: "a2-1-h2", type: "mcq", tag: "present-simple-use", q: "«أنا دايمًا بنسى مفاتيحي» تبقى:", options: ["I am always forgetting my keys.", "I always forget my keys.", "I always forgetting my keys.", "I forget always my keys."], answer: 1, why: "always قبل الفعل الأساسي، والمضارع البسيط للعادة." },
      { id: "a2-1-h3", type: "write", tag: "present-simple-do", q: "اكتب سؤال: (he / speak / French)", accept: ["does he speak french"], hint: "Does + فاعل + مصدر", why: "Does he speak French?" }
    ]
  });

  L.push({
    id: "a2-2", level: "A2", title: "المضارع المستمر", sub: "am / is / are + ing", minutes: 14, basics: true,
    goals: ["تفرّق بين المستمر والبسيط", "تكوّن الجملة بـ ing صح", "تستخدمه للمستقبل القريب"],
    sections: [
      { h: "الفكرة", p: "المضارع المستمر بيوصف حاجة بتحصل دلوقتي، في اللحظة اللي بتتكلم فيها، أو حاجة مؤقتة. الشكل: <b>be + فعل + ing</b>. الـ be مش اختياري، هو نص الزمن.", list: ["I am studying now.", "She is working this week.", "They are waiting outside."] },
      { h: "إزاي نضيف ing", p: "القاعدة العامة: زوّد ing. لكن فيه تغييرات إملائية لازم تعرفها.", list: ["work → working (عادي)", "make → making (e في الآخر بتتشال)", "run → running (حرف ساكن واحد بعد متحرك واحد: الحرف بيتضاعف)", "study → studying (y بتفضل)", "lie → lying"] },
      { h: "الفرق عن البسيط", p: "السؤال الحاسم: ده شيء ثابت ومتكرر، ولا حاصل دلوقتي؟ «I work in a bank» شغلي، «I am working from home today» النهاردة بس. الفرق ده هو أهم حاجة في الدرس.", note: "أفعال الحالة زي know, like, want, need, believe مش بتاخد ing. مينفعش أقول I am wanting." },
      { h: "للمستقبل القريب", p: "بنستخدمه كمان لخطة مؤكدة في المستقبل القريب: <b>I'm meeting him tomorrow</b> — يعني الميعاد متحدد." },
      { h: "النفي والسؤال", p: "النفي بـ not بعد be: She isn't working. والسؤال بقلب be: <b>Are you listening?</b>" }
    ],
    examples: [
      { en: "I'm studying English right now.", ar: "بدرس إنجليزي دلوقتي." },
      { en: "He isn't sleeping, he's reading.", ar: "هو مش نايم، هو بيقرأ." },
      { en: "Are you listening to me?", ar: "إنت سامعني؟" },
      { en: "They're playing outside.", ar: "هم بيلعبوا برة." },
      { en: "She's meeting her friend tomorrow.", ar: "هي هتقابل صاحبتها بكرة." },
      { en: "We're staying at a hotel this week.", ar: "إحنا قاعدين في فندق الأسبوع ده." }
    ],
    simple: [
      { tag: "present-cont", title: "الشكل في سطر", text: "فاعل + am/is/are + فعل + ing. لو الـ be ناقص، الجملة غلط." },
      { tag: "present-cont-vs-simple", title: "سؤال واحد يفرّق", text: "اسأل نفسك: بتحصل دلوقتي بس، ولا كل يوم؟ دلوقتي = مستمر. كل يوم = بسيط." }
    ],
    exercises: [
      { id: "a2-2-e1", type: "mcq", tag: "present-cont", q: "Look! It ____ outside.", options: ["rains", "is raining", "rain", "raining"], answer: 1, why: "حاصل دلوقتي، فمستمر." },
      { id: "a2-2-e2", type: "mcq", tag: "present-cont", q: "They ____ TV at the moment.", options: ["watch", "are watching", "is watching", "watches"], answer: 1, why: "they + are + watching." },
      { id: "a2-2-e3", type: "mcq", tag: "present-cont-vs-simple", q: "My father ____ to work every day.", options: ["is going", "goes", "going", "go"], answer: 1, why: "every day = عادة، فبسيط." },
      { id: "a2-2-e4", type: "mcq", tag: "present-cont", q: "She ____ dinner now.", options: ["cooks", "is cooking", "cook", "cooking"], answer: 1, why: "now = مستمر." },
      { id: "a2-2-e5", type: "mcq", tag: "present-cont-vs-simple", q: "أي جملة غلط؟", options: ["I am knowing the answer.", "I know the answer.", "She is reading a book.", "We are working today."], answer: 0, why: "know فعل حالة، مينفعش معاه ing." },
      { id: "a2-2-e6", type: "mcq", tag: "present-cont", q: "إيه النفي الصح لـ «He is working»؟", options: ["He not working.", "He isn't working.", "He doesn't working.", "He don't work."], answer: 1, why: "not بعد is → isn't." },
      { id: "a2-2-w1", type: "write", tag: "present-cont", q: "كمّل: run + ing = ____", accept: ["running"], hint: "الحرف بيتضاعف", why: "run → running." },
      { id: "a2-2-w2", type: "write", tag: "present-cont", q: "كمّل: I ____ (study) now.", accept: ["am studying", "i am studying"], hint: "be + ing", why: "I am studying now." },
      { id: "a2-2-w3", type: "write", tag: "present-cont", q: "كمّل: make + ing = ____", accept: ["making"], hint: "الـ e بتتشال", why: "make → making." }
    ],
    harder: [
      { id: "a2-2-h1", type: "mcq", tag: "present-cont-vs-simple", q: "«بشتغل في بنك» (شغلي الثابت) تبقى:", options: ["I am working in a bank.", "I work in a bank.", "I working in a bank.", "I do working in a bank."], answer: 1, why: "شغل ثابت = مضارع بسيط." },
      { id: "a2-2-h2", type: "mcq", tag: "present-cont", q: "أي جملة بتوصف خطة مستقبلية؟", options: ["I'm seeing the doctor tomorrow.", "I see the doctor every month.", "I saw the doctor.", "I have seen the doctor."], answer: 0, why: "المستمر + ظرف مستقبل = خطة مؤكدة." },
      { id: "a2-2-h3", type: "write", tag: "present-cont", q: "اكتب سؤال: (you / listen) ?", accept: ["are you listening"], hint: "be قبل الفاعل", why: "Are you listening?" }
    ]
  });

  L.push({
    id: "a2-3", level: "A2", title: "الماضي البسيط والأفعال الشاذة", sub: "worked / went / saw", minutes: 16, basics: true,
    goals: ["تكوّن الماضي المنتظم بـ ed", "تحفظ أهم الأفعال الشاذة", "تعمل نفي وسؤال بـ did"],
    sections: [
      { h: "الفكرة", p: "الماضي البسيط لحاجة خلصت في وقت معروف في الماضي: yesterday, last week, in 2020, two days ago. لو فيه وقت ماضي محدد، الزمن ده هو الصح." },
      { h: "المنتظم", p: "زوّد ed على الفعل: work → worked. مع تغييرات إملائية: like → liked (e موجودة أصلًا، زوّد d بس)، study → studied (ساكن + y)، stop → stopped (الحرف بيتضاعف)." },
      { h: "الشاذة", p: "أفعال كتير مش بتاخد ed، وبتتغير شكلها. مفيش قاعدة، بس فيه الأهم اللي لازم تحفظه:", list: ["go → went، come → came", "see → saw، eat → ate، drink → drank", "take → took، give → gave، make → made", "have → had، do → did، say → said", "buy → bought، think → thought، bring → brought", "be → was / were"] },
      { h: "النفي والسؤال", p: "بنستخدم did (اللي هي ماضي do) وبنرجّع الفعل للمصدر. <b>I didn't go</b> مش I didn't went. و <b>Did you see him?</b> مش Did you saw.", note: "القاعدة الذهبية: did بياخد المصدر دايمًا. لو كتبت الفعل في الماضي بعد did، الجملة غلط." },
      { h: "كان / كانوا", p: "was مع I / he / she / it، و were مع you / we / they. النفي wasn't / weren't، والسؤال Was he...? / Were they...?" }
    ],
    examples: [
      { en: "I visited my grandmother yesterday.", ar: "زرت جدتي امبارح." },
      { en: "She went to the market last Friday.", ar: "هي راحت السوق الجمعة اللي فاتت." },
      { en: "We didn't watch the match.", ar: "إحنا مشفناش الماتش." },
      { en: "Did you finish your homework?", ar: "خلصت الواجب؟" },
      { en: "They were at home last night.", ar: "كانوا في البيت امبارح بالليل." },
      { en: "He bought a new phone two weeks ago.", ar: "هو اشترى موبايل جديد من أسبوعين." }
    ],
    simple: [
      { tag: "past-simple", title: "لو نسيت", text: "فعل عادي → زوّد ed. فعل شاذ → شكله بيتغير، احفظه. ونفي/سؤال → did + المصدر." },
      { tag: "past-simple-did", title: "did بياكل الماضي", text: "أول ما تحط did أو didn't، الفعل بيرجع بسيط: didn't go، did you eat. مفيش ed ومفيش شكل شاذ بعدها." }
    ],
    exercises: [
      { id: "a2-3-e1", type: "mcq", tag: "past-simple", q: "I ____ to the cinema last night.", options: ["go", "went", "gone", "going"], answer: 1, why: "go شاذة: went." },
      { id: "a2-3-e2", type: "mcq", tag: "past-simple-did", q: "She didn't ____ the email.", options: ["read", "readed", "reads", "reading"], answer: 0, why: "بعد didn't الفعل مصدر." },
      { id: "a2-3-e3", type: "mcq", tag: "past-simple-did", q: "____ you see him yesterday?", options: ["Do", "Did", "Was", "Were"], answer: 1, why: "سؤال في الماضي بـ Did." },
      { id: "a2-3-e4", type: "mcq", tag: "past-simple", q: "They ____ at the park yesterday.", options: ["was", "were", "are", "been"], answer: 1, why: "they + were." },
      { id: "a2-3-e5", type: "mcq", tag: "past-simple", q: "He ____ a new car last month.", options: ["buy", "buyed", "bought", "buys"], answer: 2, why: "buy شاذة: bought." },
      { id: "a2-3-e6", type: "mcq", tag: "past-simple", q: "أي جملة من دول صح؟", options: ["I didn't went there.", "I didn't go there.", "I not went there.", "I don't went there."], answer: 1, why: "didn't + مصدر." },
      { id: "a2-3-w1", type: "write", tag: "past-simple", q: "اكتب ماضي: study", accept: ["studied"], hint: "y → ied", why: "study → studied." },
      { id: "a2-3-w2", type: "write", tag: "past-simple", q: "اكتب ماضي: see", accept: ["saw"], hint: "شاذ", why: "see → saw." },
      { id: "a2-3-w3", type: "write", tag: "past-simple-did", q: "حوّل للسؤال: You watched the film.", accept: ["did you watch the film", "did you watch the film?"], hint: "Did + فاعل + مصدر", why: "Did you watch the film?" }
    ],
    harder: [
      { id: "a2-3-h1", type: "mcq", tag: "past-simple", q: "«من يومين» تبقى:", options: ["since two days", "two days ago", "in two days", "for two days"], answer: 1, why: "ago = قبل، للوقت الماضي." },
      { id: "a2-3-h2", type: "mcq", tag: "past-simple-did", q: "فين الجملة الغلط؟", options: ["Did she call you?", "We didn't have time.", "He didn't went home.", "I saw him last week."], answer: 2, why: "didn't went → didn't go." },
      { id: "a2-3-h3", type: "write", tag: "past-simple", q: "اكتب ماضي: think", accept: ["thought"], hint: "شاذ", why: "think → thought." }
    ]
  });

  L.push({
    id: "a2-4", level: "A2", title: "حروف الجر: in / on / at", sub: "المكان والزمان", minutes: 13, basics: true,
    goals: ["تختار in / on / at للمكان", "تختارهم للزمان", "تعرف التعبيرات الثابتة"],
    sections: [
      { h: "المكان", p: "الفكرة الأساسية: in = جوه، on = على سطح أو على خط، at = نقطة محددة.", list: ["in the room, in Egypt, in the car", "on the table, on the wall, on the bus (وسيلة نقل كبيرة)", "at the door, at the bus stop, at school (مكان كنشاط)"] },
      { h: "الزمان", p: "نفس المنطق: in لفترة واسعة، on ليوم، at لساعة.", list: ["in December, in 2026, in the morning, in summer", "on Monday, on December 2nd, on my birthday", "at 7 o'clock, at night, at noon, at the weekend (بريطاني)"] },
      { h: "تعبيرات ثابتة", p: "فيه تعبيرات ملهاش قاعدة، بتتحفظ: at home, at work, at school, on time (في الميعاد), in time (قبل الميعاد), on the phone, in a hurry, by car, by bus, on foot.", note: "by car من غير the، لكن in the car لو قاعد جواها. الاتنين صح بمعنى مختلف." },
      { h: "أخطاء شائعة", p: "«في البيت» = at home مش in home. «بالعربية» = by car مش with car. «يوم الجمعة» = on Friday مش in Friday." }
    ],
    examples: [
      { en: "I'll see you on Friday.", ar: "هشوفك يوم الجمعة." },
      { en: "She is at home now.", ar: "هي في البيت دلوقتي." },
      { en: "The keys are on the table.", ar: "المفاتيح على الترابيزة." },
      { en: "We met in 2020.", ar: "اتقابلنا سنة 2020." },
      { en: "He goes to school by bus.", ar: "بيروح المدرسة بالباص." },
      { en: "I'll call you at 8 o'clock.", ar: "هكلمك الساعة تمانية." }
    ],
    simple: [
      { tag: "prepositions", title: "المنطق في سطر", text: "in = جوه / فترة كبيرة. on = على / يوم. at = نقطة / ساعة." },
      { tag: "prepositions-fixed", title: "لو محتار", text: "at home، at work، at school، on Friday، at 7، in December. احفظهم كتعبير واحد مش كلمة كلمة." }
    ],
    exercises: [
      { id: "a2-4-e1", type: "mcq", tag: "prepositions", q: "I was born ____ 2010.", options: ["in", "on", "at", "by"], answer: 0, why: "السنة بتاخد in." },
      { id: "a2-4-e2", type: "mcq", tag: "prepositions", q: "The book is ____ the table.", options: ["in", "on", "at", "to"], answer: 1, why: "على السطح = on." },
      { id: "a2-4-e3", type: "mcq", tag: "prepositions", q: "We have a lesson ____ Monday.", options: ["in", "at", "on", "by"], answer: 2, why: "الأيام = on." },
      { id: "a2-4-e4", type: "mcq", tag: "prepositions-fixed", q: "He is ____ home.", options: ["in", "on", "at", "to"], answer: 2, why: "at home تعبير ثابت." },
      { id: "a2-4-e5", type: "mcq", tag: "prepositions", q: "She is waiting ____ the bus stop.", options: ["in", "on", "at", "by"], answer: 2, why: "نقطة محددة = at." },
      { id: "a2-4-e6", type: "mcq", tag: "prepositions-fixed", q: "I go to work ____ car.", options: ["by", "with", "in", "on"], answer: 0, why: "by car = بالعربية." },
      { id: "a2-4-w1", type: "write", tag: "prepositions", q: "كمّل: ____ the morning", accept: ["in"], hint: "فترة", why: "in the morning." },
      { id: "a2-4-w2", type: "write", tag: "prepositions", q: "كمّل: ____ night", accept: ["at"], hint: "تعبير ثابت", why: "at night." },
      { id: "a2-4-w3", type: "write", tag: "prepositions-fixed", q: "ترجم: «أنا في البيت» (at/in/on)", accept: ["i am at home", "i'm at home", "im at home"], hint: "at home", why: "I am at home." }
    ],
    harder: [
      { id: "a2-4-h1", type: "mcq", tag: "prepositions", q: "أي جملة سليمة؟", options: ["I will see you in Friday.", "I will see you on Friday.", "I will see you at Friday.", "I will see you by Friday."], answer: 1, why: "الأيام بتاخد on." },
      { id: "a2-4-h2", type: "mcq", tag: "prepositions-fixed", q: "«وصل في الميعاد» تبقى:", options: ["He arrived in time.", "He arrived on time.", "He arrived at time.", "He arrived by time."], answer: 1, why: "on time = بالظبط في الميعاد." },
      { id: "a2-4-h3", type: "write", tag: "prepositions", q: "كمّل: The cat is ____ the box. (جوه)", accept: ["in"], hint: "جوه", why: "in the box." }
    ]
  });

  L.push({
    id: "r-a2", level: "A2", kind: "review", title: "مراجعة المستوى A2", sub: "الأزمنة الأساسية وحروف الجر في اختبار واحد", minutes: 15,
    covers: ["a2-1", "a2-2", "a2-3", "a2-4"],
    sections: [
      { h: "قبل ما تبدأ", p: "أسئلة مخلوطة من الأربع دروس. لو لقيت نفسك بتفكر «ده بسيط ولا مستمر؟» فأنت في المكان الصح — القرار ده هو مهارة الدرس." }
    ],
    examples: [], simple: [], exercises: [], harder: []
  });
})();
