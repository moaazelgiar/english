/* لغة كل يوم — اختبار تحديد المستوى، النسخة الفرنسية
   ٣٠ سؤال، خمسة نطاقات (A1 → C1)، ستة لكل نطاق، خمسة منهم سماع.
   الأسئلة مكتوبة لطالب مصري بيتعلم فرنسي: كل فخ هنا فخ فرنسي حقيقي
   (الجنس، الحذف، الأفعال المساعدة، الصيغة الشرطية، الـ subjonctif). */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var FR = (RAW.fr = RAW.fr || {});

  var BANDS = [
    { code: "A1", name: "مبتدئ", desc: "بتفهم كلمات وجمل فرنسية قصيرة جدًا" },
    { code: "A2", name: "أساسي", desc: "بتتعامل مع مواقف يومية بسيطة" },
    { code: "B1", name: "متوسط", desc: "بتتكلم عن خبراتك وأفكارك بجمل مترابطة" },
    { code: "B2", name: "متوسط متقدم", desc: "بتناقش وتفهم نصوص معقدة" },
    { code: "C1", name: "متقدم", desc: "بتستخدم الفرنسي بمرونة في العمل والدراسة" }
  ];

  var Q = [
    /* ---------- A1 ---------- */
    { id: "fp01", level: "A1", skill: "قواعد", q: "Je ____ égyptien.", options: ["suis", "es", "est", "sommes"], answer: 0, why: "مع je الفعل être بيبقى suis." },
    { id: "fp02", level: "A1", skill: "قواعد", q: "____ maison est grande.", options: ["Le", "La", "Les", "Un"], answer: 1, why: "maison مؤنث، وأداة التعريف المؤنثة هي la." },
    { id: "fp03", level: "A1", skill: "قواعد", q: "Elle ____ au Caire.", options: ["habite", "habites", "habitons", "habitez"], answer: 0, why: "مع elle الفعل بياخد نفس صيغة il: habite." },
    { id: "fp04", level: "A1", skill: "مفردات", q: "إيه معنى «merci»؟", options: ["لو سمحت", "شكرًا", "آسف", "أهلاً"], answer: 1, why: "merci = شكرًا. أما s'il vous plaît فهي لو سمحت." },
    { id: "fp05", level: "A1", skill: "قواعد", q: "C'est ____ livre.", options: ["un", "une", "des", "de"], answer: 0, why: "livre مذكر مفرد، فبياخد un." },
    { id: "fp06", level: "A1", skill: "سماع", type: "listen", audio: "Bonjour, je m'appelle Amélie. J'ai vingt ans et j'habite à Lyon.", q: "اسمع الجملة. عندها كام سنة؟", options: ["اثنتين وعشرين", "عشرين", "ثلاثين", "اثنتين"], answer: 1, why: "قالت j'ai vingt ans — عشرين سنة." },

    /* ---------- A2 ---------- */
    { id: "fp07", level: "A2", skill: "قواعد", q: "Hier, j'____ mangé une pizza.", options: ["ai", "suis", "as", "a"], answer: 0, why: "manger بياخد avoir في المركب، ومع je يبقى j'ai mangé." },
    { id: "fp08", level: "A2", skill: "قواعد", q: "Elle est ____ à Paris hier soir.", options: ["allé", "allée", "allés", "allées"], answer: 1, why: "aller من أفعال être، والاسم المؤنث بياخد تاء: allée." },
    { id: "fp09", level: "A2", skill: "قواعد", q: "Je vais ____ cinéma ce soir.", options: ["à le", "au", "à la", "aux"], answer: 1, why: "à + le بتندمج وتبقى au. مبنقولش à le." },
    { id: "fp10", level: "A2", skill: "مفردات", q: "إيه معنى «la boulangerie»؟", options: ["الجزارة", "المخبز", "الصيدلية", "المكتبة"], answer: 1, why: "boulangerie = مخبز. أما boucherie فجزارة، و bibliothèque مكتبة." },
    { id: "fp11", level: "A2", skill: "قواعد", q: "Il y a ____ eau dans le verre.", options: ["de la", "de l'", "du", "des"], answer: 1, why: "eau بتبدأ بحرف علة، فـ de la بتتحول لـ de l'." },
    { id: "fp12", level: "A2", skill: "سماع", type: "listen", audio: "Prenez la deuxième rue à droite : la boulangerie est en face de la mairie.", q: "اسمع الجملة. المخبز فين؟", options: ["جنب المستشفى", "مقابل البلدية", "جوه السوق", "ورا الكنيسة"], answer: 1, why: "قال en face de la mairie — مقابل البلدية." },

    /* ---------- B1 ---------- */
    { id: "fp13", level: "B1", skill: "قواعد", q: "Si j'avais le temps, je ____ en France.", options: ["voyage", "voyagerai", "voyagerais", "voyageais"], answer: 2, why: "si + imparfait، فالجواب شرطي: voyagerais." },
    { id: "fp14", level: "B1", skill: "قواعد", q: "Je ____ connais depuis dix ans.", options: ["lui", "la", "l'", "le"], answer: 2, why: "الضمير la بيتحذف قصاد فعل بادئ بحرف علة: je l'ai... وهنا je l'ai connue. الحذف إجباري." },
    { id: "fp15", level: "B1", skill: "قواعد", q: "Il faut que tu ____ tôt demain.", options: ["partes", "pars", "partiras", "partais"], answer: 0, why: "بعد il faut que بيجي subjonctif: que tu partes." },
    { id: "fp16", level: "B1", skill: "قواعد", q: "Le livre ____ je parle est passionnant.", options: ["que", "dont", "qui", "auquel"], answer: 1, why: "parler de → dont. الفعل بياخد de، والـ dont بتعوض de + الشيء." },
    { id: "fp17", level: "B1", skill: "مفردات", q: "إيه معنى «dépêchez-vous»؟", options: ["استنوا", "استعجلوا", "اقعدوا", "اتكلموا"], answer: 1, why: "se dépêcher = يستعجل. dépêchez-vous = استعجلوا." },
    { id: "fp18", level: "B1", skill: "سماع", type: "listen", audio: "Je cherche un appartement qui soit calme, pas trop cher, et près du métro.", q: "اسمع الجملة. إيه أهم شروط الشقة؟", options: ["كبيرة وفيها بلكونة", "هادية ورخيصة وقريبة من المترو", "في الدور الأرضي", "مفروشة بالكامل"], answer: 1, why: "calme, pas trop cher, près du métro — هادية، مش غالية، وقريبة من المترو." },

    /* ---------- B2 ---------- */
    { id: "fp19", level: "B2", skill: "قواعد", q: "Bien qu'il ____ fatigué, il a continué.", options: ["est", "soit", "sera", "était"], answer: 1, why: "bien que بياخد subjonctif دايمًا: bien qu'il soit." },
    { id: "fp20", level: "B2", skill: "قواعد", q: "Elle s'est ____ les mains.", options: ["lavé", "lavée", "lavés", "lavées"], answer: 0, why: "les mains مفعول به بعد الفعل، فمفيش مطابقة: elle s'est lavé les mains." },
    { id: "fp21", level: "B2", skill: "قواعد", q: "Je ne pense pas qu'il ____ raison.", options: ["a", "ait", "avait", "aura"], answer: 1, why: "النفي مع penser que بيفتح باب الشك، فيدخل subjonctif: qu'il ait raison." },
    { id: "fp22", level: "B2", skill: "مفردات", q: "إيه معنى «autant que je sache»؟", options: ["على حد علمي", "بقد ما أعرف", "زي ما قلت", "قد ما تحب"], answer: 0, why: "تعبير ثابت معناه على حد علمي." },
    { id: "fp23", level: "B2", skill: "قواعد", q: "Il a réussi ____ travaillant dur.", options: ["en", "à", "par", "pour"], answer: 0, why: "en + اسم فاعل بيشرح الطريقة: en travaillant = بالشغل الجاد." },
    { id: "fp24", level: "B2", skill: "سماع", type: "listen", audio: "Si j'avais su que le magasin fermait à six heures, j'aurais fait mes courses plus tôt.", q: "اسمع الجملة. إيه اللي حصل؟", options: ["اشترى كل حاجة في وقتها", "وصل بعد ما المحل قفل", "نسي يشتري", "المحل كان مقفول النهاردة"], answer: 1, why: "جملة ندم على الماضي: لو كان عرف، كان اشترى بدري — يعني وصل متأخر." },

    /* ---------- C1 ---------- */
    { id: "fp25", level: "C1", skill: "قواعد", q: "Il est indispensable que nous ____ ce problème avant lundi.", options: ["résolvons", "résolvions", "résoudrons", "résoudrions"], answer: 1, why: "بعد التعبيرات اللي فيها حكم لازم subjonctif: que nous résolvions." },
    { id: "fp26", level: "C1", skill: "قواعد", q: "____ eût-il su, il serait venu.", options: ["L'", "Le", "La", "Lui"], answer: 0, why: "الأصل «s'il l'eût su»، والقاعدة بتحذف si وتقدّم الفعل، فبيتبقى L' في الأول." },
    { id: "fp27", level: "C1", skill: "قواعد", q: "Ce sont des gens ____ je me méfie.", options: ["que", "dont", "auxquels", "lesquels"], answer: 1, why: "se méfier de → dont. الفعل بياخد de، فمينفعش que ولا auxquels." },
    { id: "fp28", level: "C1", skill: "قواعد", q: "À peine ____-il arrivé qu'il a commencé à travailler.", options: ["fut", "était", "est", "sera"], answer: 0, why: "بعد à peine في الأول لازم قلب وتاريخ أدبي: à peine fut-il arrivé." },
    { id: "fp29", level: "C1", skill: "مفردات", q: "إيه معنى «il n'y a pas de quoi»؟", options: ["مفيش حاجة تستاهل", "العفو / لا شكر على واجب", "مفيش وقت", "مش ممكن"], answer: 1, why: "رد مهذب معناه العفو، زي de rien." },
    { id: "fp30", level: "C1", skill: "سماع", type: "listen", audio: "Non seulement elle a refusé la proposition, mais elle a également démissionné du comité.", q: "اسمع الجملة. هي عملت إيه؟", options: ["وافقت على العرض", "رفضت العرض واستقالت من اللجنة", "طلبت وقت للتفكير", "انضمت للجنة"], answer: 1, why: "رفضت العرض (a refusé) وكمان استقالت من اللجنة (a démissionné)." }
  ];

  FR.placement = { bands: BANDS, questions: Q };
})();
