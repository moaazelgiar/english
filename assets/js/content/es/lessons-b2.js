/* لغة كل يوم — الإسبانية، المستوى B2 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});
  var L = (ES.lessons = ES.lessons || []);

  L.push({
    id: "sb2-1", level: "B2", title: "الشرط غير الواقعي: si + subjuntivo", sub: "si tuviera… viajaría — si hubiera sabido…", minutes: 16, basics: true,
    goals: ["تكوّن الشرط غير الواقعي بنوعيه", "تعرف الـ subjuntivo imperfecto", "تعبر عن الندم"],
    sections: [
      { h: "الشرط الواقعي", p: "<b>Si + مضارع، + مضارع أو مستقبل</b>: <b>Si tengo tiempo, voy</b> — لو عندي وقت، هروح. ده شرط ممكن." },
      { h: "الشرط الخيالي", p: "<b>Si + subjuntivo imperfecto, + condicional</b>: <b>Si tuviera tiempo, viajaría</b> — لو كان عندي وقت، كنت سافرت. والـ subjuntivo imperfecto بيتكوّن من صيغة ellos في الـ indefinido + نهايات <b>-ra</b>: <b>tuvieron → tuviera</b>، <b>hablaron → hablara</b>، <b>fueron → fuera</b>." },
      { h: "الشرط المستحيل في الماضي", p: "<b>Si + hubiera + participio, + habría + participio</b>: <b>Si hubiera sabido, habría venido</b> — لو كنت عرفت، كنت جيت. ده للندم على حاجة فاتت." },
      { h: "الأدب", p: "نفس الصيغة بتستخدم للأدب: <b>Me gustaría</b>، <b>¿Podrías ayudarme?</b>، <b>Yo diría que…</b> — كلها ألطف من المضارع." },
      { h: "فخ شائع", p: "مبنقولش «si tendría» ولا «si tendré». بعد si في الشرط غير الواقعي بيجي <b>subjuntivo</b> بس: <b>si tuviera</b>. والـ condicional بيقف في الجزء التاني بس.", note: "لو شفت si وبعدها condicional، اعرف إن الجملة غلط." }
    ],
    examples: [
      { en: "Si tuviera tiempo, viajaría más.", ar: "لو كان عندي وقت، كنت سافرت أكتر." },
      { en: "Si fuera rico, compraría una casa.", ar: "لو كنت غني، كنت اشتريت بيت." },
      { en: "Si hubiera sabido, habría venido.", ar: "لو كنت عرفت، كنت جيت." },
      { en: "Me gustaría vivir en España.", ar: "كان نفسي أسكن في إسبانيا." },
      { en: "¿Podrías repetirlo?", ar: "ممكن تعيد؟" },
      { en: "Yo diría que es mejor esperar.", ar: "كنت هقول إن الأحسن نستنى." }
    ],
    simple: [
      { tag: "condicional", title: "الشرط في سطر", text: "si + subjuntivo imperfecto → condicional. si + hubiera + participio → habría + participio." }
    ],
    exercises: [
      { id: "sb2-1-e1", type: "mcq", tag: "condicional", q: "Si ____ tiempo, viajaría más.", options: ["tuviera", "tengo", "tendría", "tenía"], answer: 0, why: "si + subjuntivo imperfecto." },
      { id: "sb2-1-e2", type: "mcq", tag: "condicional", q: "Si fuera rico, ____ una casa.", options: ["compro", "compraría", "compraré", "compraba"], answer: 1, why: "النتيجة بالـ condicional." },
      { id: "sb2-1-e3", type: "mcq", tag: "condicional", q: "Si ____ sabido, habría venido.", options: ["hubiera", "había", "habría", "he"], answer: 0, why: "si + hubiera + participio." },
      { id: "sb2-1-e4", type: "mcq", tag: "condicional", q: "subjuntivo imperfecto من tener (yo)؟", options: ["tuviera", "tenía", "tendría", "tuve"], answer: 0, why: "tuvieron → tuviera." },
      { id: "sb2-1-e5", type: "mcq", tag: "condicional", q: "أي جملة غلط؟", options: ["Si tuviera tiempo, iría", "Si tendría tiempo, iría", "Si hubiera sabido, habría venido", "Me gustaría ir"], answer: 1, why: "بعد si مفيش condicional." },
      { id: "sb2-1-e6", type: "mcq", tag: "condicional", q: "¿____ repetirlo, por favor?", options: ["Podrías", "Puedes", "Podrás", "Podías"], answer: 0, why: "الأدب بالـ condicional." },
      { id: "sb2-1-w1", type: "write", tag: "condicional", q: "اكمّل: Si ____ (tener) tiempo, iría.", accept: ["tuviera"], hint: "subjuntivo imperfecto", why: "si tuviera." },
      { id: "sb2-1-w2", type: "write", tag: "condicional", q: "اكمّل: Si hubiera sabido, ____ venido. (haber)", accept: ["habría", "habria"], hint: "condicional perfecto", why: "habría venido." },
      { id: "sb2-1-w3", type: "write", tag: "condicional", q: "اكمّل: Si ____ (ser) rico, viajaría.", accept: ["fuera"], hint: "ser → fuera", why: "si fuera rico." }
    ],
    harder: [
      { id: "sb2-1-h1", type: "mcq", tag: "condicional", q: "اختار الجملة الصح:", options: ["Si tendría tiempo, viajaría", "Si tuviera tiempo, viajaría", "Si tuviera tiempo, viajaré", "Si tengo tiempo, viajaría"], answer: 1, why: "si + subjuntivo، والنتيجة condicional." },
      { id: "sb2-1-h2", type: "mcq", tag: "condicional", q: "«لو كنت عرفت، كنت جيت» إزاي؟", options: ["Si sabía, venía", "Si hubiera sabido, habría venido", "Si sabría, vendría", "Si he sabido, he venido"], answer: 1, why: "pluscuamperfecto de subjuntivo + condicional perfecto." },
      { id: "sb2-1-h3", type: "write", tag: "condicional", q: "اكمّل: Yo ____ que es mejor esperar. (decir، condicional)", accept: ["diría", "diria"], hint: "decir → diría", why: "yo diría." }
    ]
  });

  L.push({
    id: "sb2-2", level: "B2", title: "se المجهول والـ pasiva", sub: "se habla español — fue construido", minutes: 15, basics: true,
    goals: ["تستخدم se للمجهول العام", "تكوّن المبني للمجهول", "تقرأ أخبار وتقارير"],
    sections: [
      { h: "se impersonal", p: "الإسباني بيهرب من الفاعل المجهول بـ <b>se</b> + الفعل في صيغة هو: <b>Aquí se habla español</b> = هنا بيتكلموا إسباني. و <b>Se dice que…</b> = بيقولوا إن…" },
      { h: "se مع الجمع", p: "لو الفعل متعدي والمفعول جمع، الفعل بياخد صيغة الجمع: <b>Se venden pisos</b> = بيبيعوا شقق. و <b>Se necesitan camareros</b>. القاعدة: se + الفعل حسب المفعول." },
      { h: "المبني للمجهول", p: "<b>ser + participio + por</b>: <b>La casa fue construida en 1990</b>. وفي الأزمنة: <b>es construida</b> (مضارع)، <b>fue construida</b> (ماضي)، <b>será construida</b> (مستقبل). واسم المفعول بيتطابق مع الفاعل." },
      { h: "الفرق", p: "<b>Se vende la casa</b> = البيت للبيع (إعلان). <b>La casa fue vendida</b> = البيت اتباع (حدث). الـ se للعام، والمجهول للتأكيد على الحدث." },
      { h: "في الأخبار", p: "الأخبار مليانة بالاتنين: <b>Se produjo un accidente</b>، <b>El decreto fue aprobado</b>، <b>Se esperan lluvias</b>. لو عرفتهم، تقرا أي جورنال إسباني." }
    ],
    examples: [
      { en: "Aquí se habla español.", ar: "هنا بيتكلموا إسباني." },
      { en: "Se venden pisos.", ar: "بيبيعوا شقق." },
      { en: "Se dice que es verdad.", ar: "بيقولوا إنه صح." },
      { en: "La casa fue construida en 1990.", ar: "البيت اتبنى سنة ١٩٩٠." },
      { en: "El decreto fue aprobado.", ar: "المرسوم اتوافق عليه." },
      { en: "Se esperan lluvias.", ar: "متوقع مطر." }
    ],
    simple: [
      { tag: "se", title: "se والمجهول في سطر", text: "se + فعل (هو، أو جمع لو المفعول جمع). والمجهول: ser + participio + por." }
    ],
    exercises: [
      { id: "sb2-2-e1", type: "mcq", tag: "se", q: "Aquí ____ español.", options: ["se habla", "se hablan", "habla se", "se hablo"], answer: 0, why: "se + الفعل في صيغة هو." },
      { id: "sb2-2-e2", type: "mcq", tag: "se", q: "____ pisos en esta zona.", options: ["Se vende", "Se venden", "Se vendo", "Vende se"], answer: 1, why: "المفعول جمع → se venden." },
      { id: "sb2-2-e3", type: "mcq", tag: "pasiva", q: "La casa ____ construida en 1990.", options: ["fue", "era", "estuvo", "ha"], answer: 0, why: "المجهول في الماضي: fue construida." },
      { id: "sb2-2-e4", type: "mcq", tag: "se", q: "____ que es verdad.", options: ["Se dice", "Se dicen", "Dice se", "Se dijo que no"], answer: 0, why: "se dice que = بيقولوا إن." },
      { id: "sb2-2-e5", type: "mcq", tag: "pasiva", q: "El decreto ____ aprobado.", options: ["fue", "era", "estuvo", "es sido"], answer: 0, why: "fue aprobado." },
      { id: "sb2-2-e6", type: "mcq", tag: "se", q: "«متوقع مطر» إزاي؟", options: ["Se esperan lluvias", "Se espera lluvias", "Esperan se lluvias", "Se espero lluvias"], answer: 0, why: "lluvias جمع → se esperan." },
      { id: "sb2-2-w1", type: "write", tag: "se", q: "اكمّل: Aquí ____ habla español. (الضمير العام)", accept: ["se"], hint: "se", why: "se habla." },
      { id: "sb2-2-w2", type: "write", tag: "pasiva", q: "اكمّل: La casa fue ____ en 1990. (construir)", accept: ["construida"], hint: "مطابقة مع casa", why: "fue construida." },
      { id: "sb2-2-w3", type: "write", tag: "se", q: "اكمّل: Se ____ pisos aquí. (vender، جمع)", accept: ["venden"], hint: "المفعول جمع", why: "se venden pisos." }
    ],
    harder: [
      { id: "sb2-2-h1", type: "mcq", tag: "se", q: "أي جملة من الأربعة صح؟", options: ["Se vende pisos", "Se venden pisos", "Se vendes pisos", "Vende se pisos"], answer: 1, why: "المفعول جمع → الفعل جمع." },
      { id: "sb2-2-h2", type: "mcq", tag: "pasiva", q: "أي جملة مكتوبة غلط؟", options: ["La casa fue vendida", "Los documentos fueron enviados", "La decisión fue tomado", "El proyecto fue aprobado"], answer: 2, why: "الصح: fue tomada (مطابقة مع decisión)." },
      { id: "sb2-2-h3", type: "write", tag: "pasiva", q: "اكمّل: Los documentos fueron ____ . (enviar)", accept: ["enviados"], hint: "جمع مذكر", why: "fueron enviados." }
    ]
  });

  L.push({
    id: "sb2-3", level: "B2", title: "الكلام غير المباشر", sub: "dijo que… — me preguntó si…", minutes: 15, basics: true,
    goals: ["تنقل كلام حد", "تعرف تغيير الأزمنة", "تنقل سؤال وأمر"],
    sections: [
      { h: "الخبر", p: "بننقل بـ <b>que</b>: <b>Dijo: «Vengo» → Dijo que venía</b>. ولو فعل النقل في الماضي، الأزمنة بتتغير: مضارع → imperfecto، indefinido → pluscuamperfecto، مستقبل → condicional." },
      { h: "السؤال", p: "السؤال اللي إجابته أيوه/لأ بيتحول لـ <b>si</b>: <b>Me preguntó: «¿Vienes?» → Me preguntó si venía</b>. والسؤال بأداة بيفضل بأداته: <b>Me preguntó dónde vivía</b>." },
      { h: "الأمر", p: "الأمر بيتحول لـ <b>que + subjuntivo</b>: <b>Me dijo: «Ven» → Me dijo que viniera</b>. ولو الأمر في المضارع (فعل النقل مضارع): <b>Me dice que venga</b>." },
      { h: "الكلمات الزمنية", p: "لازم تتغير مع الوقت: <b>hoy → ese día</b>، <b>ayer → el día anterior</b>، <b>mañana → el día siguiente</b>، <b>aquí → allí</b>. لو نسيت دي، الجملة بتبقى غلط حتى لو الأزمنة صح." },
      { h: "مع الأفعال الخاصة", p: "أفعال زي <b>pedir</b> و <b>aconseguir</b> و <b>recomendar</b> بتاخد subjuntivo في النقل: <b>Me pidió que lo ayudara</b>، <b>Me recomendó que descansara</b>." }
    ],
    examples: [
      { en: "Dijo que venía.", ar: "قال إنه جاي." },
      { en: "Me preguntó si venía.", ar: "سألني إذا كنت جاي." },
      { en: "Me dijo que viniera.", ar: "قاللي إني أجي." },
      { en: "Me pidió que lo ayudara.", ar: "طلب مني أساعده." },
      { en: "Explicó que había terminado el día anterior.", ar: "شرح إنه خلص اليوم اللي قبله." },
      { en: "Me recomendó que descansara.", ar: "نصحني أرتاح." }
    ],
    simple: [
      { tag: "indirecto", title: "غير المباشر في سطر", text: "خبر → que. سؤال أيوه/لأ → si. أمر → que + subjuntivo." }
    ],
    exercises: [
      { id: "sb2-3-e1", type: "mcq", tag: "indirecto", q: "Dijo: «Vengo» →", options: ["Dijo que viene", "Dijo que venía", "Dijo si venía", "Dijo que vendría"], answer: 1, why: "فعل النقل في الماضي → imperfecto." },
      { id: "sb2-3-e2", type: "mcq", tag: "indirecto", q: "Me preguntó ____ venía.", options: ["que", "si", "de", "cual"], answer: 1, why: "سؤال أيوه/لأ → si." },
      { id: "sb2-3-e3", type: "mcq", tag: "indirecto", q: "Me dijo: «Ven» →", options: ["Me dijo que venía", "Me dijo que viniera", "Me dijo si venir", "Me dijo venir"], answer: 1, why: "الأمر → que + subjuntivo imperfecto." },
      { id: "sb2-3-e4", type: "mcq", tag: "indirecto", q: "Dijo: «Vendré» →", options: ["Dijo que vendrá", "Dijo que vendría", "Dijo si vendría", "Dijo que vendré"], answer: 1, why: "المستقبل → condicional." },
      { id: "sb2-3-e5", type: "mcq", tag: "indirecto", q: "معنى «el día anterior» في النقل؟", options: ["امبارح", "اليوم اللي قبله", "بكرة", "دلوقتي"], answer: 1, why: "ayer → el día anterior." },
      { id: "sb2-3-e6", type: "mcq", tag: "indirecto", q: "Me pidió que lo ____ . (ayudar)", options: ["ayudaba", "ayudara", "ayudaré", "ayudo"], answer: 1, why: "pedir que + subjuntivo." },
      { id: "sb2-3-w1", type: "write", tag: "indirecto", q: "اكمّل: Me preguntó ____ venía.", accept: ["si"], hint: "سؤال", why: "si venía." },
      { id: "sb2-3-w2", type: "write", tag: "indirecto", q: "اكمّل: Me dijo que ____ (venir، subjuntivo imperfecto).", accept: ["viniera"], hint: "venir → viniera", why: "que viniera." },
      { id: "sb2-3-w3", type: "write", tag: "indirecto", q: "اكمّل: Dijo que ____ (venir، imperfecto).", accept: ["venía", "venia"], hint: "مضارع → imperfecto", why: "que venía." }
    ],
    harder: [
      { id: "sb2-3-h1", type: "mcq", tag: "indirecto", q: "Dijo: «Ayer terminé» →", options: ["Dijo que ayer terminó", "Dijo que había terminado el día anterior", "Dijo que terminaba ayer", "Dijo si había terminado"], answer: 1, why: "indefinido → pluscuamperfecto، و ayer → el día anterior." },
      { id: "sb2-3-h2", type: "mcq", tag: "indirecto", q: "Me preguntó: «¿Dónde vives?» →", options: ["Me preguntó dónde vivo", "Me preguntó dónde vivía", "Me preguntó si vivía", "Me preguntó que dónde vivía"], answer: 1, why: "أداة استفهام + imperfecto، من غير si." },
      { id: "sb2-3-h3", type: "write", tag: "indirecto", q: "اكمّل: Me recomendó que ____ (descansar، subjuntivo).", accept: ["descansara"], hint: "recomendar que + subjuntivo", why: "que descansara." }
    ]
  });

  L.push({
    id: "sb2-4", level: "B2", title: "الجمل النسبية", sub: "que — quien — el que — cuyo", minutes: 14, basics: true,
    goals: ["تربط جملتين بضمير نسبي", "تختار الضمير الصح", "تستخدم cuyo و el cual"],
    sections: [
      { h: "que", p: "<b>que</b> هو الضمير النسبي الأكثر استخدامًا، للفاعل والمفعول وللعاقل وغير العاقل: <b>El libro que leo</b>، <b>La chica que habla</b>. مفيش تمييز زي الإنجليزي between who و which." },
      { h: "quien", p: "<b>quien / quienes</b> للعاقل بس، وبيستخدم بعد حرف جر أو في الجمل التوضيحية: <b>La persona con quien hablé</b>، <b>Mi hermano, quien vive en Madrid…</b>" },
      { h: "el que / el cual", p: "للتوضيح أكتر، وبيتصرفوا مع الجنس والعدد: <b>el que, la que, los que, las que</b> / <b>el cual, la cual…</b>. وبيستخدموا كتير بعد حرف جر: <b>La casa en la que vivo</b>." },
      { h: "cuyo", p: "<b>cuyo / cuya / cuyos / cuyas</b> = اللي بتاعه: <b>El hombre cuyo hijo estudia conmigo</b> — الراجل اللي ابنه بيدرس معايا. وبيطابق الاسم اللي بعده، مش اللي قبله." },
      { h: "lo que", p: "<b>lo que</b> = اللي (للمفهوم أو الجملة كلها): <b>Lo que dices es verdad</b> — اللي بتقوله صح. و <b>lo que me gusta</b> = اللي بيعجبني." }
    ],
    examples: [
      { en: "El libro que leo es interesante.", ar: "الكتاب اللي بقراه مشوق." },
      { en: "La chica que habla es mi hermana.", ar: "البنت اللي بتتكلم أختي." },
      { en: "La persona con quien hablé es profesora.", ar: "الشخص اللي كلمته مدرسة." },
      { en: "La casa en la que vivo es pequeña.", ar: "البيت اللي ساكن فيه صغير." },
      { en: "Lo que dices es verdad.", ar: "اللي بتقوله صح." },
      { en: "El hombre cuyo hijo estudia conmigo es médico.", ar: "الراجل اللي ابنه بيدرس معايا دكتور." }
    ],
    simple: [
      { tag: "relativos", title: "النسبية في سطر", text: "que للكل، quien للعاقل بعد حرف جر، el que/el cual للتوضيح، cuyo للملكية، lo que للمفهوم." }
    ],
    exercises: [
      { id: "sb2-4-e1", type: "mcq", tag: "relativos", q: "El libro ____ leo es interesante.", options: ["que", "quien", "cuyo", "cual"], answer: 0, why: "que للمفعول غير العاقل." },
      { id: "sb2-4-e2", type: "mcq", tag: "relativos", q: "La persona con ____ hablé es profesora.", options: ["que", "quien", "cuyo", "cual"], answer: 1, why: "بعد حرف جر وللعاقل → quien." },
      { id: "sb2-4-e3", type: "mcq", tag: "relativos", q: "La casa en ____ vivo es pequeña.", options: ["que", "quien", "la que", "cuyo"], answer: 2, why: "بعد حرف جر مع مؤنث → la que." },
      { id: "sb2-4-e4", type: "mcq", tag: "relativos", q: "____ dices es verdad.", options: ["Lo que", "El que", "Quien", "Cuyo"], answer: 0, why: "lo que = اللي (للمفهوم)." },
      { id: "sb2-4-e5", type: "mcq", tag: "relativos", q: "El hombre ____ hijo estudia conmigo es médico.", options: ["que", "quien", "cuyo", "cual"], answer: 2, why: "cuyo = اللي بتاعه." },
      { id: "sb2-4-e6", type: "mcq", tag: "relativos", q: "Los libros ____ compré son nuevos.", options: ["que", "quien", "cuyo", "cual"], answer: 0, why: "que للمفعول." },
      { id: "sb2-4-w1", type: "write", tag: "relativos", q: "اكمّل: El libro ____ leo es bueno.", accept: ["que"], hint: "مفعول", why: "que." },
      { id: "sb2-4-w2", type: "write", tag: "relativos", q: "اكمّل: La persona con ____ hablé es profesora.", accept: ["quien"], hint: "بعد حرف جر", why: "con quien." },
      { id: "sb2-4-w3", type: "write", tag: "relativos", q: "اكمّل: ____ dices es verdad. (اللي)", accept: ["lo que"], hint: "lo + que", why: "lo que dices." }
    ],
    harder: [
      { id: "sb2-4-h1", type: "mcq", tag: "relativos", q: "أي جملة تعتبرها صحيحة؟", options: ["La casa en que vivo", "La casa en la que vivo", "La casa en quien vivo", "La casa que en vivo"], answer: 1, why: "بعد حرف جر + مؤنث → la que." },
      { id: "sb2-4-h2", type: "mcq", tag: "relativos", q: "أنهي جملة فيها غلطة؟", options: ["El libro que leo", "La chica que habla", "La persona con que hablé", "Lo que dices es verdad"], answer: 2, why: "الأفضل: con quien hablé." },
      { id: "sb2-4-h3", type: "write", tag: "relativos", q: "اكمّل: El hombre ____ hija estudia conmigo es médico. (اللي بتاعه، مؤنث)", accept: ["cuya"], hint: "cuyo/cuya", why: "cuya hija." }
    ]
  });

  L.push({
    id: "sb2-5", level: "B2", kind: "review", title: "مراجعة B2", sub: "الشرط والمجهول وغير المباشر والنسبية", minutes: 16, basics: false,
    goals: ["تختبر المستوى اللي بيخلي الإسباني بتاعك متعلم", "تكتشف نقطة ضعف واحدة", "تخلص المسار A1 → B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الشرط غير الواقعي، se والمجهول، الكلام غير المباشر، والجمل النسبية." },
      { h: "أكتر غلطة بتتكرر", p: "استخدام condicional بعد si (si tendría غلط)، ونسيان المطابقة في المجهول (fue tomado بدل fue tomada). الاتنين ليهم نفس المنطق: الصيغة بتتبع الوظيفة.", list: ["si tuviera مش si tendría", "fue tomada (مطابقة)", "con quien بعد حرف جر"] },
      { h: "بعد كده", p: "بعد المراجعة دي بتبقى خلصت المسار A1 → B2. اللي بيفضل ممارسة: ١٠٠٠ كلمة و٣٠٠ جملة في المكتبة، والمراجعة اليومية." }
    ],
    examples: [
      { en: "Si tuviera más tiempo, estudiaría más.", ar: "لو كان عندي وقت أكتر، كنت درست أكتر." },
      { en: "La decisión fue tomada ayer.", ar: "القرار اتاخد امبارح." },
      { en: "Me dijo que vendría, pero no vino.", ar: "قال إنه هيجي، بس مجاش." }
    ],
    simple: [
      { tag: "recap4", title: "ملخص B2 في سطر", text: "شرط بثلاث درجات، se والمجهول، نقل كلام بـ que/si، ونسبية بـ que/quien/cuyo." }
    ],
    exercises: [
      { id: "sb2-5-e1", type: "mcq", tag: "recap4", q: "Si ____ tiempo, viajaría.", options: ["tuviera", "tengo", "tendría", "tenía"], answer: 0, why: "si + subjuntivo." },
      { id: "sb2-5-e2", type: "mcq", tag: "recap4", q: "La decisión fue ____ ayer.", options: ["tomado", "tomada", "tomados", "tomadas"], answer: 1, why: "مطابقة مع decisión." },
      { id: "sb2-5-e3", type: "mcq", tag: "recap4", q: "En México ____ español.", options: ["se habla", "se hablan", "habla se", "se hablo"], answer: 0, why: "se + مفرد." },
      { id: "sb2-5-e4", type: "mcq", tag: "recap4", q: "No sé ____ viene hoy.", options: ["que", "si", "de", "cual"], answer: 1, why: "سؤال غير مباشر → si." },
      { id: "sb2-5-e5", type: "mcq", tag: "recap4", q: "La chica con ____ trabajo es mi vecina.", options: ["que", "quien", "cuyo", "cual"], answer: 1, why: "con quien." },
      { id: "sb2-5-e6", type: "mcq", tag: "recap4", q: "Si hubiera sabido, ____ venido.", options: ["habría", "hubiera", "había", "he"], answer: 0, why: "condicional perfecto." },
      { id: "sb2-5-w1", type: "write", tag: "recap4", q: "اكمّل: Si ____ (tener) más tiempo, viajaría.", accept: ["tuviera"], hint: "subjuntivo", why: "si tuviera." },
      { id: "sb2-5-w2", type: "write", tag: "recap4", q: "اكمّل: Las cartas fueron ____ ayer. (enviar)", accept: ["enviados"], hint: "جمع مذكر", why: "fueron enviados." },
      { id: "sb2-5-w3", type: "write", tag: "recap4", q: "اكمّل: Me contó que ____ (venir) mañana.", accept: ["viniera"], hint: "أمر منقول", why: "que viniera." }
    ],
    harder: [
      { id: "sb2-5-h1", type: "mcq", tag: "recap4", q: "أنهي جملة من دول صح؟", options: ["Si tendría tiempo, viajaría", "Si tuviera tiempo, viajaría", "Si tuviera tiempo, viajaré", "Si tengo tiempo, viajaría"], answer: 1, why: "si + subjuntivo، والنتيجة condicional." },
      { id: "sb2-5-h2", type: "mcq", tag: "recap4", q: "أي جملة من دول فيها خطأ؟", options: ["Se venden pisos", "La casa fue construida", "Se habla español", "La decisión fue tomado"], answer: 3, why: "الصح: fue tomada." },
      { id: "sb2-5-h3", type: "write", tag: "recap4", q: "اكمّل: ____ quiero es aprender. (اللي)", accept: ["lo que"], hint: "lo + que", why: "lo que dices." }
    ]
  });
})();
