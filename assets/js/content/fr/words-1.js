/* لغة كل يوم — الفرنسية: الكلمات ١–٢٠٠
   كل كلمة: [الفرنسي، العربي]. الأسماء مكتوبة بأداتها (le/la) عشان الجنس يفضل معاها. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var W = (FR.words = FR.words || []);

  W.push({ t: "أول ٥٠ كلمة: الأكثر استخدامًا", w: [
    ["le", "الـ (مذكر)"], ["la", "الـ (مؤنث)"], ["les", "الـ (جمع)"], ["un", "واحد / أداة تنكير مذكر"], ["une", "واحدة / أداة تنكير مؤنث"],
    ["et", "و"], ["ou", "أو"], ["mais", "لكن"], ["donc", "يعني / إذن"], ["car", "لأن"],
    ["je", "أنا"], ["tu", "أنت"], ["il", "هو"], ["elle", "هي"], ["nous", "احنا"],
    ["vous", "أنتم / حضرتك"], ["ils", "هم (مذكر)"], ["elles", "هن"], ["on", "المرء / احنا (عامية)"], ["ce", "ده / هذا"],
    ["être", "يكون"], ["avoir", "يملك / عنده"], ["faire", "يعمل"], ["aller", "يروح"], ["venir", "يجي"],
    ["pouvoir", "يقدر"], ["vouloir", "عايز"], ["devoir", "لازم عليه"], ["savoir", "يعرف"], ["voir", "يشوف"],
    ["dire", "يقول"], ["parler", "يتكلم"], ["prendre", "ياخد"], ["donner", "يدي"], ["mettre", "يحط"],
    ["à", "إلى / في"], ["de", "من / بتاع"], ["en", "في / بـ"], ["dans", "جوه"], ["sur", "على"],
    ["sous", "تحت"], ["avec", "مع"], ["sans", "من غير"], ["pour", "عشان"], ["par", "بواسطة / عن طريق"],
    ["ne … pas", "مش (نفي)"], ["très", "جدًا"], ["beaucoup", "كتير"], ["peu", "قليل"], ["aussi", "كمان"]
  ]});

  W.push({ t: "٥١ إلى ١٠٠: البيت والعيلة", w: [
    ["la maison", "البيت"], ["l'appartement", "الشقة"], ["la chambre", "الأوضة"], ["la cuisine", "المطبخ"], ["la salle de bain", "الحمام"],
    ["le salon", "الصالة"], ["la porte", "الباب"], ["la fenêtre", "الشباك"], ["le lit", "السرير"], ["la table", "الترابيزة"],
    ["la chaise", "الكرسي"], ["le mur", "الحيطة"], ["le toit", "السطح"], ["l'escalier", "السلم"], ["le jardin", "الجنينة"],
    ["la famille", "العيلة"], ["le père", "الأب"], ["la mère", "الأم"], ["les parents", "الوالدين"], ["le frère", "الأخ"],
    ["la sœur", "الأخت"], ["le fils", "الابن"], ["la fille", "البنت"], ["l'enfant", "الطفل"], ["le mari", "الزوج"],
    ["la femme", "الزوجة / الست"], ["le grand-père", "الجد"], ["la grand-mère", "الجدة"], ["l'oncle", "العم / الخال"], ["la tante", "العمة / الخالة"],
    ["le cousin", "ابن العم"], ["la cousine", "بنت العم"], ["l'ami", "الصاحب"], ["le voisin", "الجار"], ["le bébé", "البيبي"],
    ["la clé", "المفتاح"], ["le miroir", "المراية"], ["la lampe", "اللمبة"], ["le tapis", "السجادة"], ["le rideau", "الستارة"],
    ["l'armoire", "الدولاب"], ["le frigo", "الثلاجة"], ["la douche", "الدش"], ["les toilettes", "التواليت"], ["le balcon", "البلكونة"],
    ["l'étage", "الدور"], ["la cheminée", "المدخنة"], ["la cour", "الحوش"], ["le garage", "الجراج"], ["la rue", "الشارع"]
  ]});

  W.push({ t: "١٠١ إلى ١٥٠: الأكل والشرب", w: [
    ["le pain", "العيش"], ["l'eau", "المية"], ["le lait", "اللبن"], ["le café", "القهوة"], ["le thé", "الشاي"],
    ["le sucre", "السكر"], ["le sel", "الملح"], ["le riz", "الرز"], ["la viande", "اللحمة"], ["le poulet", "الفراخ"],
    ["le poisson", "السمك"], ["l'œuf", "البيضة"], ["le fromage", "الجبنة"], ["le beurre", "الزبدة"], ["l'huile", "الزيت"],
    ["le fruit", "الفاكهة"], ["la pomme", "التفاحة"], ["la banane", "الموزة"], ["l'orange", "البرتقانة"], ["le citron", "الليمون"],
    ["la tomate", "الطماطم"], ["la pomme de terre", "البطاطس"], ["l'oignon", "البصل"], ["l'ail", "التوم"], ["la carotte", "الجزر"],
    ["la salade", "السلطة"], ["la soupe", "الشوربة"], ["le gâteau", "التورتة"], ["le chocolat", "الشوكولاتة"], ["la glace", "الآيس كريم"],
    ["le jus", "العصير"], ["le vin", "النبيت"], ["la bière", "البيرة"], ["le petit-déjeuner", "الفطار"], ["le déjeuner", "الغدا"],
    ["le dîner", "العشا"], ["le restaurant", "المطعم"], ["le menu", "المنيو"], ["l'addition", "الحساب"], ["le plat", "الطبق"],
    ["la fourchette", "الشوكة"], ["le couteau", "السكينة"], ["la cuillère", "المعلقة"], ["l'assiette", "الطبق (الصحن)"], ["le verre", "الكوباية"],
    ["la tasse", "الفنجان"], ["la bouteille", "الإزازة"], ["le marché", "السوق"], ["la boulangerie", "المخبز"], ["le supermarché", "السوبر ماركت"]
  ]});

  W.push({ t: "١٥١ إلى ٢٠٠: الوقت والأرقام", w: [
    ["le tiroir", "الدرج"], ["deux", "اتنين"], ["trois", "تلاتة"], ["quatre", "أربعة"], ["cinq", "خمسة"],
    ["six", "ستة"], ["sept", "سبعة"], ["huit", "تمانية"], ["neuf", "تسعة"], ["dix", "عشرة"],
    ["onze", "حداشر"], ["douze", "اتناشر"], ["treize", "تلتاشر"], ["quatorze", "أربعتاشر"], ["quinze", "خمستاشر"],
    ["seize", "ستاشر"], ["vingt", "عشرين"], ["trente", "تلاتين"], ["quarante", "أربعين"], ["cinquante", "خمسين"],
    ["soixante", "ستين"], ["cent", "مية"], ["mille", "ألف"], ["premier", "الأول"], ["deuxième", "التاني"],
    ["le jour", "اليوم"], ["la semaine", "الأسبوع"], ["le mois", "الشهر"], ["l'année", "السنة"], ["l'heure", "الساعة"],
    ["la minute", "الدقيقة"], ["le matin", "الصبح"], ["l'après-midi", "بعد الظهر"], ["le soir", "بالليل"], ["la nuit", "الليل"],
    ["aujourd'hui", "النهاردة"], ["hier", "امبارح"], ["demain", "بكرة"], ["maintenant", "دلوقتي"], ["toujours", "دايمًا"],
    ["jamais", "أبدًا"], ["souvent", "كتير / غالبًا"], ["parfois", "ساعات"], ["déjà", "قبل كده"], ["bientôt", "قريب"],
    ["lundi", "الاتنين"], ["mardi", "التلات"], ["mercredi", "الأربع"], ["jeudi", "الخميس"], ["vendredi", "الجمعة"]
  ]});
})();
