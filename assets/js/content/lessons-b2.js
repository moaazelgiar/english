/* لغة كل يوم — محتوى المستوى B2 (الطلاقة) */
(function () {
  "use strict";
  window.App = window.App || {};
  var L = (window.App.LESSONS = window.App.LESSONS || []);

  L.push({
    id: "b2-1", level: "B2", title: "الجمل الشرطية", sub: "if / unless — الأنواع الأربعة", minutes: 18,
    goals: ["تفرّق بين أنواع الشرط الأربعة", "تستخدم الشكل الصح لكل نوع", "تتكلم عن افتراضات مستحيلة"],
    sections: [
      { h: "النوع صفر: حقيقة", p: "لو الشرط بيحصل دايمًا ونفس النتيجة، الاتنين مضارع بسيط: <b>If you heat water, it boils.</b> ده للحقائق العلمية والقواعد العامة." },
      { h: "النوع الأول: احتمال حقيقي", p: "شرط ممكن يحصل في المستقبل: <b>if + مضارع بسيط، ثم will + مصدر</b>. <b>If it rains, we will stay home.</b> خد بالك: مفيش will بعد if.", note: "الغلطة الأشهر: «If it will rain». الصح: If it rains." },
      { h: "النوع التاني: افتراض غير واقعي", p: "حاجة مش حقيقية دلوقتي أو احتمالها ضعيف: <b>if + ماضي بسيط، ثم would + مصدر</b>. <b>If I had money, I would travel.</b> و be بتتحول لـ were مع كل الضمائر في الأسلوب الرسمي: If I were you." },
      { h: "النوع التالت: ندم على الماضي", p: "حاجة كانت ممكن تحصل في الماضي بس محصلتش: <b>if + had + تصريف تالت، ثم would have + تصريف تالت</b>. <b>If I had studied, I would have passed.</b>" },
      { h: "unless ولو", p: "unless = if not. <b>I won't go unless you come</b> = مش هروح لو إنت مجتش. ولاحظ إن unless بتنفي الشرط من غير ما تكتب not." }
    ],
    examples: [
      { en: "If you press this button, the machine stops.", ar: "لو ضغطت الزرار ده، الماكينة تقف." },
      { en: "If I see him, I'll tell him.", ar: "لو شفته، هقوله." },
      { en: "If I were you, I would apologize.", ar: "لو كنت مكانك، كنت اعتذرت." },
      { en: "If she had left earlier, she wouldn't have missed the train.", ar: "لو كانت مشيت بدري، مكانتش فاتت القطر." },
      { en: "We won't start unless everyone arrives.", ar: "مش هنبدأ لو الكل مجاش." },
      { en: "If I had more time, I would learn another language.", ar: "لو كان عندي وقت أكتر، كنت اتعلمت لغة تانية." }
    ],
    simple: [
      { tag: "conditionals", title: "الأنواع في جدول صغير", text: "حقيقة: مضارع + مضارع. مستقبل محتمل: مضارع + will. افتراض دلوقتي: ماضي + would. ندم على الماضي: had + تصريف تالت + would have." },
      { tag: "conditionals-if", title: "قاعدة واحدة تحلّ نص المشكلة", text: "بعد if مفيش will ومفيش would. دايمًا if + زمن عادي (مضارع أو ماضي أو had)." }
    ],
    exercises: [
      { id: "b2-1-e1", type: "mcq", tag: "conditionals", q: "If it ____ tomorrow, we'll cancel the trip.", options: ["will rain", "rains", "rained", "would rain"], answer: 1, why: "النوع الأول: مضارع بعد if." },
      { id: "b2-1-e2", type: "mcq", tag: "conditionals", q: "If I ____ you, I would take the offer.", options: ["am", "was", "were", "will be"], answer: 2, why: "النوع التاني: were مع كل الضمائر." },
      { id: "b2-1-e3", type: "mcq", tag: "conditionals", q: "If he had studied, he ____ the exam.", options: ["would pass", "would have passed", "will pass", "passes"], answer: 1, why: "النوع التالت: would have + تصريف تالت." },
      { id: "b2-1-e4", type: "mcq", tag: "conditionals-if", q: "أنهي جملة فيها الغلط؟", options: ["If I see her, I'll tell her.", "If it rains, we stay home.", "If I will see her, I tell her.", "If you heat ice, it melts."], answer: 2, why: "مفيش will بعد if." },
      { id: "b2-1-e5", type: "mcq", tag: "conditionals", q: "I won't come ____ you invite me.", options: ["unless", "if", "if not", "without"], answer: 0, why: "unless = if not." },
      { id: "b2-1-e6", type: "mcq", tag: "conditionals", q: "أنهي نوع بيعبر عن حقيقة علمية؟", options: ["النوع صفر", "الأول", "التاني", "التالت"], answer: 0, why: "النوع صفر للحقائق." },
      { id: "b2-1-w1", type: "write", tag: "conditionals", q: "كمّل: If I ____ (have) money, I would buy it.", accept: ["had"], hint: "النوع التاني", why: "If I had money..." },
      { id: "b2-1-w2", type: "write", tag: "conditionals", q: "كمّل: If you study, you ____ (pass).", accept: ["will pass", "you'll pass", "wll pass"], hint: "النوع الأول", why: "will pass." },
      { id: "b2-1-w3", type: "write", tag: "conditionals", q: "ترجم: «لو كنت مكانك، كنت ساعدته»", accept: ["if i were you i would help him", "if i were you, i would help him", "if i was you i would help him"], hint: "If I were you...", why: "If I were you, I would help him." }
    ],
    harder: [
      { id: "b2-1-h1", type: "mcq", tag: "conditionals", q: "«لو عرفت بدري، كنت جيت» تبقى:", options: ["If I knew, I would come.", "If I had known, I would have come.", "If I know, I will come.", "If I would know, I came."], answer: 1, why: "ندم على الماضي = النوع التالت." },
      { id: "b2-1-h2", type: "mcq", tag: "conditionals", q: "أي جملة معناها «مش هكلمه إلا لو اعتذر»؟", options: ["I won't call him if he apologizes.", "I won't call him unless he apologizes.", "I will call him unless he apologizes.", "I don't call him if he apologizes."], answer: 1, why: "unless = إلا لو." },
      { id: "b2-1-h3", type: "write", tag: "conditionals", q: "كمّل: If she ____ (not / be) so busy, she would join us.", accept: ["weren't", "wasn't", "were not", "was not"], hint: "نفي were", why: "If she weren't so busy..." }
    ]
  });

  L.push({
    id: "b2-2", level: "B2", title: "المبني للمجهول", sub: "be + التصريف التالت", minutes: 15,
    goals: ["تحوّل الجملة من المعلوم للمجهول", "تعرف إمتى المجهول أنسب", "تستخدمه في كل الأزمنة"],
    sections: [
      { h: "الفكرة", p: "في المبني للمعلوم الفاعل هو اللي بيعمل الفعل. في المجهول، اللي حصل عليه الفعل بيبقى في الأول، والفاعل ممكن يتشال لو مش مهم أو مش معروف. الشكل دايمًا: <b>be + تصريف تالت</b>." },
      { h: "في كل زمن", p: "المشكلة إن be بيتصرف، والتصريف التالت ثابت.", list: ["مضارع بسيط: The room is cleaned every day.", "ماضي بسيط: The letter was sent yesterday.", "مستقبل: The results will be announced tomorrow.", "مضارع تام: The work has been finished.", "مستمر: The road is being repaired.", "مع الأفعال الناقصة: It must be done today."] },
      { h: "إمتى نستخدمه", p: "لما الفاعل مش معروف (My phone was stolen)، أو مش مهم (The bridge was built in 1990)، أو لما نكون عايزين نركّز على الحدث نفسه في الكتابة الرسمية والعلمية." },
      { h: "by", p: "لو عايز تقول مين عمل الفعل، استخدم by في الآخر: <b>The book was written by Naguib Mahfouz.</b> لكن في أغلب الكلام بنسيبه." }
    ],
    examples: [
      { en: "English is spoken all over the world.", ar: "الإنجليزي بيتكلم في كل حتة في العالم." },
      { en: "The building was built in 1990.", ar: "المبنى اتبنى سنة 1990." },
      { en: "My bag has been stolen.", ar: "شنطتي اتسرقت." },
      { en: "The meeting will be held on Sunday.", ar: "الاجتماع هيتعمل يوم الحد." },
      { en: "This song was written by my friend.", ar: "الأغنية دي كتبها صاحبي." },
      { en: "The problem must be solved today.", ar: "المشكلة لازم تتحل النهاردة." }
    ],
    simple: [
      { tag: "passive", title: "خطوتين بس", text: "١) شيل الفاعل وحط المفعول في الأول. ٢) حط be في نفس زمن الجملة + الفعل في التصريف التالت." },
      { tag: "passive-tenses", title: "لو نسيت الزمن", text: "الزمن بيتحدد من be مش من الفعل. is = مضارع، was = ماضي، will be = مستقبل، has been = تام." }
    ],
    exercises: [
      { id: "b2-2-e1", type: "mcq", tag: "passive", q: "The letter ____ yesterday.", options: ["sent", "was sent", "is sent", "has sent"], answer: 1, why: "ماضي مجهول: was + sent." },
      { id: "b2-2-e2", type: "mcq", tag: "passive", q: "English ____ in many countries.", options: ["speaks", "is spoken", "is speaking", "spoke"], answer: 1, why: "مضارع مجهول: is + spoken." },
      { id: "b2-2-e3", type: "mcq", tag: "passive-tenses", q: "The results ____ tomorrow.", options: ["announce", "will be announced", "will announce", "are announcing"], answer: 1, why: "مستقبل مجهول: will be + تصريف تالت." },
      { id: "b2-2-e4", type: "mcq", tag: "passive-tenses", q: "The work ____ already ____.", options: ["has / finished", "has / been finished", "is / finish", "have / been finished"], answer: 1, why: "تام مجهول: has been + تصريف تالت." },
      { id: "b2-2-e5", type: "mcq", tag: "passive", q: "إيه المجهول من «Someone stole my bike»؟", options: ["My bike stole.", "My bike was stolen.", "My bike is steal.", "My bike has stole."], answer: 1, why: "was stolen." },
      { id: "b2-2-e6", type: "mcq", tag: "passive", q: "أي جملة مكتوبة غلط؟", options: ["The road is being repaired.", "It must be done today.", "The book was wrote by him.", "They were invited."], answer: 2, why: "was wrote غلط: was written." },
      { id: "b2-2-w1", type: "write", tag: "passive", q: "حوّل للمجهول: They built the house in 2005.", accept: ["the house was built in 2005"], hint: "was + built", why: "The house was built in 2005." },
      { id: "b2-2-w2", type: "write", tag: "passive-tenses", q: "كمّل: The email ____ (send) already. (مضارع تام مجهول)", accept: ["has been sent"], hint: "has been", why: "has been sent." },
      { id: "b2-2-w3", type: "write", tag: "passive", q: "اكتب التصريف التالت: speak", accept: ["spoken"], hint: "شاذ", why: "speak → spoke → spoken." }
    ],
    harder: [
      { id: "b2-2-h1", type: "mcq", tag: "passive-tenses", q: "إيه المجهول من «They are painting the wall»؟", options: ["The wall is painted.", "The wall is being painted.", "The wall has painted.", "The wall was painting."], answer: 1, why: "مستمر مجهول: is being + تصريف تالت." },
      { id: "b2-2-h2", type: "mcq", tag: "passive", q: "أي جملة الأنسب في تقرير علمي؟", options: ["We did the test twice.", "The test was done twice.", "Somebody did the test twice.", "They do the test twice."], answer: 1, why: "الكتابة العلمية بتفضّل المجهول." },
      { id: "b2-2-h3", type: "write", tag: "passive", q: "حوّل: Shakespeare wrote Hamlet.", accept: ["hamlet was written by shakespeare"], hint: "was written by", why: "Hamlet was written by Shakespeare." }
    ]
  });

  L.push({
    id: "b2-3", level: "B2", title: "الكلام المنقول", sub: "He said that...", minutes: 15,
    goals: ["تنقل كلام حد تاني صح", "تغيّر الأزمنة والضمائر", "تنقل سؤال وأمر"],
    sections: [
      { h: "الفكرة", p: "لما بتنقل كلام حد، الكلام بيتحرك خطوة للخلف في الزمن، لأنك بتتكلم عن وقت فات. <b>«I am tired» → He said he was tired.</b>", list: ["مضارع بسيط → ماضي بسيط", "مضارع مستمر → ماضي مستمر", "ماضي بسيط → ماضي تام (had + تصريف تالت)", "will → would، can → could، may → might"] },
      { h: "الضمائر والزمن والكلمات", p: "لازم تغيّر تلات حاجات: الضمير، والزمن، وكلمات الزمان والمكان.", list: ["today → that day، tomorrow → the next day", "yesterday → the day before", "here → there، now → then", "this → that، these → those"] },
      { h: "الأسئلة", p: "السؤال بيتحوّل لجملة عادية بترتيب الفاعل ثم الفعل، ومن غير علامة استفهام: <b>«Where do you live?» → He asked where I lived.</b> ولو السؤال بـ do/does/did، بيختفي." },
      { h: "الأوامر", p: "الأمر بيتحوّل لـ to + مصدر: <b>«Sit down» → She told me to sit down.</b> والنفي: not to. <b>He told me not to go.</b>", note: "الفرق بين said و told: said من غير مفعول (He said that...)، و told لازم معاه مفعول (He told me that...)." }
    ],
    examples: [
      { en: "She said she was busy.", ar: "قالت إنها كانت مشغولة." },
      { en: "He told me he would call later.", ar: "قاللي إنه هيتصل بعدين." },
      { en: "They asked if I had finished.", ar: "سألوني إذا كنت خلصت." },
      { en: "The teacher told us to be quiet.", ar: "المدرس قالنا نسكت." },
      { en: "He said he had seen that film before.", ar: "قال إنه شاف الفيلم ده قبل كده." },
      { en: "She asked where I lived.", ar: "سألتني ساكن فين." }
    ],
    simple: [
      { tag: "reported", title: "خطوتين", text: "١) انزّل الزمن خطوة. ٢) غيّر الضمير والكلمات الزمنية. لو الكلام لسه صح، ممكن تسيب الزمن زي ما هو." },
      { tag: "reported-q", title: "السؤال المنقول", text: "بيبقى جملة عادية: asked + كلمة السؤال + فاعل + فعل. ومفيش do/does/did ومفيش علامة استفهام." }
    ],
    exercises: [
      { id: "b2-3-e1", type: "mcq", tag: "reported", q: "«I am hungry» → She said she ____ hungry.", options: ["is", "was", "were", "be"], answer: 1, why: "مضارع بسيط → ماضي بسيط." },
      { id: "b2-3-e2", type: "mcq", tag: "reported", q: "«I will help you» → He said he ____ help me.", options: ["will", "would", "can", "did"], answer: 1, why: "will → would." },
      { id: "b2-3-e3", type: "mcq", tag: "reported-q", q: "«Where do you work?» → He asked where I ____.", options: ["work", "worked", "do work", "working"], answer: 1, why: "المضارع البسيط بيرجع ماضي، والـ do بتختفي." },
      { id: "b2-3-e4", type: "mcq", tag: "reported", q: "«Sit down» → She told me ____ down.", options: ["sit", "to sit", "sitting", "sat"], answer: 1, why: "الأمر = to + مصدر." },
      { id: "b2-3-e5", type: "mcq", tag: "reported", q: "أي جملة تعدّها صح؟", options: ["He said me he was tired.", "He told me he was tired.", "He said to me that tired.", "He told that he was tired."], answer: 1, why: "told + مفعول." },
      { id: "b2-3-e6", type: "mcq", tag: "reported", q: "«I saw him yesterday» → She said she ____ him the day before.", options: ["saw", "had seen", "has seen", "sees"], answer: 1, why: "ماضي بسيط → ماضي تام." },
      { id: "b2-3-w1", type: "write", tag: "reported", q: "كمّل: «I can swim» → He said he ____ swim.", accept: ["could"], hint: "can → ?", why: "can → could." },
      { id: "b2-3-w2", type: "write", tag: "reported", q: "كمّل: «Don't go» → He told me ____ to go.", accept: ["not"], hint: "النفي في الأمر المنقول", why: "not to go." },
      { id: "b2-3-w3", type: "write", tag: "reported-q", q: "نقل السؤال: «Are you ready?» → He asked ____ I was ready.", accept: ["if", "whether"], hint: "سؤال مغلق", why: "He asked if / whether I was ready." }
    ],
    harder: [
      { id: "b2-3-h1", type: "mcq", tag: "reported", q: "«I'm meeting her tomorrow» → He said he ____ her the next day.", options: ["is meeting", "was meeting", "met", "would meeting"], answer: 1, why: "مضارع مستمر → ماضي مستمر." },
      { id: "b2-3-h2", type: "mcq", tag: "reported-q", q: "«Did you finish?» → She asked me ____ I had finished.", options: ["that", "if", "did", "what"], answer: 1, why: "سؤال نعم/لا بيتنقل بـ if / whether." },
      { id: "b2-3-h3", type: "write", tag: "reported", q: "نقل: «I have lost my keys» (said) → He said he ____ his keys.", accept: ["had lost"], hint: "تام → ماضي تام", why: "He said he had lost his keys." }
    ]
  });

  L.push({
    id: "b2-4", level: "B2", title: "الروابط والجمل الوصلية", sub: "which / who / although / however", minutes: 15,
    goals: ["توصل جملتين بضمير وصل", "تستخدم although / however / because", "تكتب فقرة مترابطة"],
    sections: [
      { h: "ضمائر الوصل", p: "بدل ما تقول جملتين قصيرين، اربطهم. who للناس، which للأشياء، whose للملكية، where للمكان، that للاتنين في الكلام العادي.", list: ["The man who lives next door is a doctor.", "The book which I bought is very useful.", "The girl whose father is a teacher is my friend.", "The city where I was born is small."] },
      { h: "التنازل والسبب", p: "although / though + جملة كاملة: <b>Although it was raining, we went out.</b> لأنها رابطة، بتاخد جملة، مش كلمة واحدة. but بتربط جملتين على نفس المستوى، ومينفعش تستخدم although و but في نفس الجملة." },
      { h: "however و therefore", p: "however = لكن مع ذلك، وبتحتاج فاصلة وبعدها جملة كاملة. therefore = لذلك. الاتنين أدوات كتابة، مش كلام شفوي.", note: "however مش زي but في المكان: بتيجي في أول الجملة أو بعد فاصلة، مش في النص من غير علامات." },
      { h: "الترابط", p: "الفقرة الجيدة فيها تنظيم: أولًا / secondly، بعدين / then، في النهاية / finally. والأهم: كل جملة مرتبطة باللي قبلها بفكرة، مش بمجرد رابطة." }
    ],
    examples: [
      { en: "The man who helped me was very kind.", ar: "الراجل اللي ساعدني كان طيب جدًا." },
      { en: "This is the house where I grew up.", ar: "ده البيت اللي كبرت فيه." },
      { en: "Although she was tired, she finished the work.", ar: "رغم إنها كانت تعبانة، خلصت الشغل." },
      { en: "It was raining. However, we went out.", ar: "كانت بتمطر. مع ذلك خرجنا." },
      { en: "He studied hard, so he passed.", ar: "درس بجد، فعشان كده نجح." },
      { en: "The phone which I bought last week is broken.", ar: "الموبايل اللي اشتريته الأسبوع اللي فات باظ." }
    ],
    simple: [
      { tag: "relative", title: "who ولا which؟", text: "who للناس. which للأشياء. that للاتنين في الكلام العادي. لو محتار، اسأل: ده إنسان؟ آه → who." },
      { tag: "linking", title: "الروابط اللي بتلخبط", text: "although + جملة، ومينفعش معاها but. however بتبدأ جملة جديدة بفاصلة. because بسبب، so نتيجة." }
    ],
    exercises: [
      { id: "b2-4-e1", type: "mcq", tag: "relative", q: "The woman ____ called you is my aunt.", options: ["which", "who", "where", "whose"], answer: 1, why: "للناس بنستخدم who." },
      { id: "b2-4-e2", type: "mcq", tag: "relative", q: "This is the shop ____ sells old books.", options: ["who", "which", "where", "whose"], answer: 1, why: "المحل شيء، فـ which." },
      { id: "b2-4-e3", type: "mcq", tag: "relative", q: "The student ____ bag was stolen is here.", options: ["who", "which", "whose", "where"], answer: 2, why: "الملكية = whose." },
      { id: "b2-4-e4", type: "mcq", tag: "linking", q: "____ it was late, he kept working.", options: ["Although", "However", "Because of", "Despite"], answer: 0, why: "Although + جملة كاملة." },
      { id: "b2-4-e5", type: "mcq", tag: "linking", q: "من الجمل دي، أنهي واحدة صح؟", options: ["Although he was tired, but he worked.", "Although he was tired, he worked.", "He was tired although but he worked.", "Although he was tired however he worked."], answer: 1, why: "مينفعش although مع but." },
      { id: "b2-4-e6", type: "mcq", tag: "linking", q: "I was late. ____, I missed the beginning.", options: ["Although", "Therefore", "Because", "Unless"], answer: 1, why: "نتيجة = Therefore." },
      { id: "b2-4-w1", type: "write", tag: "relative", q: "كمّل: The car ____ I bought is red. (شيء)", accept: ["which", "that"], hint: "للأشياء", why: "which / that." },
      { id: "b2-4-w2", type: "write", tag: "relative", q: "كمّل: The city ____ I live is Cairo.", accept: ["where"], hint: "مكان", why: "where." },
      { id: "b2-4-w3", type: "write", tag: "linking", q: "ترجم: «رغم إنه كان تعبان، جه»", accept: ["although he was tired he came", "although he was tired, he came", "he came although he was tired"], hint: "Although", why: "Although he was tired, he came." }
    ],
    harder: [
      { id: "b2-4-h1", type: "mcq", tag: "relative", q: "أنهي جملة فيها غلطة؟", options: ["The book which I read was good.", "The man which helped me was kind.", "The place where we met is closed.", "The girl whose phone rang is my sister."], answer: 1, why: "للناس who، مش which." },
      { id: "b2-4-h2", type: "mcq", tag: "linking", q: "أفضل رابطة: «The plan was expensive. ____, it was the only option.»", options: ["Because", "However", "So that", "Unless"], answer: 1, why: "تعارض بسيط = However." },
      { id: "b2-4-h3", type: "write", tag: "linking", q: "كمّل: He studied hard, ____ he passed. (نتيجة)", accept: ["so"], hint: "نتيجة مباشرة", why: "so = عشان كده." }
    ]
  });

  L.push({
    id: "r-b2", level: "B2", kind: "review", title: "مراجعة المستوى B2", sub: "الشرط والمجهول والكلام المنقول والروابط", minutes: 18,
    covers: ["b2-1", "b2-2", "b2-3", "b2-4"],
    sections: [
      { h: "قبل ما تبدأ", p: "المستوى ده هو اللي بيفرّق بين اللي «فاهم إنجليزي» واللي «بيستخدمه». المراجعة دي بتختبر التركيبات الأربعة مع بعض في جمل حقيقية." }
    ],
    examples: [], simple: [], exercises: [], harder: []
  });
})();
