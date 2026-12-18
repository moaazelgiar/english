/* لغة كل يوم — الفرنسية، A2 (تكملة) وبداية B1 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var L = (FR.lessons = FR.lessons || []);

  L.push({
    id: "fa2-4", level: "A2", title: "الضمائر: le, la, les, lui, leur", sub: "أشيل التكرار من الكلام", minutes: 14, basics: true,
    goals: ["تعوّض الاسم المفعول به بضمير", "تفرّق بين الضمير المباشر وغير المباشر", "تعرف مكان الضمير في الجملة"],
    sections: [
      { h: "ليه الضمائر", p: "الفرنسي بيكره التكرار. لو قلت «Je vois Karim. Je parle à Karim» ده تقيل. الصح: <b>Je le vois. Je lui parle.</b> الضمير بيشيل الاسم وبيسيب المعنى واضح." },
      { h: "المباشر: le, la, les", p: "لو الفعل بياخد مفعول به مباشرة (من غير حرف جر)، الضمير بيبقى <b>le</b> للمذكر، <b>la</b> للمؤنث، <b>les</b> للجمع. <b>Le livre ? Je le lis.</b> و <b>La lettre ? Je la lis.</b> وقبل حرف علة الـ le و la بيتحذفوا: <b>Je l'aime</b>." },
      { h: "غير المباشر: lui, leur", p: "لو الفعل بياخد <b>à</b> قبل الشخص (parler à، téléphoner à، donner à)، الضمير بيبقى <b>lui</b> للمفرد (مذكر أو مؤنث) و <b>leur</b> للجمع. <b>Je parle à Karim → Je lui parle.</b> و <b>Je parle aux enfants → Je leur parle.</b> لاحظ إن lui مش للمذكر بس، دي للمفرد عمومًا.", note: "فخ: «leur» واحدة للجمع، لكن «leurs» بالـ s صفة ملكية (بتاعتهم) — حاجة تانية خالص." },
      { h: "المكان في الجملة", p: "الضمير بيقف <b>قبل الفعل</b> المصرف، مش بعده زي الإنجليزي. <b>Je le vois</b> مش «je vois le». وفي النفي: <b>Je ne le vois pas</b> — الـ ne قبل الضمير، والـ pas بعد الفعل." },
      { h: "في الماضي", p: "مع الماضي المركب الضمير بيقف قبل الـ avoir: <b>Je l'ai vu</b>، <b>Je lui ai parlé</b>. وهنا تظهر حاجة مهمة: مع avoir، اسم المفعول بيتطابق مع المفعول اللي جه قبله: <b>La lettre ? Je l'ai lue.</b> التاء دي مش اختيارية." }
    ],
    examples: [
      { en: "Le film ? Je l'ai déjà vu.", ar: "الفيلم؟ أنا شفته قبل كده." },
      { en: "Je téléphone à ma mère → Je lui téléphone.", ar: "بتصل بأمي → بتصل بيها." },
      { en: "Les enfants ? Je les vois demain.", ar: "الأطفال؟ هشوفهم بكرة." },
      { en: "Il nous a parlé hier.", ar: "هو كلمنا امبارح." },
      { en: "Je ne la connais pas.", ar: "أنا مش عارفها." },
      { en: "Elle leur a donné les livres.", ar: "هي أدتهم الكتب." }
    ],
    simple: [
      { tag: "pronouns", title: "الضمائر في سطر", text: "بدون حرف جر: le / la / les. مع à: lui / leur. المكان دايمًا قبل الفعل." }
    ],
    exercises: [
      { id: "fa2-4-e1", type: "mcq", tag: "pronouns", q: "«الكتاب؟ أنا بقراه» إزاي؟", options: ["Je le lis", "Je la lis", "Je lui lis", "Je lis le"], answer: 0, why: "livre مذكر ومفعول مباشر: le." },
      { id: "fa2-4-e2", type: "mcq", tag: "pronouns", q: "«القصة؟ أنا بحبها» إزاي؟", options: ["Je le aime", "Je l'aime", "Je lui aime", "Je la aime"], answer: 1, why: "la قبل حرف علة بتبقى l'." },
      { id: "fa2-4-e3", type: "mcq", tag: "pronouns", q: "Je parle à mon frère →", options: ["Je le parle", "Je lui parle", "Je leur parle", "Je parle lui"], answer: 1, why: "parler à → ضمير غير مباشر: lui." },
      { id: "fa2-4-e4", type: "mcq", tag: "pronouns", q: "Je téléphone aux enfants →", options: ["Je les téléphone", "Je leur téléphone", "Je lui téléphone", "Je téléphone leur"], answer: 1, why: "جمع مع à → leur." },
      { id: "fa2-4-e5", type: "mcq", tag: "position", q: "فين مكان الضمير في النفي؟", options: ["Je ne le vois pas", "Je ne vois le pas", "Je le ne vois pas", "Je ne vois pas le"], answer: 0, why: "ne + ضمير + فعل + pas." },
      { id: "fa2-4-e6", type: "mcq", tag: "pronouns", q: "Les lettres ? Je ____ ai écrites.", options: ["les", "leur", "lui", "la"], answer: 0, why: "مفعول مباشر جمع: les، والمطابقة بانت في écrites." },
      { id: "fa2-4-w1", type: "write", tag: "pronouns", q: "اكمّل بالضمير: «بشوفه» (voir + le، ماضي)", accept: ["je l'ai vu", "je l ai vu"], hint: "l' + ai + vu", why: "je l'ai vu." },
      { id: "fa2-4-w2", type: "write", tag: "pronouns", q: "اكمّل: Je ____ parle. (للمفرد اللي بتكلمه)", accept: ["lui"], hint: "ضمير غير مباشر مفرد", why: "je lui parle." },
      { id: "fa2-4-w3", type: "write", tag: "pronouns", q: "اكمّل: Je ____ connais. (الأصدقاء)", accept: ["les"], hint: "جمع مباشر", why: "je les connais." }
    ],
    harder: [
      { id: "fa2-4-h1", type: "mcq", tag: "pronouns", q: "La lettre ? Je l'ai ____.", options: ["écrit", "écrite", "écrits", "écrites"], answer: 1, why: "المفعول (la lettre) جه قبل الفعل، فالمطابقة إجبارية: écrite." },
      { id: "fa2-4-h2", type: "mcq", tag: "pronouns", q: "فين الجملة الغلط؟", options: ["Je lui ai donné le livre", "Je les ai vus", "Je leur ai parlé", "Je lui ai parlé aux enfants"], answer: 3, why: "لو استخدمت leur مش محتاج aux enfants تاني — تكرار." },
      { id: "fa2-4-h3", type: "write", tag: "pronouns", q: "اكتب «كلمتهم» (parler à + eux، ماضي)", accept: ["je leur ai parlé", "je leur ai parle"], hint: "leur + ai + parlé", why: "je leur ai parlé." }
    ]
  });

  L.push({
    id: "fa2-5", level: "A2", kind: "review", title: "مراجعة A2", sub: "أفعال -er والماضي والضمائر", minutes: 15, basics: false,
    goals: ["تثبّت الماضي المركب بأنواعه", "تراجع الضمائر", "تتأكد إنك جاهز لـ B1"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: أفعال -er، الماضي مع avoir، الماضي مع être والمطابقة، والضمائر. المراجعة دي بتخلط الأربعة مع بعض في أسئلة زي اللي هتلاقيها في الشارع." },
      { h: "أهم تلات حاجات تفتكرها", p: "الأولى: المطابقة مع être إجبارية (elle est allée). التانية: مفيش مطابقة مع avoir إلا لو المفعول جه قبله (je l'ai vue). التالتة: الضمير قبل الفعل دايمًا.", list: ["être → مطابقة", "avoir → مفيش مطابقة (إلا لو المفعول قبل)", "الضمير قبل الفعل"] },
      { h: "اللي جاي في B1", p: "هتقابل الـ imparfait (الحالة والوصف)، والمستقبل، والضمائر y و en، والشرط. كلهم بيتبنوا على اللي انت عارفه دلوقتي، فمتقلقش." }
    ],
    examples: [
      { en: "Hier, je suis allé au marché et j'ai acheté des fruits.", ar: "امبارح رحت السوق واشتريت فاكهة." },
      { en: "Elle a pris le bus, puis elle est arrivée à huit heures.", ar: "هي ركبت الأتوبيس، وبعدين وصلت الساعة تمانية." },
      { en: "Je les ai vus hier, et je leur ai parlé.", ar: "شفتهم امبارح وكلمتهم." }
    ],
    simple: [
      { tag: "recap2", title: "ملخص A2 في سطر", text: "أفعال -er بنمط واحد، ماضي بـ avoir أو être، ومطابقة مع être، وضمائر قبل الفعل." }
    ],
    exercises: [
      { id: "fa2-5-e1", type: "mcq", tag: "recap2", q: "Nous ____ au cinéma hier. (aller)", options: ["avons allé", "sommes allés", "sommes allé", "avons allés"], answer: 1, why: "aller بـ être + مطابقة جمع: sommes allés." },
      { id: "fa2-5-e2", type: "mcq", tag: "recap2", q: "Elle a ____ une pizza. (manger)", options: ["mangé", "mangée", "mangés", "manger"], answer: 0, why: "مع avoir مفيش مطابقة: mangé." },
      { id: "fa2-5-e3", type: "mcq", tag: "recap2", q: "Tu ____ le français ? (parler)", options: ["parle", "parles", "parlez", "parlons"], answer: 1, why: "مع tu: parles." },
      { id: "fa2-5-e4", type: "mcq", tag: "recap2", q: "«بشوفهم» إزاي؟", options: ["Je les vois", "Je leur vois", "Je vois les", "Je lui vois"], answer: 0, why: "مفعول مباشر جمع: les." },
      { id: "fa2-5-e5", type: "mcq", tag: "recap2", q: "Ils sont ____ tôt. (partir)", options: ["parti", "partie", "partis", "parties"], answer: 2, why: "جمع مذكر: partis." },
      { id: "fa2-5-e6", type: "mcq", tag: "recap2", q: "Je ____ ai donné le livre. (للمفرد)", options: ["lui", "leur", "le", "la"], answer: 0, why: "donner à + مفرد → lui." },
      { id: "fa2-5-w1", type: "write", tag: "recap2", q: "اكمّل: J'____ fini mon travail.", accept: ["ai"], hint: "avoir مع je", why: "j'ai fini." },
      { id: "fa2-5-w2", type: "write", tag: "recap2", q: "اكتب «هي راحت» (aller)", accept: ["elle est allée", "elle est allee"], hint: "être + مطابقة", why: "elle est allée." },
      { id: "fa2-5-w3", type: "write", tag: "recap2", q: "اكمّل: Nous ____ le film. (voir، ماضي)", accept: ["avons vu"], hint: "avoir + vu", why: "nous avons vu." }
    ],
    harder: [
      { id: "fa2-5-h1", type: "mcq", tag: "recap2", q: "أي جملة سليمة؟", options: ["Elle a allée au cinéma", "Elle est allée au cinéma", "Elle est allé au cinéma", "Elle a allé au cinéma"], answer: 1, why: "aller بـ être + مطابقة مؤنث." },
      { id: "fa2-5-h2", type: "mcq", tag: "recap2", q: "Les fleurs ? Je les ai ____.", options: ["acheté", "achetée", "achetés", "achetées"], answer: 3, why: "المفعول (les fleurs، مؤنث جمع) جه قبل الفعل: achetées." },
      { id: "fa2-5-h3", type: "write", tag: "recap2", q: "اكتب «كلمتهم» (parler à + جمع، ماضي)", accept: ["je leur ai parlé", "je leur ai parle"], hint: "leur + ai + parlé", why: "je leur ai parlé." }
    ]
  });

  L.push({
    id: "fb1-1", level: "B1", title: "imparfait مقابل passé composé", sub: "كنت بأكل / أكلت", minutes: 16, basics: true,
    goals: ["تكوّن الـ imparfait", "تعرف إمتى تحكي خلفية وإمتى تحكي حدث", "تحكي قصة قصيرة بالزمنين مع بعض"],
    sections: [
      { h: "الفرق في سطر", p: "الـ <b>passé composé</b> حدث محدد خلص: «أكلت الساعة تمانية». والـ <b>imparfait</b> حالة أو وصف أو حاجة متكررة: «كنت بأكل كل يوم تمانية». الأول صورة، والتاني فيلم." },
      { h: "إزاي بيتكوّن", p: "خد جذر الفعل مع <b>nous</b> في المضارع، وشيل <b>-ons</b>، وحط النهايات: <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. مثال: nous parlons → parl- → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient. الاستثناء الوحيد: <b>être</b> جذرها <b>ét-</b>." },
      { h: "إمتى imparfait", p: "للوصف في الماضي (كان الجو حر)، وللعادات (كل جمعة كنا نروح السينما)، وللحالة النفسية (كنت خايف)، وللحاجة اللي كانت شغالة لما حاجة تانية حصلت (كنت نايم لما التليفون رن)." },
      { h: "إمتى passé composé", p: "لحدث واحد خلص وله نتيجة (وصلت متأخر)، ولسلسلة أحداث (دخل، قعد، طلب قهوة)، ولحاجة حصلت في وقت محدد (امبارح الساعة تمانية)." },
      { h: "الاتنين مع بعض", p: "أجمل استخدام: الخلفية بالـ imparfait والحدث بالـ passé composé. <b>Je dormais quand le téléphone a sonné.</b> — كنت نايم (خلفية) لما التليفون رن (حدث). ده اللي بيخلي الحكاية تبان طبيعية.", note: "لو الجملة فيها «كنت بعمل… لما…» يبقى الأول imparfait والتاني passé composé." }
    ],
    examples: [
      { en: "Quand j'étais petit, j'habitais à Alexandrie.", ar: "لما كنت صغير، كنت ساكن في إسكندرية." },
      { en: "Hier, j'ai vu un film.", ar: "امبارح شفت فيلم." },
      { en: "Il pleuvait et je n'avais pas de parapluie.", ar: "كانت بتمطر ومعايا مفيش شمسية." },
      { en: "Je lisais quand elle est arrivée.", ar: "كنت بقرأ لما هي وصلت." },
      { en: "Nous allions à la plage chaque été.", ar: "كنا بنروح الشط كل صيف." },
      { en: "Elle a fini son travail et elle est sortie.", ar: "خلصت شغلها وخرجت." }
    ],
    simple: [
      { tag: "imparfait", title: "imparfait في سطر", text: "جذر nous + ais, ais, ait, ions, iez, aient. و être جذرها ét-. للوصف والعادة والخلفية." }
    ],
    exercises: [
      { id: "fb1-1-e1", type: "mcq", tag: "imparfait", q: "Quand j'étais petit, j'____ au foot. (jouer)", options: ["ai joué", "jouais", "joue", "jouerai"], answer: 1, why: "عادة في الماضي → imparfait: jouais." },
      { id: "fb1-1-e2", type: "mcq", tag: "imparfait", q: "Nous ____ à la plage chaque été. (aller)", options: ["sommes allés", "allions", "allons", "irons"], answer: 1, why: "كل صيف = عادة متكررة → imparfait: allions." },
      { id: "fb1-1-e3", type: "mcq", tag: "pc", q: "Hier, elle ____ un film. (voir)", options: ["voyait", "a vu", "voit", "verra"], answer: 1, why: "حدث محدد في وقت محدد → passé composé." },
      { id: "fb1-1-e4", type: "mcq", tag: "imparfait", q: "جذر être في الـ imparfait؟", options: ["êt-", "ét-", "ser-", "est-"], answer: 1, why: "être → ét-: j'étais." },
      { id: "fb1-1-e5", type: "mcq", tag: "mix", q: "Je ____ quand le téléphone a sonné.", options: ["ai dormi", "dormais", "dors", "dormirai"], answer: 1, why: "الخلفية (كنت نايم) → imparfait." },
      { id: "fb1-1-e6", type: "mcq", tag: "imparfait", q: "Il ____ et je n'avais pas de parapluie. (pleuvoir)", options: ["a plu", "pleuvait", "pleut", "pleuvra"], answer: 1, why: "وصف جو مستمر → imparfait." },
      { id: "fb1-1-w1", type: "write", tag: "imparfait", q: "اكمّل: Nous ____ à Paris. (habiter، imparfait)", accept: ["habitions"], hint: "جذر nous + ions", why: "nous habitions." },
      { id: "fb1-1-w2", type: "write", tag: "imparfait", q: "اكمّل: Ils ____ fatigués. (être، imparfait)", accept: ["étaient", "etaient"], hint: "ét- + aient", why: "ils étaient." },
      { id: "fb1-1-w3", type: "write", tag: "pc", q: "اكتب «وصلت» (arriver، مؤنث، ماضي)", accept: ["je suis arrivée", "je suis arrivee", "je suis arrivé", "je suis arrive"], hint: "être + مطابقة", why: "je suis arrivé(e)." }
    ],
    harder: [
      { id: "fb1-1-h1", type: "mcq", tag: "mix", q: "أي جملة أصح؟", options: ["Quand j'étais petit, j'ai joué au foot chaque jour", "Quand j'étais petit, je jouais au foot chaque jour", "Quand j'ai été petit, je jouais au foot", "Quand je suis petit, je jouais au foot"], answer: 1, why: "كل يوم = عادة → imparfait في الاتنين." },
      { id: "fb1-1-h2", type: "mcq", tag: "mix", q: "«كنت بقرأ لما هي وصلت» إزاي؟", options: ["J'ai lu quand elle arrivait", "Je lisais quand elle est arrivée", "Je lis quand elle est arrivée", "J'ai lu quand elle est arrivée"], answer: 1, why: "الخلفية imparfait والحدث passé composé." },
      { id: "fb1-1-h3", type: "write", tag: "imparfait", q: "اكمّل: Vous ____ souvent au cinéma. (aller، imparfait)", accept: ["alliez"], hint: "جذر all- + iez", why: "vous alliez." }
    ]
  });
})();
