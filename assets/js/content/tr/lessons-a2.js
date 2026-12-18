/* لغة كل يوم — التركية، المستوى A2 (الأساسيات اليومية) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var TR = (RAW.tr = RAW.tr || {});
  var L = (TR.lessons = TR.lessons || []);

  L.push({
    id: "ta2-1", level: "A2", title: "الماضي: dı / di / du / dü", sub: "gittim — geldi — okuduk", minutes: 14, basics: false,
    goals: ["تحكي حاجة حصلت في الماضي", "تختار شكل اللاحقة بالهارموني", "تعرف ليه -tı بعد حرف مهموس"],
    sections: [
      { h: "الشكل الأساسي", p: "الماضي في التركي لاحقة واحدة على الجذر: <b>-dı / -di / -du / -dü</b> حسب آخر حرف علة، وبعدها لاحقة الضمير: <b>ben -m</b>، <b>sen -n</b>، <b>o -</b>، <b>biz -k</b>، <b>siz -nız</b>، <b>onlar -lar</b>." },
      { h: "الأمثلة", p: "<b>gel-dim</b> (جيت)، <b>git-tim</b> (رحت)، <b>okudu-m</b> (قريت)، <b>gördü-m</b> (شفت). لاحظ إن الجذر مابيتغيرش، اللي بيتغير شكل اللاحقة بس." },
      { h: "ليه -tı و -ti؟", p: "لو الجذر آخره حرف ساكن مهموس (p, ç, t, k, f, h, s, ş)، الـ d بتبقى t: <b>git-ti</b>، <b>iç-ti</b>، <b>bak-tı</b>، <b>yap-tı</b>. القاعدة دي هي نفسها اللي في -de/-te، فهي مش جديدة عليك." },
      { h: "النفي", p: "النفي في الماضي بـ <b>-ma / -me</b> قبل اللاحقة: <b>gitmedim</b> (ماروحتش)، <b>gelmedin</b> (ماجيتش)، <b>okumadık</b> (مقرياناش). والـ -ma/-me بيفضل بعيد عن الهارموني الرباعي: بياخد a أو e بس." },
      { h: "السؤال", p: "<b>mi</b> بعد الفعل بالشكل المناسب: <b>Gittin mi?</b> (رحت؟)، <b>Geldiniz mi?</b> (جيتوا؟). والرد المختصر: <b>Evet, gittim</b> / <b>Hayır, gitmedim</b>." }
    ],
    examples: [
      { en: "Dün eve gittim.", ar: "امبارح رحت البيت." },
      { en: "Sabah kahvaltı yaptık.", ar: "عملنا فطار الصبح." },
      { en: "O kitabı okudun mu?", ar: "قريت الكتاب ده؟" },
      { en: "Sinemaya gitmedim.", ar: "ماروحتش السينما." },
      { en: "Çok güzel bir gün geçirdik.", ar: "قضينا يوم جميل جدًا." },
      { en: "Annem çay yaptı.", ar: "أمي عملت شاي." }
    ],
    simple: [
      { tag: "gecmis", title: "الماضي في سطر", text: "الجذر + dı/di/du/dü + الضمير. بعد حرف مهموس تبقى tı/ti/tu/tü." },
      { tag: "olumsuz", title: "النفي", text: "الجذر + ma/me + dı/di + الضمير: gitmedim." }
    ],
    exercises: [
      { id: "ta2-1-e1", type: "mcq", tag: "gecmis", q: "«رحت» مع ben:", options: ["gittim", "gittin", "gitti", "gittik"], answer: 0, why: "git + ti + m = gittim." },
      { id: "ta2-1-e2", type: "mcq", tag: "gecmis", q: "«شفت» مع ben (gör-):", options: ["gördüm", "gördün", "gördü", "gördük"], answer: 0, why: "gör + dü + m = gördüm." },
      { id: "ta2-1-e3", type: "mcq", tag: "gecmis", q: "«قريت» مع ben (oku-):", options: ["okudum", "okudun", "okudu", "okuduk"], answer: 0, why: "oku + du + m = okudum." },
      { id: "ta2-1-e4", type: "mcq", tag: "olumsuz", q: "«ماروحتش» إزاي؟", options: ["gitmedim", "gitmem", "gitmiyorum", "gitmeyeceğim"], answer: 0, why: "git + me + di + m = gitmedim." },
      { id: "ta2-1-e5", type: "mcq", tag: "soru", q: "«جيتوا؟» (siz):", options: ["Geldin mi?", "Geldiniz mi?", "Geldiler mi?", "Geldik mi?"], answer: 1, why: "siz → -niz: Geldiniz mi?" },
      { id: "ta2-1-e6", type: "mcq", tag: "gecmis", q: "«بصّ» في الماضي (bak-):", options: ["bakdı", "baktı", "bakti", "baktılar"], answer: 1, why: "k مهموس → tı: baktı." },
      { id: "ta2-1-w1", type: "write", tag: "gecmis", q: "اكتب «جيت» مع ben (gel-)", accept: ["geldim"], hint: "gel + di + m", why: "geldim." },
      { id: "ta2-1-w2", type: "write", tag: "gecmis", q: "اكتب «قرينا» مع biz (oku-)", accept: ["okuduk"], hint: "oku + du + k", why: "okuduk." },
      { id: "ta2-1-w3", type: "write", tag: "olumsuz", q: "اكتب «ماجيتش» (gel-)", accept: ["gelmedim"], hint: "gel + me + di + m", why: "gelmedim." }
    ],
    harder: [
      { id: "ta2-1-h1", type: "mcq", tag: "gecmis", q: "أي شكل غلط؟", options: ["yaptım", "içtim", "geldim", "gittım"], answer: 3, why: "git + ti + m، فالصح gittim مش gittım." },
      { id: "ta2-1-h2", type: "mcq", tag: "gecmis", q: "«شربوا» (iç- + onlar):", options: ["içtiler", "içdiler", "içtılar", "içtiler mi"], answer: 0, why: "iç + ti + ler = içtiler." },
      { id: "ta2-1-h3", type: "write", tag: "olumsuz", q: "اكتب «مقريتش» (oku-)", accept: ["okumadım", "okumadim"], hint: "oku + ma + dı + m", why: "okumadım." }
    ]
  });

  L.push({
    id: "ta2-2", level: "A2", title: "المضارع المستمر: yor", sub: "gidiyorum — çalışıyor — okuyor musun?", minutes: 13, basics: false,
    goals: ["تحكي عن حاجة بتعملها دلوقتي", "تعرف إمتى بيتحذف حرف العلة", "تسأل وتنفي في الحاضر"],
    sections: [
      { h: "الشكل", p: "المضارع المستمر لاحقته <b>-yor</b>، وبعدها لاحقة الضمير: <b>geliyorum</b> (أنا جاي)، <b>gidiyorsun</b> (إنت رايح)، <b>çalışıyor</b> (هو بيشتغل)، <b>okuyoruz</b> (احنا بنقرا)." },
      { h: "حرف الوصل", p: "لو الجذر منتهي بحرف علة، بتحط <b>-y-</b> قبله: <b>oku → okuyorum</b>، <b>bekle → bekliyorum</b> (لاحظ إن الـ e بتتشال في bekle). ولو منتهي بساكن، بتاخد حرف علة وصل: <b>git → gidiyorum</b>، <b>bak → bakıyorum</b>." },
      { h: "تليين الجذر", p: "قبل -yor الجذر بيلين زي المفعول: <b>git- → gid-</b>، <b>et- → ed-</b>، <b>tat- → tad-</b>. وكلمة <b>gitmek</b> بتبقى <b>gidiyorum</b>، مش gitiyorum." },
      { h: "النفي والسؤال", p: "النفي <b>-mı / -mi / -mu / -mü</b> بعد الجذر وقبل -yor: <b>gitmiyorum</b> (مش رايح)، <b>çalışmıyor</b> (مش بيشتغل). والسؤال: <b>Gidiyor musun?</b>، <b>Çalışıyor mu?</b>" },
      { h: "الفرق عن المضارع البسيط", p: "المضارع البسيط <b>-r / -ar / -er</b> بيعبّر عن عادة: <b>Her gün çay içerim</b> (بشرب شاي كل يوم). أما -yor فللحظة الحالية أو حاجة مستمرة: <b>Şimdi çay içiyorum</b>." }
    ],
    examples: [
      { en: "Şimdi ders çalışıyorum.", ar: "بدروس دلوقتي." },
      { en: "Ne yapıyorsun?", ar: "بتعمل إيه؟" },
      { en: "O, her sabah koşuyor.", ar: "هو بيجري كل صباح." },
      { en: "Beklemiyorum, geliyorum.", ar: "مش مستني، أنا جاي." },
      { en: "Çocuklar bahçede oynuyor.", ar: "الأطفال بيلعبوا في الجنينة." },
      { en: "Türkçe öğreniyor musun?", ar: "بتتعلم تركي؟" }
    ],
    simple: [
      { tag: "yor", title: "-yor في سطر", text: "الجذر + (حرف وصل) + yor + الضمير: gidiyorum، okuyorum." },
      { tag: "yok", title: "النفي والسؤال", text: "gitmiyorum (نفي) — Gidiyor musun? (سؤال)." }
    ],
    exercises: [
      { id: "ta2-2-e1", type: "mcq", tag: "yor", q: "«بروح» مع ben (git-):", options: ["gitiyorum", "gidiyorum", "gidyorum", "gidiyom"], answer: 1, why: "git → gid + i + yor + um = gidiyorum." },
      { id: "ta2-2-e2", type: "mcq", tag: "yor", q: "«بقرا» مع ben (oku-):", options: ["okuyorum", "okuyom", "okıyorum", "okuyurum"], answer: 0, why: "oku + y + orum = okuyorum." },
      { id: "ta2-2-e3", type: "mcq", tag: "yor", q: "«بيشتغل» مع o (çalış-):", options: ["çalışıyor", "çalışyor", "çalışayor", "çalışıyorum"], answer: 0, why: "çalış + ı + yor = çalışıyor." },
      { id: "ta2-2-e4", type: "mcq", tag: "yok", q: "«مش رايح» إزاي؟", options: ["gitmiyorum", "gitmedim", "gitmem", "gitmeyeceğim"], answer: 0, why: "النفي -mu/-mi + yor: gitmiyorum." },
      { id: "ta2-2-e5", type: "mcq", tag: "yok", q: "«بتشتغل؟» (sen):", options: ["Çalışıyor mu?", "Çalışıyor musun?", "Çalışıyorsun mu?", "Çalışıyor muyum?"], answer: 1, why: "السؤال بياخد الضمير: Çalışıyor musun?" },
      { id: "ta2-2-e6", type: "mcq", tag: "yor", q: "«بستنى» مع ben (bekle-):", options: ["bekleyorum", "bekliyorum", "beklıyorum", "bekliyom"], answer: 1, why: "bekle → bekli + yor + um = bekliyorum." },
      { id: "ta2-2-w1", type: "write", tag: "yor", q: "اكتب «بيقرا» مع o (oku-)", accept: ["okuyor"], hint: "oku + y + or", why: "okuyor." },
      { id: "ta2-2-w2", type: "write", tag: "yor", q: "اكتب «بنشرب» مع biz (iç-)", accept: ["içiyoruz", "iciyoruz"], hint: "iç + i + yor + uz", why: "içiyoruz." },
      { id: "ta2-2-w3", type: "write", tag: "yok", q: "اكتب «مش فاهم» (anla- + -mıyor)", accept: ["anlamıyorum", "anlamiyorum"], hint: "anla + mı + yor + um", why: "anlamıyorum." }
    ],
    harder: [
      { id: "ta2-2-h1", type: "mcq", tag: "yor", q: "أي جملة صح؟", options: ["O şimdi geliyor", "O şimdi geliyorum", "O şimdi geliyorsun", "O şimdi geliyoruz"], answer: 0, why: "o → الضمير صفر: geliyor." },
      { id: "ta2-2-h2", type: "mcq", tag: "yor", q: "«بينتظروني» (bekle- + beni):", options: ["bekliyorlar beni", "beni bekliyorlar", "bekliyorum onlar", "bekliyor beni"], answer: 1, why: "المفعول بييجي قبل الفعل: Beni bekliyorlar." },
      { id: "ta2-2-h3", type: "write", tag: "yor", q: "اكتب «بنيجي» مع biz (gel-)", accept: ["geliyoruz"], hint: "gel + i + yor + uz", why: "geliyoruz." }
    ]
  });

  L.push({
    id: "ta2-3", level: "A2", title: "المفعول: i و تليين الحروف", sub: "kitabı — evi — okulu — gülü", minutes: 14, basics: false,
    goals: ["تحدد المفعول في الجملة", "تليّن الحرف الصح (yumuşama)", "تفرّق بين الاسم المعرّف والنكرة"],
    sections: [
      { h: "المفعول المحدد", p: "لما المفعول معرّف (حاجة معروفة)، بياخد لاحقة <b>-i / -ı / -u / -ü</b> حسب الهارموني الرباعي: <b>kitabı gördüm</b> (شفت الكتاب)، <b>evi aldım</b> (خدت البيت)، <b>okulu bitirdim</b> (خلصت المدرسة)." },
      { h: "إمتى مابياخدش لاحقة؟", p: "لو المفعول نكرة (حاجة غير معروفة)، مابياخدش لاحقة: <b>Kitap aldım</b> (اشتريت كتاب)، <b>Çay içtim</b> (شربت شاي). الفرق في المعنى: «كتاب» مش «الكتاب»." },
      { h: "التليين (yumuşama)", p: "لو الكلمة آخرة <b>p, ç, t, k</b> وقبلها حرف علة، الحرف بيلين لما تيجي لاحقة بتبدأ بحرف علة: <b>kitap → kitabı</b>، <b>ağaç → ağacı</b>، <b>kanat → kanadı</b>، <b>çocuk → çocuğu</b>. لاحظ: p→b، ç→c، t→d، k→ğ." },
      { h: "لما التليين مابيحصلش", p: "لو الكلمة منتهية بمقطع ساكن (زي <b>renk → rengi</b>؟ لأ، ده شاذ)، أو الكلمة أصلها أجنبي، التليين ممكن ميحصلش: <b>hukuk → hukuku</b>، <b>devlet → devleti</b>. القاعدة العامة إن الكلمات التركية الأصلية بتلين، والدخيلة أقل." },
      { h: "حذف حرف العلة", p: "بعض الكلمات بتفقد حرف العلة التاني لما تاخد لاحقة: <b>burun → burnu</b> (أنفه)، <b>ağız → ağzı</b> (بقّه)، <b>oğul → oğlu</b> (ابنه). دي قايمة صغيرة، هتلاقيها في الكلمات." }
    ],
    examples: [
      { en: "Kitabı masaya koydum.", ar: "حطيت الكتاب على الترابيزة." },
      { en: "Ağacı kestiler.", ar: "قطعوا الشجرة." },
      { en: "Çocuğu gördün mü?", ar: "شفت الطفل؟" },
      { en: "Bir kitap aldım.", ar: "اشتريت كتاب." },
      { en: "Evi çok beğendim.", ar: "عجبتني البيت جدًا." },
      { en: "Suyu içtim.", ar: "شربت المية." }
    ],
    simple: [
      { tag: "nesne", title: "المفعول في سطر", text: "معرّف → -i/ı/u/ü. نكرة → من غير لاحقة." },
      { tag: "yumusama", title: "التليين", text: "p→b، ç→c، t→d، k→ğ قبل لاحقة بحرف علة." }
    ],
    exercises: [
      { id: "ta2-3-e1", type: "mcq", tag: "nesne", q: "«شفت الكتاب» (kitap):", options: ["Kitap gördüm", "Kitabı gördüm", "Kitaba gördüm", "Kitabın gördüm"], answer: 1, why: "المفعول المعرّف: kitabı (مع تليين p→b)." },
      { id: "ta2-3-e2", type: "mcq", tag: "yumusama", q: "«ağaç» + المفعول:", options: ["ağaçı", "ağacı", "ağaçu", "ağaçi"], answer: 1, why: "ç → c: ağacı." },
      { id: "ta2-3-e3", type: "mcq", tag: "yumusama", q: "«çocuk» + المفعول:", options: ["çocukı", "çocuku", "çocuğu", "çocuki"], answer: 2, why: "k → ğ: çocuğu." },
      { id: "ta2-3-e4", type: "mcq", tag: "nesne", q: "«اشتريت كتاب» (نكرة):", options: ["Kitabı aldım", "Kitap aldım", "Kitaba aldım", "Kitapta aldım"], answer: 1, why: "النكرة مابتاخدش لاحقة: Kitap aldım." },
      { id: "ta2-3-e5", type: "mcq", tag: "nesne", q: "«شربت المية» (su):", options: ["Su içtim", "Suyu içtim", "Suya içtim", "Suda içtim"], answer: 1, why: "su + y + u = suyu (حرف وصل y)." },
      { id: "ta2-3-e6", type: "mcq", tag: "nesne", q: "«eve» ولا «evi» — «رحت البيت» إزاي؟", options: ["Evi gittim", "Eve gittim", "Evde gittim", "Evden gittim"], answer: 1, why: "مع git- بنستخدم حالة الاتجاه -e: Eve gittim." },
      { id: "ta2-3-w1", type: "write", tag: "nesne", q: "اكتب «البيت» بالمفعول (ev)", accept: ["evi"], hint: "ev + i", why: "evi." },
      { id: "ta2-3-w2", type: "write", tag: "yumusama", q: "اكتب «الكتاب» بالمفعول (kitap)", accept: ["kitabı", "kitabi"], hint: "p → b", why: "kitabı." },
      { id: "ta2-3-w3", type: "write", tag: "nesne", q: "اكتب «المدرسة» بالمفعول (okul)", accept: ["okulu"], hint: "آخر حرف u", why: "okulu." }
    ],
    harder: [
      { id: "ta2-3-h1", type: "mcq", tag: "yumusama", q: "أي واحدة مابتلينش؟", options: ["kitap", "ağaç", "devlet", "çocuk"], answer: 2, why: "devlet كلمة دخيلة، فبتفضل devleti مش devledi." },
      { id: "ta2-3-h2", type: "mcq", tag: "nesne", q: "«شفت عينه» (göz + ملكية):", options: ["gözünü gördüm", "gözü gördüm", "gözün gördüm", "göze gördüm"], answer: 0, why: "göz + ü (المفعول) + nü (بتاعه) = gözünü." },
      { id: "ta2-3-h3", type: "write", tag: "nesne", q: "اكتب «الطفل» بالمفعول (çocuk)", accept: ["çocuğu", "cocugu"], hint: "k → ğ", why: "çocuğu." }
    ]
  });

  L.push({
    id: "ta2-4", level: "A2", title: "الملكية: benim evim — senin evin", sub: "evim — evin — evi — evimiz — eviniz — evleri", minutes: 14, basics: false,
    goals: ["تقول «بتاعي» و«بتاعك»", "تعرف إن اللاحقة بتقول المالك لوحدها", "تستخدم الحالة الاتجاهية مع الملكية"],
    sections: [
      { h: "لواحق الملكية", p: "الملكية في التركي لاحقة على الاسم نفسه: <b>ev-im</b> (بيتي)، <b>ev-in</b> (بيتك)، <b>ev-i</b> (بيته)، <b>ev-imiz</b> (بيتنا)، <b>ev-iniz</b> (بيتكم)، <b>ev-leri</b> (بيتهم). والضمير <b>benim / senin</b> بيتقال للتأكيد بس." },
      { h: "الهارموني في الملكية", p: "اللاحقة بتاخد الهارموني الرباعي: <b>kitab-ım</b> (كتابي)، <b>ev-im</b>، <b>okul-um</b>، <b>gül-üm</b>. ولاحظ التليين: <b>kitap → kitabım</b>." },
      { h: "حرف الوصل", p: "لو الاسم منتهي بحرف علة، بتحط <b>-n-</b> أو <b>-y-</b>: <b>araba → arabam</b> (عربيتي)، <b>araba → arabası</b> (عربيته). وفي الحالة الاتجاهية مع الملكية: <b>evime</b> (لبيتي)، <b>evine</b> (لبيتك)." },
      { h: "الأقارب", p: "مع الأقارب الكلمة بتاخد اللاحقة على طول: <b>annem</b> (أمي)، <b>babam</b> (أبويا)، <b>kardeşim</b> (أخويا)، <b>arkadaşım</b> (صاحبي). مفيش «my» منفصلة." },
      { h: "الملكية مع الأرقام", p: "بعد رقم، الاسم بيفضل مفرد: <b>iki kardeşim var</b> (عندي أخين). التركي مابيجمعش بعد الرقم، واللاحقة هي اللي بتوضح." }
    ],
    examples: [
      { en: "Benim adım Ahmed.", ar: "اسمي أحمد." },
      { en: "Kardeşim İstanbul'da.", ar: "أخويا في إسطنبول." },
      { en: "Evimiz küçük ama güzel.", ar: "بيتنا صغير بس جميل." },
      { en: "Telefonun nerede?", ar: "تليفونك فين؟" },
      { en: "Annem çay yapıyor.", ar: "أمي بتعمل شاي." },
      { en: "Çocukları okulda.", ar: "عياله في المدرسة." }
    ],
    simple: [
      { tag: "iyelik", title: "الملكية في سطر", text: "-im, -in, -i, -imiz, -iniz, -leri. والضمير للتأكيد بس." },
      { tag: "aile", title: "الأقارب", text: "annem، babam، kardeşim — اللاحقة بتغني عن «my»." }
    ],
    exercises: [
      { id: "ta2-4-e1", type: "mcq", tag: "iyelik", q: "«بيتي» (ev):", options: ["evim", "evin", "evi", "evimiz"], answer: 0, why: "ev + im = evim." },
      { id: "ta2-4-e2", type: "mcq", tag: "iyelik", q: "«كتابك» (kitap):", options: ["kitapın", "kitabın", "kitapin", "kitabım"], answer: 1, why: "kitap → kitab + ın = kitabın." },
      { id: "ta2-4-e3", type: "mcq", tag: "iyelik", q: "«بيتهم» (onlar):", options: ["evleri", "evlerim", "evlerin", "evimiz"], answer: 0, why: "ev + ler + i = evleri." },
      { id: "ta2-4-e4", type: "mcq", tag: "iyelik", q: "«عربيتي» (araba):", options: ["arabama", "arabam", "araban", "arabası"], answer: 1, why: "araba + m = arabam (حرف العلة بياخد m على طول)." },
      { id: "ta2-4-e5", type: "mcq", tag: "aile", q: "«أبويا» إزاي؟", options: ["baba", "babam", "baban", "babası"], answer: 1, why: "baba + m = babam." },
      { id: "ta2-4-e6", type: "mcq", tag: "iyelik", q: "«لبيتك» (الحالة الاتجاهية):", options: ["evine", "evime", "evini", "evinde"], answer: 0, why: "ev + in + e = evine." },
      { id: "ta2-4-w1", type: "write", tag: "iyelik", q: "اكتب «أخويا» (kardeş)", accept: ["kardeşim", "kardesim"], hint: "kardeş + im", why: "kardeşim." },
      { id: "ta2-4-w2", type: "write", tag: "iyelik", q: "اكتب «بيتنا» (ev)", accept: ["evimiz"], hint: "ev + imiz", why: "evimiz." },
      { id: "ta2-4-w3", type: "write", tag: "iyelik", q: "اكتب «اسمك» (ad)", accept: ["adın", "adin"], hint: "ad + ın", why: "adın." }
    ],
    harder: [
      { id: "ta2-4-h1", type: "mcq", tag: "iyelik", q: "أي جملة فيها ملكية صح؟", options: ["Benim ev güzel", "Benim evim güzel", "Ben evim güzel", "Benim güzel evim var mı"], answer: 1, why: "الملكية بتيجي في اللاحقة: Benim evim güzel." },
      { id: "ta2-4-h2", type: "mcq", tag: "iyelik", q: "«عياله» (çocuk):", options: ["çocukları", "çocuklar", "çocuğu", "çocuklarım"], answer: 0, why: "çocuk + lar + ı = çocukları." },
      { id: "ta2-4-h3", type: "write", tag: "iyelik", q: "اكتب «تليفوني» (telefon)", accept: ["telefonum"], hint: "telefon + um", why: "telefonum." }
    ]
  });

  L.push({
    id: "ta2-5", level: "A2", kind: "review", title: "مراجعة A2", sub: "الماضي و -yor والمفعول والملكية", minutes: 15, basics: false,
    goals: ["تتأكد إن الأزمنة الثلاثة مش متلخبطة", "تفرّق بين المفعول والملكية", "تعدّي المراجعة عشان تفتح B1"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الماضي -dı، المضارع المستمر -yor، المفعول مع التليين، ولواحق الملكية." },
      { h: "أكتر تلات غلطات", p: "الأولى: خلط -yor بالماضي في نفس الجملة. التانية: نسيان التليين قبل لاحقة المفعول. التالتة: كتابة الضمير مع الملكية كأنه إجباري.", list: ["gidiyorum مش gittim في الحاضر", "kitabı مش kitapı", "evim أحسن من benim evim في الكلام العادي"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ أو أكتر بتفتح B1، والأسئلة الغلط بترجعلك في صفحة المراجعة." }
    ],
    examples: [
      { en: "Dün kitabı okudum, şimdi dinleniyorum.", ar: "امبارح قريت الكتاب، ودلوقتي برتاح." },
      { en: "Kardeşim her gün çalışıyor.", ar: "أخويا بيشتغل كل يوم." },
      { en: "Evimizde üç oda var.", ar: "بيتنا فيه تلات أوض." }
    ],
    simple: [
      { tag: "recap", title: "ملخص A2 في سطر", text: "-dı للماضي، -yor للحاضر، -i للمفعول المعرّف، -im للملكية." }
    ],
    exercises: [
      { id: "ta2-5-e1", type: "mcq", tag: "recap", q: "«امبارح رحت السوق» إزاي؟", options: ["Dün pazara gidiyorum", "Dün pazara gittim", "Dün pazara gideceğim", "Dün pazara git"], answer: 1, why: "dün + الماضي: gittim." },
      { id: "ta2-5-e2", type: "mcq", tag: "recap", q: "«دلوقتي بقرا» إزاي؟", options: ["Şimdi okudum", "Şimdi okuyorum", "Şimdi okuyacağım", "Şimdi okurum"], answer: 1, why: "şimdi + -yor: okuyorum." },
      { id: "ta2-5-e3", type: "mcq", tag: "recap", q: "«شفت الكتاب» إزاي؟", options: ["Kitap gördüm", "Kitabı gördüm", "Kitaba gördüm", "Kitabım gördüm"], answer: 1, why: "المفعول المعرّف + تليين: kitabı." },
      { id: "ta2-5-e4", type: "mcq", tag: "recap", q: "«أختي» (kız kardeş) إزاي؟", options: ["kız kardeş", "kız kardeşim", "kız kardeşin", "kız kardeşi"], answer: 1, why: "الملكية في اللاحقة: kız kardeşim." },
      { id: "ta2-5-e5", type: "mcq", tag: "recap", q: "«مش جاي» إزاي؟", options: ["gelmiyorum", "gelmedim", "gelmem", "gelmeyeceğim"], answer: 0, why: "الحاضر المنفي: gelmiyorum." },
      { id: "ta2-5-e6", type: "mcq", tag: "recap", q: "أي واحدة فيها تليين صح؟", options: ["çocukı", "çocuğu", "çocuki", "çocuku"], answer: 1, why: "k → ğ: çocuğu." },
      { id: "ta2-5-w1", type: "write", tag: "recap", q: "اكتب «رحت» مع biz (git-)", accept: ["gittik"], hint: "git + ti + k", why: "gittik." },
      { id: "ta2-5-w2", type: "write", tag: "recap", q: "اكتب «بنتكلم» مع biz (konuş-)", accept: ["konuşuyoruz", "konusuyoruz"], hint: "konuş + u + yor + uz", why: "konuşuyoruz." },
      { id: "ta2-5-w3", type: "write", tag: "recap", q: "اكتب «بيتكم» (ev)", accept: ["eviniz"], hint: "ev + iniz", why: "eviniz." }
    ],
    harder: [
      { id: "ta2-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة في الزمن؟", options: ["Dün evde kaldım", "Şimdi çay içiyorum", "Yarın gittim", "Kitabı okudum"], answer: 2, why: "yarın (بكرة) مع الماضي غلط." },
      { id: "ta2-5-h2", type: "mcq", tag: "recap", q: "«صاحبي بيشتغل في البنك» إزاي؟", options: ["Arkadaşım bankada çalışıyor", "Arkadaş bankada çalışıyorum", "Benim arkadaş bankada çalışıyor", "Arkadaşım bankada çalıştı"], answer: 0, why: "ملكية + -yor: Arkadaşım bankada çalışıyor." },
      { id: "ta2-5-h3", type: "write", tag: "recap", q: "اكتب «شفت» مع ben (gör-)", accept: ["gördüm", "gordum"], hint: "gör + dü + m", why: "gördüm." }
    ]
  });
})();
