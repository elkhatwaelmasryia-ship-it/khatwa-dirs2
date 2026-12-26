/* ============================================================
   الخطوة أكاديمي — d26 · الشاشات (2): المدرسين، ملف المدرس،
   تقدّمي، الإشعارات، الحساب، المحفظة، الدفع، المكتبة، الجدول،
   الإعدادات، تسجيل الدخول
   ============================================================ */
(function () {
  "use strict";
  var D = window.D26;
  var U = window.D26UI;
  var ic = U.ic, topbar = U.topbar, tabbar = U.tabbar, money = U.money,
      ring = U.ring, spark = U.spark, sect = U.sect, esc = U.esc, n = U.n;

  /* ---------------- 7. المدرسين ---------------- */
  function teachers() {
    var list = D.teachers.map(function (t) {
      return '<a class="teacher" href="#/teacher" data-cat="' + esc(t.subject) + '">' +
        '<div class="tavatar tavatar--' + esc(t.tint) + '"><span>' + esc(t.initial) + "</span></div>" +
        '<div class="tinfo">' +
          '<div class="tname">' + esc(t.name) +
            (t.verified ? '<span class="verified">' + ic("shield", 13) + "</span>" : "") +
          "</div>" +
          '<div class="tmeta">' + esc(t.title) + "</div>" +
          '<div class="tstats">' +
            '<span class="rating">' + ic("star", 11) + '<span class="num">' + t.rating.toFixed(1) + "</span></span>" +
            '<span class="num">' + n(t.students) + " طالب</span>" +
            '<span class="num">' + t.courses + " كورس</span>" +
          "</div>" +
        "</div>" +
        '<span class="chev">' + ic("forward", 16) + "</span>" +
      "</a>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ title: "المدرسين", sub: "5 مدرسين · 6 كورسات", search: true }) +
      '<div class="scroll scroll--pad">' +

      '<div class="search">' + ic("search", 16) +
        '<input type="search" placeholder="ابحث باسم المدرس أو المادة" aria-label="بحث">' +
      "</div>" +

      '<div class="chips" style="margin-top:12px">' +
        '<button class="chipbtn is-on" type="button" data-chip data-filter="all">الكل</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="الفيزياء">فيزياء</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="الكيمياء">كيمياء</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="الأحياء">أحياء</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="الرياضيات">رياضيات</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="البرمجة">برمجة</button>' +
      "</div>" +

      '<div class="statgrid" style="grid-template-columns:repeat(3,1fr);margin-top:14px">' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">مدرسين</div><div class="stat__value num" style="font-size:17px">5</div></div>' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">متوسط التقييم</div><div class="stat__value num" style="font-size:17px">4.7</div></div>' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">إجمالي الطلاب</div><div class="stat__value num" style="font-size:17px">7,740</div></div>' +
      "</div>" +

      '<div class="sect">' + sect("كل المدرسين", "", "") + list + "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("teachers") +
      "</div>"
    );
  }

  /* ---------------- 8. ملف المدرس ---------------- */
  function teacher() {
    var t = D.teachers[0];
    var courses = D.courses.filter(function (c) { return c.teacher === t.id; });

    return (
      '<div class="screen">' +
      topbar({ back: "teachers", title: "ملف المدرس", actions:
        '<button class="iconbtn" type="button" data-toast="اتفضل — تمت المتابعة">' + ic("plus", 16) + "</button>" }) +
      '<div class="scroll scroll--cta">' +

      '<div class="card card--dark" style="padding:18px">' +
        '<div class="row gap12">' +
          '<div class="tavatar tavatar--lg tavatar--graphite"><span>' + esc(t.initial) + "</span></div>" +
          "<div style=\"min-width:0\">" +
            '<div style="font-size:16px;font-weight:800;letter-spacing:-.02em;display:flex;align-items:center;gap:6px">' + esc(t.name) +
              '<span style="color:var(--coral)">' + ic("shield", 14) + "</span></div>" +
            '<div style="font-size:10.5px;color:rgba(255,255,255,.6);margin-top:2px">' + esc(t.title) + "</div>" +
            '<div style="font-size:9.5px;color:rgba(255,255,255,.45);margin-top:4px">' + t.years + " سنة خبرة · " + esc(t.subject) + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="hero__foot" style="margin-top:16px;padding-top:14px">' +
          '<div class="hero__stat"><b class="num">' + t.rating.toFixed(1) + '</b><span>التقييم</span></div>' +
          '<div class="hero__stat"><b class="num">' + n(t.students) + '</b><span>طالب</span></div>' +
          '<div class="hero__stat"><b class="num">' + t.courses + '</b><span>كورس</span></div>' +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("نبذة", "", "") +
        '<p style="font-size:11.5px;color:var(--muted);line-height:1.9">' + esc(t.bio) + "</p>" +
      "</div>" +

      '<div class="sect">' + sect("كورساته", "", (courses.length === 1 ? "كورس واحد" : courses.length + " كورسات") + " · 12,480 مشاهدة") +
        courses.map(U.courseCard).join("") +
      "</div>" +

      '<div class="sect">' + sect("تقييمات الطلاب", "", "") +
        '<div class="card card--flat">' +
          [["سارة ع.", "أحسن شرح للفيزياء سمعته، المسائل بقت سهلة بعد الدرس الثالث.", "5.0"],
           ["محمد ح.", "الملفات اللي مع كل درس بتوفر وقت مراجعة كبير.", "4.8"]].map(function (r) {
            return '<div style="padding:10px 0;border-bottom:1px solid var(--line-2)">' +
              '<div class="between"><span style="font-size:11px;font-weight:700">' + esc(r[0]) + "</span>" +
              '<span class="rating">' + ic("star", 11) + '<span class="num">' + r[2] + "</span></span></div>" +
              '<div style="font-size:10.5px;color:var(--muted);margin-top:3px;line-height:1.7">' + esc(r[1]) + "</div></div>";
          }).join("") +
        "</div>" +
      "</div>" +

      "</div>" +
      '<div class="cta">' +
        '<div class="cta__price"><b class="num">' + courses.length + '</b><span>' + (courses.length === 1 ? "كورس متاح" : "كورسات متاحة") + "</span></div>" +
        '<button class="btn btn--primary" type="button" data-go="courses">شوف كورساته</button>' +
      "</div>" +
      "</div>"
    );
  }

  /* ---------------- 9. تقدّمي ---------------- */
  function progress() {
    var subjects = D.subjects.map(function (s) {
      return '<div style="margin-bottom:11px">' +
        '<div class="between"><span style="font-size:11.5px;font-weight:600">' + esc(s.name) + "</span>" +
        '<span class="num" style="font-size:11.5px;font-weight:700;color:' + (s.value >= 80 ? "var(--ink)" : "var(--muted)") + '">' + s.value + "%</span></div>" +
        '<div class="progress"><i style="width:' + s.value + '%"></i></div></div>';
    }).join("");

    var max = Math.max.apply(null, D.quizScores.map(function (q) { return q.v; }));
    var bars = D.quizScores.map(function (q) {
      return '<div class="bars__col">' +
        '<span class="bars__val num">' + q.v + "</span>" +
        '<div class="bars__bar' + (q.v === max ? " is-top" : "") + '" style="height:' + q.v + '%"></div>' +
        '<span class="bars__label">' + esc(q.label) + "</span></div>";
    }).join("");

    var heat = "";
    var pattern = [4, 3, 0, 2, 4, 3, 1, 2, 4, 4, 0, 3, 2, 4, 1, 3, 4, 2, 4, 3, 0, 4, 2, 3, 4, 1, 2, 4, 3, 4, 2, 0, 3, 4, 4];
    for (var i = 0; i < 35; i++) {
      heat += '<i class="l' + pattern[i] + '"></i>';
    }

    return (
      '<div class="screen">' +
      topbar({ back: "home", title: "تقدّمي", sub: "الترم الأول · آخر تحديث النهاردة", actions:
        '<button class="iconbtn" type="button" data-toast="تم تصدير تقرير التقدم PDF">' + ic("download", 16) + "</button>" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="card card--dark hero">' +
        '<div class="hero__top">' +
          "<div>" +
            '<div class="hero__label">إنجاز العام الدراسي</div>' +
            '<div class="hero__value num">68<small>%</small></div>' +
            '<div class="hero__note">أعلى من متوسط دفعتك بـ 9%</div>' +
          "</div>" +
          ring(68, 92, 7, "112", "درس مكتمل") +
        "</div>" +
        '<div class="hero__foot">' +
          '<div class="hero__stat"><b class="num">86%</b><span>متوسط الدرجات</span></div>' +
          '<div class="hero__stat"><b class="num">42.5</b><span>ساعة مشاهدة</span></div>' +
          '<div class="hero__stat"><b class="num">17</b><span>يوم متتالي</span></div>' +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("الأداء في المواد", "", "نسبة إنجاز المنهج لكل مادة") +
        '<div class="card card--flat">' + subjects + "</div>" +
      "</div>" +

      '<div class="sect">' + sect("درجات الاختبارات", "", "آخر 6 اختبارات") +
        '<div class="card chartcard"><div class="bars">' + bars + "</div></div>" +
      "</div>" +

      '<div class="sect">' + sect("سلسلة المذاكرة", "", "آخر 5 أسابيع · 17 يوم متواصل") +
        '<div class="card card--flat">' +
          '<div class="heat">' + heat + "</div>" +
          '<div class="heat__legend"><span>أقل</span><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>أكثر</span></div>' +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("أوسمة", "", "3 من 12") +
        '<div class="row gap8">' +
          [["flame", "17 يوم", "سلسلة"], ["target", "90%", "اختبار كامل"], ["award", "Top 5%", "الدفعة"]].map(function (b) {
            return '<div class="card card--tight" style="flex:1;text-align:center;padding:12px 6px">' +
              '<span style="color:var(--coral);display:inline-flex">' + ic(b[0], 18) + "</span>" +
              '<div style="font-size:10.5px;font-weight:700;margin-top:5px">' + esc(b[1]) + "</div>" +
              '<div style="font-size:8.5px;color:var(--faint)">' + esc(b[2]) + "</div></div>";
          }).join("") +
        "</div>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("") +
      "</div>"
    );
  }

  /* ---------------- 10. الإشعارات ---------------- */
  function notifications() {
    var groups = [
      ["اليوم", D.notifications.slice(0, 3)],
      ["أمس", D.notifications.slice(3, 5)],
      ["أقدم", D.notifications.slice(5)]
    ];

    var html = groups.map(function (g) {
      return '<div class="sect" style="margin-top:14px">' +
        '<div class="between" style="margin-bottom:2px"><span class="eyebrow">' + g[0] + "</span>" +
        '<span class="stat__hint num">' + g[1].length + "</span></div>" +
        '<div class="card card--flat" style="padding:2px 14px">' +
        g[1].map(function (x) {
          var ico = x.type === "live" ? "video" : x.type === "quiz" ? "target" : x.type === "points" ? "sparkle" : x.type === "file" ? "file" : x.type === "pay" ? "card" : "bell";
          return '<div class="notif' + (x.unread ? "" : " notif--read") + '">' +
            '<div class="notif__icon' + (x.unread ? " notif__icon--coral" : "") + '">' + ic(ico, 16) + "</div>" +
            '<div class="notif__body">' +
              '<div class="notif__title">' + esc(x.title) + "</div>" +
              '<div class="notif__text">' + esc(x.body) + "</div>" +
              '<div class="notif__time">' + esc(x.time) + "</div>" +
            "</div>" +
            '<span class="notif__dot"></span>' +
          "</div>";
        }).join("") +
        "</div></div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "home", title: "الإشعارات", sub: "3 غير مقروءة", actions:
        '<button class="iconbtn" type="button" data-toast="تم تعليم الكل كمقروء">' + ic("check", 16) + "</button>" }) +
      '<div class="scroll scroll--pad">' +
      html +
      U.brandfoot() +
      "</div>" +
      tabbar("") +
      "</div>"
    );
  }

  /* ---------------- 11. الحساب ---------------- */
  function account() {
    var menu = [
      ["user", "بياناتي", "الاسم، المرحلة، رقم الموبايل", "settings"],
      ["card", "طرق الدفع", "فودافون كاش · فيزا · إنستاباي", "checkout"],
      ["layers", "اشتراكاتي", "باقة علمي علوم · حتى يونيو 2027", "packages"],
      ["wallet", "محفظة الخطوات", "1,240 نقطة", "wallet"],
      ["chart", "تقدّمي", "68% إنجاز العام", "progress"],
      ["file", "المكتبة", "6 ملفات · 2.1 GB", "library"],
      ["bell", "الإشعارات", "مفعّلة", "notifications"],
      ["sliders", "الإعدادات", "المظهر، اللغة، التنزيل", "settings"]
    ];

    var rows = menu.map(function (m) {
      return '<a class="rows__item" href="#/' + m[3] + '">' +
        '<span class="rows__icon">' + ic(m[0], 15) + "</span>" +
        '<span class="rows__body"><span class="rows__title">' + esc(m[1]) + "</span>" +
        '<span class="rows__sub">' + esc(m[2]) + "</span></span>" +
        '<span class="chev">' + ic("forward", 15) + "</span></a>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ title: "الحساب", actions:
        '<button class="iconbtn" type="button" data-go="settings" aria-label="الإعدادات">' + ic("sliders", 16) + "</button>" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="card" style="padding:16px">' +
        '<div class="profile">' +
          '<div class="profile__avatar">أ.م</div>' +
          '<div style="flex:1;min-width:0">' +
            '<div class="profile__name">' + esc(D.student.name) + "</div>" +
            '<div class="profile__sub">' + esc(D.student.stage) + " · " + esc(D.student.track) + "</div>" +
            '<div class="badge-row">' +
              '<span class="chip chip--coral" style="font-size:9px">طالب</span>' +
              '<span class="chip" style="font-size:9px">' + ic("flame", 11) + '17 يوم</span>' +
              '<span class="chip" style="font-size:9px">منذ سبتمبر 2026</span>' +
            "</div>" +
          "</div>" +
          '<button class="iconbtn" type="button" data-toast="تعديل البيانات">' + ic("sliders", 15) + "</button>" +
        "</div>" +
      "</div>" +

      '<div class="card card--dark" style="margin-top:12px;padding:15px">' +
        '<div class="between">' +
          "<div>" +
            '<div class="hero__label">محفظة الخطوة</div>' +
            '<div class="num" style="font-size:26px;font-weight:800;letter-spacing:-.04em;margin-top:6px">1,240 <span style="font-size:11px;font-weight:600;color:rgba(255,255,255,.55)">نقطة</span></div>' +
            '<div style="font-size:10px;color:rgba(255,255,255,.5);margin-top:3px">تساوي 124 ج.م خصم على أي باقة</div>' +
          "</div>" +
          '<button class="btn btn--sm" type="button" style="background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);color:#fff" data-go="wallet">التفاصيل</button>' +
        "</div>" +
        '<div class="progress progress--dark" style="margin-top:12px"><i style="width:91%"></i></div>' +
        '<div class="between" style="margin-top:6px"><span style="font-size:9px;color:rgba(255,255,255,.45)">باقي 125 نقطة لكورس مجاني</span>' +
        '<span class="num" style="font-size:9px;color:rgba(255,255,255,.45)">1,240 / 1,365</span></div>' +
      "</div>" +

      '<div class="sect">' + sect("حسابي", "", "") +
        '<div class="rows">' + rows + "</div>" +
      "</div>" +

      '<div class="sect">' +
        '<div class="rows">' +
          '<a class="rows__item" href="#/login" style="color:var(--coral-3)">' +
            '<span class="rows__icon rows__icon--coral">' + ic("logout", 15) + "</span>" +
            '<span class="rows__body"><span class="rows__title">تسجيل الخروج</span></span>' +
            '<span class="chev">' + ic("forward", 15) + "</span></a>" +
        "</div>" +
      "</div>" +

      '<p class="stat__hint" style="text-align:center;margin-top:16px">الخطوة أكاديمي · الإصدار ' + esc(D.academy.version) + "</p>" +
      U.brandfoot() +
      "</div>" +
      tabbar("account") +
      "</div>"
    );
  }

  /* ---------------- 12. محفظة الخطوات ---------------- */
  function wallet() {
    var rows = D.pointsHistory.map(function (p) {
      var plus = p.p.indexOf("+") === 0;
      return '<div class="rows__item">' +
        '<span class="rows__icon' + (plus ? "" : " rows__icon--coral") + '">' + ic(plus ? "plus" : "wallet", 15) + "</span>" +
        '<span class="rows__body"><span class="rows__title">' + esc(p.t) + "</span>" +
        '<span class="rows__sub">' + esc(p.d) + "</span></span>" +
        '<span class="num" dir="ltr" style="font-weight:700;font-size:12px;color:' + (plus ? "var(--ink)" : "var(--coral-3)") + '">' + esc(p.p) + "</span>" +
      "</div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "account", title: "محفظة الخطوات", sub: "نقاط المكافآت" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="card card--dark" style="padding:18px">' +
        '<div class="between">' +
          "<div>" +
            '<div class="hero__label">رصيد النقاط</div>' +
            '<div class="num" style="font-size:40px;font-weight:800;letter-spacing:-.045em;margin-top:8px;line-height:1">1,240</div>' +
            '<div style="font-size:10.5px;color:rgba(255,255,255,.55);margin-top:6px"><span class="ltr">+85</span> نقطة هذا الأسبوع</div>' +
          "</div>" +
          '<div style="text-align:left">' +
            '<div style="font-size:9px;color:rgba(255,255,255,.45)">قيمتها</div>' +
            '<div class="num" style="font-size:18px;font-weight:800">124 <span style="font-size:9px;font-weight:600;color:rgba(255,255,255,.5)">ج.م</span></div>' +
          "</div>" +
        "</div>" +
        '<div class="progress progress--dark" style="margin-top:16px"><i style="width:91%"></i></div>' +
        '<div class="between" style="margin-top:7px">' +
          '<span style="font-size:9.5px;color:rgba(255,255,255,.5)">باقي 125 نقطة لكورس مجاني</span>' +
          '<span class="num" style="font-size:9.5px;color:rgba(255,255,255,.5)">365 نقطة</span>' +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("إزاي تكسب نقاط", "", "") +
        '<div class="rows">' +
          [["درس مكتمل", "<span class=\"ltr\">+2</span> نقطة", "book"], ["فيديو بمشاهدة 90%", "<span class=\"ltr\">+2</span> نقطة", "video"], ["اختبار بدرجة 90%+", "<span class=\"ltr\">+5</span> نقاط", "target"], ["سلسلة 7 أيام", "<span class=\"ltr\">+15</span> نقطة", "flame"]].map(function (r) {
            return '<div class="rows__item"><span class="rows__icon">' + ic(r[2], 15) + "</span>" +
              '<span class="rows__body"><span class="rows__title">' + esc(r[0]) + "</span></span>" +
              '<span class="rows__end" style="color:var(--ink);font-weight:700">' + r[1] + "</span></div>";
          }).join("") +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("سجل النقاط", "", "آخر 5 حركات") +
        '<div class="rows">' + rows + "</div>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("") +
      "</div>"
    );
  }

  /* ---------------- 13. الدفع ---------------- */
  function checkout() {
    var methods = D.payments.map(function (p) {
      return '<button class="method' + (p.active ? " is-on" : "") + '" type="button" data-method>' +
        '<span class="method__badge">' + esc(p.badge) + "</span>" +
        '<span class="method__body"><span class="method__name">' + esc(p.name) + "</span>" +
        '<span class="method__note">' + esc(p.note) + "</span></span>" +
        '<span class="radio"></span></button>';
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "packages", title: "إتمام الدفع", sub: "باقة علمي علوم" }) +
      '<div class="scroll scroll--cta">' +

      '<div class="card" style="padding:14px">' +
        '<div class="between">' +
          '<div class="row gap10">' +
            '<div class="resume__thumb" style="width:46px;height:46px;flex:0 0 46px;border-radius:12px;font-size:11px">باقة</div>' +
            "<div><div style=\"font-size:12px;font-weight:700\">باقة علمي علوم</div>" +
            '<div class="stat__hint">3 كورسات · 68 درس · 38 ساعة</div></div>' +
          "</div>" +
          '<span class="chip chip--coral" style="font-size:9px">وفّر 80</span>' +
        "</div>" +
        '<div class="hair" style="margin:12px 0"></div>' +
        '<div class="summary-row"><span>إجمالي الكورسات</span><b class="num">700 ج.م</b></div>' +
        '<div class="summary-row"><span>خصم الباقة</span><b class="num" style="color:var(--coral-3)">− 80 ج.م</b></div>' +
        '<div class="summary-row"><span>ضريبة القيمة المضافة</span><b>مشمولة</b></div>' +
        '<div class="summary-total"><span>المستحق</span><b class="num">620 <span style="font-size:10px;font-weight:600">ج.م</span></b></div>' +
      "</div>" +

      '<div class="sect">' + sect("طريقة الدفع", "", "اختر الطريقة المناسبة") + methods + "</div>" +

      '<div class="row gap8" style="color:var(--faint);font-size:9.5px;margin-top:2px">' +
        ic("shield", 13) + "<span>الدفع مشفّر ومحمي · تقدر تلغي خلال 14 يوم</span>" +
      "</div>" +

      "</div>" +
      '<div class="cta">' +
        '<div class="cta__price"><b class="num">620 <span style="font-size:10px;font-weight:600">ج.م</span></b><span>فودافون كاش</span></div>' +
        '<button class="btn btn--primary" type="button" data-toast="تم تأكيد الدفع — الباقة اتفعّلت">ادفع الآن</button>' +
      "</div>" +
      "</div>"
    );
  }

  /* ---------------- 14. المكتبة ---------------- */
  function library() {
    var files = D.files.map(function (f) {
      var cls = f.type === "PDF" ? "file__type--pdf" : f.type === "PY" ? "file__type--py" : "";
      return '<div class="file">' +
        '<span class="file__type ' + cls + '">' + esc(f.type) + "</span>" +
        '<div style="flex:1;min-width:0">' +
          '<div class="file__name">' + esc(f.name) + "</div>" +
          '<div class="file__meta">' + esc(f.size) + " · " + esc(f.course) + " · " + esc(f.date) + "</div>" +
        "</div>" +
        '<button class="iconbtn" type="button" data-toast="بدأ التنزيل" aria-label="تنزيل">' + ic("download", 16) + "</button>" +
      "</div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "account", title: "المكتبة", sub: "6 ملفات · 2.1 GB", actions:
        '<button class="iconbtn" type="button" data-toast="تم فتح الفلاتر">' + ic("sliders", 16) + "</button>" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="segment">' +
        '<button type="button" data-seg class="is-on">المرفقات</button>' +
        '<button type="button" data-seg>التنزيلات</button>' +
        '<button type="button" data-seg>الملاحظات</button>' +
      "</div>" +

      '<div class="search" style="margin-top:12px">' + ic("search", 16) +
        '<input type="search" placeholder="ابحث في الملفات" aria-label="بحث في الملفات">' +
      "</div>" +

      '<div class="card card--dark" style="margin-top:12px;padding:14px">' +
        '<div class="between"><span style="font-size:11px;color:rgba(255,255,255,.65)">مساحة التنزيلات</span>' +
        '<span class="num" style="font-size:11px;font-weight:700">2.1 / 5 GB</span></div>' +
        '<div class="progress progress--dark"><i style="width:42%"></i></div>' +
        '<div style="font-size:9.5px;color:rgba(255,255,255,.45);margin-top:7px">6 ملفات متاحة أوفلاين</div>' +
      "</div>" +

      '<div class="sect">' + sect("كل الملفات", "", "مرتبة بالأحدث") + files + "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("") +
      "</div>"
    );
  }

  /* ---------------- 15. الجدول ---------------- */
  function schedule() {
    var days = [["س", 26], ["ح", 27], ["ن", 28], ["ث", 29], ["ر", 30], ["خ", 31], ["ج", 1]];
    var strip = days.map(function (d, i) {
      return '<div class="day' + (i === 0 ? " is-on" : "") + '"><span>' + d[0] + '</span><b class="num">' + d[1] + "</b></div>";
    }).join("");

    var sessions = D.sessions.map(function (s) {
      return '<div class="session' + (s.live ? " session--live" : "") + '">' +
        '<div class="session__time"><b class="num">' + esc(s.time) + "</b><span>" + esc(s.day) + "</span></div>" +
        '<div class="session__body">' +
          '<div class="session__title">' + (s.live ? '<span class="live-dot"></span>' : "") + esc(s.title) + "</div>" +
          '<div class="session__meta">' + esc(s.teacher) + " · " + esc(s.duration) + "</div>" +
        "</div>" +
        '<button class="btn btn--sm ' + (s.live ? "btn--primary" : "btn--ghost") + '" type="button" data-toast="' + (s.live ? "هتدخل الحصة المباشرة" : "تم التذكير") + '">' + (s.live ? "دخول" : "تذكير") + "</button>" +
      "</div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "home", title: "الجدول", sub: "ديسمبر 2026", actions:
        '<button class="iconbtn" type="button" data-toast="تمت الإضافة للتقويم">' + ic("plus", 16) + "</button>" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="week">' + strip + "</div>" +

      '<div class="statgrid" style="grid-template-columns:repeat(3,1fr);margin-top:12px">' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">حصص الأسبوع</div><div class="stat__value num" style="font-size:17px">4</div></div>' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">إجمالي الوقت</div><div class="stat__value num" style="font-size:17px">6<small>ساعات</small></div></div>' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">مباشر النهاردة</div><div class="stat__value num" style="font-size:17px;color:var(--coral-3)">1</div></div>' +
      "</div>" +

      '<div class="sect">' + sect("النهاردة · السبت 26 ديسمبر", "", "حصتان · 2.5 ساعة") + sessions + "</div>" +

      '<div class="card card--flat">' +
        '<div class="row gap10">' +
          '<span class="rows__icon rows__icon--coral">' + ic("bell", 15) + "</span>" +
          '<div style="flex:1"><div style="font-size:11.5px;font-weight:600">تنبيه قبل الحصة بـ 15 دقيقة</div>' +
          '<div class="stat__hint">بيوصل إشعار على الموبايل</div></div>' +
          '<span class="switch is-on" data-switch></span>' +
        "</div>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("") +
      "</div>"
    );
  }

  /* ---------------- 16. الإعدادات ---------------- */
  function settings() {
    var swatchColors = ["#FF5B3D", "#0F1317", "#1F4FD8", "#3D6E8C", "#7A3CC8", "#5A6672"];

    return (
      '<div class="screen">' +
      topbar({ back: "account", title: "الإعدادات" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="setgroup"><span class="eyebrow">المظهر</span>' +
        '<div class="rows" style="margin-top:7px">' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">الوضع الليلي</div>' +
            '<div class="setrow__sub">بيتبع إعداد الموبايل تلقائيًا</div></div>' +
            '<span class="switch" data-switch></span></div>' +
          '<div class="setrow" style="display:block">' +
            '<div class="setrow__title">لون الأكسنت</div>' +
            '<div class="setrow__sub" style="margin-bottom:8px">بيتغير في كل الشاشات</div>' +
            '<div class="swatches">' +
              swatchColors.map(function (c, i) {
                return '<button class="swatch' + (i === 0 ? " is-on" : "") + '" type="button" style="background:' + c + '" aria-label="لون"></button>';
              }).join("") +
            "</div>" +
          "</div>" +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">حجم الخط</div></div>' +
            '<div class="segment" style="width:132px">' +
              '<button type="button" data-seg>ص</button>' +
              '<button type="button" data-seg class="is-on">ص</button>' +
              '<button type="button" data-seg style="font-size:13px">ص</button>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>" +

      '<div class="setgroup"><span class="eyebrow">الإشعارات</span>' +
        '<div class="rows" style="margin-top:7px">' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">إشعارات الحصص</div>' +
            '<div class="setrow__sub">قبل الحصة بـ 15 دقيقة</div></div><span class="switch is-on" data-switch></span></div>' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">الدرجات والاختبارات</div></div><span class="switch is-on" data-switch></span></div>' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">عروض وباقات</div>' +
            '<div class="setrow__sub">مرة واحدة في الأسبوع كحد أقصى</div></div><span class="switch" data-switch></span></div>' +
        "</div>" +
      "</div>" +

      '<div class="setgroup"><span class="eyebrow">التشغيل</span>' +
        '<div class="rows" style="margin-top:7px">' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">تنزيل على الواي فاي فقط</div></div><span class="switch is-on" data-switch></span></div>' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">جودة الفيديو</div>' +
            '<div class="setrow__sub">تلقائي حسب الشبكة</div></div><span class="rows__end" style="color:var(--ink);font-weight:600">1080p</span></div>' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">اللغة</div></div><span class="rows__end" style="color:var(--ink);font-weight:600">العربية</span></div>' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">الأرقام</div></div><span class="rows__end" style="color:var(--ink);font-weight:600">1 2 3</span></div>' +
        "</div>" +
      "</div>" +

      '<div class="setgroup"><span class="eyebrow">عن التطبيق</span>' +
        '<div class="rows" style="margin-top:7px">' +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">الإصدار</div></div><span class="rows__end num">' + esc(D.academy.version) + "</span></div>" +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">الشروط والأحكام</div></div><span class="chev">' + ic("forward", 15) + "</span></div>" +
          '<div class="setrow"><div class="setrow__body"><div class="setrow__title">الدعم</div>' +
            '<div class="setrow__sub">من ٩ ص لـ ٧ م · السبت للخميس</div></div><span class="chev">' + ic("forward", 15) + "</span></div>" +
        "</div>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("") +
      "</div>"
    );
  }

  /* ---------------- 17. تسجيل الدخول ---------------- */
  function login() {
    return (
      '<div class="screen">' +
      '<div class="login">' +
        '<div class="login__logo"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
        '<div class="login__title">أهلًا بيك تاني</div>' +
        '<div class="login__sub">ادخل بحسابك وكمّل من الدرس اللي وقفت عنده. تقدمك محفوظ على كل الأجهزة.</div>' +

        '<div class="field"><label for="phone">رقم الموبايل</label>' +
          '<div class="field__box">' + ic("user", 16) +
            '<input id="phone" type="tel" inputmode="tel" value="0100 123 4567" aria-label="رقم الموبايل">' +
          "</div>" +
        "</div>" +

        '<div class="field"><label for="pass">كلمة المرور</label>' +
          '<div class="field__box">' + ic("lock", 16) +
            '<input id="pass" type="password" value="khatwa2026" aria-label="كلمة المرور">' +
            '<button type="button" aria-label="إظهار كلمة المرور" style="color:rgba(255,255,255,.5)">' + ic("eye", 16) + "</button>" +
          "</div>" +
        "</div>" +

        '<div class="between" style="margin-top:12px">' +
          '<span style="font-size:10.5px;color:rgba(255,255,255,.45)">حفظ الدخول</span>' +
          '<span class="switch is-on" data-switch></span>' +
        "</div>" +

        '<button class="btn btn--primary btn--block" type="button" data-go="home" style="margin-top:16px">دخول</button>' +

        '<div class="between" style="margin-top:12px">' +
          '<a href="#/login" style="font-size:10.5px;color:rgba(255,255,255,.55)">نسيت كلمة المرور؟</a>' +
          '<span style="font-size:10.5px;color:rgba(255,255,255,.32)">إصدار ' + esc(D.academy.version) + "</span>" +
        "</div>" +

        '<div class="login__alt">أو</div>' +

        '<div class="login__social">' +
          '<button type="button" data-toast="تسجيل الدخول بجوجل">' + ic("google", 16) + " Google</button>" +
          '<button type="button" data-toast="تسجيل الدخول بآبل">' + ic("apple", 16) + " Apple</button>" +
        "</div>" +

        '<div class="login__foot">جديد هنا؟ <b>اعمل حساب</b> في دقيقة</div>' +
      "</div>" +
      "</div>"
    );
  }

  U.register([
    { id: "teachers", name: "المدرسين", render: teachers },
    { id: "teacher", name: "ملف المدرس", render: teacher },
    { id: "progress", name: "تقدّمي", render: progress },
    { id: "notifications", name: "الإشعارات", render: notifications },
    { id: "account", name: "الحساب", render: account },
    { id: "wallet", name: "محفظة الخطوات", render: wallet },
    { id: "checkout", name: "الدفع", render: checkout },
    { id: "library", name: "المكتبة", render: library },
    { id: "schedule", name: "الجدول", render: schedule },
    { id: "settings", name: "الإعدادات", render: settings },
    { id: "login", name: "تسجيل الدخول", render: login }
  ]);

  window.D26BOOT();
})();
