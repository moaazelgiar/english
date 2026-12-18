/* لغة كل يوم — اختبار تحديد المستوى، النسخة الألمانية
   ٣٠ سؤال، خمسة نطاقات (A1 → C1)، ستة لكل نطاق، خمسة منهم سماع.
   الأسئلة كلها على الفخاخ الألمانية الحقيقية: الحالات، ترتيب الكلمة،
   الأفعال المنفصلة، والزمنين الماضيين. */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});

  var BANDS = [
    { code: "A1", name: "مبتدئ", desc: "بتفهم كلمات وجمل ألمانية قصيرة جدًا" },
    { code: "A2", name: "أساسي", desc: "بتتعامل مع مواقف يومية بسيطة" },
    { code: "B1", name: "متوسط", desc: "بتتكلم عن خبراتك وأفكارك بجمل مترابطة" },
    { code: "B2", name: "متوسط متقدم", desc: "بتناقش وتفهم نصوص معقدة" },
    { code: "C1", name: "متقدم", desc: "بتستخدم الألماني بمرونة في العمل والدراسة" }
  ];

  var Q = [
    /* ---------- A1 ---------- */
    { id: "dp01", level: "A1", skill: "قواعد", q: "Ich ____ Ägypter.", options: ["bin", "bist", "ist", "sind"], answer: 0, why: "مع ich الفعل sein بيبقى bin." },
    { id: "dp02", level: "A1", skill: "قواعد", q: "____ Frau ist Lehrerin.", options: ["Der", "Die", "Das", "Den"], answer: 1, why: "Frau مؤنث، وأداتها die." },
    { id: "dp03", level: "A1", skill: "قواعد", q: "Er ____ in Kairo.", options: ["wohne", "wohnst", "wohnt", "wohnen"], answer: 2, why: "مع er الفعل بياخد t: er wohnt." },
    { id: "dp04", level: "A1", skill: "قواعد", q: "Wie ____ du?", options: ["heiße", "heißt", "heißen", "heiß"], answer: 1, why: "مع du الفعل بياخد st: wie heißt du؟" },
    { id: "dp05", level: "A1", skill: "قواعد", q: "Ich habe ____ Bruder.", options: ["ein", "einen", "einem", "eines"], answer: 1, why: "Bruder مذكر، وهو مفعول به (Akkusativ) → einen." },
    { id: "dp06", level: "A1", skill: "سماع", type: "listen", audio: "Guten Tag, ich heiße Anna. Ich bin fünfundzwanzig Jahre alt und wohne in Berlin.", q: "اسمع الجملة. عندها كام سنة؟", options: ["خمسة وعشرين", "خمسة عشر", "تلاتين", "اتنين وعشرين"], answer: 0, why: "قالت fünfundzwanzig — خمسة وعشرين." },

    /* ---------- A2 ---------- */
    { id: "dp07", level: "A2", skill: "قواعد", q: "Ich fahre ____ Bus zur Arbeit.", options: ["mit der", "mit dem", "mit den", "mit das"], answer: 1, why: "mit بتاخد Dativ، و Bus مذكر → dem." },
    { id: "dp08", level: "A2", skill: "قواعد", q: "Gestern ____ ich ins Kino gegangen.", options: ["habe", "bin", "hat", "war"], answer: 1, why: "gehen فعل حركة، فبياخد sein: ich bin gegangen." },
    { id: "dp09", level: "A2", skill: "قواعد", q: "Ich stehe jeden Tag um sieben Uhr ____ .", options: ["auf", "an", "aus", "ein"], answer: 0, why: "aufstehen فعل منفصل، والبادئة بتروح آخر الجملة: stehe … auf." },
    { id: "dp10", level: "A2", skill: "قواعد", q: "Er ____ gestern einen Film gesehen.", options: ["ist", "hat", "war", "wird"], answer: 1, why: "sehen بياخد haben في الـ Perfekt: er hat gesehen." },
    { id: "dp11", level: "A2", skill: "مفردات", q: "إيه معنى «die Wohnung»؟", options: ["الشقة", "الشارع", "المحل", "المكتب"], answer: 0, why: "die Wohnung = الشقة، و wohnen = يسكن." },
    { id: "dp12", level: "A2", skill: "سماع", type: "listen", audio: "Gehen Sie die zweite Straße rechts, die Apotheke ist neben der Bank.", q: "اسمع الجملة. الصيدلية فين؟", options: ["جنب البنك", "مقابل المستشفى", "جوه السوق", "ورا الجامع"], answer: 0, why: "قال neben der Bank — جنب البنك." },

    /* ---------- B1 ---------- */
    { id: "dp13", level: "B1", skill: "قواعد", q: "Ich weiß, dass er morgen ____ .", options: ["kommt", "kommen", "komme", "kam"], answer: 0, why: "في الجملة الثانوية الفعل بيروح الآخر، لكنه لسه مصرف: dass er kommt." },
    { id: "dp14", level: "B1", skill: "قواعد", q: "Wenn ich Zeit ____ , komme ich mit.", options: ["habe", "hab", "hat", "hätte"], answer: 0, why: "في جملة wenn الفعل بيروح الآخر: wenn ich Zeit habe." },
    { id: "dp15", level: "B1", skill: "قواعد", q: "Das ist der Mann, ____ ich gestern getroffen habe.", options: ["der", "den", "dem", "dessen"], answer: 1, why: "المفعول به (Akkusativ مذكر) في الجملة النسبية → den." },
    { id: "dp16", level: "B1", skill: "قواعد", q: "Ich kann nicht kommen, ____ ich habe keine Zeit.", options: ["weil", "denn", "dass", "obwohl"], answer: 1, why: "denn حرف ربط تنسيقي، فالفعل بيفضل في المكان التاني. أما weil فبترمي الفعل الآخر." },
    { id: "dp17", level: "B1", skill: "مفردات", q: "إيه معنى «Es tut mir leid»؟", options: ["أنا آسف", "أنا مبسوط", "مش فاهم", "معلش"], answer: 0, why: "Es tut mir leid = أنا آسف." },
    { id: "dp18", level: "B1", skill: "سماع", type: "listen", audio: "Ich suche eine Wohnung, die nicht zu teuer ist und in der Nähe vom Zentrum liegt.", q: "اسمع الجملة. إيه أهم شرطين؟", options: ["كبيرة وفيه بلكونة", "مش غالية وقريبة من الوسط", "في الدور الأرضي", "مفروشة"], answer: 1, why: "nicht zu teuer و in der Nähe vom Zentrum." },

    /* ---------- B2 ---------- */
    { id: "dp19", level: "B2", skill: "قواعد", q: "Das Haus ____ 1990 gebaut.", options: ["wurde", "wird", "hat", "war gebaut worden"], answer: 0, why: "المبني للمجهول في الماضي: wurde + Partizip II." },
    { id: "dp20", level: "B2", skill: "قواعد", q: "Wenn ich reich ____ , würde ich um die Welt reisen.", options: ["wäre", "bin", "war", "werde"], answer: 0, why: "الشرط غير الواقعي بـ Konjunktiv II: wenn ich reich wäre." },
    { id: "dp21", level: "B2", skill: "قواعد", q: "Ich habe ein ____ Auto gekauft.", options: ["neues", "neue", "neuen", "neu"], answer: 0, why: "بعد ein (بدون أداة تعريف) والاسم محايد في Akkusativ: ein neues Auto." },
    { id: "dp22", level: "B2", skill: "قواعد", q: "Die Frau, ____ ich das Buch gegeben habe, ist meine Lehrerin.", options: ["die", "der", "den", "dem"], answer: 1, why: "geben بتاخد Dativ للشخص، والاسم مؤنث → der." },
    { id: "dp23", level: "B2", skill: "مفردات", q: "إيه معنى «die Verspätung»؟", options: ["التأخير", "السرعة", "الموعد", "الرحلة"], answer: 0, why: "die Verspätung = التأخير، و sich verspäten = يتأخر." },
    { id: "dp24", level: "B2", skill: "سماع", type: "listen", audio: "Wenn ich gewusst hätte, dass der Zug Verspätung hat, wäre ich später losgefahren.", q: "اسمع الجملة. إيه اللي حصل؟", options: ["سافر في وقته", "كان هيوصل متأخر", "لو كان عرف كان خرج متأخر", "القطر كان ملغي"], answer: 2, why: "شرط مستحيل في الماضي: hätte gewusst → wäre später losgefahren." },

    /* ---------- C1 ---------- */
    { id: "dp25", level: "C1", skill: "قواعد", q: "Er sagte, er ____ keine Zeit.", options: ["hat", "habe", "hätte", "hatte gehabt"], answer: 1, why: "الكلام غير المباشر بيستخدم Konjunktiv I: er habe." },
    { id: "dp26", level: "C1", skill: "قواعد", q: "Trotz ____ schlechten Wetters fand das Fest statt.", options: ["dem", "des", "der", "den"], answer: 1, why: "trotz بتاخد Genitiv: trotz des schlechten Wetters." },
    { id: "dp27", level: "C1", skill: "قواعد", q: "Ich hätte das nicht machen ____ .", options: ["sollen", "soll", "sollte", "gesollt"], answer: 0, why: "مع الفعل المساعد في الآخر بيجي المصدر: hätte … machen sollen." },
    { id: "dp28", level: "C1", skill: "قواعد", q: "____ der Kritik wurde das Projekt fortgesetzt.", options: ["Trotz", "Wegen", "Während", "Statt"], answer: 0, why: "trotz = رغم، وهي اللي تناسب المعنى هنا." },
    { id: "dp29", level: "C1", skill: "مفردات", q: "إيه معنى «etwas in Frage stellen»؟", options: ["يسأل سؤال", "يشك في حاجة", "يطلب حاجة", "يوافق على حاجة"], answer: 1, why: "in Frage stellen = يشك في / يضع تحت السؤال." },
    { id: "dp30", level: "C1", skill: "سماع", type: "listen", audio: "Nicht nur, dass er die Frist verpasst hat, er hat auch noch die Unterlagen nicht eingereicht.", q: "اسمع الجملة. هو عمل إيه؟", options: ["سلّم الأوراق في وقتها", "فوّت الميعاد وكمان ماسلّمش الأوراق", "طلب تمديد الميعاد", "رفض المشروع"], answer: 1, why: "اتأخر عن الميعاد (Frist verpasst) وكمان ماسلّمش الأوراق (nicht eingereicht)." }
  ];

  DE.placement = { bands: BANDS, questions: Q };
})();
