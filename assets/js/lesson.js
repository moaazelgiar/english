/* ==========================================================================
   لغة كل يوم — محرّك التمارين والدروس
   ========================================================================== */
(function () {
  "use strict";
  var App = window.App;
  var ui;

  function norm(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[.,!?;:"'’“”«»()\[\]\-–—]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffle(a) {
    var x = a.slice();
    for (var i = x.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = x[i]; x[i] = x[j]; x[j] = t;
    }
    return x;
  }

  var Engine = {
    norm: norm,
    shuffle: shuffle,

    /* فهرس كل التمارين بالمعرّف + خريطة الشروح المبسطة */
    index: {},
    explainers: {},

    build() {
      var self = this;
      (App.LESSONS || []).forEach(function (l) {
        ["exercises", "harder"].forEach(function (k) {
          (l[k] || []).forEach(function (ex) {
            ex.lessonId = l.id;
            ex.level = l.level;
            self.index[ex.id] = ex;
          });
        });
        (l.simple || []).forEach(function (s) {
          if (!self.explainers[s.tag]) self.explainers[s.tag] = s;
        });
      });
    },

    explainerFor(tag) { return tag ? this.explainers[tag] || null : null; },

    checkWrite(item, value) {
      var v = norm(value);
      if (!v) return false;
      var list = item.accept || [];
      for (var i = 0; i < list.length; i++) {
        if (norm(list[i]) === v) return true;
      }
      return false;
    },

    /* ------------------------------------------------------------------
       مشغّل عام لأي مجموعة تمارين. بيرجّع وعد بيتحل لما المجموعة تخلص.
       opts: {title, sub, items, steps, onDone, lesson, pointsPer, silent}
       ------------------------------------------------------------------ */
    run(view, opts) {
      var self = this;
      var items = opts.items || [];
      var i = 0;
      var correct = 0;
      var wrong = [];
      var answered = 0;
      var explained = {};
      var points = 0;
      var per = opts.pointsPer == null ? 10 : opts.pointsPer;

      return new Promise(function (resolve) {
        function head() {
          var pct = items.length ? Math.round((i / items.length) * 100) : 0;
          return (
            '<div class="stage-top">' +
              (opts.onBack ? '<button class="iconbtn back" data-act="back" aria-label="رجوع">' + ui.icon("back") + "</button>" : "") +
              '<div class="mid"><h1>' + ui.esc(opts.title || "") + "</h1>" +
              '<div class="sub">' + ui.esc(opts.sub || "") + "</div>" +
              '<div class="steps">' + stepsBar(opts.steps || [1, 2, 3], opts.stepIndex || 0) + "</div></div>" +
              '<span class="pill">' + (i + 1) + " من " + items.length + "</span>" +
            "</div>"
          );
        }

        function stepsBar(total, active) {
          var out = "";
          for (var k = 0; k < total; k++) {
            out += "<i class='" + (k < active ? "done" : k === active ? "on" : "") + "'></i>";
          }
          return out;
        }

        function showExplainer(tag, after) {
          var ex = self.explainerFor(tag);
          if (!ex) return after();
          view.innerHTML =
            head() +
            '<div class="card pad-lg stack">' +
              '<span class="eyebrow">شرح مبسّط</span>' +
              "<h2 style='font-size:20px'>" + ui.esc(ex.title) + "</h2>" +
              "<p class='read' style='font-size:16px;line-height:1.95;color:var(--ink-2)'>" + ui.esc(ex.text) + "</p>" +
              '<button class="btn" data-act="continue">فهمت، كمّل</button>' +
            "</div>";
          view.querySelector('[data-act="continue"]').onclick = after;
          view.querySelector('[data-act="back"]') && (view.querySelector('[data-act="back"]').onclick = opts.onBack);
        }

        function render() {
          if (i >= items.length) return finish();
          var item = items[i];

          // القاعدة ٧: لو النقطة اتغلط فيها أكتر من مرتين، اشرحها ببساطة قبل السؤال
          var tagErrs = App.data.profile.tagErrors[item.tag] || 0;
          if (item.tag && tagErrs >= 3 && !explained[item.tag] && self.explainerFor(item.tag)) {
            explained[item.tag] = true;
            return showExplainer(item.tag, render);
          }

          var isWrite = item.type === "write";
          var body =
            head() +
            '<div class="q-card">' +
              '<div class="q-meta"><span class="q-type">' + (isWrite ? "اكتب الإجابة" : item.type === "listen" ? "استماع" : "اختيار من متعدد") + "</span>" +
              '<span class="q-count">سؤال ' + (i + 1) + " من " + items.length + "</span></div>" +
              '<div class="q-text">' + ui.mix(item.q) + "</div>" +
              (item.type === "listen" && item.audio
                ? '<div class="row" style="margin:10px 0 4px"><button class="playbtn" data-act="play" aria-label="تشغيل">' + ui.icon("play") + "</button>" +
                  '<span class="small muted">دوس على الزرار واسمع، تقدر تسمع أكتر من مرة.</span></div>'
                : "") +
              (isWrite
                ? '<div class="q-hint">' + ui.mix(item.hint || ("اكتب الإجابة بالـ" + App.lang.course().name.replace("الإنجليزية ", ""))) + "</div>" +
                  '<input class="answer-input" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…">'
                : '<div class="opts" id="opts">' +
                  (item.options || []).map(function (o, k) {
                    return '<button class="opt" data-k="' + k + '"><span class="key">' + "ABCD"[k] + "</span><span>" + ui.mix(o) + "</span></button>";
                  }).join("") +
                  "</div>") +
              '<div id="fb"></div>' +
              '<div class="q-foot"><span class="tiny muted" id="hintline"></span>' +
                '<button class="btn" id="go" disabled>' + (isWrite ? "تحقق" : "اختر إجابة") + "</button></div>" +
            "</div>";

          view.innerHTML = body;
          var fb = view.querySelector("#fb");
          var go = view.querySelector("#go");
          var chosen = -1;
          var answeredThis = false;

          if (opts.onBack) {
            var b = view.querySelector('[data-act="back"]');
            if (b) b.onclick = opts.onBack;
          }
          var play = view.querySelector('[data-act="play"]');
          if (play) play.onclick = function () { App.speech.speak(item.audio); };

          if (!isWrite) {
            Array.prototype.forEach.call(view.querySelectorAll(".opt"), function (btn) {
              btn.onclick = function () {
                if (answeredThis) return;
                Array.prototype.forEach.call(view.querySelectorAll(".opt"), function (x) { x.classList.remove("sel"); });
                btn.classList.add("sel");
                chosen = Number(btn.dataset.k);
                go.disabled = false;
                go.textContent = "تحقق";
              };
            });
          } else {
            var input = view.querySelector("#ans");
            input.oninput = function () { go.disabled = !input.value.trim(); };
            input.onkeydown = function (e) { if (e.key === "Enter" && !go.disabled) go.click(); };
            setTimeout(function () { input.focus(); }, 60);
          }

          function grade() {
            if (answeredThis) {
              i++;
              return render();
            }
            answeredThis = true;
            var ok = isWrite ? self.checkWrite(item, view.querySelector("#ans").value) : chosen === item.answer;
            answered++;
            var profile = App.data.profile;
            profile.stats.answered++;
            if (ok) {
              correct++;
              profile.stats.correct++;
              points += per;
              if (item.tag) profile.tagErrors[item.tag] = 0;
            } else {
              wrong.push(item);
              if (item.tag) profile.tagErrors[item.tag] = (profile.tagErrors[item.tag] || 0) + 1;
              if (profile.mistakes.indexOf(item.id) < 0) profile.mistakes.push(item.id);
            }

            if (!isWrite) {
              Array.prototype.forEach.call(view.querySelectorAll(".opt"), function (btn) {
                var k = Number(btn.dataset.k);
                btn.disabled = true;
                btn.classList.remove("sel");
                if (k === item.answer) btn.classList.add("correct");
                else if (k === chosen) btn.classList.add("wrong");
                if (k === item.answer || k === chosen) {
                  var mk = document.createElement("span");
                  mk.className = "opt-mark";
                  mk.innerHTML = ui.icon(k === item.answer ? "check" : "close");
                  btn.appendChild(mk);
                }
              });
            } else {
              var inp = view.querySelector("#ans");
              inp.disabled = true;
              inp.style.borderColor = ok ? "var(--ok)" : "var(--danger)";
            }

            var exp = self.explainerFor(item.tag);
            var extra = !ok && exp ? '<div class="note warn" style="margin-top:10px"><strong>شرح مبسّط:</strong> ' + ui.esc(exp.text) + "</div>" : "";
            fb.innerHTML =
              '<div class="feedback ' + (ok ? "ok" : "no") + '">' +
                "<b>" + ui.icon(ok ? "check" : "close") + (ok ? "إجابة صح" : "الإجابة مش دقيقة") + "</b>" +
                (item.why ? ui.mix(item.why) : "") +
                (!ok && isWrite ? '<div style="margin-top:6px">الصح: <span class="en"><b>' + ui.esc((item.accept || [""])[0]) + "</b></span></div>" : "") +
              "</div>" + extra;

            go.disabled = false;
            go.textContent = i + 1 >= items.length ? "النتيجة" : "التالي";
            go.onclick = function () { i++; render(); };
            if (ok) App.data.save();
          }

          go.onclick = grade;
        }

        function finish() {
          var total = items.length || 1;
          var pct = Math.round((correct / total) * 100);
          if (!opts.silent) {
            App.data.profile.points += points;
            App.data.profile.month.points += points;
            App.data.profile.month.key = App.data.month();
            App.data.save();
          }
          resolve({ correct: correct, total: items.length, pct: pct, wrong: wrong, points: points });
          if (opts.onDone) opts.onDone({ correct: correct, total: items.length, pct: pct, wrong: wrong, points: points });
        }

        if (!items.length) return finish();
        render();
      });
    },

    /* ------------------------------------------------------------------
       درس كامل: شرح → أمثلة → تدريبات → نتيجة
       ------------------------------------------------------------------ */
    open(view, id) {
      var self = this;
      var lesson = null;
      (App.LESSONS || []).forEach(function (l) { if (l.id === id) lesson = l; });
      if (!lesson) { location.hash = "#/lessons"; return; }

      var stage = 0;
      var result = null;
      var harderResult = null;

      var items = lesson.kind === "review" ? self.reviewItems(lesson) : lesson.exercises;

      function back() { location.hash = "#/lessons"; }

      function drawExplain() {
        var secs = (lesson.sections || []).map(function (s) {
          var out = '<div class="read" style="margin-bottom:18px">';
          if (s.h) out += "<h3>" + ui.esc(s.h) + "</h3>";
          if (s.p) out += "<p>" + s.p + "</p>";
          if (s.list) out += "<ul>" + s.list.map(function (li) { return "<li>" + li + "</li>"; }).join("") + "</ul>";
          if (s.note) out += '<div class="note">' + s.note + "</div>";
          return out + "</div>";
        }).join("");

        view.innerHTML =
          '<div class="stage-top">' +
            '<button class="iconbtn back" aria-label="رجوع">' + ui.icon("back") + "</button>" +
            '<div class="mid"><h1>' + ui.esc(lesson.title) + "</h1>" +
            '<div class="sub">المستوى ' + lesson.level + " · " + lesson.minutes + " دقايق</div>" +
            '<div class="steps"><i class="on"></i><i></i><i></i><i></i></div></div>' +
          "</div>" +
          '<div class="card pad-lg">' +
            '<span class="eyebrow">أهداف الدرس</span>' +
            '<ul style="padding-inline-start:20px;margin:6px 0 0">' +
              (lesson.goals || []).map(function (g) { return "<li style='margin-bottom:5px;color:var(--ink-2)'>" + ui.esc(g) + "</li>"; }).join("") +
            "</ul>" +
          "</div>" +
          '<div class="card pad-lg" style="margin-top:14px">' + secs + "</div>" +
          '<div class="row spread" style="margin-top:18px">' +
            '<span class="small muted">الشرح كامل. الأمثلة بعد كده، وبعدين التدريبات.</span>' +
            '<button class="btn" id="next">الأمثلة ' + ui.icon("arrow") + "</button>" +
          "</div>";

        view.querySelector(".back").onclick = back;
        view.querySelector("#next").onclick = function () { stage = 1; drawExamples(); };
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function drawExamples() {
        var exs = lesson.examples || [];
        view.innerHTML =
          '<div class="stage-top">' +
            '<button class="iconbtn back" aria-label="رجوع">' + ui.icon("back") + "</button>" +
            '<div class="mid"><h1>' + ui.esc(lesson.title) + "</h1>" +
            '<div class="sub">أمثلة من الحياة اليومية</div>' +
            '<div class="steps"><i class="done"></i><i class="on"></i><i></i><i></i></div></div>' +
          "</div>" +
          (exs.length
            ? '<div class="stack">' + exs.map(function (e) {
                return '<div class="ex row" style="gap:12px">' +
                  '<div style="flex:1;min-width:0"><div class="en">' + ui.esc(e.en) + "</div>" +
                  '<div class="ar">' + ui.esc(e.ar) + "</div></div>" +
                  '<button class="playbtn" data-say="' + ui.esc(e.en) + '" aria-label="اسمع">' + ui.icon("play") + "</button>" +
                "</div>";
              }).join("") + "</div>"
            : '<div class="empty">المراجعة دي أسئلة على اللي درسته، مفيش أمثلة جديدة.</div>') +
          '<div class="row spread" style="margin-top:18px">' +
            '<button class="btn ghost" id="prev">' + ui.icon("back") + " الشرح</button>" +
            '<button class="btn" id="next">ابدأ التدريبات ' + ui.icon("arrow") + "</button>" +
          "</div>";

        view.querySelector(".back").onclick = back;
        view.querySelector("#prev").onclick = function () { stage = 0; drawExplain(); };
        view.querySelector("#next").onclick = function () { stage = 2; drawExercises(); };
        Array.prototype.forEach.call(view.querySelectorAll("[data-say]"), function (b) {
          b.onclick = function () { App.speech.speak(b.dataset.say); };
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function drawExercises() {
        view.innerHTML = "";
        self.run(view, {
          title: lesson.title,
          sub: "التدريبات الأساسية",
          items: items,
          steps: [1, 2, 3, 4],
          stepIndex: 2,
          onBack: function () { stage = 1; drawExamples(); }
        }).then(function (r) {
          result = r;
          stage = 3;
          drawResult();
        });
      }

      function drawResult() {
        var pct = result.pct;
        var passed = pct >= 80;
        var scoreColor = pct >= 80 ? "var(--green-ink)" : pct >= 60 ? "var(--warm-ink)" : "var(--danger-ink)";
        var ribbon = pct >= 90
          ? '<span class="ribbon violet">' + ui.icon("star") + " إتقان</span>"
          : pct >= 80
            ? '<span class="ribbon">' + ui.icon("star") + " إنجاز جديد</span>"
            : "";
        var completed = App.data.profile.completed[lesson.id] || null;

        view.innerHTML =
          '<div class="stage-top">' +
            '<button class="iconbtn back" aria-label="رجوع">' + ui.icon("back") + "</button>" +
            '<div class="mid"><h1>' + ui.esc(lesson.title) + "</h1>" +
            '<div class="sub">نتيجة التدريبات</div>' +
            '<div class="steps"><i class="done"></i><i class="done"></i><i class="done"></i><i class="on"></i></div></div>' +
          "</div>" +
          '<div class="card pad-lg">' +
            '<div class="result">' +
              (ribbon ? '<div style="margin-bottom:10px">' + ribbon + "</div>" : "") +
              '<div class="big" style="color:' + scoreColor + '">' + pct + "%</div>" +
              '<div class="lbl">' + result.correct + " صح من " + result.total + "</div>" +
              '<div class="bar ' + (passed ? "green" : "") + '" style="margin:18px auto 0;max-width:280px"><i style="width:' + pct + '%"></i></div>' +
            "</div>" +
            '<div style="margin-top:20px">' +
              '<div class="kv"><span>النقاط اللي كسبتها</span><b dir="ltr">+' + result.points + "</b></div>" +
              '<div class="kv"><span>' + (result.wrong.length === 1 ? "سؤال محتاج مراجعة" : "أسئلة محتاجة مراجعة") + "</span><b>" + result.wrong.length + "</b></div>" +
              '<div class="kv"><span>أفضل نتيجة سابقة</span><b>' + (completed ? completed.best + "%" : "—") + "</b></div>" +
            "</div>" +
            (passed
              ? '<div class="note" style="margin-top:16px"><strong>شغل كويس.</strong> عدّيت حد 80%، ففتحتلك تدريبات أصعب على نفس الدرس. لو حبيت، اقفل الدرس من هنا.</div>'
              : '<div class="note warn" style="margin-top:16px"><strong>محتاج مراجعة.</strong> التدريبات الأصعب بتفتح بعد 80%. ارجع للأخطاء الأول، وبعدين جرّب تاني.</div>') +
          "</div>" +
          '<div class="stack" style="margin-top:16px">' +
            (result.wrong.length
              ? '<button class="btn ' + (passed ? "ghost" : "") + '" id="retry">أعد الأسئلة اللي غلطت فيها (' + result.wrong.length + ")</button>"
              : "") +
            (passed ? '<button class="btn" id="harder">تدريبات أكثر</button>' : '<button class="btn" id="again">جرّب التدريبات تاني</button>') +
            '<button class="btn ghost" id="finish">' +
              (pct >= 60 ? "إنهاء الدرس وفتح اللي بعده" : "إنهاء الدرس (من غير فتح اللي بعده)") + "</button>" +
          "</div>";

        view.querySelector(".back").onclick = back;
        var retry = view.querySelector("#retry");
        if (retry) retry.onclick = function () {
          self.run(view, {
            title: lesson.title,
            sub: "الأسئلة اللي غلطت فيها",
            items: result.wrong,
            steps: [1, 2, 3, 4], stepIndex: 3,
            onBack: drawResult
          }).then(function (r) {
            ui.toast("خلصت المراجعة: " + r.correct + " من " + r.total);
            drawResult();
          });
        };
        var harder = view.querySelector("#harder");
        if (harder) harder.onclick = function () {
          var extra = (lesson.harder || []).slice();
          if (!extra.length) return ui.toast("مفيش تدريبات إضافية في الدرس ده.");
          self.run(view, {
            title: lesson.title,
            sub: "تدريبات أكثر — أصعب",
            items: extra,
            steps: [1, 2, 3, 4], stepIndex: 3,
            pointsPer: 15,
            onBack: drawResult
          }).then(function (r) {
            harderResult = r;
            ui.modal({
              title: "تدريبات أكثر",
              body: "نتيجتك " + r.pct + "% (" + r.correct + " من " + r.total + "). " +
                    (r.pct >= 80 ? "مستواك في الدرس ده ثابت." : "التمارين دي أصعب، جرّبها تاني بعد مراجعة الشرح."),
              actions: [{ label: "تمام", primary: true, act: closeModal }]
            });
            drawResult();
          });
        };
        var again = view.querySelector("#again");
        if (again) again.onclick = function () { drawExercises(); };
        view.querySelector("#finish").onclick = function () { complete(); };

        function closeModal() { ui.closeModal(); }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function complete() {
        var profile = App.data.profile;
        var prev = profile.completed[lesson.id] || { best: 0, tries: 0 };
        var score = result ? result.pct : 0;
        profile.completed[lesson.id] = {
          score: score,
          best: Math.max(prev.best || 0, score),
          date: new Date().toISOString(),
          tries: (prev.tries || 0) + 1
        };
        // فتح الدرس اللي بعده — لازم 60% على الأقل عشان التسلسل يبقى له معنى
        var idx = App.LESSONS.indexOf(lesson);
        var canUnlock = score >= 60;
        if (canUnlock && idx >= 0 && profile.unlocked < idx + 1) profile.unlocked = idx + 1;
        // سلسلة الأيام
        var today = App.data.today();
        var st = profile.streak;
        if (st.last !== today) {
          var y = new Date(); y.setDate(y.getDate() - 1);
          st.count = st.last === App.data.today(y) ? (st.count || 0) + 1 : 1;
          st.last = today;
        }
        // عدّاد الشهر
        if (profile.month.key !== App.data.month()) {
          profile.month = { key: App.data.month(), points: 0, lessons: 0, goal: profile.month.goal || 0, goalDone: false, bonus: false };
        }
        profile.month.lessons++;
        // الدرجات بتروح لطبقة البيانات (المرحلة التانية: بترفع للسيرفر)
        App.data.submitResult({ lessonId: lesson.id, title: lesson.title, score: score, points: result ? result.points : 0, at: new Date().toISOString() });
        // رسالة محلية في تبويب الإشعارات
        if (score >= 90) App.notify("أحسنت في " + lesson.title, "نتيجتك " + score + "% في درس «" + lesson.title + "». كمّل كده.");
        App.data.save();
        ui.toast(canUnlock ? "اتفتح الدرس اللي بعده" : "محتاج 60% على الأقل عشان يفتح اللي بعده");
        location.hash = "#/lessons";
      }

      drawExplain();
    },

    reviewItems(lesson) {
      var self = this;
      var pool = [];
      (lesson.covers || []).forEach(function (id) {
        var l = null;
        (App.LESSONS || []).forEach(function (x) { if (x.id === id) l = x; });
        if (!l) return;
        var mcq = (l.exercises || []).filter(function (e) { return e.type === "mcq"; });
        var wr = (l.exercises || []).filter(function (e) { return e.type === "write"; });
        if (mcq.length) pool.push(shuffle(mcq)[0]);
        if (wr.length) pool.push(shuffle(wr)[0]);
        if (l.harder && l.harder.length) pool.push(shuffle(l.harder)[0]);
      });
      return shuffle(pool).slice(0, 12);
    }
  };

  App.engine = Engine;
  Object.defineProperty(Engine, "ui", { set: function (v) { ui = v; }, get: function () { return ui; } });
})();
