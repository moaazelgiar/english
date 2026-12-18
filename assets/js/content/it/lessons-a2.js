/* لغة كل يوم — الإيطالية، المستوى A2 (الأساسيات اليومية) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});
  var L = (IT.lessons = IT.lessons || []);

  L.push({
    id: "ia2-1", level: "A2", title: "الماضي القريب مع avere", sub: "ho mangiato — hai visto", minutes: 14, basics: true,
    goals: ["تكوّن الماضي مع avere", "تعمل اسم المفعول من أي فعل", "تحكي حاجة حصلت امبارح"],
    sections: [
      { h: "إزاي بيتكوّن", p: "الماضي في الإيطالي اسمه <b>passato prossimo</b>، وبيتكوّن من فعل مساعد (<b>avere</b> أو <b>essere</b>) + <b>اسم المفعول</b> (participio passato). <b>Ho mangiato</b> = أكلت. أغلب الأفعال بتاخد <b>avere</b>." },
      { h: "اسم المفعول", p: "أفعال <b>-are</b> بتبقى <b>-ato</b> (mangiare → mangiato)، و <b>-ere</b> بتبقى <b>-uto</b> (vedere → veduto، لكن الأكثر استخدامًا visto)، و <b>-ire</b> بتبقى <b>-ito</b> (dormire → dormito). والأفعال الشاذة بتتحفظ: <b>fare → fatto</b>، <b>dire → detto</b>، <b>scrivere → scritto</b>، <b>prendere → preso</b>، <b>essere → stato</b>.", list: ["mangiare → mangiato", "credere → creduto", "dormire → dormito", "fare → fatto", "prendere → preso"] },
      { h: "مع avere مفيش مطابقة", p: "لو الفعل بياخد avere، اسم المفعول بيفضل زي ما هو، مهما كان الفاعل: <b>Lei ha mangiato</b> مش «mangiata». المطابقة مع avere بتحصل بس لو المفعول به جه قبله (وده B1)." },
      { h: "النفي والظروف", p: "النفي بيلف الفعل المساعد: <b>Non ho mangiato</b>. والظروف زي <b>già</b> (قبل كده)، <b>mai</b> (أبدًا)، <b>non… ancora</b> (لسه) بتقف بين المساعد والمفعول: <b>Ho già mangiato</b>، <b>Non ho mai visto</b>." },
      { h: "الفرق عن الإنجليزي", p: "الـ passato prossimo بيغطي الماضي القريب والبعيد في الكلام اليومي، زي الفرنسي. يعني «أكلت امبارح» و«أكلت من شوية» بنفس الصيغة. الـ imperfetto (اللي جاي في B1) للوصف والعادة، مش للأحداث المحددة." }
    ],
    examples: [
      { en: "Ho mangiato una pizza ieri.", ar: "أكلت بيتزا امبارح." },
      { en: "Hai finito il lavoro?", ar: "خلصت شغلك؟" },
      { en: "Abbiamo visto un film.", ar: "شفنا فيلم." },
      { en: "Non ho capito.", ar: "مفهمتش." },
      { en: "Ho già letto quel libro.", ar: "قريت الكتاب ده قبل كده." },
      { en: "Hanno comprato una macchina nuova.", ar: "اشتروا عربية جديدة." }
    ],
    simple: [
      { tag: "pp", title: "الماضي في سطر", text: "avere + participio. -are → -ato، -ere → -uto، -ire → -ito. والشواذ: fatto، detto، scritto، preso." }
    ],
    exercises: [
      { id: "ia2-1-e1", type: "mcq", tag: "pp", q: "اسم المفعول من mangiare؟", options: ["mangiato", "mangito", "mangiuto", "mangiare"], answer: 0, why: "-are → -ato." },
      { id: "ia2-1-e2", type: "mcq", tag: "pp", q: "____ mangiato una pizza.", options: ["Ho", "Sono", "Ha", "Hai"], answer: 0, why: "mangiare بـ avere، ومع io: ho." },
      { id: "ia2-1-e3", type: "mcq", tag: "pp", q: "اسم المفعول من fare؟", options: ["fato", "fatto", "facito", "fare"], answer: 1, why: "fare شاذة: fatto." },
      { id: "ia2-1-e4", type: "mcq", tag: "pp", q: "اسم المفعول من prendere؟", options: ["prenduto", "preso", "prendato", "prensato"], answer: 1, why: "prendere → preso." },
      { id: "ia2-1-e5", type: "mcq", tag: "negazione", q: "«مفهمتش» إزاي؟", options: ["Non ho capito", "Ho non capito", "Non capito ho", "Ho capito non"], answer: 0, why: "non قبل المساعد." },
      { id: "ia2-1-e6", type: "mcq", tag: "pp", q: "Abbiamo ____ un film. (vedere)", options: ["veduto", "visto", "vedato", "vedendo"], answer: 1, why: "vedere → visto (الأكثر استخدامًا)." },
      { id: "ia2-1-w1", type: "write", tag: "pp", q: "اكمّل: ____ finito il lavoro. (أنا)", accept: ["ho"], hint: "avere مع io", why: "ho finito." },
      { id: "ia2-1-w2", type: "write", tag: "pp", q: "اكتب اسم المفعول من scrivere", accept: ["scritto"], hint: "شاذة", why: "scritto." },
      { id: "ia2-1-w3", type: "write", tag: "pp", q: "اكتب «قرأت» (leggere، أنا)", accept: ["ho letto"], hint: "leggere → letto", why: "ho letto." }
    ],
    harder: [
      { id: "ia2-1-h1", type: "mcq", tag: "pp", q: "فين مكان già؟", options: ["Ho già mangiato", "Ho mangiato già", "Già ho mangiato", "Ho mangiato già non"], answer: 0, why: "الظرف بين المساعد والمفعول." },
      { id: "ia2-1-h2", type: "mcq", tag: "pp", q: "أي جملة غلط؟", options: ["Ho bevuto dell'acqua", "Hanno scritto una lettera", "Abbiamo prenduto il treno", "Ha fatto i compiti"], answer: 2, why: "الصح: abbiamo preso." },
      { id: "ia2-1-h3", type: "write", tag: "pp", q: "اكمّل: Non ____ mai visto quel film. (أنا)", accept: ["ho"], hint: "avere", why: "non ho mai visto." }
    ]
  });

  L.push({
    id: "ia2-2", level: "A2", title: "الماضي مع essere والمطابقة", sub: "sono andata — siamo partiti", minutes: 15, basics: true,
    goals: ["تعرف الأفعال اللي بتاخد essere", "تطابق اسم المفعول مع الفاعل", "تحكي عن حركة ورواح وجية"],
    sections: [
      { h: "المجموعة", p: "أفعال الحركة وتغيّر الحالة بتاخد <b>essere</b>: andare (يروح)، venire (يجي)، partire (يمشي)، arrivare (يوصل)، entrare (يدخل)، uscire (يخرج)، nascere (يتولد)، morire (يموت)، restare (يقعد)، tornare (يرجع)، essere و stare نفسهم.", list: ["sono andato/a", "siamo partiti/e", "è arrivato/a", "sono nato/a"] },
      { h: "المطابقة إجبارية", p: "مع essere، اسم المفعول بيتطابق مع الفاعل في الجنس والعدد، زي الصفة: <b>Lei è andata</b>، <b>Loro sono partiti</b>، <b>Noi siamo arrivate</b>. والفرق بيبان في النطق كمان: andato ≠ andata." },
      { h: "مع avere مفيش مطابقة", p: "دي أهم نقطة: <b>Lei ha mangiato</b> مش «ha mangiata». المطابقة مع avere بتحصل بس لو المفعول به جه قبل الفعل، وده درس B1." },
      { h: "أفعال بتاخد الاتنين", p: "بعض الأفعال بتاخد essere لو مفيش مفعول به، و avere لو فيه: <b>Ho finito</b> (خلصت حاجة) لكن <b>Sono finito</b> مش مستخدمة بنفس المعنى. والأهم: <b>Ho corso</b> (جريت) و <b>Sono corso</b> (جريت رايح حاجة) — الفرق في المعنى." },
      { h: "في الكلام", p: "أغلب الحكايات اليومية فيها الفعلين: <b>Sono andato al mercato e ho comprato la frutta</b> — رحت السوق (essere) واشتريت فاكهة (avere). لما تحكي، فكر في كل فعل لوحده." }
    ],
    examples: [
      { en: "Sono andato a Roma.", ar: "رحت روما (لو المتكلم ولد)." },
      { en: "Lei è andata a Roma.", ar: "هي راحت روما." },
      { en: "Siamo partiti ieri sera.", ar: "مشينا امبارح بالليل." },
      { en: "Sono arrivata alle otto.", ar: "وصلت الساعة تمانية (لو المتكلمة بنت)." },
      { en: "Siamo restati a casa.", ar: "قعدنا في البيت." },
      { en: "È nato nel 2000.", ar: "اتولد سنة ٢٠٠٠." }
    ],
    simple: [
      { tag: "essere", title: "essere في الماضي في سطر", text: "أفعال الحركة بـ essere، واسم المفعول بيتطابق مع الفاعل: è andata، sono partiti." }
    ],
    exercises: [
      { id: "ia2-2-e1", type: "mcq", tag: "essere", q: "Lei ____ andata a Roma.", options: ["ha", "è", "sono", "hanno"], answer: 1, why: "andare بـ essere: è andata." },
      { id: "ia2-2-e2", type: "mcq", tag: "accordo", q: "Loro sono ____ ieri. (partire)", options: ["partito", "partita", "partiti", "partite"], answer: 2, why: "جمع مذكر: partiti." },
      { id: "ia2-2-e3", type: "mcq", tag: "accordo", q: "Le ragazze sono ____ tardi. (arrivare)", options: ["arrivato", "arrivata", "arrivati", "arrivate"], answer: 3, why: "جمع مؤنث: arrivate." },
      { id: "ia2-2-e4", type: "mcq", tag: "essere", q: "أي فعل بياخد essere؟", options: ["mangiare", "parlare", "partire", "finire"], answer: 2, why: "partire فعل حركة." },
      { id: "ia2-2-e5", type: "mcq", tag: "accordo", q: "«هي أكلت» إزاي؟", options: ["Lei ha mangiata", "Lei ha mangiato", "Lei è mangiata", "Lei è mangiato"], answer: 1, why: "مع avere مفيش مطابقة." },
      { id: "ia2-2-e6", type: "mcq", tag: "accordo", q: "Noi siamo ____ a casa. (restare)", options: ["restato", "restati", "restato/i حسب الجنس", "restare"], answer: 1, why: "nous جمع → restati (أو restate لو كلهن بنات)." },
      { id: "ia2-2-w1", type: "write", tag: "accordo", q: "اكمّل: Lei è ____ . (andare)", accept: ["andata"], hint: "مؤنث", why: "è andata." },
      { id: "ia2-2-w2", type: "write", tag: "essere", q: "اكمّل: Loro ____ venuti.", accept: ["sono"], hint: "essere مع loro", why: "sono venuti." },
      { id: "ia2-2-w3", type: "write", tag: "accordo", q: "اكتب «وصلوا (بنات)» (arrivare)", accept: ["sono arrivate"], hint: "مطابقة كاملة", why: "sono arrivate." }
    ],
    harder: [
      { id: "ia2-2-h1", type: "mcq", tag: "accordo", q: "أي جملة صح؟", options: ["Lei ha andata al mercato", "Lei è andata al mercato", "Lei è andato al mercato", "Lei ha andato al mercato"], answer: 1, why: "andare بـ essere + مطابقة مؤنث." },
      { id: "ia2-2-h2", type: "mcq", tag: "accordo", q: "«البنات اتولدوا سنة ٢٠٠٠» إزاي؟", options: ["Sono nate nel 2000", "Sono nato nel 2000", "Hanno nate nel 2000", "È nate nel 2000"], answer: 0, why: "nascere بـ essere + مطابقة جمع مؤنث: nate." },
      { id: "ia2-2-h3", type: "write", tag: "accordo", q: "اكمّل: Noi siamo ____ a casa. (restare، جمع فيه مذكر)", accept: ["restati"], hint: "جمع مذكر", why: "siamo restati." }
    ]
  });

  L.push({
    id: "ia2-3", level: "A2", title: "حروف الجر المدمجة", sub: "di + il = del — in + la = nella", minutes: 14, basics: true,
    goals: ["تدمج حرف الجر مع الأداة", "تستخدم del و nel و sul صح", "تتكلم عن المكان والملكية"],
    sections: [
      { h: "الفكرة", p: "في الإيطالي حروف الجر بتندمج مع أداة التعريف في كلمة واحدة: <b>di + il = del</b>، <b>a + la = alla</b>، <b>in + il = nel</b>، <b>su + i = sui</b>. ده مش اختياري، ده الشكل الطبيعي." },
      { h: "الجدول الأساسي", p: "مع <b>di</b>: del, dello, della, dell', dei, degli, delle. مع <b>a</b>: al, allo, alla, all', ai, agli, alle. مع <b>da</b>: dal, dallo, dalla, dai, dagli, dalle. مع <b>in</b>: nel, nello, nella, nell', nei, negli, nelle. مع <b>su</b>: sul, sullo, sulla, sui, sugli, sulle.", list: ["del libro", "della casa", "nel centro", "sul tavolo", "al cinema"] },
      { h: "الاستخدام", p: "<b>di</b> للملكية والموضوع: <b>Il libro del professore</b>. <b>a</b> للمكان والوقت: <b>Vado al cinema</b>. <b>in</b> للداخل والأماكن العامة: <b>Sono nel centro</b>. <b>su</b> للفوق: <b>Il libro è sul tavolo</b>. <b>da</b> للمصدر والمدة: <b>Vengo dall'Egitto</b>، <b>Studio da due anni</b>." },
      { h: "فخ: in + الأماكن", p: "مع أسماء المدن والبلاد مفيش أداة: <b>Vado in Italia</b>، <b>Vivo in Egitto</b>. ومع الأماكن اللي فيها أداة، بتندمج: <b>Vado nel centro</b>، <b>Sono nella mia stanza</b>." },
      { h: "اختصارات مهمة", p: "في الكلام بنسمع كتير: <b>al</b> = a + il، <b>del</b> = di + il، <b>nel</b> = in + il، <b>sul</b> = su + il. الأربعة دول بيغطوا أغلب الكلام اليومي، ولو عرفتهم صح مش هتغلط كتير." }
    ],
    examples: [
      { en: "Il libro del professore è nuovo.", ar: "كتاب الأستاذ جديد." },
      { en: "Vado al cinema stasera.", ar: "رايح السينما النهاردة بالليل." },
      { en: "Sono nel centro della città.", ar: "أنا في وسط المدينة." },
      { en: "Il telefono è sul tavolo.", ar: "التليفون على الترابيزة." },
      { en: "Vengo dall'Egitto.", ar: "أنا من مصر." },
      { en: "Studio italiano da due anni.", ar: "بدرس إيطالي من سنتين." }
    ],
    simple: [
      { tag: "preposizioni", title: "الدمج في سطر", text: "di→del، a→al، in→nel، su→sul، da→dal. والمدن والبلاد من غير أداة: in Italia." }
    ],
    exercises: [
      { id: "ia2-3-e1", type: "mcq", tag: "preposizioni", q: "Vado ____ cinema.", options: ["a il", "al", "alla", "ai"], answer: 1, why: "a + il = al." },
      { id: "ia2-3-e2", type: "mcq", tag: "preposizioni", q: "Il libro ____ professore è nuovo.", options: ["di il", "del", "della", "dei"], answer: 1, why: "di + il = del." },
      { id: "ia2-3-e3", type: "mcq", tag: "preposizioni", q: "Sono ____ centro della città.", options: ["in il", "nel", "nella", "nei"], answer: 1, why: "in + il = nel." },
      { id: "ia2-3-e4", type: "mcq", tag: "preposizioni", q: "Il telefono è ____ tavolo.", options: ["su il", "sul", "sulla", "sui"], answer: 1, why: "su + il = sul." },
      { id: "ia2-3-e5", type: "mcq", tag: "preposizioni", q: "Vivo ____ Italia.", options: ["nel", "in", "nella", "al"], answer: 1, why: "مع البلاد مفيش أداة: in Italia." },
      { id: "ia2-3-e6", type: "mcq", tag: "preposizioni", q: "Vengo ____ Egitto.", options: ["dal", "dall'", "da", "del"], answer: 1, why: "da + l'Egitto = dall'Egitto." },
      { id: "ia2-3-w1", type: "write", tag: "preposizioni", q: "اكمّل: Vado ____ cinema. (a + il)", accept: ["al"], hint: "a + il", why: "al cinema." },
      { id: "ia2-3-w2", type: "write", tag: "preposizioni", q: "اكمّل: Il libro è ____ tavolo. (su + il)", accept: ["sul"], hint: "su + il", why: "sul tavolo." },
      { id: "ia2-3-w3", type: "write", tag: "preposizioni", q: "اكمّل: Sono ____ casa. (in + la)", accept: ["nella"], hint: "in + la", why: "nella casa (أو a casa)." }
    ],
    harder: [
      { id: "ia2-3-h1", type: "mcq", tag: "preposizioni", q: "أي واحدة صح؟", options: ["Vado a la scuola", "Vado alla scuola", "Vado a scuola", "الاتنين alla scuola و a scuola"], answer: 3, why: "alla scuola صح، و a scuola (من غير أداة) الأكثر استخدامًا." },
      { id: "ia2-3-h2", type: "mcq", tag: "preposizioni", q: "Studio italiano ____ due anni.", options: ["per", "da", "in", "di"], answer: 1, why: "المدة المستمرة بـ da: da due anni." },
      { id: "ia2-3-h3", type: "write", tag: "preposizioni", q: "اكمّل: Il libro è ____ studente. (di + lo)", accept: ["dello"], hint: "di + lo", why: "dello studente." }
    ]
  });

  L.push({
    id: "ia2-4", level: "A2", title: "الضمائر المباشرة وغير المباشرة", sub: "lo vedo — gli parlo", minutes: 14, basics: true,
    goals: ["تعوّض الاسم المفعول بضمير", "تفرّق بين المباشر وغير المباشر", "تعرف مكان الضمير في الجملة"],
    sections: [
      { h: "المباشرة", p: "لو الفعل بياخد مفعول به مباشر، الضمير بيبقى <b>mi, ti, lo, la, ci, vi, li, le</b>. <b>Il libro? Lo leggo</b> — بقراه. <b>La lettera? La leggo</b>." },
      { h: "غير المباشرة", p: "لو الفعل بياخد <b>a</b> قبل الشخص (parlare a، telefono a، dare a)، الضمير بيبقى <b>mi, ti, gli, le, ci, vi, gli</b>. <b>Parlo a Marco → Gli parlo</b>. لاحظ: <b>gli</b> للمذكر المفرد، و <b>le</b> للمؤنث المفرد، و <b>gli</b> للجمع." },
      { h: "المكان", p: "الضمير بيقف <b>قبل الفعل</b> المصرف: <b>Lo vedo</b>. وفي الماضي قبل المساعد: <b>L'ho visto</b>. وفي النفي: <b>Non lo vedo</b> — non قبل الضمير." },
      { h: "المطابقة في الماضي", p: "مع avere والضمير المباشر قبل الفعل، اسم المفعول بيتطابق: <b>La lettera? L'ho letta</b> — التاء دي إجبارية. ومع الضمير غير المباشر مفيش مطابقة: <b>Gli ho parlato</b>." },
      { h: "الضمائر المدمجة", p: "لو اجتمع ضمير غير مباشر ومباشر، بيتدمجوا: <b>mi + lo = me lo</b>، <b>ti + la = te la</b>، <b>gli + lo = glielo</b>، <b>le + la = gliela</b>. <b>Me lo dai?</b> = تديهولي؟ و <b>Glielo dico</b> = هقوله له." }
    ],
    examples: [
      { en: "Il libro? Lo leggo.", ar: "الكتاب؟ بقراه." },
      { en: "Parlo a Marco → Gli parlo.", ar: "بتكلم ماركو → بكلمه." },
      { en: "La lettera? L'ho letta.", ar: "الجواب؟ قريته." },
      { en: "Non lo vedo da una settimana.", ar: "مشوفتوش من أسبوع." },
      { en: "Me lo dai, per favore?", ar: "تديهولي، لو سمحت؟" },
      { en: "Glielo dico domani.", ar: "هقوله له بكرة." }
    ],
    simple: [
      { tag: "pronomi", title: "الضمائر في سطر", text: "مباشر: lo/la/li/le. غير مباشر: gli/le/gli. الاتنين مع بعض: me lo، glielo." }
    ],
    exercises: [
      { id: "ia2-4-e1", type: "mcq", tag: "pronomi", q: "Il libro? ____ leggo.", options: ["Lo", "La", "Gli", "Le"], answer: 0, why: "مفعول مباشر مذكر → lo." },
      { id: "ia2-4-e2", type: "mcq", tag: "pronomi", q: "Parlo a Marco → ____ parlo.", options: ["Lo", "Gli", "Le", "La"], answer: 1, why: "parlare a → gli." },
      { id: "ia2-4-e3", type: "mcq", tag: "pronomi", q: "La lettera? ____ ho letta.", options: ["Lo", "La", "L'", "Gli"], answer: 2, why: "la قبل حرف علة بتبقى l'." },
      { id: "ia2-4-e4", type: "mcq", tag: "pronomi", q: "«تديهولي؟» إزاي؟", options: ["Mi lo dai?", "Me lo dai?", "Lo mi dai?", "Me dai lo?"], answer: 1, why: "mi + lo = me lo." },
      { id: "ia2-4-e5", type: "mcq", tag: "pronomi", q: "«هقوله له» إزاي؟", options: ["Gli lo dico", "Glielo dico", "Lo gli dico", "Gliel' dico"], answer: 1, why: "gli + lo = glielo." },
      { id: "ia2-4-e6", type: "mcq", tag: "pronomi", q: "Non ____ vedo da una settimana. (هو)", options: ["lo", "la", "gli", "le"], answer: 0, why: "مفعول مباشر مذكر → lo." },
      { id: "ia2-4-w1", type: "write", tag: "pronomi", q: "اكمّل: Il libro? ____ leggo. (ضمير)", accept: ["lo"], hint: "مذكر مباشر", why: "lo leggo." },
      { id: "ia2-4-w2", type: "write", tag: "pronomi", q: "اكمّل: Parlo a lei → ____ parlo.", accept: ["le"], hint: "مؤنث غير مباشر", why: "le parlo." },
      { id: "ia2-4-w3", type: "write", tag: "pronomi", q: "اكمّل: ____ dico la verità. (له)", accept: ["gli"], hint: "غير مباشر مذكر", why: "gli dico." }
    ],
    harder: [
      { id: "ia2-4-h1", type: "mcq", tag: "pronomi", q: "Le lettere? Le ho ____.", options: ["letto", "letta", "letti", "lette"], answer: 3, why: "المفعول (جمع مؤنث) قبل الفعل → lette." },
      { id: "ia2-4-h2", type: "mcq", tag: "pronomi", q: "أي جملة فيها الغلط؟", options: ["Gli ho parlato", "Le ho parlato", "Gli ho dato il libro", "Gli lo ho dato"], answer: 3, why: "الصح: glielo ho dato." },
      { id: "ia2-4-h3", type: "write", tag: "pronomi", q: "اكمّل: ____ dico a lei. (أقولها لها)", accept: ["gliela"], hint: "le + la", why: "gliela dico." }
    ]
  });

  L.push({
    id: "ia2-5", level: "A2", kind: "review", title: "مراجعة A2", sub: "الماضي والضمائر وحروف الجر", minutes: 15, basics: false,
    goals: ["تثبّت الماضي بأنواعه", "تراجع الضمائر", "تتأكد إنك جاهز لـ B1"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الماضي مع avere، الماضي مع essere والمطابقة، حروف الجر المدمجة، والضمائر المباشرة وغير المباشرة." },
      { h: "أهم تلات حاجات", p: "الأولى: essere + مطابقة إجبارية (è andata). التانية: avere من غير مطابقة (ha mangiato). التالتة: الضمير قبل الفعل، والمطابقة مع avere بس لو الضمير قبل.", list: ["essere → مطابقة", "avere → مفيش مطابقة", "الضمير قبل الفعل"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ بتفتح B1، والغلط بيرجع في صفحة المراجعة." }
    ],
    examples: [
      { en: "Ieri sono andato al mercato e ho comprato la frutta.", ar: "امبارح رحت السوق واشتريت فاكهة." },
      { en: "Lei ha preso il treno ed è arrivata alle otto.", ar: "هي ركبت القطر ووصلت الساعة تمانية." },
      { en: "Me l'ha dato ieri.", ar: "هو داهولي امبارح." }
    ],
    simple: [
      { tag: "recap2", title: "ملخص A2 في سطر", text: "ماضي بـ avere أو essere، مطابقة مع essere، حروف جر مدمجة، وضمائر قبل الفعل." }
    ],
    exercises: [
      { id: "ia2-5-e1", type: "mcq", tag: "recap2", q: "Siamo ____ al cinema ieri. (andare)", options: ["andato", "andati", "andato/i حسب الجنس", "andare"], answer: 1, why: "جمع → andati (أو andate لو كلهن بنات)." },
      { id: "ia2-5-e2", type: "mcq", tag: "recap2", q: "Lei ha ____ una pizza. (mangiare)", options: ["mangiato", "mangiata", "mangiati", "mangiare"], answer: 0, why: "مع avere مفيش مطابقة." },
      { id: "ia2-5-e3", type: "mcq", tag: "recap2", q: "Andiamo ____ cinema stasera.", options: ["al", "a il", "alla", "ai"], answer: 0, why: "a + il = al." },
      { id: "ia2-5-e4", type: "mcq", tag: "recap2", q: "«بشوفه» إزاي؟", options: ["Lo vedo", "Gli vedo", "La vedo", "Le vedo"], answer: 0, why: "مفعول مباشر مذكر → lo." },
      { id: "ia2-5-e5", type: "mcq", tag: "recap2", q: "Sono ____ tardi. (arrivare، هي)", options: ["arrivato", "arrivata", "arrivati", "arrivate"], answer: 1, why: "مؤنث مفرد: arrivata." },
      { id: "ia2-5-e6", type: "mcq", tag: "recap2", q: "«قُلت له» إزاي؟", options: ["Gli ho detto", "Lo ho detto", "Le ho detto", "Gli ho ditto"], answer: 0, why: "gli + ho detto." },
      { id: "ia2-5-w1", type: "write", tag: "recap2", q: "اكمّل: Ho ____ il lavoro. (finire)", accept: ["finito"], hint: "-ire → -ito", why: "ho finito." },
      { id: "ia2-5-w2", type: "write", tag: "recap2", q: "اكمّل: Lei è ____ . (partire)", accept: ["partita"], hint: "مؤنث", why: "è partita." },
      { id: "ia2-5-w3", type: "write", tag: "recap2", q: "اكمّل: I libri sono ____ tavolo. (su + il)", accept: ["sul"], hint: "su + il", why: "sul tavolo." }
    ],
    harder: [
      { id: "ia2-5-h1", type: "mcq", tag: "recap2", q: "أي جملة من دول صح؟", options: ["Lei ha andata al cinema", "Lei è andata al cinema", "Lei è andato al cinema", "Lei ha andato al cinema"], answer: 1, why: "andare بـ essere + مطابقة." },
      { id: "ia2-5-h2", type: "mcq", tag: "recap2", q: "Le mele? Le ho ____.", options: ["comprato", "comprata", "comprati", "comprate"], answer: 3, why: "جمع مؤنث قبل الفعل → comprate." },
      { id: "ia2-5-h3", type: "write", tag: "recap2", q: "اكمّل: ____ ho parlato ieri. (لهم)", accept: ["gli"], hint: "جمع غير مباشر", why: "gli ho parlato." }
    ]
  });
})();
