/* لغة كل يوم — الإسبانية، المستوى A1 (البدايات) */
(function () {
  "use strict";
  window.App = window.App || {};
  var RAW = (window.App.RAW = window.App.RAW || {});
  var ES = (RAW.es = RAW.es || {});
  var L = (ES.lessons = ES.lessons || []);

  L.push({
    id: "sa1-1", level: "A1", title: "أصوات الإسباني: ñ و j و ll و rr", sub: "ñ — j — ll — rr — c / z — h muda", minutes: 12, basics: true,
    goals: ["تنطق ñ و j صح", "تفرّق بين ll و r و rr", "تعرف إن h مبتتنطقش"],
    sections: [
      { h: "ليه نبدأ بالصوت", p: "الإسباني بيتكتب بحروف واضحة، ونطقه ثابت تقريبًا زي الإيطالي. الفرق إن فيه شوية أصوات مش في العربي، وأشهرها <b>ñ</b> و <b>j</b> و <b>rr</b>. لو عرفتهم، قراءتك بتبقى مفهومة من أول أسبوع." },
      { h: "ñ", p: "<b>ñ</b> = نون مدغومة زي gn الإيطالي: <b>España</b>، <b>niño</b> (طفل)، <b>mañana</b> (بكرة). اللسان بيلزق في سقف الحلق، مش «نيو» عادية." },
      { h: "j و g", p: "<b>j</b> = خاء غليظة: <b>trabajo</b> (شغل)، <b>jamón</b>، <b>México</b>. و <b>g</b> قبل e أو i بتتنطق زي j: <b>gente</b> = خينتي، <b>girasol</b>. أما قبل a/o/u فبتتنطق «ج» عادية: <b>gato</b>." },
      { h: "ll و rr", p: "<b>ll</b> = «ي» مشددة في أغلب البلاد: <b>llave</b> (مفتاح) = يابي، <b>calle</b> = كايي. و <b>rr</b> = راء مكررة مشددة: <b>perro</b> (كلب) ≠ <b>pero</b> (لكن). والـ <b>r</b> المفردة في أول الكلمة بتتكرر شوية كمان." },
      { h: "c و z و h", p: "<b>c</b> قبل e/i و <b>z</b> بتتنطق «ث» في إسبانيا و«س» في أمريكا اللاتينية: <b>gracias</b> = جراتسياس/جراسياس. و <b>h</b> مبتتنطقش خالص: <b>hola</b> = أولا، <b>hotel</b> = أوتيل." },
      { h: "الضغط", p: "الضغط على المقطع قبل الأخير غالبًا في الكلمات المنتهية بحرف علة أو n أو s (<b>ca-SA</b>، <b>ha-BLAN</b>)، وعلى الآخر في الكلمات المنتهية بحرف ساكن تاني (<b>ha-BLAR</b>). والأكسان المكتوب بيقولك الضغط فين بالظبط." }
    ],
    examples: [
      { en: "Hola, me llamo Omar.", ar: "أهلاً، اسمي عمر." },
      { en: "Mi niño está en casa.", ar: "ابني في البيت." },
      { en: "Trabajo en Madrid.", ar: "بشتغل في مدريد." },
      { en: "La llave está en la mesa.", ar: "المفتاح على الترابيزة." },
      { en: "Tengo un perro pequeño.", ar: "عندي كلب صغير." },
      { en: "Muchas gracias.", ar: "شكرًا جزيلًا." }
    ],
    simple: [
      { tag: "ñ", title: "ñ و j في سطر", text: "ñ = نون مدغومة (mañana). j = خاء (trabajo). و g قبل e/i = خ كمان." },
      { tag: "rr", title: "ll و rr في سطر", text: "ll = ي مشددة (llave). rr = راء مكررة (perro ≠ pero)." }
    ],
    exercises: [
      { id: "sa1-1-e1", type: "mcq", tag: "ñ", q: "كلمة mañana فيها صوت:", options: ["ن عادية", "نون مدغومة", "م", "ني"], answer: 1, why: "ñ نون مدغومة، مش ن عادية." },
      { id: "sa1-1-e2", type: "mcq", tag: "j", q: "كلمة trabajo فيها صوت:", options: ["ج", "خ", "ه", "ك"], answer: 1, why: "j = خاء: تراباخو." },
      { id: "sa1-1-e3", type: "mcq", tag: "ll", q: "كلمة llave بتتنطق إزاي؟", options: ["لاڤي", "يابي", "لافي", "جافي"], answer: 1, why: "ll = ي مشددة: يابي." },
      { id: "sa1-1-e4", type: "mcq", tag: "rr", q: "إيه الفرق بين perro و pero؟", options: ["مفيش فرق", "perro فيها راء مكررة", "pero فيها راء مكررة", "الاتنين نفس المعنى"], answer: 1, why: "perro = كلب، pero = لكن، والفرق في تشديد الراء." },
      { id: "sa1-1-e5", type: "mcq", tag: "h", q: "كلمة hola بتبدأ بصوت:", options: ["ه", "خ", "ح", "مفيش صوت (h ساكتة)"], answer: 3, why: "h مبتتنطقش: أولا." },
      { id: "sa1-1-e6", type: "mcq", tag: "letters", q: "gente بتتنطق إزاي في أولها؟", options: ["جينتي", "خينتي", "غينتي", "كينتي"], answer: 1, why: "g قبل e = خ." },
      { id: "sa1-1-w1", type: "write", tag: "letters", q: "اكتب الكلمة الإسبانية اللي معناها «بيت» (casa)", accept: ["casa", "la casa"], hint: "أربع حروف", why: "casa = بيت." },
      { id: "sa1-1-w2", type: "write", tag: "letters", q: "اكتب الكلمة الإسبانية اللي معناها «أهلاً» (hola)", accept: ["hola"], hint: "h ساكتة", why: "hola = أهلاً." },
      { id: "sa1-1-w3", type: "write", tag: "letters", q: "اكتب الكلمة الإسبانية اللي معناها «بكرة» (mañana)", accept: ["mañana", "manana"], hint: "فيها ñ", why: "mañana = بكرة." }
    ],
    harder: [
      { id: "sa1-1-h1", type: "mcq", tag: "letters", q: "أي كلمة فيها صوت «خ»؟", options: ["gato", "gente", "casa", "perro"], answer: 1, why: "gente: g قبل e = خ." },
      { id: "sa1-1-h2", type: "mcq", tag: "letters", q: "gracias بتتنطق إزاي في إسبانيا؟", options: ["جراسياس", "جراتسياس", "خراسياس", "جراكياس"], answer: 1, why: "c قبل i = ث في إسبانيا." },
      { id: "sa1-1-h3", type: "write", tag: "letters", q: "اكتب الكلمة الإسبانية اللي معناها «كلب» (perro)", accept: ["perro"], hint: "براء مكررة", why: "perro = كلب." }
    ]
  });

  L.push({
    id: "sa1-2", level: "A1", title: "التحيات و tú / usted", sub: "hola — buenos días — tú ولا usted؟", minutes: 11, basics: true,
    goals: ["تسلّم وتعرّف بنفسك", "تفرّق بين tú و usted", "تسأل سؤال بسيط وتفهم الجواب"],
    sections: [
      { h: "التحيات", p: "<b>Hola</b> في أي وقت وبين أي حد، و <b>Buenos días</b> الصبح، و <b>Buenas tardes</b> بعد الضهر، و <b>Buenas noches</b> بالليل. والوداع <b>Adiós</b> أو <b>Hasta luego</b>." },
      { h: "tú ولا usted؟", p: "<b>usted</b> للغرباء والناس الأكبر والمدير، وبتاخد الفعل في صيغة هو/هي. و <b>tú</b> للأصحاب والعيلة. وفي إسبانيا فيه كمان <b>vosotros</b> للجمع غير الرسمي، وأمريكا اللاتينية بتستخدم <b>ustedes</b> للكل.", list: ["مع الدكتور: usted", "مع صاحبك: tú", "مع مجموعة أصحاب في إسبانيا: vosotros"] },
      { h: "تعرّف بنفسك", p: "<b>Me llamo …</b> = اسمي، و <b>Soy …</b> = أنا (جنسية أو شغل)، و <b>Soy de Egipto</b> = أنا من مصر. والرد المهذب: <b>Mucho gusto</b> = تشرّفت." },
      { h: "السؤال عن الحال", p: "<b>¿Cómo está?</b> رسمي، و <b>¿Cómo estás?</b> بين الأصحاب. والرد: <b>Bien, gracias</b> أو <b>Muy bien, ¿y usted?</b>. ولاحظ إن الحال بـ <b>estar</b> مش ser." },
      { h: "الشكر والاعتذار", p: "<b>Gracias</b> = شكرًا، و <b>Muchas gracias</b> = شكرًا جزيلًا. والرد <b>De nada</b>. والاعتذار <b>Perdón</b> أو <b>Disculpe</b> (رسمي)." }
    ],
    examples: [
      { en: "Buenos días, me llamo Karim.", ar: "صباح الخير، اسمي كريم." },
      { en: "Mucho gusto, yo soy Sofía.", ar: "تشرّفت، أنا صوفيا." },
      { en: "¿Cómo está? — Bien, gracias.", ar: "إزيك؟ — بخير، شكرًا." },
      { en: "Hola, ¿cómo estás? — Bien, ¿y tú?", ar: "أهلاً، إيه الأخبار؟ — تمام، وأنت؟" },
      { en: "Disculpe, ¿dónde está la estación?", ar: "لو سمحت، فين المحطة؟" },
      { en: "No entiendo. ¿Puede repetir?", ar: "أنا مش فاهم. ممكن تعيد؟" }
    ],
    simple: [
      { tag: "tu-usted", title: "tú و usted في سطر", text: "usted = احترام، والفعل زي هو/هي. tú = قرب. ولو شاكك، استخدم usted." },
      { tag: "intro", title: "تعريف النفس في سطر", text: "Me llamo + الاسم. Soy de + البلد. Mucho gusto." }
    ],
    exercises: [
      { id: "sa1-2-e1", type: "mcq", tag: "tu-usted", q: "بتقابل مدير الشركة أول مرة. تقوله إيه؟", options: ["¿Qué tal, tío?", "Buenos días, ¿cómo está?", "Hola, ¿cómo estás?", "¿Qué pasa?"], answer: 1, why: "مع الرسمي: usted." },
      { id: "sa1-2-e2", type: "mcq", tag: "intro", q: "«اسمي كريم» إزاي؟", options: ["Soy Karim", "Me llamo Karim", "Tengo Karim", "Yo Karim"], answer: 1, why: "me llamo = اسمي." },
      { id: "sa1-2-e3", type: "mcq", tag: "greet", q: "إيه معنى «Buenas noches»؟", options: ["صباح الخير", "مساء الخير / تصبح على خير", "أهلاً", "بعد الضهر"], answer: 1, why: "Buenas noches تحية بالليل ووداع قبل النوم." },
      { id: "sa1-2-e4", type: "mcq", tag: "tu-usted", q: "صاحبك قالك «¿cómo estás?». ترد إزاي؟", options: ["Bien, ¿y usted?", "Bien, ¿y tú?", "¿Cómo está?", "No entiendo"], answer: 1, why: "هو قال بصيغة tú، فترد بـ tú." },
      { id: "sa1-2-e5", type: "mcq", tag: "polite", q: "واحد قالك gracias. ترد إيه؟", options: ["De nada", "Adiós", "Perdón", "Hola"], answer: 0, why: "de nada = العفو." },
      { id: "sa1-2-e6", type: "mcq", tag: "polite", q: "عايز تسأل حد في الشارع، تبدأ بإيه؟", options: ["¡Oye!", "Disculpe", "Gracias", "Hasta luego"], answer: 1, why: "Disculpe هي المدخل المهذب." },
      { id: "sa1-2-w1", type: "write", tag: "greet", q: "اكتب كلمة «شكرًا» بالإسباني", accept: ["gracias"], hint: "سبعة حروف", why: "gracias." },
      { id: "sa1-2-w2", type: "write", tag: "intro", q: "اكتب «اسمي» بالإسباني (أول كلمتين)", accept: ["me llamo"], hint: "Me ll…", why: "me llamo." },
      { id: "sa1-2-w3", type: "write", tag: "polite", q: "اكتب «العفو» بالإسباني (أول كلمتين)", accept: ["de nada"], hint: "De n…", why: "de nada." }
    ],
    harder: [
      { id: "sa1-2-h1", type: "mcq", tag: "tu-usted", q: "في إسبانيا، الجمع غير الرسمي إيه؟", options: ["ustedes", "vosotros", "ellos", "tú"], answer: 1, why: "vosotros في إسبانيا، و ustedes للرسمي." },
      { id: "sa1-2-h2", type: "mcq", tag: "greet", q: "إمتى تقول «Buenas tardes»؟", options: ["الصبح", "بعد الضهر", "قبل النوم", "في الفجر"], answer: 1, why: "بعد الضهر لحد المغرب." },
      { id: "sa1-2-h3", type: "write", tag: "intro", q: "اكتب «أنا من مصر» بالإسباني", accept: ["soy de egipto"], hint: "Soy de…", why: "Soy de Egipto." }
    ]
  });

  L.push({
    id: "sa1-3", level: "A1", title: "الجنس والجمع والأدوات", sub: "-o / -a — el / la — los / las", minutes: 13, basics: true,
    goals: ["تعرف جنس الاسم من نهايته", "تعمل الجمع الصح", "تختار الأداة الصح"],
    sections: [
      { h: "الجنس", p: "الأسماء اللي بتخلص بـ <b>-o</b> غالبًا مذكر: <b>libro</b>، <b>gato</b>. واللي بتخلص بـ <b>-a</b> غالبًا مؤنث: <b>casa</b>، <b>mesa</b>. وفيه شواذ مهمة: <b>el día</b> (يوم، مذكر رغم نهايته)، <b>la mano</b> (إيد، مؤنث)، <b>el problema</b> و <b>el mapa</b> (مذكرين رغم -a)." },
      { h: "الجمع", p: "لو الاسم بيخلص بحرف علة، بنضيف <b>-s</b>: libro → libros، casa → casas. ولو بيخلص بحرف ساكن، بنضيف <b>-es</b>: ciudad → ciudades، profesor → profesores. والكلمات اللي بتخلص بـ z بتحولها لـ c: lápiz → lápices." },
      { h: "الأدوات", p: "المفرد: <b>el</b> مذكر و <b>la</b> مؤنث. والجمع: <b>los</b> و <b>las</b>. والنكرة: <b>un / una / unos / unas</b>. <b>el libro / los libros</b>، <b>la casa / las casas</b>." },
      { h: "الحذف", p: "قبل <b>a</b> و <b>e</b> المشددة، الـ el و la بيتحذفوا: <b>el amigo → el amigo</b> (بيفضل)، لكن <b>de el → del</b> و <b>a el → al</b>. والأداة قبل كلمة بادئة بـ a مشددة بتبقى el حتى لو مؤنث: <b>el agua</b> (المية)، <b>el área</b>." },
      { h: "الصفة بتتبع الاسم", p: "الصفة بتيجي بعد الاسم وبتطابقه في الجنس والعدد: <b>la casa blanca</b>، <b>los libros nuevos</b>، <b>una ciudad grande</b>. وده عكس الإنجليزي بالظبط.", note: "اتعلم الاسم بأداته: «la casa» مش «casa». الأداة جزء من الكلمة." }
    ],
    examples: [
      { en: "El libro es nuevo.", ar: "الكتاب جديد." },
      { en: "Las casas son grandes.", ar: "البيوت كبيرة." },
      { en: "Tengo una hermana y un hermano.", ar: "عندي أخت وأخ." },
      { en: "Los estudiantes están en clase.", ar: "الطلبة في الفصل." },
      { en: "El agua está fría.", ar: "المية باردة." },
      { en: "Es una ciudad muy bonita.", ar: "دي مدينة جميلة جدًا." }
    ],
    simple: [
      { tag: "genero", title: "الجنس في سطر", text: "-o مذكر، -a مؤنث، والشواذ: el día، la mano، el problema." },
      { tag: "plural", title: "الجمع في سطر", text: "حرف علة + s، حرف ساكن + es، و z → ces." }
    ],
    exercises: [
      { id: "sa1-3-e1", type: "mcq", tag: "genero", q: "____ libro es nuevo.", options: ["El", "La", "Los", "Las"], answer: 0, why: "libro مذكر → el." },
      { id: "sa1-3-e2", type: "mcq", tag: "genero", q: "____ casa es grande.", options: ["El", "La", "Los", "Un"], answer: 1, why: "casa مؤنث → la." },
      { id: "sa1-3-e3", type: "mcq", tag: "plural", q: "جمع «la casa» إيه؟", options: ["las casas", "los casas", "las casa", "les casas"], answer: 0, why: "casa + s، والأداة las." },
      { id: "sa1-3-e4", type: "mcq", tag: "plural", q: "جمع «la ciudad» إيه؟", options: ["las ciudads", "las ciudades", "los ciudades", "las ciudad"], answer: 1, why: "حرف ساكن → + es: ciudades." },
      { id: "sa1-3-e5", type: "mcq", tag: "genero", q: "«المية» إزاي؟", options: ["la agua", "el agua", "los agua", "las aguas"], answer: 1, why: "الكلمات البادئة بـ a مشددة بتاخد el حتى لو مؤنث." },
      { id: "sa1-3-e6", type: "mcq", tag: "genero", q: "«اليوم» إزاي؟", options: ["la día", "el día", "los día", "las días"], answer: 1, why: "día مذكر رغم نهايته بـ -a." },
      { id: "sa1-3-w1", type: "write", tag: "genero", q: "اكتب «البيت» بالأداة (casa)", accept: ["la casa"], hint: "casa مؤنث", why: "la casa." },
      { id: "sa1-3-w2", type: "write", tag: "plural", q: "اكتب جمع «el gato» بالأداة", accept: ["los gatos"], hint: "-o + s", why: "los gatos." },
      { id: "sa1-3-w3", type: "write", tag: "plural", q: "اكتب جمع «el lápiz» بالأداة", accept: ["los lápices", "los lapices"], hint: "z → ces", why: "los lápices." }
    ],
    harder: [
      { id: "sa1-3-h1", type: "mcq", tag: "genero", q: "أي كلمة مؤنثة؟", options: ["el día", "la mano", "el problema", "el mapa"], answer: 1, why: "mano مؤنث رغم نهايته بـ -o." },
      { id: "sa1-3-h2", type: "mcq", tag: "plural", q: "جمع «el profesor» إيه؟", options: ["los profesors", "los profesores", "los profesor", "las profesores"], answer: 1, why: "حرف ساكن → + es." },
      { id: "sa1-3-h3", type: "write", tag: "genero", q: "اكتب «الطلبة» (جمع مذكر) بالأداة", accept: ["los estudiantes"], hint: "estudiante + s", why: "los estudiantes." }
    ]
  });

  L.push({
    id: "sa1-4", level: "A1", title: "ser و estar: الفعلين اللي كل حاجة بتتبني عليهم", sub: "soy / estoy — والضمائر", minutes: 14, basics: true,
    goals: ["تصرف ser و estar", "تعرف الفرق بينهم في سطر", "تبني جملة ونفي وسؤال"],
    sections: [
      { h: "ser", p: "<b>soy, eres, es, somos, sois, son</b>. للهوية والصفة الثابتة والأصل والوقت: <b>Soy egipcio</b>، <b>Es profesor</b>، <b>Son las tres</b>. أي حاجة «ده اللي هو» → ser." },
      { h: "estar", p: "<b>estoy, estás, está, estamos, estáis, están</b>. للحالة والمكان المؤقت: <b>Estoy cansado</b> (تعبان دلوقتي)، <b>Está en casa</b> (في البيت). أي حاجة «دلوقتي/فين» → estar." },
      { h: "الفرق في سطر", p: "<b>Es aburrido</b> = هو شخص ممل (صفة). <b>Está aburrido</b> = هو زهقان دلوقتي (حالة). نفس الصفة، ومعنى مختلف حسب الفعل. وده أهم فرق في الإسباني كله." },
      { h: "الضمائر", p: "<b>yo, tú, él, ella, usted, nosotros, vosotros, ellos, ellas, ustedes</b>. زي الإيطالي، الضمير بيتشال في العادي لأن الفعل بيقول الفاعل: <b>Soy egipcio</b> كافية. والضمير للتأكيد أو المقارنة." },
      { h: "النفي والسؤال", p: "النفي بـ <b>no</b> قبل الفعل: <b>No soy italiano</b>. والسؤال بنفس الترتيب مع علامتي استفهام: <b>¿Eres italiano?</b> — علامة مقلوبة في الأول ومباشرة في الآخر، ودي حاجة مميزة للإسباني." }
    ],
    examples: [
      { en: "Soy estudiante y estoy en la universidad.", ar: "أنا طالب وأنا في الجامعة." },
      { en: "Ella es profesora.", ar: "هي مدرسة." },
      { en: "Estamos cansados.", ar: "احنا تعبانين." },
      { en: "No soy italiano.", ar: "أنا مش إيطالي." },
      { en: "¿Dónde estás?", ar: "أنت فين؟" },
      { en: "Son las cinco.", ar: "الساعة خمسة." }
    ],
    simple: [
      { tag: "ser-estar", title: "ser و estar في سطر", text: "ser = هوية وصفة ثابتة. estar = حالة ومكان. Es aburrido ≠ Está aburrido." }
    ],
    exercises: [
      { id: "sa1-4-e1", type: "mcq", tag: "ser-estar", q: "Yo ____ egipcio.", options: ["soy", "estoy", "eres", "está"], answer: 0, why: "الجنسية بـ ser." },
      { id: "sa1-4-e2", type: "mcq", tag: "ser-estar", q: "Ahora ____ cansado.", options: ["soy", "estoy", "es", "está"], answer: 1, why: "الحالة دلوقتي بـ estar." },
      { id: "sa1-4-e3", type: "mcq", tag: "ser-estar", q: "Ella ____ profesora.", options: ["está", "es", "estás", "son"], answer: 1, why: "المهنة صفة ثابتة → ser." },
      { id: "sa1-4-e4", type: "mcq", tag: "ser-estar", q: "¿Dónde ____ el baño?", options: ["es", "está", "estás", "son"], answer: 1, why: "المكان بـ estar." },
      { id: "sa1-4-e5", type: "mcq", tag: "ser-estar", q: "«هو ممل» (صفة شخصية) إزاي؟", options: ["Es aburrido", "Está aburrido", "Es aburriendo", "Está aburriendo"], answer: 0, why: "الصفة الثابتة بـ ser." },
      { id: "sa1-4-e6", type: "mcq", tag: "ser-estar", q: "«هو زهقان دلوقتي» إزاي؟", options: ["Es aburrido", "Está aburrido", "Es cansado", "Está cansado"], answer: 1, why: "الحالة المؤقتة بـ estar." },
      { id: "sa1-4-w1", type: "write", tag: "ser-estar", q: "اكمّل: Nosotros ____ estudiantes.", accept: ["somos"], hint: "ser مع nosotros", why: "somos estudiantes." },
      { id: "sa1-4-w2", type: "write", tag: "ser-estar", q: "اكمّل: ¿Dónde ____ tú?", accept: ["estás", "estas"], hint: "estar مع tú", why: "¿dónde estás?" },
      { id: "sa1-4-w3", type: "write", tag: "negacion", q: "اكتب «أنا مش تعبان»", accept: ["no estoy cansado", "no estoy cansada"], hint: "no + estar", why: "No estoy cansado." }
    ],
    harder: [
      { id: "sa1-4-h1", type: "mcq", tag: "ser-estar", q: "أي جملة صح؟", options: ["Soy en casa", "Estoy en casa", "Es en casa", "Está yo en casa"], answer: 1, why: "المكان بـ estar." },
      { id: "sa1-4-h2", type: "mcq", tag: "ser-estar", q: "La sopa ____ fría.", options: ["es", "está", "son", "están"], answer: 1, why: "حالة الحاجة دلوقتي → estar." },
      { id: "sa1-4-h3", type: "write", tag: "ser-estar", q: "اكمّل: Ellos ____ de Egipto.", accept: ["son"], hint: "الأصل بـ ser", why: "son de Egipto." }
    ]
  });

  L.push({
    id: "sa1-5", level: "A1", kind: "review", title: "مراجعة A1", sub: "أصوات وأدوات و ser / estar", minutes: 15, basics: false,
    goals: ["تتأكد إن الأصوات والأدوات والفعلين راسخين", "تكتشف نقطة ضعف واحدة", "تعدّي المراجعة عشان تفتح A2"],
    sections: [
      { h: "اللي عدّينا عليه", p: "أربع دروس: الأصوات (ñ و j و ll و rr)، التحيات و tú/usted، الجنس والجمع والأدوات، و ser/estar مع الضمائر." },
      { h: "أكتر تلات غلطات", p: "الأولى: استخدام ser مكان estar في الحالة. التانية: نسيان الجمع بـ es بعد الحرف الساكن. التالتة: نطق h كأنها موجودة.", list: ["Estoy cansado مش Soy cansado", "ciudades مش ciudads", "hola = أولا"] },
      { h: "إزاي تعدّي", p: "٩ أسئلة أساسية و٣ أصعب. ٨٠٪ أو أكتر بتفتح A2، والأسئلة الغلط بترجعلك في صفحة المراجعة." }
    ],
    examples: [
      { en: "Buenos días, me llamo Nour y soy de Egipto.", ar: "صباح الخير، اسمي نور وأنا من مصر." },
      { en: "Las casas son grandes.", ar: "البيوت كبيرة." },
      { en: "No estoy cansado hoy.", ar: "أنا مش تعبان النهاردة." }
    ],
    simple: [
      { tag: "recap", title: "ملخص A1 في سطر", text: "أصوات، أدوات el/la/los/las، ser للهوية و estar للحالة." }
    ],
    exercises: [
      { id: "sa1-5-e1", type: "mcq", tag: "recap", q: "كلمة perro فيها:", options: ["ر عادية", "راء مكررة", "ل", "ي"], answer: 1, why: "rr راء مكررة." },
      { id: "sa1-5-e2", type: "mcq", tag: "recap", q: "____ casa de mi amigo es grande.", options: ["El", "La", "Los", "Las"], answer: 1, why: "casa مؤنث." },
      { id: "sa1-5-e3", type: "mcq", tag: "recap", q: "أول مرة تقابل المدير، بتقول إيه؟", options: ["¿Qué pasa, tío?", "Buenos días, ¿cómo está?", "Hola, ¿cómo estás?", "¿Qué tal?"], answer: 1, why: "usted + Buenos días." },
      { id: "sa1-5-e4", type: "mcq", tag: "recap", q: "Ahora ____ muy cansado.", options: ["soy", "estoy", "es", "son"], answer: 1, why: "الحالة بـ estar." },
      { id: "sa1-5-e5", type: "mcq", tag: "recap", q: "«أنا مش إسباني» إزاي؟", options: ["No soy español", "Soy no español", "No español soy", "No estoy español"], answer: 0, why: "no + ser للجنسية." },
      { id: "sa1-5-e6", type: "mcq", tag: "recap", q: "إزاي بنقول «المدن» بالإسباني؟", options: ["las ciudades", "las ciudads", "los ciudades", "las ciudad"], answer: 0, why: "حرف ساكن → + es." },
      { id: "sa1-5-w1", type: "write", tag: "recap", q: "اكتب «شكرًا» بالإسباني", accept: ["gracias"], hint: "سبعة حروف", why: "gracias." },
      { id: "sa1-5-w2", type: "write", tag: "recap", q: "اكمّل: ____ estudiantes. (احنا)", accept: ["somos"], hint: "ser", why: "somos estudiantes." },
      { id: "sa1-5-w3", type: "write", tag: "recap", q: "اكتب «الكتاب» بالأداة", accept: ["el libro"], hint: "libro مذكر", why: "el libro." }
    ],
    harder: [
      { id: "sa1-5-h1", type: "mcq", tag: "recap", q: "أي جملة فيها غلطة؟", options: ["Estoy en casa", "Tengo hambre", "Soy hambre", "No tengo hambre"], answer: 2, why: "الجوع بـ tener: tengo hambre." },
      { id: "sa1-5-h2", type: "mcq", tag: "recap", q: "أي كلمة مذكر رغم نهايتها؟", options: ["la mano", "el día", "la casa", "la mesa"], answer: 1, why: "el día مذكر." },
      { id: "sa1-5-h3", type: "write", tag: "recap", q: "اكتب «عندي سؤال» (pregunta مؤنث)", accept: ["tengo una pregunta"], hint: "una", why: "Tengo una pregunta." }
    ]
  });
})();
