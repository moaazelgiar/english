/* لغة كل يوم — اختبار تحديد المستوى، النسخة التركية
   ٣٠ سؤال، خمسة نطاقات (A1 → C1)، ستة لكل نطاق، خمسة منهم سماع.
   الأسئلة على مصايد التركي: الهارموني الصوتي، اللواحق المتشابكة، الحالات،
   الفعل في آخر الجملة، وتليين الحروف (yumuşama). */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var TR = (RAW.tr = RAW.tr || {});

  var BANDS = [
    { code: "A1", name: "مبتدئ", desc: "بتفهم كلمات وجمل تركية قصيرة جدًا" },
    { code: "A2", name: "أساسي", desc: "بتتعامل مع مواقف يومية بسيطة" },
    { code: "B1", name: "متوسط", desc: "بتتكلم عن خبراتك وأفكارك بجمل مترابطة" },
    { code: "B2", name: "متوسط متقدم", desc: "بتناقش وتفهم نصوص معقدة" },
    { code: "C1", name: "متقدم", desc: "بتستخدم التركي بمرونة في العمل والدراسة" }
  ];

  var Q = [
    /* ---------- A1 ---------- */
    { id: "tp01", level: "A1", skill: "قواعد", q: "Ben Mısır____.", options: ["lıyım", "liyim", "luyum", "leyim"], answer: 0, why: "Mısır آخره «ı» فبياخد -lı؛ ومع ben الضمير -yım: Mısırlıyım." },
    { id: "tp02", level: "A1", skill: "قواعد", q: "İki kitap ____.", options: ["var", "yok", "değil", "ve"], answer: 0, why: "var = فيه/موجود. yok = مفيش." },
    { id: "tp03", level: "A1", skill: "قواعد", q: "____ adın ne?", options: ["Senin", "Benim", "Onun", "Bizim"], answer: 0, why: "adın = اسمك، فالضمير senin." },
    { id: "tp04", level: "A1", skill: "مفردات", q: "إيه معنى «teşekkürler»؟", options: ["شكرًا", "أهلاً", "مع السلامة", "لو سمحت"], answer: 0, why: "teşekkürler = شكرًا." },
    { id: "tp05", level: "A1", skill: "قواعد", q: "Ev____ oturuyorum. (في البيت)", options: ["de", "da", "te", "ta"], answer: 0, why: "ev آخره e أو i فالحالة المكانية -de. (بالفعل: evde)" },
    { id: "tp06", level: "A1", skill: "سماع", type: "listen", audio: "Merhaba, ben Ayşe. İstanbul'da oturuyorum ve öğretmenim.", q: "اسمع الجملة. هي ساكنة فين؟", options: ["إسطنبول", "أنقرة", "إزمير", "القاهرة"], answer: 0, why: "İstanbul'da oturuyorum — ساكنة في إسطنبول." },

    /* ---------- A2 ---------- */
    { id: "tp07", level: "A2", skill: "قواعد", q: "Dün sinemaya ____.", options: ["gittim", "gidyorum", "gideceğim", "giderim"], answer: 0, why: "الماضي -dı مع ben = -m: gittim (t في الجذر + تليين)." },
    { id: "tp08", level: "A2", skill: "قواعد", q: "Şimdi kitap ____.", options: ["okuyorum", "okudum", "okuyacağım", "okurum"], answer: 0, why: "المضارع المستمر -yor + ben = -um: okuyorum." },
    { id: "tp09", level: "A2", skill: "قواعد", q: "Kitab____ masaya koydum. (الكتاب — مفعول)", options: ["ı", "i", "u", "ü"], answer: 0, why: "kitap → yumuşama: kitab + ı = kitabı." },
    { id: "tp10", level: "A2", skill: "مفردات", q: "إيه معنى «hastane»؟", options: ["المستشفى", "المدرسة", "المطار", "السوق"], answer: 0, why: "hastane = المستشفى (hasta + hane)." },
    { id: "tp11", level: "A2", skill: "قواعد", q: "Benim bir kardeş____ var.", options: ["im", "ım", "um", "üm"], answer: 0, why: "kardeş آخره e → -im: kardeşim." },
    { id: "tp12", level: "A2", skill: "سماع", type: "listen", audio: "Otobüs saat sekizde kalkıyor, ama on dakika gecikti.", q: "اسمع الجملة. الأتوبيس اتأخر قد إيه؟", options: ["عشر دقايق", "خمس دقايق", "ربع ساعة", "نص ساعة"], answer: 0, why: "on dakika gecikti — اتأخر عشر دقايق." },

    /* ---------- B1 ---------- */
    { id: "tp13", level: "B1", skill: "قواعد", q: "Yarın okula ____.", options: ["gideceğim", "gittim", "gidiyorum", "gitmişim"], answer: 0, why: "المستقبل -acak/-ecek: git + ecek + im = gideceğim." },
    { id: "tp14", level: "B1", skill: "قواعد", q: "Ev____ geliyorum. (من البيت)", options: ["den", "de", "e", "i"], answer: 0, why: "الحالة «من» = -den/-dan/-ten/-tan: evden." },
    { id: "tp15", level: "B1", skill: "قواعد", q: "Bu kitabı okuma____ gerekiyor. (لازم أقرأ)", options: ["m", "ma", "mak", "dık"], answer: 0, why: "okumam gerekiyor = لازم أقرأ؛ المصدر -ma + ضمير الملكية." },
    { id: "tp16", level: "B1", skill: "قواعد", q: "Çay ____ misin? (هتشرب شاي؟)", options: ["içer", "iç", "içiyor", "içti"], answer: 0, why: "سؤال العرض بـ المضارع البسيط: içer misin?" },
    { id: "tp17", level: "B1", skill: "قواعد", q: "Hava soğuk, o yüzden dışarı ____.", options: ["çıkmayacağım", "çıktım", "çıkıyorum", "çıkarım"], answer: 0, why: "قرار عن المستقبل: çıkmayacağım (مش هخرج)." },
    { id: "tp18", level: "B1", skill: "سماع", type: "listen", audio: "Tren dokuz buçukta kalkıyor, biletini önceden almalısın.", q: "اسمع الجملة. إيه النصيحة؟", options: ["يشتري التذكرة قبلها", "يسافر بالطيارة", "يأجل الرحلة", "يروح المحطة بدري"], answer: 0, why: "biletini önceden almalısın — لازم تشتري تذكرتك قبلها." },

    /* ---------- B2 ---------- */
    { id: "tp19", level: "B2", skill: "قواعد", q: "Param olsa, o arabayı ____.", options: ["alırdım", "aldım", "alacağım", "alıyorum"], answer: 0, why: "شرط مستحيل: -sa + -dı: alırdım (كنت هشتري)." },
    { id: "tp20", level: "B2", skill: "قواعد", q: "Bu ev 1990'____ yapıldı.", options: ["da", "de", "ta", "te"], answer: 0, why: "1990 آخره صفر (ساكن) → -da؛ السنة بتاخد الحالة المكانية." },
    { id: "tp21", level: "B2", skill: "قواعد", q: "Toplantı ____ iptal edildi.", options: ["-", "ı", "e", "den"], answer: 1, why: "المفعول في المجهول بياخد -ı: toplantıyı iptal edildi." },
    { id: "tp22", level: "B2", skill: "قواعد", q: "Sınavı geçtiğini ____ söyledi.", options: ["bana", "beni", "benim", "bende"], answer: 0, why: "«قال لي» = bana söyledi؛ -e حالة الاتجاه." },
    { id: "tp23", level: "B2", skill: "قواعد", q: "Gel____ haber ver. (لما توصل)", options: ["ince", "incek", "erek", "diğinde"], answer: 3, why: "gel + diğ + inde = geldiğinde (لما توصل)." },
    { id: "tp24", level: "B2", skill: "سماع", type: "listen", audio: "Proje bitmeden önce raporu teslim etmemiz gerekiyor.", q: "اسمع الجملة. لازم يسلّموا التقرير إمتى؟", options: ["قبل ما المشروع يخلص", "بعد ما المشروع يخلص", "في نص المشروع", "بعد أسبوع"], answer: 0, why: "proje bitmeden önce — قبل ما المشروع يخلص." },

    /* ---------- C1 ---------- */
    { id: "tp25", level: "C1", skill: "قواعد", q: "Bu kadar çalış____, sınavı geçebilirsin.", options: ["man", "arak", "makla", "dığı"], answer: 1, why: "çalışarak = بالمذاكرة (اسم حال)." },
    { id: "tp26", level: "C1", skill: "قواعد", q: "Onun ____ doğru olduğuna eminim.", options: ["dediği", "dediğini", "dediğinin", "dediğine"], answer: 0, why: "dediği doğru = اللي قاله صح؛ -dığı اسم فاعل." },
    { id: "tp27", level: "C1", skill: "قواعد", q: "Bu konuyu araştır____ gerekiyordu.", options: ["mamız", "mam", "manız", "maları"], answer: 0, why: "araştırmamız gerekiyordu = كان لازم نبحث." },
    { id: "tp28", level: "C1", skill: "قواعد", q: "Yorgun ____, yine de devam etti.", options: ["olmasına rağmen", "olduğu için", "olduğunda", "olarak"], answer: 0, why: "olmasına rağmen = رغم إنه؛ تناقض." },
    { id: "tp29", level: "C1", skill: "قواعد", q: "Haber ____ herkes şaşırdı.", options: ["e", "i", "de", "den"], answer: 0, why: "habere şaşırmak = يستغرب من الخبر؛ -e مع şaşırmak." },
    { id: "tp30", level: "C1", skill: "سماع", type: "listen", audio: "Toplantı ertelenmeseydi, raporu bugün bitirmiş olacaktık.", q: "اسمع الجملة. إيه اللي حصل؟", options: ["الاجتماع اتأجل والتقرير ما خلصش", "الاجتماع اتعمل والتقرير خلص", "التقرير خلص والاجتماع اتأجل", "مفيش اجتماع ومفيش تقرير"], answer: 0, why: "ertelenmeseydi = لو ماتأجلش؛ المعنى إنه اتأجل، فالتقرير ما خلصش النهاردة." }
  ];

  TR.placement = { bands: BANDS, questions: Q };
})();
