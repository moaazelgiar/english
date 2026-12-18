/* لغة كل يوم — الفرنسية، المستوى A2 (الأساسيات اليومية) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var L = (FR.lessons = FR.lessons || []);

  L.push({
    id: "fa2-1", level: "A2", title: "أفعال -er: أكبر عيلة في الفرنسي", sub: "parler — je parle, tu parles…", minutes: 13, basics: true,
    goals: ["تصرف أي فعل منتظم منتهي بـ -er في المضارع", "تعرف إن ٩٠٪ من الأفعال الفرنسية بتتبع النمط ده", "تبني جملة كاملة بفاعل وفعل ومفعول"],
    sections: [
      { h: "ليه العيلة دي مهمة", p: "أغلب أفعال الفرنسي بتخلص بـ <b>-er</b>: parler (يتكلم)، habiter (يسكن)، manger (ياكل)، travailler (يشتغل)، aimer (يحب). لو عرفت نمطهم، تقدر تصرف آلاف الأفعال من غير ما تحفظ كل واحد لوحده." },
      { h: "النمط", p: "بنشيل <b>-er</b> ونحط النهاية: <b>-e</b> مع je، <b>-es</b> مع tu، <b>-e</b> مع il/elle، <b>-ons</b> مع nous، <b>-ez</b> مع vous، <b>-ent</b> مع ils/elles. خد بالك: النهايات الثلاثة الأولى بتتنطق كلها بنفس الشكل تقريبًا، والـ -ent في الجمع ساكتة خالص.", list: ["je parle", "tu parles", "il / elle parle", "nous parlons", "vous parlez", "ils / elles parlent (الـ ent ساكتة)"] },
      { h: "الفخ: الكلام شبه بعض", p: "parle و parles و parlent بيتنطقوا كلهم «پارل». يعني اللي بيفرق في السمع هو الضمير اللي قبل الفعل، مش الفعل. عشان كده لازم تنطق الضمير دايمًا، وإلا المستمع مش عارف مين اللي بيتكلم.", note: "لو شلت je من «je parle»، الجملة بتبقى ناقصة. الفرنسي مش بيستغنى عن الضمير زي الإنجليزي في some cases." },
      { h: "أفعال شاذة في الشكل بس", p: "<b>manger</b> بتحتفظ بالـ e قبل الـ ons عشان تفضل نطقها «مانجو»: nous mangeons. و <b>commencer</b> بتحول الـ c لـ ç قصاد a و o: nous commençons. دول تفاصيل صغيرة بتفرق في الكتابة." },
      { h: "الاستخدام اليومي", p: "بأفعال -er تقدر تعمل نص الكلام اليومي: <b>J'habite au Caire</b>، <b>Je travaille dans un bureau</b>، <b>Nous mangeons à huit heures</b>، <b>Vous aimez le café ?</b>. لو عرفت النمط ده صح، مستواك اتقدّم خطوة حقيقية." }
    ],
    examples: [
      { en: "J'habite au Caire.", ar: "أنا ساكن في القاهرة." },
      { en: "Tu parles français ?", ar: "بتتكلم فرنساوي؟" },
      { en: "Nous mangeons à huit heures.", ar: "بنأكل الساعة تمانية." },
      { en: "Elle travaille dans un hôpital.", ar: "هي بتشتغل في مستشفى." },
      { en: "Vous aimez le café ?", ar: "بتحبوا القهوة؟" },
      { en: "Ils étudient le français.", ar: "هم بيدرسوا الفرنسي." }
    ],
    simple: [
      { tag: "er", title: "نمط -er في سطر", text: "شيل -er وحط: e, es, e, ons, ez, ent. تلاتة منهم ساكتة في الآخر، فالضمير هو اللي بيوصل المعنى." }
    ],
    exercises: [
      { id: "fa2-1-e1", type: "mcq", tag: "er", q: "Je ____ au Caire. (habiter)", options: ["habite", "habites", "habitons", "habitez"], answer: 0, why: "مع je: habite." },
      { id: "fa2-1-e2", type: "mcq", tag: "er", q: "Nous ____ le français. (étudier)", options: ["étudie", "étudiez", "étudions", "étudient"], answer: 2, why: "مع nous: -ons → étudions." },
      { id: "fa2-1-e3", type: "mcq", tag: "er", q: "Ils ____ à l'école. (travailler)", options: ["travaille", "travaillez", "travaillons", "travaillent"], answer: 3, why: "مع ils: -ent، وبتتنطق زي travaille." },
      { id: "fa2-1-e4", type: "mcq", tag: "er", q: "أي صيغة من دول ساكتة النهاية؟", options: ["nous parlons", "vous parlez", "elles parlent", "je parle"], answer: 2, why: "الـ -ent في آخر الجمع ساكتة خالص." },
      { id: "fa2-1-e5", type: "mcq", tag: "er", q: "Vous ____ le café ? (aimer)", options: ["aime", "aimez", "aimons", "aiment"], answer: 1, why: "مع vous: -ez." },
      { id: "fa2-1-e6", type: "mcq", tag: "spelling", q: "الصيغة الصح مع nous من manger؟", options: ["nous mangons", "nous mangeons", "nous mangions", "nous mangéons"], answer: 1, why: "manger بتحتفظ بالـ e قبل -ons: nous mangeons." },
      { id: "fa2-1-w1", type: "write", tag: "er", q: "اكمّل: Tu ____ français. (parler)", accept: ["parles"], hint: "نهاية tu هي -es", why: "tu parles." },
      { id: "fa2-1-w2", type: "write", tag: "er", q: "اكمّل: Elle ____ dans un bureau. (travailler)", accept: ["travaille"], hint: "نهاية elle هي -e", why: "elle travaille." },
      { id: "fa2-1-w3", type: "write", tag: "er", q: "اكتب «بنأكل» (nous + manger) بالفرنسي", accept: ["nous mangeons", "nous mangons"], hint: "خد بالك من الـ e", why: "nous mangeons." }
    ],
    harder: [
      { id: "fa2-1-h1", type: "mcq", tag: "spelling", q: "الصيغة الصح مع nous من commencer؟", options: ["nous commencons", "nous commençons", "nous commençcons", "nous commençonss"], answer: 1, why: "الـ c بتبقى ç قبل o: nous commençons." },
      { id: "fa2-1-h2", type: "mcq", tag: "er", q: "أي جملة فيها الغلط؟", options: ["Je parle français", "Tu parles français", "Il parlent français", "Nous parlons français"], answer: 2, why: "مع il النهاية -e: il parle." },
      { id: "fa2-1-h3", type: "write", tag: "er", q: "اكتب «هم بيحبوا» (aimer مع ils)", accept: ["ils aiment", "elles aiment"], hint: "نهاية ils", why: "ils aiment، والـ ent ساكتة." }
    ]
  });

  L.push({
    id: "fa2-2", level: "A2", title: "الماضي المركب مع avoir", sub: "j'ai mangé — tu as fini", minutes: 14, basics: true,
    goals: ["تكوّن الماضي مع avoir", "تعرف إن أغلب الأفعال بتاخد avoir", "تحكي حاجة حصلت امبارح"],
    sections: [
      { h: "إزاي بيتكوّن", p: "الماضي المركب (passé composé) بيتكوّن من حاجتين: <b>avoir</b> في المضارع + <b>اسم المفعول</b> (participe passé). <b>J'ai mangé</b> = أنا أكلت. الـ avoir بيتصرف، والمفعول بيفضل ثابت في أغلب الحالات." },
      { h: "إزاي تعمل اسم المفعول", p: "أفعال <b>-er</b> بتبقى <b>-é</b> (parler → parlé)، وأفعال <b>-ir</b> بتبقى <b>-i</b> (finir → fini)، وأفعال <b>-re</b> بتبقى <b>-u</b> (vendre → vendu). والباقي شواذ بيتحفظوا: faire → fait، prendre → pris، avoir → eu، être → été.", list: ["parler → parlé", "finir → fini", "vendre → vendu", "faire → fait", "prendre → pris"] },
      { h: "النفي والمكان", p: "النفي بيلف الـ avoir: <b>Je n'ai pas mangé</b>. والظروف القصيرة (déjà، souvent، bien) بتقف بين الـ avoir والمفعول: <b>J'ai déjà mangé</b>. والقاعدة الذهبية: مفيش حاجة بين الفعل المساعد والمفعول غير الظروف دي." },
      { h: "الفرق عن الإنجليزي", p: "الفرنسي بيستخدم الماضي المركب للماضي القريب والبعيد على حد سواء، في الكلام اليومي. يعني «أكلت امبارح» و«أكلت من شوية» بنفس الصيغة: j'ai mangé. الـ imparfait (اللي جاي في B1) للحالات والوصف، مش للأحداث المحددة." },
      { h: "أهم ٦ أفعال شاذة", p: "دول بيتكرروا كل يوم: <b>faire → fait</b> (عمل)، <b>prendre → pris</b> (خد)، <b>voir → vu</b> (شاف)، <b>boire → bu</b> (شرب)، <b>lire → lu</b> (قرأ)، <b>écrire → écrit</b> (كتب). احفظهم مرة واحدة واستعملهم." }
    ],
    examples: [
      { en: "J'ai mangé une pizza hier.", ar: "أكلت بيتزا امبارح." },
      { en: "Tu as fini ton travail ?", ar: "خلصت شغلك؟" },
      { en: "Elle a pris le train.", ar: "هي ركبت القطر." },
      { en: "Nous avons vu un film.", ar: "شفنا فيلم." },
      { en: "Ils n'ont pas compris.", ar: "هم مفهموش." },
      { en: "J'ai déjà lu ce livre.", ar: "أنا قريت الكتاب ده قبل كده." }
    ],
    simple: [
      { tag: "pc", title: "الماضي المركب في سطر", text: "avoir (مصرف) + اسم المفعول. -er → é، -ir → i، -re → u. والنفي: n'ai pas + المفعول." }
    ],
    exercises: [
      { id: "fa2-2-e1", type: "mcq", tag: "pc", q: "اسم المفعول من parler؟", options: ["parlé", "parli", "parlu", "parler"], answer: 0, why: "أفعال -er بتبقى -é." },
      { id: "fa2-2-e2", type: "mcq", tag: "pc", q: "J'____ mangé.", options: ["ai", "suis", "as", "a"], answer: 0, why: "manger بياخد avoir، ومع je: j'ai." },
      { id: "fa2-2-e3", type: "mcq", tag: "pc", q: "اسم المفعول من finir؟", options: ["fini", "finé", "finu", "finis"], answer: 0, why: "أفعال -ir بتبقى -i." },
      { id: "fa2-2-e4", type: "mcq", tag: "pc", q: "اسم المفعول من prendre؟", options: ["prendu", "pris", "prendé", "prit"], answer: 1, why: "prendre شاذة: pris." },
      { id: "fa2-2-e5", type: "mcq", tag: "negation", q: "«أنا مأكلتش» إزاي؟", options: ["Je n'ai pas mangé", "Je ne mange pas", "Je pas ai mangé", "J'ai ne mangé pas"], answer: 0, why: "ne + avoir + pas + المفعول." },
      { id: "fa2-2-e6", type: "mcq", tag: "pc", q: "Elle ____ le train. (prendre)", options: ["a pris", "est pris", "a prendu", "a prendre"], answer: 0, why: "prendre مع avoir: elle a pris." },
      { id: "fa2-2-w1", type: "write", tag: "pc", q: "اكمّل: Nous ____ vu un film.", accept: ["avons"], hint: "avoir مع nous", why: "nous avons vu." },
      { id: "fa2-2-w2", type: "write", tag: "pc", q: "اكتب اسم المفعول من faire", accept: ["fait"], hint: "أربع حروف", why: "faire → fait." },
      { id: "fa2-2-w3", type: "write", tag: "pc", q: "اكتب «قرأت» (lire مع je)", accept: ["j'ai lu", "j ai lu"], hint: "lire → lu", why: "j'ai lu." }
    ],
    harder: [
      { id: "fa2-2-h1", type: "mcq", tag: "pc", q: "فين مكان déjà في الجملة؟", options: ["J'ai déjà mangé", "J'ai mangé déjà", "Déjà j'ai mangé", "J'ai mangé déjà pas"], answer: 0, why: "الظرف بيقف بين avoir والمفعول." },
      { id: "fa2-2-h2", type: "mcq", tag: "pc", q: "فين الغلط في الجمل دي؟", options: ["J'ai bu de l'eau", "Il a écrit une lettre", "Nous avons prendu le bus", "Elle a fait ses devoirs"], answer: 2, why: "الصح: nous avons pris." },
      { id: "fa2-2-h3", type: "write", tag: "pc", q: "اكتب «هو شاف» (voir مع il)", accept: ["il a vu"], hint: "voir → vu", why: "il a vu." }
    ]
  });

  L.push({
    id: "fa2-3", level: "A2", title: "الماضي مع être والمطابقة", sub: "elle est allée — ils sont partis", minutes: 15, basics: true,
    goals: ["تعرف الأفعال اللي بتاخد être مش avoir", "تطابق اسم المفعول مع الفاعل", "تحكي عن حركة ورواح وجية في الماضي"],
    sections: [
      { h: "مجموعة صغيرة لكن مهمة", p: "معظم الأفعال بتاخد avoir، لكن فيه مجموعة صغيرة بتاخد <b>être</b>، وكلها أفعال حركة أو تغيّر حالة: aller (يروح)، venir (يجي)، partir (يمشي)، arriver (يوصل)، entrer (يدخل)، sortir (يخرج)، naître (يتولد)، mourir (يموت)، monter، descendre، rester، tomber، retourner.", list: ["aller → elle est allée", "venir → ils sont venus", "partir → elles sont parties", "arriver → je suis arrivé(e)"] },
      { h: "المطابقة إجبارية", p: "مع être، اسم المفعول بيتطابق مع الفاعل في الجنس والعدد زي الصفة بالظبط. مؤنث؟ زوّد <b>-e</b>. جمع؟ زوّد <b>-s</b>. مؤنث جمع؟ الاتنين. <b>Elle est allée</b>، <b>Ils sont partis</b>، <b>Elles sont arrivées</b>." },
      { h: "الفخ الكبير", p: "المطابقة في النطق بتبان أكتر منها في الكتابة: allée و allé بيتنطقوا تقريبًا زي بعض، لكن allées فيها صوت زاي واضح. عشان كده الناس بتنسى تكتب التاء وهي أساسية في التصحيح." },
      { h: "مع avoir مفيش مطابقة مع الفاعل", p: "دي أهم نقطة في الدرس: <b>Elle a mangé</b> مش «elle a mangée». مع avoir المفعول ثابت، إلا لو المفعول به جه قبله (وده درس B1). متخلطش بين الحالتين." },
      { h: "أفعال بتبقى être حسب المعنى", p: "فيه أفعال زي <b>sortir</b> و <b>monter</b> بتاخد être لما تبقى حركة (خرج / طلع)، و avoir لما يبقى وراها مفعول (أخرج حاجة / طلّع حاجة). في المستوى ده، اتعامل معاهم كأفعال حركة بـ être." }
    ],
    examples: [
      { en: "Elle est allée à Paris.", ar: "هي راحت باريس." },
      { en: "Ils sont partis hier soir.", ar: "هم مشيوا امبارح بالليل." },
      { en: "Je suis arrivé à huit heures.", ar: "وصلت الساعة تمانية." },
      { en: "Elles sont venues avec nous.", ar: "هما جم معانا." },
      { en: "Nous sommes restés à la maison.", ar: "احنا قعدنا في البيت." },
      { en: "Il est né en 2000.", ar: "هو اتولد سنة ٢٠٠٠." }
    ],
    simple: [
      { tag: "etre-pc", title: "être في الماضي في سطر", text: "أفعال الحركة بتاخد être، واسم المفعول بيتطابق مع الفاعل: elle est allée، ils sont partis، elles sont arrivées." }
    ],
    exercises: [
      { id: "fa2-3-e1", type: "mcq", tag: "etre-pc", q: "Elle ____ allée à Paris.", options: ["a", "est", "as", "sont"], answer: 1, why: "aller من أفعال être: elle est allée." },
      { id: "fa2-3-e2", type: "mcq", tag: "accord", q: "Ils sont ____ hier. (partir)", options: ["parti", "partie", "partis", "parties"], answer: 2, why: "جمع مذكر: partis." },
      { id: "fa2-3-e3", type: "mcq", tag: "accord", q: "Elles sont ____ tôt. (arriver)", options: ["arrivé", "arrivée", "arrivés", "arrivées"], answer: 3, why: "جمع مؤنث: arrivées." },
      { id: "fa2-3-e4", type: "mcq", tag: "etre-pc", q: "أي فعل بياخد être؟", options: ["manger", "parler", "venir", "finir"], answer: 2, why: "venir فعل حركة، فبياخد être." },
      { id: "fa2-3-e5", type: "mcq", tag: "accord", q: "«هي أكلت» إزاي؟", options: ["Elle a mangée", "Elle a mangé", "Elle est mangée", "Elle est mangé"], answer: 1, why: "manger مع avoir: مفيش مطابقة مع الفاعل." },
      { id: "fa2-3-e6", type: "mcq", tag: "accord", q: "Nous sommes ____ à la maison. (rester)", options: ["resté", "restés", "restées", "rester"], answer: 1, why: "nous جمع، والمطابقة بتبقى -s (أو -es لو كلهن مؤنث)." },
      { id: "fa2-3-w1", type: "write", tag: "accord", q: "اكمّل: Elle est ____ . (aller)", accept: ["allée", "allee"], hint: "مؤنث، فزوّد تاء", why: "elle est allée." },
      { id: "fa2-3-w2", type: "write", tag: "etre-pc", q: "اكمّل: Ils ____ venus.", accept: ["sont"], hint: "être مع ils", why: "ils sont venus." },
      { id: "fa2-3-w3", type: "write", tag: "accord", q: "اكتب «هما (مؤنث) وصلوا» (arriver)", accept: ["elles sont arrivées", "elles sont arrivees"], hint: "مطابقة كاملة", why: "elles sont arrivées." }
    ],
    harder: [
      { id: "fa2-3-h1", type: "mcq", tag: "accord", q: "أي جملة من دول صح؟", options: ["Elle a allée au marché", "Elle est allée au marché", "Elle est allé au marché", "Elle a allé au marché"], answer: 1, why: "aller بـ être + مطابقة: elle est allée." },
      { id: "fa2-3-h2", type: "mcq", tag: "accord", q: "«البنتين ولدوا سنة ٢٠٠٠» — إيه الصح؟", options: ["Elles sont nées en 2000", "Elles sont né en 2000", "Elles ont nées en 2000", "Elles est nées en 2000"], answer: 0, why: "naître بـ être + مطابقة جمع مؤنث: nées." },
      { id: "fa2-3-h3", type: "write", tag: "accord", q: "اكتب «احنا (ولاد وبنات) قعدنا» (rester)", accept: ["nous sommes restés", "nous sommes restes"], hint: "جمع فيه مذكر → -s", why: "nous sommes restés." }
    ]
  });
})();
