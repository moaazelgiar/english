/* لغة كل يوم — الألمانية: الكلمات ١–٢٠٠
   كل كلمة: [الألماني، العربي]. الأسماء بأداتها (der/die/das) عشان الجنس يفضل معاها. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});
  var W = (DE.words = DE.words || []);

  W.push({ t: "أول ٥٠ كلمة: الأكثر استخدامًا", w: [
    ["der", "الـ (مذكر)"], ["die", "الـ (مؤنث / جمع)"], ["das", "الـ (محايد)"], ["ein", "أداة تنكير (مذكر/محايد)"], ["eine", "أداة تنكير (مؤنث)"],
    ["und", "و"], ["oder", "أو"], ["aber", "لكن"], ["denn", "لأن"], ["weil", "لأن (جملة ثانوية)"],
    ["ich", "أنا"], ["du", "أنت"], ["er", "هو"], ["sie", "هي / هم"], ["es", "هو (لغير العاقل)"],
    ["wir", "احنا"], ["ihr", "أنتم"], ["Sie", "حضرتك"], ["man", "المرء"], ["nicht", "مش"],
    ["sein", "يكون"], ["haben", "يملك"], ["werden", "يبقى / يصير"], ["machen", "يعمل"], ["gehen", "يمشي / يروح"],
    ["kommen", "يجي"], ["sehen", "يشوف"], ["sagen", "يقول"], ["sprechen", "يتكلم"], ["geben", "يدي"],
    ["nehmen", "ياخد"], ["wollen", "عايز"], ["können", "يقدر"], ["müssen", "لازم"], ["dürfen", "مسموح له"],
    ["in", "في"], ["an", "على / عند"], ["auf", "على"], ["mit", "مع"], ["ohne", "من غير"],
    ["für", "عشان"], ["von", "من"], ["zu", "إلى"], ["bei", "عند"], ["nach", "بعد / إلى"],
    ["sehr", "جدًا"], ["viel", "كتير"], ["wenig", "قليل"], ["auch", "كمان"], ["noch", "لسه"]
  ]});

  W.push({ t: "٥١ إلى ١٠٠: البيت والعيلة", w: [
    ["das Haus", "البيت"], ["die Wohnung", "الشقة"], ["das Zimmer", "الأوضة"], ["die Küche", "المطبخ"], ["das Bad", "الحمام"],
    ["das Wohnzimmer", "الصالة"], ["die Tür", "الباب"], ["das Fenster", "الشباك"], ["das Bett", "السرير"], ["der Tisch", "الترابيزة"],
    ["der Stuhl", "الكرسي"], ["die Wand", "الحيطة"], ["der Boden", "الأرضية"], ["die Treppe", "السلم"], ["der Garten", "الجنينة"],
    ["die Familie", "العيلة"], ["der Vater", "الأب"], ["die Mutter", "الأم"], ["die Eltern", "الوالدين"], ["der Bruder", "الأخ"],
    ["die Schwester", "الأخت"], ["der Sohn", "الابن"], ["die Tochter", "البنت"], ["das Kind", "الطفل"], ["der Mann", "الراجل / الزوج"],
    ["die Frau", "الست / الزوجة"], ["der Großvater", "الجد"], ["die Großmutter", "الجدة"], ["der Onkel", "العم / الخال"], ["die Tante", "العمة / الخالة"],
    ["der Cousin", "ابن العم"], ["die Cousine", "بنت العم"], ["der Freund", "الصاحب"], ["die Freundin", "الصاحبة"], ["der Nachbar", "الجار"],
    ["der Schlüssel", "المفتاح"], ["der Spiegel", "المراية"], ["die Lampe", "اللمبة"], ["der Teppich", "السجادة"], ["der Vorhang", "الستارة"],
    ["der Schrank", "الدولاب"], ["der Kühlschrank", "الثلاجة"], ["die Dusche", "الدش"], ["der Balkon", "البلكونة"], ["die Etage", "الدور"],
    ["die Decke", "السقف / البطانية"], ["der Hof", "الحوش"], ["die Garage", "الجراج"], ["die Straße", "الشارع"], ["das Sofa", "الكنبة"]
  ]});

  W.push({ t: "١٠١ إلى ١٥٠: الأكل والشرب", w: [
    ["das Brot", "العيش"], ["das Wasser", "المية"], ["die Milch", "اللبن"], ["der Kaffee", "القهوة"], ["der Tee", "الشاي"],
    ["der Zucker", "السكر"], ["das Salz", "الملح"], ["der Reis", "الرز"], ["das Fleisch", "اللحمة"], ["das Hähnchen", "الفراخ"],
    ["der Fisch", "السمك"], ["das Ei", "البيضة"], ["der Käse", "الجبنة"], ["die Butter", "الزبدة"], ["das Öl", "الزيت"],
    ["das Obst", "الفاكهة"], ["der Apfel", "التفاحة"], ["die Banane", "الموزة"], ["die Orange", "البرتقانة"], ["die Zitrone", "الليمون"],
    ["die Tomate", "الطماطم"], ["die Kartoffel", "البطاطس"], ["die Zwiebel", "البصل"], ["der Knoblauch", "التوم"], ["die Karotte", "الجزر"],
    ["der Salat", "السلطة"], ["die Suppe", "الشوربة"], ["der Kuchen", "التورتة"], ["die Schokolade", "الشوكولاتة"], ["das Eis", "الآيس كريم"],
    ["der Saft", "العصير"], ["der Wein", "النبيت"], ["das Bier", "البيرة"], ["das Frühstück", "الفطار"], ["das Mittagessen", "الغدا"],
    ["das Abendessen", "العشا"], ["das Restaurant", "المطعم"], ["die Speisekarte", "المنيو"], ["die Rechnung", "الحساب"], ["der Teller", "الطبق"],
    ["die Gabel", "الشوكة"], ["das Messer", "السكينة"], ["der Löffel", "المعلقة"], ["das Glas", "الكوباية"], ["die Tasse", "الفنجان"],
    ["die Flasche", "الإزازة"], ["der Markt", "السوق"], ["die Bäckerei", "المخبز"], ["der Supermarkt", "السوبر ماركت"], ["das Geschäft", "المحل"]
  ]});

  W.push({ t: "١٥١ إلى ٢٠٠: الأرقام والوقت", w: [
    ["eins", "واحد"], ["zwei", "اتنين"], ["drei", "تلاتة"], ["vier", "أربعة"], ["fünf", "خمسة"],
    ["sechs", "ستة"], ["sieben", "سبعة"], ["acht", "تمانية"], ["neun", "تسعة"], ["zehn", "عشرة"],
    ["elf", "حداشر"], ["zwölf", "اتناشر"], ["dreizehn", "تلتاشر"], ["vierzehn", "أربعتاشر"], ["fünfzehn", "خمستاشر"],
    ["sechzehn", "ستاشر"], ["zwanzig", "عشرين"], ["dreißig", "تلاتين"], ["vierzig", "أربعين"], ["fünfzig", "خمسين"],
    ["sechzig", "ستين"], ["hundert", "مية"], ["tausend", "ألف"], ["erste", "الأول"], ["zweite", "التاني"],
    ["der Tag", "اليوم"], ["die Woche", "الأسبوع"], ["der Monat", "الشهر"], ["das Jahr", "السنة"], ["die Stunde", "الساعة"],
    ["die Minute", "الدقيقة"], ["der Morgen", "الصبح"], ["der Mittag", "الضهر"], ["der Abend", "بالليل"], ["die Nacht", "الليل"],
    ["heute", "النهاردة"], ["gestern", "امبارح"], ["morgen", "بكرة"], ["jetzt", "دلوقتي"], ["immer", "دايمًا"],
    ["nie", "أبدًا"], ["oft", "كتير"], ["manchmal", "ساعات"], ["schon", "خلاص / قبل كده"], ["bald", "قريب"],
    ["Montag", "الاتنين"], ["Dienstag", "التلات"], ["Mittwoch", "الأربع"], ["Donnerstag", "الخميس"], ["Freitag", "الجمعة"]
  ]});
})();
