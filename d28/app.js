/* ============================================================
   d28 — core: أيقونات، راوتر، هيدر، تاب بار، تفاعلات
   ============================================================ */
(function () {
  "use strict";

  var D = window.D;
  var view = document.getElementById("view");
  var hdr = document.getElementById("hdr");
  var tabbar = document.getElementById("tabbar");
  var toastEl = document.getElementById("toast");

  /* ---------------- icons ---------------- */
  var ICONS = {
    home: '<path d="M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4H15v-5.6H9v5.6H5.4A1.4 1.4 0 0 1 4 19z"/>',
    book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v18H6.5A1.5 1.5 0 0 1 5 19.5z"/><path d="M9 3v18"/>',
    chart: '<path d="M4 20h16"/><path d="M7 20V11"/><path d="M12 20V5"/><path d="M17 20v-6"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.4c1-3.6 3.7-5.6 7.2-5.6s6.2 2 7.2 5.6"/>',
    search: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4 4"/>',
    bell: '<path d="M18 15.5V11a6 6 0 1 0-12 0v4.5L4.6 18h14.8z"/><path d="M10 21h4"/>',
    back: '<path d="M9 5l7 7-7 7"/>',
    next: '<path d="M15 5l-7 7 7 7"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8.4 10.5V8a3.6 3.6 0 0 1 7.2 0v2.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    download: '<path d="M12 4v10"/><path d="m8 10.5 4 4 4-4"/><path d="M5 19h14"/>',
    bookmark: '<path d="M6.5 4h11v17l-5.5-3.8L6.5 21z"/>',
    note: '<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4h11A1.5 1.5 0 0 1 19 5.5v13A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z"/><path d="M8.5 9h7M8.5 13h4.5"/>',
    send: '<path d="M20 4 4 11l6 2.4L12.4 20z"/>',
    spark: '<path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9z"/>',
    shield: '<path d="M12 3.5 19 6v6c0 4.2-3 7.4-7 8.8-4-1.4-7-4.6-7-8.8V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    card: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.4"/><path d="M3.5 10h17"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M15 12h3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.5l1.9 1.1M17.2 15.4l1.9 1.1M4.9 16.5l1.9-1.1M17.2 8.6l1.9-1.1"/>',
    clock: '<circle cx="12" cy="12" r="7.5"/><path d="M12 8.5V12l2.6 1.6"/>',
    star: '<path d="m12 4 2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.8 9.6 9z"/>',
    info: '<circle cx="12" cy="12" r="7.6"/><path d="M12 11v5.2M12 8.2v.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    target: '<circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="3.2"/>',
    fire: '<path d="M12 3.5c3.2 3 5 5.6 5 8.6a5 5 0 0 1-10 0c0-1.6.7-3 1.8-4.3.4 1.4 1.2 2.2 2.2 2.4-.4-2.4-.1-4.5 1-6.7z"/>',
    share: '<path d="M12 4v10"/><path d="m8.5 7.5 3.5-3.5 3.5 3.5"/><path d="M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
    chat: '<path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-5l-4.5 4v-4A2.5 2.5 0 0 1 4.5 13.5z"/>'
  };

  function ic(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : "") +
      ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || "") + "</svg>";
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function bar(p, cls) {
    return '<div class="bar' + (cls ? " " + cls : "") + '"><i style="width:' +
      Math.max(0, Math.min(100, p)) + '%"></i></div>';
  }
  function money(n) {
    return '<span class="num tnum">' + n.toLocaleString("en-US") + '</span> <em>ج.م</em>';
  }
  function tById(id) {
    for (var i = 0; i < D.teachers.length; i++) if (D.teachers[i].id === id) return D.teachers[i];
    return D.teachers[0];
  }
  function cById(id) {
    for (var i = 0; i < D.courses.length; i++) if (D.courses[i].id === id) return D.courses[i];
    return D.courses[0];
  }

  var state = {
    chip: "all",
    q: "",
    quiz: { i: 0, sel: null, answers: [] },
    fs: "m",
    tab: 0,
    method: "card",
    pkg: "t",
    cart: 0,
    toggles: { push: true, live: true, mail: false, wifi: true, auto: false },
    chapters: { 0: true }
  };

  var ctx = { ic: ic, D: D, state: state, esc: esc, bar: bar, money: money, tById: tById, cById: cById };

  /* ---------------- routing ---------------- */
  var ROUTES = [
    { p: /^\/start$/, name: "start", v: "start", chrome: false, tab: null },
    { p: /^\/login$/, name: "login", v: "login", back: "#/start", tab: null },
    { p: /^\/home$/, name: "home", v: "home", tab: "home" },
    { p: /^\/courses$/, name: "courses", v: "courses", tab: "courses" },
    { p: /^\/course\/([\w-]+)$/, name: "course", v: "course", back: "#/courses", tab: "courses" },
    { p: /^\/lesson\/([\w-]+)$/, name: "lesson", v: "lesson", back: "#/course/phys", tab: null },
    { p: /^\/quiz$/, name: "quiz", v: "quiz", back: "#/lesson/l7", tab: null },
    { p: /^\/result$/, name: "result", v: "result", back: "#/progress", tab: null },
    { p: /^\/packages$/, name: "packages", v: "packages", back: "#/home", tab: "home" },
    { p: /^\/teachers$/, name: "teachers", v: "teachers", back: "#/home", tab: "courses" },
    { p: /^\/teacher\/([\w-]+)$/, name: "teacher", v: "teacher", back: "#/teachers", tab: "courses" },
    { p: /^\/progress$/, name: "progress", v: "progress", tab: "progress" },
    { p: /^\/notifications$/, name: "notifications", v: "notifications", back: "#/home", tab: "home" },
    { p: /^\/account$/, name: "account", v: "account", tab: "account" },
    { p: /^\/store$/, name: "store", v: "store", back: "#/home", tab: "home" },
    { p: /^\/checkout$/, name: "checkout", v: "checkout", back: "#/store", tab: null },
    { p: /^\/assistant$/, name: "assistant", v: "assistant", back: "#/home", tab: null },
    { p: /^\/search$/, name: "search", v: "search", back: "#/home", tab: null },
    { p: /^\/settings$/, name: "settings", v: "settings", back: "#/account", tab: "account" }
  ];

  function current() {
    var h = location.hash.replace(/^#/, "") || "/start";
    for (var i = 0; i < ROUTES.length; i++) {
      var m = h.match(ROUTES[i].p);
      if (m) return { r: ROUTES[i], arg: m[1] || null, hash: h };
    }
    return { r: ROUTES[0], arg: null, hash: "/start" };
  }

  var TABS = [
    { id: "home", label: "الرئيسية", icon: "home", href: "#/home" },
    { id: "courses", label: "الكورسات", icon: "book", href: "#/courses" },
    { id: "progress", label: "تقدّمي", icon: "chart", href: "#/progress" },
    { id: "account", label: "الحساب", icon: "user", href: "#/account" }
  ];

  function renderHeader(route) {
    if (route.chrome === false) { hdr.style.display = "none"; hdr.innerHTML = ""; return; }
    hdr.style.display = "";
    var start = "";
    if (route.back) {
      start += '<button class="ico back" type="button" data-act="back" data-to="' + route.back + '" aria-label="رجوع">' + ic("back") + "</button>";
    }
    start += '<a class="brand" href="#/home" aria-label="الخطوة أكاديمي"><img class="logo" src="logo-mark.png" alt="الخطوة أكاديمي"></a>';
    hdr.innerHTML = '<div class="hdr-start">' + start + "</div>" +
      '<div class="hdr-actions">' +
      '<a class="ico" href="#/search" aria-label="بحث">' + ic("search") + "</a>" +
      '<a class="ico" href="#/notifications" aria-label="الإشعارات">' + ic("bell") + '<span class="dot"></span></a>' +
      "</div>";
  }

  function renderTabs(route) {
    if (!route.tab) { tabbar.classList.add("hide"); tabbar.innerHTML = ""; view.classList.add("no-tab"); return; }
    tabbar.classList.remove("hide");
    view.classList.remove("no-tab");
    tabbar.innerHTML = TABS.map(function (t) {
      return '<a class="tab' + (route.tab === t.id ? " on" : "") + '" href="' + t.href + '">' +
        ic(t.icon) + "<span>" + t.label + "</span></a>";
    }).join("");
  }

  function render() {
    var cur = current();
    var fn = window.VIEWS[cur.r.v];
    renderHeader(cur.r);
    renderTabs(cur.r);
    view.innerHTML = fn ? fn(cur.arg, ctx) : "";
    view.setAttribute("data-screen", cur.r.name);
    window.scrollTo(0, 0);
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1900);
  }

  /* ---------------- interactions ---------------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");
    var val = el.getAttribute("data-val");

    if (act === "back") {
      if (history.length > 1) history.back();
      else location.hash = el.getAttribute("data-to") || "#/home";
      return;
    }
    if (act === "chip") {
      state.chip = val;
      render();
      return;
    }
    if (act === "opt") {
      state.quiz.sel = parseInt(val, 10);
      render();
      return;
    }
    if (act === "quiz-next") {
      if (state.quiz.sel === null) { toast("اختار إجابة الأول"); return; }
      state.quiz.answers[state.quiz.i] = state.quiz.sel;
      if (state.quiz.i + 1 < D.quiz.questions.length) {
        state.quiz.i++;
        state.quiz.sel = null;
        render();
      } else {
        location.hash = "#/result";
      }
      return;
    }
    if (act === "quiz-restart") {
      state.quiz = { i: 0, sel: null, answers: [] };
      location.hash = "#/quiz";
      return;
    }
    if (act === "toggle") {
      state.toggles[val] = !state.toggles[val];
      render();
      return;
    }
    if (act === "fs") {
      state.fs = val;
      document.documentElement.style.setProperty("--fscale", val === "s" ? "0.94" : val === "l" ? "1.07" : "1");
      render();
      return;
    }
    if (act === "method") {
      state.method = val;
      render();
      return;
    }
    if (act === "pkg") {
      state.pkg = val;
      toast("تم اختيار " + el.getAttribute("data-name"));
      return;
    }
    if (act === "tab") {
      state.tab = parseInt(val, 10);
      render();
      return;
    }
    if (act === "chapter") {
      state.chapters[val] = !state.chapters[val];
      render();
      return;
    }
    if (act === "play") {
      toast("الفيديو بيشتغل في النسخة النهائية");
      return;
    }
    if (act === "add") {
      state.cart++;
      toast("اتضاف للسلة · " + state.cart);
      return;
    }
    if (act === "pay") {
      toast("تم تأكيد الدفع (نموذج)");
      return;
    }
    if (act === "go") {
      location.hash = val;
      return;
    }
    if (act === "toast") {
      toast(el.getAttribute("data-msg") || "تم");
      return;
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "searchInput") {
      state.q = e.target.value;
      var box = document.getElementById("searchResults");
      if (box && window.VIEWS.searchResults) box.innerHTML = window.VIEWS.searchResults(ctx);
    }
  });

  window.addEventListener("hashchange", render);
  window.addEventListener("DOMContentLoaded", render);
  if (document.readyState !== "loading") render();
})();
