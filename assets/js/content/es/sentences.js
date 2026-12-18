/* لغة كل يوم — الإسبانية: أهم ٣٠٠ جملة، مرتّبة من الأكثر استخدامًا. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});
  var S = (ES.sentences = ES.sentences || []);

  S.push({ t: "التحيات والتعريف بالنفس", s: [
    ["Buenos días, ¿cómo está?", "صباح الخير، إزيك؟"],
    ["Hola, ¿cómo estás?", "أهلاً، إيه الأخبار؟"],
    ["Me llamo Ahmed.", "اسمي أحمد."],
    ["Mucho gusto en conocerle.", "تشرّفت بمعرفتك."],
    ["Soy egipcio.", "أنا مصري."],
    ["Tengo veinticinco años.", "عندي خمسة وعشرين سنة."],
    ["Vivo en El Cairo.", "أنا ساكن في القاهرة."],
    ["Trabajo en un banco.", "بشتغل في بنك."],
    ["Estudio en la universidad.", "أنا طالب في الجامعة."],
    ["Hablo un poco de español.", "بتكلم إسباني شوية."],
    ["¿Cómo se llama usted?", "اسم حضرتك إيه؟"],
    ["¿De dónde es usted?", "حضرتك منين؟"],
    ["Mucho gusto, yo soy Sara.", "تشرّفت، أنا سارة."],
    ["¡Que tengas un buen día!", "يوم سعيد!"],
    ["Hasta pronto, ¡adiós!", "أشوفك قريب، سلام!"]
  ]});

  S.push({ t: "الطلب بأدب", s: [
    ["Disculpe, ¿puede ayudarme?", "لو سمحت، ممكن تساعدني؟"],
    ["Quisiera un café, por favor.", "عايز قهوة، لو سمحت."],
    ["¿Puede repetirlo más despacio?", "ممكن تعيد على مهل؟"],
    ["Disculpe, ¿puedo preguntarle algo?", "لو سمحت، ممكن أسألك حاجة؟"],
    ["¿Puede explicármelo, por favor?", "ممكن تشرحلي، لو سمحت؟"],
    ["Quisiera reservar una mesa para dos.", "عايز أحجز ترابيزة لاتنين."],
    ["Estoy buscando la estación, por favor.", "بدوّر على المحطة، لو سمحت."],
    ["¿Puede hablar más alto?", "ممكن تتكلم بصوت أعلى؟"],
    ["¿Tiene un minuto?", "عندك دقيقة؟"],
    ["Quisiera pagar, por favor.", "عايز أدفع، لو سمحت."],
    ["¿Me trae la cuenta?", "ممكن الحساب؟"],
    ["Un momento, por favor.", "لحظة واحدة، لو سمحت."],
    ["¿Puedo entrar?", "ممكن أدخل؟"],
    ["¿Tiene cambio?", "عندك فكة؟"],
    ["Muchas gracias por su ayuda.", "شكرًا جزيلًا على مساعدتك."]
  ]});

  S.push({ t: "السؤال عن الطريق", s: [
    ["¿Dónde está la estación, por favor?", "فين محطة القطر، لو سمحت؟"],
    ["¿Está lejos de aquí?", "بعيد من هنا؟"],
    ["Gire a la derecha en el semáforo.", "خد يمين عند الإشارة."],
    ["Siga todo recto.", "كمّل على طول."],
    ["Está a cinco minutos a pie.", "ده خمس دقايق مشي."],
    ["Me he perdido, ¿puede ayudarme?", "أنا تايه، ممكن تساعدني؟"],
    ["¿Qué autobús va al centro?", "أنهي أتوبيس بيروح وسط البلد؟"],
    ["¿Dónde está la parada del autobús?", "فين موقف الأتوبيس؟"],
    ["¿Está cerca de la plaza?", "قريب من الميدان؟"],
    ["Tome la segunda calle a la izquierda.", "خد تاني شارع شمال."],
    ["Está enfrente del banco.", "ده مقابل البنك."],
    ["Está justo detrás de la mezquita.", "ده ورا الجامع على طول."],
    ["¿Cuánto tiempo se tarda?", "بياخد وقت قد إيه؟"],
    ["Estoy buscando esta dirección.", "بدوّر على العنوان ده."],
    ["Gracias, ¡que tenga un buen día!", "شكرًا، يوم سعيد!"]
  ]});

  S.push({ t: "المطعم والكافيه", s: [
    ["Una mesa para dos, por favor.", "ترابيزة لاتنين، لو سمحت."],
    ["Quisiera ver el menú.", "عايز أشوف المنيو."],
    ["¿Qué me recomienda?", "بترشح إيه؟"],
    ["Voy a tomar el pollo asado.", "هاخد الفراخ المشوية."],
    ["Sin cebolla, por favor.", "من غير بصل، لو سمحت."],
    ["¿Es picante?", "ده حرّاق؟"],
    ["Un vaso de agua, por favor.", "كوباية مية، لو سمحت."],
    ["Estaba delicioso, gracias.", "كان لذيذ، شكرًا."],
    ["Quisiera un té con leche.", "عايز شاي بلبن."],
    ["La cuenta, por favor.", "الحساب، لو سمحت."],
    ["¿Está incluido el servicio?", "الخدمة داخلة في الحساب؟"],
    ["Soy vegetariano.", "أنا نباتي."],
    ["¿Tienen algún plato sin carne?", "عندكم طبق من غير لحمة؟"],
    ["¿Puedo pagar con tarjeta?", "ممكن أدفع بالكارت؟"],
    ["Estaba todo perfecto, volveremos.", "كان كله ممتاز، هنرجع تاني."]
  ]});

  S.push({ t: "التسوق", s: [
    ["¿Cuánto cuesta?", "ده بكام؟"],
    ["Es demasiado caro.", "ده غالي أوي."],
    ["¿Hay descuento?", "فيه خصم؟"],
    ["Estoy buscando una camisa azul.", "بدوّر على قميص أزرق."],
    ["¿Qué talla usa?", "مقاسك إيه؟"],
    ["¿Puedo probármelo?", "ممكن أقيسه؟"],
    ["No me queda bien.", "ده مش على مقاسي."],
    ["¿Tienen otro color?", "عندكم لون تاني؟"],
    ["Me llevo este.", "هاخد ده."],
    ["Quisiera cambiarlo.", "عايز أستبدله."],
    ["¿Dónde está la caja?", "فين الكاشير؟"],
    ["Solo estoy mirando, gracias.", "بتفرج بس، شكرًا."],
    ["¿Está en oferta?", "ده في العرض؟"],
    ["¿Puedo pagar en efectivo?", "ممكن أدفع كاش؟"],
    ["Gracias, volveré.", "شكرًا، هرجع تاني."]
  ]});

  S.push({ t: "الفندق والحجز", s: [
    ["Tengo una reserva a nombre de Hassan.", "عندي حجز باسم حسن."],
    ["¿Tienen una habitación libre?", "عندكم أوضة فاضية؟"],
    ["Para dos noches, por favor.", "لمدة ليلتين، لو سمحت."],
    ["¿Está incluido el desayuno?", "الفطار داخل؟"],
    ["¿A qué hora es la salida?", "الساعة كام الخروج؟"],
    ["¿Funciona bien el wifi?", "الواي فاي شغال كويس؟"],
    ["La habitación está en el tercer piso.", "الأوضة في الدور التالت."],
    ["¿Puede llamarme un taxi?", "ممكن تناديلي تاكسي؟"],
    ["El aire acondicionado no funciona.", "التكييف مش شغال."],
    ["Quisiera cambiar de habitación.", "عايز أغير الأوضة."],
    ["¿Dónde está el ascensor?", "فين الأسانسير؟"],
    ["Quisiera dejar el equipaje.", "عايز أسيب شنطي."],
    ["El pago se hace a la llegada.", "الدفع عند الوصول."],
    ["Gracias por su acogida.", "شكرًا على استقبالكم."],
    ["Quisiera cancelar la reserva.", "عايز ألغي الحجز."]
  ]});

  S.push({ t: "المواعيد والوقت", s: [
    ["¿Qué hora es?", "الساعة كام؟"],
    ["Son las tres y media.", "الساعة تلاتة ونص."],
    ["¿A qué hora nos vemos?", "نتقابل الساعة كام؟"],
    ["Llego tarde, lo siento.", "أنا متأخر، آسف."],
    ["Llego en diez minutos.", "هوصل بعد عشر دقايق."],
    ["¿Puede esperar un momento?", "ممكن تستنى شوية؟"],
    ["¿A qué hora es la cita?", "الميعاد الساعة كام؟"],
    ["Mañana por la tarde estoy libre.", "أنا فاضي بكرة بعد الضهر."],
    ["¿Te viene bien el jueves a las seis?", "يناسبك الخميس الساعة ستة؟"],
    ["Lo siento, no puedo ir.", "آسف، مش هقدر أجي."],
    ["¿Podemos dejarlo para mañana?", "نقدر نأجل لبكرة؟"],
    ["Llegaré un poco antes.", "هكون جاي بدري شوية."],
    ["La tienda cierra a las ocho.", "المحل بيقفل الساعة تمانية."],
    ["¿Cuánto se tarda?", "بياخد وقت قد إيه؟"],
    ["Démonos prisa, por favor.", "خلينا نستعجل، لو سمحت."]
  ]});

  S.push({ t: "في الشغل", s: [
    ["Trabajo de nueve a cinco.", "بشتغل من تسعة لخمسة."],
    ["Tengo una reunión esta mañana.", "عندي اجتماع الصبح."],
    ["¿Puede mandarme el archivo?", "ممكن تبعتلي الملف؟"],
    ["Estoy terminando el informe.", "أنا بخلص التقرير دلوقتي."],
    ["El proyecto va bien.", "المشروع ماشي كويس."],
    ["Necesito más tiempo.", "محتاج وقت أكتر."],
    ["¿Hablamos mañana por la mañana?", "نتكلم فيه بكرة الصبح؟"],
    ["Ahora no estoy disponible.", "مش فاضي دلوقتي."],
    ["Gracias por su trabajo.", "شكرًا على شغلك."],
    ["Yo me encargo.", "أنا هتولى الموضوع."],
    ["Tenemos que respetar el plazo.", "لازم نحترم الميعاد."],
    ["La semana que viene estoy de vacaciones.", "أنا في أجازة الأسبوع الجاي."],
    ["El cliente ha aceptado la oferta.", "العميل وافق على العرض."],
    ["Tenemos una reunión a las diez.", "عندنا اجتماع الساعة عشرة."],
    ["Le mando un correo ahora mismo.", "هبعتلك إيميل حالًا."]
  ]});

  S.push({ t: "في المدرسة والدراسة", s: [
    ["Estoy repasando para el examen.", "براجع للامتحان."],
    ["No he entendido la lección.", "مفهمتش الدرس."],
    ["¿Puede explicarlo otra vez?", "ممكن تشرح تاني مرة؟"],
    ["¿Cómo se dice «merci» en español?", "بنقول «merci» بالإسباني إزاي؟"],
    ["Cometo errores de gramática.", "بعمل غلطات في القواعد."],
    ["La pronunciación es difícil.", "النطق صعب."],
    ["Practico veinte minutos al día.", "بتمرن عشرين دقيقة كل يوم."],
    ["¡He aprobado el examen!", "نجحت في الامتحان!"],
    ["Tengo que aprender estas palabras de memoria.", "لازم أحفظ الكلمات دي."],
    ["La clase empieza a las ocho.", "الحصة بتبدأ الساعة تمانية."],
    ["No he tenido tiempo de terminar.", "مجاليش وقت أخلص."],
    ["Es una buena pregunta.", "ده سؤال كويس."],
    ["¿Puedo tomar prestado tu bolígrafo?", "ممكن أستلف قلمك؟"],
    ["El profesor es muy paciente.", "المدرس صبور جدًا."],
    ["Estudio español desde hace seis meses.", "بتعلم إسباني من ست شهور."]
  ]});

  S.push({ t: "التليفون والرسايل", s: [
    ["¿Diga? ¿Quién habla?", "ألو، مين معايا؟"],
    ["Quisiera hablar con el señor Ali.", "عايز أتكلم مع أستاذ علي."],
    ["Un momento, le paso con la oficina.", "لحظة، هحولك للمكتب."],
    ["¿Puede repetir? La línea está mal.", "ممكن تعيد؟ الخط وحش."],
    ["Te llamo luego.", "هكلمك تاني بعدين."],
    ["¿Puedes mandarme un mensaje?", "ممكن تبعتلي رسالة؟"],
    ["Mandé el mensaje ayer.", "بعته الرسالة امبارح."],
    ["Perdona, no vi tu llamada.", "آسف، مشفتش مكالمتك."],
    ["Mi número es 01000000000.", "رقمي هو ٠١٠٠٠٠٠٠٠٠٠."],
    ["La batería está casi agotada.", "البطارية خلصت تقريبًا."],
    ["Aquí no hay cobertura.", "معنديش شبكة هنا."],
    ["Contéstame cuando puedas.", "رد عليا لما تقدر."],
    ["¿Hablamos esta noche?", "نتكلم بالليل؟"],
    ["El mensaje no ha llegado.", "الرسالة مامرأتش."],
    ["Gracias por llamarme.", "شكرًا إنك كلمتني."]
  ]});

  S.push({ t: "المشاعر والرأي", s: [
    ["Me alegro mucho por ti.", "أنا مبسوط جدًا ليك."],
    ["Eso me pone triste.", "ده بيزعلني."],
    ["Hoy estoy un poco cansado.", "أنا تعبان شوية النهاردة."],
    ["No me molesta.", "ده مش مضايقني."],
    ["Estoy de acuerdo contigo.", "أنا متفق معاك."],
    ["No estoy de acuerdo.", "أنا مش متفق."],
    ["En mi opinión, es una buena idea.", "في رأيي، دي فكرة كويسة."],
    ["Creo que tienes razón.", "أظن إنك معاك حق."],
    ["No estoy seguro.", "أنا مش متأكد."],
    ["Eso me preocupa un poco.", "ده قلقني شوية."],
    ["Estoy orgulloso de ti.", "أنا فخور بيك."],
    ["Eso me ha ayudado mucho.", "ده ساعدني كتير."],
    ["Me siento mejor ahora.", "حاسس إني أحسن دلوقتي."],
    ["No te preocupes, todo va bien.", "متقلقش، كله تمام."],
    ["Gracias por escucharme.", "شكرًا إنك سمعتني."]
  ]});

  S.push({ t: "الطقس", s: [
    ["¿Qué tiempo hace hoy?", "الجو عامل إيه النهاردة؟"],
    ["Hoy hace mucho calor.", "النهاردة حر جدًا."],
    ["Por la mañana hace frío.", "الصبح برد."],
    ["Está lloviendo, coge el paraguas.", "بتمطر، خد شمسية."],
    ["Hace viento.", "فيه هوا."],
    ["El cielo está nublado.", "السماء ملبدة."],
    ["Mañana hará buen tiempo.", "بكرة الجو هيبقى حلو."],
    ["Hay treinta grados.", "الحرارة تلاتين درجة."],
    ["El verano aquí es muy largo.", "الصيف هنا طويل جدًا."],
    ["Me gusta mucho el otoño.", "بحب الخريف جدًا."],
    ["Nieva en la montaña.", "بيتلج في الجبل."],
    ["El tiempo cambia rápido.", "الجو بيتغير بسرعة."],
    ["Por la lluvia nos quedamos en casa.", "بسبب المطر هنقعد في البيت."],
    ["Es un día precioso.", "يوم جميل."],
    ["Coge una chaqueta, hace fresco.", "خد جاكيت، الجو بارد شوية."]
  ]});

  S.push({ t: "الصحة والدكتور", s: [
    ["No me siento bien.", "حاسس إني مش كويس."],
    ["Me duele la cabeza.", "عندي صداع."],
    ["Tengo fiebre.", "عندي سخونية."],
    ["Me duele el estómago.", "بطني بتوجعني."],
    ["Quisiera una cita con el médico.", "عايز ميعاد عند الدكتور."],
    ["Es urgente.", "ده مستعجل."],
    ["Necesito una medicina para la tos.", "محتاج دوا للكحة."],
    ["Soy alérgico a los frutos secos.", "عندي حساسية من المكسرات."],
    ["¿Dónde está la farmacia más cercana?", "فين أقرب صيدلية؟"],
    ["¿Cuántas veces al día?", "كام مرة في اليوم؟"],
    ["Tomé la medicina esta mañana.", "أخدت الدوا الصبح."],
    ["Me duele aquí.", "بيوجعني هنا."],
    ["Me he hecho daño en el pie.", "اتأذيت في رجلي."],
    ["Me siento mejor, gracias.", "حاسس إني أحسن، شكرًا."],
    ["Tienes que beber mucha agua.", "لازم تشرب مية كتير."]
  ]});

  S.push({ t: "الفلوس والبنك", s: [
    ["¿Dónde está el cajero más cercano?", "فين أقرب ماكينة فلوس؟"],
    ["Quisiera cambiar dinero.", "عايز أصرف فلوس."],
    ["¿Cuál es el cambio?", "سعر التحويل كام؟"],
    ["Quisiera abrir una cuenta.", "عايز أفتح حساب."],
    ["Mi tarjeta no funciona.", "الكارت بتاعي مش شغال."],
    ["He perdido mi tarjeta.", "ضعت الكارت بتاعي."],
    ["¿Cuánto cuesta el servicio?", "الخدمة بكام؟"],
    ["¿Puedo pagar a plazos?", "ممكن أدفع على أقساط؟"],
    ["Tengo un presupuesto limitado.", "ميزانيتي محدودة."],
    ["Es demasiado para mí.", "ده كتير عليا."],
    ["Pago en efectivo.", "هدفع كاش."],
    ["¿Me puede dar un recibo?", "ممكن تديني إيصال؟"],
    ["El dinero ha llegado a mi cuenta.", "الفلوس وصلت حسابي."],
    ["Este mes me queda poco dinero.", "فضل معايا فلوس قليلة الشهر ده."],
    ["Gracias, ya está todo arreglado.", "شكرًا، خلصت."]
  ]});

  S.push({ t: "السكن والجار", s: [
    ["Estoy buscando un piso de alquiler.", "بدوّر على شقة للإيجار."],
    ["¿Cuánto es el alquiler?", "الإيجار كام؟"],
    ["¿Están incluidos los gastos?", "المصاريف داخل في الإيجار؟"],
    ["El piso está en el segundo piso.", "الشقة في الدور التاني."],
    ["Tiene dos habitaciones y un salón.", "فيها أوضتين وصالة."],
    ["Quisiera visitar el piso.", "عايز أشوف الشقة."],
    ["El dueño es muy amable.", "صاحب الشقة لطيف جدًا."],
    ["Hay un problema con el agua caliente.", "فيه مشكلة في المية السخنة."],
    ["¿Puede arreglar la puerta?", "ممكن تصلّح الباب؟"],
    ["El vecino hace ruido por la noche.", "الجار بيعمل دوشة بالليل."],
    ["Me mudo el mes que viene.", "هنتقل الشهر الجاي."],
    ["El alquiler es demasiado alto.", "الإيجار عالي أوي."],
    ["Es tranquilo y está bien situado.", "هادي ومكانه حلو."],
    ["Firmé el contrato ayer.", "وقعت العقد امبارح."],
    ["Gracias por su ayuda.", "شكرًا على مساعدتك."]
  ]});

  S.push({ t: "السفر والمطار", s: [
    ["¿Dónde está el mostrador de facturación?", "فين تسجيل الوصول، لو سمحت؟"],
    ["Aquí tiene mi pasaporte y mi billete.", "ده الباسبور والتذكرة."],
    ["Quisiera un asiento junto a la ventana.", "عايز كرسي جنب الشباك."],
    ["¿A qué hora sale el vuelo?", "الرحلة الساعة كام؟"],
    ["El vuelo lleva retraso.", "الرحلة اتأخرت."],
    ["¿Dónde está la puerta de embarque?", "فين بوابة الصعود؟"],
    ["Tengo una maleta y un equipaje de mano.", "عندي شنطة كبيرة وشنطة يد."],
    ["Mi maleta se ha perdido.", "شنطتي ضاعت."],
    ["Voy a Roma una semana.", "هروح روما لمدة أسبوع."],
    ["Es mi primer viaje a España.", "دي أول مرة أسافر إسبانيا."],
    ["¿Puede ayudarme con el equipaje?", "ممكن تساعدني في شنطي؟"],
    ["¿Dónde puedo encontrar un taxi?", "فين ألاقي تاكسي؟"],
    ["¿Cuánto cuesta hasta el centro?", "المشوار لوسط البلد بكام؟"],
    ["Tengo que hacer escala en Estambul.", "لازم أغير الطيارة في إسطنبول."],
    ["¡Buen viaje y buena llegada!", "رحلة سعيدة ووصول بالسلامة!"]
  ]});

  S.push({ t: "الإنترنت والتطبيقات", s: [
    ["¿Cuál es la contraseña del wifi?", "باسورد الواي فاي إيه؟"],
    ["La conexión va muy lenta.", "النت بطيء جدًا."],
    ["No tengo cobertura.", "معنديش شبكة."],
    ["Descargué la aplicación ayer.", "نزّلت التطبيق امبارح."],
    ["¿Cómo se crea una cuenta?", "أعمل حساب إزاي؟"],
    ["He olvidado mi contraseña.", "نسيت الباسورد."],
    ["¿Puede mandarme el enlace?", "ممكن تبعتلي اللينك؟"],
    ["La página no se abre.", "الموقع مش بيفتح."],
    ["Hay que actualizar la aplicación.", "لازم تحدّث التطبيق."],
    ["He guardado el archivo en el ordenador.", "حفظت الملف على الكمبيوتر."],
    ["La batería del móvil está agotada.", "بطارية تليفوني خلصت."],
    ["Mi pantalla está rota.", "شاشتي مكسورة."],
    ["¿Puedo compartir la foto contigo?", "أقدر أشاركك الصورة؟"],
    ["Ahora funciona.", "بقى شغال دلوقتي."],
    ["¡Gracias, ya funciona!", "شكرًا، اشتغل!"]
  ]});

  S.push({ t: "الاعتذار والشكوى", s: [
    ["Lo siento de verdad.", "أنا آسف بجد."],
    ["No era mi intención.", "ده مكانش قصدي."],
    ["Perdone el retraso.", "آسف على التأخير."],
    ["Yo lo arreglo.", "هصلّح ده."],
    ["Hay un problema con mi pedido.", "فيه مشكلة في طلبي."],
    ["Esto no es lo que pedí.", "ده مش اللي طلبته."],
    ["La habitación no está limpia.", "الأوضة مش نضيفة."],
    ["Quisiera hablar con el responsable.", "عايز أتكلم مع المسؤول."],
    ["¿Puede hacer algo?", "ممكن تعملوا حاجة؟"],
    ["Llevo una hora esperando.", "أنا مستني من ساعة."],
    ["Esto no es aceptable.", "ده مش مقبول."],
    ["Quisiera una solución, por favor.", "عايز حل، لو سمحت."],
    ["Gracias por su comprensión.", "شكرًا على تفهمك."],
    ["Puede pasar, no hay problema.", "بيحصل، مفيش مشكلة."],
    ["Lo olvidamos y seguimos.", "خلينا ننسى ونكمل."]
  ]});

  S.push({ t: "الدعوات والمناسبات", s: [
    ["¿Estás libre el viernes por la noche?", "فاضي الجمعة بالليل؟"],
    ["Te invito a cenar en mi casa.", "بعزمك على العشا عندي."],
    ["Gracias por la invitación.", "شكرًا على العزومة."],
    ["Con mucho gusto, iré.", "بكل سرور، هاجي."],
    ["Lo siento, ese día no puedo.", "للأسف مش هقدر اليوم ده."],
    ["¿Qué puedo llevar?", "أجيب معايا إيه؟"],
    ["¡Feliz cumpleaños!", "عيد ميلاد سعيد!"],
    ["¡Enhorabuena por la boda!", "مبروك على فرحك!"],
    ["¡Feliz año nuevo, mucha felicidad!", "سنة سعيدة، كل سنة وانتي طيبة!"],
    ["Lo celebramos esta noche.", "هنحتفل بالحاجة دي بالليل."],
    ["La fiesta empieza a las ocho.", "الحفلة بتبدأ الساعة تمانية."],
    ["Fue una noche muy bonita.", "كانت ليلة جميلة جدًا."],
    ["Gracias por tu visita.", "شكرًا على زيارتك."],
    ["Dale saludos a tu familia.", "سلّم على عيلتك."],
    ["¡Hasta la próxima!", "للمرة الجاية!"]
  ]});

  S.push({ t: "النقاش وإبداء الرأي", s: [
    ["Creo que es un error.", "أظن إن ده غلطة."],
    ["No estoy del todo de acuerdo.", "أنا مش متفق تمامًا."],
    ["Se puede ver de otra manera.", "ممكن نشوف الموضوع بشكل تاني."],
    ["Por un lado… por otro lado…", "من ناحية… ومن ناحية تانية…"],
    ["Por ejemplo, en Egipto…", "مثلًا، في مصر…"],
    ["En realidad no es tan sencillo.", "في الحقيقة، الموضوع مش بسيط كده."],
    ["Entiendo tu punto de vista.", "أنا فاهم وجهة نظرك."],
    ["Pero hay un problema.", "بس فيه مشكلة."],
    ["¿Qué piensas?", "إيه رأيك؟"],
    ["En mi opinión, tenemos que intentarlo.", "في رأيي، لازم نجرب."],
    ["Es una buena idea, pero…", "دي فكرة كويسة، بس…"],
    ["En este punto estoy de acuerdo.", "أنا متفق في النقطة دي."],
    ["Al final encontramos una solución.", "في الآخر لقينا حل."],
    ["Gracias por esta conversación.", "شكرًا على النقاش ده."],
    ["Lo hablamos más tarde.", "نتكلم فيه تاني بعدين."]
  ]});
})();
