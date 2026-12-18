/* لغة كل يوم — التركية، المستوى A1 (البدايات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var TR = (RAW.tr = RAW.tr || {});
  var L = (TR.lessons = TR.lessons || []);

  L.push({
    id: "ta1-1", level: "A1", title: "أصوات التركي: ü و ö و ı و ş", sub: "ü — ö — ı — ş — ç — ğ", minutes: 12, basics: true,
    goals: ["تنطق الحروف اللي مش في العربي", "تعرف إن التركي بيتكتب زي ما بيتنطق", "تقرأ كلمة تركية من أول مرة"],
    sections: [
      { h: "ليه نبدأ بالصوت", p: "التركي مكتوب بحروف لاتينية، وقاعدته سهلة: كل حرف بيتنطق، ومفيش حرف ساكت، ومفيش حرف بيتنطق بشكلين. اللي بيتعب المصري هو ست حروف مش موجودة في العربي، ولو ظبطتهم القراءة بتبقى واضحة من أول أسبوع." },
      { h: "ü و ö", p: "<b>ü</b> زي «إيه» بضم الشفايف: <b>gül</b> (وردة)، <b>üzüm</b> (عنب). و <b>ö</b> زي «إيه» بس بفتح الشفايف: <b>göl</b> (بحيرة)، <b>öğretmen</b> (مدرس). الاتنين مش في العربي، وأقرب تدريب إنك تقول «إيه» وتغيّر شكل الشفايف بس." },
      { h: "ı", p: "<b>ı</b> (من غير نقط) صوت بين الفتحة والكسرة، زي آخر «مِسْطَرة» في المصري: <b>kız</b> (بنت)، <b>yıl</b> (سنة)، <b>altı</b> (ستة). ودي أهم حرف في التركي، لأن الهارموني الصوتي كله بيدور عليها." },
      { h: "ş و ç", p: "<b>ş</b> = ش: <b>şehir</b> (مدينة)، <b>beş</b> (خمسة). و <b>ç</b> = تش: <b>çay</b> (شاي)، <b>çok</b> (كتير). الاتنين سهلين على المصري." },
      { h: "ğ", p: "<b>ğ</b> (yumuşak g) حرف خفيف جدًا، غالبًا بيطوّل الحرف اللي قبله: <b>dağ</b> = داا، <b>değil</b> = دييل. بين حرفين عِلّة بيتشال خالص: <b>öğretmen</b> = أوّريتمن." },
      { h: "الضغط", p: "الضغط في التركي غالبًا على آخر مقطع: <b>kah-VE</b>، <b>mer-HA-ba</b>. ولما تضيف لاحقة، الضغط بيروح لمكان تاني في كلمات كتير، فمتقلقش منه في الأول: اللي بيتعلم أهم من اللي بيتقال." }
    ],
    examples: [
      { en: "Merhaba, ben Ömer.", ar: "أهلاً، أنا عمر." },
      { en: "Bir çay lütfen.", ar: "شاي واحد، لو سمحت." },
      { en: "İstanbul güzel bir şehir.", ar: "إسطنبول مدينة جميلة." },
      { en: "Beş kız, altı erkek.", ar: "خمس بنات، ست أولاد." },
      { en: "Bu bir üzüm değil.", ar: "دي مش عنبة." },
      { en: "Dağ çok yüksek.", ar: "الجبل عالي جدًا." }
    ],
    simple: [
      { tag: "ü ö", title: "ü و ö في سطر", text: "ü = «إيه» بضم الشفايف (gül). ö = «إيه» بفتحهم (göl)." },
      { tag: "ı ş ç", title: "ı و ş و ç في سطر", text: "ı = بين الفتحة والكسرة (kız). ş = ش. ç = تش." }
    ],
    exercises: [
      { id: "ta1-1-e1", type: "mcq", tag: "ü", q: "كلمة gül فيها حرف:", options: ["u عادية", "ü بضم الشفايف", "ö", "ı"], answer: 1, why: "gül = وردة، والـ ü بضم الشفايف." },
      { id: "ta1-1-e2", type: "mcq", tag: "ö", q: "كلمة göl بتتنطق إزاي؟", options: ["جول", "جيل", "جُل بفتح الشفايف", "جال"], answer: 2, why: "ö صوت بين «إيه» و«أو» بفتح الشفايف." },
      { id: "ta1-1-e3", type: "mcq", tag: "ı", q: "إيه الفرق بين ı و i في التركي؟", options: ["مفيش فرق", "ı أقرب للفتحة و i للكسرة", "ı حرف ساكن", "i مش بيتنطق"], answer: 1, why: "kız فيها ı، وiz فيها i — صوتين مختلفين." },
      { id: "ta1-1-e4", type: "mcq", tag: "ş", q: "كلمة şehir بتبدأ بصوت:", options: ["س", "ش", "ص", "تش"], answer: 1, why: "ş = ش، فـ şehir = شيهير." },
      { id: "ta1-1-e5", type: "mcq", tag: "ç", q: "كلمة çok معناها:", options: ["قليل", "كتير", "شاي", "جميل"], answer: 1, why: "çok = كتير. (ç = تش)" },
      { id: "ta1-1-e6", type: "mcq", tag: "ğ", q: "حرف ğ في كلمة dağ بيعمل إيه؟", options: ["بيتنطق ج", "بيطوّل الحرف اللي قبله", "بيتنطق غ", "بيتشال وبيسيب فتحة"], answer: 1, why: "dağ = داا؛ الـ ğ بتطوّل الـ a." },
      { id: "ta1-1-w1", type: "write", tag: "letters", q: "اكتب الكلمة التركية اللي معناها «شاي» (çay)", accept: ["çay", "cay"], hint: "تلات حروف، أولها ç", why: "çay = شاي." },
      { id: "ta1-1-w2", type: "write", tag: "letters", q: "اكتب الكلمة التركية اللي معناها «مدينة» (şehir)", accept: ["şehir", "sehir"], hint: "أولها ş", why: "şehir = مدينة." },
      { id: "ta1-1-w3", type: "write", tag: "letters", q: "اكتب الكلمة التركية اللي معناها «وردة» (gül)", accept: ["gül", "gul"], hint: "فيها ü", why: "gül = وردة." }
    ],
    harder: [
      { id: "ta1-1-h1", type: "mcq", tag: "letters", q: "أي كلمة فيها الصوت «تش»؟", options: ["şeker", "çiçek", "güzel", "kız"], answer: 1, why: "çiçek = زهرة، وفيها ç مرتين." },
      { id: "ta1-1-h2", type: "mcq", tag: "letters", q: "أي كلمة فيها «ü» و«ö» مع بعض؟", options: ["gölge", "güneş", "gördüm", "küçük"], answer: 2, why: "gördüm: ö و ü في نفس الكلمة." },
      { id: "ta1-1-h3", type: "write", tag: "letters", q: "اكتب الكلمة التركية اللي معناها «خمسة» (beş)", accept: ["beş", "bes"], hint: "فيها ş", why: "beş = خمسة." }
    ]
  });

  L.push({
    id: "ta1-2", level: "A1", title: "التحيات و sen / siz", sub: "merhaba — günaydın — sen ولا siz؟", minutes: 11, basics: true,
    goals: ["تسلّم وتعرّف بنفسك", "تفرّق بين sen و siz", "تسأل سؤال بسيط وتفهم الجواب"],
    sections: [
      { h: "التحيات", p: "<b>Merhaba</b> في أي وقت، و <b>Günaydın</b> الصبح، و <b>İyi günler</b> بالنهار، و <b>İyi akşamlar</b> بعد المغرب، و <b>İyi geceler</b> قبل النوم. والوداع <b>Hoşça kal</b> (للماشي) أو <b>Güle güle</b> (للقاعد)." },
      { h: "sen ولا siz؟", p: "<b>sen</b> للأصحاب والعيلة والأصغر منك، و <b>siz</b> للغرباء والأكبر والمدير. التركي مابيقلبش الضمير على طول: ممكن تقول <b>siz</b> وتسيب الفعل بصيغته العادية، لكن الأدب بيظهر في الضمير واللواحق.", list: ["مع المدير: siz", "مع صاحبك: sen", "مع مجموعة: siz (دايمًا)"] },
      { h: "تعرّف بنفسك", p: "<b>Ben …</b> = أنا، و <b>Benim adım …</b> = اسمي. و <b>Memnun oldum</b> = تشرّفت. والسؤال <b>Adınız ne?</b> (رسمي) أو <b>Adın ne?</b> (بين الأصحاب)." },
      { h: "الجمع -lar / -ler", p: "الجمع في التركي لاحقة واحدة، وبتختار شكلها بالهارموني: <b>-lar</b> بعد a, ı, o, u و <b>-ler</b> بعد e, i, ö, ü. <b>kitap → kitaplar</b>، <b>ev → evler</b>، <b>gül → güller</b>." },
      { h: "الضمائر", p: "<b>ben</b> أنا، <b>sen</b> أنت، <b>o</b> هو/هي، <b>biz</b> احنا، <b>siz</b> أنتم، <b>onlar</b> هما. ولاحظ إن <b>o</b> واحدة للاتنين، والتركي بيسيب الضمير كتير لأن اللاحقة بتقول مين الفاعل." }
    ],
    examples: [
      { en: "Merhaba, benim adım Ali.", ar: "أهلاً، اسمي علي." },
      { en: "Günaydın, nasılsınız?", ar: "صباح الخير، إزيك؟" },
      { en: "İyiyim, teşekkürler.", ar: "أنا كويس، شكرًا." },
      { en: "Memnun oldum.", ar: "تشرّفت." },
      { en: "Bu kitaplar yeni.", ar: "الكتب دي جديدة." },
      { en: "Siz nerelisiniz?", ar: "حضرتك منين؟" }
    ],
    simple: [
      { tag: "selam", title: "التحية والوداع", text: "Merhaba في أي وقت. Günaydın الصبح. Güle güle للماشي." },
      { tag: "lar", title: "-lar / -ler في سطر", text: "a, ı, o, u → lar. e, i, ö, ü → ler." }
    ],
    exercises: [
      { id: "ta1-2-e1", type: "mcq", tag: "selam", q: "تقول «صباح الخير» إزاي؟", options: ["İyi geceler", "Günaydın", "Hoşça kal", "Merhaba"], answer: 1, why: "Günaydın = صباح الخير (حرفيًا: يوم منوّر)." },
      { id: "ta1-2-e2", type: "mcq", tag: "selam", q: "«Güle güle» بتقولها لمين؟", options: ["لللي ماشي", "لللي جاي", "للمدير", "الصبح بس"], answer: 0, why: "Güle güle للشخص اللي بيمشي، وHoşça kal للقاعد." },
      { id: "ta1-2-e3", type: "mcq", tag: "sen", q: "بتكلّم مديرك أول مرة بإيه؟", options: ["sen", "siz", "o", "onlar"], answer: 1, why: "siz = حضرتك، للأكبر والمدير." },
      { id: "ta1-2-e4", type: "mcq", tag: "lar", q: "جمع «ev» (بيت) إيه؟", options: ["evlar", "evler", "evlär", "evi"], answer: 1, why: "ev آخره e → -ler: evler." },
      { id: "ta1-2-e5", type: "mcq", tag: "lar", q: "جمع «kitap» (كتاب) إيه؟", options: ["kitapeler", "kitaplar", "kitablar", "kitapı"], answer: 1, why: "kitap آخره a → -lar: kitaplar." },
      { id: "ta1-2-e6", type: "mcq", tag: "tanışma", q: "«اسمك إيه؟» بالرسمي إزاي؟", options: ["Adın ne?", "Adınız ne?", "Benim adım ne?", "Senin adı ne?"], answer: 1, why: "الرسمي بياخد -ınız: Adınız ne?" },
      { id: "ta1-2-w1", type: "write", tag: "selam", q: "اكتب كلمة «أهلاً» بالتركي (merhaba)", accept: ["merhaba"], hint: "سبع حروف", why: "merhaba = أهلاً." },
      { id: "ta1-2-w2", type: "write", tag: "tanışma", q: "اكتب «تشرّفت» (memnun oldum)", accept: ["memnun oldum"], hint: "كلمتين", why: "memnun oldum = تشرّفت." },
      { id: "ta1-2-w3", type: "write", tag: "lar", q: "اكتب جمع «gül» (وردة)", accept: ["güller", "guller"], hint: "gül + ler", why: "gül → güller (ü بياخد -ler)." }
    ],
    harder: [
      { id: "ta1-2-h1", type: "mcq", tag: "lar", q: "أي جمع صح؟", options: ["köpeklar", "köpekler", "köpeklor", "köpekelar"], answer: 1, why: "köpek آخره e → -ler: köpekler." },
      { id: "ta1-2-h2", type: "mcq", tag: "sen", q: "إيه اللي بيتغير لما تكلّم مديرك؟", options: ["الضمير واللاحقة بس", "ترتيب الجملة", "الفعل بييجي في الأول", "مفيش أي حاجة"], answer: 0, why: "الترتيب واحد؛ اللي بيتغير الضمير واللاحقة (sen → siz، -ın → -ınız)." },
      { id: "ta1-2-h3", type: "write", tag: "tanışma", q: "اكتب «أنا من مصر» (Ben Mısır…)", accept: ["ben mısırlıyım", "mısırlıyım", "ben misirliyim", "misirliyim"], hint: "Mısır + lı + yım", why: "Ben Mısırlıyım." }
    ]
  });

  L.push({
    id: "ta1-3", level: "A1", title: "الهارموني الصوتي: قلب التركي", sub: "a / e — ı / i / u / ü", minutes: 14, basics: true,
    goals: ["تعرف ليه اللواحق بتتغير شكلها", "تختار شكل اللاحقة الصح لوحدك", "تفهم إن ده مش شذوذ بل قاعدة واحدة"],
    sections: [
      { h: "القاعدة الكبيرة", p: "التركي بيرتّب الحروف: لو آخر حرف علة في الكلمة من مجموعة، اللاحقة بتيجي من نفس المجموعة. المجموعة الأولى (a, ı, o, u) خشنى، والتانية (e, i, ö, ü) رقيقة. القاعدة دي اسمها <b>ünlü uyumu</b>، ولو ظبطتها، ٨٠٪ من اللواحق هتتظبط لوحدها." },
      { h: "الهارموني الثنائي", p: "لما اللاحقة ليها شكلين بس: آخر حرف <b>a, ı, o, u</b> → <b>a</b>، وآخر حرف <b>e, i, ö, ü</b> → <b>e</b>. مثال الجمع: <b>kitap → kitaplar</b>، <b>ev → evler</b>. ومثال المكان: <b>Ankara → Ankara'da</b>، <b>İzmir → İzmir'de</b>." },
      { h: "الهارموني الرباعي", p: "لما اللاحقة ليها أربع أشكال: بعد <b>a, ı</b> → <b>ı</b>، بعد <b>e, i</b> → <b>i</b>، بعد <b>o, u</b> → <b>u</b>، بعد <b>ö, ü</b> → <b>ü</b>. ده في المفعول والملكية: <b>kitabı</b>، <b>evi</b>، <b>okulu</b>، <b>gülü</b>." },
      { h: "الحروف اللي مش بتأثر", p: "الحروف الساكنة مبتحدّدش حاجة، والقاعدة بتبص على آخر حرف علة قبلها. ولو الكلمة كلها سواكن أو جاية من لغة تانية، القاعدة بتميل للرقيق: <b>gol → golü</b>، <b>film → filmi</b>." },
      { h: "تمرين الذن", p: "خد أي كلمة وحدّد آخر حرف علة، وبعدها اختار شكل اللاحقة من الجدول. الجدول ده هو نفس اللي بيتكرر في كل درس جاي، فمش محتاج تحفظه كقايمة: محتاج تحفظ المجموعتين بس.", list: ["a, ı, o, u → ı / a / u", "e, i, ö, ü → i / e / ü", "الحرف الساكن مش بيفرق"] }
    ],
    examples: [
      { en: "Kitaplar masada.", ar: "الكتب على الترابيزة." },
      { en: "Evler çok güzel.", ar: "البيوت جميلة جدًا." },
      { en: "Ankara'da oturuyorum.", ar: "أنا ساكن في أنقرة." },
      { en: "İzmir'de çalışıyorum.", ar: "بشتغل في إزمير." },
      { en: "Gözlerim yorgun.", ar: "عيني تعبانة." },
      { en: "Okulu gördüm.", ar: "شفت المدرسة." }
    ],
    simple: [
      { tag: "iki", title: "الهارموني الثنائي", text: "a, ı, o, u → a / e, i, ö, ü → e. (lar / ler، da / de)" },
      { tag: "dört", title: "الهارموني الرباعي", text: "a, ı → ı / e, i → i / o, u → u / ö, ü → ü." }
    ],
    exercises: [
      { id: "ta1-3-e1", type: "mcq", tag: "iki", q: "«okul» (مدرسة) + الجمع:", options: ["okullar", "okuller", "okullär", "okullor"], answer: 0, why: "آخر حرف u → lar: okullar." },
      { id: "ta1-3-e2", type: "mcq", tag: "iki", q: "«şehir» + الجمع:", options: ["şehirlar", "şehirler", "şehirlär", "şehirlor"], answer: 1, why: "آخر حرف i → ler: şehirler." },
      { id: "ta1-3-e3", type: "mcq", tag: "dört", q: "«gül» + المفعول (-i):", options: ["gülı", "güli", "gülü", "gülu"], answer: 2, why: "آخر حرف ü → ü: gülü." },
      { id: "ta1-3-e4", type: "mcq", tag: "dört", q: "«kitap» + المفعول:", options: ["kitapı", "kitabı", "kitapi", "kitabu"], answer: 1, why: "kitap → yumuşama (p→b) + ı = kitabı." },
      { id: "ta1-3-e5", type: "mcq", tag: "iki", q: "«köy» (قرية) + المكان (-de):", options: ["köyde", "köyda", "köyte", "köyta"], answer: 0, why: "آخر حرف ö → e: köyde." },
      { id: "ta1-3-e6", type: "mcq", tag: "kural", q: "ليه بنقول «evler» مش «evlar»؟", options: ["عشان ev مؤنث", "عشان آخر حرف علة e", "عشان ev قصيرة", "مفيش سبب، دي شذوذ"], answer: 1, why: "آخر حرف e → المجموعة الرقيقة → -ler." },
      { id: "ta1-3-w1", type: "write", tag: "iki", q: "اكتب جمع «masa» (ترابيزة)", accept: ["masalar"], hint: "آخر حرف a", why: "masalar." },
      { id: "ta1-3-w2", type: "write", tag: "dört", q: "اكتب «البيت» بالمفعول (ev + i)", accept: ["evi"], hint: "آخر حرف i", why: "evi = البيت (مفعول)." },
      { id: "ta1-3-w3", type: "write", tag: "iki", q: "اكتب «في أنقرة» (Ankara + da/de)", accept: ["ankara'da", "ankarada", "ankara da"], hint: "آخر حرف a", why: "Ankara'da." }
    ],
    harder: [
      { id: "ta1-3-h1", type: "mcq", tag: "dört", q: "أي واحدة شكلها غلط؟", options: ["gözü", "evi", "kitabı", "okulı"], answer: 3, why: "okul آخره u → okulu مش okulı." },
      { id: "ta1-3-h2", type: "mcq", tag: "kural", q: "كلمة «gol» (هدف) + المفعول:", options: ["golu", "golı", "golü", "göli"], answer: 0, why: "آخر حرف o → u، فالمفعول golu." },
      { id: "ta1-3-h3", type: "write", tag: "dört", q: "اكتب «في إزمير» (İzmir + da/de)", accept: ["izmir'de", "izmirde", "izmir de"], hint: "آخر حرف i", why: "İzmir'de." }
    ]
  });

  L.push({
    id: "ta1-4", level: "A1", title: "الحالة المكانية: de / da و var / yok", sub: "evde — okulda — var — yok", minutes: 12, basics: true,
    goals: ["تقول إنك فين", "تفرّق بين var و yok", "تعرف إمتى اللاحقة تبقى -te / -ta"],
    sections: [
      { h: "الحالة المكانية", p: "عشان تقول «في» مكان، بتضيف لاحقة للكلمة: <b>ev → evde</b> (في البيت)، <b>okul → okulda</b> (في المدرسة)، <b>İzmir → İzmir'de</b>. الشكل بيتحدد بالهارموني: <b>-de</b> بعد e, i, ö, ü و <b>-da</b> بعد a, ı, o, u." },
      { h: "لما الحرف يبقى -te / -ta", p: "لو الكلمة آخرة حرف ساكن مهموس (p, ç, t, k, f, h, s, ş)، الـ d بتبقى t: <b>kitap → kitapta</b>، <b>ağaç → ağaçta</b>، <b>sokak → sokakta</b>، <b>Ayşe → Ayşe'de</b> (آخرها حرف علة، فبتفضل d)." },
      { h: "var و yok", p: "<b>var</b> = فيه/موجود، <b>yok</b> = مفيش. <b>Masada kitap var</b> = على الترابيزة كتاب. <b>Param yok</b> = معايا فلوس؟ لأ، مفيش فلوس. الاتنين بيقفوا في آخر الجملة، والفعل مش محتاج «يكون»." },
      { h: "السؤال", p: "أداة السؤال <b>mı / mi / mu / mü</b> بتتكتب منفصلة وبتاخد الهارموني: <b>Evde misin?</b> (إنت في البيت؟)، <b>Kitap masada mı?</b> (الكتاب على الترابيزة؟)." },
      { h: "نفي الاسم", p: "لو عايز تنفي اسم من غير var/yok، بتستخدم <b>değil</b>: <b>Bu kitap yeni değil</b> = الكتاب ده مش جديد. و <b>değil</b> كمان بتاخد اللواحق: <b>Öğretmen değilim</b> = أنا مش مدرس." }
    ],
    examples: [
      { en: "Annem evde.", ar: "أمي في البيت." },
      { en: "Kitap masada mı?", ar: "الكتاب على الترابيزة؟" },
      { en: "Okulda çok öğrenci var.", ar: "في المدرسة طلبة كتير." },
      { en: "Buzdolabında süt yok.", ar: "مفيش لبن في التلاجة." },
      { en: "Ben bugün işte değilim.", ar: "أنا النهاردة مش في الشغل." },
      { en: "Sokakta kimse yok.", ar: "مفيش حد في الشارع." }
    ],
    simple: [
      { tag: "de", title: "-de / -da في سطر", text: "e, i, ö, ü → de. a, ı, o, u → da. وبعد ساكن مهموس → te / ta." },
      { tag: "var", title: "var / yok / değil", text: "var = فيه، yok = مفيش، değil = مش (للاسم)." }
    ],
    exercises: [
      { id: "ta1-4-e1", type: "mcq", tag: "de", q: "«في المدرسة» (okul):", options: ["okulde", "okulda", "okulte", "okulta"], answer: 1, why: "آخر حرف u → da: okulda." },
      { id: "ta1-4-e2", type: "mcq", tag: "de", q: "«في الكتاب» (kitap):", options: ["kitapde", "kitapta", "kitabda", "kitapte"], answer: 1, why: "p ساكن مهموس → ta: kitapta." },
      { id: "ta1-4-e3", type: "mcq", tag: "var", q: "«معايا فلوس» إزاي؟", options: ["Param var", "Param yok", "Para benim", "Ben para"], answer: 0, why: "para + m (بتاعي) + var = Param var." },
      { id: "ta1-4-e4", type: "mcq", tag: "var", q: "«مفيش لبن» إزاي؟", options: ["Süt var", "Süt yok", "Süt değil var", "Yok süt var"], answer: 1, why: "yok = مفيش." },
      { id: "ta1-4-e5", type: "mcq", tag: "soru", q: "«إنت في البيت؟» إزاي؟", options: ["Evde misin?", "Evde var mı?", "Evde değil misin?", "Ev mi sende?"], answer: 0, why: "الحالة المكانية + mi + الضمير: Evde misin?" },
      { id: "ta1-4-e6", type: "mcq", tag: "degil", q: "«أنا مش مدرس» إزاي؟", options: ["Ben öğretmen yok", "Ben öğretmen değilim", "Ben değil öğretmen", "Öğretmen ben değil"], answer: 1, why: "değil + yım = değilim." },
      { id: "ta1-4-w1", type: "write", tag: "de", q: "اكتب «في البيت» (ev)", accept: ["evde"], hint: "ev + de", why: "evde." },
      { id: "ta1-4-w2", type: "write", tag: "de", q: "اكتب «في السوق» (pazar)", accept: ["pazarda"], hint: "آخر حرف a", why: "pazarda." },
      { id: "ta1-4-w3", type: "write", tag: "var", q: "اكتب «فيه مية» (su + var)", accept: ["su var"], hint: "كلمتين", why: "Su var." }
    ],
    harder: [
      { id: "ta1-4-h1", type: "mcq", tag: "de", q: "أي واحدة صح؟", options: ["ağaçde", "ağaçta", "ağaçda", "ağaçte"], answer: 1, why: "ç مهموس → ta: ağaçta." },
      { id: "ta1-4-h2", type: "mcq", tag: "soru", q: "«الكتاب على الترابيزة؟» إزاي؟", options: ["Kitap masada mı?", "Kitap mı masada var?", "Masada kitap mı?", "Kitap masada var mı?"], answer: 0, why: "السؤال على المكان: Kitap masada mı?" },
      { id: "ta1-4-h3", type: "write", tag: "degil", q: "اكتب «مش هنا» (burada + değil)", accept: ["burada değil", "burada degil"], hint: "كلمتين", why: "Burada değil." }
    ]
  });

  L.push({
    id: "ta1-5", level: "A1", kind: "review", title: "مراجعة A1", sub: "الأصوات والهارموني والتحيات و var / yok", minutes: 15, basics: false,
    goals: ["تتأكد إن الأصوات والهارموني راسخين", "تكتشف نقطة ضعف واحدة", "تعدّي المراجعة عشان تفتح A2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الأصوات (ü و ö و ı و ş و ç و ğ)، التحيات و sen/siz و الجمع، الهارموني الصوتي، والحالة المكانية مع var/yok." },
      { h: "أكتر تلات غلطات", p: "الأولى: نسيان الهارموني واختيار لاحقة بالعادة. التانية: استخدام -de بعد حرف مهموس بدل -te. التالتة: نطق ı كأنها i.", list: ["kitapta مش kitapde", "kız مش kiz", "evler مش evlar"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ أو أكتر بتفتح A2، والأسئلة الغلط بترجعلك في صفحة المراجعة." }
    ],
    examples: [
      { en: "Günaydın, benim adım Nour.", ar: "صباح الخير، اسمي نور." },
      { en: "İstanbul'da çok ev var.", ar: "في إسطنبول بيوت كتير." },
      { en: "Çay içiyor musun?", ar: "بتشرب شاي؟" }
    ],
    simple: [
      { tag: "recap", title: "ملخص A1 في سطر", text: "ست حروف جديدة، هارموني ثنائي ورباعي، lar/ler، de/da/te/ta، و var / yok / değil." }
    ],
    exercises: [
      { id: "ta1-5-e1", type: "mcq", tag: "recap", q: "أي كلمة فيها صوت «ش»؟", options: ["çay", "şeker", "gül", "kız"], answer: 1, why: "şeker = سكر، والـ ş = ش." },
      { id: "ta1-5-e2", type: "mcq", tag: "recap", q: "جمع «köpek» إيه؟", options: ["köpeklar", "köpekler", "köpekeler", "köpekı"], answer: 1, why: "آخر حرف e → ler." },
      { id: "ta1-5-e3", type: "mcq", tag: "recap", q: "«في إسطنبول» إزاي؟", options: ["İstanbul'da", "İstanbul'de", "İstanbul'te", "İstanbul'a"], answer: 0, why: "آخر حرف u → da." },
      { id: "ta1-5-e4", type: "mcq", tag: "recap", q: "«مفيش وقت» إزاي؟", options: ["Zaman var", "Zaman yok", "Zaman değil var", "Yok zaman"], answer: 1, why: "yok = مفيش." },
      { id: "ta1-5-e5", type: "mcq", tag: "recap", q: "بتقول إيه للمدير؟", options: ["Sen nasılsın?", "Siz nasılsınız?", "O nasıl?", "Onlar nasıllar?"], answer: 1, why: "siz + -ınız." },
      { id: "ta1-5-e6", type: "mcq", tag: "recap", q: "أي حرف مش موجود في العربي؟", options: ["b", "ş", "k", "m"], answer: 1, why: "ş = ش (موجود في الشامي، مش في الفصحى)." },
      { id: "ta1-5-w1", type: "write", tag: "recap", q: "اكتب «شكرًا» بالتركي (teşekkürler)", accept: ["teşekkürler", "tesekkurler"], hint: "فيها ş و ü", why: "teşekkürler." },
      { id: "ta1-5-w2", type: "write", tag: "recap", q: "اكتب «في المدرسة» (okul)", accept: ["okulda"], hint: "آخر حرف u", why: "okulda." },
      { id: "ta1-5-w3", type: "write", tag: "recap", q: "اكتب جمع «çiçek» (زهرة)", accept: ["çiçekler", "cicekler"], hint: "آخر حرف e", why: "çiçekler." }
    ],
    harder: [
      { id: "ta1-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة؟", options: ["Evde kimse yok", "Kitap masada", "Ben öğretmen değilim", "Okulde çok öğrenci var"], answer: 3, why: "okul آخره u → okulda مش okulde." },
      { id: "ta1-5-h2", type: "mcq", tag: "recap", q: "«الكتب جديدة» إزاي؟", options: ["Kitaplar yeni", "Kitap yeni", "Kitaplar yeniler", "Yeni kitaplar var mı"], answer: 0, why: "الجمع + الصفة: Kitaplar yeni." },
      { id: "ta1-5-h3", type: "write", tag: "recap", q: "اكتب «في الكتاب» (kitap)", accept: ["kitapta"], hint: "p مهموس", why: "kitapta (p → t)." }
    ]
  });
})();
