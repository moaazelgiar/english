/* محتوى الكورس — إنجليزي كل يوم */
window.COURSE = {
  units: [
    {
      id: "u1", title: "الأساسيات", subtitle: "تبدأ تتكلم من أول درس",
      lessons: [
        {
          id: "l1", title: "التحية والتعريف بنفسك", subtitle: "Hello, my name is…",
          vocab: [
            { en: "Hello", ar: "أهلاً", ex: "Hello, my name is Moaaz.", exAr: "أهلاً، اسمي معاذ." },
            { en: "Good morning", ar: "صباح الخير", ex: "Good morning, teacher.", exAr: "صباح الخير يا أستاذ." },
            { en: "My name is…", ar: "اسمي…", ex: "My name is Sara.", exAr: "اسمي سارة." },
            { en: "Nice to meet you", ar: "تشرفنا بمعرفتك", ex: "Nice to meet you, Ali.", exAr: "تشرفنا يا علي." },
            { en: "How are you?", ar: "إزيك؟ / كيف حالك؟", ex: "Hi Ahmed, how are you?", exAr: "أهلاً أحمد، إزيك؟" },
            { en: "I am fine", ar: "أنا بخير", ex: "I am fine, thank you.", exAr: "أنا بخير، شكراً." },
            { en: "Goodbye", ar: "مع السلامة", ex: "Goodbye, see you tomorrow.", exAr: "مع السلامة، أشوفك بكرة." }
          ],
          grammar: {
            title: "فعل to be: am / is / are",
            html: "<p>أي جملة إنجليزي بسيطة محتاجة فعل. وأشهر فعل هو <b>to be</b>، ومعناه «يكون»، وبيتصرّف على حسب اللي قبله:</p>" +
              "<table><tr><th>الضمير</th><th>الفعل</th><th>مثال</th></tr>" +
              "<tr><td><div class='en'>I</div><div class='ar-sm'>أنا</div></td><td>am</td><td class='en'>I am a student.</td></tr>" +
              "<tr><td><div class='en'>He / She / It</div><div class='ar-sm'>هو / هي</div></td><td>is</td><td class='en'>She is a teacher.</td></tr>" +
              "<tr><td><div class='en'>You / We / They</div><div class='ar-sm'>انت / احنا / هم</div></td><td>are</td><td class='en'>They are friends.</td></tr></table>" +
              "<div class='rule'>اختصرها كده:<div class='en-block'>I → am</div><div class='en-block'>He / She / It → is</div><div class='en-block'>You / We / They → are</div></div>" +
              "<p>وفي الكلام العادي بنختصرها كده:</p><div class='en-block'>I'm · She's · They're</div><p>الاختصار ده هو اللي هتسمعه في الأفلام والأغاني.</p>" +
              "<p>لو عايز تنفي: بنحط <span class='en'>not</span> بعد الفعل.</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I am not tired</span><span class='ar'>أنا مش تعبان</span></div></div>"
          },
          exercises: [
            { t: "choice", q: "I ___ a student.", ar: "أنا طالب", opts: ["am", "is", "are"], a: 0, why: "مع I بنستخدم am دايماً." },
            { t: "choice", q: "She ___ from Egypt.", ar: "هي من مصر", opts: ["am", "is", "are"], a: 1, why: "She مفرد غايب، فبتاخد is." },
            { t: "choice", q: "They ___ my friends.", ar: "هم أصحابي", opts: ["am", "is", "are"], a: 2, why: "They جمع، فبتاخد are." },
            { t: "type", q: "We ___ ready.", ar: "احنا جاهزين", a: ["are"], hint: "فعل to be المناسب لـ We", why: "We زي they، بتاخد are." },
            { t: "choice", q: "Nice ___ meet you.", ar: "تشرفنا بمعرفتك", opts: ["to", "for", "at"], a: 0, why: "التعبير ثابت: Nice to meet you." },
            { t: "type", q: "اكتب «صباح الخير» بالإنجليزي", ar: "صباح الخير", a: ["good morning", "goodmorning"], hint: "كلمتين", why: "Good morning هي تحية الصباح." },
            { t: "order", q: "رتب الكلمات تكوّن جملة", ar: "اسمي أحمد", words: ["Ahmed", "My", "is", "name"], a: "My name is Ahmed", why: "الترتيب: My name is + الاسم." }
          ]
        },
        {
          id: "l2", title: "a / an / the", subtitle: "أدوات التعريف",
          vocab: [
            { en: "a book", ar: "كتاب", ex: "I have a book.", exAr: "عندي كتاب." },
            { en: "an apple", ar: "تفاحة", ex: "She eats an apple.", exAr: "هي بتاكل تفاحة." },
            { en: "the sun", ar: "الشمس", ex: "The sun is hot today.", exAr: "الشمس حر النهارده." },
            { en: "a teacher", ar: "مدرس", ex: "My father is a teacher.", exAr: "أبويا مدرس." },
            { en: "a car", ar: "عربية", ex: "This is a car.", exAr: "دي عربية." },
            { en: "an hour", ar: "ساعة (مدة)", ex: "I need an hour.", exAr: "محتاج ساعة." }
          ],
          grammar: {
            title: "إمتى a وإمتى an وإمتى the",
            html: "<p>في الإنجليزي بنحط كلمة صغيرة قبل الاسم، زي «ال» في العربي، بس ليها أكتر من شكل:</p>" +
              "<div class='rule'><b>a</b> قبل أي اسم مفرد بيبدأ بحرف ساكن:<div class='en-block'>a book · a car · a teacher</div></div>" +
              "<div class='rule'><b>an</b> قبل أي اسم مفرد بيبدأ بحرف متحرك <span class='en'>(a, e, i, o, u)</span>:<div class='en-block'>an apple · an egg · an hour</div></div>" +
              "<div class='rule'><b>the</b> لما الحاجة تكون معروفة ومحددة:<div class='en-block'>the sun · the book on the table</div></div>" +
              "<p>ولما نتكلم عن حاجة عامة أو جمع، مش بنحط حاجة خالص:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I like books</span><span class='ar'>أنا بحب الكتب</span></div></div>" +
              "<div class='warn'>خد بالك: العبرة بالصوت مش بالحرف المكتوب. في <span class='en'>hour</span> الحرف h مش بينطق أصلاً، فالكلمة بتبدأ بصوت متحرك، عشان كده بنقول <span class='en'>an hour</span>.</div>"
          },
          exercises: [
            { t: "choice", q: "I have ___ apple.", ar: "عندي تفاحة", opts: ["a", "an", "the"], a: 1, why: "apple بتبدأ بحرف متحرك، فبتاخد an." },
            { t: "choice", q: "She is ___ teacher.", ar: "هي مدرسة", opts: ["a", "an", "the"], a: 0, why: "teacher بتبدأ بحرف ساكن، فبتاخد a." },
            { t: "choice", q: "___ sun is very hot.", ar: "الشمس حر جداً", opts: ["A", "An", "The"], a: 2, why: "الشمس حاجة واحدة معروفة، فبتاخد the." },
            { t: "choice", q: "أي كلمة بتاخد an؟", ar: "اختار الكلمة اللي قبلها an", opts: ["car", "egg", "book"], a: 1, why: "egg بتبدأ بحرف متحرك e." },
            { t: "type", q: "I need ___ hour to finish.", ar: "محتاج ساعة عشان أخلص", a: ["an"], hint: "العبرة بالصوت", why: "hour نطقها يبدأ بحرف متحرك، فبتاخد an." },
            { t: "type", q: "I have ___ book.", ar: "عندي كتاب", a: ["a"], hint: "كتاب واحد، مش محدد", why: "book مفرد بتبدأ بحرف ساكن، فبتاخد a." }
          ]
        },
        {
          id: "l3", title: "الجمع و this / these", subtitle: "أكتر من واحد",
          vocab: [
            { en: "book / books", ar: "كتاب / كتب", ex: "These books are new.", exAr: "الكتب دي جديدة." },
            { en: "child / children", ar: "طفل / أطفال", ex: "The children are playing.", exAr: "الأطفال بيلعبوا." },
            { en: "man / men", ar: "راجل / رجالة", ex: "Two men are waiting.", exAr: "اتنين رجالة مستنيين." },
            { en: "woman / women", ar: "ست / ستات", ex: "The women are teachers.", exAr: "الستات مدرسين." },
            { en: "this", ar: "ده / دي (قريب)", ex: "This is my phone.", exAr: "ده موبايلي." },
            { en: "these", ar: "دول (قريب)", ex: "These are my keys.", exAr: "دول مفاتيحي." }
          ],
          grammar: {
            title: "إزاي تعمل جمع",
            html: "<p>أسهل حاجة: زوّد <b>s</b> على آخر الكلمة. <span class='en'>book → books</span>، <span class='en'>car → cars</span>.</p>" +
              "<p>بس في شوية كلمات بتتغير لوحدها ومش بتاخد s، وأشهرهم:</p>" +
              "<table><tr><th>مفرد</th><th>جمع</th><th>المعنى</th></tr>" +
              "<tr><td class='en'>child</td><td class='en'>children</td><td>طفل / أطفال</td></tr>" +
              "<tr><td class='en'>man</td><td class='en'>men</td><td>راجل / رجالة</td></tr>" +
              "<tr><td class='en'>woman</td><td class='en'>women</td><td>ست / ستات</td></tr>" +
              "<tr><td class='en'>person</td><td class='en'>people</td><td>شخص / ناس</td></tr></table>" +
              "<div class='pairs'><div class='pair'><span class='en'>this</span><span class='ar'>ده / دي (واحد)</span></div><div class='pair'><span class='en'>these</span><span class='ar'>دول (جمع)</span></div></div><p>والاتنين للمكان القريب منك.</p>" +
              "<p>وبعد الجمع بنستخدم <span class='en'>are</span> مش <span class='en'>is</span>: <span class='en'>These books are new</span>.</p>"
          },
          exercises: [
            { t: "choice", q: "Two ___ are playing outside.", ar: "طفلين بيلعبوا بره", opts: ["childs", "children", "child"], a: 1, why: "جمع child هو children." },
            { t: "choice", q: "___ books are mine.", ar: "الكتب دي بتاعتي", opts: ["This", "These", "Them"], a: 1, why: "books جمع، فبنستخدم these." },
            { t: "choice", q: "___ is my phone.", ar: "ده موبايلي", opts: ["This", "These", "Those"], a: 0, why: "حاجة واحدة قريبة → this." },
            { t: "type", q: "جمع كلمة man", ar: "راجل → ؟", a: ["men"], hint: "مش بتاخد s", why: "man → men." },
            { t: "choice", q: "These ___ my friends.", ar: "دول أصحابي", opts: ["is", "are", "am"], a: 1, why: "بعد الجمع بنستخدم are." },
            { t: "type", q: "The ___ are at school.", ar: "الأطفال في المدرسة", a: ["children"], hint: "جمع child", why: "children هي جمع child." }
          ]
        }
      ]
    },
    {
      id: "u2", title: "يومك", subtitle: "الكلام عن حياتك اليومية",
      lessons: [
        {
          id: "l4", title: "المضارع البسيط", subtitle: "بحكي عن حاجة بتعملها كل يوم",
          vocab: [
            { en: "work", ar: "يشتغل", ex: "I work in a bank.", exAr: "بشتغل في بنك." },
            { en: "study", ar: "يدرس", ex: "She studies English.", exAr: "هي بتدرس إنجليزي." },
            { en: "live", ar: "يسكن / يعيش", ex: "We live in Cairo.", exAr: "احنا ساكنين في القاهرة." },
            { en: "like", ar: "يحب", ex: "He likes football.", exAr: "هو بيحب الكورة." },
            { en: "want", ar: "عايز", ex: "I want water.", exAr: "أنا عايز مياه." },
            { en: "play", ar: "يلعب", ex: "They play every day.", exAr: "هم بيلعبوا كل يوم." }
          ],
          grammar: {
            title: "المضارع البسيط: الفعل + s للغايب",
            html: "<p>المضارع البسيط بتستخدمه لأي حاجة بتعملها بشكل متكرر:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I work</span><span class='ar'>بشتغل</span></div></div>" +
              "<div class='rule'>القاعدة اللي بتغلط فيها كتير: لو الفاعل <b>He / She / It</b>، لازم تزوّد <b>s</b> على الفعل.</div>" +
              "<table><tr><th>الفاعل</th><th>الجملة</th></tr>" +
              "<tr><td>I / You / We / They</td><td class='en'>I work every day.</td></tr>" +
              "<tr><td>He / She / It</td><td class='en'>He works every day.</td></tr></table>" +
              "<p>وبالنسبة للنفي والسؤال بنستخدم <b>don't</b> و <b>doesn't</b>، والـ s بتختفي:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I don't work on Friday.</span><span class='ar'>مش بشتغل يوم الجمعة.</span></div><div class='pair'><span class='en'>She doesn't work on Friday.</span><span class='ar'>هي مش بتشتغل يوم الجمعة.</span></div></div>" +
              "<div class='warn'>غلطة شائعة: <span class='en'>She doesn't works</span> ✗ — بعد doesn't الفعل بيفضل زي ما هو: <span class='en'>She doesn't work</span> ✓</div>"
          },
          exercises: [
            { t: "choice", q: "He ___ in a hospital.", ar: "هو بيشتغل في مستشفى", opts: ["work", "works", "working"], a: 1, why: "He غايب مفرد، فالفعل بياخد s." },
            { t: "choice", q: "They ___ in Cairo.", ar: "هم ساكنين في القاهرة", opts: ["lives", "live", "living"], a: 1, why: "They مش غايب، فالفعل من غير s." },
            { t: "type", q: "She ___ English every day. (study)", ar: "هي بتدرس إنجليزي كل يوم", a: ["studies"], hint: "study + s بتتغير لـ ies", why: "الفعل اللي آخره y بنحولها ies مع he/she." },
            { t: "choice", q: "She ___ like coffee.", ar: "هي مش بتحب القهوة", opts: ["don't", "doesn't", "isn't"], a: 1, why: "مع she بننفي بـ doesn't." },
            { t: "type", q: "I ___ to learn English. (want)", ar: "أنا عايز أتعلم إنجليزي", a: ["want"], hint: "الفاعل I", why: "مع I الفعل من غير s." },
            { t: "order", q: "رتب الكلمات", ar: "هو بيحب القهوة", words: ["coffee", "likes", "He"], a: "He likes coffee", why: "الفاعل + الفعل + المفعول." },
            { t: "choice", q: "We ___ football on Friday.", ar: "احنا بنلعب كورة يوم الجمعة", opts: ["plays", "play", "played"], a: 1, why: "We بتاخد الفعل من غير s." }
          ]
        },
        {
          id: "l5", title: "الأرقام والوقت", subtitle: "الساعة كام؟",
          vocab: [
            { en: "one, two, three", ar: "واحد، اتنين، تلاتة", ex: "I have three brothers.", exAr: "عندي تلاتة إخوات." },
            { en: "ten, twenty, hundred", ar: "عشرة، عشرين، مية", ex: "It costs twenty pounds.", exAr: "بتمن عشرين جنيه." },
            { en: "o'clock", ar: "بالظبط (في الساعة)", ex: "It is seven o'clock.", exAr: "الساعة سبعة بالظبط." },
            { en: "half past", ar: "والنص", ex: "It is half past six.", exAr: "الساعة ستة ونص." },
            { en: "quarter", ar: "ربع", ex: "It is a quarter past eight.", exAr: "الساعة تمنية وربع." },
            { en: "minute / hour", ar: "دقيقة / ساعة", ex: "Wait five minutes.", exAr: "استنى خمس دقايق." }
          ],
          grammar: {
            title: "إزاي تقول الوقت",
            html: "<p>السؤال عن الوقت: <span class='en'>What time is it?</span> — والرد بيبدأ بـ <span class='en'>It is…</span></p>" +
              "<table><tr><th>الوقت</th><th>الإنجليزي</th></tr>" +
              "<tr><td>7:00</td><td class='en'>It is seven o'clock.</td></tr>" +
              "<tr><td>7:15</td><td class='en'>It is a quarter past seven.</td></tr>" +
              "<tr><td>7:30</td><td class='en'>It is half past seven.</td></tr>" +
              "<tr><td>7:45</td><td class='en'>It is a quarter to eight.</td></tr></table>" +
              "<div class='pairs'><div class='pair'><span class='en'>past</span><span class='ar'>و… (بعد الساعة)</span></div><div class='pair'><span class='en'>to</span><span class='ar'>إلا… (قبل الساعة الجاية)</span></div></div>" +
              "<p>وفي الطريقة الأسهل اللي كل الناس بتفهمها:</p><div class='en-block'>seven fifteen · seven thirty</div>"
          },
          exercises: [
            { t: "choice", q: "7:30 = It is ___ past seven.", ar: "الساعة سبعة ونص", opts: ["quarter", "half", "ten"], a: 1, why: "half = نص." },
            { t: "choice", q: "7:45 = It is a quarter ___ eight.", ar: "الساعة تمنية إلا ربع", opts: ["past", "to", "at"], a: 1, why: "قبل الساعة الجاية بنستخدم to." },
            { t: "type", q: "It is 9:00 = It is nine ___.", ar: "الساعة تسعة بالظبط", a: ["o'clock", "oclock", "o clock"], hint: "كلمة واحدة بعلامة", why: "بالظبط = o'clock." },
            { t: "choice", q: "I need five ___ .", ar: "محتاج خمس دقايق", opts: ["minutes", "minute", "hour"], a: 0, why: "خمسة جمع، فبناخد minutes." },
            { t: "type", q: "اكتب رقم 20 بالإنجليزي", ar: "عشرين", a: ["twenty"], hint: "t…", why: "20 = twenty." },
            { t: "choice", q: "___ time is it?", ar: "الساعة كام؟", opts: ["What", "How", "Which"], a: 0, why: "التعبير الثابت: What time is it?" }
          ]
        },
        {
          id: "l6", title: "روتينك اليومي", subtitle: "always / usually / sometimes",
          vocab: [
            { en: "wake up", ar: "أصحى", ex: "I wake up at six.", exAr: "بصحى الساعة ستة." },
            { en: "breakfast", ar: "فطار", ex: "I eat breakfast at home.", exAr: "بتفطر في البيت." },
            { en: "lunch", ar: "غدا", ex: "We have lunch at two.", exAr: "بنتغدى الساعة اتنين." },
            { en: "dinner", ar: "عشا", ex: "Dinner is at nine.", exAr: "العشا الساعة تسعة." },
            { en: "sleep", ar: "ينام", ex: "I sleep at eleven.", exAr: "بنام الساعة حداشر." },
            { en: "always", ar: "دايماً", ex: "I always drink tea.", exAr: "دايماً بشرب شاي." },
            { en: "sometimes", ar: "أحياناً", ex: "Sometimes I cook.", exAr: "أحياناً بطبخ." },
            { en: "never", ar: "أبداً / عمري ما", ex: "I never smoke.", exAr: "عمري ما دخنت." }
          ],
          grammar: {
            title: "ظروف التكرار مكانها فين",
            html: "<p>عشان تقول حاجة بتعملها قد إيه، بتستخدم كلمة زي <b>always</b> (دايماً) أو <b>never</b> (أبداً).</p>" +
              "<div class='rule'>الكلمة دي بتتحط <b>قبل الفعل</b> العادي، وبعد فعل to be.</div>" +
              "<div class='pairs'><div class='pair'><span class='en'>I always drink tea.</span><span class='ar'>دايماً بشرب شاي.</span></div><div class='pair'><span class='en'>She never eats meat.</span><span class='ar'>هي عمرو ما بتاكل لحمة.</span></div><div class='pair'><span class='en'>He is always late.</span><span class='ar'>هو دايماً متأخر (بعد is).</span></div></div>" +
              "<p>الترتيب من الأكتر للأقل: <span class='en'>always → usually → often → sometimes → never</span>.</p>" +
              "<div class='warn'>never بتحمل معنى النفي لوحدها، فمتقولش <span class='en'>I don't never</span> ✗</div>"
          },
          exercises: [
            { t: "choice", q: "I ___ drink coffee in the morning.", ar: "دايماً بشرب قهوة الصبح", opts: ["always", "never", "sometimes"], a: 0, why: "دايماً = always." },
            { t: "choice", q: "He is ___ late.", ar: "هو دايماً متأخر", opts: ["always", "always is", "is always"], a: 0, why: "مع is الكلمة بتيجي بعدها: He is always late." },
            { t: "type", q: "She ___ eats meat. (عمرها ما)", ar: "هي عمرها ما بتاكل لحمة", a: ["never"], hint: "كلمة واحدة", why: "never = أبداً." },
            { t: "choice", q: "I ___ up at seven.", ar: "بصحى الساعة سبعة", opts: ["wake", "wakes", "waking"], a: 0, why: "مع I الفعل من غير s." },
            { t: "choice", q: "We have ___ at two.", ar: "بنتغدى الساعة اتنين", opts: ["breakfast", "lunch", "dinner"], a: 1, why: "lunch = غدا." },
            { t: "order", q: "رتب الكلمات", ar: "أنا دايماً بشرب شاي", words: ["tea", "always", "I", "drink"], a: "I always drink tea", why: "always بتيجي قبل الفعل." }
          ]
        }
      ]
    }
    ,
    {
      id: "u3", title: "الماضي", subtitle: "احكي عن اللي حصل",
      lessons: [
        {
          id: "l7", title: "الماضي بـ ed", subtitle: "الأفعال المنتظمة",
          vocab: [
            { en: "worked", ar: "اشتغل", ex: "I worked all day.", exAr: "اشتغلت اليوم كله." },
            { en: "played", ar: "لعب", ex: "We played football.", exAr: "لعبنا كورة." },
            { en: "watched", ar: "اتفرج", ex: "She watched a film.", exAr: "هي اتفرجت على فيلم." },
            { en: "visited", ar: "زار", ex: "They visited Cairo.", exAr: "هم زاروا القاهرة." },
            { en: "yesterday", ar: "امبارح", ex: "I called him yesterday.", exAr: "كلمته امبارح." },
            { en: "last week", ar: "الأسبوع اللي فات", ex: "We traveled last week.", exAr: "سافرنا الأسبوع اللي فات." }
          ],
          grammar: {
            title: "أسهل ماضي في الدنيا: زوّد ed",
            html: "<p>لو الفعل منتظم، الماضي بيبقى بزيادة <b>ed</b> على آخره:</p>" +
              "<table><tr><th>المضارع</th><th>الماضي</th></tr>" +
              "<tr><td class='en'>work</td><td class='en'>worked</td></tr>" +
              "<tr><td class='en'>play</td><td class='en'>played</td></tr>" +
              "<tr><td class='en'>watch</td><td class='en'>watched</td></tr>" +
              "<tr><td class='en'>visit</td><td class='en'>visited</td></tr></table>" +
              "<p>والماضي بيكون واحد مع كل الفواعل، مفيش s في الماضي:</p>" +
              "<div class='en-block'>I worked · she worked · they worked</div>" +
              "<div class='rule'>للنفي والسؤال بنستخدم <b>did</b> والفعل يرجع لأصله:<div class='en-block'>I didn't work</div><div class='en-block'>Did you work?</div></div>" +
              "<p>وبنستخدم معاه كلمات زي دي:</p>" +
              "<table><tr><th>الكلمة</th><th>المعنى</th></tr><tr><td class='en'>yesterday</td><td>امبارح</td></tr><tr><td class='en'>last week</td><td>الأسبوع اللي فات</td></tr><tr><td class='en'>two days ago</td><td>من يومين</td></tr></table>"
          },
          exercises: [
            { t: "type", q: "I ___ TV yesterday. (watch)", ar: "اتفرجت على تليفزيون امبارح", a: ["watched"], hint: "watch + ed", why: "الفعل المنتظم بياخد ed." },
            { t: "choice", q: "We ___ football last Friday.", ar: "لعبنا كورة الجمعة اللي فاتت", opts: ["play", "played", "plays"], a: 1, why: "last Friday معناها ماضي، فبنستخدم played." },
            { t: "choice", q: "She ___ work yesterday.", ar: "هي ما اشتغلتش امبارح", opts: ["didn't", "doesn't", "don't"], a: 0, why: "النفي في الماضي بـ didn't." },
            { t: "type", q: "They ___ Cairo last week. (visit)", ar: "زاروا القاهرة الأسبوع اللي فات", a: ["visited"], hint: "visit + ed", why: "visited." },
            { t: "choice", q: "___ you call him?", ar: "كلمته؟", opts: ["Do", "Did", "Are"], a: 1, why: "السؤال عن الماضي بيبدأ بـ Did." },
            { t: "choice", q: "أي كلمة بتقول إن الجملة ماضي؟", ar: "اختار كلمة زمن الماضي", opts: ["tomorrow", "yesterday", "now"], a: 1, why: "yesterday = امبارح." }
          ]
        },
        {
          id: "l8", title: "أفعال الماضي الشاذة", subtitle: "go → went",
          vocab: [
            { en: "go → went", ar: "راح", ex: "I went to the market.", exAr: "رحت السوق." },
            { en: "eat → ate", ar: "أكل", ex: "We ate fish.", exAr: "أكلنا سمك." },
            { en: "see → saw", ar: "شاف", ex: "I saw my friend.", exAr: "شفت صاحبي." },
            { en: "have → had", ar: "كان عنده", ex: "She had a car.", exAr: "كان عندها عربية." },
            { en: "come → came", ar: "جه", ex: "He came late.", exAr: "هو جه متأخر." },
            { en: "buy → bought", ar: "اشترى", ex: "I bought a phone.", exAr: "اشتريت موبايل." }
          ],
          grammar: {
            title: "أفعال مش بتاخد ed",
            html: "<p>في أفعال كتير مش بتاخد ed، وبتتغير شكلها خالص. مفيش قاعدة، بس هتحفظها من الاستخدام:</p>" +
              "<table><tr><th>المضارع</th><th>الماضي</th><th>المعنى</th></tr>" +
              "<tr><td class='en'>go</td><td class='en'>went</td><td>راح</td></tr>" +
              "<tr><td class='en'>eat</td><td class='en'>ate</td><td>أكل</td></tr>" +
              "<tr><td class='en'>see</td><td class='en'>saw</td><td>شاف</td></tr>" +
              "<tr><td class='en'>have</td><td class='en'>had</td><td>كان عنده</td></tr>" +
              "<tr><td class='en'>come</td><td class='en'>came</td><td>جه</td></tr>" +
              "<tr><td class='en'>buy</td><td class='en'>bought</td><td>اشترى</td></tr>" +
              "<tr><td class='en'>do</td><td class='en'>did</td><td>عمل</td></tr>" +
              "<tr><td class='en'>say</td><td class='en'>said</td><td>قال</td></tr></table>" +
              "<div class='rule'>أشهر ٨ أفعال في الكلام اليومي هما دول. لو حفظتهم، هتعرف تحكي عن نص يومك.</div>" +
              "<p>ولاحظ إن النفي برضه بـ didn't والفعل يرجع لأصله: <span class='en'>I didn't go</span> مش <span class='en'>I didn't went</span>.</p>"
          },
          exercises: [
            { t: "choice", q: "I ___ to the market yesterday.", ar: "رحت السوق امبارح", opts: ["go", "went", "goed"], a: 1, why: "ماضي go هو went." },
            { t: "choice", q: "We ___ fish last night.", ar: "أكلنا سمك امبارح بالليل", opts: ["ate", "eat", "eated"], a: 0, why: "ماضي eat هو ate." },
            { t: "type", q: "I ___ my friend at the cafe. (see)", ar: "شفت صاحبي في القهوة", a: ["saw"], hint: "see → ؟", why: "ماضي see هو saw." },
            { t: "choice", q: "She ___ a new phone.", ar: "هي اشترت موبايل جديد", opts: ["buy", "buyed", "bought"], a: 2, why: "ماضي buy هو bought." },
            { t: "type", q: "He ___ late yesterday. (come)", ar: "هو جه متأخر امبارح", a: ["came"], hint: "come → ؟", why: "ماضي come هو came." },
            { t: "choice", q: "I didn't ___ to school.", ar: "مرحتش المدرسة", opts: ["went", "go", "goes"], a: 1, why: "بعد didn't الفعل يرجع لأصله." },
            { t: "order", q: "رتب الكلمات", ar: "أنا شفت فيلم امبارح", words: ["a", "saw", "I", "film", "yesterday"], a: "I saw a film yesterday", why: "الفاعل + الماضي + المفعول + الزمن." }
          ]
        },
        {
          id: "l9", title: "was / were", subtitle: "كنت… وكان…",
          vocab: [
            { en: "was", ar: "كان (I / he / she / it)", ex: "I was tired.", exAr: "كنت تعبان." },
            { en: "were", ar: "كانوا (you / we / they)", ex: "They were happy.", exAr: "كانوا مبسوطين." },
            { en: "tired", ar: "تعبان", ex: "She was very tired.", exAr: "هي كانت تعبانة جداً." },
            { en: "happy", ar: "مبسوط", ex: "We were happy.", exAr: "كنا مبسوطين." },
            { en: "at home", ar: "في البيت", ex: "I was at home.", exAr: "كنت في البيت." },
            { en: "born", ar: "اتولد", ex: "I was born in Cairo.", exAr: "اتولدت في القاهرة." }
          ],
          grammar: {
            title: "ماضي فعل to be",
            html: "<p>فعل to be في الماضي ليه شكلين بس:</p>" +
              "<table><tr><th>الفاعل</th><th>الماضي</th><th>مثال</th></tr>" +
              "<tr><td>I / He / She / It</td><td><b>was</b></td><td class='en'>She was at home.</td></tr>" +
              "<tr><td>You / We / They</td><td><b>were</b></td><td class='en'>We were at home.</td></tr></table>" +
              "<div class='rule'>نفس تقسيمة الحاضر بالظبط: am → was، و is → was، و are → were.</div>" +
              "<p>النفي: <span class='en'>wasn't</span> و <span class='en'>weren't</span>.</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I wasn't tired</span><span class='ar'>مكنتش تعبان</span></div></div>" +
              "<p>والسؤال: بنقدّم الفعل.</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>Were you at home?</span><span class='ar'>كنت في البيت؟</span></div></div>" +
              "<p>وجملة مشهورة جداً:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I was born in Cairo</span><span class='ar'>اتولدت في القاهرة</span></div></div>"
          },
          exercises: [
            { t: "choice", q: "I ___ at home yesterday.", ar: "كنت في البيت امبارح", opts: ["was", "were", "am"], a: 0, why: "مع I في الماضي بنستخدم was." },
            { t: "choice", q: "They ___ very happy.", ar: "كانوا مبسوطين جداً", opts: ["was", "were", "are"], a: 1, why: "مع They بنستخدم were." },
            { t: "type", q: "She ___ tired last night. (was/were)", ar: "هي كانت تعبانة امبارح بالليل", a: ["was"], hint: "She", why: "She بتاخد was." },
            { t: "choice", q: "We ___ at the club.", ar: "كنا في النادي", opts: ["was", "were", "been"], a: 1, why: "We بتاخد were." },
            { t: "choice", q: "He ___ not at work.", ar: "هو ما كانش في الشغل", opts: ["was", "were", "did"], a: 0, why: "He was not = ما كانش." },
            { t: "type", q: "I was ___ in Cairo. (اتولدت)", ar: "اتولدت في القاهرة", a: ["born"], hint: "b…", why: "التعبير الثابت: was born." }
          ]
        }
      ]
    },
    {
      id: "u4", title: "تتكلم وتفهم", subtitle: "أسئلة، أماكن، ومستقبل",
      lessons: [
        {
          id: "l10", title: "تعمل سؤال", subtitle: "Do / Does / Did",
          vocab: [
            { en: "what", ar: "إيه", ex: "What is your name?", exAr: "اسمك إيه؟" },
            { en: "where", ar: "فين", ex: "Where do you live?", exAr: "ساكن فين؟" },
            { en: "when", ar: "إمتى", ex: "When do you work?", exAr: "بتشتغل إمتى؟" },
            { en: "why", ar: "ليه", ex: "Why are you late?", exAr: "ليه متأخر؟" },
            { en: "who", ar: "مين", ex: "Who is he?", exAr: "هو مين؟" },
            { en: "how much", ar: "بكام", ex: "How much is this?", exAr: "ده بكام؟" }
          ],
          grammar: {
            title: "السؤال: الفعل المساعد الأول",
            html: "<p>في الإنجليزي السؤال بيبدأ بفعل مساعد، وبعدين الفاعل، وبعدين الفعل الأصلي:</p>" +
              "<table><tr><th>الزمن</th><th>السؤال</th><th>المعنى</th></tr>" +
              "<tr><td>حاضر</td><td class='en'>Do you work here?</td><td>بتشتغل هنا؟</td></tr>" +
              "<tr><td>حاضر (غايب)</td><td class='en'>Does she work here?</td><td>هي بتشتغل هنا؟</td></tr>" +
              "<tr><td>ماضي</td><td class='en'>Did they work here?</td><td>اشتغلوا هنا؟</td></tr></table>" +
              "<div class='rule'>لما تحط does أو did، الفعل بيرجع لأصله من غير s: <span class='en'>Does she work?</span> مش <span class='en'>Does she works?</span></div>" +
              "<p>ولو في كلمة سؤال <span class='en'>(what / where / when / why / how)</span>، بتيجي في الأول خالص: <span class='en'>Where do you live?</span></p>" +
              "<div class='warn'>مع فعل to be مفيش do: <span class='en'>Where are you?</span> مش <span class='en'>Where do you are?</span></div>"
          },
          exercises: [
            { t: "choice", q: "___ you live in Cairo?", ar: "ساكن في القاهرة؟", opts: ["Do", "Does", "Are"], a: 0, why: "مع you بنستخدم Do." },
            { t: "choice", q: "___ she speak English?", ar: "هي بتتكلم إنجليزي؟", opts: ["Do", "Does", "Is"], a: 1, why: "مع she بنستخدم Does." },
            { t: "choice", q: "Where ___ you live?", ar: "ساكن فين؟", opts: ["do", "does", "are"], a: 0, why: "you بتاخد do." },
            { t: "type", q: "___ did you go? (فين)", ar: "رحت فين؟", a: ["where"], hint: "w…", why: "where = فين." },
            { t: "choice", q: "___ much is this?", ar: "ده بكام؟", opts: ["How", "What", "Who"], a: 0, why: "بكام = How much." },
            { t: "choice", q: "Which is correct?", ar: "اختار الجملة الصح", opts: ["Does she works here?", "Does she work here?", "Do she work here?"], a: 1, why: "بعد does الفعل من غير s." }
          ]
        },
        {
          id: "l11", title: "there is / there are", subtitle: "في… وفيه…",
          vocab: [
            { en: "there is", ar: "في (حاجة واحدة)", ex: "There is a bank near here.", exAr: "في بنك قريب من هنا." },
            { en: "there are", ar: "في (أكتر من واحدة)", ex: "There are two rooms.", exAr: "في أوضتين." },
            { en: "in", ar: "في / جوه", ex: "The keys are in the bag.", exAr: "المفاتيح في الشنطة." },
            { en: "on", ar: "على", ex: "The book is on the table.", exAr: "الكتاب على الترابيزة." },
            { en: "under", ar: "تحت", ex: "The cat is under the chair.", exAr: "القطة تحت الكرسي." },
            { en: "next to", ar: "جنب", ex: "The shop is next to the bank.", exAr: "المحل جنب البنك." }
          ],
          grammar: {
            title: "تقول إن في حاجة موجودة",
            html: "<p>عشان تقول «في» بمعنى موجود، مش بنستخدم كلمة واحدة زي العربي. بنختار على حسب العدد:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>There is + مفرد</span><span class='ar'>في… (حاجة واحدة)</span></div><div class='pair'><span class='en'>There are + جمع</span><span class='ar'>في… (أكتر من واحدة)</span></div></div>" +
              "<div class='pairs'><div class='pair'><span class='en'>There is a bank near here.</span><span class='ar'>في بنك قريب من هنا.</span></div><div class='pair'><span class='en'>There are three rooms in my flat.</span><span class='ar'>في تلات أوض في شقتي.</span></div></div>" +
              "<p>والنفي بسيط:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>There isn't a lift</span><span class='ar'>مفيش أسانسير</span></div><div class='pair'><span class='en'>There aren't any chairs</span><span class='ar'>مفيش كراسي</span></div></div>" +
              "<p>والسؤال:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>Is there a bank here?</span><span class='ar'>في بنك هنا؟</span></div></div>" +
              "<table><tr><th>الكلمة</th><th>المعنى</th><th>مثال</th></tr>" +
              "<tr><td class='en'>in</td><td>جوه</td><td class='en'>in the bag</td></tr>" +
              "<tr><td class='en'>on</td><td>على</td><td class='en'>on the table</td></tr>" +
              "<tr><td class='en'>under</td><td>تحت</td><td class='en'>under the bed</td></tr>" +
              "<tr><td class='en'>next to</td><td>جنب</td><td class='en'>next to the door</td></tr></table>"
          },
          exercises: [
            { t: "choice", q: "There ___ a bank near here.", ar: "في بنك قريب من هنا", opts: ["is", "are", "have"], a: 0, why: "حاجة واحدة → There is." },
            { t: "choice", q: "There ___ two rooms in the flat.", ar: "في أوضتين في الشقة", opts: ["is", "are", "be"], a: 1, why: "أكتر من واحدة → There are." },
            { t: "type", q: "The keys are ___ the bag. (جوه)", ar: "المفاتيح في الشنطة", a: ["in"], hint: "حرف جر قصير", why: "in = جوه." },
            { t: "choice", q: "The book is ___ the table.", ar: "الكتاب على الترابيزة", opts: ["in", "on", "under"], a: 1, why: "على = on." },
            { t: "choice", q: "The cat is ___ the chair.", ar: "القطة تحت الكرسي", opts: ["under", "on", "next"], a: 0, why: "تحت = under." },
            { t: "type", q: "There ___ a problem. (is/are)", ar: "في مشكلة", a: ["is"], hint: "a problem واحدة", why: "a problem مفرد → is." }
          ]
        },
        {
          id: "l12", title: "المستقبل", subtitle: "will و going to",
          vocab: [
            { en: "will", ar: "هَـ (مستقبل)", ex: "I will call you.", exAr: "هكلمك." },
            { en: "going to", ar: "ناوي / هيحصل", ex: "I am going to travel.", exAr: "ناوي أسافر." },
            { en: "tomorrow", ar: "بكرة", ex: "See you tomorrow.", exAr: "أشوفك بكرة." },
            { en: "next week", ar: "الأسبوع الجاي", ex: "I will start next week.", exAr: "هبدأ الأسبوع الجاي." },
            { en: "soon", ar: "قريب", ex: "He will come soon.", exAr: "هيجي قريب." },
            { en: "later", ar: "بعدين", ex: "I will do it later.", exAr: "هعملها بعدين." }
          ],
          grammar: {
            title: "تتكلم عن بكرة",
            html: "<p>في طريقتين أساسيتين للمستقبل، والفرق بينهم بسيط:</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>will</span><span class='ar'>قرار في اللحظة أو وعد</span></div><div class='pair'><span class='en'>going to</span><span class='ar'>حاجة ناوي عليها أو شايفها جاية</span></div></div>" +
              "<div class='pairs'><div class='pair'><span class='en'>I will help you.</span><span class='ar'>هساعدك (قرار دلوقتي).</span></div><div class='pair'><span class='en'>I am going to study tonight.</span><span class='ar'>ناوي أذاكر النهارده (خطة).</span></div></div>" +
              "<p>will مش بتتغير مع الفواعل:</p><div class='en-block'>I will · she will · they will</div><p>والاختصار <span class='en'>I'll</span>.</p>" +
              "<p>والنفي: <span class='en'>won't</span> معناها «مش هـ».</p>" +
              "<div class='pairs'><div class='pair'><span class='en'>I won't be late</span><span class='ar'>مش هتأخر</span></div></div>" +
              "<p>going to بتحتاج فعل to be قبلها.</p><div class='pairs'><div class='pair'><span class='en'>She is going to travel</span><span class='ar'>هي ناوية تسافر</span></div></div>"
          },
          exercises: [
            { t: "choice", q: "I ___ call you tomorrow.", ar: "هكلمك بكرة", opts: ["will", "am", "did"], a: 0, why: "الوعد والقرار بياخد will." },
            { t: "choice", q: "She is ___ to travel next week.", ar: "هي ناوية تسافر الأسبوع الجاي", opts: ["go", "going", "goes"], a: 1, why: "التعبير: is going to + فعل." },
            { t: "type", q: "I ___ help you. (هساعدك)", ar: "هساعدك", a: ["will"], hint: "٣ حروف", why: "will للمستقبل." },
            { t: "choice", q: "He ___ come today.", ar: "هو مش هيجي النهارده", opts: ["won't", "don't", "isn't"], a: 0, why: "نفي will هو won't." },
            { t: "choice", q: "أي كلمة بتدل على المستقبل؟", ar: "اختار كلمة زمن المستقبل", opts: ["yesterday", "tomorrow", "last night"], a: 1, why: "tomorrow = بكرة." },
            { t: "order", q: "رتب الكلمات", ar: "هبدأ الأسبوع الجاي", words: ["next", "will", "I", "start", "week"], a: "I will start next week", why: "I + will + الفعل + الزمن." }
          ]
        }
      ]
    }
  ]
};
