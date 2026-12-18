/* الكلمات ٧٥١–١٠٠٠: الصفات، الأفعال اليومية، المشاعر، الطبيعة، وأدوات الربط */
(function () {
  "use strict";
  var W = window.App.WORDS;

  W.push({ t: "صفات أساسية", w: [
    ["big", "كبير"], ["small", "صغير"], ["large", "كبير الحجم"], ["little", "صغير"], ["long", "طويل"],
    ["short", "قصير"], ["tall", "طويل القامة"], ["wide", "واسع"], ["narrow", "ضيق"], ["thick", "سميك"],
    ["thin", "رفيع"], ["heavy", "تقيل"], ["fast", "سريع"], ["slow", "بطيء"], ["hard", "صعب / قاسي"],
    ["soft", "ناعم"], ["easy", "سهل"], ["difficult", "صعب"], ["simple", "بسيط"], ["complex", "معقد"],
    ["important", "مهم"], ["useful", "مفيد"], ["useless", "عديم الفايدة"], ["possible", "ممكن"], ["impossible", "مستحيل"],
    ["necessary", "ضروري"], ["free", "فاضي / مجاني"], ["busy", "مشغول"], ["ready", "جاهز"], ["open", "مفتوح"],
    ["closed", "مقفول"], ["safe", "آمن"], ["dangerous", "خطر"], ["common", "شائع"], ["rare", "نادر"],
    ["famous", "مشهور"], ["popular", "محبوب"], ["modern", "حديث"], ["ancient", "قديم جدًا"], ["real", "حقيقي"],
    ["fake", "مزيف"], ["true", "صحيح"], ["false", "غلط"], ["same", "نفس"], ["different", "مختلف"],
    ["special", "خاص"], ["normal", "عادي"], ["strange", "غريب"], ["funny", "مضحك"], ["serious", "جدي"]
  ]});

  W.push({ t: "أفعال الحياة اليومية", w: [
    ["eat", "ياكل"], ["drink", "يشرب"], ["walk", "يمشي"], ["run", "يجري"], ["sit", "يقعد"],
    ["stand", "يقف"], ["jump", "ينط"], ["climb", "يطلع"], ["fall", "يقع"], ["carry", "يشيل"],
    ["push", "يزق"], ["pull", "يسحب"], ["throw", "يرمي"], ["catch", "يمسك"], ["hold", "يمسك بيده"],
    ["close", "يقفل"], ["start", "يبدأ"], ["finish", "يخلص"], ["continue", "يكمل"], ["wait", "يستنى"],
    ["help", "يساعد"], ["try", "يحاول"], ["play", "يلعب"], ["win", "يكسب"], ["lose", "يخسر"],
    ["buy", "يشتري"], ["sell", "يبيع"], ["send", "يبعت"], ["receive", "يستلم"], ["call", "يتصل"],
    ["reply", "يرد"], ["ask", "يسأل"], ["tell", "يقول لـ"], ["show", "يورّي"], ["build", "يبني"],
    ["break", "يكسر"], ["fix", "يصلح"], ["cut", "يقطع"], ["mix", "يخلط"], ["drive", "يسوق"],
    ["ride", "يركب"], ["fly", "يطير"], ["swim", "يعوم"], ["sing", "يغني"], ["dance", "يرقص"],
    ["laugh", "يضحك"], ["cry", "يعيّط"], ["smile", "يبتسم"], ["kiss", "يبوس"], ["hug", "يحضن"]
  ]});

  W.push({ t: "المشاعر", w: [
    ["happy", "مبسوط"], ["sad", "زعلان"], ["angry", "غضبان"], ["afraid", "خايف"], ["excited", "متحمس"],
    ["nervous", "متوتر"], ["proud", "فخور"], ["surprised", "متفاجئ"], ["bored", "زهقان"], ["confused", "متلخبط"],
    ["worried", "قلقان"], ["relaxed", "مرتاح"], ["lonely", "وحيد"], ["jealous", "غيران"], ["shy", "خجول"],
    ["brave", "شجاع"], ["honest", "صادق"], ["loyal", "مخلص"], ["calm", "هادي"], ["upset", "متضايق"],
    ["disappointed", "مخذول"], ["grateful", "شاكر"], ["hopeful", "متفائل"], ["hopeless", "يائس"], ["curious", "فضولي"],
    ["cheerful", "مبتهج"], ["love", "حب"], ["hate", "كره"], ["hope", "أمل"], ["fear", "خوف"],
    ["joy", "فرحة"], ["sadness", "حزن"], ["anger", "غضب"], ["trust", "ثقة"], ["doubt", "شك"],
    ["feel", "يحس"], ["miss", "يشتاق"], ["enjoy", "يستمتع"], ["prefer", "يفضّل"], ["mind", "عقل / يهتم"],
    ["care", "يهتم"], ["respect", "يحترم"], ["forgive", "يسامح"], ["apologize", "يعتذر"], ["thank", "يشكر"],
    ["welcome", "يرحّب"], ["promise", "يوعد"], ["decide", "يقرر"], ["believe", "يصدّق"], ["imagine", "يتخيل"]
  ]});

  W.push({ t: "الطبيعة والحيوانات", w: [
    ["sun", "شمس"], ["moon", "قمر"], ["star", "نجمة"], ["sky", "سما"], ["cloud", "سحابة"],
    ["rain", "مطر"], ["snow", "تلج"], ["wind", "ريح"], ["storm", "عاصفة"], ["thunder", "رعد"],
    ["lightning", "برق"], ["fog", "شبورة"], ["heat", "حر"], ["temperature", "درجة حرارة"], ["weather", "جو"],
    ["climate", "مناخ"], ["tree", "شجرة"], ["flower", "زهرة"], ["grass", "نجيلة"], ["leaf", "ورقة شجر"],
    ["seed", "بذرة"], ["root", "جذر"], ["branch", "فرع"], ["plant", "نبات"], ["animal", "حيوان"],
    ["bird", "طير"], ["cat", "قطة"], ["dog", "كلب"], ["horse", "حصان"], ["cow", "بقرة"],
    ["sheep", "خروف"], ["goat", "معزة"], ["lion", "أسد"], ["elephant", "فيل"], ["snake", "تعبان"],
    ["insect", "حشرة"], ["bee", "نحلة"], ["ant", "نملة"], ["spider", "عنكبوت"], ["butterfly", "فراشة"],
    ["earth", "أرض"], ["sand", "رمل"], ["stone", "حجر"], ["soil", "تربة"], ["mud", "طين"],
    ["fire (noun)", "نار"], ["smoke", "دخان"], ["ice", "تلج مجمد"], ["wave", "موجة"], ["shadow", "ظل"]
  ]});

  W.push({ t: "أدوات الربط والعبارات", w: [
    ["however", "مع ذلك"], ["although", "رغم إن"], ["therefore", "لذلك"], ["besides", "بالإضافة"], ["instead", "بدل من"],
    ["unless", "إلا لو"], ["while", "بينما"], ["during", "خلال"], ["until", "لحد"], ["since", "من (زمن)"],
    ["according to", "حسب"], ["actually", "في الحقيقة"], ["probably", "غالبًا"], ["maybe", "يمكن"], ["definitely", "بالتأكيد"],
    ["especially", "خصوصًا"], ["finally", "أخيرًا"], ["suddenly", "فجأة"], ["immediately", "حالًا"], ["recently", "مؤخرًا"],
    ["eventually", "في النهاية"], ["almost", "تقريبًا"], ["enough", "كفاية"], ["too", "كمان / زيادة"], ["very", "جدًا"],
    ["quite", "إلى حد ما"], ["rather", "بالأحرى"], ["perhaps", "يمكن"], ["certainly", "بكل تأكيد"], ["exactly", "بالظبط"],
    ["nearly", "تقريبًا"], ["mostly", "أغلبها"], ["generally", "عمومًا"], ["moreover", "علاوة على ذلك"], ["otherwise", "وإلا"],
    ["thus", "وبالتالي"], ["so that", "عشان"], ["in order to", "من أجل أن"], ["despite", "رغم"], ["because of", "بسبب"],
    ["due to", "بسبب"], ["as well as", "بالإضافة لـ"], ["at least", "على الأقل"], ["at most", "على الأكثر"], ["in fact", "في الواقع"],
    ["for example", "مثلًا"], ["such as", "زي"], ["etc.", "إلى آخره"], ["of course", "طبعًا"], ["by the way", "بالمناسبة"]
  ]});
})();
