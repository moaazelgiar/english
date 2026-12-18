/* لغة كل يوم — التركية، المستوى B2 (التفكير والنقاش) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var TR = (RAW.tr = RAW.tr || {});
  var L = (TR.lessons = TR.lessons || []);

  L.push({
    id: "tb2-1", level: "B2", title: "الشرط: sa / se و ken", sub: "gelseydim — gelirken — olsa", minutes: 15, basics: false,
    goals: ["تبني شرط حقيقي وشرط مستحيل", "تحكي عن حاجة كنت بتعملها في نفس الوقت", "تعرف الفرق بين -sa و -saydı"],
    sections: [
      { h: "الشرط البسيط -sa / -se", p: "<b>gelirse</b> (لو جه)، <b>olursa</b> (لو حصل)، <b>istersen</b> (لو عايز). اللاحقة بتتصل بالماضي البسيط: <b>-sa / -se</b> + لاحقة الضمير: <b>-m, -n, -, -k, -nız, -lar</b>." },
      { h: "الشرط المستحيل -saydı", p: "لو الحاجة ماحصلتش وخيال: <b>gelseydim</b> (لو كنت جيت)، <b>olsaydı</b> (لو كان حصل). الشكل: <b>-sa + y + dı + ضمير</b>. والنتيجة بتيجي بـ <b>-acaktı / -ırdı</b>: <b>Gelseydim, görürdüm</b> = لو كنت جيت، كنت هشوفه." },
      { h: "الفرق", p: "<b>Gelirse</b> = لو جه (ممكن يحصل). <b>Gelseydi</b> = لو كان جه (ماحصلش). الأول حقيقي والتاني افتراضي في الماضي، والفرق بينهم حرف واحد بس، وبيغيّر المعنى كله." },
      { h: "-ken", p: "<b>-ken</b> معناها «بينما/وقت ما»: <b>gelirken</b> (وأنا جاي)، <b>çalışırken</b> (وأنا بشتغل)، <b>çocukken</b> (وأنا صغير). وبتتصل بالمضارع البسيط أو بالاسم." },
      { h: "صيغ شائعة", p: "فيه تعبيرات جاهزة بالشرط بتتقال كل يوم: <b>istersen</b> (لو عايز)، <b>mümkünse</b> (لو ممكن)، <b>gerekirse</b> (لو لزم)، <b>yoksa</b> (وإلا)، <b>olsun</b> (خلاص/ماشي)." }
    ],
    examples: [
      { en: "Yağmur yağarsa, dışarı çıkmayız.", ar: "لو نزل مطر، مش هنخرج." },
      { en: "Param olsaydı, araba alırdım.", ar: "لو كان معايا فلوس، كنت هشتري عربية." },
      { en: "Eve gelirken ekmek al.", ar: "وإنت جاي البيت هات عيش." },
      { en: "Çocukken burada oynardık.", ar: "وأنا صغير كنا بنلعب هنا." },
      { en: "İstersen birlikte gidelim.", ar: "لو عايز، نروح مع بعض." },
      { en: "Acele et, yoksa geç kalacağız.", ar: "استعجل، وإلا هنتأخر." }
    ],
    simple: [
      { tag: "sa", title: "-sa / -se", text: "لو (ممكن): gelirse، olursa، istersen." },
      { tag: "saydi", title: "-saydı", text: "لو (ماحصلش): gelseydim + görürdüm." }
    ],
    exercises: [
      { id: "tb2-1-e1", type: "mcq", tag: "sa", q: "«لو جه» إزاي؟", options: ["gelirse", "gelseydi", "geliyor", "geldi"], answer: 0, why: "الشرط الحقيقي: gelirse." },
      { id: "tb2-1-e2", type: "mcq", tag: "saydi", q: "«لو كنت جيت (ماحصلش)» إزاي؟", options: ["gelseydim", "gelirsem", "geldim", "geleceğim"], answer: 0, why: "الشرط المستحيل: gelseydim." },
      { id: "tb2-1-e3", type: "mcq", tag: "saydi", q: "«لو كان معايا فلوس، كنت اشتريت» — الجزء التاني:", options: ["alırdım", "alacağım", "aldım", "alıyorum"], answer: 0, why: "النتيجة: alırdım." },
      { id: "tb2-1-e4", type: "mcq", tag: "ken", q: "«وأنا جاي» إزاي؟", options: ["gelirken", "gelince", "geldikten sonra", "gelmeden önce"], answer: 0, why: "-ken: gelirken." },
      { id: "tb2-1-e5", type: "mcq", tag: "ken", q: "«وأنا صغير» إزاي؟", options: ["çocukken", "çocukta", "çocuklar", "çocukluk"], answer: 0, why: "çocuk + ken = çocukken." },
      { id: "tb2-1-e6", type: "mcq", tag: "sa", q: "«لو عايز» إزاي؟", options: ["istersen", "istiyorsun", "istedin", "isteyeceksin"], answer: 0, why: "ister + sen = istersen." },
      { id: "tb2-1-w1", type: "write", tag: "sa", q: "اكتب «لو حصل» (ol- + -ursa)", accept: ["olursa"], hint: "ol + ur + sa", why: "olursa." },
      { id: "tb2-1-w2", type: "write", tag: "saydi", q: "اكتب «لو كان جه (هو)» (gel- + -seydi)", accept: ["gelseydi"], hint: "gel + sey + di", why: "gelseydi." },
      { id: "tb2-1-w3", type: "write", tag: "ken", q: "اكتب «وأنا بشتغل» (çalış- + -ırken)", accept: ["çalışırken", "calisirken"], hint: "çalış + ır + ken", why: "çalışırken." }
    ],
    harder: [
      { id: "tb2-1-h1", type: "mcq", tag: "saydi", q: "«لو ماكنتش اتأخرت، كنا خلصنا» إزاي؟", options: ["Geç kalmasaydım, bitirirdik", "Geç kalmazsam, bitireceğiz", "Geç kaldım, bitirdik", "Geç kalırsam, bitiririz"], answer: 0, why: "شرط مستحيل + نتيجة: kalmasaydım … bitirirdik." },
      { id: "tb2-1-h2", type: "mcq", tag: "sa", q: "«ممكن لو سمحت» إزاي؟", options: ["Mümkünse", "Mümkün oldu", "Mümkün olacak", "Mümkün mü"], answer: 0, why: "mümkün + se = mümkünse." },
      { id: "tb2-1-h3", type: "write", tag: "sa", q: "اكتب «وإلا» (yoksa)", accept: ["yoksa"], hint: "yok + sa", why: "yoksa." }
    ]
  });

  L.push({
    id: "tb2-2", level: "B2", title: "الروابط: ınca و dığı için و madan önce", sub: "gelince — geldiği için — gelmeden önce — geldikten sonra", minutes: 15, basics: false,
    goals: ["توصل جملتين ببعض", "تفرّق بين «قبل» و«بعد» و«بمجرد»", "تحكي سبب ونتيجة"],
    sections: [
      { h: "-ınca / -ince", p: "معناها «بمجرد ما»: <b>gelince</b> (بمجرد ما جه)، <b>bitince</b> (لما يخلص)، <b>görünce</b> (أول ما شاف). اللاحقة بتاخد الهارموني الرباعي: ı / i / u / ü + nca / nce." },
      { h: "-madan önce و -dıktan sonra", p: "«قبل ما» = <b>-madan / -meden önce</b>: <b>gitmeden önce</b> (قبل ما أروح). «بعد ما» = <b>-dıktan / -dikten sonra</b>: <b>gittikten sonra</b> (بعد ما رحت). الاتنين بيلزقوا في الجذر." },
      { h: "-dığı için", p: "«عشان/بسبب إن»: <b>geldiği için</b> (عشان هو جه)، <b>hasta olduğu için</b> (عشان هو عيان). الشكل: <b>-dığ + ı</b> + <b>için</b>، والـ ı بيتغير حسب المالك." },
      { h: "-arak / -erek", p: "«عن طريق/بـ» للطريقة: <b>koşarak</b> (وهو بيجري)، <b>bakarak</b> (بالنظر)، <b>çalışarak</b> (بالمذاكرة). وبتحل محل «و» في الأفعال المتتابعة." },
      { h: "الترتيب في الجملة", p: "الفعل الموصول بييجي قبل الفعل الرئيسي، والتركي بيحب الجملة الطويلة: <b>Toplantı bitince hemen eve gittim</b> = أول ما الاجتماع خلص، رحت البيت على طول. لو الجملة طويلة، مفيش مشكلة: التركي بيستوعبها." }
    ],
    examples: [
      { en: "Okuldan çıkınca seni ararım.", ar: "أول ما أخرج من المدرسة هكلمك." },
      { en: "Gitmeden önce haber ver.", ar: "قبل ما تروح، خبّرني." },
      { en: "Yemek yedikten sonra çay içtik.", ar: "بعد ما أكلنا، شربنا شاي." },
      { en: "Hasta olduğu için gelmedi.", ar: "مجاش عشان هو عيان." },
      { en: "Koşarak otobüse yetişti.", ar: "لحق الأتوبيس وهو بيجري." },
      { en: "Konuşmadan önce düşün.", ar: "فكّر قبل ما تتكلم." }
    ],
    simple: [
      { tag: "inca", title: "-ınca", text: "أول ما: gelince، bitince، görünce." },
      { tag: "once", title: "قبل وبعد", text: "-madan önce (قبل)، -dıktan sonra (بعد)." }
    ],
    exercises: [
      { id: "tb2-2-e1", type: "mcq", tag: "inca", q: "«أول ما جه» إزاي؟", options: ["gelince", "gelmeden", "geldikten sonra", "gelirken"], answer: 0, why: "gel + ince = gelince." },
      { id: "tb2-2-e2", type: "mcq", tag: "once", q: "«قبل ما أروح» إزاي؟", options: ["gitmeden önce", "gittikten sonra", "gidince", "giderken"], answer: 0, why: "-meden önce = قبل ما." },
      { id: "tb2-2-e3", type: "mcq", tag: "once", q: "«بعد ما أكلنا» إزاي؟", options: ["yemeden önce", "yedikten sonra", "yerken", "yiyince"], answer: 1, why: "-dikten sonra = بعد ما." },
      { id: "tb2-2-e4", type: "mcq", tag: "icin", q: "«عشان هو عيان» إزاي؟", options: ["hasta olduğu için", "hasta olduğunu", "hasta olunca", "hasta olmadan"], answer: 0, why: "-dığı için = بسبب إنه." },
      { id: "tb2-2-e5", type: "mcq", tag: "arak", q: "«وهو بيجري» إزاي؟", options: ["koşarak", "koşunca", "koşmadan", "koştuktan sonra"], answer: 0, why: "-arak = بالجري/وهو بيجري." },
      { id: "tb2-2-e6", type: "mcq", tag: "inca", q: "«لما يخلص» إزاي؟", options: ["bitince", "bitmeden", "bittikten sonra", "biterken"], answer: 0, why: "bit + ince = bitince." },
      { id: "tb2-2-w1", type: "write", tag: "inca", q: "اكتب «أول ما شفت» (gör- + -ünce)", accept: ["görünce", "gorunce"], hint: "gör + ünce", why: "görünce." },
      { id: "tb2-2-w2", type: "write", tag: "arak", q: "اكتب «بالمذاكرة» (çalış- + -arak)", accept: ["çalışarak", "calisarak"], hint: "çalış + arak", why: "çalışarak." },
      { id: "tb2-2-w3", type: "write", tag: "once", q: "اكتب «قبل ما تيجي» (gel- + -meden önce)", accept: ["gelmeden önce", "gelmeden once"], hint: "gel + meden önce", why: "gelmeden önce." }
    ],
    harder: [
      { id: "tb2-2-h1", type: "mcq", tag: "icin", q: "«عشان الجو بارد، مخرجتش» إزاي؟", options: ["Hava soğuk olduğu için çıkmadım", "Hava soğuk olunca çıkmadım", "Hava soğuk olmadan çıkmadım", "Hava soğuk çıkınca"], answer: 0, why: "السبب: olduğu için." },
      { id: "tb2-2-h2", type: "mcq", tag: "once", q: "أي واحدة معناها «بعد ما خلصت الشغل»؟", options: ["İşi bitirdikten sonra", "İşi bitirmeden önce", "İşi bitirince", "İşi bitirirken"], answer: 0, why: "-dikten sonra = بعد ما." },
      { id: "tb2-2-h3", type: "write", tag: "inca", q: "اكتب «بعد ما رحت» (git- + -tikten sonra)", accept: ["gittikten sonra"], hint: "git + tikten sonra", why: "gittikten sonra." }
    ]
  });

  L.push({
    id: "tb2-3", level: "B2", title: "المبني للمجهول: il / in و dir", sub: "yapıldı — açıldı — söyleniyor", minutes: 14, basics: false,
    goals: ["تحكي عن حاجة من غير ما تقول مين عملها", "تعرف شكل المجهول في الأزمنة المختلفة", "تفهم الأخبار الرسمية"],
    sections: [
      { h: "الشكل", p: "المجهول بيتعمل بلاحقة على الجذر: <b>-il / -ıl / -ul / -ül</b>، ولو الجذر آخره حرف علة بيبقى <b>-n</b>: <b>yap → yapıldı</b> (اتعمل)، <b>aç → açıldı</b> (اتفتح)، <b>oku → okundu</b> (اتقرا)." },
      { h: "في الأزمنة", p: "المجهول بيلزق في الجذر وبعده الزمن: <b>yapılıyor</b> (بيتعمل)، <b>yapılacak</b> (هيتعمل)، <b>yapılmış</b> (اتعمل — سمعت)، <b>yapılmalı</b> (لازم يتعمل)." },
      { h: "مين اللي عملها؟", p: "لو عايز تقول مين، بتستخدم <b>tarafından</b>: <b>Bu kitap Ahmet tarafından yazıldı</b> = الكتاب ده اتكتب بواسطة أحمد. لكن الأصل في التركي إنك ماتقولش الفاعل، وده اللي بيخلي المجهول شائع في الأخبار." },
      { h: "-dir في الرسمي", p: "<b>-dir</b> بتدي طابع رسمي أو تأكيد: <b>Toplantı saat onda başlayacaktır</b> = الاجتماع هيبدأ الساعة عشرة (إعلان رسمي). في الكلام العادي بتتشال، ووجودها بيدي نبرة إعلان." },
      { h: "أفعال مابتاخدش مجهول", p: "الأفعال اللازمة (اللي ملهاش مفعول) مابتعملش مجهول عادي: <b>gitmek</b>، <b>gelmek</b>، <b>ölmek</b>. ولو احتجت، بتستخدم صيغ بديلة زي <b>gidilir</b> (بيتراح) أو <b>gelinir</b>." }
    ],
    examples: [
      { en: "Bu bina 1990'da yapıldı.", ar: "المبنى ده اتعمل سنة ١٩٩٠." },
      { en: "Dükkân dün açıldı.", ar: "الدكان اتفتح امبارح." },
      { en: "Türkçe Türkiye'de konuşuluyor.", ar: "التركي بيتكلموه في تركيا." },
      { en: "Yeni bir yol yapılacak.", ar: "هيتعمل طريق جديد." },
      { en: "Bu konu tartışılmalı.", ar: "الموضوع ده لازم يتناقش." },
      { en: "Kitap Ahmet tarafından yazıldı.", ar: "الكتاب اتكتب بواسطة أحمد." }
    ],
    simple: [
      { tag: "edilgen", title: "المجهول في سطر", text: "الجذر + il/ıl/ul/ül (أو n بعد حرف علة) + الزمن: yapıldı، okundu." },
      { tag: "dir", title: "-dir", text: "طابع رسمي/تأكيد: başlayacaktır." }
    ],
    exercises: [
      { id: "tb2-3-e1", type: "mcq", tag: "edilgen", q: "«اتعمل» (yap-):", options: ["yapıldı", "yaptı", "yapıyor", "yapacak"], answer: 0, why: "yap + ıl + dı = yapıldı." },
      { id: "tb2-3-e2", type: "mcq", tag: "edilgen", q: "«اتقرا» (oku-):", options: ["okundu", "okuldu", "okudu", "okunacak"], answer: 0, why: "بعد حرف علة → n: okundu." },
      { id: "tb2-3-e3", type: "mcq", tag: "edilgen", q: "«بيتكلم» (konuş-):", options: ["konuşuluyor", "konuşuyor", "konuşuldu", "konuşacak"], answer: 0, why: "konuş + ul + uyor = konuşuluyor." },
      { id: "tb2-3-e4", type: "mcq", tag: "edilgen", q: "«هيتفتح» (aç-):", options: ["açılacak", "açacak", "açıldı", "açılıyor"], answer: 0, why: "aç + ıl + acak = açılacak." },
      { id: "tb2-3-e5", type: "mcq", tag: "dir", q: "إعلان رسمي: «هيبدأ الساعة عشرة»:", options: ["Saat onda başlayacaktır", "Saat onda başlayacak", "Saat onda başladı", "Saat onda başlıyor"], answer: 0, why: "-tır بتدي طابع الإعلان الرسمي." },
      { id: "tb2-3-e6", type: "mcq", tag: "edilgen", q: "«اتكتب بواسطة أحمد» إزاي؟", options: ["Ahmet tarafından yazıldı", "Ahmet yazdı tarafından", "Ahmet'e yazıldı", "Ahmet ile yazıldı"], answer: 0, why: "tarafından = بواسطة." },
      { id: "tb2-3-w1", type: "write", tag: "edilgen", q: "اكتب «اتفتح» (aç-)", accept: ["açıldı", "acildi"], hint: "aç + ıl + dı", why: "açıldı." },
      { id: "tb2-3-w2", type: "write", tag: "edilgen", q: "اكتب «بيتعمل» (yap- + -ılıyor)", accept: ["yapılıyor", "yapiliyor"], hint: "yap + ıl + ıyor", why: "yapılıyor." },
      { id: "tb2-3-w3", type: "write", tag: "edilgen", q: "اكتب «لازم يتناقش» (tartış- + -ıl + -malı)", accept: ["tartışılmalı", "tartisilmali"], hint: "tartış + ıl + malı", why: "tartışılmalı." }
    ],
    harder: [
      { id: "tb2-3-h1", type: "mcq", tag: "edilgen", q: "أي واحدة مش مجهول؟", options: ["yazıldı", "yazdı", "yapıldı", "açıldı"], answer: 1, why: "yazdı = هو كتب (معلوم)." },
      { id: "tb2-3-h2", type: "mcq", tag: "edilgen", q: "«الاجتماع اتأجل» إزاي؟", options: ["Toplantı ertelendi", "Toplantı erteledi", "Toplantı erteliyor", "Toplantı ertelenecek"], answer: 0, why: "ertele + n + di = ertelendi." },
      { id: "tb2-3-h3", type: "write", tag: "edilgen", q: "اكتب «اتعمل (سمعت)» (yap- + -ıl + -mış)", accept: ["yapılmış", "yapilmis"], hint: "yap + ıl + mış", why: "yapılmış." }
    ]
  });

  L.push({
    id: "tb2-4", level: "B2", title: "الأسماء الفعلية: mak و ma و dık", sub: "gitmek — gitmeyi — gittiğim", minutes: 15, basics: false,
    goals: ["تحوّل الفعل لاسم", "تستخدم -dık للملكية", "تبني جمل فيها «اللي…»"],
    sections: [
      { h: "-mak / -mek", p: "المصدر: <b>gitmek</b> (الرواح)، <b>okumak</b> (القراية). بيتستخدم كاسم في الجملة: <b>Yüzmek güzel</b> = العوم حلو. وكمان في التعبيرات: <b>gitmek istiyorum</b> (عايز أروح)." },
      { h: "-ma / -me", p: "مصدر تاني بياخد اللواحق بسهولة: <b>gitmeyi seviyorum</b> (بحب الرواح)، <b>okumayı öğrendim</b> (اتعلمت القراية). الفرق إن -ma بتاخد حالة المفعول كتير." },
      { h: "-dık / -dik", p: "ده اللي بيبني «اللي أنا عملته»: <b>gittiğim yer</b> (المكان اللي رحته)، <b>okuduğum kitap</b> (الكتاب اللي قريته)، <b>söylediğin söz</b> (الكلمة اللي قلتها). الشكل: <b>-dığ + ضمير الملكية</b>." },
      { h: "-acak", p: "للمستقبل: <b>gideceğim yer</b> (المكان اللي هرحه)، <b>yapacağımız iş</b> (الشغل اللي هنعمله). لاحظ الـ k بتبقى ğ قبل اللاحقة، زي المستقبل." },
      { h: "الاستخدام في الكلام", p: "الصيغ دي بتخلي الكلام مضغوط: <b>Bildiğim kadarıyla gelmedi</b> = على حد علمي مجاش. <b>Söylediğine göre haklı</b> = على حسب كلامه، هو معاه حق. ودي صيغ بتتقال كل يوم." }
    ],
    examples: [
      { en: "Türkçe öğrenmek istiyorum.", ar: "عايز أتعلم تركي." },
      { en: "Yüzmeyi çok seviyorum.", ar: "بحب العوم جدًا." },
      { en: "Gittiğim yer çok güzeldi.", ar: "المكان اللي رحته كان جميل جدًا." },
      { en: "Okuduğun kitap benim.", ar: "الكتاب اللي قريته بتاعي." },
      { en: "Gideceğimiz gün belli oldu.", ar: "اليوم اللي هنروحه اتحدد." },
      { en: "Bildiğim kadarıyla gelmedi.", ar: "على حد علمي مجاش." }
    ],
    simple: [
      { tag: "mak", title: "-mak / -ma", text: "مصدر: gitmek (الرواح)، gitmeyi (الرواح كمفعول)." },
      { tag: "dik", title: "-dık", text: "اللي أنا عملته: gittiğim yer، okuduğun kitap." }
    ],
    exercises: [
      { id: "tb2-4-e1", type: "mcq", tag: "mak", q: "«عايز أروح» إزاي؟", options: ["Gitmek istiyorum", "Gidiyorum istiyorum", "Gittim istiyorum", "Gideceğim istiyorum"], answer: 0, why: "المصدر + istiyorum: gitmek istiyorum." },
      { id: "tb2-4-e2", type: "mcq", tag: "mak", q: "«بحب القراية» إزاي؟", options: ["Okumayı seviyorum", "Okumak seviyorum", "Okudum seviyorum", "Okuyorum seviyorum"], answer: 0, why: "sevmek بياخد المفعول: okumayı seviyorum." },
      { id: "tb2-4-e3", type: "mcq", tag: "dik", q: "«المكان اللي رحته» إزاي؟", options: ["gittiğim yer", "gidiyorum yer", "gitmek yer", "gideceğim yer"], answer: 0, why: "git + tiğ + im = gittiğim." },
      { id: "tb2-4-e4", type: "mcq", tag: "dik", q: "«الكتاب اللي قريته (إنت)» إزاي؟", options: ["okuduğun kitap", "okuduğum kitap", "okuduğu kitap", "okuyacağın kitap"], answer: 0, why: "sen → okuduğun." },
      { id: "tb2-4-e5", type: "mcq", tag: "dik", q: "«الكلام اللي قاله» إزاي؟", options: ["söylediği söz", "söylediğim söz", "söylediğin söz", "söyleyeceği söz"], answer: 0, why: "o → söylediği." },
      { id: "tb2-4-e6", type: "mcq", tag: "dik", q: "«على حد علمي» إزاي؟", options: ["Bildiğim kadarıyla", "Bildiğim gibi", "Bilmiyorum", "Bildiğim için"], answer: 0, why: "bildiğim kadarıyla = على حد علمي." },
      { id: "tb2-4-w1", type: "write", tag: "mak", q: "اكتب «القراية» كمصدر (oku-)", accept: ["okumak"], hint: "oku + mak", why: "okumak." },
      { id: "tb2-4-w2", type: "write", tag: "dik", q: "اكتب «اللي عملته أنا» (yap- + -dık + -ım)", accept: ["yaptığım", "yaptigim"], hint: "yap + tığ + ım", why: "yaptığım." },
      { id: "tb2-4-w3", type: "write", tag: "dik", q: "اكتب «اللي هنعمله» (yap- + -acak + -ımız)", accept: ["yapacağımız", "yapacagimiz"], hint: "yap + acağ + ımız", why: "yapacağımız." }
    ],
    harder: [
      { id: "tb2-4-h1", type: "mcq", tag: "dik", q: "«على حسب كلامه، هو معاه حق» إزاي؟", options: ["Söylediğine göre haklı", "Söylediği haklı", "Söylediğini göre haklı", "Söyleyince haklı"], answer: 0, why: "söylediğine göre = على حسب كلامه." },
      { id: "tb2-4-h2", type: "mcq", tag: "dik", q: "أي واحدة شكلها صح؟", options: ["gittiğim yer", "gittim yer", "gitdiğim yer", "gittiğimde yer"], answer: 0, why: "الاسم الفعلي: gittiğim yer." },
      { id: "tb2-4-h3", type: "write", tag: "dik", q: "اكتب «اللي قريته أنا» (oku- + -dık + -um)", accept: ["okuduğum", "okudugum"], hint: "oku + duğ + um", why: "okuduğum." }
    ]
  });

  L.push({
    id: "tb2-5", level: "B2", kind: "review", title: "مراجعة B2", sub: "الشرط والروابط والمجهول والأسماء الفعلية", minutes: 16, basics: false,
    goals: ["تتأكد إن الجمل الطويلة مش بتلخبطك", "تفرّق بين الشرط الحقيقي والمستحيل", "تخلّص B2 وتعرف مستواك"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الشرط -sa/-se و -ken، الروابط (-ınca، -madan önce، -dığı için، -arak)، المبني للمجهول، والأسماء الفعلية." },
      { h: "أكتر تلات غلطات", p: "الأولى: خلط -sa بالشرط المستحيل -saydı. التانية: نسيان تحويل k لـ ğ في الأسماء الفعلية. التالتة: استخدام معلوم في مكان مجهول في الأخبار.", list: ["gelseydim مش gelsem للشرط المستحيل", "gittiğim مش gittim yer", "yapıldı مش yaptı في الخبر"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ أو أكتر بتخلص B2، والأسئلة الغلط بترجعلك في صفحة المراجعة." }
    ],
    examples: [
      { en: "Toplantı bitince hemen eve gittim.", ar: "أول ما الاجتماع خلص، رحت البيت على طول." },
      { en: "Yeni bina gelecek yıl açılacak.", ar: "المبنى الجديد هيتفتح السنة الجاية." },
      { en: "Bildiğim kadarıyla karar verilmedi.", ar: "على حد علمي، القرار ماتاخدش." }
    ],
    simple: [
      { tag: "recap", title: "ملخص B2 في سطر", text: "-sa للشرط، -saydı للمستحيل، -ınca للوقت، -dığı için للسبب، -il للمجهول، -dık للاسم الفعلي." }
    ],
    exercises: [
      { id: "tb2-5-e1", type: "mcq", tag: "recap", q: "«لو نزل مطر، مش هنخرج» إزاي؟", options: ["Yağmur yağarsa çıkmayız", "Yağmur yağsaydı çıkmazdık", "Yağmur yağıyor çıkmayız", "Yağmur yağınca çıkmayız"], answer: 0, why: "شرط حقيقي: yağarsa." },
      { id: "tb2-5-e2", type: "mcq", tag: "recap", q: "«أول ما وصل، اتصل» إزاي؟", options: ["Gelince aradı", "Gelmeden önce aradı", "Geldikten sonra aradı", "Gelirken aradı"], answer: 0, why: "-ince = أول ما." },
      { id: "tb2-5-e3", type: "mcq", tag: "recap", q: "«البيت اتبنى سنة ٢٠٠٠» إزاي؟", options: ["Ev 2000'de yapıldı", "Ev 2000'de yaptı", "Ev 2000'de yapıyor", "Ev 2000'de yapacak"], answer: 0, why: "المجهول: yapıldı." },
      { id: "tb2-5-e4", type: "mcq", tag: "recap", q: "«الكتاب اللي قريته» إزاي؟", options: ["okuduğum kitap", "okumak kitap", "okuyorum kitap", "okudum kitap"], answer: 0, why: "الاسم الفعلي: okuduğum." },
      { id: "tb2-5-e5", type: "mcq", tag: "recap", q: "«عشان هو عيان، مجاش» إزاي؟", options: ["Hasta olduğu için gelmedi", "Hasta olunca gelmedi", "Hasta olmadan gelmedi", "Hasta olacak gelmedi"], answer: 0, why: "السبب: olduğu için." },
      { id: "tb2-5-e6", type: "mcq", tag: "recap", q: "«وأنا جاي، شفت صاحبي» إزاي؟", options: ["Gelirken arkadaşımı gördüm", "Gelince arkadaşımı gördüm", "Geldikten sonra arkadaşımı gördüm", "Gelmeden arkadaşımı gördüm"], answer: 0, why: "-ken = وأنا في الطريق." },
      { id: "tb2-5-w1", type: "write", tag: "recap", q: "اكتب «اتفتح (هو)» (aç- + -ıl + -dı)", accept: ["açıldı", "acildi"], hint: "aç + ıl + dı", why: "açıldı." },
      { id: "tb2-5-w2", type: "write", tag: "recap", q: "اكتب «أول ما أخرج» (çık- + -ınca)", accept: ["çıkınca", "cikinca"], hint: "çık + ınca", why: "çıkınca." },
      { id: "tb2-5-w3", type: "write", tag: "recap", q: "اكتب «اللي رحته» (git- + -dık + -ım)", accept: ["gittiğim", "gittigim"], hint: "git + tiğ + im", why: "gittiğim." }
    ],
    harder: [
      { id: "tb2-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة في التركيب؟", options: ["Gelince haber ver", "Param olsaydı alırdım", "Ev yapıldı", "Kitap okundu tarafından Ahmet"], answer: 3, why: "الترتيب الصح: Kitap Ahmet tarafından okundu." },
      { id: "tb2-5-h2", type: "mcq", tag: "recap", q: "«لو كان جاء بدري، كان لحق القطر» إزاي؟", options: ["Erken gelseydi trene yetişirdi", "Erken gelirse trene yetişir", "Erken gelince trene yetişti", "Erken gelmeden trene yetişti"], answer: 0, why: "شرط مستحيل + نتيجة: gelseydi … yetişirdi." },
      { id: "tb2-5-h3", type: "write", tag: "recap", q: "اكتب «بيتعمل» (yap- + -ıl + -ıyor)", accept: ["yapılıyor", "yapiliyor"], hint: "yap + ıl + ıyor", why: "yapılıyor." }
    ]
  });
})();
