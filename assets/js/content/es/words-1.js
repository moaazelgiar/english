/* لغة كل يوم — الإسبانية: الكلمات ١–٥٠٠
   كل كلمة: [الإسباني، العربي]. الأسماء بأداتها عشان الجنس يفضل معاها. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});
  var W = (ES.words = ES.words || []);

  W.push({ t: "أول ٥٠ كلمة: الأكثر استخدامًا", w: [
    ["el", "الـ (مذكر)"], ["la", "الـ (مؤنث)"], ["los", "الـ (جمع مذكر)"], ["las", "الـ (جمع مؤنث)"], ["un", "أداة تنكير مذكر"],
    ["una", "أداة تنكير مؤنث"], ["y", "و"], ["o", "أو"], ["pero", "لكن"], ["porque", "لأن"],
    ["yo", "أنا"], ["tú", "أنت"], ["él", "هو"], ["ella", "هي"], ["nosotros", "احنا"],
    ["vosotros", "أنتم (إسبانيا)"], ["ellos", "هم"], ["usted", "حضرتك"], ["no", "مش"], ["muy", "جدًا"],
    ["ser", "يكون (هوية)"], ["estar", "يكون (حالة)"], ["tener", "يملك"], ["hacer", "يعمل"], ["ir", "يروح"],
    ["venir", "يجي"], ["poder", "يقدر"], ["querer", "عايز"], ["deber", "لازم عليه"], ["saber", "يعرف"],
    ["ver", "يشوف"], ["decir", "يقول"], ["hablar", "يتكلم"], ["tomar", "ياخد"], ["dar", "يدي"],
    ["en", "في"], ["a", "إلى / في"], ["de", "من / بتاع"], ["con", "مع"], ["sin", "من غير"],
    ["para", "عشان"], ["por", "بسبب / عن طريق"], ["sobre", "على / حول"], ["entre", "بين"], ["también", "كمان"],
    ["todavía", "لسه"], ["siempre", "دايمًا"], ["nunca", "أبدًا"], ["mucho", "كتير"], ["poco", "قليل"]
  ]});

  W.push({ t: "٥١ إلى ١٠٠: البيت والعيلة", w: [
    ["la casa", "البيت"], ["el piso", "الشقة"], ["la habitación", "الأوضة"], ["la cocina", "المطبخ"], ["el baño", "الحمام"],
    ["el salón", "الصالة"], ["la puerta", "الباب"], ["la ventana", "الشباك"], ["la cama", "السرير"], ["la mesa", "الترابيزة"],
    ["la silla", "الكرسي"], ["la pared", "الحيطة"], ["el suelo", "الأرضية"], ["la escalera", "السلم"], ["el jardín", "الجنينة"],
    ["la familia", "العيلة"], ["el padre", "الأب"], ["la madre", "الأم"], ["los padres", "الوالدين"], ["el hermano", "الأخ"],
    ["la hermana", "الأخت"], ["el hijo", "الابن"], ["la hija", "البنت"], ["el niño", "الطفل"], ["el marido", "الزوج"],
    ["la mujer", "الزوجة / الست"], ["el abuelo", "الجد"], ["la abuela", "الجدة"], ["el tío", "العم / الخال"], ["la tía", "العمة / الخالة"],
    ["el primo", "ابن العم"], ["la prima", "بنت العم"], ["el amigo", "الصاحب"], ["la amiga", "الصاحبة"], ["el vecino", "الجار"],
    ["la llave", "المفتاح"], ["el espejo", "المراية"], ["la lámpara", "اللمبة"], ["la alfombra", "السجادة"], ["la cortina", "الستارة"],
    ["el armario", "الدولاب"], ["la nevera", "الثلاجة"], ["la ducha", "الدش"], ["el balcón", "البلكونة"], ["la planta", "الدور"],
    ["el techo", "السقف"], ["el patio", "الحوش"], ["el garaje", "الجراج"], ["la calle", "الشارع"], ["el sofá", "الكنبة"]
  ]});

  W.push({ t: "١٠١ إلى ١٥٠: الأكل والشرب", w: [
    ["el pan", "العيش"], ["el agua", "المية"], ["la leche", "اللبن"], ["el café", "القهوة"], ["el té", "الشاي"],
    ["el azúcar", "السكر"], ["la sal", "الملح"], ["el arroz", "الرز"], ["la carne", "اللحمة"], ["el pollo", "الفراخ"],
    ["el pescado", "السمك"], ["el huevo", "البيضة"], ["el queso", "الجبنة"], ["la mantequilla", "الزبدة"], ["el aceite", "الزيت"],
    ["la fruta", "الفاكهة"], ["la manzana", "التفاحة"], ["el plátano", "الموزة"], ["la naranja", "البرتقانة"], ["el limón", "الليمون"],
    ["el tomate", "الطماطم"], ["la patata", "البطاطس"], ["la cebolla", "البصل"], ["el ajo", "التوم"], ["la zanahoria", "الجزر"],
    ["la ensalada", "السلطة"], ["la sopa", "الشوربة"], ["la tarta", "التورتة"], ["el chocolate", "الشوكولاتة"], ["el helado", "الآيس كريم"],
    ["el zumo", "العصير"], ["el vino", "النبيت"], ["la cerveza", "البيرة"], ["el desayuno", "الفطار"], ["la comida", "الغدا"],
    ["la cena", "العشا"], ["el restaurante", "المطعم"], ["la carta", "المنيو"], ["la cuenta", "الحساب"], ["el plato", "الطبق"],
    ["el tenedor", "الشوكة"], ["el cuchillo", "السكينة"], ["la cuchara", "المعلقة"], ["el vaso", "الكوباية"], ["la taza", "الفنجان"],
    ["la botella", "الإزازة"], ["el mercado", "السوق"], ["la panadería", "المخبز"], ["el supermercado", "السوبر ماركت"], ["la tienda", "المحل"]
  ]});

  W.push({ t: "١٥١ إلى ٢٠٠: الأرقام والوقت", w: [
    ["uno", "واحد"], ["dos", "اتنين"], ["tres", "تلاتة"], ["cuatro", "أربعة"], ["cinco", "خمسة"],
    ["seis", "ستة"], ["siete", "سبعة"], ["ocho", "تمانية"], ["nueve", "تسعة"], ["diez", "عشرة"],
    ["once", "حداشر"], ["doce", "اتناشر"], ["trece", "تلتاشر"], ["catorce", "أربعتاشر"], ["quince", "خمستاشر"],
    ["dieciséis", "ستاشر"], ["veinte", "عشرين"], ["treinta", "تلاتين"], ["cuarenta", "أربعين"], ["cincuenta", "خمسين"],
    ["sesenta", "ستين"], ["cien", "مية"], ["mil", "ألف"], ["primero", "الأول"], ["segundo", "التاني"],
    ["el día", "اليوم"], ["la semana", "الأسبوع"], ["el mes", "الشهر"], ["el año", "السنة"], ["la hora", "الساعة"],
    ["el minuto", "الدقيقة"], ["la mañana", "الصبح"], ["la tarde", "بعد الضهر"], ["la noche", "الليل"], ["la madrugada", "الفجر"],
    ["hoy", "النهاردة"], ["ayer", "امبارح"], ["mañana", "بكرة"], ["ahora", "دلوقتي"], ["luego", "بعدين"],
    ["nunca jamás", "أبدًا"], ["a menudo", "كتير"], ["a veces", "ساعات"], ["ya", "قبل كده"], ["pronto", "قريب"],
    ["lunes", "الاتنين"], ["martes", "التلات"], ["miércoles", "الأربع"], ["jueves", "الخميس"], ["viernes", "الجمعة"]
  ]});

  W.push({ t: "٢٠١ إلى ٢٥٠: أفعال بتستخدمها كل يوم", w: [
    ["comer", "ياكل"], ["beber", "يشرب"], ["dormir", "ينام"], ["levantarse", "يصحى / يقوم"], ["sentarse", "يقعد"],
    ["caminar", "يمشي"], ["correr", "يجري"], ["trabajar", "يشتغل"], ["estudiar", "يدرس"], ["aprender", "يتعلم"],
    ["leer", "يقرأ"], ["escribir", "يكتب"], ["escuchar", "يسمع"], ["oír", "يسمع (بأذنه)"], ["mirar", "يبص"],
    ["buscar", "يدوّر"], ["encontrar", "يلاقي"], ["comprar", "يشتري"], ["vender", "يبيع"], ["pagar", "يدفع"],
    ["abrir", "يفتح"], ["cerrar", "يقفل"], ["empezar", "يبدأ"], ["terminar", "يخلص"], ["esperar", "يستنى"],
    ["responder", "يرد"], ["preguntar", "يسأل"], ["ayudar", "يساعد"], ["pensar", "يفكر"], ["creer", "يعتقد"],
    ["entender", "يفهم"], ["olvidar", "ينسى"], ["recordar", "يفتكر"], ["amar", "يحب بشدة"], ["gustar", "يعجب"],
    ["vivir", "يسكن / يعيش"], ["viajar", "يسافر"], ["salir", "يخرج"], ["llegar", "يوصل"], ["volver", "يرجع"],
    ["entrar", "يدخل"], ["subir", "يطلع"], ["bajar", "ينزل"], ["quedarse", "يقعد / يفضل"], ["caer", "يقع"],
    ["llevar", "يلبس / يشيل"], ["mostrar", "يورّي"], ["explicar", "يشرح"], ["intentar", "يحاول"], ["probar", "يجرب"]
  ]});

  W.push({ t: "٢٥١ إلى ٣٠٠: الجسم والصحة", w: [
    ["el cuerpo", "الجسم"], ["la cabeza", "الراس"], ["el pelo", "الشعر"], ["el ojo", "العين"], ["los ojos", "العيون"],
    ["la nariz", "المناخير"], ["la boca", "البق"], ["la oreja", "الودن"], ["la mano", "الإيد"], ["el brazo", "الدراع"],
    ["la pierna", "الرجل"], ["el pie", "الرِجل (القدم)"], ["la espalda", "الضهر"], ["el estómago", "المعدة"], ["el corazón", "القلب"],
    ["el dedo", "الصباع"], ["el diente", "السنة"], ["la piel", "الجلد"], ["la sangre", "الدم"], ["el hueso", "العظمة"],
    ["la salud", "الصحة"], ["enfermo", "عيان"], ["la enfermedad", "المرض"], ["el dolor", "الوجع"], ["la fiebre", "السخونية"],
    ["el resfriado", "الزكمة"], ["la tos", "الكحة"], ["el médico", "الدكتور"], ["el hospital", "المستشفى"], ["la farmacia", "الصيدلية"],
    ["la medicina", "الدوا"], ["la receta", "الروشتة"], ["cansado", "تعبان"], ["descansar", "يرتاح"], ["la herida", "الجرح"],
    ["curar", "يشفى"], ["respirar", "يتنفس"], ["la cita", "الميعاد"], ["la enfermera", "الممرضة"], ["la urgencia", "الطوارئ"],
    ["la radiografía", "الأشعة"], ["el análisis", "التحليل"], ["la inyección", "الحقنة"], ["la tensión", "الضغط"], ["el peso", "الوزن"],
    ["la altura", "الطول"], ["sano", "سليم"], ["sentirse", "يحس بنفسه"], ["la alergia", "الحساسية"], ["el tratamiento", "العلاج"]
  ]});

  W.push({ t: "٣٠١ إلى ٣٥٠: الملابس والألوان", w: [
    ["la ropa", "الهدوم"], ["la camisa", "القميص"], ["los pantalones", "البنطلون"], ["el vestido", "الفستان"], ["la falda", "الجيبة"],
    ["el abrigo", "البالطو"], ["la chaqueta", "الجاكيت"], ["el jersey", "البلوفر"], ["la camiseta", "التشيرت"], ["los zapatos", "الجزم"],
    ["los calcetines", "الشرابات"], ["la gorra", "الكاب"], ["el sombrero", "القبعة"], ["la bufanda", "السكارف"], ["los guantes", "الجوانتي"],
    ["el cinturón", "الحزام"], ["el bolso", "الشنطة"], ["las gafas", "النظارة"], ["el reloj", "الساعة"], ["las joyas", "الحُلي"],
    ["rojo", "أحمر"], ["azul", "أزرق"], ["verde", "أخضر"], ["amarillo", "أصفر"], ["negro", "أسود"],
    ["blanco", "أبيض"], ["gris", "رمادي"], ["marrón", "بني"], ["rosa", "وردي"], ["morado", "بنفسجي"],
    ["naranja", "برتقالي"], ["claro", "فاتح"], ["oscuro", "غامق"], ["el color", "اللون"], ["la talla", "المقاس"],
    ["llevar puesto", "لابس"], ["probarse", "يقيس"], ["quitarse", "يقلع"], ["ponerse", "يلبس"], ["caro", "غالي"],
    ["barato", "رخيص"], ["la moda", "الموضة"], ["los grandes almacenes", "المحل الكبير"], ["la caja", "الكاشير"], ["el probador", "غرفة القياس"],
    ["el número de zapato", "مقاس الجزم"], ["nuevo", "جديد"], ["de segunda mano", "مستعمل"], ["elegante", "أنيق"], ["cómodo", "مريح"]
  ]});

  W.push({ t: "٣٥١ إلى ٤٠٠: المدينة والمواصلات", w: [
    ["la ciudad", "المدينة"], ["el pueblo", "القرية"], ["el barrio", "الحي"], ["el centro", "وسط البلد"], ["la plaza", "الميدان"],
    ["la avenida", "الجادة"], ["el puente", "الكوبري"], ["el cruce", "التقاطع"], ["el semáforo", "إشارة المرور"], ["la estación", "محطة القطر"],
    ["la parada", "موقف الأتوبيس"], ["el metro", "المترو"], ["el autobús", "الأتوبيس"], ["el tren", "القطر"], ["el avión", "الطيارة"],
    ["el aeropuerto", "المطار"], ["el taxi", "التاكسي"], ["el coche", "العربية"], ["la bicicleta", "العجلة"], ["la moto", "الموتوسيكل"],
    ["el barco", "المركب"], ["el billete", "التذكرة"], ["el horario", "جدول المواعيد"], ["el andén", "الرصيف"], ["el correo", "البوسطة"],
    ["el banco", "البنك"], ["el hotel", "الفندق"], ["el museo", "المتحف"], ["el cine", "السينما"], ["el teatro", "المسرح"],
    ["el parque", "الحديقة العامة"], ["la biblioteca", "المكتبة"], ["la escuela", "المدرسة"], ["la universidad", "الجامعة"], ["la mezquita", "الجامع"],
    ["la iglesia", "الكنيسة"], ["el ayuntamiento", "البلدية"], ["la policía", "الشرطة"], ["todo recto", "على طول"], ["a la derecha", "يمين"],
    ["a la izquierda", "شمال"], ["lejos", "بعيد"], ["cerca", "قريب"], ["aquí", "هنا"], ["allí", "هناك"],
    ["el mapa", "الخريطة"], ["el camino", "الطريق"], ["perdido", "تايه"], ["la esquina", "الناصية"], ["la dirección", "الاتجاه"]
  ]});

  W.push({ t: "٤٠١ إلى ٤٥٠: المدرسة والتعليم", w: [
    ["el estudiante", "الطالب"], ["el profesor", "المدرس"], ["la clase", "الفصل"], ["la lección", "الدرس"], ["el curso", "الكورس"],
    ["el libro", "الكتاب"], ["el cuaderno", "الكشكول"], ["el bolígrafo", "القلم"], ["el lápiz", "القلم الرصاص"], ["la goma", "الأستيكة"],
    ["la regla", "المسطرة"], ["la mochila", "الشنطة"], ["la pizarra", "السبورة"], ["la página", "الصفحة"], ["la tarea", "الواجب"],
    ["el examen", "الامتحان"], ["la nota", "الدرجة"], ["el resultado", "النتيجة"], ["la pregunta", "السؤال"], ["la respuesta", "الإجابة"],
    ["el ejercicio", "التمرين"], ["la gramática", "القواعد"], ["el vocabulario", "المفردات"], ["la pronunciación", "النطق"], ["la frase", "الجملة"],
    ["la palabra", "الكلمة"], ["el idioma", "اللغة"], ["el inglés", "الإنجليزي"], ["el español", "الإسباني"], ["el árabe", "العربي"],
    ["el recreo", "الفُسحة"], ["el diploma", "الشهادة"], ["aprobar", "ينجح"], ["suspender", "يفشل"], ["repasar", "يراجع"],
    ["de memoria", "عن ظهر قلب"], ["aclarar", "يوضّح"], ["el error", "الغلطة"], ["corregir", "يصحح"], ["el nivel", "المستوى"],
    ["el progreso", "التقدم"], ["el esfuerzo", "المجهود"], ["la paciencia", "الصبر"], ["la práctica", "الممارسة"], ["el consejo", "النصيحة"],
    ["el objetivo", "الهدف"], ["motivado", "متحمس"], ["trabajador", "مجتهد"], ["perezoso", "كسول"], ["la formación", "التدريب"]
  ]});

  W.push({ t: "٤٥١ إلى ٥٠٠: الشغل والفلوس", w: [
    ["el trabajo", "الشغل"], ["el empleo", "الوظيفة"], ["la profesión", "المهنة"], ["la oficina", "المكتب"], ["la empresa", "الشركة"],
    ["el jefe", "المدير"], ["el compañero", "الزميل"], ["el sueldo", "المرتب"], ["el dinero", "الفلوس"], ["el precio", "السعر"],
    ["gratis", "ببلاش"], ["ganar", "يكسب"], ["gastar", "يصرف"], ["ahorrar", "يوفر"], ["la cuenta bancaria", "الحساب البنكي"],
    ["la tarjeta", "الكارت"], ["el efectivo", "الكاش"], ["el cambio", "الفكة"], ["la factura", "الفاتورة"], ["el recibo", "الإيصال"],
    ["el impuesto", "الضريبة"], ["el descuento", "الخصم"], ["la oferta", "العرض"], ["el contrato", "العقد"], ["la reunión", "الاجتماع"],
    ["el proyecto", "المشروع"], ["el plazo", "المدة النهائية"], ["contratar", "يوظّف"], ["dimitar", "يستقيل"], ["la pausa", "البريك"],
    ["la carrera", "المسار المهني"], ["la experiencia", "الخبرة"], ["la habilidad", "المهارة"], ["el currículum", "السيرة الذاتية"], ["la entrevista", "المقابلة"],
    ["el cliente", "العميل"], ["el proveedor", "المورّد"], ["el pedido", "الطلب"], ["la entrega", "التوصيل"], ["el stock", "المخزون"],
    ["asequible", "رخيص / مناسب"], ["de calidad", "عالي الجودة"], ["el servicio", "الخدمة"], ["la confianza", "الثقة"], ["la responsabilidad", "المسؤولية"],
    ["autónomo", "مستقل"], ["la solicitud", "طلب التوظيف"], ["las horas extras", "الساعات الإضافية"], ["la jubilación", "المعاش"], ["la huelga", "الإضراب"]
  ]});
})();
