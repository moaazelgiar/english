/* ==========================================================================
   لغة كل يوم — طبقة البيانات (Data layer)
   --------------------------------------------------------------------------
   كل التطبيق بيتكلم مع البيانات من المكان الوحيد ده. عشان كده لما نضيف
   الحسابات وقاعدة البيانات في المرحلة التانية، بنستبدل الـ adapter بس،
   وباقي التطبيق ما بيتغيرش.

   العقد (Contract) اللي أي adapter لازم يلتزم بيه:
     init()                       -> Promise<void>
     load()                       -> Promise<profile>
     save(profile)                -> Promise<void>
     getNotifications()           -> Promise<Array<Notification>>
     markNotificationsRead(ids)   -> Promise<void>
     submitResult(result)         -> Promise<void>   // درجة درس/اختبار
     getRoster()                  -> Promise<Array<Student>>  // للمالك فقط
   ========================================================================== */
(function () {
  "use strict";

  var SCHEMA = 3;
  var KEY = "lky.profile.v3";
  var NKEY = "lky.notifications.v3";

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function monthKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1);
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function blankProfile() {
    return {
      schema: SCHEMA,
      name: "",
      createdAt: new Date().toISOString(),
      lastSeen: new Date().toISOString(),
      placement: { done: false, level: null, score: 0, total: 0, bands: null, date: null },
      unlocked: 0,            // فهرس آخر درس مفتوح في LESSONS
      completed: {},          // lessonId -> {score, best, date, tries}
      points: 0,
      streak: { count: 0, last: null },
      mistakes: [],           // معرفات تمارين غلط فيها
      tagErrors: {},          // tag -> عدد مرات الخطأ
      tagsSeen: {},           // tag -> true (اتشرح قبل كده)
      month: { key: monthKey(), points: 0, lessons: 0, goal: 0, goalDone: false, bonus: false },
      monthlyTests: {},       // monthKey -> {score, date}
      shop: { owned: [], title: "" },
      settings: { voice: "v1", lang: "en-US", course: "en-US", rate: 1, theme: "light", autoPlay: true },
      stats: { answered: 0, correct: 0, minutes: 0, sessions: 0 }
    };
  }

  function migrate(raw) {
    var base = blankProfile();
    if (!raw || typeof raw !== "object") return base;
    var out = Object.assign(base, raw);
    out.settings = Object.assign(base.settings, raw.settings || {});
    out.streak = Object.assign(base.streak, raw.streak || {});
    out.shop = Object.assign(base.shop, raw.shop || {});
    out.stats = Object.assign(base.stats, raw.stats || {});
    out.placement = Object.assign(base.placement, raw.placement || {});
    out.schema = SCHEMA;
    // شهر جديد؟
    if (!out.month || out.month.key !== monthKey()) {
      out.month = { key: monthKey(), points: 0, lessons: 0, goal: 0, goalDone: false, bonus: false };
    }
    return out;
  }

  /* ---------------- Local adapter (المرحلة الأولى: على الجهاز) ------------- */
  var Local = {
    name: "local",
    isRemote: false,
    async init() {},
    async load() {
      var raw = null;
      try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
      return migrate(raw);
    },
    async save(profile) {
      try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (e) {}
    },
    async getNotifications() {
      try { return JSON.parse(localStorage.getItem(NKEY) || "[]"); } catch (e) { return []; }
    },
    async markNotificationsRead(ids) {
      var list = await Local.getNotifications();
      list = list.map(function (n) {
        if (!ids || ids.indexOf(n.id) >= 0) n.read = true;
        return n;
      });
      try { localStorage.setItem(NKEY, JSON.stringify(list)); } catch (e) {}
    },
    async submitResult(result) {
      // محليًا: مفيش سيرفر، فالدرجات بتتخزن في ملف المستخدم نفسه.
      return;
    },
    async getRoster() {
      return [];
    }
  };

  /* ---------------- Firebase adapter (المرحلة التانية) -------------------
     عشان تشغّله: 1) اعمل مشروع Firebase  2) فعّل Firestore + Authentication
     3) املا الإعدادات تحت  4) غيّر السطر:  App.data.use(Firebase)
     الخطوات الكاملة في README. ------------------------------------------- */
  var Firebase = {
    name: "firebase",
    isRemote: true,
    config: {
      apiKey: "",
      authDomain: "",
      projectId: "",
      storageBucket: "",
      messagingSenderId: "",
      appId: ""
    },
    app: null, db: null, uid: null,
    async init() {
      if (!this.config.projectId) throw new Error("Firebase مش متظبط: املا config الأول.");
      var mod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
      var fs = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
      var authMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
      this.app = mod.initializeApp(this.config);
      this.db = fs.getFirestore(this.app);
      var auth = authMod.getAuth(this.app);
      // دخول مجهول دلوقتي، وبعدها ممكن نربطه بإيميل أو اسم مستخدم.
      var cred = await authMod.signInAnonymously(auth);
      this.uid = cred.user.uid;
      this._fs = fs;
    },
    _doc(profileId) {
      return this._fs.doc(this.db, "students", this.uid);
    },
    async load() {
      var snap = await this._fs.getDoc(this._doc());
      return migrate(snap.exists() ? snap.data() : null);
    },
    async save(profile) {
      await this._fs.setDoc(this._doc(), profile, { merge: true });
    },
    async getNotifications() {
      var q = this._fs.query(
        this._fs.collection(this.db, "notifications"),
        this._fs.where("to", "in", [this.uid, "all"]),
        this._fs.orderBy("at", "desc"),
        this._fs.limit(50)
      );
      var snap = await this._fs.getDocs(q);
      return snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
    },
    async markNotificationsRead(ids) {
      for (var i = 0; i < (ids || []).length; i++) {
        await this._fs.updateDoc(this._fs.doc(this.db, "notifications", ids[i]), { read: true });
      }
    },
    async submitResult(result) {
      await this._fs.setDoc(
        this._fs.doc(this.db, "results", this.uid + "_" + result.lessonId + "_" + Date.now()),
        Object.assign({ uid: this.uid, at: new Date().toISOString() }, result)
      );
    },
    async getRoster() {
      // للمالك فقط، وبيحتاج قاعدة أمان تسمح للأدمن يقرأ.
      var snap = await this._fs.getDocs(this._fs.collection(this.db, "students"));
      return snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
    }
  };

  /* ---------------- الواجهة ---------------- */
  var Data = {
    adapter: Local,
    profile: blankProfile(),
    _timer: null,

    async init() {
      try {
        if (this.adapter.isRemote) await this.adapter.init();
      } catch (e) {
        console.warn("[data] remote adapter failed, falling back to local:", e.message);
        this.adapter = Local;
      }
      this.profile = await this.adapter.load();
      this.profile.lastSeen = new Date().toISOString();
      return this.profile;
    },

    use(adapter) { this.adapter = adapter; },

    save() {
      var self = this;
      clearTimeout(this._timer);
      return new Promise(function (res) {
        self._timer = setTimeout(async function () {
          try { await self.adapter.save(self.profile); } catch (e) { console.warn(e); }
          res();
        }, 120);
      });
    },

    async flush() {
      clearTimeout(this._timer);
      try { await this.adapter.save(this.profile); } catch (e) {}
    },

    /* ترقيم اليوم والشهر بشكل موحّد */
    today: todayKey,
    month: monthKey,

    /* تسجيل نتيجة درس أو اختبار */
    async submitResult(r) {
      try { await this.adapter.submitResult(r); } catch (e) {}
    },

    async notifications() {
      try { return await this.adapter.getNotifications(); } catch (e) { return []; }
    },
    async readAll() {
      try { await this.adapter.markNotificationsRead(); } catch (e) {}
    },
    async roster() {
      try { return await this.adapter.getRoster(); } catch (e) { return []; }
    }
  };

  window.App = window.App || {};
  window.App.data = Data;
  window.App.blankProfile = blankProfile;
  window.App.FirebaseAdapter = Firebase;
})();
