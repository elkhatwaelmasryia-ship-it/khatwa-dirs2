/* D25 — الخطوة أكاديمي / static build */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- data ---------------- */
  var COURSES = [
    { no: "01", sub: "PHYSICS", title: "الفيزياء — الترم الثاني", grade: "الصف الثالث الثانوي", teacher: "د. منى السيد",
      lessons: 24, hours: 18, rating: "4.9", price: "950", progress: 62, c1: "#6e1631", c2: "#2a040d", cat: "فيزياء" },
    { no: "02", sub: "CHEMISTRY", title: "الكيمياء العضوية", grade: "الصف الثالث الثانوي", teacher: "د. شريف عبد الحميد",
      lessons: 18, hours: 14, rating: "4.8", price: "850", progress: 28, c1: "#3a1220", c2: "#120308", cat: "كيمياء" },
    { no: "03", sub: "BIOLOGY", title: "الأحياء — الوراثة والخلايا", grade: "الصف الثالث الثانوي", teacher: "د. نهى فتحي",
      lessons: 21, hours: 16, rating: "4.9", price: "900", progress: 0, c1: "#4a0f22", c2: "#170409", cat: "أحياء" },
    { no: "04", sub: "PYTHON", title: "برمجة بايثون من الصفر", grade: "كل الصفوف", teacher: "م. يوسف عادل",
      lessons: 30, hours: 22, rating: "4.7", price: "1,200", progress: 74, c1: "#1d1a1c", c2: "#080607", cat: "برمجة" },
    { no: "05", sub: "PHYSICS", title: "الفيزياء — الصف الثاني الثانوي", grade: "الصف الثاني الثانوي", teacher: "د. منى السيد",
      lessons: 20, hours: 15, rating: "4.8", price: "800", progress: 0, c1: "#57102a", c2: "#1c0409", cat: "فيزياء" },
    { no: "06", sub: "CHEMISTRY", title: "الكيمياء — الصف الأول الثانوي", grade: "الصف الأول الثانوي", teacher: "د. شريف عبد الحميد",
      lessons: 16, hours: 12, rating: "4.7", price: "750", progress: 0, c1: "#2b1018", c2: "#0d0407", cat: "كيمياء" }
  ];

  var TEACHERS = [
    { no: "01", name: "د. منى السيد", subject: "الفيزياء", courses: 12, rating: "4.9" },
    { no: "02", name: "د. شريف عبد الحميد", subject: "الكيمياء", courses: 9, rating: "4.8" },
    { no: "03", name: "د. نهى فتحي", subject: "الأحياء", courses: 7, rating: "4.9" },
    { no: "04", name: "م. يوسف عادل", subject: "البرمجة", courses: 6, rating: "4.7" },
    { no: "05", name: "أ. سارة منصور", subject: "اللغة الإنجليزية", courses: 8, rating: "4.8" },
    { no: "06", name: "أ. كريم حلمي", subject: "الرياضيات", courses: 11, rating: "4.6" }
  ];

  var PACKS = [
    { k: "TERM", t: "باقة الترم الثاني", p: "2,400" },
    { k: "YEAR", t: "باقة السنة كاملة", p: "4,200" }
  ];

  var CHAPTERS = [
    { no: "01", t: "الحركة الدورانية", c: "٦ دروس", open: true, lessons: [
      { t: "مقدمة في الحركة الدورانية", d: "18:40", s: "done" },
      { t: "السرعة الزاوية والتسارع الزاوي", d: "21:05", s: "done" },
      { t: "عزم القصور الذاتي", d: "24:18", s: "done" },
      { t: "تطبيقات على البكرات", d: "19:52", s: "done" },
      { t: "الحركة الدورانية", d: "24:18", s: "now" },
      { t: "حل مسائل الفصل الأول", d: "26:10", s: "lock" }
    ]},
    { no: "02", t: "الحركة التوافقية البسيطة", c: "٥ دروس", open: false, lessons: [] },
    { no: "03", t: "الموجات والصوت", c: "٧ دروس", open: false, lessons: [] }
  ];

  var TODAY = [
    { t: "الدرس ٥ من الفيزياء متاح دلوقتي", m: ["قبل ٢٠ دقيقة", "الفيزياء"], n: true },
    { t: "صحّحت اختبار الدرس ٤ — ٩ من ١٠", m: ["قبل ساعتين", "الاختبارات"], n: true },
    { t: "د. منى السيد ردّت على سؤالك", m: ["قبل ٥ ساعات", "الدعم"], n: true }
  ];
  var EARLIER = [
    { t: "باقة الترم الثاني بخصم ٣٣٪ لآخر ٣ أيام", m: ["أمس", "الباقات"], n: false },
    { t: "ملزمة الفصل الأول جاهزة للتحميل", m: ["٢٤ ديسمبر", "الملازم"], n: false },
    { t: "سجّلت ١٢ يوم متواصل — كمّل", m: ["٢٣ ديسمبر", "الخطوات"], n: false }
  ];
  var SAVED = [
    { t: "الحركة الدورانية — الدرس ٥", s: "الفيزياء · د. منى السيد", d: "24:18" },
    { t: "عزم القصور الذاتي — مسائل محلولة", s: "الفيزياء · ملزمة", d: "PDF" },
    { t: "الكيمياء العضوية — الألكانات", s: "الكيمياء · د. شريف", d: "31:02" },
    { t: "الوراثة المندلية", s: "الأحياء · د. نهى فتحي", d: "27:44" },
    { t: "بايثون — الدوال والمتغيرات", s: "البرمجة · م. يوسف عادل", d: "19:30" }
  ];
  var TXS = [
    { t: "شحن بالمحفظة", d: "٢٤ ديسمبر", v: "+200", in: true },
    { t: "اشتراك كورس الكيمياء", d: "٢٠ ديسمبر", v: "-850", in: false },
    { t: "شحن بفيزا", d: "١٢ ديسمبر", v: "+1,000", in: true },
    { t: "اشتراك كورس الفيزياء", d: "٢ ديسمبر", v: "-950", in: false }
  ];
  var WEEK = [
    { d: "س", h: 44 }, { d: "ح", h: 72 }, { d: "ن", h: 30 }, { d: "ث", h: 86 },
    { d: "ر", h: 58 }, { d: "خ", h: 94 }, { d: "ج", h: 40 }
  ];
  var SUBJECTS = [
    { t: "الفيزياء", p: 62 }, { t: "الكيمياء", p: 48 }, { t: "الأحياء", p: 31 }, { t: "البرمجة", p: 74 }
  ];

  /* ---------------- renderers ---------------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function courseCard(c) {
    var prog = c.progress > 0
      ? '<div class="ccard__foot"><span class="bar"><span style="width:' + c.progress + '%"></span></span>' +
        '<span class="ccard__pct">' + c.progress + '٪</span></div>'
      : "";
    var price = c.progress > 0 ? '<span class="ccard__price is-sub">مشترك</span>' : '<span class="ccard__price">' + c.price + '<span>ج.م</span></span>';
    return '<a class="ccard" href="#/course" data-course="' + esc(c.title) + '">' +
      '<div class="ccard__cover" style="background:linear-gradient(150deg,' + c.c1 + ' 0%,' + c.c2 + ' 100%)">' +
        '<span class="cover__no">' + c.no + '</span>' +
        '<span class="cover__sub">' + c.sub + '</span>' +
        '<span class="cover__t">' + esc(c.title.split("—")[0].trim()) + '</span>' +
        '<span class="cover__s">' + esc(c.grade) + '</span>' +
      '</div>' +
      '<div class="ccard__body">' +
        '<div class="ccard__top"><p class="ccard__t">' + esc(c.title) + '</p>' +
          price + '</div>' +
        '<div class="ccard__meta"><em>' + esc(c.teacher) + '</em><span class="sep"></span>' +
          '<span>' + c.lessons + ' درس</span><span class="sep"></span><span>' + c.hours + ' ساعة</span>' +
          '<span class="sep"></span><span>★ ' + c.rating + '</span></div>' +
        prog +
      '</div></a>';
  }

  function teacherRow(t, big) {
    return '<li><a href="#/teacher"><span class="no">' + t.no + '</span>' +
      '<span class="who"><strong>' + esc(t.name) + '</strong><i>' + esc(t.subject) + '</i></span>' +
      '<span class="val">' + t.courses + '<b>كورس</b></span>' +
      '<span class="val">' + t.rating + '<b>تقييم</b></span></a></li>';
  }

  function packMini(p) {
    return '<a class="mini" href="#/packages"><span class="mini__k">' + p.k + '</span>' +
      '<strong>' + esc(p.t) + '</strong><i class="num" style="font-size:15px;color:var(--ink)">' +
      p.p + ' <span style="font-family:var(--ar);font-size:9.5px;color:var(--muted)">ج.م</span></i></a>';
  }

  function chapterBlock(ch) {
    var rows = ch.lessons.map(function (l, i) {
      var cls = l.s === "lock" ? " is-locked" : (l.s === "now" ? " is-open" : "");
      var icon = l.s === "lock"
        ? '<svg viewBox="0 0 24 24"><rect x="6" y="10.5" width="12" height="8.5" rx="1.6"/><path d="M9 10.5V8a3 3 0 0 1 6 0v2.5"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M9 7.5 16 12l-7 4.5Z"/></svg>';
      return '<div class="lesson-row' + cls + '"><span class="ln">' + (i + 1) + '</span>' +
        '<span class="lt">' + esc(l.t) + '</span><span class="dur">' + l.d + '</span>' + icon + '</div>';
    }).join("");
    return '<div class="chapter"><div class="chapter__head"><span class="chapter__no">' + ch.no + '</span>' +
      '<span class="chapter__t">' + esc(ch.t) + '</span><span class="chapter__c">' + ch.c + '</span>' +
      (ch.open ? '' : '<svg viewBox="0 0 24 24" style="width:14px;height:14px;color:var(--muted)"><rect x="6" y="10.5" width="12" height="8.5" rx="1.6"/><path d="M9 10.5V8a3 3 0 0 1 6 0v2.5"/></svg>') +
      '</div>' + rows + '</div>';
  }

  function feedItem(n) {
    return '<li class="' + (n.n ? "is-new" : "") + '"><a href="#/lesson"><span class="fw"></span>' +
      '<span class="fb"><span class="ft">' + esc(n.t) + '</span>' +
      '<span class="fm">' + esc(n.m[0]) + '<span class="sep"></span>' + esc(n.m[1]) + '</span></span></a></li>';
  }

  function mount() {
    var homeCourses = $("#home-courses");
    if (homeCourses) homeCourses.innerHTML = COURSES.slice(0, 2).map(courseCard).join("");

    var courseList = $("#course-list");
    if (courseList) courseList.innerHTML = COURSES.map(courseCard).join("");

    var homePacks = $("#home-packages");
    if (homePacks) homePacks.innerHTML = PACKS.map(packMini).join("");

    var homeTeachers = $("#home-teachers");
    if (homeTeachers) homeTeachers.innerHTML = TEACHERS.slice(0, 3).map(function (t) { return teacherRow(t); }).join("");

    var teacherList = $("#teacher-list");
    if (teacherList) teacherList.innerHTML = TEACHERS.map(function (t) { return teacherRow(t, true); }).join("");

    var chapters = $("#chapters");
    if (chapters) chapters.innerHTML = CHAPTERS.map(chapterBlock).join("");

    var lessonList = $("#lesson-list");
    if (lessonList) {
      lessonList.innerHTML = CHAPTERS[0].lessons.map(function (l, i) {
        var st = l.s === "done" ? "تم" : (l.s === "now" ? "الحالي" : "");
        return '<li class="' + (l.s === "done" ? "is-done" : "") + '"><span class="ln">' + (i + 1) + '</span>' +
          '<span class="lt">' + esc(l.t) + '</span><span class="st">' + st + '</span></li>';
      }).join("");
    }

    var ft = $("#feed-today"), fe = $("#feed-earlier");
    if (ft) ft.innerHTML = TODAY.map(feedItem).join("");
    if (fe) fe.innerHTML = EARLIER.map(feedItem).join("");

    var sl = $("#saved-list");
    if (sl) sl.innerHTML = SAVED.map(function (s, i) {
      return '<li><span class="sn">0' + (i + 1) + '</span><span class="sb"><strong>' + esc(s.t) + '</strong>' +
        '<i>' + esc(s.s) + '</i></span><span class="sd">' + esc(s.d) + '</span></li>';
    }).join("");

    var tl = $("#tx-list");
    if (tl) tl.innerHTML = TXS.map(function (t) {
      return '<li><span class="tb"><strong>' + esc(t.t) + '</strong><i>' + esc(t.d) + '</i></span>' +
        '<span class="tv ' + (t.in ? "is-in" : "") + '"><bdi>' + esc(t.v) + '</bdi><span class="cur">ج.م</span></span></li>';
    }).join("");

    var chart = $("#chart");
    if (chart) chart.innerHTML = WEEK.map(function (w) {
      return '<div class="chart__col"><span class="chart__bar" style="height:' + w.h + '%"></span><i>' + w.d + '</i></div>';
    }).join("");

    var bars = $("#subject-bars");
    if (bars) bars.innerHTML = SUBJECTS.map(function (s) {
      return '<li><div class="brow"><span>' + esc(s.t) + '</span><span>' + s.p + '٪</span></div>' +
        '<span class="bar"><span style="width:' + s.p + '%"></span></span></li>';
    }).join("");
  }

  /* ---------------- router ---------------- */
  var SCREENS = ["home", "courses", "course", "lesson", "quiz", "result", "packages", "teachers",
    "teacher", "progress", "account", "notifications", "saved", "wallet", "support", "settings"];
  var TAB = {
    home: "home", courses: "courses", course: "courses", lesson: "courses", quiz: "courses",
    result: "courses", packages: "courses", teachers: "courses", teacher: "courses",
    progress: "progress", account: "account", notifications: "account", saved: "account",
    wallet: "account", support: "account", settings: "account"
  };

  function current() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    return SCREENS.indexOf(h) > -1 ? h : "home";
  }

  function show(name, push) {
    $$(".screen").forEach(function (s) {
      s.classList.toggle("is-active", s.getAttribute("data-screen") === name);
    });
    $$(".tabbar a").forEach(function (a) {
      var on = a.getAttribute("data-tab") === TAB[name];
      a.classList.toggle("is-on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var noTabs = name === "quiz" || name === "result";
    document.getElementById("phone").classList.toggle("no-tabs", noTabs);
    if (push && location.hash !== "#/" + name) {
      try { history.replaceState(null, "", "#/" + name); } catch (e) { location.hash = "#/" + name; }
    }
    window.scrollTo(0, 0);
    document.title = "الخطوة أكاديمي — " + name;
  }

  /* ---------------- interactions ---------------- */
  function toast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      $("#phone").appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("is-on"); }, 1900);
  }

  function setDark(on) {
    document.documentElement.setAttribute("data-theme", on ? "dark" : "light");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", on ? "#0b0a0c" : "#ffffff");
    $$('[data-dark]').forEach(function (b) { b.classList.toggle("is-on", on); });
    try { localStorage.setItem("d25-theme", on ? "dark" : "light"); } catch (e) {}
  }

  function bind() {
    document.addEventListener("click", function (ev) {
      var go = ev.target.closest ? ev.target.closest("[data-go]") : null;
      if (go) { ev.preventDefault(); show(go.getAttribute("data-go"), true); return; }

      var dark = ev.target.closest ? ev.target.closest("[data-dark]") : null;
      if (dark) {
        ev.preventDefault();
        setDark(document.documentElement.getAttribute("data-theme") !== "dark");
        return;
      }

      var sw = ev.target.closest ? ev.target.closest(".switch:not([data-dark])") : null;
      if (sw) { sw.classList.toggle("is-on"); return; }

      var opt = ev.target.closest ? ev.target.closest(".option") : null;
      if (opt) {
        $$(".option").forEach(function (o) { o.classList.remove("is-sel"); });
        opt.classList.add("is-sel");
        return;
      }

      var share = ev.target.closest ? ev.target.closest("[data-share]") : null;
      if (share) { ev.preventDefault(); toast("تم نسخ رابط الكورس"); return; }

      var play = ev.target.closest ? ev.target.closest("[data-play]") : null;
      if (play) {
        ev.preventDefault();
        var on = play.classList.toggle("is-playing");
        play.innerHTML = on
          ? '<svg viewBox="0 0 24 24"><path d="M9.5 7v10M14.5 7v10"/></svg>'
          : '<svg viewBox="0 0 24 24"><path d="M9 6.5 18 12l-9 5.5Z"/></svg>';
        if (on) toast("جاري التشغيل");
        return;
      }

      var read = ev.target.closest ? ev.target.closest("[data-readall]") : null;
      if (read) {
        ev.preventDefault();
        $$(".feed li").forEach(function (li) { li.classList.remove("is-new"); });
        toast("تم تعليم الكل كمقروء");
        return;
      }
    });

    var search = $("#course-search");
    var chips = $$("#course-chips .chip");
    var list = $("#course-list");
    var empty = $("#course-empty");
    var filter = "all";

    function applyFilter() {
      if (!list) return;
      var q = search ? search.value.trim() : "";
      var shown = 0;
      COURSES.forEach(function (c) {
        var okCat = filter === "all" || c.cat === filter;
        var okQ = !q || (c.title + " " + c.teacher + " " + c.cat).indexOf(q) > -1;
        var html = courseCard(c);
        var holder = list.querySelector('[data-course="' + c.title + '"]');
        if (holder) {
          var keep = okCat && okQ;
          holder.style.display = keep ? "" : "none";
          if (keep) shown++;
        }
        return html;
      });
      if (empty) empty.hidden = shown > 0;
    }

    if (search) search.addEventListener("input", applyFilter);
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-on"); });
        chip.classList.add("is-on");
        filter = chip.getAttribute("data-filter");
        applyFilter();
      });
    });

    window.addEventListener("hashchange", function () { show(current(), false); });
  }

  /* ---------------- boot ---------------- */
  mount();
  bind();
  show(current(), false);
  try {
    var saved = localStorage.getItem("d25-theme");
    if (saved === "dark") setDark(true);
  } catch (e) {}
})();
