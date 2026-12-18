/* لغة كل يوم — الإيطالية، المستوى B1 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});
  var L = (IT.lessons = IT.lessons || []);

  L.push({
    id: "ib1-1", level: "B1", title: "imperfetto مقابل passato prossimo", sub: "leggevo / ho letto", minutes: 16, basics: true,
    goals: ["تكوّن الـ imperfetto", "تعرف إمتى تحكي خلفية وإمتى تحكي حدث", "تحكي قصة بالزمنين مع بعض"],
    sections: [
      { h: "الفرق في سطر", p: "الـ <b>passato prossimo</b> حدث محدد خلص: «أكلت الساعة تمانية». والـ <b>imperfetto</b> وصف أو عادة أو حاجة كانت شغالة: «كنت بأكل كل يوم تمانية». الأول صورة والتاني فيلم." },
      { h: "إزاي بيتكوّن", p: "بنشيل <b>-re</b> من المصدر ونحط النهايات: <b>-vo, -vi, -va, -vamo, -vate, -vano</b>. <b>parlare → parlavo</b>، <b>vedere → vedevo</b>، <b>dormire → dormivo</b>. والاستثناء المهم: <b>essere → ero, eri, era, eravamo, eravate, erano</b>.", list: ["parlavo, parlavi, parlava", "parlavamo, parlavate, parlavano", "ero, eri, era, eravamo, eravate, erano"] },
      { h: "إمتى imperfetto", p: "للوصف في الماضي (la casa era grande)، وللعادات (ogni domenica andavamo al mare)، وللحالة (avevo paura)، وللحاجة اللي كانت شغالة لما حاجة تانية حصلت (dormivo quando ha suonato il telefono)." },
      { h: "إمتى passato prossimo", p: "لحدث واحد خلص وله نتيجة (sono arrivato tardi)، ولسلسلة أحداث (è entrato, si è seduto, ha ordinato un caffè)، ولحاجة في وقت محدد (ieri alle otto ho mangiato)." },
      { h: "الاتنين مع بعض", p: "أجمل استخدام: الخلفية بالـ imperfetto والحدث بالـ passato prossimo. <b>Mentre leggevo, è arrivato Marco</b> — بينما كنت بقرأ، ماركو وصل. ده اللي بيخلي الحكاية طبيعية." }
    ],
    examples: [
      { en: "Quando ero piccolo, giocavo a calcio.", ar: "لما كنت صغير، كنت بلعب كورة." },
      { en: "Ieri ho visto un film.", ar: "امبارح شفت فيلم." },
      { en: "Pioveva e non avevo l'ombrello.", ar: "كانت بتمطر ومعايا مفيش شمسية." },
      { en: "Leggevo quando lei è arrivata.", ar: "كنت بقرأ لما هي وصلت." },
      { en: "Ogni estate andavamo al mare.", ar: "كل صيف كنا بنروح البحر." },
      { en: "Ha finito il lavoro ed è uscito.", ar: "خلص شغله وخرج." }
    ],
    simple: [
      { tag: "imperfetto", title: "imperfetto في سطر", text: "جذر الفعل + vo/vi/va/vamo/vate/vano. و essere → ero. للوصف والعادة والخلفية." }
    ],
    exercises: [
      { id: "ib1-1-e1", type: "mcq", tag: "imperfetto", q: "Quando ero piccolo, ____ a calcio. (giocare)", options: ["ho giocato", "giocavo", "gioco", "giocherò"], answer: 1, why: "عادة في الماضي → imperfetto." },
      { id: "ib1-1-e2", type: "mcq", tag: "imperfetto", q: "Ogni estate ____ al mare. (andare)", options: ["siamo andati", "andavamo", "andiamo", "andremo"], answer: 1, why: "كل صيف = عادة → imperfetto." },
      { id: "ib1-1-e3", type: "mcq", tag: "pp", q: "Ieri ____ un film. (vedere)", options: ["vedevo", "ho visto", "vedo", "vedrò"], answer: 1, why: "حدث محدد → passato prossimo." },
      { id: "ib1-1-e4", type: "mcq", tag: "imperfetto", q: "imperfetto من essere (io)؟", options: ["ero", "sono stato", "fui", "sarò"], answer: 0, why: "essere → ero." },
      { id: "ib1-1-e5", type: "mcq", tag: "mix", q: "____ quando il telefono ha suonato. (dormire)", options: ["Ho dormito", "Dormivo", "Dormo", "Dormirò"], answer: 1, why: "الخلفية → imperfetto." },
      { id: "ib1-1-e6", type: "mcq", tag: "imperfetto", q: "____ e non avevo l'ombrello. (piovere)", options: ["Ha piovuto", "Pioveva", "Piove", "Pioverà"], answer: 1, why: "وصف جو مستمر → imperfetto." },
      { id: "ib1-1-w1", type: "write", tag: "imperfetto", q: "اكمّل: Noi ____ a Roma. (abitare، imperfetto)", accept: ["abitavamo"], hint: "جذر + vamo", why: "noi abitavamo." },
      { id: "ib1-1-w2", type: "write", tag: "imperfetto", q: "اكمّل: Loro ____ stanchi. (essere، imperfetto)", accept: ["erano"], hint: "essere", why: "loro erano." },
      { id: "ib1-1-w3", type: "write", tag: "pp", q: "اكتب «وصلت» (arrivare، مؤنث، ماضي)", accept: ["sono arrivata"], hint: "essere + مطابقة", why: "sono arrivata." }
    ],
    harder: [
      { id: "ib1-1-h1", type: "mcq", tag: "mix", q: "أي جملة أصح؟", options: ["Quando ero piccolo, ho giocato a calcio ogni giorno", "Quando ero piccolo, giocavo a calcio ogni giorno", "Quando sono stato piccolo, giocavo a calcio", "Quando ero piccolo, giocai sempre"], answer: 1, why: "كل يوم = عادة → imperfetto." },
      { id: "ib1-1-h2", type: "mcq", tag: "mix", q: "«كنت بقرأ لما هي وصلت» إزاي؟", options: ["Ho letto quando lei arrivava", "Leggevo quando lei è arrivata", "Leggo quando lei è arrivata", "Ho letto quando lei è arrivata"], answer: 1, why: "الخلفية imperfetto والحدث passato prossimo." },
      { id: "ib1-1-h3", type: "write", tag: "imperfetto", q: "اكمّل: Voi ____ spesso al cinema. (andare، imperfetto)", accept: ["andavate"], hint: "جذر + vate", why: "voi andavate." }
    ]
  });

  L.push({
    id: "ib1-2", level: "B1", title: "المستقبل والشرط البسيط", sub: "andrò — andrei", minutes: 14, basics: true,
    goals: ["تكوّن المستقبل", "تفرّق بين المستقبل والشرط", "تتكلم عن خططك ووعودك"],
    sections: [
      { h: "المستقبل", p: "أفعال <b>-are</b> بتحول الـ a لـ e: <b>parlare → parlerò</b>. وأفعال <b>-ere</b> و <b>-ire</b> بتاخد النهاية على المصدر: <b>vedere → vedrò</b>، <b>dormire → dormirò</b>. النهايات: <b>-ò, -ai, -à, -emo, -ete, -anno</b>." },
      { h: "الشواذ", p: "<b>essere → sarò</b>، <b>avere → avrò</b>، <b>andare → andrò</b>، <b>fare → farò</b>، <b>dare → darò</b>، <b>stare → starò</b>، <b>venire → verrò</b>، <b>volere → vorrò</b>، <b>potere → potrò</b>، <b>dovere → dovrò</b>." },
      { h: "الشرط", p: "نفس الجذر + نهايات <b>-ei, -esti, -ebbe, -emmo, -este, -ebbero</b>: <b>parlerei</b>، <b>andrei</b>، <b>sarei</b>، <b>avrei</b>. الشرط بيستخدم للطلب المهذب والرغبة والنصيحة: <b>Vorrei un caffè</b>، <b>Andrei in Italia</b>." },
      { h: "الفرق", p: "<b>Andrò</b> = هروح (خطة مؤكدة). <b>Andrei</b> = كنت هروح / أروح (رغبة أو شرط). <b>Domani andrò a Roma</b> خطة، و <b>Se avessi tempo, andrei a Roma</b> شرط غير واقعي." },
      { h: "في الكلام", p: "الإيطالي كمان بيستخدم المضارع للمستقبل القريب زي العربي: <b>Domani vado a Roma</b> صح تمامًا. والمستقبل البسيط للوعود والتوقعات البعيدة: <b>Ti chiamerò</b> = هكلمك." }
    ],
    examples: [
      { en: "Domani andrò a Roma.", ar: "بكرة هروح روما." },
      { en: "Ti chiamerò stasera.", ar: "هكلمك النهاردة بالليل." },
      { en: "Vorrei un caffè, per favore.", ar: "عايز قهوة، لو سمحت." },
      { en: "Se avessi tempo, verrei.", ar: "لو كان عندي وقت، كنت جيت." },
      { en: "Sarà qui alle otto.", ar: "هيكون هنا الساعة تمانية." },
      { en: "Domani vado al mare.", ar: "بكرة رايح البحر." }
    ],
    simple: [
      { tag: "futuro", title: "المستقبل في سطر", text: "parlerò، vedrò، dormirò. والشواذ: sarò، avrò، andrò، farò، verrò. والشرط: parlerei." }
    ],
    exercises: [
      { id: "ib1-2-e1", type: "mcq", tag: "futuro", q: "Domani ____ a Roma. (andare)", options: ["vado", "andrò", "andrei", "andavo"], answer: 1, why: "المستقبل: andrò." },
      { id: "ib1-2-e2", type: "mcq", tag: "futuro", q: "مستقبل essere (io)؟", options: ["sarò", "ero", "sarei", "sono"], answer: 0, why: "essere → sarò." },
      { id: "ib1-2-e3", type: "mcq", tag: "condizionale", q: "____ un caffè, per favore. (طلب مهذب)", options: ["Voglio", "Vorrei", "Vorrei avere", "Vorrò"], answer: 1, why: "الطلب المهذب بالشرط: vorrei." },
      { id: "ib1-2-e4", type: "mcq", tag: "futuro", q: "مستقبل avere (noi)؟", options: ["avremo", "avremmo", "abbiamo", "avrò"], answer: 0, why: "avere → avremo." },
      { id: "ib1-2-e5", type: "mcq", tag: "condizionale", q: "Se avessi tempo, ____ . (venire)", options: ["verrò", "verrei", "venivo", "vengo"], answer: 1, why: "الشرط غير الواقعي: verrei." },
      { id: "ib1-2-e6", type: "mcq", tag: "futuro", q: "مستقبل fare (loro)؟", options: ["faranno", "fanno", "farebbero", "farò"], answer: 0, why: "fare → faranno." },
      { id: "ib1-2-w1", type: "write", tag: "futuro", q: "اكمّل: Domani ____ a Roma. (andare، مستقبل)", accept: ["andrò", "andro"], hint: "andare شاذة", why: "andrò." },
      { id: "ib1-2-w2", type: "write", tag: "futuro", q: "اكمّل: ____ qui alle otto. (essere، مستقبل)", accept: ["sarà", "sara"], hint: "essere", why: "sarà." },
      { id: "ib1-2-w3", type: "write", tag: "condizionale", q: "اكتب «كنت هروح» (andare، شرط)", accept: ["andrei"], hint: "جذر + ei", why: "andrei." }
    ],
    harder: [
      { id: "ib1-2-h1", type: "mcq", tag: "futuro", q: "أي جملة أقرب للكلام اليومي عن خطة بكرة؟", options: ["Domani andrò a Roma", "Domani vado a Roma", "Domani andrei a Roma", "Domani andavo a Roma"], answer: 1, why: "المضارع بيستخدم للمستقبل القريب في الكلام." },
      { id: "ib1-2-h2", type: "mcq", tag: "condizionale", q: "مستقبل potere (io)؟", options: ["potrò", "potrei", "posso", "potevo"], answer: 0, why: "potere → potrò (من غير i)." },
      { id: "ib1-2-h3", type: "write", tag: "futuro", q: "اكمّل: Loro ____ insieme. (mangiare، مستقبل)", accept: ["mangeranno"], hint: "mangiare → mangeranno", why: "mangeranno." }
    ]
  });

  L.push({
    id: "ib1-3", level: "B1", title: "ci و ne", sub: "ci vado — ne voglio due", minutes: 15, basics: true,
    goals: ["تعرف إن ci بتعوّض المكان", "تعرف إن ne بتعوّض الكمية و di", "تحط الاتنين في مكانهم الصح"],
    sections: [
      { h: "ci", p: "<b>ci</b> بتعوّض مكان أو حاجة قبلها <b>a/in/su</b>. <b>Vai a Roma? — Sì, ci vado</b>. و <b>Pensi al lavoro? — Sì, ci penso</b>. وبتيجي كمان في تعبيرات ثابتة: <b>c'è</b> (فيه)، <b>ci sono</b> (فيهم)." },
      { h: "ne", p: "<b>ne</b> بتعوّض كمية أو حاجة قبلها <b>di</b>. <b>Vuoi del caffè? — Sì, ne voglio</b>. و <b>Hai fratelli? — Ne ho due</b>. والعدد بيفضل بعد الفعل: <b>ne ho due</b> مش «ho due ne»." },
      { h: "المكان في الجملة", p: "زي باقي الضمائر: قبل الفعل المصرف. <b>Ci vado</b>، <b>Non ci vado</b>، <b>Ne ho parlato</b>. وفي الماضي مع المطابقة: <b>Ne ho comprati due</b> (لو الحاجة مذكرة جمع)." },
      { h: "تعبيرات لازم تعرفها", p: "<b>c'è / ci sono</b> (فيه)، <b>ci vuole</b> (بيحتاج وقت)، <b>ci penso io</b> (أنا هتولى الموضوع)، <b>ne vale la pena</b> (يستاهل)، <b>non ne ho idea</b> (معرفش)." }
    ],
    examples: [
      { en: "Vai a Roma? — Sì, ci vado.", ar: "رايح روما؟ — أيوه، رايحها." },
      { en: "Vuoi del caffè? — Sì, ne voglio.", ar: "عايز قهوة؟ — أيوه، عايز." },
      { en: "Hai fratelli? — Ne ho due.", ar: "عندك أخوات؟ — عندي اتنين." },
      { en: "C'è un problema.", ar: "فيه مشكلة." },
      { en: "Ci vuole un'ora.", ar: "بياخد ساعة." },
      { en: "Non ne ho idea.", ar: "معرفش." }
    ],
    simple: [
      { tag: "cine", title: "ci و ne في سطر", text: "ci = مكان أو a + حاجة. ne = di + حاجة أو كمية. الاتنين قبل الفعل." }
    ],
    exercises: [
      { id: "ib1-3-e1", type: "mcq", tag: "cine", q: "Vai a Roma? — Sì, ____ vado.", options: ["ci", "ne", "lo", "gli"], answer: 0, why: "مكان → ci." },
      { id: "ib1-3-e2", type: "mcq", tag: "cine", q: "Vuoi del caffè? — Sì, ____ voglio.", options: ["ci", "ne", "lo", "la"], answer: 1, why: "del = di + كمية → ne." },
      { id: "ib1-3-e3", type: "mcq", tag: "cine", q: "Hai fratelli? — ____ due.", options: ["Ne ho", "Li ho", "Ci ho", "Gli ho"], answer: 0, why: "العدد من شيء → ne ho due." },
      { id: "ib1-3-e4", type: "mcq", tag: "cine", q: "____ un problema.", options: ["C'è", "Ci sono", "Ne è", "Ci ha"], answer: 0, why: "c'è = فيه (مفرد)." },
      { id: "ib1-3-e5", type: "mcq", tag: "cine", q: "____ due ore per arrivare.", options: ["Ci vuole", "Ci vogliono", "Ne vuole", "Ci sono"], answer: 1, why: "مع الجمع (due ore) بنقول ci vogliono." },
      { id: "ib1-3-e6", type: "mcq", tag: "cine", q: "«معرفش» إزاي؟", options: ["Non ne ho idea", "Non ci ho idea", "Non lo ho idea", "Non ho ne idea"], answer: 0, why: "تعبير ثابت: non ne ho idea." },
      { id: "ib1-3-w1", type: "write", tag: "cine", q: "اكمّل: Vai al cinema? — Sì, ____ vado.", accept: ["ci"], hint: "مكان", why: "ci vado." },
      { id: "ib1-3-w2", type: "write", tag: "cine", q: "اكمّل: Vuoi dell'acqua? — Sì, ____ voglio.", accept: ["ne"], hint: "di + كمية", why: "ne voglio." },
      { id: "ib1-3-w3", type: "write", tag: "cine", q: "اكتب «فيه» (مفرد) بالإيطالي", accept: ["c'è", "ce"], hint: "ci + è", why: "c'è." }
    ],
    harder: [
      { id: "ib1-3-h1", type: "mcq", tag: "cine", q: "أنهي جملة غلط؟", options: ["Ci vado", "Ne voglio", "Ne ho due", "Ci ho due fratelli"], answer: 3, why: "الصح: ho due fratelli / ne ho due." },
      { id: "ib1-3-h2", type: "mcq", tag: "cine", q: "Le mele? Ne ho ____ due.", options: ["comprato", "comprate", "comprati", "comprare"], answer: 1, why: "mele جمع مؤنث → comprate." },
      { id: "ib1-3-h3", type: "write", tag: "cine", q: "اكمّل: ____ un'ora per arrivare. (بياخد)", accept: ["ci vuole"], hint: "مفرد", why: "ci vuole un'ora." }
    ]
  });

  L.push({
    id: "ib1-4", level: "B1", title: "الضمائر المدمجة", sub: "me lo — gliela — te ne", minutes: 14, basics: true,
    goals: ["تدمج ضميرين في كلمة واحدة", "تعرف ترتيب الضمائر", "تستخدم glielo و me ne صح"],
    sections: [
      { h: "القاعدة", p: "لما ييجي ضمير غير مباشر (mi, ti, gli, le, ci, vi) قبل ضمير مباشر (lo, la, li, le) أو ne، بيتدمجوا في كلمة واحدة، والضمير غير المباشر بيتغير شكله: <b>mi → me</b>، <b>ti → te</b>، <b>ci → ce</b>، <b>vi → ve</b>، و <b>gli/le → glie</b>." },
      { h: "الأشكال", p: "<b>me lo</b>، <b>me la</b>، <b>te li</b>، <b>ce ne</b>، <b>ve lo</b>، و <b>glielo / gliela / glieli / gliele</b> للاتنين مذكر ومؤنث. <b>Me lo dai?</b> = تديهولي؟ <b>Gliela mando</b> = هبعتهالها/هبعتهاله." },
      { h: "مع حرف العلة", p: "قبل فعل بادئ بحرف علة أو قبل المساعد في الماضي، glielo بتتحول لـ <b>gliel'</b>: <b>Gliel'ho detto</b> = قلتله. ونفس الحاجة مع me lo → <b>me l'ha dato</b>." },
      { h: "في الماضي", p: "الضمير بيفضل قبل المساعد، والمطابقة بتحصل مع المباشر: <b>Me le ha date</b> = هو داهالي (الحاجات المؤنثة). لاحظ إن الـ e الأخيرة دي مطابقة مع le." }
    ],
    examples: [
      { en: "Me lo dai, per favore?", ar: "تديهولي، لو سمحت؟" },
      { en: "Glielo dico domani.", ar: "هقوله له بكرة." },
      { en: "Gliel'ho detto ieri.", ar: "قلتله امبارح." },
      { en: "Te la mando per email.", ar: "هبعتهالك بالإيميل." },
      { en: "Ce ne sono molti.", ar: "فيه كتير منهم." },
      { en: "Me le ha date ieri.", ar: "هو داهالي امبارح." }
    ],
    simple: [
      { tag: "combinati", title: "المدمجة في سطر", text: "mi→me، ti→te، ci→ce، vi→ve، gli/le→glie. me lo، te la، glielo، ce ne." }
    ],
    exercises: [
      { id: "ib1-4-e1", type: "mcq", tag: "combinati", q: "«ممكن تديهولي؟» إزاي؟", options: ["Mi lo dai?", "Me lo dai?", "Lo mi dai?", "Me dai lo?"], answer: 1, why: "mi + lo = me lo." },
      { id: "ib1-4-e2", type: "mcq", tag: "combinati", q: "«بقوله له» إزاي؟", options: ["Gli lo dico", "Glielo dico", "Lo gli dico", "Gli dico lo"], answer: 1, why: "gli + lo = glielo." },
      { id: "ib1-4-e3", type: "mcq", tag: "combinati", q: "«قلتله» (ماضي) إزاي؟", options: ["Glielo ho detto", "Gliel'ho detto", "Gli l'ho detto", "Ho glielo detto"], answer: 1, why: "قبل حرف العلة: gliel'ho detto." },
      { id: "ib1-4-e4", type: "mcq", tag: "combinati", q: "«هبعتهالك» (الرسالة) إزاي؟", options: ["Te la mando", "Ti la mando", "La ti mando", "Te mando la"], answer: 0, why: "ti + la = te la." },
      { id: "ib1-4-e5", type: "mcq", tag: "combinati", q: "Ce ____ sono molti. (منهم)", options: ["ne", "lo", "li", "gli"], answer: 0, why: "ce ne sono molti." },
      { id: "ib1-4-e6", type: "mcq", tag: "combinati", q: "Me le ha ____ ieri. (dare)", options: ["dato", "date", "dati", "dare"], answer: 1, why: "المفعول (le، مؤنث جمع) قبل الفعل → date." },
      { id: "ib1-4-w1", type: "write", tag: "combinati", q: "اكمّل: ____ dico domani. (هقوله له)", accept: ["glielo"], hint: "gli + lo", why: "glielo dico." },
      { id: "ib1-4-w2", type: "write", tag: "combinati", q: "اكمّل: ____ dai il libro? (تديهولي)", accept: ["me lo"], hint: "mi + lo", why: "me lo dai." },
      { id: "ib1-4-w3", type: "write", tag: "combinati", q: "اكمّل: ____ mando la lettera. (هبعتهالك)", accept: ["te la"], hint: "ti + la", why: "te la mando." }
    ],
    harder: [
      { id: "ib1-4-h1", type: "mcq", tag: "combinati", q: "أي جملة سليمة؟", options: ["Gli lo ho dato", "Gliel'ho dato", "Gli l'ho dato", "Ho glielo dato"], answer: 1, why: "gliel' + ho + dato." },
      { id: "ib1-4-h2", type: "mcq", tag: "combinati", q: "فين الجملة الغلط؟", options: ["Me lo puoi dare?", "Te la mando", "Ci ne sono molti", "Glielo dico"], answer: 2, why: "الصح: ce ne sono molti." },
      { id: "ib1-4-h3", type: "write", tag: "combinati", q: "اكمّل: ____ ho parlato ieri. (لهم، ماضي)", accept: ["gli"], hint: "غير مباشر جمع", why: "gli ho parlato." }
    ]
  });

  L.push({
    id: "ib1-5", level: "B1", kind: "review", title: "مراجعة B1", sub: "الأزمنة والضمائر والمستقبل", minutes: 15, basics: false,
    goals: ["تفرّق بين الأزمنة في سياق واحد", "تراجع ci و ne والمدمجة", "تتأكد إنك جاهز لـ B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الـ imperfetto مقابل الـ passato prossimo، المستقبل والشرط، ci و ne، والضمائر المدمجة." },
      { h: "خريطة سريعة", p: "حدث خلص في وقت محدد؟ passato prossimo. وصف أو عادة؟ imperfetto. خطة؟ مضارع أو مستقبل. طلب مهذب؟ شرط (vorrei). مكان؟ ci. كمية؟ ne.", list: ["حدث محدد → passato prossimo", "خلفية/عادة → imperfetto", "طلب مهذب → vorrei", "كمية → ne"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ بتفتح B2، والغلط بيرجع في المراجعة." }
    ],
    examples: [
      { en: "Quando ero a Roma, ho visitato il Colosseo.", ar: "لما كنت في روما، زرت الكولوسيوم." },
      { en: "Se vuoi, ci andiamo domani.", ar: "لو عايز، نروح بكرة." },
      { en: "Ne ho già parlato con lei.", ar: "أنا اتكلمت معاها في ده قبل كده." }
    ],
    simple: [
      { tag: "recap3", title: "ملخص B1 في سطر", text: "زمنين للماضي، مستقبل وشرط، ci و ne، وضمائر مدمجة." }
    ],
    exercises: [
      { id: "ib1-5-e1", type: "mcq", tag: "recap3", q: "Quando ero piccolo, ____ a Roma.", options: ["ho abitato", "abitavo", "abiterò", "abito"], answer: 1, why: "فترة في الماضي → imperfetto." },
      { id: "ib1-5-e2", type: "mcq", tag: "recap3", q: "Ieri sera ____ un film.", options: ["guardavo", "ho guardato", "guarderò", "guardo"], answer: 1, why: "حدث محدد → passato prossimo." },
      { id: "ib1-5-e3", type: "mcq", tag: "recap3", q: "Vai in ufficio? — Sì, ____ vado.", options: ["ne", "ci", "lo", "gli"], answer: 1, why: "مكان → ci." },
      { id: "ib1-5-e4", type: "mcq", tag: "recap3", q: "Se avessi tempo, ____ con te.", options: ["verrò", "verrei", "vengo", "venivo"], answer: 1, why: "شرط غير واقعي → condizionale." },
      { id: "ib1-5-e5", type: "mcq", tag: "recap3", q: "Domani ____ bello.", options: ["fa", "farà", "faceva", "farebbe"], answer: 1, why: "توقع للمستقبل → مستقبل." },
      { id: "ib1-5-e6", type: "mcq", tag: "recap3", q: "Hai del pane? — Sì, ____ ho.", options: ["ne", "ci", "lo", "li"], answer: 0, why: "كمية بـ di → ne." },
      { id: "ib1-5-w1", type: "write", tag: "recap3", q: "اكمّل: ____ partire adesso. (أنا، مستقبل قريب)", accept: ["sto per"], hint: "sto per + مصدر", why: "Sto per partire (أو parto)." },
      { id: "ib1-5-w2", type: "write", tag: "recap3", q: "اكمّل: Siamo ____ al cinema ieri. (andare)", accept: ["andati"], hint: "جمع مذكر", why: "siamo andati." },
      { id: "ib1-5-w3", type: "write", tag: "recap3", q: "اكتب «فيه» (يوجد) بالإيطالي", accept: ["c'è", "ce"], hint: "ci + è", why: "c'è." }
    ],
    harder: [
      { id: "ib1-5-h1", type: "mcq", tag: "recap3", q: "أي جملة مافيهاش غلطة؟", options: ["Se avrò tempo, verrei", "Se avessi tempo, verrei", "Se avessi tempo, verrò", "Se avrei tempo, verrei"], answer: 1, why: "se + congiuntivo imperfetto → condizionale." },
      { id: "ib1-5-h2", type: "mcq", tag: "recap3", q: "Pioveva quando ____ di casa.", options: ["sono uscito", "uscivo", "uscirò", "esco"], answer: 0, why: "الحدث اللي قطع الخلفية → passato prossimo." },
      { id: "ib1-5-h3", type: "write", tag: "recap3", q: "اكمّل: ____ ho dato il libro. (له)", accept: ["gli"], hint: "غير مباشر", why: "gli ho dato." }
    ]
  });
})();
