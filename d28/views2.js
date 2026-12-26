/* ============================================================
   d28 — الشاشات (2/2): الباقات، المدرسين، المدرس، تقدّمي،
   الإشعارات، الحساب، المتجر، الدفع، المساعد، البحث، الإعدادات
   ============================================================ */
window.VIEWS = window.VIEWS || {};

(function () {
  "use strict";

  function foot(c) {
    return '<footer class="footer-brand">' +
      '<img class="logo" src="logo.png" alt="الخطوة أكاديمي">' +
      '<span class="f1">AL-KHOTWA ACADEMY</span>' +
      '<span class="f2">' + c.D.academy.address + ' · ' + c.D.academy.hours + '</span>' +
      '</footer>';
  }

  /* ---------------- 09 · الباقات ---------------- */
  window.VIEWS.packages = function (arg, c) {
    var cards = c.D.packages.map(function (p) {
      var on = c.state.pkg === p.id;
      return '<button class="pkg' + (on ? " on" : "") + '" type="button" data-act="pkg" data-val="' + p.id + '" data-name="' + p.name + '">' +
        (p.best ? '<span class="badge">الأكثر اختيارًا</span>' : '') +
        '<span class="micro">' + p.period + '</span>' +
        '<span class="pname">' + p.name + '</span>' +
        '<span class="price tnum">' + p.price + '<em>ج.م</em></span>' +
        '<ul>' + p.features.map(function (f) {
          return '<li>' + c.ic("check") + '<span>' + f + '</span></li>';
        }).join("") + '</ul>' +
        '<span class="pkg-cta">' + (on ? "مختارة" : "اختار الباقة") + '</span>' +
        '</button>';
    }).join("");

    return '<section class="pad" style="padding-top:8px">' +
      '<h1 class="d2">الباقات</h1>' +
      '<p class="lead mt10">باقة واحدة تفتح كل الكورسات والكويزات — اختار المدة اللي تناسبك.</p>' +
      '<div class="stack mt18">' + cards + '</div>' +
      '<div class="pill-note mt18">' + c.ic("shield") + '<span>تقدر تلغي في أي وقت · استرداد كامل خلال 7 أيام</span></div>' +
      '<a class="btn btn-blue mt18" href="#/checkout">كمّل للدفع ' + c.ic("next") + '</a>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 10 · المدرسين ---------------- */
  window.VIEWS.teachers = function (arg, c) {
    var rows = c.D.teachers.map(function (t) {
      return '<a class="trow" href="#/teacher/' + t.id + '">' +
        '<span class="mono">' + t.initial + '</span>' +
        '<span class="tmain">' +
          '<span class="tname">' + t.name + '</span>' +
          '<span class="tsub">' + t.subject + ' · ' + t.years + ' سنة خبرة</span>' +
        '</span>' +
        '<span class="tend"><span class="trate tnum">' + t.rating + '</span>' + c.ic("next") + '</span>' +
        '</a>';
    }).join("");

    return '<section class="pad" style="padding-top:8px">' +
      '<div class="row-between"><h1 class="d2">المدرسين</h1>' +
      '<span class="micro tnum" dir="ltr">0' + c.D.teachers.length + ' TEACHERS</span></div>' +
      '<p class="lead mt10">كل مدرس في المنصة عدّى مراجعة المحتوى قبل ما أول درس ينزل.</p>' +
      '<div class="mt18">' + rows + '</div>' +
      '<a class="lrow mt24" href="#/account" style="border-top:1px solid var(--line)">' +
        '<span class="mono sm">' + c.ic("user") + '</span>' +
        '<span class="grow"><span class="t">انضم كمدرس</span>' +
        '<span class="s">ابعتلنا خبرتك، وفريق المحتوى بيتواصل معاك</span></span>' +
        '<span class="end">' + c.ic("next") + '</span></a>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 11 · صفحة المدرس ---------------- */
  window.VIEWS.teacher = function (id, c) {
    var t = c.tById(id);
    var mine = c.D.courses.filter(function (x) { return x.teacher === t.id; });
    var rows = mine.map(function (x, xi) {
      return '<a class="crow" href="#/course/' + x.id + '">' +
        '<span class="idx tnum">0' + (xi + 1) + '</span>' +
        '<span class="mid"><h3 class="title">' + x.title + '</h3>' +
        '<p class="meta"><span>' + x.tag + '</span><span class="sep"></span><span>' + x.hours + ' ساعة</span></p></span>' +
        '<span class="right"><span class="price tnum">' + x.price + ' <em>ج.م</em></span></span></a>';
    }).join("");

    return '<section class="pad" style="padding-top:12px">' +
      '<div class="t-hero">' +
        '<span class="mono lg">' + t.initial + '</span>' +
        '<h1 class="d2 mt18">' + t.name + '</h1>' +
        '<span class="micro mt10">' + t.title + '</span>' +
        (t.verified ? '<span class="verif mt10">' + c.ic("shield") + 'مدرس موثّق</span>' : '') +
      '</div>' +
      '<div class="kpis mt18">' +
        '<div class="kpi"><div class="v tnum">' + t.rating + '</div><span class="k">التقييم</span></div>' +
        '<div class="kpi"><div class="v tnum">' + t.students.toLocaleString("en-US") + '</div><span class="k">طالب</span></div>' +
        '<div class="kpi"><div class="v tnum">' + t.years + '<em>س</em></div><span class="k">خبرة</span></div>' +
      '</div>' +
      '<p class="lead mt18">' + t.bio + '</p>' +
      '<div class="sec">' +
        '<div class="sec-head"><h2 class="h-sec">كورساته</h2>' +
        '<span class="micro tnum">0' + mine.length + ' COURSES</span></div>' +
        rows +
      '</div>' +
      '<div class="stack mt18">' +
        '<button class="btn btn-blue" type="button" data-act="toast" data-msg="اتفضلت متابعة ' + t.short + '">تابع المدرس</button>' +
        '<a class="btn btn-ghost" href="#/teachers">كل المدرسين</a>' +
      '</div>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 12 · تقدّمي ---------------- */
  window.VIEWS.progress = function (arg, c) {
    var s = c.D.student;
    var max = 4;
    var chart = c.D.week.map(function (d) {
      var h = Math.max(6, Math.round((d.h / max) * 100));
      return '<div class="col"><div class="b' + (d.h < 1 ? " dim" : "") + '" style="height:' + h + '%"></div>' +
        '<span class="d">' + d.d + '</span></div>';
    }).join("");

    var rows = c.D.courses.map(function (x) {
      return '<div class="prow">' +
        '<div class="row-between"><span class="pname">' + x.title + '</span>' +
        '<span class="ppct tnum">' + x.progress + '%</span></div>' +
        '<div class="mt6">' + c.bar(x.progress) + '</div>' +
        '<span class="psub">' + Math.round(x.lessons * x.progress / 100) + ' من ' + x.lessons + ' درس</span>' +
        '</div>';
    }).join("");

    return '<section class="pad" style="padding-top:10px">' +
      '<div class="row-between"><span class="micro">OVERALL PROGRESS</span>' +
      '<span class="micro">WEEK 09</span></div>' +
      '<div class="mega tnum">' + s.overall + '<em>%</em></div>' +
      '<p class="lead mt10">ماشي بسرعة كويسة. لو كمّلت بمعدل 4 دروس في الأسبوع، هتخلص منهج الفيزياء قبل الامتحان بـ 3 أسابيع.</p>' +
      '<div class="sec-tight mt24"><div class="row-between"><span class="micro">THIS WEEK · HOURS</span>' +
      '<span class="micro tnum">15.4 H</span></div>' +
      '<div class="chart">' + chart + '</div></div>' +
      '<div class="sec"><div class="sec-head"><h2 class="h-sec">بالكورس</h2></div>' + rows + '</div>' +
      '<div class="sec"><div class="panel-dark streak">' +
        '<div class="row-between"><span class="micro">STREAK</span><span class="micro">BEST · 21</span></div>' +
        '<div class="streak-v tnum">' + s.streak + ' <em>يوم</em></div>' +
        '<p class="lead">12 يوم متواصل من غير ما تفوّت يوم. أعلى سلسلة ليك كانت 21 يوم.</p>' +
      '</div></div>' +
      '<div class="sec"><div class="row-between"><span class="micro">CERTIFICATE</span><span class="micro tnum" dir="ltr">68 / 100</span></div>' +
        '<p class="lead mt6">الشهادة بتفتح لما توصل 90% في كل كورس مشترك فيه.</p>' +
        '<div class="mt10">' + c.bar(68) + '</div></div>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 13 · الإشعارات ---------------- */
  window.VIEWS.notifications = function (arg, c) {
    var groups = c.D.notifications.map(function (g) {
      return '<div class="sec-tight">' +
        '<div class="row-between"><span class="micro">' + g.group + '</span>' +
        '<span class="micro tnum">' + g.items.length + '</span></div>' +
        g.items.map(function (n) {
          return '<div class="nrow' + (n.unread ? " unread" : "") + '">' +
            '<span class="pip"></span>' +
            '<div><p class="t">' + n.title + '</p><p class="b">' + n.body + '</p>' +
            '<span class="tm tnum">' + n.time + '</span></div></div>';
        }).join("") +
        '</div>';
    }).join("");

    return '<section class="pad" style="padding-top:8px">' +
      '<h1 class="d2">الإشعارات</h1>' +
      '<div class="row-between mt10"><span class="micro tnum">02 UNREAD</span>' +
      '<button class="btn-quiet" type="button" data-act="toast" data-msg="اتعلموا كمقروءين">تعليم الكل كمقروء</button></div>' +
      groups +
      foot(c) +
      '</section>';
  };

  /* ---------------- 14 · الحساب ---------------- */
  window.VIEWS.account = function (arg, c) {
    var s = c.D.student;
    var items = [
      { t: "الملف الشخصي", s: "الاسم، المرحلة، رقم الموبايل", i: "user", go: "#/account" },
      { t: "المحفوظات", s: "12 درس وملزمة", i: "bookmark", go: "#/courses" },
      { t: "طرق الدفع", s: "فيزا · 4241 · فودافون كاش", i: "card", go: "#/checkout" },
      { t: "الكوبونات", s: "كوپون واحد متاح", i: "target", go: "#/packages" },
      { t: "الدعم الفني", s: c.D.academy.support + " · واتساب", i: "chat", go: "#/assistant" },
      { t: "الإعدادات", s: "الإشعارات، حجم الخط، اللغة", i: "gear", go: "#/settings" }
    ];

    return '<section class="pad" style="padding-top:12px">' +
      '<div class="acc-head">' +
        '<span class="mono lg">' + s.initial + '</span>' +
        '<div class="acc-id"><h1 class="d2">' + s.name + '</h1>' +
        '<span class="micro mt6">' + s.stage + ' · CODE ' + s.code + '</span></div>' +
      '</div>' +
      '<div class="panel-dark wallet mt18">' +
        '<div class="row-between"><span class="micro">KHOTWA WALLET</span><span class="micro">AVAILABLE</span></div>' +
        '<div class="wallet-v tnum">' + s.wallet.toLocaleString("en-US") + ' <em>ج.م</em></div>' +
        '<div class="row-between mt14"><span class="micro">LAST TOP-UP · 500 EGP</span>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-act="toast" data-msg="شحن المحفظة (نموذج)">شحن</button></div>' +
      '</div>' +
      '<div class="sec-tight mt18">' + items.map(function (it) {
        return '<a class="lrow" href="' + it.go + '">' +
          '<span class="mono sm">' + c.ic(it.i) + '</span>' +
          '<span class="grow"><span class="t">' + it.t + '</span><span class="s">' + it.s + '</span></span>' +
          '<span class="end">' + c.ic("next") + '</span></a>';
      }).join("") + '</div>' +
      '<button class="btn btn-ghost mt18" type="button" data-act="go" data-val="#/start">تسجيل الخروج</button>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 15 · المتجر ---------------- */
  window.VIEWS.store = function (arg, c) {
    var feat = c.D.products[0];
    var rest = c.D.products.slice(1).map(function (p) {
      return '<div class="prow-line">' +
        '<div class="grow"><span class="t">' + p.name + '</span><span class="s">' + p.note + '</span></div>' +
        '<div class="price tnum">' + p.price + ' <em>ج.م</em></div>' +
        '<button class="add" type="button" data-act="add" data-val="' + p.id + '">أضف</button>' +
        '</div>';
    }).join("");

    return '<section class="pad" style="padding-top:8px">' +
      '<h1 class="d2">المتجر</h1>' +
      '<p class="lead mt10">كتب وملازم ومستلزمات الدراسة — توصيل من 3 لـ 5 أيام لكل المحافظات.</p>' +
      '<div class="panel-dark feat mt18">' +
        '<span class="micro">BESTSELLER</span>' +
        '<h3 class="feat-t">' + feat.name + '</h3>' +
        '<p class="lead feat-p">' + feat.note + ' · طبعة 2027</p>' +
        '<div class="row-between mt14"><span class="feat-price tnum">' + feat.price + ' <em>ج.م</em></span>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-act="add" data-val="' + feat.id + '">أضف للسلة</button></div>' +
      '</div>' +
      '<div class="sec-tight mt18">' + rest + '</div>' +
      '<a class="btn btn-blue mt18" href="#/checkout">إتمام الشراء</a>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 16 · الدفع ---------------- */
  window.VIEWS.checkout = function (arg, c) {
    var p = null;
    c.D.packages.forEach(function (x) { if (x.id === c.state.pkg) p = x; });
    if (!p) p = c.D.packages[1];
    var discount = 50;
    var total = p.price - discount;

    var methods = c.D.payments.map(function (m) {
      return '<button class="pay-row' + (c.state.method === m.id ? " on" : "") + '" type="button" data-act="method" data-val="' + m.id + '">' +
        '<span class="radio"></span>' +
        '<span class="grow"><span class="t">' + m.name + '</span><span class="s">' + m.note + '</span></span>' +
        '<span class="pl">' + m.latin + '</span></button>';
    }).join("");

    return '<section class="pad" style="padding-top:14px">' +
      '<span class="micro">CHECKOUT</span>' +
      '<h1 class="d2 mt10">إتمام<br>الشراء</h1>' +
      '<div class="order mt24">' +
        '<div class="o-line"><span>' + p.name + '</span><span class="tnum">' + p.price + ' ج.م</span></div>' +
        '<div class="o-line"><span>خصم كوبون KHOTWA50</span><span class="tnum blue">−' + discount + ' ج.م</span></div>' +
        '<div class="o-line"><span>رسوم إدارية</span><span class="tnum">0 ج.م</span></div>' +
      '</div>' +
      '<div class="total-row"><span class="total tnum">' + total + ' <em>ج.م</em></span>' +
      '<span class="micro">TOTAL</span></div>' +
      '<div class="sec"><div class="sec-head"><h2 class="h-sec">طريقة الدفع</h2></div>' +
      '<div class="pay-list">' + methods + '</div></div>' +
      '<button class="btn btn-blue mt18" type="button" data-act="pay">ادفع ' + total + ' ج.م</button>' +
      '<p class="pill-note mt14 center" style="justify-content:center">' + c.ic("lock") + '<span>الدفع مشفر · تقدر تلغي الاشتراك في أي وقت</span></p>' +
      '</section>';
  };

  /* ---------------- 17 · مساعد خطوة ---------------- */
  window.VIEWS.assistant = function (arg, c) {
    var bubbles = c.D.chat.map(function (m) {
      return '<div class="bubble ' + (m.from === "me" ? "me" : "bot") + '">' + m.text +
        '<span class="tm tnum">' + m.time + '</span></div>';
    }).join("");
    var chips = ["لخّص الدرس 7", "اعملي كويز", "إيه اللي فاضل النهاردة؟"];

    return '<section class="pad asst" style="padding-top:12px">' +
      '<div class="asst-head">' +
        '<span class="asst-ic">' + c.ic("spark") + '</span>' +
        '<div class="grow"><span class="t">مساعد خطوة</span><span class="s">شغال على محتوى كورساتك</span></div>' +
        '<span class="live"><i></i>متصل</span>' +
      '</div>' +
      '<div class="chat">' + bubbles + '</div>' +
      '<div class="chips mt14">' + chips.map(function (ch) {
        return '<button class="chip" type="button" data-act="toast" data-msg="' + ch + '">' + ch + '</button>';
      }).join("") + '</div>' +
      '<div class="composer">' +
        '<input id="asstInput" placeholder="اسأل عن أي درس..." aria-label="رسالة">' +
        '<button class="send" type="button" data-act="toast" data-msg="المساعد بيرد في النسخة النهائية" aria-label="إرسال">' + c.ic("send") + '</button>' +
      '</div>' +
      '<p class="pill-note mt14">' + c.ic("info") + '<span>المساعد بيجاوب من محتوى كورساتك بس.</span></p>' +
      '</section>';
  };

  /* ---------------- 18 · البحث ---------------- */
  window.VIEWS.search = function (arg, c) {
    return '<section class="pad" style="padding-top:14px">' +
      '<span class="micro">SEARCH</span>' +
      '<h1 class="d2 mt10">دوّر على<br>حاجة معيّنة</h1>' +
      '<div class="search-input mt18">' + c.ic("search") +
        '<input id="searchInput" value="' + c.esc(c.state.q) + '" placeholder="اسم كورس أو مدرس" aria-label="بحث">' +
      '</div>' +
      '<div class="chips mt14">' + ["فيزياء", "كيمياء", "Python", "كويز"].map(function (s) {
        return '<button class="chip" type="button" data-act="toast" data-msg="بيدور على: ' + s + '">' + s + '</button>';
      }).join("") + '</div>' +
      '<div id="searchResults" class="mt18">' + window.VIEWS.searchResults(c) + '</div>' +
      '</section>';
  };

  window.VIEWS.searchResults = function (c) {
    var q = (c.state.q || "").trim();
    var courses = c.D.courses.filter(function (x) {
      return !q || (x.title + " " + x.tag + " " + x.latin).toLowerCase().indexOf(q.toLowerCase()) > -1;
    });
    var teachers = c.D.teachers.filter(function (t) {
      return !q || (t.name + " " + t.subject).toLowerCase().indexOf(q.toLowerCase()) > -1;
    });

    var out = "";
    if (courses.length) {
      out += '<div class="row-between"><span class="micro">COURSES</span><span class="micro tnum">' + courses.length + '</span></div>' +
        courses.map(function (x, i) {
          return '<a class="crow" href="#/course/' + x.id + '">' +
            '<span class="idx tnum">' + (i + 1 < 10 ? "0" : "") + (i + 1) + '</span>' +
            '<span class="mid"><h3 class="title">' + x.title + '</h3>' +
            '<p class="meta"><span>' + x.tag + '</span><span class="sep"></span><span>' + x.lessons + ' درس</span></p></span>' +
            '<span class="right"><span class="price tnum">' + x.price + ' <em>ج.م</em></span></span></a>';
        }).join("");
    }
    if (teachers.length) {
      out += '<div class="row-between mt24"><span class="micro">TEACHERS</span><span class="micro tnum">' + teachers.length + '</span></div>' +
        teachers.map(function (t) {
          return '<a class="lrow" href="#/teacher/' + t.id + '">' +
            '<span class="mono sm">' + t.initial + '</span>' +
            '<span class="grow"><span class="t">' + t.name + '</span><span class="s">' + t.subject + '</span></span>' +
            '<span class="end">' + c.ic("next") + '</span></a>';
        }).join("");
    }
    if (!out) out = '<div class="empty"><span class="micro">NO RESULTS</span><p class="lead mt10">مفيش نتايج للبحث ده. جرّب اسم تاني أو شوف كل الكورسات.</p></div>';
    return out;
  };

  /* ---------------- 19 · الإعدادات ---------------- */
  window.VIEWS.settings = function (arg, c) {
    var tg = c.state.toggles;
    function toggleRow(key, title, sub) {
      return '<div class="lrow"><span class="grow"><span class="t">' + title + '</span>' +
        '<span class="s">' + sub + '</span></span>' +
        '<button class="sw' + (tg[key] ? " on" : "") + '" type="button" data-act="toggle" data-val="' + key +
        '" aria-label="' + title + '" aria-pressed="' + (tg[key] ? "true" : "false") + '"></button></div>';
    }
    var fss = [{ id: "s", l: "صغير" }, { id: "m", l: "عادي" }, { id: "l", l: "كبير" }];

    return '<section class="pad" style="padding-top:8px">' +
      '<h1 class="d2">الإعدادات</h1>' +
      '<div class="sec-tight mt18">' +
        '<div class="lrow"><span class="grow"><span class="t">حجم الخط</span>' +
        '<span class="s">بيأثر على نص الشاشات كلها</span></span>' +
        '<span class="seg">' + fss.map(function (f) {
          return '<button type="button" class="' + (c.state.fs === f.id ? "on" : "") + '" data-act="fs" data-val="' + f.id + '">' + f.l + '</button>';
        }).join("") + '</span></div>' +
        toggleRow("push", "إشعارات الكويزات", "تنبيه لما كويز جديد ينزل") +
        toggleRow("live", "الجلسات المباشرة", "تنبيه قبل الجلسة بـ 30 دقيقة") +
        toggleRow("mail", "رسائل الإيميل", "ملخص أسبوعي على إيميلك") +
        toggleRow("wifi", "تحميل على الواي فاي فقط", "عشان الباقة ماتخلصش") +
        toggleRow("auto", "تشغيل الدرس التالي تلقائيًا", "بعد ما الدرس يخلص") +
      '</div>' +
      '<div class="sec-tight mt18">' +
        '<a class="lrow" href="#/account"><span class="grow"><span class="t">اللغة</span>' +
        '<span class="s">العربية</span></span><span class="end"><span class="val">ع</span>' + c.ic("next") + '</span></a>' +
        '<a class="lrow" href="#/account"><span class="grow"><span class="t">عن المنصة</span>' +
        '<span class="s">الإصدار 2.4 · الخطوة أكاديمي</span></span><span class="end">' + c.ic("next") + '</span></a>' +
        '<a class="lrow" href="#/account"><span class="grow"><span class="t">الشروط والخصوصية</span>' +
        '<span class="s">آخر تحديث نوفمبر 2026</span></span><span class="end">' + c.ic("next") + '</span></a>' +
      '</div>' +
      '<button class="btn btn-ghost mt18" type="button" data-act="toast" data-msg="اتفتحت صفحة حذف الحساب">حذف الحساب</button>' +
      foot(c) +
      '</section>';
  };
})();
