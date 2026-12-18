/* لغة كل يوم — الفرنسية، المستوى B2 (الطلاقة) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var L = (FR.lessons = FR.lessons || []);

  L.push({
    id: "fb2-1", level: "B2", title: "الـ subjonctif: صيغة الشك والرغبة", sub: "il faut que je parte", minutes: 17, basics: true,
    goals: ["تكوّن الـ subjonctif من أي فعل", "تعرف التعبيرات اللي بتجيب معاها subjonctif", "تفرّق بينه وبين المؤشر العادي"],
    sections: [
      { h: "إيه هو", p: "الـ subjonctif مش زمن، ده <b>مزاج</b>: صيغة بتستعملها لما الكلام مش حقيقة مؤكدة، لكن رغبة أو ضرورة أو شك أو مشاعر. <b>Il faut que tu partes</b> — لازم تمشي. الـ partes مش حقيقة، دي ضرورة." },
      { h: "إزاي بيتكوّن", p: "خد جذر <b>ils</b> من المضارع (يعني صيغة ils بعد شيل -ent)، وزوّد: <b>-e, -es, -e, -ions, -iez, -ent</b>. مثال: ils parlent → parl- → que je parle، que tu parles، qu'il parle، que nous parlions، que vous parliez، qu'ils parlent. لاحظ إن nous و vous بيرجعوا لصيغة الـ imparfait." },
      { h: "الشواذ المهمة", p: "<b>être → sois, sois, soit, soyons, soyez, soient</b>. <b>avoir → aie, aies, ait, ayons, ayez, aient</b>. <b>aller → aille, ailles, aille, allions, alliez, aillent</b>. <b>faire → fasse</b>، <b>pouvoir → puisse</b>، <b>savoir → sache</b>. دول بيتكرروا كل يوم." },
      { h: "التعبيرات اللي بتجيب subjonctif", p: "الضرورة: il faut que، il est important que. الرغبة: je veux que، je souhaite que. المشاعر: je suis content que، je regrette que. الشك: je doute que، il est possible que. الحكم: il est normal que، c'est dommage que.", list: ["il faut que", "je veux que", "bien que", "pour que", "avant que", "je doute que"] },
      { h: "إمتى ميجيش", p: "لو الكلام مؤكد أو حقيقي، بنستخدم المؤشر العادي: <b>je pense qu'il vient</b> (مش vienne)، <b>parce qu'il est là</b>. والنفي بيقلب الحكم: <b>je ne pense pas qu'il vienne</b> — هنا بقى شك، فدخل subjonctif.", note: "قاعدة عملية: لو الفعل اللي قبل que فيه رأي أو شعور أو حكم، غالبًا subjonctif. لو فيه يقين أو إخبار، غالبًا مؤشر." },
      { h: "bien que و quoique", p: "الاتنين معناهم «رغم إن»، والاتنين بياخدوا subjonctif دايمًا: <b>Bien qu'il soit fatigué, il travaille.</b> — رغم إنه تعبان، بيشتغل. أما <b>parce que</b> و <b>puisque</b> فبياخدوا مؤشر عادي." }
    ],
    examples: [
      { en: "Il faut que tu partes maintenant.", ar: "لازم تمشي دلوقتي." },
      { en: "Je veux que tu sois heureux.", ar: "عايزك تكون مبسوط." },
      { en: "Bien qu'il pleuve, nous sortons.", ar: "رغم إنها بتمطر، احنا خارجين." },
      { en: "Je doute qu'elle vienne.", ar: "بشك إنها تيجي." },
      { en: "C'est dommage que vous ne puissiez pas venir.", ar: "خسارة إنكم مش قادرين تيجوا." },
      { en: "Je ne pense pas qu'il ait raison.", ar: "مش فاكر إنه معاه حق." }
    ],
    simple: [
      { tag: "subj", title: "subjonctif في سطر", text: "جذر ils + e, es, e, ions, iez, ent. ومع il faut que / je veux que / bien que — دايمًا." }
    ],
    exercises: [
      { id: "fb2-1-e1", type: "mcq", tag: "subj", q: "Il faut que tu ____ tôt. (partir)", options: ["pars", "partes", "partiras", "partais"], answer: 1, why: "il faut que + subjonctif: partes." },
      { id: "fb2-1-e2", type: "mcq", tag: "subj", q: "Je veux que tu ____ content. (être)", options: ["es", "sois", "seras", "étais"], answer: 1, why: "être في الـ subjonctif: sois." },
      { id: "fb2-1-e3", type: "mcq", tag: "subj", q: "Bien qu'il ____ fatigué, il continue. (être)", options: ["est", "soit", "sera", "serait"], answer: 1, why: "bien que + subjonctif: soit." },
      { id: "fb2-1-e4", type: "mcq", tag: "subj", q: "أي تعبير مبياخدش subjonctif؟", options: ["il faut que", "bien que", "parce que", "je veux que"], answer: 2, why: "parce que بياخد مؤشر عادي لأنه سبب مؤكد." },
      { id: "fb2-1-e5", type: "mcq", tag: "subj", q: "Je ne pense pas qu'il ____ raison. (avoir)", options: ["a", "ait", "aura", "avait"], answer: 1, why: "النفي بيخلي الفكرة شك → subjonctif: ait." },
      { id: "fb2-1-e6", type: "mcq", tag: "subj", q: "Pour que nous ____ à temps, partons tôt. (arriver)", options: ["arrivons", "arrivions", "arriverons", "arrivions pas"], answer: 1, why: "pour que + subjonctif: arrivions." },
      { id: "fb2-1-w1", type: "write", tag: "subj", q: "اكمّل: Il faut que je ____ . (aller)", accept: ["aille"], hint: "aller شاذة في الـ subjonctif", why: "que j'aille." },
      { id: "fb2-1-w2", type: "write", tag: "subj", q: "اكمّل: Je veux que tu ____ . (faire)", accept: ["fasses"], hint: "faire → fasse", why: "que tu fasses." },
      { id: "fb2-1-w3", type: "write", tag: "subj", q: "اكمّل: Bien qu'il ____ tard, il travaille. (être، il)", accept: ["soit"], hint: "subjonctif de être", why: "bien qu'il soit." }
    ],
    harder: [
      { id: "fb2-1-h1", type: "mcq", tag: "subj", q: "أي جملة مكتوبة صح؟", options: ["Je pense qu'il soit malade", "Je pense qu'il est malade", "Je doute qu'il est malade", "Il faut qu'il vient"], answer: 1, why: "penser (مثبت) بياخد مؤشر. أما الشك والضرورة فـ subjonctif." },
      { id: "fb2-1-h2", type: "mcq", tag: "subj", q: "Il est possible qu'elle ____ en retard. (être)", options: ["est", "soit", "sera", "serait"], answer: 1, why: "il est possible que = احتمال → subjonctif." },
      { id: "fb2-1-h3", type: "write", tag: "subj", q: "اكمّل: Je suis content que tu ____ là. (être)", accept: ["sois"], hint: "مشاعر → subjonctif", why: "que tu sois." }
    ]
  });

  L.push({
    id: "fb2-2", level: "B2", title: "المبني للمجهول والمطابقة المتقدمة", sub: "la lettre a été écrite", minutes: 15, basics: true,
    goals: ["تحوّل جملة من المعلوم للمجهول", "تعرف إمتى المطابقة إجبارية", "تقرأ أخبار وتقارير بسهولة"],
    sections: [
      { h: "إزاي بيتكوّن", p: "المبني للمجهول = <b>être</b> + اسم المفعول، والفاعل بيتشال أو بييجي بعد <b>par</b>. <b>Le voleur a été arrêté par la police.</b> — الحرامي اتقبض عليه بواسطة الشرطة. لاحظ إن être بيتصرف في الزمن المطلوب." },
      { h: "الأزمنة", p: "المضارع: <b>La porte est fermée</b>. الماضي: <b>La porte a été fermée</b>. المستقبل: <b>La porte sera fermée</b>. الـ imparfait: <b>La porte était fermée</b>. كل الأزمنة بتيجي من تصريف être." },
      { h: "المطابقة في المجهول", p: "في المجهول اسم المفعول بيتطابق مع الفاعل دايمًا، لأن الفاعل بقى هو اللي بيتكلم عنه: <b>Les lettres ont été écrites</b> (مؤنث جمع). <b>Le journal est lu</b>. دي مطابقة سهلة لأنها زي الصفة." },
      { h: "المطابقة مع avoir", p: "القاعدة الصعبة: مع avoir، اسم المفعول بيتطابق مع المفعول <b>لو المفعول جه قبله</b>. <b>J'ai lu les livres → Je les ai lus.</b> و <b>La lettre que j'ai écrite</b> — التاء إجبارية لأن اللي قبلها هو المفعول.", note: "لو المفعول جه بعد الفعل، مفيش مطابقة: j'ai lu les livres (من غير s)." },
      { h: "بديل المجهول: on", p: "في الكلام اليومي الفرنساويين بيهربوا من المجهول وبيستخدموا <b>on</b>: <b>On a arrêté le voleur</b> بدل «الحرامي اتقبض عليه». on هنا معناها «ناس» مش «احنا»." }
    ],
    examples: [
      { en: "Cette maison a été construite en 1990.", ar: "البيت ده اتبنى سنة ١٩٩٠." },
      { en: "Les documents seront envoyés demain.", ar: "المستندات هتتبعت بكرة." },
      { en: "Le français est parlé dans beaucoup de pays.", ar: "الفرنسي بيتكلم في بلاد كتير." },
      { en: "Les fleurs ? Je les ai achetées hier.", ar: "الورد؟ اشتريته امبارح." },
      { en: "La décision a été prise par le directeur.", ar: "القرار اتاخد من المدير." },
      { en: "On a volé mon vélo.", ar: "اتسرقت عجلتي." }
    ],
    simple: [
      { tag: "passive", title: "المجهول في سطر", text: "être (بأي زمن) + اسم المفعول + par. والمطابقة مع الفاعل دايمًا." }
    ],
    exercises: [
      { id: "fb2-2-e1", type: "mcq", tag: "passive", q: "La lettre ____ écrite hier.", options: ["a été", "est été", "a être", "était été"], answer: 0, why: "المجهول في الماضي: a été + اسم المفعول." },
      { id: "fb2-2-e2", type: "mcq", tag: "passive", q: "Les documents ____ envoyés demain.", options: ["seront", "serons", "sont été", "auront"], answer: 0, why: "مجهول في المستقبل: seront + envoyés (ومطابقة جمع)." },
      { id: "fb2-2-e3", type: "mcq", tag: "accord", q: "Les fleurs ? Je les ai déjà ____.", options: ["acheté", "achetée", "achetés", "achetées"], answer: 3, why: "المفعول (مؤنث جمع) قبل الفعل → achetées." },
      { id: "fb2-2-e4", type: "mcq", tag: "accord", q: "J'ai ____ les livres.", options: ["lu", "lus", "lue", "lues"], answer: 0, why: "المفعول بعد الفعل → مفيش مطابقة." },
      { id: "fb2-2-e5", type: "mcq", tag: "passive", q: "Le français ____ dans beaucoup de pays.", options: ["parle", "est parlé", "a parlé", "parlait"], answer: 1, why: "المجهول في المضارع: est parlé." },
      { id: "fb2-2-e6", type: "mcq", tag: "passive", q: "«اتسرقت عجلتي» بالكلام اليومي إزاي؟", options: ["Mon vélo est volé", "On a volé mon vélo", "Mon vélo a volé", "Je vole mon vélo"], answer: 1, why: "on بديل طبيعي للمجهول في الكلام." },
      { id: "fb2-2-w1", type: "write", tag: "passive", q: "اكمّل: Cette maison a ____ construite en 1990.", accept: ["été"], hint: "être في الماضي", why: "a été construite." },
      { id: "fb2-2-w2", type: "write", tag: "accord", q: "اكمّل: La décision que j'ai ____ . (prendre)", accept: ["prise"], hint: "المفعول قبل الفعل", why: "la décision que j'ai prise." },
      { id: "fb2-2-w3", type: "write", tag: "passive", q: "اكتب «بيتبعت» (envoyer، il، مجهول مضارع)", accept: ["il est envoyé", "il est envoye"], hint: "être + اسم المفعول", why: "il est envoyé." }
    ],
    harder: [
      { id: "fb2-2-h1", type: "mcq", tag: "accord", q: "أنهي جملة صح؟", options: ["Les lettres que j'ai écrit", "Les lettres que j'ai écrites", "Les lettres que j'ai écrite", "Les lettres que j'ai écrits"], answer: 1, why: "المفعول (مؤنث جمع) قبل الفعل → écrites." },
      { id: "fb2-2-h2", type: "mcq", tag: "passive", q: "أي جملة مكتوبة غلط؟", options: ["Le journal est lu par tout le monde", "Les portes ont été fermées", "La maison a été construite", "Les documents ont été envoyer"], answer: 3, why: "الصح envoyés — اسم المفعول مش المصدر." },
      { id: "fb2-2-h3", type: "write", tag: "accord", q: "اكمّل: Les photos que j'ai ____ . (prendre)", accept: ["prises"], hint: "مؤنث جمع قبل الفعل", why: "les photos que j'ai prises." }
    ]
  });

  L.push({
    id: "fb2-3", level: "B2", title: "الكلام غير المباشر", sub: "il a dit que… — il m'a demandé si…", minutes: 15, basics: true,
    goals: ["تنقل كلام حد من غير ما تقتبسه", "تعرف إزاي الأزمنة بتتغير", "تنقل سؤال وأمر"],
    sections: [
      { h: "الفكرة", p: "بدل ما تقول «قال: أنا تعبان» بتقول «قال إنه تعبان». في الفرنسي ده بيتطلب تغيير في الضمائر والأزمنة والكلمات الزمنية، لأنك بتنقل الكلام بعد ما اتقال." },
      { h: "الجملة الخبرية", p: "بنستخدم <b>que</b>: <b>Il dit : « Je suis fatigué » → Il dit qu'il est fatigué.</b> لو فعل النقل في الماضي، الزمن بينزل خطوة: مضارع → imparfait، passé composé → plus-que-parfait، مستقبل → conditionnel. <b>Il a dit qu'il était fatigué.</b>" },
      { h: "السؤال", p: "السؤال اللي إجابته أيوه/لأ بيتحول لـ <b>si</b>: <b>Il demande : « Tu viens ? » → Il demande si je viens.</b> والسؤال بأداة استفهام بيفضل بأداته: <b>Il demande où j'habite.</b> ولاحظ إن علامة الاستفهام بتختفي." },
      { h: "الأمر", p: "الأمر بيتحول لـ <b>de + مصدر</b>: <b>Il m'a dit : « Pars ! » → Il m'a dit de partir.</b> والنفي: <b>Il m'a dit de ne pas partir.</b> ولو الأمر لشخص تاني، الضمير بيتغير: « dis-lui » → il m'a dit de lui dire." },
      { h: "الكلمات الزمنية", p: "لازم تتغير مع الوقت: <b>maintenant → à ce moment-là</b>، <b>hier → la veille</b>، <b>demain → le lendemain</b>، <b>aujourd'hui → ce jour-là</b>. لو نسيت دي، الجملة بتبقى غلط حتى لو الأزمنة صح." }
    ],
    examples: [
      { en: "Il dit qu'il est fatigué.", ar: "بيقول إنه تعبان." },
      { en: "Elle a dit qu'elle viendrait demain.", ar: "قالت إنها هتيجي بكرة (وقتها)." },
      { en: "Il me demande si je viens.", ar: "بيسألني إذا كنت جاي." },
      { en: "Elle m'a demandé où j'habitais.", ar: "سألتني أنا ساكن فين." },
      { en: "Il m'a dit de partir.", ar: "قاللي أمشي." },
      { en: "Elle a dit qu'elle avait fini la veille.", ar: "قالت إنها خلصت اليوم اللي قبله." }
    ],
    simple: [
      { tag: "indirect", title: "غير المباشر في سطر", text: "خبر → que. سؤال أيوه/لأ → si. أداة استفهام → نفس الأداة. أمر → de + مصدر." }
    ],
    exercises: [
      { id: "fb2-3-e1", type: "mcq", tag: "indirect", q: "Il dit : « Je suis fatigué » →", options: ["Il dit qu'il est fatigué", "Il dit si il est fatigué", "Il dit qu'il soit fatigué", "Il dit de être fatigué"], answer: 0, why: "خبر → que + تحويل الضمير." },
      { id: "fb2-3-e2", type: "mcq", tag: "indirect", q: "Il demande : « Tu viens ? » →", options: ["Il demande que je viens", "Il demande si je viens", "Il demande de venir", "Il demande où je viens"], answer: 1, why: "سؤال أيوه/لأ → si." },
      { id: "fb2-3-e3", type: "mcq", tag: "indirect", q: "Il m'a dit : « Pars ! » →", options: ["Il m'a dit que partir", "Il m'a dit de partir", "Il m'a dit si partir", "Il m'a dit partir"], answer: 1, why: "الأمر → de + مصدر." },
      { id: "fb2-3-e4", type: "mcq", tag: "indirect", q: "Elle a dit : « Je viendrai » →", options: ["Elle a dit qu'elle viendra", "Elle a dit qu'elle viendrait", "Elle a dit si elle viendrait", "Elle a dit qu'elle viendrai"], answer: 1, why: "فعل النقل في الماضي → المستقبل بيبقى conditionnel." },
      { id: "fb2-3-e5", type: "mcq", tag: "indirect", q: "معنى «le lendemain» في النقل؟", options: ["امبارح", "بكرة (بالنسبة لوقت الكلام)", "اليوم", "دلوقتي"], answer: 1, why: "demain بتتحول le lendemain." },
      { id: "fb2-3-e6", type: "mcq", tag: "indirect", q: "Il demande : « Où habites-tu ? » →", options: ["Il demande où j'habite", "Il demande si j'habite", "Il demande où est-ce que j'habite", "Il demande où j'habites"], answer: 0, why: "أداة استفهام + جملة عادية من غير قلب." },
      { id: "fb2-3-w1", type: "write", tag: "indirect", q: "اكمّل: Il me demande ____ je viens.", accept: ["si"], hint: "سؤال أيوه/لأ", why: "si je viens." },
      { id: "fb2-3-w2", type: "write", tag: "indirect", q: "اكمّل: Il m'a dit ____ partir.", accept: ["de"], hint: "أمر غير مباشر", why: "de partir." },
      { id: "fb2-3-w3", type: "write", tag: "indirect", q: "اكتب «قالت إنها كانت تعبانة» (elle + être، imparfait)", accept: ["elle a dit qu'elle était fatiguée", "elle a dit qu'elle etait fatiguee"], hint: "que + imparfait", why: "elle a dit qu'elle était fatiguée." }
    ],
    harder: [
      { id: "fb2-3-h1", type: "mcq", tag: "indirect", q: "Il a dit : « J'ai fini hier » →", options: ["Il a dit qu'il a fini hier", "Il a dit qu'il avait fini la veille", "Il a dit qu'il finissait hier", "Il a dit s'il avait fini"], answer: 1, why: "passé composé → plus-que-parfait، و hier → la veille." },
      { id: "fb2-3-h2", type: "mcq", tag: "indirect", q: "Elle m'a demandé : « Ne pars pas ! » →", options: ["Elle m'a demandé de ne pas partir", "Elle m'a demandé ne pas partir", "Elle m'a demandé que je ne pars pas", "Elle m'a demandé si ne pas partir"], answer: 0, why: "الأمر المنفي: de ne pas + مصدر." },
      { id: "fb2-3-h3", type: "write", tag: "indirect", q: "اكمّل: Il a dit qu'il ____ demain. (venir، بتحويل المستقبل)", accept: ["viendrait"], hint: "مستقبل → conditionnel", why: "viendrait." }
    ]
  });

  L.push({
    id: "fb2-4", level: "B2", title: "الضمائر النسبية المركبة", sub: "dont — lequel — auquel", minutes: 15, basics: true,
    goals: ["تعرف إمتى dont وإمتى lequel", "تربط جملتين من غير تكرار", "تكتب جملة فيها auquel صح"],
    sections: [
      { h: "الضمائر النسبية البسيطة", p: "qui للفاعل، que للمفعول، où للمكان والوقت. <b>Le livre qui est sur la table</b>، <b>Le livre que je lis</b>، <b>La ville où j'habite</b>. دول أساس B1." },
      { h: "dont", p: "<b>dont</b> بتعوّض <b>de + الشيء</b>: <b>Le livre dont je parle</b> (parler de)، <b>La personne dont je me souviens</b> (se souvenir de)، <b>Le projet dont il est fier</b> (être fier de). لو الفعل بياخد de، الضمير النسبي هو dont." },
      { h: "lequel", p: "لما الضمير النسبي بييجي بعد حرف جر (à, pour, avec, sur, dans) بنستخدم <b>lequel</b> وبيتصرف مع الجنس والعدد: <b>lequel / laquelle / lesquels / lesquelles</b>. <b>La table sur laquelle je travaille</b>." },
      { h: "auquel", p: "<b>à + lequel</b> بتندمج وتبقى <b>auquel</b> (والجمع auxquels)، و <b>à + laquelle</b> تفضل laquelle. <b>Le problème auquel je pense</b> — penser à. ولاحظ الفرق: penser à → auquel، penser de → dont." },
      { h: "الاختيار في سطر", p: "الفعل بياخد de؟ dont. بياخد à وبعدها حرف جر ظاهر؟ auquel. بعد حرف جر تاني؟ lequel. ولو مفيش حرف جر خالص، qui أو que حسب الفاعل.", note: "ممنوع تجمع بين الاثنين: «le livre dont je parle de lui» غلط، dont وحدها كافية." }
    ],
    examples: [
      { en: "Le livre dont je parle est excellent.", ar: "الكتاب اللي بتكلم عنه ممتاز." },
      { en: "La table sur laquelle je travaille est vieille.", ar: "الترابيزة اللي بشتغل عليها قديمة." },
      { en: "Le problème auquel je pense est sérieux.", ar: "المشكلة اللي بفكر فيها جدية." },
      { en: "Les amis avec lesquels je voyage sont gentils.", ar: "الأصحاب اللي بسافر معاهم لطفاء." },
      { en: "C'est la personne dont je me souviens.", ar: "ده الشخص اللي فاكره." },
      { en: "Le projet auquel il participe est ambitieux.", ar: "المشروع اللي بيشارك فيه طموح." }
    ],
    simple: [
      { tag: "rel", title: "الضمائر المركبة في سطر", text: "الفعل بياخد de → dont. حرف جر + شيء → lequel/laquelle/lesquels/lesquelles. à + lequel → auquel." }
    ],
    exercises: [
      { id: "fb2-4-e1", type: "mcq", tag: "rel", q: "Le livre ____ je parle est excellent.", options: ["que", "dont", "lequel", "auquel"], answer: 1, why: "parler de → dont." },
      { id: "fb2-4-e2", type: "mcq", tag: "rel", q: "La table sur ____ je travaille est vieille.", options: ["lequel", "laquelle", "dont", "que"], answer: 1, why: "sur + table (مؤنث) → laquelle." },
      { id: "fb2-4-e3", type: "mcq", tag: "rel", q: "Le problème ____ je pense est sérieux.", options: ["dont", "auquel", "que", "lequel"], answer: 1, why: "penser à → auquel." },
      { id: "fb2-4-e4", type: "mcq", tag: "rel", q: "C'est la personne ____ je me souviens.", options: ["que", "dont", "laquelle", "auquel"], answer: 1, why: "se souvenir de → dont." },
      { id: "fb2-4-e5", type: "mcq", tag: "rel", q: "اختار الجملة الغلط:", options: ["Le livre dont je parle", "La ville où j'habite", "Le projet auquel il participe", "Le livre dont je parle de lui"], answer: 3, why: "dont كافية، والتكرار بـ de lui غلط." },
      { id: "fb2-4-e6", type: "mcq", tag: "rel", q: "Les amis avec ____ je voyage sont gentils.", options: ["lesquels", "lesquelles", "dont", "que"], answer: 0, why: "avec + جمع مذكر → lesquels." },
      { id: "fb2-4-w1", type: "write", tag: "rel", q: "اكمّل: Le projet ____ il est fier est ambitieux. (être fier de)", accept: ["dont"], hint: "de", why: "dont." },
      { id: "fb2-4-w2", type: "write", tag: "rel", q: "اكمّل: La question à ____ je réponds est difficile. (question)", accept: ["laquelle"], hint: "à + مؤنث", why: "à laquelle." },
      { id: "fb2-4-w3", type: "write", tag: "rel", q: "اكتب «اللي بفكر فيه» (penser à + شيء مذكر) — الضمير بس", accept: ["auquel"], hint: "à + lequel", why: "auquel." }
    ],
    harder: [
      { id: "fb2-4-h1", type: "mcq", tag: "rel", q: "C'est une question ____ je ne connais pas la réponse.", options: ["dont", "que", "auquel", "laquelle"], answer: 0, why: "la réponse de la question → dont." },
      { id: "fb2-4-h2", type: "mcq", tag: "rel", q: "Le jour ____ nous sommes arrivés était pluvieux.", options: ["dont", "où", "auquel", "que"], answer: 1, why: "للوقت بنستخدم où." },
      { id: "fb2-4-h3", type: "write", tag: "rel", q: "اكمّل: Les personnes avec ____ je travaille sont sympas. (جمع مؤنث)", accept: ["lesquelles"], hint: "avec + مؤنث جمع", why: "avec lesquelles." }
    ]
  });

  L.push({
    id: "fb2-5", level: "B2", kind: "review", title: "مراجعة B2", sub: "subjonctif ومجهول وغير مباشر ونسبية", minutes: 16, basics: false,
    goals: ["تختبر المستوى اللي بيخلي الفرنسي بتاعك متعلم", "تكتشف نقطة ضعف واحدة", "تخلص المستوى وتفتح المراجعة الكبيرة"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الـ subjonctif، المبني للمجهول والمطابقة، الكلام غير المباشر، والضمائر النسبية المركبة. دي الأربعة اللي بيفرقوا بين طالب B1 وطالب B2 في الامتحان." },
      { h: "أكتر غلطة بتتكرر", p: "خلط المطابقة: مع être دايمًا، ومع avoir بس لو المفعول جه قبل الفعل. والتانية: subjonctif بعد «je pense» المثبت، وده غلط لأن المثبت بياخد مؤشر.", list: ["être → مطابقة", "avoir → مطابقة لو المفعول قبل", "je pense qu'il EST (مش soit)"] },
      { h: "بعد كده", p: "بعد المراجعة دي بتبقى خلصت المسار كله A1 → B2. اللي بيفضل هو الممارسة: ١٠٠٠ كلمة و٣٠٠ جملة في المكتبة، والمراجعة اليومية للأسئلة اللي بتغلط فيها." }
    ],
    examples: [
      { en: "Il faut que nous prenions une décision avant qu'il ne soit trop tard.", ar: "لازم ناخد قرار قبل ما يكون الوقت اتأخر." },
      { en: "Les résultats ont été publiés hier.", ar: "النتايج اتنشرت امبارح." },
      { en: "Elle m'a dit qu'elle avait déjà lu ce livre.", ar: "قالتلي إنها قرأت الكتاب ده قبل كده." }
    ],
    simple: [
      { tag: "recap4", title: "ملخص B2 في سطر", text: "subjonctif للشك والضرورة، مجهول بـ être + اسم المفعول، غير مباشر بـ que/si/de، ونسبية بـ dont/auquel." }
    ],
    exercises: [
      { id: "fb2-5-e1", type: "mcq", tag: "recap4", q: "Il faut que tu ____ . (venir)", options: ["viens", "viennes", "viendras", "venais"], answer: 1, why: "il faut que + subjonctif: viennes." },
      { id: "fb2-5-e2", type: "mcq", tag: "recap4", q: "Les résultats ont été ____ hier.", options: ["publié", "publiés", "publier", "publiée"], answer: 1, why: "المجهول: مطابقة مع الجمع المذكر → publiés." },
      { id: "fb2-5-e3", type: "mcq", tag: "recap4", q: "Elle m'a demandé ____ je venais.", options: ["que", "si", "dont", "de"], answer: 1, why: "سؤال غير مباشر → si." },
      { id: "fb2-5-e4", type: "mcq", tag: "recap4", q: "Le livre ____ je parle est passionnant.", options: ["que", "dont", "auquel", "lequel"], answer: 1, why: "parler de → dont." },
      { id: "fb2-5-e5", type: "mcq", tag: "recap4", q: "Bien qu'il ____ tard, il continue.", options: ["est", "soit", "sera", "était"], answer: 1, why: "bien que + subjonctif." },
      { id: "fb2-5-e6", type: "mcq", tag: "recap4", q: "La lettre que j'ai ____ était longue.", options: ["écrit", "écrite", "écrits", "écrites"], answer: 1, why: "المفعول قبل الفعل → مطابقة مؤنث مفرد: écrite." },
      { id: "fb2-5-w1", type: "write", tag: "recap4", q: "اكمّل: Il faut que nous ____ . (partir)", accept: ["partions"], hint: "subjonctif مع nous", why: "que nous partions." },
      { id: "fb2-5-w2", type: "write", tag: "recap4", q: "اكمّل: Le projet ____ il participe est ambitieux. (participer à)", accept: ["auquel"], hint: "à + lequel", why: "auquel." },
      { id: "fb2-5-w3", type: "write", tag: "recap4", q: "اكتب «قالت إنها كانت تعبانة» (elle، imparfait)", accept: ["elle a dit qu'elle était fatiguée", "elle a dit qu'elle etait fatiguee"], hint: "que + imparfait", why: "elle a dit qu'elle était fatiguée." }
    ],
    harder: [
      { id: "fb2-5-h1", type: "mcq", tag: "recap4", q: "أي جملة تعدّها صح؟", options: ["Je pense qu'il soit malade", "Je ne pense pas qu'il soit malade", "Je ne pense pas qu'il est malade", "Il faut qu'il vient"], answer: 1, why: "النفي بيفتح الشك → subjonctif." },
      { id: "fb2-5-h2", type: "mcq", tag: "recap4", q: "Les fleurs que j'ai ____ sont belles.", options: ["acheté", "achetées", "achetés", "achetée"], answer: 1, why: "مؤنث جمع قبل الفعل → achetées." },
      { id: "fb2-5-h3", type: "write", tag: "recap4", q: "اكمّل: Il m'a dit ____ ne pas partir.", accept: ["de"], hint: "أمر منفي غير مباشر", why: "de ne pas partir." }
    ]
  });
})();
