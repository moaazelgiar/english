/* لغة كل يوم — الألمانية، المستوى B2 (الطلاقة) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var DE = (RAW.de = RAW.de || {});
  var L = (DE.lessons = DE.lessons || []);

  L.push({
    id: "db2-1", level: "B2", title: "المبني للمجهول: Passiv", sub: "Das Haus wird gebaut", minutes: 15, basics: true,
    goals: ["تحوّل جملة للمجهول", "تعرف الأزمنة المختلفة في المجهول", "تفرّق بين werden و sein في المجهول"],
    sections: [
      { h: "إزاي بيتكوّن", p: "المجهول = <b>werden</b> + <b>Partizip II</b>. <b>Das Haus wird gebaut</b> = البيت بيتبني. الفاعل اللي بيعمل الفعل بيتشال أو بييجي بعد <b>von</b>: <b>Das Haus wird von meinem Vater gebaut</b>." },
      { h: "الأزمنة", p: "المضارع: <b>wird gebaut</b>. الماضي: <b>wurde gebaut</b>. الـ Perfekt: <b>ist gebaut worden</b> (مش geworden — دي قاعدة خاصة بالمجهول). المستقبل: <b>wird gebaut werden</b>.", list: ["Das Haus wird gebaut (مضارع)", "Das Haus wurde gebaut (ماضي)", "Das Haus ist gebaut worden (Perfekt)"] },
      { h: "sein + Partizip: مش مجهول", p: "لو قلت <b>Das Haus ist gebaut</b>، دي مش جملة مجهول، دي <b>حالة</b>: البيت مبني (خلاص). الفرق: <b>wird gebaut</b> = بيتعمل فيه الفعل دلوقتي، و <b>ist gebaut</b> = النتيجة موجودة. ده فرق مهم بيظهر كتير في الأخبار." },
      { h: "المجهول مع المودال", p: "لو فيه فعل مساعد: <b>Das Problem muss gelöst werden</b> = المشكلة لازم تتحل. الترتيب: المودال تاني، والـ Partizip قبل werden في الآخر." },
      { h: "بديل المجهول", p: "في الكلام اليومي الألمان بيهربوا من المجهول وبيستخدموا <b>man</b>: <b>Hier wird viel gearbeitet</b> = <b>Hier arbeitet man viel</b>. الاتنين نفس المعنى تقريبًا، والتاني أسهل وأكتر شيوعًا في الكلام." }
    ],
    examples: [
      { en: "Das Haus wird 1990 gebaut.", ar: "البيت بيتبني سنة ١٩٩٠." },
      { en: "Die Briefe wurden gestern geschickt.", ar: "الجوابات اتبعتت امبارح." },
      { en: "Das Problem muss gelöst werden.", ar: "المشكلة لازم تتحل." },
      { en: "In Deutschland wird viel Bier getrunken.", ar: "في ألمانيا بيشربوا بيرة كتير." },
      { en: "Das Haus ist schon gebaut.", ar: "البيت خلاص اتبني (حالته مبنية)." },
      { en: "Hier arbeitet man viel.", ar: "هنا بيشتغلوا كتير." }
    ],
    simple: [
      { tag: "passiv", title: "المجهول في سطر", text: "werden + Partizip II. الماضي wurde، والـ Perfekt ist … worden. ومودال + Partizip + werden." }
    ],
    exercises: [
      { id: "db2-1-e1", type: "mcq", tag: "passiv", q: "Das Haus ____ 1990 gebaut.", options: ["wurde", "wird", "ist", "hat"], answer: 0, why: "مجهول في الماضي: wurde gebaut." },
      { id: "db2-1-e2", type: "mcq", tag: "passiv", q: "Die Briefe ____ gestern geschickt.", options: ["wurden", "wurde", "werden", "sind"], answer: 0, why: "الجمع → wurden." },
      { id: "db2-1-e3", type: "mcq", tag: "passiv", q: "Das Problem muss gelöst ____ .", options: ["werden", "worden", "sein", "wird"], answer: 0, why: "مع المودال: Partizip + werden." },
      { id: "db2-1-e4", type: "mcq", tag: "passiv", q: "الـ Perfekt من المجهول إيه؟", options: ["ist gebaut geworden", "ist gebaut worden", "hat gebaut worden", "wurde gebaut"], answer: 1, why: "في المجهول بنقول worden مش geworden." },
      { id: "db2-1-e5", type: "mcq", tag: "passiv", q: "«البيت خلاص اتبنى» (حالته) إزاي؟", options: ["Das Haus wird gebaut", "Das Haus ist gebaut", "Das Haus wurde gebaut", "Das Haus hat gebaut"], answer: 1, why: "sein + Partizip = حالة، مش مجهول." },
      { id: "db2-1-e6", type: "mcq", tag: "passiv", q: "بديل المجهول في الكلام اليومي؟", options: ["man", "wir", "es", "sie"], answer: 0, why: "man بتشيل الفاعل المجهول: hier arbeitet man viel." },
      { id: "db2-1-w1", type: "write", tag: "passiv", q: "اكمّل: Die Tür ____ geschlossen. (ماضي مجهول)", accept: ["wurde"], hint: "werden في الماضي", why: "Die Tür wurde geschlossen." },
      { id: "db2-1-w2", type: "write", tag: "passiv", q: "اكمّل: Das muss gemacht ____ .", accept: ["werden"], hint: "مصدر في الآخر", why: "gemacht werden." },
      { id: "db2-1-w3", type: "write", tag: "passiv", q: "اكمّل: Die Arbeit ist erledigt ____ . (Perfekt مجهول)", accept: ["worden"], hint: "مش geworden", why: "ist erledigt worden." }
    ],
    harder: [
      { id: "db2-1-h1", type: "mcq", tag: "passiv", q: "أي جملة من الأربعة صح؟", options: ["Das Haus ist 1990 gebaut worden", "Das Haus ist 1990 gebaut geworden", "Das Haus hat 1990 gebaut worden", "Das Haus wird 1990 gebaut worden"], answer: 0, why: "في المجهول: worden." },
      { id: "db2-1-h2", type: "mcq", tag: "passiv", q: "«هنا بيشتغلوا كتير» بالأسلوب اليومي؟", options: ["Hier wird viel gearbeitet", "Hier arbeitet man viel", "Hier ist viel gearbeitet", "Hier hat man gearbeitet"], answer: 1, why: "man بديل طبيعي للمجهول." },
      { id: "db2-1-h3", type: "write", tag: "passiv", q: "اكمّل: In Deutschland ____ viel Bier getrunken. (مضارع مجهول)", accept: ["wird"], hint: "werden مع الجمع؟ لا، الفاعل مفرد هنا", why: "wird (الفاعل es/الحدث مفرد)." }
    ]
  });

  L.push({
    id: "db2-2", level: "B2", title: "مطابقة الصفة: Adjektivdeklination", sub: "ein neues Auto — das neue Auto", minutes: 16, basics: true,
    goals: ["تعرف إن الصفة بتاخد نهاية حسب الأداة والحالة", "تطبق النهايات الثلاثة", "توصف بدقة من غير ما تخطئ"],
    sections: [
      { h: "الفكرة", p: "الصفة قبل الاسم في الألماني بتاخد <b>نهاية</b> بتعتمد على حاجتين: الأداة اللي قبلها (معرفة أو نكرة أو بدون أداة)، والحالة (Nominativ / Akkusativ / Dativ / Genitiv). عشان كده فيه تلات جداول، ودي أكتر حاجة بتتعب الطلبة." },
      { h: "بعد أداة التعريف", p: "لو الأداة موجودة (der/die/das, dieser, mein…)، الصفة بتاخد <b>-e</b> في أغلب الحالات المفردة و <b>-en</b> في الباقي: <b>das neue Auto</b>، <b>der neue Lehrer</b>، <b>den neuen Lehrer</b>، <b>dem neuen Lehrer</b>، <b>die neuen Autos</b>." },
      { h: "بعد ein / eine", p: "لو الأداة نكرة، الصفة بتشيل الإشارة اللي الأداة مش بتقولها: <b>ein neues Auto</b> (لأن ein مش بتبيّن الجنس في المحايد)، <b>eine neue Wohnung</b>، <b>ein neuer Lehrer</b>. وفي النصب المذكر: <b>einen neuen Lehrer</b>." },
      { h: "بدون أداة", p: "لو مفيش أداة خالص، الصفة بتاخد نهاية قوية بتبيّن الجنس والحالة لوحدها: <b>neues Auto</b>، <b>neue Wohnung</b>، <b>frischer Kaffee</b>، <b>mit heißem Wasser</b>." },
      { h: "الطريق العملي", p: "بدل ما تحفظ التلات جداول كاملة، احفظ النمط الأشهر: بعد أداة معرفة → <b>-e</b> في المفرد المرفوع (والنصب المؤنث والمحايد) و <b>-en</b> في الباقي. وبعد ein → خد النهاية اللي الأداة مش بتوضحها. وده بيغطي ٩٠٪ من الكلام اليومي.", note: "لو حسّيت إنك بتغلط كتير، استخدم صيغة تانية: «Das Auto ist neu» بدل «Das ist ein neues Auto». المعنى يوصل والنهاية تبقى مش مشكلة." }
    ],
    examples: [
      { en: "Ich habe ein neues Auto gekauft.", ar: "اشتريت عربية جديدة." },
      { en: "Das neue Auto ist teuer.", ar: "العربية الجديدة غالية." },
      { en: "Ich sehe den neuen Lehrer.", ar: "شايف المدرس الجديد." },
      { en: "Wir wohnen in einer kleinen Wohnung.", ar: "ساكنين في شقة صغيرة." },
      { en: "Er trinkt frischen Kaffee.", ar: "بيشرب قهوة طازة." },
      { en: "Mit heißem Wasser waschen.", ar: "بيغسل بمية سخنة." }
    ],
    simple: [
      { tag: "adjektiv", title: "الصفة في سطر", text: "بعد der/die/das: -e في المفرد المرفوع، -en في الباقي. وبعد ein: خد النهاية اللي الأداة مش بتقولها." }
    ],
    exercises: [
      { id: "db2-2-e1", type: "mcq", tag: "adjektiv", q: "Ich habe ein ____ Auto gekauft.", options: ["neues", "neue", "neuen", "neu"], answer: 0, why: "بعد ein والاسم محايد في النصب → neues." },
      { id: "db2-2-e2", type: "mcq", tag: "adjektiv", q: "Das ____ Auto ist teuer.", options: ["neue", "neues", "neuen", "neu"], answer: 0, why: "بعد das في المرفوع → -e: das neue Auto." },
      { id: "db2-2-e3", type: "mcq", tag: "adjektiv", q: "Ich sehe den ____ Lehrer.", options: ["neue", "neuen", "neues", "neu"], answer: 1, why: "بعد den (نصب مذكر) → -en." },
      { id: "db2-2-e4", type: "mcq", tag: "adjektiv", q: "Wir wohnen in einer ____ Wohnung.", options: ["kleine", "kleinen", "kleiner", "kleines"], answer: 1, why: "بعد einer (Dativ مؤنث) → -en." },
      { id: "db2-2-e5", type: "mcq", tag: "adjektiv", q: "Er trinkt ____ Kaffee. (بدون أداة)", options: ["frischen", "frischer", "frische", "frisches"], answer: 1, why: "بدون أداة، مذكر مرفوع → -er: frischer Kaffee." },
      { id: "db2-2-e6", type: "mcq", tag: "adjektiv", q: "Die ____ Häuser sind alt.", options: ["alten", "alte", "altes", "alter"], answer: 0, why: "بعد die في الجمع → -en." },
      { id: "db2-2-w1", type: "write", tag: "adjektiv", q: "اكمّل: Ich habe eine ____ Wohnung. (neu)", accept: ["neue"], hint: "بعد eine", why: "eine neue Wohnung." },
      { id: "db2-2-w2", type: "write", tag: "adjektiv", q: "اكمّل: Der ____ Mann ist mein Vater. (alt)", accept: ["alte"], hint: "بعد der مرفوع", why: "der alte Mann." },
      { id: "db2-2-w3", type: "write", tag: "adjektiv", q: "اكمّل: Ich helfe dem ____ Mann. (alt)", accept: ["alten"], hint: "Dativ بعد dem", why: "dem alten Mann." }
    ],
    harder: [
      { id: "db2-2-h1", type: "mcq", tag: "adjektiv", q: "أي جملة تعتبرها صحيحة؟", options: ["Ich habe ein neuer Auto", "Ich habe ein neues Auto", "Ich habe ein neuen Auto", "Ich habe ein neue Auto"], answer: 1, why: "محايد نصب بعد ein → neues." },
      { id: "db2-2-h2", type: "mcq", tag: "adjektiv", q: "Mit ____ Wasser waschen.", options: ["heißem", "heißen", "heißer", "heiße"], answer: 0, why: "بدون أداة، Dativ محايد → -em." },
      { id: "db2-2-h3", type: "write", tag: "adjektiv", q: "اكمّل: Die ____ Frau ist meine Lehrerin. (jung)", accept: ["junge"], hint: "بعد die مرفوع مؤنث", why: "die junge Frau." }
    ]
  });

  L.push({
    id: "db2-3", level: "B2", title: "الشرط: Konjunktiv II", sub: "wäre — hätte — würde", minutes: 15, basics: true,
    goals: ["تكوّن الشرط غير الواقعي", "تعرف أشهر الأفعال في الـ Konjunktiv II", "تعبر عن النصيحة والرغبة"],
    sections: [
      { h: "الفكرة", p: "الـ Konjunktiv II بيستخدم للحاجة <b>غير الواقعية</b>: لو كنت مكانك، لو كان معايا فلوس، كنت عملت. <b>Wenn ich reich wäre, würde ich reisen</b> = لو كنت غني، كنت سافرت." },
      { h: "الأفعال الأساسية", p: "أهم تلاتة لازم تعرفهم: <b>wäre</b> (sein)، <b>hätte</b> (haben)، و <b>würde</b> + مصدر لكل فعل تاني. <b>Ich wäre gern in Paris</b>، <b>Ich hätte gern mehr Zeit</b>، <b>Ich würde gern kommen</b>." },
      { h: "الأفعال القوية", p: "فيه أفعال بتستخدم شكلها الخاص مش würde: <b>könnte</b> (كان يقدر)، <b>müsste</b> (كان لازم)، <b>dürfte</b>، <b>wollte</b>، <b>sollte</b>. <b>Könntest du mir helfen?</b> = ممكن تساعدني؟ (أدب أكتر من kannst)." },
      { h: "الجملة الشرطية", p: "شرطين ونتيجة: <b>Wenn ich Zeit hätte, würde ich kommen</b>. ولاحظ إن wenn بترمي الفعل الآخر زي أي جملة ثانوية. ولو الجملة الرئيسية الأول: <b>Ich würde kommen, wenn ich Zeit hätte</b>." },
      { h: "الأدب والرغبة", p: "الـ Konjunktiv II هو أسلوب الأدب في الألماني: <b>Ich hätte eine Frage</b> (عندي سؤال — بلطف)، <b>Könnten Sie das wiederholen?</b>، <b>Ich würde sagen…</b> (كنت هقول…). وكمان للرغبات: <b>Wenn ich nur mehr Zeit hätte!</b>" }
    ],
    examples: [
      { en: "Wenn ich reich wäre, würde ich reisen.", ar: "لو كنت غني، كنت سافرت." },
      { en: "Ich hätte gern einen Kaffee.", ar: "عايز قهوة لو سمحت." },
      { en: "Könntest du mir helfen?", ar: "ممكن تساعدني؟" },
      { en: "An deiner Stelle würde ich das nicht machen.", ar: "لو كنت مكانك، مكنتش عملت كده." },
      { en: "Ich müsste mehr lernen.", ar: "كان لازم أذاكر أكتر." },
      { en: "Wenn ich nur mehr Zeit hätte!", ar: "يا ريت كان عندي وقت أكتر!" }
    ],
    simple: [
      { tag: "konj2", title: "Konjunktiv II في سطر", text: "wäre، hätte، würde + مصدر. و konnte→könnte، musste→müsste للأدب والشرط." }
    ],
    exercises: [
      { id: "db2-3-e1", type: "mcq", tag: "konj2", q: "Wenn ich reich ____ , würde ich reisen.", options: ["wäre", "bin", "war", "werde"], answer: 0, why: "sein في Konjunktiv II: wäre." },
      { id: "db2-3-e2", type: "mcq", tag: "konj2", q: "Ich ____ gern einen Kaffee.", options: ["hätte", "habe", "hatte", "werde"], answer: 0, why: "طلب مهذب: ich hätte gern." },
      { id: "db2-3-e3", type: "mcq", tag: "konj2", q: "____ du mir bitte helfen?", options: ["Könntest", "Kannst", "Konntest", "Könnte"], answer: 0, why: "الأدب بيستخدم könnte: könntest du…؟" },
      { id: "db2-3-e4", type: "mcq", tag: "konj2", q: "Wenn ich Zeit ____ , würde ich kommen.", options: ["hätte", "habe", "hatte", "haben"], answer: 0, why: "شرط غير واقعي: hätte." },
      { id: "db2-3-e5", type: "mcq", tag: "konj2", q: "«لو كنت مكانك» إزاي؟", options: ["An deiner Stelle", "In deinem Platz", "Auf deine Stelle", "Bei dir Stelle"], answer: 0, why: "التعبير الثابت: an deiner Stelle." },
      { id: "db2-3-e6", type: "mcq", tag: "konj2", q: "Ich ____ mehr lernen. (كان لازم)", options: ["müsste", "muss", "musste", "müsste nicht"], answer: 0, why: "müssen في Konjunktiv II: müsste." },
      { id: "db2-3-w1", type: "write", tag: "konj2", q: "اكمّل: Wenn ich du ____ , würde ich mitkommen. (sein)", accept: ["wäre"], hint: "Konjunktiv II من sein", why: "wenn ich du wäre." },
      { id: "db2-3-w2", type: "write", tag: "konj2", q: "اكمّل: Ich ____ gern mehr Zeit. (haben، Konjunktiv II)", accept: ["hätte"], hint: "Konjunktiv II من haben", why: "ich hätte gern." },
      { id: "db2-3-w3", type: "write", tag: "konj2", q: "اكتب «كنت هساعدك» (würde + helfen)", accept: ["ich würde dir helfen", "ich würde helfen"], hint: "würde + مصدر", why: "Ich würde dir helfen." }
    ],
    harder: [
      { id: "db2-3-h1", type: "mcq", tag: "konj2", q: "أنهي جملة من دول صح؟", options: ["Wenn ich Zeit hätte, würde ich kommen", "Wenn ich Zeit habe, würde ich kommen", "Wenn ich Zeit hätte, ich würde kommen", "Wenn ich hätte Zeit, würde ich kommen"], answer: 0, why: "wenn + الفعل آخر، والنتيجة würde + مصدر." },
      { id: "db2-3-h2", type: "mcq", tag: "konj2", q: "أي واحد أسلوب أدب أكتر؟", options: ["Kannst du mir helfen?", "Könntest du mir helfen?", "Hilfst du mir?", "Du hilfst mir"], answer: 1, why: "Konjunktiv II بيخلي الطلب ألطف." },
      { id: "db2-3-h3", type: "write", tag: "konj2", q: "اكمّل: An deiner Stelle ____ ich das nicht machen. (werden، Konjunktiv II)", accept: ["würde"], hint: "würde", why: "ich würde das nicht machen." }
    ]
  });

  L.push({
    id: "db2-4", level: "B2", title: "الجمل النسبية والضمائر النسبية", sub: "der Mann, der… — die Frau, der ich…", minutes: 15, basics: true,
    goals: ["تربط جملتين بضمير نسبي", "تختار حالة الضمير الصح", "تستخدم wo و was صح"],
    sections: [
      { h: "الأساس", p: "الجملة النسبية بتوصف اسم قبلها، وبتفتح بضمير نسبي: <b>Der Mann, der dort steht, ist mein Onkel</b>. الضمير النسبي بياخد حالته من وظيفته في الجملة النسبية نفسها، مش من الاسم اللي قبله." },
      { h: "الحالات", p: "الفاعل: <b>der/die/das/die</b>. النصب: <b>den/die/das/die</b>. الجر: <b>dem/der/dem/denen</b>. المضاف إليه: <b>dessen/deren</b>. <b>Der Mann, den ich gesehen habe</b> (نصب)، <b>Die Frau, der ich geholfen habe</b> (جر)." },
      { h: "مكان الفعل", p: "الجملة النسبية جملة ثانوية، فالفعل بيروح <b>آخرها</b>: <b>Der Mann, der dort steht, ist mein Onkel</b> — steht في الآخر. ولو فيه فعل مساعد، المساعد هو اللي بيروح الآخر: <b>…, den ich gesehen habe</b>." },
      { h: "مع حروف الجر", p: "لو الفعل بياخد حرف جر، الحرف بييجي قبل الضمير: <b>Das ist der Mann, mit dem ich arbeite</b>، <b>Die Firma, bei der ich arbeite</b>، <b>Das Buch, über das wir sprechen</b>." },
      { h: "wo و was", p: "<b>wo</b> للمكان والوقت: <b>Die Stadt, wo ich geboren bin</b>، <b>Der Tag, wo wir uns trafen</b>. و <b>was</b> بعد كل حاجة مش محددة: <b>Das ist alles, was ich weiß</b>، <b>Etwas, was mich ärgert</b>." }
    ],
    examples: [
      { en: "Der Mann, der dort steht, ist mein Onkel.", ar: "الراجل اللي واقف هناك ده عمي." },
      { en: "Die Frau, die ich gestern gesehen habe, ist Lehrerin.", ar: "الست اللي شفتها امبارح مدرسة." },
      { en: "Das Buch, das ich lese, ist spannend.", ar: "الكتاب اللي بقراه مشوق." },
      { en: "Der Kollege, mit dem ich arbeite, ist nett.", ar: "الزميل اللي بشتغل معاه لطيف." },
      { en: "Die Stadt, wo ich geboren bin, ist klein.", ar: "المدينة اللي اتولدت فيها صغيرة." },
      { en: "Das ist alles, was ich weiß.", ar: "ده كل اللي أعرفه." }
    ],
    simple: [
      { tag: "relativ", title: "الجملة النسبية في سطر", text: "الضمير بياخد حالته من وظيفته جوه الجملة النسبية، والفعل بيروح آخرها." }
    ],
    exercises: [
      { id: "db2-4-e1", type: "mcq", tag: "relativ", q: "Der Mann, ____ dort steht, ist mein Onkel.", options: ["der", "den", "dem", "dessen"], answer: 0, why: "فاعل الجملة النسبية → der." },
      { id: "db2-4-e2", type: "mcq", tag: "relativ", q: "Die Frau, ____ ich gestern gesehen habe, ist Lehrerin.", options: ["die", "der", "den", "dem"], answer: 0, why: "مفعول به مؤنث → die." },
      { id: "db2-4-e3", type: "mcq", tag: "relativ", q: "Der Mann, ____ ich geholfen habe, ist mein Nachbar.", options: ["der", "den", "dem", "dessen"], answer: 2, why: "helfen + Dativ → dem." },
      { id: "db2-4-e4", type: "mcq", tag: "relativ", q: "Das Buch, ____ ich lese, ist spannend.", options: ["das", "den", "dem", "der"], answer: 0, why: "مفعول به محايد → das." },
      { id: "db2-4-e5", type: "mcq", tag: "relativ", q: "Der Kollege, ____ ich arbeite, ist nett.", options: ["mit dem", "mit den", "mit der", "dem"], answer: 0, why: "arbeiten mit + Dativ مذكر → mit dem." },
      { id: "db2-4-e6", type: "mcq", tag: "relativ", q: "Das ist alles, ____ ich weiß.", options: ["das", "was", "wo", "wer"], answer: 1, why: "بعد all/es/etwas بنستخدم was." },
      { id: "db2-4-w1", type: "write", tag: "relativ", q: "اكمّل: Die Stadt, ____ ich geboren bin, ist klein.", accept: ["wo"], hint: "مكان", why: "die Stadt, wo…" },
      { id: "db2-4-w2", type: "write", tag: "relativ", q: "اكمّل: Der Film, ____ wir gesehen haben, war gut. (مذكر نصب)", accept: ["den"], hint: "مفعول به مذكر", why: "den wir gesehen haben." },
      { id: "db2-4-w3", type: "write", tag: "relativ", q: "اكمّل: Die Firma, bei ____ ich arbeite, ist groß.", accept: ["der"], hint: "bei + Dativ مؤنث", why: "bei der ich arbeite." }
    ],
    harder: [
      { id: "db2-4-h1", type: "mcq", tag: "relativ", q: "أي جملة واضح إنها صح؟", options: ["Der Mann, der ich gesehen habe, ist nett", "Der Mann, den ich gesehen habe, ist nett", "Der Mann, dem ich gesehen habe, ist nett", "Der Mann, das ich gesehen habe, ist nett"], answer: 1, why: "sehen + Akkusativ مذكر → den." },
      { id: "db2-4-h2", type: "mcq", tag: "relativ", q: "Die Kinder, ____ ich geholfen habe, sind nett.", options: ["die", "denen", "der", "den"], answer: 1, why: "helfen + Dativ جمع → denen." },
      { id: "db2-4-h3", type: "write", tag: "relativ", q: "اكمّل: Der Tag, ____ wir uns trafen, war schön.", accept: ["wo", "an dem"], hint: "وقت", why: "der Tag, wo / an dem…" }
    ]
  });

  L.push({
    id: "db2-5", level: "B2", kind: "review", title: "مراجعة B2", sub: "المجهول والصفة والشرط والنسبية", minutes: 16, basics: false,
    goals: ["تختبر المستوى اللي بيخلي الألماني بتاعك متعلم", "تكتشف نقطة ضعف واحدة", "تخلص المسار A1 → B2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: المبني للمجهول، مطابقة الصفة، الـ Konjunktiv II، والجمل النسبية. دي الأربعة اللي بيفرقوا بين B1 و B2 في أي امتحان معتمد." },
      { h: "أكتر غلطة بتتكرر", p: "نهاية الصفة، وworden في المجهول، وحالة الضمير النسبي. التلاتة دول بيمشوا بنفس المنطق: كل واحد بياخد شكله من وظيفته في الجملة، مش من الكلمة اللي قبله.", list: ["das neue Auto / ein neues Auto", "ist gebaut worden (مش geworden)", "der Mann, den ich sehe"] },
      { h: "بعد كده", p: "بعد المراجعة دي بتبقى خلصت المسار كله A1 → B2. اللي بيفضل هو الممارسة: ١٠٠٠ كلمة و٣٠٠ جملة في المكتبة، والمراجعة اليومية للأسئلة اللي بتغلط فيها." }
    ],
    examples: [
      { en: "Das Problem muss so schnell wie möglich gelöst werden.", ar: "المشكلة لازم تتحل في أسرع وقت." },
      { en: "Wenn ich mehr Zeit hätte, würde ich mehr lesen.", ar: "لو كان عندي وقت أكتر، كنت قريت أكتر." },
      { en: "Der Kollege, mit dem ich arbeite, ist sehr erfahren.", ar: "الزميل اللي بشتغل معاه خبرته كبيرة." }
    ],
    simple: [
      { tag: "recap4", title: "ملخص B2 في سطر", text: "werden + Partizip للمجهول، نهايات الصفة حسب الأداة، wäre/hätte/würde للشرط، والضمير النسبي بحالته." }
    ],
    exercises: [
      { id: "db2-5-e1", type: "mcq", tag: "recap4", q: "Die Briefe ____ letzte Woche geschickt.", options: ["wurden", "wurde", "werden", "sind"], answer: 0, why: "جمع في الماضي المجهول: wurden." },
      { id: "db2-5-e2", type: "mcq", tag: "recap4", q: "Ich habe mir ein ____ Auto gekauft.", options: ["neues", "neue", "neuen", "neu"], answer: 0, why: "بعد ein محايد نصب → neues." },
      { id: "db2-5-e3", type: "mcq", tag: "recap4", q: "Wenn ich mehr Zeit ____ , würde ich kommen.", options: ["hätte", "habe", "hatte", "haben"], answer: 0, why: "شرط غير واقعي → hätte." },
      { id: "db2-5-e4", type: "mcq", tag: "recap4", q: "Der Mann, ____ ich gestern geholfen habe, ist mein Nachbar.", options: ["dem", "den", "der", "das"], answer: 0, why: "helfen + Dativ → dem." },
      { id: "db2-5-e5", type: "mcq", tag: "recap4", q: "Das Haus ist 1990 gebaut ____ .", options: ["worden", "geworden", "werden", "wurde"], answer: 0, why: "في المجهول: worden." },
      { id: "db2-5-e6", type: "mcq", tag: "recap4", q: "Die ____ Frau ist meine Lehrerin.", options: ["junge", "jungen", "junges", "junger"], answer: 0, why: "بعد die مؤنث مرفوع → -e." },
      { id: "db2-5-w1", type: "write", tag: "recap4", q: "اكمّل: Das muss sofort gemacht ____ .", accept: ["werden"], hint: "مصدر", why: "gemacht werden." },
      { id: "db2-5-w2", type: "write", tag: "recap4", q: "اكمّل: Ich ____ jetzt gern mehr Zeit. (haben، Konjunktiv II)", accept: ["hätte"], hint: "Konjunktiv II", why: "ich hätte gern." },
      { id: "db2-5-w3", type: "write", tag: "recap4", q: "اكمّل: Der Film, ____ wir gesehen haben, war gut.", accept: ["den"], hint: "نصب مذكر", why: "den wir gesehen haben." }
    ],
    harder: [
      { id: "db2-5-h1", type: "mcq", tag: "recap4", q: "من الأربعة، اختار الجملة الصح:", options: ["Wenn ich reich wäre, würde ich reisen", "Wenn ich reich bin, würde ich reisen", "Wenn ich wäre reich, würde ich reisen", "Wenn ich reich wäre, ich würde reisen"], answer: 0, why: "wenn + الفعل آخر، والنتيجة würde + مصدر." },
      { id: "db2-5-h2", type: "mcq", tag: "recap4", q: "اختار الجملة اللي فيها غلطة:", options: ["Das Haus wurde 1990 gebaut", "Das Haus ist 1990 gebaut worden", "Das Haus ist 1990 gebaut geworden", "Das Haus wird gebaut"], answer: 2, why: "الصح worden مش geworden." },
      { id: "db2-5-h3", type: "write", tag: "recap4", q: "اكمّل: Die Kinder, ____ ich geholfen habe, sind nett.", accept: ["denen"], hint: "Dativ جمع", why: "denen." }
    ]
  });
})();
