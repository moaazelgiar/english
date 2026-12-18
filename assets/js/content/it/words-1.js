/* لغة كل يوم — الإيطالية: الكلمات ١–٥٠٠
   كل كلمة: [الإيطالي، العربي]. الأسماء بأداتها عشان الجنس يفضل معاها. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});
  var W = (IT.words = IT.words || []);

  W.push({ t: "أول ٥٠ كلمة: الأكثر استخدامًا", w: [
    ["il", "الـ (مذكر)"], ["la", "الـ (مؤنث)"], ["lo", "الـ (قبل s+ساكن أو z)"], ["l'", "الـ (قبل حرف علة)"], ["i", "الـ (جمع مذكر)"],
    ["gli", "الـ (جمع مذكر قبل علة)"], ["le", "الـ (جمع مؤنث)"], ["un", "أداة تنكير مذكر"], ["una", "أداة تنكير مؤنث"], ["uno", "أداة تنكير قبل s+ساكن"],
    ["e", "و"], ["o", "أو"], ["ma", "لكن"], ["perché", "لأن / ليه"], ["che", "إن / اللي"],
    ["io", "أنا"], ["tu", "أنت"], ["lui", "هو"], ["lei", "هي"], ["noi", "احنا"],
    ["voi", "أنتم"], ["loro", "هم"], ["Lei", "حضرتك"], ["non", "مش"], ["molto", "جدًا"],
    ["essere", "يكون"], ["avere", "يملك"], ["fare", "يعمل"], ["andare", "يروح"], ["venire", "يجي"],
    ["potere", "يقدر"], ["volere", "عايز"], ["dovere", "لازم عليه"], ["sapere", "يعرف"], ["vedere", "يشوف"],
    ["dire", "يقول"], ["parlare", "يتكلم"], ["prendere", "ياخد"], ["dare", "يدي"], ["mettere", "يحط"],
    ["in", "في"], ["a", "إلى / في"], ["di", "من / بتاع"], ["da", "من / عند"], ["con", "مع"],
    ["su", "على"], ["per", "عشان"], ["tra", "بين"], ["anche", "كمان"], ["ancora", "لسه"]
  ]});

  W.push({ t: "٥١ إلى ١٠٠: البيت والعيلة", w: [
    ["la casa", "البيت"], ["l'appartamento", "الشقة"], ["la camera", "الأوضة"], ["la cucina", "المطبخ"], ["il bagno", "الحمام"],
    ["il soggiorno", "الصالة"], ["la porta", "الباب"], ["la finestra", "الشباك"], ["il letto", "السرير"], ["il tavolo", "الترابيزة"],
    ["la sedia", "الكرسي"], ["il muro", "الحيطة"], ["il pavimento", "الأرضية"], ["le scale", "السلم"], ["il giardino", "الجنينة"],
    ["la famiglia", "العيلة"], ["il padre", "الأب"], ["la madre", "الأم"], ["i genitori", "الوالدين"], ["il fratello", "الأخ"],
    ["la sorella", "الأخت"], ["il figlio", "الابن"], ["la figlia", "البنت"], ["il bambino", "الطفل"], ["il marito", "الزوج"],
    ["la moglie", "الزوجة"], ["il nonno", "الجد"], ["la nonna", "الجدة"], ["lo zio", "العم / الخال"], ["la zia", "العمة / الخالة"],
    ["il cugino", "ابن العم"], ["la cugina", "بنت العم"], ["l'amico", "الصاحب"], ["l'amica", "الصاحبة"], ["il vicino", "الجار"],
    ["la chiave", "المفتاح"], ["lo specchio", "المراية"], ["la lampada", "اللمبة"], ["il tappeto", "السجادة"], ["la tenda", "الستارة"],
    ["l'armadio", "الدولاب"], ["il frigorifero", "الثلاجة"], ["la doccia", "الدش"], ["il balcone", "البلكونة"], ["il piano", "الدور"],
    ["il soffitto", "السقف"], ["il cortile", "الحوش"], ["il garage", "الجراج"], ["la strada", "الشارع"], ["il divano", "الكنبة"]
  ]});

  W.push({ t: "١٠١ إلى ١٥٠: الأكل والشرب", w: [
    ["il pane", "العيش"], ["l'acqua", "المية"], ["il latte", "اللبن"], ["il caffè", "القهوة"], ["il tè", "الشاي"],
    ["lo zucchero", "السكر"], ["il sale", "الملح"], ["il riso", "الرز"], ["la carne", "اللحمة"], ["il pollo", "الفراخ"],
    ["il pesce", "السمك"], ["l'uovo", "البيضة"], ["il formaggio", "الجبنة"], ["il burro", "الزبدة"], ["l'olio", "الزيت"],
    ["la frutta", "الفاكهة"], ["la mela", "التفاحة"], ["la banana", "الموزة"], ["l'arancia", "البرتقانة"], ["il limone", "الليمون"],
    ["il pomodoro", "الطماطم"], ["la patata", "البطاطس"], ["la cipolla", "البصل"], ["l'aglio", "التوم"], ["la carota", "الجزر"],
    ["l'insalata", "السلطة"], ["la zuppa", "الشوربة"], ["la torta", "التورتة"], ["il cioccolato", "الشوكولاتة"], ["il gelato", "الآيس كريم"],
    ["il succo", "العصير"], ["il vino", "النبيت"], ["la birra", "البيرة"], ["la colazione", "الفطار"], ["il pranzo", "الغدا"],
    ["la cena", "العشا"], ["il ristorante", "المطعم"], ["il menù", "المنيو"], ["il conto", "الحساب"], ["il piatto", "الطبق"],
    ["la forchetta", "الشوكة"], ["il coltello", "السكينة"], ["il cucchiaio", "المعلقة"], ["il bicchiere", "الكوباية"], ["la tazza", "الفنجان"],
    ["la bottiglia", "الإزازة"], ["il mercato", "السوق"], ["il panificio", "المخبز"], ["il supermercato", "السوبر ماركت"], ["il negozio", "المحل"]
  ]});

  W.push({ t: "١٥١ إلى ٢٠٠: الأرقام والوقت", w: [
    ["il doppio", "الضعف"], ["due", "اتنين"], ["tre", "تلاتة"], ["quattro", "أربعة"], ["cinque", "خمسة"],
    ["sei", "ستة"], ["sette", "سبعة"], ["otto", "تمانية"], ["nove", "تسعة"], ["dieci", "عشرة"],
    ["undici", "حداشر"], ["dodici", "اتناشر"], ["tredici", "تلتاشر"], ["quattordici", "أربعتاشر"], ["quindici", "خمستاشر"],
    ["sedici", "ستاشر"], ["venti", "عشرين"], ["trenta", "تلاتين"], ["quaranta", "أربعين"], ["cinquanta", "خمسين"],
    ["sessanta", "ستين"], ["cento", "مية"], ["mille", "ألف"], ["primo", "الأول"], ["secondo", "التاني"],
    ["il giorno", "اليوم"], ["la settimana", "الأسبوع"], ["il mese", "الشهر"], ["l'anno", "السنة"], ["l'ora", "الساعة"],
    ["il minuto", "الدقيقة"], ["la mattina", "الصبح"], ["il pomeriggio", "بعد الظهر"], ["la sera", "بالليل"], ["la notte", "الليل"],
    ["oggi", "النهاردة"], ["ieri", "امبارح"], ["domani", "بكرة"], ["adesso", "دلوقتي"], ["sempre", "دايمًا"],
    ["mai", "أبدًا"], ["spesso", "كتير"], ["a volte", "ساعات"], ["già", "قبل كده"], ["presto", "بدري / قريب"],
    ["lunedì", "الاتنين"], ["martedì", "التلات"], ["mercoledì", "الأربع"], ["giovedì", "الخميس"], ["venerdì", "الجمعة"]
  ]});

  W.push({ t: "٢٠١ إلى ٢٥٠: أفعال بتستخدمها كل يوم", w: [
    ["mangiare", "ياكل"], ["bere", "يشرب"], ["dormire", "ينام"], ["alzarsi", "يصحى / يقوم"], ["sedersi", "يقعد"],
    ["camminare", "يمشي"], ["correre", "يجري"], ["lavorare", "يشتغل"], ["studiare", "يدرس"], ["imparare", "يتعلم"],
    ["leggere", "يقرأ"], ["scrivere", "يكتب"], ["ascoltare", "يسمع"], ["sentire", "يحس / يسمع"], ["guardare", "يبص"],
    ["cercare", "يدوّر"], ["trovare", "يلاقي"], ["comprare", "يشتري"], ["vendere", "يبيع"], ["pagare", "يدفع"],
    ["aprire", "يفتح"], ["chiudere", "يقفل"], ["cominciare", "يبدأ"], ["finire", "يخلص"], ["aspettare", "يستنى"],
    ["rispondere", "يرد"], ["chiedere", "يسأل / يطلب"], ["aiutare", "يساعد"], ["pensare", "يفكر"], ["credere", "يعتقد"],
    ["capire", "يفهم"], ["dimenticare", "ينسى"], ["ricordare", "يفتكر"], ["amare", "يحب بشدة"], ["piacere", "يعجب"],
    ["abitare", "يسكن"], ["viaggiare", "يسافر"], ["partire", "يمشي / يرحل"], ["arrivare", "يوصل"], ["tornare", "يرجع"],
    ["uscire", "يخرج"], ["entrare", "يدخل"], ["salire", "يطلع"], ["scendere", "ينزل"], ["restare", "يقعد / يفضل"],
    ["cadere", "يقع"], ["portare", "يلبس / يشيل"], ["mostrare", "يورّي"], ["spiegare", "يشرح"], ["provare", "يحاول / يجرب"]
  ]});

  W.push({ t: "٢٥١ إلى ٣٠٠: الجسم والصحة", w: [
    ["il corpo", "الجسم"], ["la testa", "الراس"], ["i capelli", "الشعر"], ["l'occhio", "العين"], ["gli occhi", "العيون"],
    ["il naso", "المناخير"], ["la bocca", "البق"], ["l'orecchio", "الودن"], ["la mano", "الإيد"], ["il braccio", "الدراع"],
    ["la gamba", "الرجل"], ["il piede", "الرِجل (القدم)"], ["la schiena", "الضهر"], ["la pancia", "البطن"], ["il cuore", "القلب"],
    ["il dito", "الصباع"], ["il dente", "السنة"], ["la pelle", "الجلد"], ["il sangue", "الدم"], ["l'osso", "العظمة"],
    ["la salute", "الصحة"], ["malato", "عيان"], ["la malattia", "المرض"], ["il dolore", "الوجع"], ["la febbre", "السخونية"],
    ["il raffreddore", "الزكمة"], ["la tosse", "الكحة"], ["il medico", "الدكتور"], ["l'ospedale", "المستشفى"], ["la farmacia", "الصيدلية"],
    ["la medicina", "الدوا"], ["la ricetta", "الروشتة"], ["stanco", "تعبان"], ["riposarsi", "يرتاح"], ["la ferita", "الجرح"],
    ["guarire", "يشفى"], ["respirare", "يتنفس"], ["l'appuntamento", "الميعاد"], ["l'infermiera", "الممرضة"], ["l'emergenza", "الطوارئ"],
    ["la radiografia", "الأشعة"], ["l'analisi", "التحليل"], ["l'iniezione", "الحقنة"], ["la pressione", "الضغط"], ["il peso", "الوزن"],
    ["l'altezza", "الطول"], ["sano", "سليم"], ["sentirsi", "يحس بنفسه"], ["l'allergia", "الحساسية"], ["la cura", "العلاج"]
  ]});

  W.push({ t: "٣٠١ إلى ٣٥٠: الملابس والألوان", w: [
    ["i vestiti", "الهدوم"], ["la camicia", "القميص"], ["i pantaloni", "البنطلون"], ["il vestito", "الفستان"], ["la gonna", "الجيبة"],
    ["il cappotto", "البالطو"], ["la giacca", "الجاكيت"], ["il maglione", "البلوفر"], ["la maglietta", "التشيرت"], ["le scarpe", "الجزم"],
    ["i calzini", "الشرابات"], ["il berretto", "الكاب"], ["il cappello", "القبعة"], ["la sciarpa", "السكارف"], ["i guanti", "الجوانتي"],
    ["la cintura", "الحزام"], ["la borsa", "الشنطة"], ["gli occhiali", "النظارة"], ["l'orologio", "الساعة"], ["i gioielli", "الحُلي"],
    ["rosso", "أحمر"], ["blu", "أزرق"], ["verde", "أخضر"], ["giallo", "أصفر"], ["nero", "أسود"],
    ["bianco", "أبيض"], ["grigio", "رمادي"], ["marrone", "بني"], ["rosa", "وردي"], ["viola", "بنفسجي"],
    ["arancione", "برتقالي"], ["chiaro", "فاتح"], ["scuro", "غامق"], ["il colore", "اللون"], ["la taglia", "المقاس"],
    ["indossare", "يلبس"], ["tentare", "يحاول"], ["togliere", "يقلع"], ["mettersi", "يلبس"], ["caro", "غالي"],
    ["economico", "رخيص"], ["la moda", "الموضة"], ["il grande magazzino", "المحل الكبير"], ["la cassa", "الكاشير"], ["il camerino", "غرفة القياس"],
    ["il numero di scarpe", "مقاس الجزم"], ["nuovo", "جديد"], ["usato", "مستعمل"], ["elegante", "أنيق"], ["comodo", "مريح"]
  ]});

  W.push({ t: "٣٥١ إلى ٤٠٠: المدينة والمواصلات", w: [
    ["la città", "المدينة"], ["il paese", "القرية / البلد"], ["il quartiere", "الحي"], ["il centro", "وسط البلد"], ["la piazza", "الميدان"],
    ["il viale", "الجادة"], ["il ponte", "الكوبري"], ["l'incrocio", "التقاطع"], ["il semaforo", "إشارة المرور"], ["la stazione", "محطة القطر"],
    ["la fermata", "موقف الأتوبيس"], ["la metropolitana", "المترو"], ["l'autobus", "الأتوبيس"], ["il treno", "القطر"], ["l'aereo", "الطيارة"],
    ["l'aeroporto", "المطار"], ["il taxi", "التاكسي"], ["la macchina", "العربية"], ["la bicicletta", "العجلة"], ["la moto", "الموتوسيكل"],
    ["la nave", "المركب"], ["il biglietto", "التذكرة"], ["l'orario", "جدول المواعيد"], ["il binario", "الرصيف"], ["la posta", "البوسطة"],
    ["la banca", "البنك"], ["l'albergo", "الفندق"], ["il museo", "المتحف"], ["il cinema", "السينما"], ["il teatro", "المسرح"],
    ["il parco", "الحديقة العامة"], ["la biblioteca", "المكتبة"], ["la scuola", "المدرسة"], ["l'università", "الجامعة"], ["la moschea", "الجامع"],
    ["la chiesa", "الكنيسة"], ["il municipio", "البلدية"], ["la polizia", "الشرطة"], ["dritto", "على طول"], ["a destra", "يمين"],
    ["a sinistra", "شمال"], ["lontano", "بعيد"], ["vicino", "قريب"], ["qui", "هنا"], ["là", "هناك"],
    ["la mappa", "الخريطة"], ["il percorso", "الطريق"], ["perso", "تايه"], ["l'angolo", "الناصية"], ["la direzione", "الاتجاه"]
  ]});

  W.push({ t: "٤٠١ إلى ٤٥٠: المدرسة والتعليم", w: [
    ["lo studente", "الطالب"], ["l'insegnante", "المدرس"], ["la classe", "الفصل"], ["la lezione", "الدرس"], ["il corso", "الكورس"],
    ["il libro", "الكتاب"], ["il quaderno", "الكشكول"], ["la penna", "القلم"], ["la matita", "القلم الرصاص"], ["la gomma", "الأستيكة"],
    ["il righello", "المسطرة"], ["lo zaino", "الشنطة"], ["la lavagna", "السبورة"], ["la pagina", "الصفحة"], ["il compito", "الواجب"],
    ["l'esame", "الامتحان"], ["il voto", "الدرجة"], ["il risultato", "النتيجة"], ["la domanda", "السؤال"], ["la risposta", "الإجابة"],
    ["l'esercizio", "التمرين"], ["la grammatica", "القواعد"], ["il vocabolario", "المفردات"], ["la pronuncia", "النطق"], ["la frase", "الجملة"],
    ["la parola", "الكلمة"], ["la lingua", "اللغة"], ["l'inglese", "الإنجليزي"], ["l'italiano", "الإيطالي"], ["l'arabo", "العربي"],
    ["l'intervallo", "الفُسحة"], ["il diploma", "الشهادة"], ["superare", "ينجح / يعدي"], ["bocciare", "يفشل"], ["ripassare", "يراجع"],
    ["a memoria", "عن ظهر قلب"], ["illustrare", "يوضّح"], ["l'errore", "الغلطة"], ["correggere", "يصحح"], ["il livello", "المستوى"],
    ["il progresso", "التقدم"], ["lo sforzo", "المجهود"], ["la pazienza", "الصبر"], ["la pratica", "الممارسة"], ["il consiglio", "النصيحة"],
    ["l'obiettivo", "الهدف"], ["motivato", "متحمس"], ["diligente", "مجتهد"], ["pigro", "كسول"], ["la formazione", "التدريب"]
  ]});

  W.push({ t: "٤٥١ إلى ٥٠٠: الشغل والفلوس", w: [
    ["il lavoro", "الشغل"], ["l'impiego", "الوظيفة"], ["la professione", "المهنة"], ["l'ufficio", "المكتب"], ["la ditta", "الشركة"],
    ["il capo", "المدير"], ["il collega", "الزميل"], ["lo stipendio", "المرتب"], ["i soldi", "الفلوس"], ["il prezzo", "السعر"],
    ["gratis", "ببلاش"], ["guadagnare", "يكسب"], ["spendere", "يصرف"], ["risparmiare", "يوفر"], ["il conto in banca", "الحساب البنكي"],
    ["la carta", "الكارت"], ["i contanti", "الكاش"], ["il resto", "الفكة"], ["la fattura", "الفاتورة"], ["la ricevuta", "الإيصال"],
    ["la tassa", "الضريبة"], ["lo sconto", "الخصم"], ["l'offerta", "العرض"], ["il contratto", "العقد"], ["la riunione", "الاجتماع"],
    ["il progetto", "المشروع"], ["la scadenza", "المدة النهائية"], ["assumere", "يوظّف"], ["licenziarsi", "يستقيل"], ["la pausa", "البريك"],
    ["la carriera", "المسار المهني"], ["l'esperienza", "الخبرة"], ["l'abilità", "المهارة"], ["il curriculum", "السيرة الذاتية"], ["il colloquio", "المقابلة"],
    ["il cliente", "العميل"], ["il fornitore", "المورّد"], ["l'ordine", "الطلب"], ["la consegna", "التوصيل"], ["la scorta", "المخزون"],
    ["conveniente", "رخيص / مناسب"], ["di qualità", "عالي الجودة"], ["il servizio", "الخدمة"], ["la fiducia", "الثقة"], ["la responsabilità", "المسؤولية"],
    ["indipendente", "مستقل"], ["la candidatura", "طلب التوظيف"], ["gli straordinari", "الساعات الإضافية"], ["la pensione", "المعاش"], ["lo sciopero", "الإضراب"]
  ]});
})();
