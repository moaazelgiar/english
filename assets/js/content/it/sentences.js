/* لغة كل يوم — الإيطالية: أهم ٣٠٠ جملة، مرتّبة من الأكثر استخدامًا. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var IT = (RAW.it = RAW.it || {});
  var S = (IT.sentences = IT.sentences || []);

  S.push({ t: "التحيات والتعريف بالنفس", s: [
    ["Buongiorno, come sta?", "صباح الخير، إزيك؟"],
    ["Ciao, come stai?", "أهلاً، إيه الأخبار؟"],
    ["Mi chiamo Ahmed.", "اسمي أحمد."],
    ["Piacere di conoscerla.", "تشرّفت بمعرفتك."],
    ["Sono egiziano.", "أنا مصري."],
    ["Ho venticinque anni.", "عندي خمسة وعشرين سنة."],
    ["Abito al Cairo.", "أنا ساكن في القاهرة."],
    ["Lavoro in una banca.", "بشتغل في بنك."],
    ["Studio all'università.", "أنا طالب في الجامعة."],
    ["Parlo un po' di italiano.", "بتكلم إيطالي شوية."],
    ["Come si chiama?", "اسم حضرتك إيه؟"],
    ["Di dove è?", "حضرتك منين؟"],
    ["Piacere, io sono Sara.", "تشرّفت، أنا سارة."],
    ["Buona giornata!", "يوم سعيد!"],
    ["A presto, arrivederci!", "أشوفك قريب، سلام!"]
  ]});

  S.push({ t: "الطلب بأدب", s: [
    ["Mi scusi, può aiutarmi?", "لو سمحت، ممكن تساعدني؟"],
    ["Vorrei un caffè, per favore.", "عايز قهوة، لو سمحت."],
    ["Può ripetere più lentamente?", "ممكن تعيد على مهل؟"],
    ["Mi scusi, posso chiederle una cosa?", "لو سمحت، ممكن أسألك حاجة؟"],
    ["Può spiegarmi, per favore?", "ممكن تشرحلي، لو سمحت؟"],
    ["Vorrei prenotare un tavolo per due.", "عايز أحجز ترابيزة لاتنين."],
    ["Sto cercando la stazione, per favore.", "بدوّر على المحطة، لو سمحت."],
    ["Può parlare più forte?", "ممكن تتكلم بصوت أعلى؟"],
    ["Ha un minuto?", "عندك دقيقة؟"],
    ["Vorrei pagare, per favore.", "عايز أدفع، لو سمحت."],
    ["Posso avere il conto?", "ممكن الحساب؟"],
    ["Un momento, per favore.", "لحظة واحدة، لو سمحت."],
    ["Posso entrare?", "ممكن أدخل؟"],
    ["Ha da cambiare?", "عندك فكة؟"],
    ["Grazie mille per il suo aiuto.", "شكرًا جزيلًا على مساعدتك."]
  ]});

  S.push({ t: "السؤال عن الطريق", s: [
    ["Dov'è la stazione, per favore?", "فين محطة القطر، لو سمحت؟"],
    ["È lontano da qui?", "بعيد من هنا؟"],
    ["Giri a destra al semaforo.", "خد يمين عند الإشارة."],
    ["Continui dritto.", "كمّل على طول."],
    ["Sono cinque minuti a piedi.", "ده خمس دقايق مشي."],
    ["Mi sono perso, può aiutarmi?", "أنا تايه، ممكن تساعدني؟"],
    ["Quale autobus va in centro?", "أنهي أتوبيس بيروح وسط البلد؟"],
    ["Dov'è la fermata dell'autobus?", "فين موقف الأتوبيس؟"],
    ["È vicino alla piazza?", "قريب من الميدان؟"],
    ["Prenda la seconda strada a sinistra.", "خد تاني شارع شمال."],
    ["È di fronte alla banca.", "ده مقابل البنك."],
    ["È proprio dietro la moschea.", "ده ورا الجامع على طول."],
    ["Quanto tempo ci vuole?", "بياخد وقت قد إيه؟"],
    ["Sto cercando questo indirizzo.", "بدوّر على العنوان ده."],
    ["Grazie, buona giornata!", "شكرًا، يوم سعيد!"]
  ]});

  S.push({ t: "المطعم والكافيه", s: [
    ["Un tavolo per due, per favore.", "ترابيزة لاتنين، لو سمحت."],
    ["Vorrei vedere il menù.", "عايز أشوف المنيو."],
    ["Cosa mi consiglia?", "بترشح إيه؟"],
    ["Prendo il pollo arrosto.", "هاخد الفراخ المشوية."],
    ["Senza cipolla, per favore.", "من غير بصل، لو سمحت."],
    ["È piccante?", "ده حرّاق؟"],
    ["Un bicchiere d'acqua, per favore.", "كوباية مية، لو سمحت."],
    ["Era delizioso, grazie.", "كان لذيذ، شكرًا."],
    ["Vorrei un tè con il latte.", "عايز شاي بلبن."],
    ["Il conto, per favore.", "الحساب، لو سمحت."],
    ["Il servizio è incluso?", "الخدمة داخلة في الحساب؟"],
    ["Sono vegetariano.", "أنا نباتي."],
    ["Avete un piatto senza carne?", "عندكم طبق من غير لحمة؟"],
    ["Posso pagare con la carta?", "ممكن أدفع بالكارت؟"],
    ["Era perfetto, torneremo.", "كان ممتاز، هنرجع تاني."]
  ]});

  S.push({ t: "التسوق", s: [
    ["Quanto costa?", "ده بكام؟"],
    ["È troppo caro.", "ده غالي أوي."],
    ["C'è uno sconto?", "فيه خصم؟"],
    ["Sto cercando una camicia blu.", "بدوّر على قميص أزرق."],
    ["Che taglia porta?", "مقاسك إيه؟"],
    ["Posso provarlo?", "ممكن أقيسه؟"],
    ["Non mi va bene.", "ده مش على مقاسي."],
    ["Avete un altro colore?", "عندكم لون تاني؟"],
    ["Prendo questo.", "هاخد ده."],
    ["Vorrei cambiarlo.", "عايز أستبدله."],
    ["Dov'è la cassa?", "فين الكاشير؟"],
    ["Sto solo guardando, grazie.", "بتفرج بس، شكرًا."],
    ["È in offerta?", "ده في العرض؟"],
    ["Posso pagare in contanti?", "ممكن أدفع كاش؟"],
    ["Grazie, tornerò.", "شكرًا، هرجع تاني."]
  ]});

  S.push({ t: "الفندق والحجز", s: [
    ["Ho una prenotazione a nome Hassan.", "عندي حجز باسم حسن."],
    ["Avete una camera libera?", "عندكم أوضة فاضية؟"],
    ["Per due notti, per favore.", "لمدة ليلتين، لو سمحت."],
    ["La colazione è inclusa?", "الفطار داخل؟"],
    ["A che ora è il check-out?", "الساعة كام الخروج؟"],
    ["Il wi-fi funziona bene?", "الواي فاي شغال كويس؟"],
    ["La camera è al terzo piano.", "الأوضة في الدور التالت."],
    ["Può chiamarmi un taxi?", "ممكن تناديلي تاكسي؟"],
    ["L'aria condizionata non funziona.", "التكييف مش شغال."],
    ["Vorrei cambiare camera.", "عايز أغير الأوضة."],
    ["Dov'è l'ascensore?", "فين الأسانسير؟"],
    ["Vorrei lasciare i bagagli.", "عايز أسيب شنطي."],
    ["Il pagamento si fa all'arrivo.", "الدفع عند الوصول."],
    ["Grazie per l'accoglienza.", "شكرًا على استقبالكم."],
    ["Vorrei cancellare la prenotazione.", "عايز ألغي الحجز."]
  ]});

  S.push({ t: "المواعيد والوقت", s: [
    ["Che ore sono?", "الساعة كام؟"],
    ["Sono le tre e mezza.", "الساعة تلاتة ونص."],
    ["A che ora ci vediamo?", "نتقابل الساعة كام؟"],
    ["Sono in ritardo, mi scusi.", "أنا متأخر، آسف."],
    ["Arrivo tra dieci minuti.", "هوصل بعد عشر دقايق."],
    ["Può aspettare un momento?", "ممكن تستنى شوية؟"],
    ["A che ora è l'appuntamento?", "الميعاد الساعة كام؟"],
    ["Domani pomeriggio sono libero.", "أنا فاضي بكرة بعد الظهر."],
    ["Ti va bene giovedì alle sei?", "يناسبك الخميس الساعة ستة؟"],
    ["Purtroppo non posso venire.", "للأسف مش هقدر أجي."],
    ["Possiamo rimandare a domani?", "نقدر نأجل لبكرة؟"],
    ["Arrivo un po' prima.", "هكون جاي بدري شوية."],
    ["Il negozio chiude alle otto.", "المحل بيقفل الساعة تمانية."],
    ["Quanto ci vuole?", "بياخد وقت قد إيه؟"],
    ["Sbrighiamoci, per favore.", "خلينا نستعجل، لو سمحت."]
  ]});

  S.push({ t: "في الشغل", s: [
    ["Lavoro dalle nove alle cinque.", "بشتغل من تسعة لخمسة."],
    ["Ho una riunione stamattina.", "عندي اجتماع الصبح."],
    ["Può mandarmi il file?", "ممكن تبعتلي الملف؟"],
    ["Sto finendo il rapporto.", "أنا بخلص التقرير دلوقتي."],
    ["Il progetto va bene.", "المشروع ماشي كويس."],
    ["Ho bisogno di più tempo.", "محتاج وقت أكتر."],
    ["Ne parliamo domani mattina?", "نتكلم فيه بكرة الصبح؟"],
    ["Adesso non sono disponibile.", "مش فاضي دلوقتي."],
    ["Grazie per il suo lavoro.", "شكرًا على شغلك."],
    ["Me ne occupo io.", "أنا هتولى الموضوع."],
    ["Dobbiamo rispettare la scadenza.", "لازم نحترم الميعاد."],
    ["La settimana prossima sono in ferie.", "أنا في أجازة الأسبوع الجاي."],
    ["Il cliente ha accettato l'offerta.", "العميل وافق على العرض."],
    ["Abbiamo una riunione alle dieci.", "عندنا اجتماع الساعة عشرة."],
    ["Le mando subito un'email.", "هبعتلك إيميل حالًا."]
  ]});

  S.push({ t: "في المدرسة والدراسة", s: [
    ["Sto ripassando per l'esame.", "براجع للامتحان."],
    ["Non ho capito la lezione.", "مفهمتش الدرس."],
    ["Può spiegarlo di nuovo?", "ممكن تشرح تاني مرة؟"],
    ["Come si dice «merci» in italiano?", "بنقول «merci» بالإيطالي إزاي؟"],
    ["Faccio errori di grammatica.", "بعمل غلطات في القواعد."],
    ["La pronuncia è difficile.", "النطق صعب."],
    ["Mi esercito venti minuti al giorno.", "بتمرن عشرين دقيقة كل يوم."],
    ["Ho superato l'esame!", "نجحت في الامتحان!"],
    ["Devo imparare queste parole a memoria.", "لازم أحفظ الكلمات دي."],
    ["La lezione comincia alle otto.", "الحصة بتبدأ الساعة تمانية."],
    ["Non ho avuto tempo di finire.", "مجاليش وقت أخلص."],
    ["È una buona domanda.", "ده سؤال كويس."],
    ["Posso prendere in prestito la tua penna?", "ممكن أستلف قلمك؟"],
    ["L'insegnante è molto paziente.", "المدرس صبور جدًا."],
    ["Studio italiano da sei mesi.", "بتعلم إيطالي من ست شهور."]
  ]});

  S.push({ t: "التليفون والرسايل", s: [
    ["Pronto, chi parla?", "ألو، مين معايا؟"],
    ["Vorrei parlare con il signor Ali.", "عايز أتكلم مع أستاذ علي."],
    ["Un momento, le passo l'ufficio.", "لحظة، هحولك للمكتب."],
    ["Può ripetere? La linea è cattiva.", "ممكن تعيد؟ الخط وحش."],
    ["Ti richiamo più tardi.", "هكلمك تاني بعدين."],
    ["Puoi mandarmi un messaggio?", "ممكن تبعتلي رسالة؟"],
    ["Ho mandato il messaggio ieri.", "بعته الرسالة امبارح."],
    ["Scusa, non ho visto la tua chiamata.", "آسف، مشفتش مكالمتك."],
    ["Il mio numero è 01000000000.", "رقمي هو ٠١٠٠٠٠٠٠٠٠٠."],
    ["La batteria è quasi scarica.", "البطارية خلصت تقريبًا."],
    ["Qui non c'è campo.", "معنديش شبكة هنا."],
    ["Rispondimi quando puoi.", "رد عليا لما تقدر."],
    ["Ci sentiamo stasera?", "نتكلم بالليل؟"],
    ["Il messaggio non è arrivato.", "الرسالة مامرأتش."],
    ["Grazie per avermi chiamato.", "شكرًا إنك كلمتني."]
  ]});

  S.push({ t: "المشاعر والرأي", s: [
    ["Sono molto contento per te.", "أنا مبسوط جدًا ليك."],
    ["Questo mi rende triste.", "ده بيزعلني."],
    ["Oggi sono un po' stanco.", "أنا تعبان شوية النهاردة."],
    ["Non mi dà fastidio.", "ده مش مضايقني."],
    ["Sono d'accordo con te.", "أنا متفق معاك."],
    ["Non sono d'accordo.", "أنا مش متفق."],
    ["Secondo me è una buona idea.", "في رأيي، دي فكرة كويسة."],
    ["Penso che tu abbia ragione.", "أظن إنك معاك حق."],
    ["Non sono sicuro.", "أنا مش متأكد."],
    ["Questo mi preoccupa un po'.", "ده قلقني شوية."],
    ["Sono orgoglioso di te.", "أنا فخور بيك."],
    ["Questo mi ha aiutato molto.", "ده ساعدني كتير."],
    ["Mi sento meglio adesso.", "حاسس إني أحسن دلوقتي."],
    ["Non ti preoccupare, va tutto bene.", "متقلقش، كله تمام."],
    ["Grazie per avermi ascoltato.", "شكرًا إنك سمعتني."]
  ]});

  S.push({ t: "الطقس", s: [
    ["Che tempo fa oggi?", "الجو عامل إيه النهاردة؟"],
    ["Oggi fa molto caldo.", "النهاردة حر جدًا."],
    ["Stamattina fa freddo.", "الصبح برد."],
    ["Piove, prendi l'ombrello.", "بتمطر، خد شمسية."],
    ["C'è vento.", "فيه هوا."],
    ["Il cielo è nuvoloso.", "السماء ملبدة."],
    ["Domani il tempo sarà bello.", "بكرة الجو هيبقى حلو."],
    ["Ci sono trenta gradi.", "الحرارة تلاتين درجة."],
    ["L'estate qui è molto lunga.", "الصيف هنا طويل جدًا."],
    ["Mi piace molto l'autunno.", "بحب الخريف جدًا."],
    ["In montagna nevica.", "بيتلج في الجبل."],
    ["Il tempo cambia velocemente.", "الجو بيتغير بسرعة."],
    ["Per la pioggia restiamo a casa.", "بسبب المطر هنقعد في البيت."],
    ["È una bella giornata.", "يوم جميل."],
    ["Prendi una giacca, fa fresco.", "خد جاكيت، الجو بارد شوية."]
  ]});

  S.push({ t: "الصحة والدكتور", s: [
    ["Non mi sento bene.", "حاسس إني مش كويس."],
    ["Ho mal di testa.", "عندي صداع."],
    ["Ho la febbre.", "عندي سخونية."],
    ["Ho mal di pancia.", "بطني بتوجعني."],
    ["Vorrei un appuntamento dal medico.", "عايز ميعاد عند الدكتور."],
    ["È urgente.", "ده مستعجل."],
    ["Ho bisogno di una medicina per la tosse.", "محتاج دوا للكحة."],
    ["Sono allergico alle noci.", "عندي حساسية من المكسرات."],
    ["Dov'è la farmacia più vicina?", "فين أقرب صيدلية؟"],
    ["Quante volte al giorno?", "كام مرة في اليوم؟"],
    ["Ho preso la medicina stamattina.", "أخدت الدوا الصبح."],
    ["Mi fa male qui.", "بيوجعني هنا."],
    ["Mi sono fatto male al piede.", "اتأذيت في رجلي."],
    ["Mi sento meglio, grazie.", "حاسس إني أحسن، شكرًا."],
    ["Devi bere molta acqua.", "لازم تشرب مية كتير."]
  ]});

  S.push({ t: "الفلوس والبنك", s: [
    ["Dov'è il bancomat più vicino?", "فين أقرب ماكينة فلوس؟"],
    ["Vorrei cambiare dei soldi.", "عايز أصرف فلوس."],
    ["Qual è il cambio?", "سعر التحويل كام؟"],
    ["Vorrei aprire un conto.", "عايز أفتح حساب."],
    ["La mia carta non funziona.", "الكارت بتاعي مش شغال."],
    ["Ho perso la carta.", "ضعت الكارت بتاعي."],
    ["Quanto costa il servizio?", "الخدمة بكام؟"],
    ["Posso pagare a rate?", "ممكن أدفع على أقساط؟"],
    ["Ho un budget limitato.", "ميزانيتي محدودة."],
    ["È troppo per me.", "ده كتير عليا."],
    ["Pago in contanti.", "هدفع كاش."],
    ["Mi può dare la ricevuta?", "ممكن تديني إيصال؟"],
    ["I soldi sono arrivati sul conto.", "الفلوس وصلت حسابي."],
    ["Questo mese ho pochi soldi.", "فضل معايا فلوس قليلة الشهر ده."],
    ["Grazie, è tutto sistemato.", "شكرًا، خلصت."]
  ]});

  S.push({ t: "السكن والجار", s: [
    ["Sto cercando un appartamento in affitto.", "بدوّر على شقة للإيجار."],
    ["Quanto è l'affitto?", "الإيجار كام؟"],
    ["Le spese sono incluse?", "المصاريف داخل في الإيجار؟"],
    ["L'appartamento è al secondo piano.", "الشقة في الدور التاني."],
    ["Ci sono due camere e un soggiorno.", "فيها أوضتين وصالة."],
    ["Vorrei visitare l'appartamento.", "عايز أشوف الشقة."],
    ["Il proprietario è molto gentile.", "صاحب الشقة لطيف جدًا."],
    ["C'è un problema con l'acqua calda.", "فيه مشكلة في المية السخنة."],
    ["Può riparare la porta?", "ممكن تصلّح الباب؟"],
    ["Il vicino fa rumore di notte.", "الجار بيعمل دوشة بالليل."],
    ["Mi trasferisco il mese prossimo.", "هنتقل الشهر الجاي."],
    ["L'affitto è troppo alto.", "الإيجار عالي أوي."],
    ["È tranquillo e ben posizionato.", "هادي ومكانه حلو."],
    ["Ho firmato il contratto ieri.", "وقعت العقد امبارح."],
    ["Grazie per il suo aiuto.", "شكرًا على مساعدتك."]
  ]});

  S.push({ t: "السفر والمطار", s: [
    ["Dov'è il check-in, per favore?", "فين تسجيل الوصول، لو سمحت؟"],
    ["Ecco il passaporto e il biglietto.", "ده الباسبور والتذكرة."],
    ["Vorrei un posto vicino al finestrino.", "عايز كرسي جنب الشباك."],
    ["A che ora è il volo?", "الرحلة الساعة كام؟"],
    ["Il volo è in ritardo.", "الرحلة اتأخرت."],
    ["Dov'è il gate?", "فين بوابة الصعود؟"],
    ["Ho una valigia e un bagaglio a mano.", "عندي شنطة كبيرة وشنطة يد."],
    ["La mia valigia è andata persa.", "شنطتي ضاعت."],
    ["Vado a Roma per una settimana.", "هروح روما لمدة أسبوع."],
    ["È il mio primo viaggio in Italia.", "دي أول مرة أسافر إيطاليا."],
    ["Mi può aiutare con i bagagli?", "ممكن تساعدني في شنطي؟"],
    ["Dove posso trovare un taxi?", "فين ألاقي تاكسي؟"],
    ["Quanto costa fino al centro?", "المشوار لوسط البلد بكام؟"],
    ["Devo cambiare a Istanbul.", "لازم أغير الطيارة في إسطنبول."],
    ["Buon viaggio e buon arrivo!", "رحلة سعيدة ووصول بالسلامة!"]
  ]});

  S.push({ t: "الإنترنت والتطبيقات", s: [
    ["Qual è la password del wi-fi?", "باسورد الواي فاي إيه؟"],
    ["La connessione è molto lenta.", "النت بطيء جدًا."],
    ["Non ho campo.", "معنديش شبكة."],
    ["Ho scaricato l'app ieri.", "نزّلت التطبيق امبارح."],
    ["Come si crea un account?", "أعمل حساب إزاي؟"],
    ["Ho dimenticato la password.", "نسيت الباسورد."],
    ["Mi può mandare il link?", "ممكن تبعتلي اللينك؟"],
    ["Il sito non si apre.", "الموقع مش بيفتح."],
    ["Bisogna aggiornare l'app.", "لازم تحدّث التطبيق."],
    ["Ho salvato il file sul computer.", "حفظت الملف على الكمبيوتر."],
    ["La batteria del telefono è scarica.", "بطارية تليفوني خلصت."],
    ["Il mio schermo è rotto.", "شاشتي مكسورة."],
    ["Posso condividere la foto con te?", "أقدر أشاركك الصورة؟"],
    ["Adesso funziona.", "بقى شغال دلوقتي."],
    ["Grazie, funziona!", "شكرًا، اشتغل!"]
  ]});

  S.push({ t: "الاعتذار والشكوى", s: [
    ["Mi dispiace davvero.", "أنا آسف بجد."],
    ["Non era mia intenzione.", "ده مكانش قصدي."],
    ["Mi scusi per il ritardo.", "آسف على التأخير."],
    ["Lo sistemo io.", "هصلّح ده."],
    ["C'è un problema con il mio ordine.", "فيه مشكلة في طلبي."],
    ["Questo non è quello che ho ordinato.", "ده مش اللي طلبته."],
    ["La camera non è pulita.", "الأوضة مش نضيفة."],
    ["Vorrei parlare con il responsabile.", "عايز أتكلم مع المسؤول."],
    ["Può fare qualcosa?", "ممكن تعملوا حاجة؟"],
    ["Aspetto da un'ora.", "أنا مستني من ساعة."],
    ["Questo non è accettabile.", "ده مش مقبول."],
    ["Vorrei una soluzione, per favore.", "عايز حل، لو سمحت."],
    ["Grazie per la comprensione.", "شكرًا على تفهمك."],
    ["Capita, non c'è problema.", "بيحصل، مفيش مشكلة."],
    ["Dimentichiamolo e andiamo avanti.", "خلينا ننسى ونكمل."]
  ]});

  S.push({ t: "الدعوات والمناسبات", s: [
    ["Sei libero venerdì sera?", "فاضي الجمعة بالليل؟"],
    ["Ti invito a cena da me.", "بعزمك على العشا عندي."],
    ["Grazie per l'invito.", "شكرًا على العزومة."],
    ["Volentieri, vengo.", "بكل سرور، هاجي."],
    ["Purtroppo quel giorno non posso.", "للأسف مش هقدر اليوم ده."],
    ["Cosa posso portare?", "أجيب معايا إيه؟"],
    ["Buon compleanno!", "عيد ميلاد سعيد!"],
    ["Congratulazioni per il matrimonio!", "مبروك على فرحك!"],
    ["Buon anno, tanta felicità!", "سنة سعيدة، كل سنة وانتي طيبة!"],
    ["Festeggiamo stasera.", "هنحتفل بالحاجة دي بالليل."],
    ["La festa comincia alle otto.", "الحفلة بتبدأ الساعة تمانية."],
    ["È stata una bella serata.", "كانت ليلة جميلة."],
    ["Grazie per la visita.", "شكرًا على زيارتك."],
    ["Salutami la tua famiglia.", "سلّم على عيلتك."],
    ["Alla prossima!", "للمرة الجاية!"]
  ]});

  S.push({ t: "النقاش وإبداء الرأي", s: [
    ["Penso che sia un errore.", "أظن إن ده غلطة."],
    ["Non sono del tutto d'accordo.", "أنا مش متفق تمامًا."],
    ["Si può vedere la cosa in un altro modo.", "ممكن نشوف الموضوع بشكل تاني."],
    ["Da un lato… dall'altro…", "من ناحية… ومن ناحية تانية…"],
    ["Per esempio, in Egitto…", "مثلًا، في مصر…"],
    ["In realtà non è così semplice.", "في الحقيقة، الموضوع مش بسيط كده."],
    ["Capisco il tuo punto di vista.", "أنا فاهم وجهة نظرك."],
    ["Ma c'è un problema.", "بس فيه مشكلة."],
    ["Cosa ne pensi?", "إيه رأيك؟"],
    ["Secondo me dobbiamo provare.", "في رأيي، لازم نجرب."],
    ["È una buona idea, ma…", "دي فكرة كويسة، بس…"],
    ["Su questo sono d'accordo.", "أنا متفق في النقطة دي."],
    ["Alla fine abbiamo trovato una soluzione.", "في الآخر لقينا حل."],
    ["Grazie per questa discussione.", "شكرًا على النقاش ده."],
    ["Ne riparliamo più tardi.", "نتكلم فيه تاني بعدين."]
  ]});
})();
