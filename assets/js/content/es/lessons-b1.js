/* لغة كل يوم — الإسبانية، المستوى B1 */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});
  var L = (ES.lessons = ES.lessons || []);

  L.push({
    id: "sb1-1", level: "B1", title: "imperfecto مقابل indefinido", sub: "leía / leí", minutes: 16, basics: true,
    goals: ["تكوّن الـ imperfecto", "تعرف إمتى تحكي خلفية وإمتى تحكي حدث", "تحكي قصة بالزمنين"],
    sections: [
      { h: "الفرق في سطر", p: "<b>Indefinido</b> حدث محدد خلص: «أكلت الساعة تمانية». <b>Imperfecto</b> وصف أو عادة أو حاجة كانت شغالة: «كنت بأكل كل يوم تمانية». الأول صورة والتاني فيلم." },
      { h: "التكوين", p: "<b>-ar</b>: hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban. <b>-er/-ir</b>: comía, comías, comía, comíamos, comíais, comían. والشواذ التلاتة المهمة: <b>ser → era</b>، <b>ir → iba</b>، <b>ver → veía</b>." },
      { h: "إمتى imperfecto", p: "للوصف في الماضي (la casa era grande)، وللعادات (todos los veranos íbamos a la playa)، وللحالة (tenía miedo)، وللحاجة اللي كانت شغالة لما حاجة تانية حصلت (dormía cuando sonó el teléfono)." },
      { h: "الاتنين مع بعض", p: "<b>Mientras leía, llegó Marco</b> — بينما كنت بقرأ، ماركو وصل. الخلفية imperfecto والحدث indefinido. وده اللي بيخلي الحكاية طبيعية زي أي رواية إسبانية." },
      { h: "إشارات بتنفع", p: "كلمات بترجّح الفعل: <b>ayer, anoche, el año pasado, de repente</b> → indefinido. و <b>siempre, normalmente, cada día, cuando era niño</b> → imperfecto.", note: "لو الجملة فيها «كان + بيعمل» في العربي، فغالبًا imperfecto." }
    ],
    examples: [
      { en: "Cuando era pequeño, jugaba al fútbol.", ar: "لما كنت صغير، كنت بلعب كورة." },
      { en: "Ayer vi una película.", ar: "امبارح شفت فيلم." },
      { en: "Llovía y no tenía paraguas.", ar: "كانت بتمطر ومعايا مفيش شمسية." },
      { en: "Leía cuando ella llegó.", ar: "كنت بقرأ لما هي وصلت." },
      { en: "Todos los veranos íbamos al mar.", ar: "كل صيف كنا بنروح البحر." },
      { en: "Terminó el trabajo y salió.", ar: "خلص شغله وخرج." }
    ],
    simple: [
      { tag: "imperfecto", title: "imperfecto في سطر", text: "-ar: aba. -er/-ir: ía. والشواذ: era، iba، veía. للوصف والعادة والخلفية." }
    ],
    exercises: [
      { id: "sb1-1-e1", type: "mcq", tag: "imperfecto", q: "Cuando era pequeño, ____ al fútbol. (jugar)", options: ["jugué", "jugaba", "juego", "jugaré"], answer: 1, why: "عادة في الماضي → imperfecto." },
      { id: "sb1-1-e2", type: "mcq", tag: "imperfecto", q: "Todos los veranos ____ al mar. (ir)", options: ["fuimos", "íbamos", "vamos", "iremos"], answer: 1, why: "عادة متكررة → imperfecto." },
      { id: "sb1-1-e3", type: "mcq", tag: "indefinido", q: "Ayer ____ una película. (ver)", options: ["veía", "vi", "veo", "veré"], answer: 1, why: "حدث محدد → indefinido." },
      { id: "sb1-1-e4", type: "mcq", tag: "imperfecto", q: "imperfecto من ser (yo)؟", options: ["era", "fui", "soy", "seré"], answer: 0, why: "ser → era." },
      { id: "sb1-1-e5", type: "mcq", tag: "mix", q: "____ cuando el teléfono sonó. (dormir)", options: ["Dormí", "Dormía", "Duermo", "Dormiré"], answer: 1, why: "الخلفية → imperfecto." },
      { id: "sb1-1-e6", type: "mcq", tag: "imperfecto", q: "____ y no tenía paraguas. (llover)", options: ["Llovió", "Llovía", "Llueve", "Lloverá"], answer: 1, why: "وصف جو مستمر → imperfecto." },
      { id: "sb1-1-w1", type: "write", tag: "imperfecto", q: "اكمّل: Nosotros ____ en Roma. (vivir، imperfecto)", accept: ["vivíamos", "viviamos"], hint: "جذر + íamos", why: "vivíamos." },
      { id: "sb1-1-w2", type: "write", tag: "imperfecto", q: "اكمّل: Ellos ____ cansados. (estar، imperfecto)", accept: ["estaban"], hint: "estar", why: "estaban." },
      { id: "sb1-1-w3", type: "write", tag: "indefinido", q: "اكتب «وصلت» (llegar، أنا، ماضي محدد)", accept: ["llegué", "llegue"], hint: "-ar → é", why: "llegué." }
    ],
    harder: [
      { id: "sb1-1-h1", type: "mcq", tag: "mix", q: "أي جملة أصح؟", options: ["Cuando era pequeño, jugué al fútbol cada día", "Cuando era pequeño, jugaba al fútbol cada día", "Cuando fui pequeño, jugaba al fútbol", "Cuando era pequeño, jugaba al fútbol ayer"], answer: 1, why: "كل يوم = عادة → imperfecto." },
      { id: "sb1-1-h2", type: "mcq", tag: "mix", q: "«كنت بقرأ لما هي وصلت» إزاي؟", options: ["Leí cuando ella llegaba", "Leía cuando ella llegó", "Leo cuando ella llegó", "Leí cuando ella llegó"], answer: 1, why: "الخلفية imperfecto والحدث indefinido." },
      { id: "sb1-1-h3", type: "write", tag: "imperfecto", q: "اكمّل: Vosotros ____ al cine a menudo. (ir، imperfecto)", accept: ["ibais"], hint: "ir → ibais", why: "ibais." }
    ]
  });

  L.push({
    id: "sb1-2", level: "B1", title: "المستقبل والشرط", sub: "iré — iría", minutes: 14, basics: true,
    goals: ["تكوّن المستقبل", "تفرّق بين المستقبل والشرط", "تتكلم عن خططك ووعودك"],
    sections: [
      { h: "المستقبل", p: "بنضيف النهايات على المصدر نفسه: <b>-é, -ás, -á, -emos, -éis, -án</b>. <b>hablar → hablaré</b>، <b>comer → comeré</b>، <b>vivir → viviré</b>. والشواذ بتغيّر الجذر: <b>tener → tendré</b>، <b>hacer → haré</b>، <b>poder → podré</b>، <b>decir → diré</b>، <b>venir → vendré</b>، <b>salir → saldré</b>." },
      { h: "الشرط", p: "نفس الجذور + نهايات <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: <b>hablaría</b>، <b>tendría</b>، <b>haría</b>. الشرط للطلب المهذب والرغبة والنصيحة: <b>Me gustaría un café</b>، <b>¿Podrías ayudarme?</b>" },
      { h: "الفرق", p: "<b>Iré</b> = هروح (خطة). <b>Iría</b> = كنت هروح / أروح (رغبة أو شرط). والشرط كمان بيستخدم في الشرط غير الواقعي: <b>Si tuviera tiempo, iría</b>." },
      { h: "بديل شائع", p: "زي الإيطالي والعربي، الإسباني بيستخدم المضارع للمستقبل القريب: <b>Mañana voy a Madrid</b> أو <b>Mañana voy a ir</b>. والمستقبل البسيط للوعود والتوقعات: <b>Te llamaré</b> = هكلمك." }
    ],
    examples: [
      { en: "Mañana iré a Madrid.", ar: "بكرة هروح مدريد." },
      { en: "Te llamaré esta noche.", ar: "هكلمك النهاردة بالليل." },
      { en: "Me gustaría un café.", ar: "عايز قهوة." },
      { en: "¿Podrías ayudarme?", ar: "ممكن تساعدني؟" },
      { en: "Si tuviera tiempo, viajaría.", ar: "لو كان عندي وقت، كنت سافرت." },
      { en: "Mañana voy a ir al cine.", ar: "بكرة رايح السينما." }
    ],
    simple: [
      { tag: "futuro", title: "المستقبل والشرط في سطر", text: "المستقبل: مصدر + é/ás/á/emos/éis/án. الشرط: نفس الجذر + ía/ías/ía/íamos/íais/ían." }
    ],
    exercises: [
      { id: "sb1-2-e1", type: "mcq", tag: "futuro", q: "Mañana ____ a Madrid. (ir)", options: ["voy", "iré", "iría", "iba"], answer: 1, why: "المستقبل: iré." },
      { id: "sb1-2-e2", type: "mcq", tag: "futuro", q: "مستقبل tener (yo)؟", options: ["tendré", "teneré", "tendría", "tengo"], answer: 0, why: "tener → tendré." },
      { id: "sb1-2-e3", type: "mcq", tag: "condicional", q: "Me ____ un café, por favor.", options: ["gusta", "gustaría", "gustará", "gustaba"], answer: 1, why: "الطلب المهذب بالشرط: gustaría." },
      { id: "sb1-2-e4", type: "mcq", tag: "futuro", q: "مستقبل hacer (yo)؟", options: ["haré", "haceré", "haría", "hago"], answer: 0, why: "hacer → haré." },
      { id: "sb1-2-e5", type: "mcq", tag: "condicional", q: "Si tuviera tiempo, ____ . (viajar)", options: ["viajaré", "viajaría", "viajaba", "viajo"], answer: 1, why: "شرط غير واقعي → الشرط." },
      { id: "sb1-2-e6", type: "mcq", tag: "futuro", q: "مستقبل poder (nosotros)؟", options: ["podremos", "podríamos", "podemos", "podremos hacer"], answer: 0, why: "poder → podremos." },
      { id: "sb1-2-w1", type: "write", tag: "futuro", q: "اكمّل: ____ a Madrid mañana. (ir، مستقبل)", accept: ["iré", "ire"], hint: "ir → iré", why: "iré." },
      { id: "sb1-2-w2", type: "write", tag: "futuro", q: "اكمّل: ____ aquí a las ocho. (estar، مستقبل)", accept: ["estaré", "estare"], hint: "estar", why: "estaré." },
      { id: "sb1-2-w3", type: "write", tag: "condicional", q: "اكتب «كنت هروح» (ir، شرط)", accept: ["iría", "iria"], hint: "ir + ía", why: "iría." }
    ],
    harder: [
      { id: "sb1-2-h1", type: "mcq", tag: "futuro", q: "أي جملة أقرب للكلام اليومي عن خطة بكرة؟", options: ["Mañana iré a Madrid", "Mañana voy a ir a Madrid", "Mañana iría a Madrid", "Mañana iba a Madrid"], answer: 1, why: "ir a + مصدر هي الصيغة الشائعة للخطط القريبة." },
      { id: "sb1-2-h2", type: "mcq", tag: "condicional", q: "مستقبل decir (yo)؟", options: ["diré", "deciré", "diría", "digo"], answer: 0, why: "decir → diré." },
      { id: "sb1-2-h3", type: "write", tag: "condicional", q: "اكمّل: ¿____ ayudarme? (poder، شرط)", accept: ["podrías", "podrias"], hint: "poder → podrías", why: "¿podrías ayudarme?" }
    ]
  });

  L.push({
    id: "sb1-3", level: "B1", title: "الضمائر والـ a الشخصية", sub: "lo veo — le hablo — veo a mi hermano", minutes: 15, basics: true,
    goals: ["تعوّض المفعول بضمير", "تعرف إمتى تحط a قبل المفعول", "تفهم الفرق بين lo و le"],
    sections: [
      { h: "الضمائر المباشرة", p: "<b>me, te, lo, la, nos, os, los, las</b>. <b>El libro? Lo leo</b>. <b>La carta? La leo</b>. والمكان: قبل الفعل المصرف: <b>Lo veo</b>، <b>No lo veo</b>." },
      { h: "غير المباشرة", p: "<b>me, te, le, nos, os, les</b>. للشخص اللي بيوصله الفعل: <b>Le doy el libro</b> (بدي الكتاب له). ولو الاتنين موجودين: <b>Le doy el libro a Juan</b> أو <b>Se lo doy</b> (le + lo = se lo)." },
      { h: "الـ a الشخصية", p: "لو المفعول به شخص أو حاجة عاقلة، لازم <b>a</b> قبله: <b>Veo a mi hermano</b>، <b>Conozco a María</b>. ومن غير a، الجملة بتبقى غلط أو معناها مختلف. ولو المفعول حاجة، مفيش a: <b>Veo la casa</b>.", note: "الفخ: «veo mi hermano» غلط، لازم «veo a mi hermano»." },
      { h: "leísmo ومتى le", p: "في إسبانيا بيسخدموا <b>le</b> أحيانًا بدل lo للشخص المذكر: <b>Le veo</b> بدل <b>Lo veo</b>. في أمريكا اللاتينية الـ lo هو الأكثر. الاتنين مفهومين، والأهم متخلطش le مع la." },
      { h: "se lo", p: "لو الضمير غير المباشر (le/les) جه قبل المباشر (lo/la/los/las)، بيتحول لـ <b>se</b>: <b>Se lo doy</b> = بديهوله. مش «le lo doy»." }
    ],
    examples: [
      { en: "El libro? Lo leo.", ar: "الكتاب؟ بقراه." },
      { en: "Veo a mi hermano todos los días.", ar: "بشوف أخويا كل يوم." },
      { en: "Le doy el libro a Juan.", ar: "بدي الكتاب لجوان." },
      { en: "Se lo doy mañana.", ar: "هديهوله بكرة." },
      { en: "No la conozco.", ar: "أنا مش عارفها." },
      { en: "Los veo en el parque.", ar: "بشوفهم في الحديقة." }
    ],
    simple: [
      { tag: "pronombres", title: "الضمائر في سطر", text: "مباشر: lo/la/los/las. غير مباشر: le/les. والاتنين: se lo. و a قبل المفعول العاقل." }
    ],
    exercises: [
      { id: "sb1-3-e1", type: "mcq", tag: "pronombres", q: "El libro? ____ leo.", options: ["Lo", "La", "Le", "Les"], answer: 0, why: "مفعول مباشر مذكر → lo." },
      { id: "sb1-3-e2", type: "mcq", tag: "personal-a", q: "Veo ____ mi hermano.", options: ["a", "de", "en", "por"], answer: 0, why: "المفعول شخص → a شخصية." },
      { id: "sb1-3-e3", type: "mcq", tag: "pronombres", q: "«بديهوله» إزاي؟", options: ["Le lo doy", "Se lo doy", "Lo le doy", "Se le doy"], answer: 1, why: "le + lo = se lo." },
      { id: "sb1-3-e4", type: "mcq", tag: "pronombres", q: "____ doy el libro a Juan.", options: ["Le", "Lo", "La", "Les"], answer: 0, why: "المستقبل غير مباشر مفرد → le." },
      { id: "sb1-3-e5", type: "mcq", tag: "personal-a", q: "أي جملة تعدّها صح؟", options: ["Conozco María", "Conozco a María", "Conozco la María", "A conozco María"], answer: 1, why: "a شخصية قبل الاسم العاقل." },
      { id: "sb1-3-e6", type: "mcq", tag: "pronombres", q: "La carta? ____ leo.", options: ["Lo", "La", "Le", "Les"], answer: 1, why: "مفعول مباشر مؤنث → la." },
      { id: "sb1-3-w1", type: "write", tag: "pronombres", q: "اكمّل: El libro? ____ leo.", accept: ["lo"], hint: "مذكر مباشر", why: "lo leo." },
      { id: "sb1-3-w2", type: "write", tag: "personal-a", q: "اكمّل: Veo ____ mi hermano.", accept: ["a"], hint: "شخص", why: "veo a mi hermano." },
      { id: "sb1-3-w3", type: "write", tag: "pronombres", q: "اكمّل: ____ doy el libro a ellos.", accept: ["les"], hint: "جمع غير مباشر", why: "les doy." }
    ],
    harder: [
      { id: "sb1-3-h1", type: "mcq", tag: "pronombres", q: "فين الجملة الغلط؟", options: ["Le doy el libro a Juan", "Se lo doy", "Le lo doy", "Lo veo todos los días"], answer: 2, why: "الصح: se lo doy." },
      { id: "sb1-3-h2", type: "mcq", tag: "personal-a", q: "أي جملة مالهاش a؟", options: ["Veo a María", "Compro el libro", "Conozco a Juan", "Espero a mi madre"], answer: 1, why: "الكتاب حاجة مش عاقل، فمفيش a." },
      { id: "sb1-3-h3", type: "write", tag: "pronombres", q: "اكمّل: Las cartas? ____ leo. (جمع مؤنث)", accept: ["las"], hint: "جمع مؤنث مباشر", why: "las leo." }
    ]
  });

  L.push({
    id: "sb1-4", level: "B1", title: "الـ subjuntivo: أول خطوة", sub: "espero que vengas — quiero que estés", minutes: 15, basics: true,
    goals: ["تكوّن الـ subjuntivo presente", "تعرف التعبيرات اللي بتجيب معاها", "تفرّقه عن المؤشر"],
    sections: [
      { h: "إيه هو", p: "الـ <b>subjuntivo</b> مش زمن، ده مزاج: بيستخدم لما الكلام مش حقيقة مؤكدة، لكن رغبة أو شك أو ضرورة أو مشاعر. <b>Espero que vengas</b> — أتمنى إنك تيجي. مش «vienes»." },
      { h: "التكوين", p: "بناخد صيغة <b>yo</b> في المضارع، نشيل <b>-o</b>، ونحط النهايات بالعكس: أفعال <b>-ar</b> بتاخد <b>e</b> (hable)، وأفعال <b>-er/-ir</b> بتاخد <b>a</b> (coma، viva). <b>hablar → hable, hables, hable, hablemos, habléis, hablen</b>." },
      { h: "الشواذ", p: "<b>ser → sea</b>، <b>estar → esté</b>، <b>ir → vaya</b>، <b>haber → haya</b>، <b>saber → sepa</b>، <b>dar → dé</b>. ودول لازم يتحفظوا لأنهم الأكثر استخدامًا." },
      { h: "إمتى بيجي", p: "بعد <b>espero que</b>، <b>quiero que</b>، <b>ojalá</b>، <b>es importante que</b>، <b>es posible que</b>، <b>no creo que</b>، وبعد <b>para que</b> و <b>antes de que</b> و <b>cuando</b> (لو عن المستقبل)." },
      { h: "إمتى ميجيش", p: "لو الكلام مؤكد: <b>Creo que viene</b> (مش venga)، <b>Sé que viene</b>. والنفي بيقلب: <b>No creo que venga</b> — هنا بقى شك، فدخل subjuntivo.", note: "قاعدة عملية: رأي مثبت → مؤشر. رأي منفي أو شك أو رغبة → subjuntivo." }
    ],
    examples: [
      { en: "Espero que vengas a la fiesta.", ar: "أتمنى إنك تيجي الحفلة." },
      { en: "Quiero que estés tranquilo.", ar: "عايزك تكون هادي." },
      { en: "Es importante que estudies.", ar: "مهم إنك تدرس." },
      { en: "No creo que sea verdad.", ar: "مش فاكر إن ده حقيقي." },
      { en: "Ojalá llueva mañana.", ar: "يا ريت تمطر بكرة." },
      { en: "Creo que viene hoy.", ar: "أظن إنه جاي النهاردة." }
    ],
    simple: [
      { tag: "subjuntivo", title: "subjuntivo في سطر", text: "-ar → e، -er/-ir → a. والشواذ: sea، esté، vaya، haya، sepa." }
    ],
    exercises: [
      { id: "sb1-4-e1", type: "mcq", tag: "subjuntivo", q: "Espero que ____ a la fiesta. (venir)", options: ["vienes", "vengas", "vendrás", "venías"], answer: 1, why: "esperar que + subjuntivo: vengas." },
      { id: "sb1-4-e2", type: "mcq", tag: "subjuntivo", q: "Quiero que ____ tranquilo. (estar)", options: ["estás", "estés", "estarás", "estabas"], answer: 1, why: "estar → esté." },
      { id: "sb1-4-e3", type: "mcq", tag: "subjuntivo", q: "subjuntivo من ser (él)؟", options: ["es", "sea", "será", "era"], answer: 1, why: "ser → sea." },
      { id: "sb1-4-e4", type: "mcq", tag: "subjuntivo", q: "No creo que ____ verdad. (ser)", options: ["es", "sea", "será", "era"], answer: 1, why: "no creer que → subjuntivo." },
      { id: "sb1-4-e5", type: "mcq", tag: "subjuntivo", q: "أي تعبير مبياخدش subjuntivo؟", options: ["espero que", "ojalá", "creo que", "quiero que"], answer: 2, why: "creo que (مثبت) بياخد مؤشر." },
      { id: "sb1-4-e6", type: "mcq", tag: "subjuntivo", q: "subjuntivo من ir (yo)؟", options: ["voy", "vaya", "iré", "iba"], answer: 1, why: "ir → vaya." },
      { id: "sb1-4-w1", type: "write", tag: "subjuntivo", q: "اكمّل: Espero que ____ (venir) pronto.", accept: ["vengas"], hint: "venir شاذة", why: "que vengas." },
      { id: "sb1-4-w2", type: "write", tag: "subjuntivo", q: "اكمّل: Es importante que ____ (estudiar) mucho.", accept: ["estudies"], hint: "-ar → e", why: "que estudies." },
      { id: "sb1-4-w3", type: "write", tag: "subjuntivo", q: "اكمّل: Ojalá ____ (llover) mañana.", accept: ["llueva"], hint: "llover", why: "ojalá llueva." }
    ],
    harder: [
      { id: "sb1-4-h1", type: "mcq", tag: "subjuntivo", q: "من الجمل دي، أنهي واحدة صح؟", options: ["Creo que venga hoy", "Creo que viene hoy", "No creo que viene hoy", "Espero que viene hoy"], answer: 1, why: "creer مثبت → مؤشر، والنفي والرجاء → subjuntivo." },
      { id: "sb1-4-h2", type: "mcq", tag: "subjuntivo", q: "Es posible que ____ tarde.", options: ["llega", "llegue", "llegará", "llegaba"], answer: 1, why: "es posible que + subjuntivo." },
      { id: "sb1-4-h3", type: "write", tag: "subjuntivo", q: "اكمّل: Quiero que tú ____ aquí. (estar)", accept: ["estés", "estes"], hint: "estar", why: "que estés." }
    ]
  });

  L.push({
    id: "sb1-5", level: "B1", kind: "review", title: "مراجعة B1", sub: "الزمنين الماضيين والمستقبل والضمائر", minutes: 15, basics: false,
    goals: ["تفرّق بين الأزمنة في سياق واحد", "تراجع الضمائر والـ subjuntivo", "تتأكد إنك جاهز لـ B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الـ imperfecto مقابل الـ indefinido، المستقبل والشرط، الضمائر والـ a الشخصية، وأول خطوة في الـ subjuntivo." },
      { h: "خريطة سريعة", p: "حدث خلص؟ indefinido. وصف أو عادة؟ imperfecto. خطة؟ ir a أو مستقبل. طلب مهذب؟ الشرط. مفعول عاقل؟ a شخصية. رغبة أو شك؟ subjuntivo.", list: ["ayer → indefinido", "siempre → imperfecto", "espero que → subjuntivo"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ بتفتح B2، والغلط بيرجع في المراجعة." }
    ],
    examples: [
      { en: "Cuando era niño, vivía en Alejandría.", ar: "لما كنت صغير، كنت ساكن في إسكندرية." },
      { en: "Ayer hablé con mi madre.", ar: "امبارح كلمت أمي." },
      { en: "Espero que vengas mañana.", ar: "أتمنى إنك تيجي بكرة." }
    ],
    simple: [
      { tag: "recap3", title: "ملخص B1 في سطر", text: "زمنين للماضي، مستقبل وشرط، ضمائر و a شخصية، و subjuntivo بعد الرغبة والشك." }
    ],
    exercises: [
      { id: "sb1-5-e1", type: "mcq", tag: "recap3", q: "Cuando era niño, ____ en Alejandría.", options: ["viví", "vivía", "vivo", "viviré"], answer: 1, why: "فترة في الماضي → imperfecto." },
      { id: "sb1-5-e2", type: "mcq", tag: "recap3", q: "Ayer ____ con mi madre. (hablar)", options: ["hablaba", "hablé", "hablo", "hablaré"], answer: 1, why: "حدث محدد → indefinido." },
      { id: "sb1-5-e3", type: "mcq", tag: "recap3", q: "El año que viene ____ a Madrid. (ir)", options: ["iré", "iría", "iba", "voy a fue"], answer: 0, why: "المستقبل: iré." },
      { id: "sb1-5-e4", type: "mcq", tag: "recap3", q: "Ayer vi ____ mi hermano en el mercado.", options: ["a", "de", "en", "por"], answer: 0, why: "a شخصية." },
      { id: "sb1-5-e5", type: "mcq", tag: "recap3", q: "Espero que ____ bien.", options: ["estás", "estés", "estarás", "estabas"], answer: 1, why: "subjuntivo." },
      { id: "sb1-5-e6", type: "mcq", tag: "recap3", q: "Ese libro? ____ leo mañana.", options: ["lo", "la", "le", "les"], answer: 0, why: "مباشر مذكر." },
      { id: "sb1-5-w1", type: "write", tag: "recap3", q: "اكمّل: El verano que viene ____ a Madrid. (ir، مستقبل)", accept: ["iré", "ire"], hint: "ir → iré", why: "iré." },
      { id: "sb1-5-w2", type: "write", tag: "recap3", q: "اكمّل: Quiero que tú ____ (venir).", accept: ["vengas"], hint: "subjuntivo", why: "que vengas." },
      { id: "sb1-5-w3", type: "write", tag: "recap3", q: "اكمّل: ____ doy el libro a Juan. (ضمير)", accept: ["le"], hint: "غير مباشر", why: "le doy." }
    ],
    harder: [
      { id: "sb1-5-h1", type: "mcq", tag: "recap3", q: "أي جملة شكلها صح؟", options: ["Creo que venga hoy", "Creo que viene hoy", "No creo que viene hoy", "Espero que viene hoy"], answer: 1, why: "creer مثبت → مؤشر." },
      { id: "sb1-5-h2", type: "mcq", tag: "recap3", q: "Leía cuando ella ____ .", options: ["llegó", "llegaba", "llega", "llegará"], answer: 0, why: "الحدث اللي قطع الخلفية → indefinido." },
      { id: "sb1-5-h3", type: "write", tag: "recap3", q: "اكمّل: ____ lo doy mañana. (له)", accept: ["se"], hint: "le + lo = se lo", why: "se lo doy." }
    ]
  });
})();
