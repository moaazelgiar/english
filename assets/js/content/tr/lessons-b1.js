/* لغة كل يوم — التركية، المستوى B1 (الكلام المترابط) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var TR = (RAW.tr = RAW.tr || {});
  var L = (TR.lessons = TR.lessons || []);

  L.push({
    id: "tb1-1", level: "B1", title: "الحالة الاتجاهية: e و den", sub: "eve — evden — okula — okuldan", minutes: 14, basics: false,
    goals: ["تقول «لـ/إلى» و«من»", "تعرف إمتى الحرف يبقى -te / -ten", "تستخدم الحالات مع الأفعال الصح"],
    sections: [
      { h: "الحالة الاتجاهية -e / -a", p: "عشان تقول «إلى» أو «لـ»، بتضيف <b>-e</b> بعد e, i, ö, ü و <b>-a</b> بعد a, ı, o, u: <b>ev → eve</b> (للبيت)، <b>okul → okula</b> (للمدرسة)، <b>İzmir → İzmir'e</b>. ولو الاسم منتهي بحرف علة، بتحط <b>-y-</b>: <b>araba → arabaya</b>." },
      { h: "الحالة «من» -den / -dan", p: "«من» = <b>-den</b> أو <b>-dan</b> حسب الهارموني: <b>evden</b> (من البيت)، <b>okuldan</b> (من المدرسة). وبعد حرف مهموس بتبقى <b>-ten / -tan</b>: <b>kitaptan</b>، <b>ağaçtan</b>." },
      { h: "أفعال بتحب -e", p: "فيه أفعال معناها بيقتضي «إلى»: <b>gitmek</b> (يروح)، <b>gelmek</b> (يجي لـ)، <b>bakmak</b> (يبص لـ)، <b>başlamak</b> (يبدأ)، <b>inanmak</b> (يصدّق في)، <b>benzemek</b> (يشبه). مثال: <b>Bu işe başladım</b> = بدأت الشغل ده." },
      { h: "أفعال بتحب -den", p: "وأفعال تانية بتحب «من»: <b>korkmak</b> (يخاف من)، <b>hoşlanmak</b> (يعجبه)، <b>ayrılmak</b> (يفارق)، <b>şikâyet etmek</b> (يشتكي من). مثال: <b>Köpeklerden korkuyorum</b> = بخاف من الكلاب." },
      { h: "مع الضمائر", p: "الضمائر ليها أشكال خاصة: <b>bana</b> (ليّا)، <b>sana</b> (ليك)، <b>ona</b> (ليه)، <b>bize</b>، <b>size</b>، <b>onlara</b>. و«منّي»: <b>benden</b>، <b>senden</b>، <b>ondan</b>. لاحظ <b>bana</b> مش «bene» — دي شاذة ومهمة." }
    ],
    examples: [
      { en: "Yarın okula gidiyorum.", ar: "بكرة رايح المدرسة." },
      { en: "İşten eve dönüyorum.", ar: "رجعت من الشغل للبيت." },
      { en: "Bu soruya bak.", ar: "بص على السؤال ده." },
      { en: "Köpeklerden korkmuyorum.", ar: "مش بخاف من الكلاب." },
      { en: "Bana bir iyilik yap.", ar: "اعمللي خدمة." },
      { en: "Trenden indik.", ar: "نزلنا من القطر." }
    ],
    simple: [
      { tag: "e", title: "-e / -a في سطر", text: "إلى: e, i, ö, ü → e. a, ı, o, u → a. (eve، okula)" },
      { tag: "den", title: "-den / -dan في سطر", text: "من: den / dan، وبعد مهموس ten / tan. (evden، kitaptan)" }
    ],
    exercises: [
      { id: "tb1-1-e1", type: "mcq", tag: "e", q: "«للمدرسة» (okul):", options: ["okule", "okula", "okulda", "okuldan"], answer: 1, why: "آخر حرف u → a: okula." },
      { id: "tb1-1-e2", type: "mcq", tag: "e", q: "«للبيت» (ev):", options: ["eva", "eve", "evde", "evden"], answer: 1, why: "آخر حرف e → e: eve." },
      { id: "tb1-1-e3", type: "mcq", tag: "den", q: "«من الكتاب» (kitap):", options: ["kitapden", "kitaptan", "kitabdan", "kitapten"], answer: 1, why: "p مهموس → tan: kitaptan." },
      { id: "tb1-1-e4", type: "mcq", tag: "e", q: "«للعربية» (araba):", options: ["arabae", "arabaya", "arabada", "arabadan"], answer: 1, why: "منتهية بحرف علة → y: arabaya." },
      { id: "tb1-1-e5", type: "mcq", tag: "fiil", q: "«بدأت الشغل» إزاي؟", options: ["İşe başladım", "İşi başladım", "İşte başladım", "İşten başladım"], answer: 0, why: "başlamak بياخد -e: işe başladım." },
      { id: "tb1-1-e6", type: "mcq", tag: "fiil", q: "«بخاف من الكلاب» إزاي؟", options: ["Köpeklere korkuyorum", "Köpekleri korkuyorum", "Köpeklerden korkuyorum", "Köpeklerde korkuyorum"], answer: 2, why: "korkmak بياخد -den: köpeklerden korkuyorum." },
      { id: "tb1-1-w1", type: "write", tag: "e", q: "اكتب «للبيت» (ev)", accept: ["eve"], hint: "ev + e", why: "eve." },
      { id: "tb1-1-w2", type: "write", tag: "den", q: "اكتب «من المدرسة» (okul)", accept: ["okuldan"], hint: "okul + dan", why: "okuldan." },
      { id: "tb1-1-w3", type: "write", tag: "e", q: "اكتب «ليّا» (الضمير ben في حالة -e)", accept: ["bana"], hint: "شاذة", why: "bana (مش bene)." }
    ],
    harder: [
      { id: "tb1-1-h1", type: "mcq", tag: "e", q: "أي شكل صح للحالة الاتجاهية؟", options: ["ağaça", "ağaca", "ağaçta", "ağaçtan"], answer: 1, why: "ç → c قبل حرف العلة: ağaca." },
      { id: "tb1-1-h2", type: "mcq", tag: "den", q: "«من إسطنبول» إزاي؟", options: ["İstanbul'den", "İstanbul'dan", "İstanbul'ten", "İstanbul'da"], answer: 1, why: "آخر حرف u → dan: İstanbul'dan." },
      { id: "tb1-1-h3", type: "write", tag: "fiil", q: "اكتب «بص على الترابيزة» (masa + bak)", accept: ["masaya bak"], hint: "masaya", why: "Masaya bak." }
    ]
  });

  L.push({
    id: "tb1-2", level: "B1", title: "المستقبل: acak / ecek", sub: "gideceğim — gelecek — yapacak mı?", minutes: 13, basics: false,
    goals: ["تتكلم عن حاجة هتحصل بكرة", "تفرّق بين -acak و -yor", "تعرف إمتى الكاف تبقى ğ"],
    sections: [
      { h: "الشكل", p: "المستقبل لاحقته <b>-acak / -ecek</b> حسب الهارموني الثنائي، وبعدها لاحقة الضمير: <b>gid-eceğ-im</b> (هرح)، <b>gel-ecek</b> (هيجي)، <b>yap-acak-sın</b> (هتعمل)، <b>oku-yacağız</b> (هنقرا)." },
      { h: "ليه بتبقى ğ؟", p: "لما تلحق بيها لاحقة بتبدأ بحرف علة، الـ k بتبقى <b>ğ</b>: <b>gideceğim</b>، <b>yapacağız</b>، <b>geleceğim</b>. أما لو وقفت على <b>-acak</b> لوحدها، بتفضل k: <b>gelecek</b>، <b>yapacak</b>." },
      { h: "الفرق عن -yor", p: "<b>-yor</b> للحاجة الجارية دلوقتي أو المتفق عليها القريبة، و <b>-acak</b> للنية والقرار عن المستقبل: <b>Yarın gideceğim</b> (هرح بكرة، قرار)، <b>Şimdi gidiyorum</b> (أنا ماشي دلوقتي)." },
      { h: "النفي والسؤال", p: "النفي بـ <b>-ma / -me</b>: <b>gitmeyeceğim</b> (مش هرح)، <b>gelmeyecek</b> (مش هيجي). والسؤال: <b>Gidecek misin?</b>، <b>Gelecek mi?</b>" },
      { h: "التعبيرات", p: "مع <b>belki</b> (يمكن) و <b>herhalde</b> (على الأغلب) و <b>kesinlikle</b> (أكيد) بيتقالوا مع المستقبل كتير: <b>Belki yarın geleceğim</b>. وكلمة <b>-acak</b> لوحدها بتستخدم كصفة: <b>gelecek hafta</b> = الأسبوع الجاي." }
    ],
    examples: [
      { en: "Yarın erken kalkacağım.", ar: "بكرة هصحى بدري." },
      { en: "Haftaya İzmir'e gideceğiz.", ar: "الأسبوع الجاي هنروح إزمير." },
      { en: "Bu işi bitirecek misin?", ar: "هتخلص الشغل ده؟" },
      { en: "Sana yardım etmeyeceğim.", ar: "مش هساعدك." },
      { en: "Gelecek yıl Türkçe öğreneceğim.", ar: "السنة الجاية هتعلم تركي." },
      { en: "Toplantı saat üçte başlayacak.", ar: "الاجتماع هيبدأ الساعة تلاتة." }
    ],
    simple: [
      { tag: "acak", title: "المستقبل في سطر", text: "الجذر + acak/ecek + الضمير. قبل لاحقة بحرف علة → k تبقى ğ." },
      { tag: "fark", title: "-yor ولا -acak؟", text: "-yor لدلوقتي، -acak لقرار عن المستقبل." }
    ],
    exercises: [
      { id: "tb1-2-e1", type: "mcq", tag: "acak", q: "«هرح» مع ben (git-):", options: ["gideceğim", "gidiceğim", "gidecek", "gidiyorum"], answer: 0, why: "git + ecek + im → gideceğim." },
      { id: "tb1-2-e2", type: "mcq", tag: "acak", q: "«هيجي» مع o (gel-):", options: ["geleceğim", "gelecek", "geliyor", "geldi"], answer: 1, why: "o → بدون لاحقة ضمير: gelecek." },
      { id: "tb1-2-e3", type: "mcq", tag: "acak", q: "«هنقرا» مع biz (oku-):", options: ["okuyacağız", "okuyoruz", "okuduk", "okuyacağım"], answer: 0, why: "oku + y + acak + ız = okuyacağız." },
      { id: "tb1-2-e4", type: "mcq", tag: "olumsuz", q: "«مش هرح» إزاي؟", options: ["gitmeyeceğim", "gitmiyorum", "gitmedim", "gitmem"], answer: 0, why: "النفي me + yecek: gitmeyeceğim." },
      { id: "tb1-2-e5", type: "mcq", tag: "soru", q: "«هتيجي؟» (sen):", options: ["Gelecek mi?", "Gelecek misin?", "Geliyor musun?", "Geldin mi?"], answer: 1, why: "sen + -sin: Gelecek misin?" },
      { id: "tb1-2-e6", type: "mcq", tag: "acak", q: "«هيعملوا» (yap- + onlar):", options: ["yapacaklar", "yapıyorlar", "yaptılar", "yapacak"], answer: 0, why: "yap + acak + lar = yapacaklar." },
      { id: "tb1-2-w1", type: "write", tag: "acak", q: "اكتب «هشرب» مع ben (iç-)", accept: ["içeceğim", "icecegim"], hint: "iç + ecek + im", why: "içeceğim." },
      { id: "tb1-2-w2", type: "write", tag: "acak", q: "اكتب «هيبدأ» (başla-)", accept: ["başlayacak", "baslayacak"], hint: "başla + y + acak", why: "başlayacak." },
      { id: "tb1-2-w3", type: "write", tag: "olumsuz", q: "اكتب «مش هيجي» (gel-)", accept: ["gelmeyecek"], hint: "gel + me + yecek", why: "gelmeyecek." }
    ],
    harder: [
      { id: "tb1-2-h1", type: "mcq", tag: "acak", q: "أي شكل غلط في المستقبل؟", options: ["gideceğim", "yapacak", "geleceğiz", "gidecekım"], answer: 3, why: "اللاحقة im مش ım بعد ecek: gideceğim." },
      { id: "tb1-2-h2", type: "mcq", tag: "acak", q: "«الاجتماع هيتأجل» إزاي؟", options: ["Toplantı ertelenecek", "Toplantı erteliyor", "Toplantı ertelendi", "Toplantı erteler"], answer: 0, why: "المستقبل المجهول: ertelenecek." },
      { id: "tb1-2-h3", type: "write", tag: "acak", q: "اكتب «هنتقابل» مع biz (görüş-)", accept: ["görüşeceğiz", "gorusecegiz"], hint: "görüş + ecek + iz", why: "görüşeceğiz." }
    ]
  });

  L.push({
    id: "tb1-3", level: "B1", title: "الكلام المنقول: mış و dır", sub: "gitmiş — gelmiş — öyleymiş", minutes: 14, basics: false,
    goals: ["تحكي حاجة سمعتها مش شفتها", "تفرّق بين -dı و -mış", "تستخدم -dır للاستنتاج"],
    sections: [
      { h: "إيه هو -mış؟", p: "لاحقة <b>-mış / -miş / -muş / -müş</b> بتقول: أنا ماشفتش الحاجة بنفسي، سمعتها أو استنتجتها. <b>Ali gelmiş</b> = علي جاء (حسب ما سمعت). أما <b>Ali geldi</b> = علي جاء (شفتها بعيني)." },
      { h: "الاستنتاج", p: "لو شفت أثر الحاجة، بتستخدم -mış: <b>Yağmur yağmış</b> = المطر نزل (الأرض مبلولة). <b>Çok yorulmuşsun</b> = إنت تعبان جدًا (شكلك بيقول كده)." },
      { h: "-dır", p: "<b>-dır / -dir / -dur / -dür</b> بضيف تأكيد أو استنتاج قوي: <b>Hava soğuktur</b> = الجو ساقع أكيد. وفي الكلام الرسمي والمكتوب بتظهر كتير: <b>Bu kitap çok faydalıdır</b>." },
      { h: "الحكايات", p: "في الحكايات الشعبية التركية كلها مبنية على -mış: <b>Bir varmış, bir yokmuş</b> = كان يا ما كان. ولما تحكي قصة سمعتها، -mış هي الزمن الطبيعي." },
      { h: "-ki", p: "لاحقة <b>-ki</b> بتحوّل الظرف لصفة أو ملكية: <b>bugünkü</b> (بتاع النهاردة)، <b>dünkü</b> (بتاع امبارح)، <b>benimki</b> (بتاعي)، <b>seninki</b> (بتاعك)." }
    ],
    examples: [
      { en: "Ali henüz gelmemiş.", ar: "علي لسه ماجاش (حسب ما سمعت)." },
      { en: "Dışarıda kar yağmış.", ar: "التلج نزل برة (شفت الأرض)." },
      { en: "Bu yemek çok güzelmiş.", ar: "الأكل ده حلو جدًا (أول مرة أدوقه)." },
      { en: "Otobüs kalkmış.", ar: "الأتوبيس مشي (وصلت متأخر)." },
      { en: "Yarın hava güzel olacakmış.", ar: "بكرة الجو هيبقى حلو (حسب التوقعات)." },
      { en: "Bu, benimki değil.", ar: "ده مش بتاعي." }
    ],
    simple: [
      { tag: "mis", title: "-mış في سطر", text: "سمعت أو استنتجت → -mış. شفت بعينك → -dı." },
      { tag: "dir", title: "-dır و -ki", text: "-dır = تأكيد/استنتاج. -ki = بتاع (benimki، bugünkü)." }
    ],
    exercises: [
      { id: "tb1-3-e1", type: "mcq", tag: "mis", q: "«علي جاء (سمعت)» إزاي؟", options: ["Ali geldi", "Ali gelmiş", "Ali geliyor", "Ali gelecek"], answer: 1, why: "الكلام المنقول: gelmiş." },
      { id: "tb1-3-e2", type: "mcq", tag: "mis", q: "شفت الأرض مبلولة. تقول إيه؟", options: ["Yağmur yağdı", "Yağmur yağıyor", "Yağmur yağmış", "Yağmur yağacak"], answer: 2, why: "استنتاج من الأثر: yağmış." },
      { id: "tb1-3-e3", type: "mcq", tag: "mis", q: "«إنت تعبان جدًا (شكلك)» إزاي؟", options: ["Çok yoruldun", "Çok yorulmuşsun", "Çok yoruluyorsun", "Çok yorulacaksın"], answer: 1, why: "استنتاج من الشكل: yorulmuşsun." },
      { id: "tb1-3-e4", type: "mcq", tag: "dir", q: "«الجو ساقع أكيد» إزاي؟", options: ["Hava soğuk", "Hava soğuktur", "Hava soğukmuş", "Hava soğuktu"], answer: 1, why: "-dır للتأكيد: soğuktur." },
      { id: "tb1-3-e5", type: "mcq", tag: "ki", q: "«بتاع النهاردة» إزاي؟", options: ["bugünkü", "bugünki", "bugün", "bugünler"], answer: 0, why: "bugün + kü = bugünkü." },
      { id: "tb1-3-e6", type: "mcq", tag: "ki", q: "«ده بتاعي» إزاي؟", options: ["Bu benim", "Bu benimki", "Bu ben", "Bu bana"], answer: 1, why: "benim + ki = benimki." },
      { id: "tb1-3-w1", type: "write", tag: "mis", q: "اكتب «جيت (سمعت)» مع ben (gel- + mış)", accept: ["gelmişim", "gelmisim"], hint: "gel + miş + im", why: "gelmişim." },
      { id: "tb1-3-w2", type: "write", tag: "ki", q: "اكتب «بتاع امبارح» (dün + ki)", accept: ["dünkü", "dunku"], hint: "dün + kü", why: "dünkü." },
      { id: "tb1-3-w3", type: "write", tag: "mis", q: "اكتب «الأتوبيس مشي (سمعت)» (otobüs + kalk-)", accept: ["otobüs kalkmış", "otobus kalkmis"], hint: "kalk + mış", why: "Otobüs kalkmış." }
    ],
    harder: [
      { id: "tb1-3-h1", type: "mcq", tag: "mis", q: "أي جملة معناها «سمعت إنه مسافر»؟", options: ["O gitti", "O gitmiş", "O gidiyor", "O gidecek"], answer: 1, why: "gitmiş = الكلام المنقول." },
      { id: "tb1-3-h2", type: "mcq", tag: "mis", q: "«كان يا ما كان» بالتركي:", options: ["Bir vardı, bir yoktu", "Bir varmış, bir yokmuş", "Bir var, bir yok", "Bir olacak, bir olmayacak"], answer: 1, why: "الصيغة الحكائية: Bir varmış, bir yokmuş." },
      { id: "tb1-3-h3", type: "write", tag: "ki", q: "اكتب «بتاعك» (senin + ki)", accept: ["seninki"], hint: "senin + ki", why: "seninki." }
    ]
  });

  L.push({
    id: "tb1-4", level: "B1", title: "لازم وممكن والأمر: malı و abil", sub: "gitmeliyim — gidebilirim — git!", minutes: 14, basics: false,
    goals: ["تقول «لازم» و«ممكن»", "تعطي أمر بأدب", "تفرّق بين -meli و -abil"],
    sections: [
      { h: "لازم: -malı / -meli", p: "اللاحقة <b>-malı / -meli</b> معناها «لازم»: <b>gitmeliyim</b> (لازم أروح)، <b>gelmelisin</b> (لازم تيجي)، <b>beklemeliyiz</b> (لازم نستنى). والهارموني ثنائي: a, ı, o, u → malı، و e, i, ö, ü → meli." },
      { h: "ممكن: -abil / -ebil", p: "اللاحقة <b>-abil / -ebil</b> معناها «يقدر» أو «ممكن»: <b>gidebilirim</b> (أقدر أروح)، <b>gelebilir</b> (ممكن يجي). والنفي بيغيّر الشكل: <b>gidemem</b> (مش أقدر أروح) — لاحظ إن النفي <b>-a / -e</b> بس." },
      { h: "الأمر", p: "أمر المخاطب هو الجذر لوحده: <b>git!</b> (روح)، <b>gel!</b> (تعالى)، <b>bak!</b> (بص). وللجمع <b>-in / -ın / -un / -ün</b>: <b>gelin</b>. وللرسمي <b>-iniz</b>: <b>geliniz</b>. والنفي <b>-ma / -me</b>: <b>gitme</b> (ماتروحش)." },
      { h: "الأدب", p: "الأمر المباشر ممكن يبان قاسي، فبيتلطف بطرق: <b>lütfen</b> (لو سمحت)، <b>rica ederim</b> (أرجوك)، أو بصيغة السؤال <b>-abilir misin?</b>: <b>Yardım edebilir misin?</b> = ممكن تساعدني؟" },
      { h: "الفرق", p: "<b>-malı</b> = التزام أو نصيحة قوية. <b>-abil</b> = إمكانية أو إذن. <b>Gitmelisin</b> = لازم تروح. <b>Gidebilirsin</b> = تقدر تروح. الفرق كبير في المعنى، وحرف واحد بيفرّق." }
    ],
    examples: [
      { en: "Doktora gitmelisin.", ar: "لازم تروح للدكتور." },
      { en: "Yarın erken kalkmalıyım.", ar: "لازم أصحى بدري بكرة." },
      { en: "Bu akşam gelebilir misin?", ar: "ممكن تيجي الليلة؟" },
      { en: "Bunu yapamam.", ar: "مش أقدر أعمل ده." },
      { en: "Lütfen kapıyı kapat.", ar: "لو سمحت اقفل الباب." },
      { en: "Biraz dinlenmeliyiz.", ar: "لازم نرتاح شوية." }
    ],
    simple: [
      { tag: "meli", title: "-malı / -meli", text: "لازم: gitmeliyim، gelmelisin. النفي: gitmemeliyim (لازم مروحش)." },
      { tag: "abil", title: "-abil / -ebil", text: "ممكن: gidebilirim. النفي: gidemem." }
    ],
    exercises: [
      { id: "tb1-4-e1", type: "mcq", tag: "meli", q: "«لازم أروح» إزاي؟", options: ["gitmeliyim", "gidebilirim", "gitmelisin", "gidiyorum"], answer: 0, why: "git + meli + yim." },
      { id: "tb1-4-e2", type: "mcq", tag: "meli", q: "«لازم تيجي» (sen):", options: ["gelmeliyim", "gelmelisin", "gelebilirsin", "gelmeliyiz"], answer: 1, why: "sen → gelmelisin." },
      { id: "tb1-4-e3", type: "mcq", tag: "abil", q: "«أقدر أروح» إزاي؟", options: ["gidebilirim", "gitmeliyim", "gidiyorum", "gideceğim"], answer: 0, why: "git + ebil + irim = gidebilirim." },
      { id: "tb1-4-e4", type: "mcq", tag: "abil", q: "«مش أقدر أروح» إزاي؟", options: ["gidemem", "gitmiyorum", "gitmeliyim", "gidemiyorum"], answer: 0, why: "النفي -a + m: gidemem (أو gidemiyorum للحاضر)." },
      { id: "tb1-4-e5", type: "mcq", tag: "emir", q: "«روح!» إزاي؟", options: ["git", "gidin", "gitmek", "gitti"], answer: 0, why: "أمر المخاطب = الجذر: git!" },
      { id: "tb1-4-e6", type: "mcq", tag: "emir", q: "«ماتروحش» إزاي؟", options: ["gitme", "gitmem", "gitmiyor", "gitmeyecek"], answer: 0, why: "نفي الأمر: gitme." },
      { id: "tb1-4-w1", type: "write", tag: "meli", q: "اكتب «لازم نستنى» (bekle- + -meli + biz)", accept: ["beklemeliyiz"], hint: "bekle + meli + yiz", why: "beklemeliyiz." },
      { id: "tb1-4-w2", type: "write", tag: "abil", q: "اكتب «ممكن يجي» (gel- + -ebil)", accept: ["gelebilir"], hint: "gel + ebil + ir", why: "gelebilir." },
      { id: "tb1-4-w3", type: "write", tag: "emir", q: "اكتب «تعالى» (gel — أمر)", accept: ["gel"], hint: "الجذر", why: "gel!" }
    ],
    harder: [
      { id: "tb1-4-h1", type: "mcq", tag: "meli", q: "«لازم ماتروحش» إزاي؟", options: ["gitmemelisin", "gitmelisin", "gidemezsin", "gitme"], answer: 0, why: "نفي الالتزام: gitmemelisin." },
      { id: "tb1-4-h2", type: "mcq", tag: "abil", q: "أي جملة فيها إذن؟", options: ["Gidebilirsin", "Gitmelisin", "Gidiyorsun", "Gittin"], answer: 0, why: "-abil = تقدر/مسموح." },
      { id: "tb1-4-h3", type: "write", tag: "abil", q: "اكتب «ممكن تساعدني؟» (yardım et + -ebil + misin)", accept: ["yardım edebilir misin", "yardim edebilir misin"], hint: "et → ed", why: "Yardım edebilir misin?" }
    ]
  });

  L.push({
    id: "tb1-5", level: "B1", kind: "review", title: "مراجعة B1", sub: "الحالات والمستقبل والمنقول والأمر", minutes: 15, basics: false,
    goals: ["تتأكد إن الحالات مش متلخبطة", "تفرّق بين -dı و -mış و -acak", "تعدّي المراجعة عشان تفتح B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الحالة الاتجاهية والانفصالية، المستقبل، -mış و -dır و -ki، و -malı / -abil / الأمر." },
      { h: "أكتر تلات غلطات", p: "الأولى: استخدام -e مكان -den مع أفعال زي korkmak. التانية: كتابة -acak من غير تحويل k لـ ğ قبل الضمير. التالتة: استخدام -dı في الكلام المنقول.", list: ["korkuyorum -den مع الكلاب", "gideceğim مش gidecekım", "gelmiş مش geldi في النقل"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ أو أكتر بتفتح B2، والأسئلة الغلط بترجعلك في صفحة المراجعة." }
    ],
    examples: [
      { en: "Yarın okula gideceğim, sonra eve döneceğim.", ar: "بكرة هرح المدرسة وبعدها هرجع البيت." },
      { en: "Ali gelmiş, ama ben görmedim.", ar: "علي جاء (سمعت)، بس أنا ماشفتوش." },
      { en: "Erken kalkmalısın.", ar: "لازم تصحى بدري." }
    ],
    simple: [
      { tag: "recap", title: "ملخص B1 في سطر", text: "-e للمكان اللي بتروحه، -den للي بتيجي منه، -acak للمستقبل، -mış للمنقول، -malı للازم." }
    ],
    exercises: [
      { id: "tb1-5-e1", type: "mcq", tag: "recap", q: "«رايح المدرسة» إزاي؟", options: ["Okula gidiyorum", "Okuldan gidiyorum", "Okulda gidiyorum", "Okulu gidiyorum"], answer: 0, why: "gitmek + -e: okula." },
      { id: "tb1-5-e2", type: "mcq", tag: "recap", q: "«راجع من الشغل» إزاي؟", options: ["İşe dönüyorum", "İşten dönüyorum", "İşte dönüyorum", "İşi dönüyorum"], answer: 1, why: "dönmek + -den: işten." },
      { id: "tb1-5-e3", type: "mcq", tag: "recap", q: "«هنتكلم بكرة» إزاي؟", options: ["Yarın konuşacağız", "Yarın konuşuyoruz", "Yarın konuştuk", "Yarın konuşmuşuz"], answer: 0, why: "المستقبل: konuşacağız." },
      { id: "tb1-5-e4", type: "mcq", tag: "recap", q: "«سمعت إنه تعبان» إزاي؟", options: ["Hasta olduğunu duydum", "Hasta oldu", "Hasta olacak", "Hasta oluyor"], answer: 0, why: "الكلام المنقول: olduğunu duydum." },
      { id: "tb1-5-e5", type: "mcq", tag: "recap", q: "«لازم تدرس» إزاي؟", options: ["Ders çalışmalısın", "Ders çalışabilirsin", "Ders çalışıyorsun", "Ders çalıştın"], answer: 0, why: "-malı: çalışmalısın." },
      { id: "tb1-5-e6", type: "mcq", tag: "recap", q: "«ممكن أساعدك» إزاي؟", options: ["Sana yardım edebilirim", "Sana yardım etmeliyim", "Sana yardım ediyorum", "Sana yardım ettim"], answer: 0, why: "-abil: edebilirim." },
      { id: "tb1-5-w1", type: "write", tag: "recap", q: "اكتب «للمدرسة» (okul)", accept: ["okula"], hint: "okul + a", why: "okula." },
      { id: "tb1-5-w2", type: "write", tag: "recap", q: "اكتب «هيقرا» (oku- + مستقبل + o)", accept: ["okuyacak"], hint: "oku + y + acak", why: "okuyacak." },
      { id: "tb1-5-w3", type: "write", tag: "recap", q: "اكتب «لازم أستنى» (bekle- + meli + ben)", accept: ["beklemeliyim"], hint: "bekle + meli + yim", why: "beklemeliyim." }
    ],
    harder: [
      { id: "tb1-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة في الحالة؟", options: ["Okula gidiyorum", "Köpeklerden korkuyorum", "Yarın gideceğim", "Kitaptan okuyorum var"], answer: 3, why: "«Kitaptan okuyorum var» ملهاش معنى؛ الصيغة الصح Kitap okuyorum." },
      { id: "tb1-5-h2", type: "mcq", tag: "recap", q: "«هو قال إنه جاي بكرة» إزاي؟", options: ["Yarın geleceğini söyledi", "Yarın geldi söyledi", "Yarın geliyor söyledi", "Yarın gelecek söyledi"], answer: 0, why: "الكلام غير المباشر: geleceğini söyledi." },
      { id: "tb1-5-h3", type: "write", tag: "recap", q: "اكتب «من إسطنبول» (İstanbul)", accept: ["istanbul'dan", "istanbuldan", "istanbul dan"], hint: "u → dan", why: "İstanbul'dan." }
    ]
  });
})();
