/* لغة كل يوم — الفرنسية: أهم ٣٠٠ جملة، مرتّبة من الأكثر استخدامًا.
   كل جملة: [الفرنسي، العربي]. أول موضوع هو اللي هتحتاجه في أول دقيقة. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});
  var S = (FR.sentences = FR.sentences || []);

  S.push({ t: "التحيات والتعريف بالنفس", s: [
    ["Bonjour, comment allez-vous ?", "صباح الخير، إزيك؟"],
    ["Salut, ça va ?", "أهلاً، إيه الأخبار؟"],
    ["Je m'appelle Ahmed.", "اسمي أحمد."],
    ["Enchanté de vous connaître.", "تشرّفت بمعرفتك."],
    ["Je suis égyptien.", "أنا مصري."],
    ["J'ai vingt-cinq ans.", "عندي خمسة وعشرين سنة."],
    ["J'habite au Caire.", "أنا ساكن في القاهرة."],
    ["Je travaille dans une banque.", "بشتغل في بنك."],
    ["Je suis étudiant à l'université.", "أنا طالب في الجامعة."],
    ["Je parle un peu français.", "بتكلم فرنساوي شوية."],
    ["Comment vous appelez-vous ?", "اسم حضرتك إيه؟"],
    ["D'où venez-vous ?", "حضرتك منين؟"],
    ["Enchanté, moi c'est Sara.", "تشرّفت، أنا سارة."],
    ["Bonne journée !", "يوم سعيد!"],
    ["À bientôt, au revoir !", "أشوفك قريب، سلام!"]
  ]});

  S.push({ t: "الطلب بأدب", s: [
    ["S'il vous plaît, pouvez-vous m'aider ?", "لو سمحت، ممكن تساعدني؟"],
    ["Je voudrais un café, s'il vous plaît.", "عايز قهوة، لو سمحت."],
    ["Pourriez-vous répéter plus lentement ?", "ممكن تعيد على مهل؟"],
    ["Excusez-moi, je peux vous demander quelque chose ?", "لو سمحت، ممكن أسألك حاجة؟"],
    ["Vous pouvez m'expliquer, s'il vous plaît ?", "ممكن تشرحلي، لو سمحت؟"],
    ["J'aimerais réserver une table pour deux.", "عايز أحجز ترابيزة لاتنين."],
    ["Je cherche la gare, s'il vous plaît.", "بدوّر على المحطة، لو سمحت."],
    ["Pouvez-vous parler plus fort ?", "ممكن تتكلم بصوت أعلى؟"],
    ["Avez-vous une minute ?", "عندك دقيقة؟"],
    ["Je voudrais payer, s'il vous plaît.", "عايز أدفع، لو سمحت."],
    ["Puis-je avoir l'addition ?", "ممكن الحساب؟"],
    ["Un instant, s'il vous plaît.", "لحظة واحدة، لو سمحت."],
    ["Est-ce que je peux entrer ?", "ممكن أدخل؟"],
    ["Vous avez de la monnaie ?", "عندك فكة؟"],
    ["Merci beaucoup pour votre aide.", "شكرًا جزيلًا على مساعدتك."]
  ]});

  S.push({ t: "السؤال عن الطريق", s: [
    ["Où est la gare, s'il vous plaît ?", "فين محطة القطر، لو سمحت؟"],
    ["C'est loin d'ici ?", "بعيد من هنا؟"],
    ["Tournez à droite au feu.", "خد يمين عند الإشارة."],
    ["Continuez tout droit.", "كمّل على طول."],
    ["C'est à cinq minutes à pied.", "ده خمس دقايق مشي."],
    ["Je suis perdu, pouvez-vous m'aider ?", "أنا تايه، ممكن تساعدني؟"],
    ["Quel bus va au centre-ville ?", "أنهي أتوبيس بيروح وسط البلد؟"],
    ["Où est l'arrêt de bus ?", "فين موقف الأتوبيس؟"],
    ["Est-ce que c'est près de la place ?", "قريب من الميدان؟"],
    ["Prenez la deuxième rue à gauche.", "خد تاني شارع شمال."],
    ["C'est en face de la banque.", "ده مقابل البنك."],
    ["C'est juste derrière la mosquée.", "ده ورا الجامع على طول."],
    ["Combien de temps pour y aller ?", "بياخد وقت قد إيه للوصول؟"],
    ["Je cherche cette adresse.", "بدوّر على العنوان ده."],
    ["Merci, bonne journée !", "شكرًا، يوم سعيد!"]
  ]});

  S.push({ t: "المطعم والكافيه", s: [
    ["Une table pour deux, s'il vous plaît.", "ترابيزة لاتنين، لو سمحت."],
    ["Je voudrais voir le menu.", "عايز أشوف المنيو."],
    ["Qu'est-ce que vous recommandez ?", "بترشح إيه؟"],
    ["Je prends le poulet rôti.", "هاخد الفراخ المشوية."],
    ["Sans oignons, s'il vous plaît.", "من غير بصل، لو سمحت."],
    ["C'est épicé ?", "ده حرّاق؟"],
    ["Un verre d'eau, s'il vous plaît.", "كوباية مية، لو سمحت."],
    ["C'était délicieux, merci.", "كان لذيذ، شكرًا."],
    ["Je voudrais un thé au lait.", "عايز شاي بلبن."],
    ["L'addition, s'il vous plaît.", "الحساب، لو سمحت."],
    ["Est-ce que le service est compris ?", "الخدمة داخلة في الحساب؟"],
    ["Je suis végétarien.", "أنا نباتي."],
    ["Avez-vous un plat sans viande ?", "عندكم طبق من غير لحمة؟"],
    ["Je peux payer par carte ?", "ممكن أدفع بالكارت؟"],
    ["C'était parfait, nous reviendrons.", "كان ممتاز، هنرجع تاني."]
  ]});

  S.push({ t: "التسوق", s: [
    ["Combien ça coûte ?", "ده بكام؟"],
    ["C'est trop cher.", "ده غالي أوي."],
    ["Vous avez une réduction ?", "عندكم خصم؟"],
    ["Je cherche une chemise bleue.", "بدوّر على قميص أزرق."],
    ["Quelle taille faites-vous ?", "مقاسك إيه؟"],
    ["Je peux l'essayer ?", "ممكن أقيسه؟"],
    ["Ça ne me va pas.", "ده مش على مقاسي."],
    ["Avez-vous une autre couleur ?", "عندكم لون تاني؟"],
    ["Je prends celui-ci.", "هاخد ده."],
    ["Je voudrais un remboursement.", "عايز أرجّع فلوسي."],
    ["Où est la caisse ?", "فين الكاشير؟"],
    ["Je regarde seulement, merci.", "بتفرج بس، شكرًا."],
    ["C'est en solde ?", "ده في الأوكازيون؟"],
    ["Je peux payer en espèces ?", "ممكن أدفع كاش؟"],
    ["Merci, je reviendrai.", "شكرًا، هرجع تاني."]
  ]});

  S.push({ t: "الفندق والحجز", s: [
    ["J'ai une réservation au nom de Hassan.", "عندي حجز باسم حسن."],
    ["Avez-vous une chambre libre ?", "عندكم أوضة فاضية؟"],
    ["Pour deux nuits, s'il vous plaît.", "لمدة ليلتين، لو سمحت."],
    ["Le petit-déjeuner est inclus ?", "الفطار داخل؟"],
    ["À quelle heure est le check-out ?", "الساعة كام الخروج؟"],
    ["Le wifi marche bien ?", "الواي فاي شغال كويس؟"],
    ["La chambre est au troisième étage.", "الأوضة في الدور التالت."],
    ["Pouvez-vous m'appeler un taxi ?", "ممكن تناديلي تاكسي؟"],
    ["La climatisation ne marche pas.", "التكييف مش شغال."],
    ["Je voudrais changer de chambre.", "عايز أغير الأوضة."],
    ["Où est l'ascenseur ?", "فين الأسانسير؟"],
    ["Je voudrais laisser mes bagages.", "عايز أسيب شنطي."],
    ["Le paiement se fait à l'arrivée.", "الدفع عند الوصول."],
    ["Merci pour votre accueil.", "شكرًا على استقبالكم."],
    ["Je voudrais annuler ma réservation.", "عايز ألغي الحجز."]
  ]});

  S.push({ t: "المواعيد والوقت", s: [
    ["Quelle heure est-il ?", "الساعة كام؟"],
    ["Il est trois heures et demie.", "الساعة تلاتة ونص."],
    ["On se voit à quelle heure ?", "نتقابل الساعة كام؟"],
    ["Je suis en retard, désolé.", "أنا متأخر، آسف."],
    ["Je serai là dans dix minutes.", "هكون هناك بعد عشر دقايق."],
    ["Pouvez-vous attendre un peu ?", "ممكن تستنى شوية؟"],
    ["C'est à quelle heure, le rendez-vous ?", "الميعاد الساعة كام؟"],
    ["Je suis libre demain après-midi.", "أنا فاضي بكرة بعد الظهر."],
    ["Ça te va, jeudi à six heures ?", "يناسبك الخميس الساعة ستة؟"],
    ["Désolé, je ne peux pas venir.", "آسف، مش هقدر أجي."],
    ["On peut décaler à demain ?", "نقدر نأجل لبكرة؟"],
    ["Je serai un peu en avance.", "هكون جاي بدري شوية."],
    ["Le magasin ferme à huit heures.", "المحل بيقفل الساعة تمانية."],
    ["Ça prend combien de temps ?", "بياخد وقت قد إيه؟"],
    ["On se dépêche, s'il te plaît.", "خلينا نستعجل، لو سمحت."]
  ]});

  S.push({ t: "في الشغل", s: [
    ["Je travaille de neuf heures à cinq heures.", "بشتغل من تسعة لخمسة."],
    ["J'ai une réunion ce matin.", "عندي اجتماع الصبح."],
    ["Pouvez-vous m'envoyer le fichier ?", "ممكن تبعتلي الملف؟"],
    ["Je suis en train de finir le rapport.", "أنا بخلص التقرير دلوقتي."],
    ["Le projet avance bien.", "المشروع ماشي كويس."],
    ["J'ai besoin de plus de temps.", "محتاج وقت أكتر."],
    ["On en parle demain matin ?", "نتكلم فيه بكرة الصبح؟"],
    ["Je ne suis pas disponible maintenant.", "مش فاضي دلوقتي."],
    ["Merci pour votre travail.", "شكرًا على شغلك."],
    ["Je vais m'en occuper.", "أنا هتولى الموضوع."],
    ["Il faut respecter le délai.", "لازم نحترم الميعاد."],
    ["Je suis en congé la semaine prochaine.", "أنا في أجازة الأسبوع الجاي."],
    ["Le client a accepté l'offre.", "العميل وافق على العرض."],
    ["On a une réunion à dix heures.", "عندنا اجتماع الساعة عشرة."],
    ["Je vous envoie un email tout de suite.", "هبعتلك إيميل حالًا."]
  ]});

  S.push({ t: "في المدرسة والدراسة", s: [
    ["Je révise pour l'examen.", "براجع للامتحان."],
    ["Je n'ai pas compris la leçon.", "مفهمتش الدرس."],
    ["Pouvez-vous expliquer encore une fois ?", "ممكن تشرح تاني مرة؟"],
    ["Comment dit-on « merci » en arabe ?", "بنقول «merci» بالعربي إزاي؟"],
    ["Je fais des fautes en grammaire.", "بعمل غلطات في القواعد."],
    ["La prononciation est difficile.", "النطق صعب."],
    ["Je pratique vingt minutes par jour.", "بتمرن عشرين دقيقة كل يوم."],
    ["J'ai réussi l'examen !", "نجحت في الامتحان!"],
    ["Je dois apprendre ces mots par cœur.", "لازم أحفظ الكلمات دي."],
    ["Le cours commence à huit heures.", "الحصة بتبدأ الساعة تمانية."],
    ["Je n'ai pas eu le temps de finir.", "مجاليش وقت أخلص."],
    ["C'est une bonne question.", "ده سؤال كويس."],
    ["Je peux emprunter ton stylo ?", "ممكن أستلف قلمك؟"],
    ["Le professeur est très patient.", "المدرس صبور جدًا."],
    ["J'apprends le français depuis six mois.", "بتعلم فرنساوي من ست شهور."]
  ]});

  S.push({ t: "التليفون والرسايل", s: [
    ["Allô, qui est à l'appareil ?", "ألو، مين معايا؟"],
    ["Je voudrais parler à monsieur Ali.", "عايز أتكلم مع أستاذ علي."],
    ["Un instant, je vous passe le service.", "لحظة، هحولك للقسم."],
    ["Pouvez-vous répéter, la ligne est mauvaise ?", "ممكن تعيد، الخط وحش؟"],
    ["Je te rappelle plus tard.", "هكلمك تاني بعدين."],
    ["Tu peux m'envoyer un message ?", "ممكن تبعتلي رسالة؟"],
    ["J'ai envoyé le message hier.", "بعته الرسالة امبارح."],
    ["Désolé, je n'ai pas vu ton appel.", "آسف، مشفتش مكالمتك."],
    ["Mon numéro est le 01000000000.", "رقمي هو ٠١٠٠٠٠٠٠٠٠٠."],
    ["La batterie est presque vide.", "البطارية خلصت تقريبًا."],
    ["Je n'ai pas de réseau ici.", "معنديش شبكة هنا."],
    ["Réponds-moi quand tu peux.", "رد عليا لما تقدر."],
    ["On s'appelle ce soir ?", "نتكلم بالليل؟"],
    ["Le message n'est pas passé.", "الرسالة مامرأتش."],
    ["Merci de m'avoir appelé.", "شكرًا إنك كلمتني."]
  ]});

  S.push({ t: "المشاعر والرأي", s: [
    ["Je suis très content pour toi.", "أنا مبسوط جدًا ليك."],
    ["Ça me rend triste.", "ده بيزعلني."],
    ["Je suis un peu fatigué aujourd'hui.", "أنا تعبان شوية النهاردة."],
    ["Ça ne me dérange pas.", "ده مش مضايقني."],
    ["Je suis d'accord avec toi.", "أنا متفق معاك."],
    ["Je ne suis pas d'accord.", "أنا مش متفق."],
    ["À mon avis, c'est une bonne idée.", "في رأيي، دي فكرة كويسة."],
    ["Je pense que tu as raison.", "أظن إنك معاك حق."],
    ["Je ne suis pas sûr.", "أنا مش متأكد."],
    ["Ça m'inquiète un peu.", "ده قلقني شوية."],
    ["Je suis fier de toi.", "أنا فخور بيك."],
    ["Ça m'a beaucoup aidé.", "ده ساعدني كتير."],
    ["Je me sens mieux maintenant.", "حاسس إني أحسن دلوقتي."],
    ["Ne t'inquiète pas, tout va bien.", "متقلقش، كله تمام."],
    ["Merci de m'avoir écouté.", "شكرًا إنك سمعتني."]
  ]});

  S.push({ t: "الطقس", s: [
    ["Quel temps fait-il aujourd'hui ?", "الجو عامل إيه النهاردة؟"],
    ["Il fait très chaud aujourd'hui.", "النهاردة حر جدًا."],
    ["Il fait froid ce matin.", "الصبح برد."],
    ["Il pleut, prends un parapluie.", "بتمطر، خد شمسية."],
    ["Il y a du vent.", "فيه هوا."],
    ["Le ciel est couvert.", "السماء ملبدة."],
    ["Demain, il fera beau.", "بكرة الجو هيبقى حلو."],
    ["Il fait trente degrés.", "الحرارة تلاتين درجة."],
    ["L'été est très long ici.", "الصيف هنا طويل جدًا."],
    ["J'aime beaucoup l'automne.", "بحب الخريف جدًا."],
    ["Il neige en montagne.", "بيتلج في الجبل."],
    ["Le temps change vite.", "الجو بيتغير بسرعة."],
    ["On reste à la maison à cause de la pluie.", "هنقعد في البيت بسبب المطر."],
    ["C'est une belle journée.", "يوم جميل."],
    ["Prends une veste, il fait frais.", "خد جاكيت، الجو بارد شوية."]
  ]});

  S.push({ t: "الصحة والدكتور", s: [
    ["Je ne me sens pas bien.", "حاسس إني مش كويس."],
    ["J'ai mal à la tête.", "عندي صداع."],
    ["J'ai de la fièvre.", "عندي سخونية."],
    ["J'ai mal au ventre.", "بطني بتوجعني."],
    ["Je voudrais un rendez-vous chez le médecin.", "عايز ميعاد عند الدكتور."],
    ["C'est urgent.", "ده مستعجل."],
    ["J'ai besoin d'un médicament pour la toux.", "محتاج دوا للكحة."],
    ["Je suis allergique aux arachides.", "عندي حساسية من الفول السوداني."],
    ["Où est la pharmacie la plus proche ?", "فين أقرب صيدلية؟"],
    ["Combien de fois par jour ?", "كام مرة في اليوم؟"],
    ["J'ai pris le médicament ce matin.", "أخدت الدوا الصبح."],
    ["Ça fait mal ici.", "بيوجعني هنا."],
    ["Je me suis blessé au pied.", "اتأذيت في رجلي."],
    ["Je me sens mieux, merci.", "حاسس إني أحسن، شكرًا."],
    ["Il faut boire beaucoup d'eau.", "لازم تشرب مية كتير."]
  ]});

  S.push({ t: "الفلوس والبنك", s: [
    ["Où est le distributeur le plus proche ?", "فين أقرب ماكينة فلوس؟"],
    ["Je voudrais changer de l'argent.", "عايز أصرف فلوس."],
    ["Quel est le taux de change ?", "سعر التحويل كام؟"],
    ["Je voudrais ouvrir un compte.", "عايز أفتح حساب."],
    ["Ma carte ne fonctionne pas.", "الكارت بتاعي مش شغال."],
    ["J'ai perdu ma carte.", "ضعت الكارت بتاعي."],
    ["Combien coûte le service ?", "الخدمة بكام؟"],
    ["Je peux payer en plusieurs fois ?", "ممكن أدفع على أقساط؟"],
    ["J'ai un budget limité.", "ميزانيتي محدودة."],
    ["C'est trop pour moi.", "ده كتير عليا."],
    ["Je vais payer en espèces.", "هدفع كاش."],
    ["Pouvez-vous me donner un reçu ?", "ممكن تديني إيصال؟"],
    ["L'argent est arrivé sur mon compte.", "الفلوس وصلت حسابي."],
    ["Il me reste peu d'argent ce mois.", "فضل معايا فلوس قليلة الشهر ده."],
    ["Merci, c'est réglé.", "شكرًا، خلصت."]
  ]});

  S.push({ t: "السكن والجار", s: [
    ["Je cherche un appartement à louer.", "بدوّر على شقة للإيجار."],
    ["Combien est le loyer ?", "الإيجار كام؟"],
    ["Est-ce que les charges sont comprises ?", "المصاريف داخل في الإيجار؟"],
    ["L'appartement est au deuxième étage.", "الشقة في الدور التاني."],
    ["Il y a deux chambres et un salon.", "فيها أوضتين وصالة."],
    ["Je voudrais visiter l'appartement.", "عايز أشوف الشقة."],
    ["Le propriétaire est sympa.", "صاحب الشقة لطيف."],
    ["Il y a un problème d'eau chaude.", "فيه مشكلة في المية السخنة."],
    ["Pouvez-vous réparer la porte ?", "ممكن تصلّح الباب؟"],
    ["Le voisin fait du bruit la nuit.", "الجار بيعمل دوشة بالليل."],
    ["Je déménage le mois prochain.", "هنتقل الشهر الجاي."],
    ["Le loyer est trop élevé.", "الإيجار عالي أوي."],
    ["C'est calme et bien situé.", "هادي ومكانه حلو."],
    ["J'ai signé le contrat hier.", "وقعت العقد امبارح."],
    ["Merci de votre aide.", "شكرًا على مساعدتك."]
  ]});

  S.push({ t: "السفر والمطار", s: [
    ["Où est l'enregistrement, s'il vous plaît ?", "فين تسجيل الوصول، لو سمحت؟"],
    ["Voici mon passeport et mon billet.", "ده الباسبور والتذكرة."],
    ["Je voudrais un siège près de la fenêtre.", "عايز كرسي جنب الشباك."],
    ["Le vol est à quelle heure ?", "الرحلة الساعة كام؟"],
    ["Le vol est retardé.", "الرحلة اتأخرت."],
    ["Où est la porte d'embarquement ?", "فين بوابة الصعود؟"],
    ["J'ai une valise et un bagage à main.", "عندي شنطة كبيرة وشنطة يد."],
    ["Ma valise est perdue.", "شنطتي ضاعت."],
    ["Je vais à Paris pour une semaine.", "هروح باريس لمدة أسبوع."],
    ["C'est mon premier voyage en France.", "دي أول مرة أسافر فرنسا."],
    ["Pouvez-vous m'aider avec mes bagages ?", "ممكن تساعدني في شنطي؟"],
    ["Où puis-je trouver un taxi ?", "فين ألاقي تاكسي؟"],
    ["Combien coûte le trajet jusqu'au centre ?", "المشوار لوسط البلد بكام؟"],
    ["Je dois changer d'avion à Istanbul.", "لازم أغير الطيارة في إسطنبول."],
    ["Bon voyage et bonne arrivée !", "رحلة سعيدة ووصول بالسلامة!"]
  ]});

  S.push({ t: "الإنترنت والتطبيقات", s: [
    ["Quel est le mot de passe du wifi ?", "باسورد الواي فاي إيه؟"],
    ["La connexion est très lente.", "النت بطيء جدًا."],
    ["Je n'ai pas de réseau.", "معنديش شبكة."],
    ["J'ai téléchargé l'application hier.", "نزّلت التطبيق امبارح."],
    ["Comment créer un compte ?", "أعمل حساب إزاي؟"],
    ["J'ai oublié mon mot de passe.", "نسيت الباسورد."],
    ["Pouvez-vous m'envoyer le lien ?", "ممكن تبعتلي اللينك؟"],
    ["Le site ne s'ouvre pas.", "الموقع مش بيفتح."],
    ["Il faut mettre à jour l'application.", "لازم تحدّث التطبيق."],
    ["J'ai enregistré le fichier sur mon ordinateur.", "حفظت الملف على الكمبيوتر."],
    ["La batterie de mon téléphone est morte.", "بطارية تليفوني خلصت."],
    ["Mon écran est cassé.", "شاشتي مكسورة."],
    ["Je peux te partager la photo ?", "أقدر أشاركك الصورة؟"],
    ["Ça marche maintenant.", "بقى شغال دلوقتي."],
    ["Merci, ça marche !", "شكرًا، اشتغل!"]
  ]});

  S.push({ t: "الاعتذار والشكوى", s: [
    ["Je suis vraiment désolé.", "أنا آسف بجد."],
    ["Ce n'était pas mon intention.", "ده مكانش قصدي."],
    ["Excusez-moi pour le retard.", "آسف على التأخير."],
    ["Je vais réparer ça.", "هصلّح ده."],
    ["Il y a un problème avec ma commande.", "فيه مشكلة في طلبي."],
    ["Ce n'est pas ce que j'ai commandé.", "ده مش اللي طلبته."],
    ["La chambre n'est pas propre.", "الأوضة مش نضيفة."],
    ["Je voudrais parler au responsable.", "عايز أتكلم مع المسؤول."],
    ["Pouvez-vous faire quelque chose ?", "ممكن تعملوا حاجة؟"],
    ["J'attends depuis une heure.", "أنا مستني من ساعة."],
    ["Ce n'est pas acceptable.", "ده مش مقبول."],
    ["Je voudrais une solution, s'il vous plaît.", "عايز حل، لو سمحت."],
    ["Merci de votre compréhension.", "شكرًا على تفهمك."],
    ["Ça arrive, ce n'est pas grave.", "بيحصل، مفيش مشكلة."],
    ["On oublie ça et on continue.", "خلينا ننسى ونكمل."]
  ]});

  S.push({ t: "الدعوات والمناسبات", s: [
    ["Tu es libre vendredi soir ?", "فاضي الجمعة بالليل؟"],
    ["Je t'invite à dîner chez moi.", "بعزمك على العشا عندي."],
    ["Merci pour l'invitation.", "شكرًا على العزومة."],
    ["Avec plaisir, je viendrai.", "بكل سرور، هاجي."],
    ["Désolé, je ne peux pas ce jour-là.", "آسف، مش هقدر اليوم ده."],
    ["Qu'est-ce que je peux apporter ?", "أجيب معايا إيه؟"],
    ["Joyeux anniversaire !", "عيد ميلاد سعيد!"],
    ["Félicitations pour ton mariage !", "مبروك على فرحك!"],
    ["Bonne année, plein de bonheur !", "سنة سعيدة، كل سنة وانتي طيبة!"],
    ["On fête ça ce soir.", "هنحتفل بالحاجة دي بالليل."],
    ["La fête commence à huit heures.", "الحفلة بتبدأ الساعة تمانية."],
    ["C'était une très belle soirée.", "كانت ليلة جميلة جدًا."],
    ["Merci de ta visite.", "شكرًا على زيارتك."],
    ["Passe le bonjour à ta famille.", "سلّم على عيلتك."],
    ["À la prochaine !", "للمرة الجاية!"]
  ]});

  S.push({ t: "النقاش وإبداء الرأي", s: [
    ["Je pense que c'est une erreur.", "أظن إن ده غلطة."],
    ["Je ne suis pas tout à fait d'accord.", "أنا مش متفق تمامًا."],
    ["On peut voir les choses autrement.", "ممكن نشوف الموضوع بشكل تاني."],
    ["D'un côté… de l'autre côté…", "من ناحية… ومن ناحية تانية…"],
    ["Par exemple, en Égypte…", "مثلًا، في مصر…"],
    ["En fait, ce n'est pas si simple.", "في الحقيقة، الموضوع مش بسيط كده."],
    ["Je comprends ton point de vue.", "أنا فاهم وجهة نظرك."],
    ["Mais il y a un problème.", "بس فيه مشكلة."],
    ["Qu'est-ce que tu en penses ?", "إيه رأيك؟"],
    ["À mon avis, il faut essayer.", "في رأيي، لازم نجرب."],
    ["C'est une bonne idée, mais…", "دي فكرة كويسة، بس…"],
    ["Je suis d'accord sur ce point.", "أنا متفق في النقطة دي."],
    ["Finalement, on a trouvé une solution.", "في الآخر لقينا حل."],
    ["Merci pour cette discussion.", "شكرًا على النقاش ده."],
    ["On en reparle plus tard.", "نتكلم فيه تاني بعدين."]
  ]});
})();
