/* ============================================================
   الخطوة أكاديمي — d26 · النواة (التنقل، الأيقونات، العناصر المشتركة)
   ============================================================ */
(function () {
  "use strict";

  var D = window.D26;
  var SCREENS = (window.SCREENS = window.SCREENS || {});

  /* ---------- أدوات ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function n(v) {
    return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  var ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
    layers: '<path d="m12 3 8 4.5-8 4.5-8-4.5z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6"/><path d="M17.5 14.6a5.5 5.5 0 0 1 3 4.9"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 5 1.6 6.4 2 7H4c.4-.6 2-2 2-7z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="6.2"/><path d="m16 16 4 4"/>',
    back: '<path d="m9 5 7 7-7 7"/>',
    forward: '<path d="m15 5-7 7 7 7"/>',
    play: '<path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none"/>',
    star: '<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    download: '<path d="M12 4v10"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/><path d="M5 19h14"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
    chart: '<path d="M4 19V5"/><path d="M4 19h16"/><rect x="7" y="12" width="3" height="4"/><rect x="12" y="8" width="3" height="8"/><rect x="17" y="10" width="3" height="6"/>',
    flame: '<path d="M12 3.5c3 3.5 5.5 5.6 5.5 9a5.5 5.5 0 0 1-11 0c0-2 .8-3.2 2.2-4.6.3 1.6 1 2.4 2 2.6-.4-2.6.1-4.8 1.3-7z"/>',
    share: '<path d="M12 4v10"/><path d="m8 8 4-4 4 4"/><path d="M5 14v5.5h14V14"/>',
    bookmark: '<path d="M7 4h10v16l-5-4-5 4z"/>',
    more: '<circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    logout: '<path d="M15 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H15"/><path d="M13 12h7"/><path d="m17 8.5 3.5 3.5-3.5 3.5"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10.5h18"/>',
    wallet: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H19v12H6.5A2.5 2.5 0 0 1 4 15.5z"/><path d="M16 12h2.5"/>',
    file: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z"/><path d="M14 3.5V8h4"/>',
    chevron: '<path d="m6 9.5 6 6 6-6"/>',
    eye: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>',
    timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5"/><path d="M9.5 3.5h5"/>',
    video: '<rect x="3" y="6.5" width="12" height="11" rx="2.2"/><path d="m15 10.5 6-3v9l-6-3z"/>',
    shield: '<path d="M12 3.5 19 6v6c0 4.4-3 7.2-7 8.5-4-1.3-7-4.1-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>',
    wifi: '<path d="M4 9.5a12 12 0 0 1 16 0"/><path d="M7 13a8 8 0 0 1 10 0"/><path d="M10 16.4a4 4 0 0 1 4 0"/><circle cx="12" cy="19" r=".8" fill="currentColor" stroke="none"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    google: '<path d="M20.5 12.2c0-.6-.05-1.2-.16-1.7H12v3.3h4.8a4.2 4.2 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.5z" fill="currentColor" stroke="none"/><path d="M12 21c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.55-1.8.9-3.1.9a5.4 5.4 0 0 1-5.1-3.7H3.9v2.3A9 9 0 0 0 12 21z" fill="currentColor" stroke="none" opacity=".75"/><path d="M6.9 13.8a5.4 5.4 0 0 1 0-3.5V8H3.9a9 9 0 0 0 0 8z" fill="currentColor" stroke="none" opacity=".55"/><path d="M12 6.6c1.3 0 2.5.45 3.4 1.3l2.6-2.5A9 9 0 0 0 3.9 8l3 2.3A5.4 5.4 0 0 1 12 6.6z" fill="currentColor" stroke="none" opacity=".9"/>',
    apple: '<path d="M16.3 12.6c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.4 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.7 1.9-1 2.6-2c.8-1.2 1.1-2.3 1.1-2.4-.1 0-2.6-1-2.6-3z" fill="currentColor" stroke="none"/><path d="M14.6 6.3c.5-.7.9-1.6.8-2.5-.8 0-1.8.5-2.4 1.2-.5.6-1 1.6-.8 2.5.9.1 1.8-.5 2.4-1.2z" fill="currentColor" stroke="none"/>',
    clock2: '<path d="M12 6.5V12l4 2.4"/>',
    sliders: '<path d="M4 7h9"/><path d="M17 7h3"/><circle cx="15" cy="7" r="2"/><path d="M4 17h3"/><path d="M11 17h9"/><circle cx="9" cy="17" r="2"/>',
    sparkle: '<path d="m12 4 1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/><path d="M18.5 15.5 19.4 18l2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z"/>',
    close: '<path d="m6 6 12 12"/><path d="m18 6-12 12"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/>'
  };

  function ic(name, size, cls) {
    var s = size || 18;
    var p = ICONS[name] || ICONS.sparkle;
    return (
      '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
      (cls ? ' class="' + cls + '"' : "") + ">" + p + "</svg>"
    );
  }

  /* ---------- عناصر مشتركة ---------- */
  function brand(href) {
    return (
      '<a class="brand" href="#/home">' +
      '<img src="logo.png" alt="الخطوة أكاديمي">' +
      "<div><b>الخطوة أكاديمي</b><span>" + esc(D.academy.latin) + "</span></div></a>"
    );
  }

  function topbar(o) {
    o = o || {};
    var right = "";
    if (o.back) {
      right +=
        '<button class="iconbtn" type="button" data-go="' + esc(o.back) + '" aria-label="رجوع">' +
        ic("back", 17) + "</button>";
    }
    if (o.brand) right += brand();
    if (o.title) {
      right +=
        '<div><div class="topbar__title">' + esc(o.title) + "</div>" +
        (o.sub ? '<div class="topbar__sub">' + esc(o.sub) + "</div>" : "") +
        "</div>";
    }
    var left = "";
    if (o.actions) left += o.actions;
    if (o.avatar) {
      left += '<a class="avatar" href="#/account" aria-label="الحساب" style="font-size:11px">أ.م</a>';
    }
    if (o.bell) {
      left +=
        '<a class="iconbtn" href="#/notifications" aria-label="الإشعارات">' + ic("bell", 17) +
        '<span class="dot"></span></a>';
    }
    if (o.search) {
      left += '<button class="iconbtn" type="button" data-go="courses" aria-label="بحث">' + ic("search", 17) + "</button>";
    }
    return (
      '<header class="topbar"><div class="row gap10" style="min-width:0">' + right +
      '</div><div class="topbar__spacer"></div><div class="row gap8">' + left + "</div></header>"
    );
  }

  function tabbar(active) {
    var items = [
      ["home", "الرئيسية", "home"],
      ["courses", "الكورسات", "book"],
      ["packages", "الباقات", "layers"],
      ["teachers", "المدرسين", "users"],
      ["account", "الحساب", "user"]
    ];
    var html = items
      .map(function (it) {
        return (
          '<a class="tabbar__item' + (active === it[0] ? " is-active" : "") + '" href="#/' + it[0] + '">' +
          ic(it[2], 18) + "<span>" + it[1] + "</span></a>"
        );
      })
      .join("");
    return '<nav class="tabbar" aria-label="التنقل">' + html + "</nav>";
  }

  function money(v) {
    return '<span class="num">' + n(v) + "</span> ج.م";
  }

  function ring(pct, size, stroke, big, sub, light) {
    var s = size || 92;
    var st = stroke || 7;
    var r = (s - st) / 2;
    var c = 2 * Math.PI * r;
    var dash = (c * pct) / 100;
    var gid = "g" + Math.random().toString(36).slice(2, 7);
    return (
      '<div class="ring' + (light ? " ring--light" : "") + '" style="width:' + s + "px;height:" + s + "px;flex:0 0 " + s + 'px">' +
      '<svg width="' + s + '" height="' + s + '">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#FF8A63"/><stop offset="100%" stop-color="#D83C1E"/>' +
      "</linearGradient></defs>" +
      '<circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="' + st + '"/>' +
      '<circle cx="' + s / 2 + '" cy="' + s / 2 + '" r="' + r + '" fill="none" stroke="url(#' + gid + ')" stroke-width="' + st +
      '" stroke-linecap="round" stroke-dasharray="' + dash.toFixed(1) + " " + c.toFixed(1) + '"/>' +
      "</svg>" +
      '<div class="ring__center"><b>' + esc(big || pct + "%") + "</b>" + (sub ? "<span>" + esc(sub) + "</span>" : "") + "</div>" +
      "</div>"
    );
  }

  function spark(values, w, h, color) {
    var W = w || 62, H = h || 22;
    var max = Math.max.apply(null, values), min = Math.min.apply(null, values);
    var span = max - min || 1;
    var pts = values.map(function (v, i) {
      var x = (i / (values.length - 1)) * (W - 2) + 1;
      var y = H - 2 - ((v - min) / span) * (H - 5);
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    return (
      '<svg class="spark" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + (color || "#FF5B3D") +
      '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + (W - 1) + '" cy="' + pts[pts.length - 1].split(",")[1] + '" r="1.9" fill="' + (color || "#FF5B3D") + '"/>' +
      "</svg>"
    );
  }

  function sect(title, link, sub, route) {
    return (
      '<div class="sect__head"><div><div class="sect__title">' + esc(title) + "</div>" +
      (sub ? '<div class="sect__sub">' + esc(sub) + "</div>" : "") + "</div>" +
      (link ? '<a class="sect__link" href="#/' + (route || "courses") + '">' + esc(link) + "</a>" : "") +
      "</div>"
    );
  }

  function courseCard(c) {
    var t = D.teachers.filter(function (x) { return x.id === c.teacher; })[0] || { name: "" };
    var rating =
      '<span class="rating">' + ic("star", 11) + '<span class="num">' + c.rating.toFixed(1) + "</span>" +
      '<span class="faint num">(' + n(c.ratings) + ")</span></span>";
    var foot = c.enrolled
      ? '<div class="progress"><i style="width:' + c.progress + '%"></i></div>' +
        '<div class="course__foot"><span class="stat__hint">' + c.progress + "% مكتمل</span>" +
        '<span class="stat__hint">' + esc(c.nextLesson) + "</span></div>"
      : '<div class="course__foot"><span class="price">' + money(c.price) +
        (c.oldPrice ? "<s>" + n(c.oldPrice) + "</s>" : "") + "</span>" + rating + "</div>";
    return (
      '<a class="course" href="#/course">' +
      '<div class="thumb thumb--' + esc(c.tint) + '">' +
      '<span class="thumb__label">' + esc(c.cover) + "</span></div>" +
      '<div class="course__body">' +
      '<div class="course__title">' + esc(c.title) + "</div>" +
      '<div class="course__meta"><span>' + esc(t.name) + '</span><i></i><span class="num">' + c.lessons + " درس</span><i></i><span class=\"num\">" + c.hours + " ساعة</span></div>" +
      foot +
      "</div></a>"
    );
  }

  function brandfoot() {
    return (
      '<div class="brandfoot"><img src="logo.png" alt="الخطوة أكاديمي">' +
      "<p>" + esc(D.academy.tagline) + "</p>" +
      '<small>© 2026 الخطوة أكاديمي · ' + esc(D.academy.latin) + "</small></div>"
    );
  }

  /* ---------- التنقل ---------- */
  var ROUTES = [];

  function setRoute(name) {
    if (location.hash !== "#/" + name) location.hash = "#/" + name;
    else render(name);
  }

  function currentRoute() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    return SCREENS[h] ? h : "home";
  }

  function render(name) {
    var route = name && SCREENS[name] ? name : currentRoute();
    var app = document.getElementById("app");
    app.innerHTML = SCREENS[route]();
    var sc = app.querySelector(".scroll");
    if (sc) sc.scrollTop = 0;
    var rail = document.getElementById("rail");
    if (rail) {
      Array.prototype.forEach.call(rail.querySelectorAll(".rail__item"), function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-route") === route);
      });
    }
    document.title = "الخطوة أكاديمي — " + (SCREENS[route].title || route);
  }

  /* ---------- الأحداث ---------- */
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 1800);
  }

  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) {
      e.preventDefault();
      setRoute(go.getAttribute("data-go"));
      return;
    }
    var sw = e.target.closest("[data-switch]");
    if (sw) { sw.classList.toggle("is-on"); return; }

    var chip = e.target.closest("[data-chip]");
    if (chip) {
      var group = chip.parentNode;
      Array.prototype.forEach.call(group.querySelectorAll("[data-chip]"), function (b) {
        b.classList.remove("is-on");
      });
      chip.classList.add("is-on");
      var f = chip.getAttribute("data-filter");
      if (f) {
        Array.prototype.forEach.call(document.querySelectorAll("[data-cat]"), function (row) {
          var cat = row.getAttribute("data-cat");
          row.style.display = f === "all" || cat.indexOf(f) > -1 ? "" : "none";
        });
      }
      return;
    }

    var opt = e.target.closest("[data-opt]");
    if (opt) {
      Array.prototype.forEach.call(opt.parentNode.querySelectorAll("[data-opt]"), function (b) {
        b.classList.remove("is-picked");
      });
      opt.classList.add("is-picked");
      return;
    }

    var m = e.target.closest("[data-method]");
    if (m) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-method]"), function (b) {
        b.classList.remove("is-on");
      });
      m.classList.add("is-on");
      return;
    }

    var acc = e.target.closest("[data-acc]");
    if (acc) {
      var panel = acc.parentNode.querySelector(".chapter__panel");
      if (panel) panel.hidden = !panel.hidden;
      acc.classList.toggle("is-open");
      return;
    }

    var seg = e.target.closest("[data-seg]");
    if (seg) {
      Array.prototype.forEach.call(seg.parentNode.querySelectorAll("[data-seg]"), function (b) {
        b.classList.remove("is-on");
      });
      seg.classList.add("is-on");
      return;
    }

    var tt = e.target.closest("[data-toast]");
    if (tt) { toast(tt.getAttribute("data-toast")); }
  });

  window.addEventListener("hashchange", function () { render(); });

  /* ---------- ريل الشاشات ---------- */
  function buildRail() {
    var rail = document.getElementById("rail");
    if (!rail) return;
    var list = ROUTES.map(function (r, i) {
      return (
        '<a class="rail__item" href="#/' + r.id + '" data-route="' + r.id + '">' +
        "<i>" + String(i + 1).padStart(2, "0") + "</i><span>" + esc(r.name) + "</span></a>"
      );
    }).join("");
    rail.innerHTML =
      '<div class="rail__brand"><img src="logo.png" alt=""><div><b>الخطوة أكاديمي</b><span>d26 · FINTECH</span></div></div>' +
      '<div class="rail__title">الشاشات — ' + ROUTES.length + "</div>" +
      '<div class="rail__list">' + list + "</div>" +
      '<div class="rail__foot">اتجاه فينتك: رمادي جرافيت + أكسنت كورال، أرقام أولًا، كثافة بيانات.<br>نموذج تفاعلي — بيانات عرض.</div>';
  }

  var railBtn = document.getElementById("railToggle");
  if (railBtn) {
    railBtn.addEventListener("click", function () {
      document.getElementById("rail").classList.toggle("is-open");
    });
  }

  /* ---------- تسجيل الشاشات ---------- */
  window.D26UI = {
    esc: esc, n: n, ic: ic, topbar: topbar, tabbar: tabbar, money: money, ring: ring,
    spark: spark, sect: sect, courseCard: courseCard, brandfoot: brandfoot, toast: toast,
    register: function (list) {
      list.forEach(function (item) {
        SCREENS[item.id] = item.render;
        SCREENS[item.id].title = item.name;
        ROUTES.push({ id: item.id, name: item.name });
      });
    }
  };

  if (location.search.indexOf("audit") > -1) document.documentElement.classList.add("audit");

  window.D26BOOT = function () {
    buildRail();
    render(currentRoute());
    if (location.search.indexOf("selftest") > -1) selftest();
  };

  /* ---------- فحص ذاتي ---------- */
  function selftest() {
    var errs = [];
    window.onerror = function (m) { errs.push(String(m)); };
    var oldErr = console.error;
    console.error = function () { errs.push(Array.prototype.join.call(arguments, " ")); oldErr.apply(console, arguments); };
    var out = [];
    var fatal = null;
    ROUTES.forEach(function (r) {
      try {
      render(r.id);
      var screen = document.querySelector(".screen");
      var sc = screen.querySelector(".scroll") || screen.querySelector(".login") || screen;
      var over = sc.scrollWidth - sc.clientWidth;
      var off = [];
      if (over > 1) {
        var box = sc.getBoundingClientRect();
        Array.prototype.forEach.call(sc.querySelectorAll("*"), function (el) {
          var b = el.getBoundingClientRect();
          if (b.width === 0) return;
          if (b.right > box.right + 1 || b.left < box.left - 1) {
            off.push(((el.className && String(el.className)) || el.tagName) + " [" + Math.round(b.left - box.left) + "," + Math.round(b.right - box.right) + "]");
          }
        });
      }
      var diag = [];
      if (over > 1) {
        Array.prototype.forEach.call(sc.children, function (el) {
          var b = el.getBoundingClientRect();
          diag.push(((el.className && String(el.className)) || el.tagName) + " w=" + Math.round(b.width) + " l=" + Math.round(b.left) + " r=" + Math.round(b.right) + " sw=" + el.scrollWidth);
        });
        diag.push("sc sw=" + sc.scrollWidth + " cw=" + sc.clientWidth + " rect=" + Math.round(sc.getBoundingClientRect().left) + "-" + Math.round(sc.getBoundingClientRect().right));
      }
      out.push({
        diag: diag,
        route: r.id,
        overflowX: over,
        offenders: Array.prototype.slice.call(new Set(off)).slice(0, 8),
        scrollH: sc.scrollHeight
      });
      } catch (err) { fatal = r.id + ": " + err.message; }
    });
    var docOver = document.documentElement.scrollWidth - window.innerWidth;
    var pre = document.getElementById("selftest");
    pre.hidden = false;
    pre.textContent = JSON.stringify({ fatal: fatal, docOverflow: docOver, errors: errs, screens: out }, null, 1);
    location.hash = "#/home";
    render("home");
  }
})();
