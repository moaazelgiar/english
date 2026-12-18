/* لغة كل يوم — الإيطالية، المستوى B2 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});
  var L = (IT.lessons = IT.lessons || []);

  L.push({
    id: "ib2-1", level: "B2", title: "الـ congiuntivo: صيغة الشك والرغبة", sub: "penso che sia — voglio che tu venga", minutes: 16, basics: true,
    goals: ["تكوّن الـ congiuntivo presente", "تعرف التعبيرات اللي بتجيب معاها congiuntivo", "تفرّقه عن المؤشر العادي"],
    sections: [
      { h: "إيه هو", p: "الـ <b>congiuntivo</b> مش زمن، ده مزاج: صيغة بتستخدمها لما الكلام مش حقيقة مؤكدة، لكن رأي أو شك أو رغبة أو ضرورة. <b>Penso che lui abbia ragione</b> — أظن إنه معاه حق. مش «ha»." },
      { h: "التكوين", p: "أفعال <b>-are</b> بتاخد <b>-i</b>: che io parli, che tu parli, che lui parli, che noi parliamo, che voi parliate, che loro parlino. وأفعال <b>-ere/-ire</b> بتاخد <b>-a</b>: che io veda, che lui veda, che loro vedano." },
      { h: "الشواذ", p: "<b>essere → sia, sia, sia, siamo, siate, siano</b>. <b>avere → abbia</b>. <b>andare → vada</b>، <b>fare → faccia</b>، <b>dare → dia</b>، <b>stare → stia</b>، <b>sapere → sappia</b>، <b>potere → possa</b>." },
      { h: "إمتى بيجي", p: "بعد أفعال الرأي (penso che, credo che)، والشك (dubito che)، والرغبة (voglio che, spero che)، والضرورة (è necessario che, bisogna che)، والمشاعر (sono contento che)، وبعد <b>benché</b> و <b>prima che</b> و <b>senza che</b>." },
      { h: "إمتى ميجيش", p: "لو الكلام مؤكد أو إخبار، بنستخدم المؤشر: <b>Penso che viene</b> غلط، الصح <b>Penso che venga</b>. لكن <b>So che viene</b> صح، لأن «أعرف» يقين مش رأي. و <b>secondo me viene</b> صح كمان لأن secondo me مش فعل." }
    ],
    examples: [
      { en: "Penso che lui abbia ragione.", ar: "أظن إنه معاه حق." },
      { en: "Spero che tu stia bene.", ar: "أتمنى تكون بخير." },
      { en: "Bisogna che tu parta subito.", ar: "لازم تمشي حالًا." },
      { en: "Benché sia stanco, continua.", ar: "رغم إنه تعبان، بيكمل." },
      { en: "Voglio che tu venga con me.", ar: "عايزك تيجي معايا." },
      { en: "È possibile che piova.", ar: "ممكن تمطر." }
    ],
    simple: [
      { tag: "cong", title: "congiuntivo في سطر", text: "-are → -i (parli)، -ere/-ire → -a (veda). والشواذ: sia، abbia، vada، faccia." }
    ],
    exercises: [
      { id: "ib2-1-e1", type: "mcq", tag: "cong", q: "Penso che lui ____ ragione.", options: ["ha", "abbia", "avrà", "aveva"], answer: 1, why: "pensare che + congiuntivo: abbia." },
      { id: "ib2-1-e2", type: "mcq", tag: "cong", q: "Spero che tu ____ bene.", options: ["stai", "stia", "starai", "stavi"], answer: 1, why: "sperare che + congiuntivo: stia." },
      { id: "ib2-1-e3", type: "mcq", tag: "cong", q: "Bisogna che tu ____ subito. (partire)", options: ["parti", "parta", "partirai", "partivi"], answer: 1, why: "bisogna che + congiuntivo: parta." },
      { id: "ib2-1-e4", type: "mcq", tag: "cong", q: "congiuntivo من essere (lui)؟", options: ["è", "sia", "sarà", "era"], answer: 1, why: "essere → sia." },
      { id: "ib2-1-e5", type: "mcq", tag: "cong", q: "أي تعبير مبياخدش congiuntivo؟", options: ["penso che", "benchè", "so che", "spero che"], answer: 2, why: "so che = يقين، فبياخد مؤشر." },
      { id: "ib2-1-e6", type: "mcq", tag: "cong", q: "Voglio che tu ____ con me. (venire)", options: ["vieni", "venga", "verrai", "venivi"], answer: 1, why: "volere che + congiuntivo: venga." },
      { id: "ib2-1-w1", type: "write", tag: "cong", q: "اكمّل: Penso che lui ____ (essere) stanco.", accept: ["sia"], hint: "congiuntivo من essere", why: "che lui sia." },
      { id: "ib2-1-w2", type: "write", tag: "cong", q: "اكمّل: Spero che tu ____ (potere) venire.", accept: ["possa"], hint: "potere شاذة", why: "che tu possa." },
      { id: "ib2-1-w3", type: "write", tag: "cong", q: "اكمّل: Benché ____ (essere) tardi, resto.", accept: ["sia"], hint: "benchè + congiuntivo", why: "benché sia tardi." }
    ],
    harder: [
      { id: "ib2-1-h1", type: "mcq", tag: "cong", q: "أي جملة مكتوبة صح؟", options: ["Penso che lui è malato", "Penso che lui sia malato", "So che lui sia malato", "Credo che lui è malato"], answer: 1, why: "الرأي بـ congiuntivo، واليقين بمؤشر." },
      { id: "ib2-1-h2", type: "mcq", tag: "cong", q: "È possibile che ____ domani.", options: ["piove", "piova", "pioverà", "pioveva"], answer: 1, why: "il possibile che + congiuntivo." },
      { id: "ib2-1-h3", type: "write", tag: "cong", q: "اكمّل: Sono contento che tu ____ qui. (essere)", accept: ["sia"], hint: "مشاعر → congiuntivo", why: "che tu sia." }
    ]
  });

  L.push({
    id: "ib2-2", level: "B2", title: "الشرط والـ condizionale passato", sub: "se avessi saputo, sarei venuto", minutes: 15, basics: true,
    goals: ["تكوّن الشرط بنوعيه", "تعرف الشرط المستحيل في الماضي", "تعبر عن الندم"],
    sections: [
      { h: "الشرط الواقعي", p: "<b>Se + مضارع، + مضارع أو مستقبل</b>: <b>Se ho tempo, vengo</b> — لو عندي وقت، هاجي. ده شرط ممكن." },
      { h: "الشرط الخيالي", p: "<b>Se + congiuntivo imperfetto, + condizionale presente</b>: <b>Se avessi tempo, verrei</b> — لو كان عندي وقت، كنت جيت. الـ congiuntivo imperfetto هنا مش ماضي، ده أسلوب شرط." },
      { h: "الشرط المستحيل في الماضي", p: "<b>Se + congiuntivo trapassato, + condizionale passato</b>: <b>Se avessi saputo, sarei venuto</b> — لو كنت عرفت، كنت جيت. ده للندم على حاجة فاتت." },
      { h: "الشواذ في الشرط", p: "<b>essere → fossi</b> (imperfetto)، <b>avere → avessi</b>، <b>fare → facessi</b>، <b>dire → dicessi</b>، <b>stare → stessi</b>. والـ condizionale passato = <b>avrei/sarei + participio</b>." },
      { h: "النصيحة والأدب", p: "الشرط هو أسلوب الأدب في الإيطالي: <b>Vorrei</b>، <b>Potresti aiutarmi?</b>، <b>Al posto tuo, non lo farei</b> — لو كنت مكانك، مكنتش عملت كده." }
    ],
    examples: [
      { en: "Se ho tempo, vengo.", ar: "لو عندي وقت، هاجي." },
      { en: "Se avessi tempo, verrei.", ar: "لو كان عندي وقت، كنت جيت." },
      { en: "Se avessi saputo, sarei venuto.", ar: "لو كنت عرفت، كنت جيت." },
      { en: "Potresti aiutarmi?", ar: "ممكن تساعدني؟" },
      { en: "Al posto tuo, non lo farei.", ar: "لو كنت مكانك، مكنتش عملت كده." },
      { en: "Se fossi ricco, viaggerei.", ar: "لو كنت غني، كنت سافرت." }
    ],
    simple: [
      { tag: "periodo", title: "الشرط في سطر", text: "se + مضارع → مضارع/مستقبل. se + congiuntivo imperfetto → condizionale. se + trapassato → condizionale passato." }
    ],
    exercises: [
      { id: "ib2-2-e1", type: "mcq", tag: "periodo", q: "Se ____ tempo, vengo.", options: ["ho", "avrei", "avessi", "avevo"], answer: 0, why: "شرط واقعي: se + مضارع." },
      { id: "ib2-2-e2", type: "mcq", tag: "periodo", q: "Se avessi più tempo, ____ .", options: ["vengo", "verrei", "verrò", "venivo"], answer: 1, why: "se + imperfetto → condizionale." },
      { id: "ib2-2-e3", type: "mcq", tag: "periodo", q: "Se avessi saputo, ____ .", options: ["sarei venuto", "verrei", "verrò", "venivo"], answer: 0, why: "شرط مستحيل في الماضي → condizionale passato." },
      { id: "ib2-2-e4", type: "mcq", tag: "periodo", q: "congiuntivo imperfetto من essere (io)؟", options: ["fossi", "ero", "sarei", "sia"], answer: 0, why: "essere → fossi." },
      { id: "ib2-2-e5", type: "mcq", tag: "periodo", q: "«ممكن تساعدني؟» بأدب إزاي؟", options: ["Puoi aiutarmi?", "Potresti aiutarmi?", "Mi aiuti!", "Aiutami"], answer: 1, why: "الشرط بيخلي الطلب ألطف." },
      { id: "ib2-2-e6", type: "mcq", tag: "periodo", q: "Se fossi ricco, ____ .", options: ["viaggio", "viaggerei", "viaggerò", "viaggiavo"], answer: 1, why: "se + imperfetto → condizionale: viaggerei." },
      { id: "ib2-2-w1", type: "write", tag: "periodo", q: "اكمّل: Se ____ tempo, verrei. (avere، congiuntivo imperfetto)", accept: ["avessi"], hint: "avere", why: "se avessi tempo." },
      { id: "ib2-2-w2", type: "write", tag: "periodo", q: "اكمّل: Se avessi saputo, ____ venuto. (essere، condizionale passato)", accept: ["sarei"], hint: "essere", why: "sarei venuto." },
      { id: "ib2-2-w3", type: "write", tag: "periodo", q: "اكمّل: Se ____ stanco, resterei a casa. (essere، congiuntivo imperfetto)", accept: ["fossi"], hint: "essere", why: "se fossi stanco." }
    ],
    harder: [
      { id: "ib2-2-h1", type: "mcq", tag: "periodo", q: "أنهي جملة صح؟", options: ["Se avrei tempo, verrei", "Se avessi tempo, verrei", "Se avessi tempo, verrò", "Se ho tempo, verrei"], answer: 1, why: "se + congiuntivo imperfetto → condizionale." },
      { id: "ib2-2-h2", type: "mcq", tag: "periodo", q: "«لو كنت عرفت، كنت جيت» إزاي؟", options: ["Se sapevo, venivo", "Se avessi saputo, sarei venuto", "Se saprei, verrei", "Se ho saputo, sono venuto"], answer: 1, why: "trapassato + condizionale passato." },
      { id: "ib2-2-h3", type: "write", tag: "periodo", q: "اكمّل: Al posto tuo, non lo ____ . (fare، condizionale)", accept: ["farei"], hint: "fare → farei", why: "non lo farei." }
    ]
  });

  L.push({
    id: "ib2-3", level: "B2", title: "si impersonale والمبني للمجهول", sub: "si dice — è stato costruito", minutes: 15, basics: true,
    goals: ["تستخدم si للمجهول العام", "تكوّن المبني للمجهول", "تقرأ أخبار وتقارير"],
    sections: [
      { h: "si impersonale", p: "الإيطالي بيهرب من الفاعل المجهول بـ <b>si</b> + الفعل في صيغة هو: <b>Qui si parla italiano</b> = هنا بيتكلموا إيطالي. و <b>Si dice che…</b> = بيقولوا إن… و <b>In Italia si mangia bene</b> = في إيطاليا بياكلوا كويس." },
      { h: "si مع الجمع", p: "لو الفعل متعدي وفيه مفعول جمع، الفعل بياخد صيغة الجمع: <b>Si vendono biglietti</b> = بيبيعوا تذاكر. و <b>Qui si affittano appartamenti</b>. القاعدة: si + الفعل في صيغة الجمع لو المفعول جمع." },
      { h: "المبني للمجهول", p: "المجهول = <b>essere</b> + اسم المفعول + <b>da</b> للفاعل: <b>La casa è stata costruita nel 1990</b>. وفي الأزمنة: <b>viene costruita</b> (مضارع)، <b>è stata costruita</b> (ماضي)، <b>sarà costruita</b> (مستقبل)." },
      { h: "الفرق بين si و المجهول", p: "<b>Si vende la casa</b> = البيت للبيع (إعلان). <b>La casa è venduta</b> = البيت اتباع (نتيجة). الـ si للعام والمعلوم، والمجهول للتأكيد على الحدث نفسه." },
      { h: "في الأخبار", p: "الأخبار مليانة بالاتنين: <b>Si è verificato un incidente</b>، <b>Il decreto è stato approvato</b>، <b>Si prevedono piogge</b>. لو عرفتهم، تقدر تقرا أي جورنال إيطالي." }
    ],
    examples: [
      { en: "Qui si parla italiano.", ar: "هنا بيتكلموا إيطالي." },
      { en: "Si dice che sia partito.", ar: "بيقولوا إنه سافر." },
      { en: "Si vendono biglietti qui.", ar: "بيبيعوا تذاكر هنا." },
      { en: "La casa è stata costruita nel 1990.", ar: "البيت اتبنى سنة ١٩٩٠." },
      { en: "Il decreto è stato approvato.", ar: "المرسوم اتوافق عليه." },
      { en: "Si prevedono piogge.", ar: "متوقع مطر." }
    ],
    simple: [
      { tag: "si", title: "si والمجهول في سطر", text: "si + فعل (هو) للعام، والجمع لو المفعول جمع. والمجهول: essere + participio + da." }
    ],
    exercises: [
      { id: "ib2-3-e1", type: "mcq", tag: "si", q: "Qui ____ italiano.", options: ["si parla", "si parlano", "si parlo", "parla si"], answer: 0, why: "si + الفعل في صيغة هو." },
      { id: "ib2-3-e2", type: "mcq", tag: "si", q: "Qui ____ biglietti.", options: ["si vende", "si vendono", "si vendo", "vende si"], answer: 1, why: "المفعول جمع → si vendono." },
      { id: "ib2-3-e3", type: "mcq", tag: "passivo", q: "La casa ____ costruita nel 1990.", options: ["è stata", "ha stata", "è essere", "fu stata"], answer: 0, why: "المجهول في الماضي: è stata costruita." },
      { id: "ib2-3-e4", type: "mcq", tag: "si", q: "____ che sia partito.", options: ["Si dice", "Si dicono", "Dice si", "Si dice che no"], answer: 0, why: "si dice che = بيقولوا إن." },
      { id: "ib2-3-e5", type: "mcq", tag: "passivo", q: "Il decreto ____ approvato.", options: ["è stato", "ha stato", "è essere", "ha essere"], answer: 0, why: "المجهول: è stato approvato." },
      { id: "ib2-3-e6", type: "mcq", tag: "si", q: "In Italia ____ bene.", options: ["si mangia", "si mangiano", "mangia si", "si mangio"], answer: 0, why: "si mangia bene = بياكلوا كويس." },
      { id: "ib2-3-w1", type: "write", tag: "si", q: "اكمّل: Qui ____ parla italiano. (الضمير العام)", accept: ["si"], hint: "si", why: "qui si parla." },
      { id: "ib2-3-w2", type: "write", tag: "passivo", q: "اكمّل: La casa è ____ costruita. (المساعد في الماضي)", accept: ["stata"], hint: "مطابقة مع casa", why: "è stata costruita." },
      { id: "ib2-3-w3", type: "write", tag: "si", q: "اكمّل: Si ____ biglietti qui. (vendere، جمع)", accept: ["vendono"], hint: "المفعول جمع", why: "si vendono biglietti." }
    ],
    harder: [
      { id: "ib2-3-h1", type: "mcq", tag: "si", q: "أي جملة تعدّها صح؟", options: ["Qui si vende i biglietti", "Qui si vendono i biglietti", "Qui si vendi biglietti", "Qui vende si biglietti"], answer: 1, why: "المفعول جمع → الفعل جمع." },
      { id: "ib2-3-h2", type: "mcq", tag: "passivo", q: "أي جملة مكتوبة غلط؟", options: ["La casa è stata venduta", "I documenti sono stati inviati", "La decisione è stata preso", "Il progetto è stato approvato"], answer: 2, why: "الصح: è stata presa (مطابقة مع decisione)." },
      { id: "ib2-3-h3", type: "write", tag: "passivo", q: "اكمّل: I documenti sono ____ inviati. (المساعد في الماضي)", accept: ["stati"], hint: "جمع مذكر", why: "sono stati inviati." }
    ]
  });

  L.push({
    id: "ib2-4", level: "B2", title: "الجمل النسبية والكلام غير المباشر", sub: "il libro che ho letto — mi ha detto che…", minutes: 15, basics: true,
    goals: ["تربط جملتين بضمير نسبي", "تنقل كلام حد", "تعرف تغيير الأزمنة في النقل"],
    sections: [
      { h: "الضمائر النسبية", p: "<b>che</b> للفاعل والمفعول (الأكثر استخدامًا)، و <b>cui</b> بعد حرف جر: <b>Il libro che ho letto</b>، <b>La ragazza a cui ho parlato</b>. و <b>il quale/la quale</b> في الأسلوب الرسمي." },
      { h: "chi e quello che", p: "<b>Chi</b> = اللي (بمعنى الشخص اللي): <b>Chi dorme non piglia pesci</b> — اللي بينام مش بيصطاد سمك. و <b>quello che</b> = اللي (للحاجة): <b>Quello che dici è vero</b>." },
      { h: "الكلام غير المباشر", p: "بننقل الكلام بـ <b>che</b>: <b>Ha detto che veniva</b> — قال إنه جاي. الأزمنة بتتغير: المضارع → imperfetto، المستقبل → condizionale، الماضي → trapassato." },
      { h: "السؤال غير المباشر", p: "السؤال بيتحول بـ <b>se</b>: <b>Mi ha chiesto se venivo</b> — سألني إذا كنت جاي. والسؤال بأداة بيفضل بأداته: <b>Mi ha chiesto dove abitavo</b>." },
      { h: "الأمر غير المباشر", p: "الأمر بيتحول لـ <b>di + مصدر</b>: <b>Mi ha detto di partire</b> — قاللي أمشي. والنفي: <b>Mi ha detto di non partire</b>." }
    ],
    examples: [
      { en: "Il libro che ho letto è bello.", ar: "الكتاب اللي قريته حلو." },
      { en: "La ragazza a cui ho parlato è mia sorella.", ar: "البنت اللي كلمتها أختي." },
      { en: "Ha detto che veniva.", ar: "قال إنه جاي." },
      { en: "Mi ha chiesto se venivo.", ar: "سألني إذا كنت جاي." },
      { en: "Mi ha detto di partire.", ar: "قاللي أمشي." },
      { en: "Quello che dici è vero.", ar: "اللي بتقوله صح." }
    ],
    simple: [
      { tag: "relativi", title: "النسبية وغير المباشر في سطر", text: "che للفاعل والمفعول، cui بعد حرف الجر. النقل: che للخبر، se للسؤال، di + مصدر للأمر." }
    ],
    exercises: [
      { id: "ib2-4-e1", type: "mcq", tag: "relativi", q: "Il libro ____ ho letto è bello.", options: ["che", "cui", "il quale", "di cui"], answer: 0, why: "مفعول به → che." },
      { id: "ib2-4-e2", type: "mcq", tag: "relativi", q: "La ragazza ____ ho parlato è mia sorella.", options: ["che", "cui", "a cui", "la quale"], answer: 2, why: "parlare a → a cui." },
      { id: "ib2-4-e3", type: "mcq", tag: "indiretto", q: "Ha detto che ____ . (venire)", options: ["viene", "veniva", "verrà", "venisse"], answer: 1, why: "فعل النقل في الماضي → imperfetto." },
      { id: "ib2-4-e4", type: "mcq", tag: "indiretto", q: "Mi ha chiesto ____ venivo.", options: ["che", "se", "di", "cui"], answer: 1, why: "سؤال غير مباشر → se." },
      { id: "ib2-4-e5", type: "mcq", tag: "indiretto", q: "Mi ha detto ____ partire.", options: ["che", "se", "di", "a"], answer: 2, why: "الأمر غير المباشر: di + مصدر." },
      { id: "ib2-4-e6", type: "mcq", tag: "relativi", q: "«اللي بتقوله صح» إزاي؟", options: ["Quello che dici è vero", "Chi dici è vero", "Che dici è vero", "Cui dici è vero"], answer: 0, why: "quello che = اللي (للحاجة)." },
      { id: "ib2-4-w1", type: "write", tag: "relativi", q: "اكمّل: Il libro ____ ho letto è bello.", accept: ["che"], hint: "مفعول به", why: "che." },
      { id: "ib2-4-w2", type: "write", tag: "indiretto", q: "اكمّل: Mi ha chiesto ____ venivo.", accept: ["se"], hint: "سؤال", why: "se." },
      { id: "ib2-4-w3", type: "write", tag: "indiretto", q: "اكمّل: Mi ha detto ____ partire.", accept: ["di"], hint: "أمر", why: "di partire." }
    ],
    harder: [
      { id: "ib2-4-h1", type: "mcq", tag: "relativi", q: "من الجمل دي، أنهي واحدة صح؟", options: ["La persona che ho parlato", "La persona a cui ho parlato", "La persona cui ho parlato a", "La persona di cui ho parlato a lei"], answer: 1, why: "parlare a → a cui." },
      { id: "ib2-4-h2", type: "mcq", tag: "indiretto", q: "Ha detto: «Verrò domani» →", options: ["Ha detto che verrà domani", "Ha detto che sarebbe venuto il giorno dopo", "Ha detto se sarebbe venuto", "Ha detto di venire domani"], answer: 1, why: "المستقبل بيتحول لـ condizionale passato في النقل." },
      { id: "ib2-4-h3", type: "write", tag: "indiretto", q: "اكمّل: Mi ha detto ____ non partire.", accept: ["di"], hint: "أمر منفي", why: "di non partire." }
    ]
  });

  L.push({
    id: "ib2-5", level: "B2", kind: "review", title: "مراجعة B2", sub: "congiuntivo وشرط ومجهول ونسبية", minutes: 16, basics: false,
    goals: ["تختبر المستوى اللي بيخلي الإيطالي بتاعك متعلم", "تكتشف نقطة ضعف واحدة", "تخلص المسار A1 → B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الـ congiuntivo، الشرط والـ condizionale passato، si والمجهول، والنسبية والكلام غير المباشر." },
      { h: "أكتر غلطة بتتكرر", p: "استخدام المؤشر بعد أفعال الرأي (penso che è غلط)، ونسيان المطابقة في المجهول (è stata preso غلط). والاتنين ليهم نفس المنطق: الصيغة بتتبع الوظيفة، مش الكلمة اللي قبلها.", list: ["penso che SIA", "è stata PRESA (مطابقة)", "a cui بعد parlare a"] },
      { h: "بعد كده", p: "بعد المراجعة دي بتبقى خلصت المسار A1 → B2. اللي بيفضل ممارسة: ١٠٠٠ كلمة و٣٠٠ جملة في المكتبة، والمراجعة اليومية." }
    ],
    examples: [
      { en: "Penso che sia importante finire il progetto.", ar: "أظن إنه مهم نخلص المشروع." },
      { en: "Se avessi più tempo, leggerei di più.", ar: "لو كان عندي وقت أكتر، كنت قريت أكتر." },
      { en: "La decisione è stata presa ieri.", ar: "القرار اتاخد امبارح." }
    ],
    simple: [
      { tag: "recap4", title: "ملخص B2 في سطر", text: "congiuntivo للرأي والشك، شرط بثلاث درجات، si والمجهول، ونسبية بـ che/cui." }
    ],
    exercises: [
      { id: "ib2-5-e1", type: "mcq", tag: "recap4", q: "Credo che lui ____ ragione.", options: ["ha", "abbia", "avrà", "aveva"], answer: 1, why: "congiuntivo بعد الرأي." },
      { id: "ib2-5-e2", type: "mcq", tag: "recap4", q: "Se avessi tempo libero, ____ .", options: ["vengo", "verrei", "verrò", "venivo"], answer: 1, why: "condizionale." },
      { id: "ib2-5-e3", type: "mcq", tag: "recap4", q: "La decisione è stata ____ ieri.", options: ["preso", "presa", "presi", "prese"], answer: 1, why: "مطابقة مع decisione (مؤنث)." },
      { id: "ib2-5-e4", type: "mcq", tag: "recap4", q: "In questo negozio ____ biglietti.", options: ["si vende", "si vendono", "si vendo", "vende si"], answer: 1, why: "si + جمع مع المفعول الجمع." },
      { id: "ib2-5-e5", type: "mcq", tag: "recap4", q: "La persona ____ ho parlato è simpatica.", options: ["che", "cui", "a cui", "il quale"], answer: 2, why: "parlare a → a cui." },
      { id: "ib2-5-e6", type: "mcq", tag: "recap4", q: "Mi ha domandato ____ venivo.", options: ["che", "se", "di", "cui"], answer: 1, why: "سؤال غير مباشر → se." },
      { id: "ib2-5-w1", type: "write", tag: "recap4", q: "اكمّل: Bisogna che tu ____ (partire).", accept: ["parta"], hint: "congiuntivo", why: "che tu parta." },
      { id: "ib2-5-w2", type: "write", tag: "recap4", q: "اكمّل: Se ____ saputo, sarei venuto. (avere)", accept: ["avessi"], hint: "congiuntivo trapassato", why: "se avessi saputo." },
      { id: "ib2-5-w3", type: "write", tag: "recap4", q: "اكمّل: I documenti sono stati ____ . (inviare)", accept: ["inviati"], hint: "مطابقة جمع", why: "sono stati inviati." }
    ],
    harder: [
      { id: "ib2-5-h1", type: "mcq", tag: "recap4", q: "أي جملة شكلها صح؟", options: ["Penso che lui è stanco", "Penso che lui sia stanco", "So che lui sia stanco", "Credo che lui è stanco"], answer: 1, why: "الرأي بـ congiuntivo." },
      { id: "ib2-5-h2", type: "mcq", tag: "recap4", q: "أنهي جملة فيها غلطة؟", options: ["La casa è stata costruita", "Le lettere sono state inviate", "La decisione è stata preso", "Il progetto è stato approvato"], answer: 2, why: "الصح presa." },
      { id: "ib2-5-h3", type: "write", tag: "recap4", q: "اكمّل: Mi ha detto ____ non partire subito.", accept: ["di"], hint: "أمر منفي", why: "di non partire." }
    ]
  });
})();
