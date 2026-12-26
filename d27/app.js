/* الخطوة أكاديمي — d27 · باوهاوس هندسي */
(function () {
  "use strict";

  const D = window.DATA;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));

  /* ---------------- icons ---------------- */
  const P = {
    home: '<path d="M4 11.4 12 4l8 7.4V20h-5v-6h-6v6H4z"/>',
    grid: '<rect x="4" y="4" width="6.6" height="6.6"/><rect x="13.4" y="4" width="6.6" height="6.6"/><rect x="4" y="13.4" width="6.6" height="6.6"/><rect x="13.4" y="13.4" width="6.6" height="6.6"/>',
    chart: '<path d="M4 20V13M10 20V7M16 20v-4M22 20H2"/><rect x="3" y="4" width="4" height="3"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c0-4.1 3.3-6.6 7.5-6.6s7.5 2.5 7.5 6.6"/>',
    bell: '<path d="M6.2 9.2a5.8 5.8 0 0 1 11.6 0c0 4.6 1.7 5.6 1.7 5.6H4.5s1.7-1 1.7-5.6z"/><path d="M10 18.4a2 2 0 0 0 4 0"/>',
    back: '<path d="M9 5.5 15.5 12 9 18.5"/>',
    chev: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    chevD: '<path d="M5.5 9.5 12 16l6.5-6.5"/>',
    play: '<path d="M8 4.8 19 12 8 19.2z" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5.2" y="10.2" width="13.6" height="9.6"/><path d="M8.4 10.2V7.4a3.6 3.6 0 0 1 7.2 0v2.8"/>',
    check: '<path d="M4.5 12.2 9.6 17.3 19.6 6.6"/>',
    star: '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.6l6.1-.8z" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.8V12l3 1.9"/>',
    book: '<path d="M4 5.2h5.6a2.4 2.4 0 0 1 2.4 2.4V20a2.4 2.4 0 0 0-2.4-2.4H4z"/><path d="M20 5.2h-5.6a2.4 2.4 0 0 0-2.4 2.4V20a2.4 2.4 0 0 1 2.4-2.4H20z"/>',
    download: '<path d="M12 4v11M7.2 10.6 12 15.4l4.8-4.8M4.5 20h15"/>',
    search: '<circle cx="11" cy="11" r="6.2"/><path d="M19.8 19.8 15.6 15.6"/>',
    share: '<path d="M12 3.6v11.2M8.2 7.4 12 3.6l3.8 3.8M5 14.2V20h14v-5.8"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.6v2.8M12 18.6v2.8M2.6 12h2.8M18.6 12h2.8M5.4 5.4l2 2M16.6 16.6l2 2M18.6 5.4l-2 2M7.4 16.6l-2 2"/>',
    card: '<rect x="3" y="5.4" width="18" height="13.2"/><path d="M3 10h18"/>',
    help: '<circle cx="12" cy="12" r="8.2"/><path d="M9.4 9.6a2.6 2.6 0 1 1 3.7 2.4c-.7.3-1.1.9-1.1 1.7"/><circle cx="12" cy="16.9" r=".9" fill="currentColor" stroke="none"/>',
    logout: '<path d="M14 4.4H5.6V19.6H14M17.6 8 21.6 12l-4 4M21.4 12H10"/>',
    send: '<path d="M4 12 20.4 4l-6 16-3.2-6z"/>',
    spark: '<path d="M12 3.2 13.9 9 19.6 10.9 13.9 12.8 12 18.6 10.1 12.8 4.4 10.9 10.1 9z"/>',
    video: '<rect x="3" y="6" width="12" height="12"/><path d="M15 11.2 21 7.6v8.8l-6-3.6z"/>',
    doc: '<path d="M6.4 3.4h7.2l4 4V20.6H6.4z"/><path d="M13.6 3.4v4h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    timer: '<circle cx="12" cy="13.2" r="6.8"/><path d="M12 10v3.2l2.2 2M9.4 3.2h5.2"/>',
    wallet: '<rect x="3" y="6.4" width="18" height="12"/><path d="M3 10.4h18M16.4 15.2h2"/>',
    flame: '<path d="M12 3.6c3.4 3.6 5.4 6.2 5.4 9.2a5.4 5.4 0 0 1-10.8 0c0-1.6.8-3.2 2-4.8.6 1.2 1.4 1.8 2.2 1.8 1 0 1.6-.8 1.2-2.2z"/>',
    shield: '<path d="M12 3.2 19 6v6.2c0 4.2-3 6.8-7 8.6-4-1.8-7-4.4-7-8.6V6z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/>',
    arrow: '<path d="M20 12H4M10 6l-6 6 6 6"/>'
  };
  function ico(n, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">' + (P[n] || '') + '</svg>';
  }

  /* ---------------- helpers ---------------- */
  const COLORS = { blue: "#1B4BE0", red: "#E23A2C", yellow: "#F6B700", ink: "#0E0E11" };
  const SUBJ = { physics: "blue", chemistry: "red", biology: "yellow", code: "ink" };
  const money = (n) => Number(n).toLocaleString("en-US");
  const byId = (arr, id) => arr.filter((x) => x.id === id)[0];

  function cover(subject, v) {
    const c = COLORS[SUBJ[subject] || "blue"];
    const head = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
    if (v === 2) {
      return head + '<rect width="320" height="180" fill="#F2F1EC"/><rect width="320" height="7" fill="#0E0E11"/>' +
        '<circle cx="84" cy="98" r="62" fill="' + c + '"/>' +
        '<path d="M320 180V58L196 180z" fill="#0E0E11"/>' +
        '<rect x="176" y="26" width="28" height="28" fill="#F6B700"/>' +
        '<circle cx="238" cy="62" r="15" fill="none" stroke="#0E0E11" stroke-width="4"/></svg>';
    }
    if (v === 3) {
      return head + '<rect width="320" height="180" fill="' + c + '"/>' +
        '<circle cx="250" cy="50" r="54" fill="none" stroke="#0E0E11" stroke-width="10"/>' +
        '<path d="M62 0v64H0z" fill="#E23A2C"/>' +
        '<rect x="0" y="116" width="150" height="12" fill="#FFFFFF"/>' +
        '<rect x="0" y="138" width="104" height="12" fill="#FFFFFF"/>' +
        '<rect x="0" y="160" width="150" height="12" fill="#FFFFFF"/></svg>';
    }
    if (v === 4) {
      return head + '<rect width="320" height="180" fill="#0E0E11"/>' +
        '<circle cx="0" cy="180" r="122" fill="none" stroke="' + c + '" stroke-width="16"/>' +
        '<circle cx="0" cy="180" r="86" fill="none" stroke="#F6B700" stroke-width="9"/>' +
        '<path d="M252 26 320 94h-68z" fill="#E23A2C"/>' +
        '<rect x="196" y="124" width="62" height="8" fill="#FFFFFF"/></svg>';
    }
    return head + '<rect width="320" height="180" fill="' + c + '"/>' +
      '<circle cx="266" cy="26" r="72" fill="#FFFFFF" opacity=".94"/>' +
      '<rect x="0" y="132" width="126" height="16" fill="#F6B700"/>' +
      '<path d="M0 180V96a84 84 0 0 1 84 84z" fill="#0E0E11"/>' +
      '<rect x="196" y="98" width="32" height="32" fill="#0E0E11"/>' +
      '<path d="M120 0v180" stroke="#FFFFFF" stroke-width="2" opacity=".38"/></svg>';
  }

  function tava(t, cls) {
    const c = COLORS[t.color] || COLORS.blue;
    return '<span class="tava ' + (cls || '') + '" style="background:' + c + '">' +
      '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="25" r="11.5" fill="#fff" opacity=".95"/>' +
      '<path d="M6 64c0-13.6 11.6-21.5 26-21.5S58 50.4 58 64z" fill="#fff" opacity=".95"/></svg></span>';
  }

  function priceHTML(c) {
    return '<div class="price"><b>' + money(c.price) + '</b><small>ج.م</small>' + (c.old ? '<s>' + money(c.old) + '</s>' : '') + '</div>';
  }

  function courseCard(c) {
    const t = byId(D.teachers, c.teacher);
    return '<a class="cc" href="#/course/' + c.id + '">' +
      '<div class="cv">' + cover(c.subject, c.cover) + '<span class="tag">' + c.tag + '</span></div>' +
      '<div class="body"><h3>' + c.title + '</h3>' +
      '<div class="t">' + t.name + '</div>' +
      '<div class="foot">' + priceHTML(c) +
      '<span class="rate">' + ico("star") + c.rating.toFixed(1) + '</span></div></div></a>';
  }

  function courseRow(c) {
    const t = byId(D.teachers, c.teacher);
    return '<a class="crow" href="#/course/' + c.id + '" data-s="' + c.subject + '">' +
      '<div class="cv">' + cover(c.subject, c.cover) + '</div>' +
      '<div class="info"><h3>' + c.title + '</h3><div class="t">' + t.name + '</div>' +
      '<div class="meta"><span>' + c.lessons + ' درس</span><i></i><span>' + c.hours + ' ساعة</span><i></i><span>' + c.level + '</span></div>' +
      '<div class="foot">' + priceHTML(c) + '<span class="rate">' + ico("star") + c.rating.toFixed(1) + '</span></div></div></a>';
  }

  function footer() {
    return '<footer class="ftr"><hr class="rule-3" style="margin-bottom:14px">' +
      '<div class="ftr-links"><a href="#/packages">الباقات</a><a href="#/teachers">المدرسين</a><a href="#/library">المكتبة</a><a href="#/assistant">الدعم</a></div>' +
      '<p class="ftr-copy">© 2026 الخطوة أكاديمي — كل الحقوق محفوظة</p>' +
      '<img class="ftr-logo" src="logo.png" alt="الخطوة أكاديمي">' +
      '</footer>';
  }

  const V = {};

  /* ================= HOME ================= */
  V.home = function () {
    const best = D.courses.filter((c) => c.best).concat(D.courses.filter((c) => !c.best)).slice(0, 4);
    const pk = D.packages.slice(0, 2);
    const html =
      '<section class="hero">' +
        '<span class="sh sh-c"></span><span class="sh sh-t"></span><span class="sh sh-b"></span><span class="sh sh-s"></span>' +
        '<span class="kicker"><i class="sq sq--y"></i>' + D.academy.term + '</span>' +
        '<h1>خطوتك الجاية<br><span class="hl">تبدأ من هنا.</span></h1>' +
        '<p>كورسات الثانوية والبرمجة مع مدرسين معتمدين، ومراجعة على كل فصل قبل الامتحان.</p>' +
        '<div class="hero-cta"><a class="btn btn--yellow" href="#/courses"><span>اختار كورسك</span></a>' +
        '<a class="btn btn--line" href="#/packages"><span>الباقات</span></a></div>' +
      '</section>' +
      '<a class="cont card" href="#/lesson">' +
        '<div class="cont-head"><span class="kicker"><i class="sq sq--b"></i>كمّل من حيث وقفت</span><span class="pill pill--blue">الفيزياء</span></div>' +
        '<div class="cont-title">الدرس 12 — التيار الكهربي وقانون أوم</div>' +
        '<div class="bar"><i style="width:27%"></i></div>' +
        '<div class="cont-foot"><span>3:40 من 14:20</span><span class="cont-go">يكمّل ' + ico("chev") + '</span></div>' +
      '</a>' +
      '<div class="stats">' +
        '<div class="stat"><b>68%</b><span>نسبة الإنجاز</span></div>' +
        '<div class="stat"><b>1,240</b><span>خطوة</span></div>' +
        '<div class="stat"><b>9 أيام</b><span>متواصلة</span></div>' +
      '</div>' +
      '<div class="pad">' +
        '<div class="sec"><h2>الأكثر اختيارًا</h2><a class="more" href="#/courses">كل الكورسات</a></div>' +
        '<div class="grid2">' + best.map(courseCard).join("") + '</div>' +
        '<div class="sec"><h2>الباقات</h2><a class="more" href="#/packages">كل الباقات</a></div>' +
      '</div>' +
      '<div class="prow">' + pk.map(function (p) {
        return '<a class="pcard ' + (p.featured ? 'card--dark pcard--dark' : '') + '" href="#/packages" style="' + (p.featured ? '' : 'background:linear-gradient(165deg,#fff,#F6F5EF)') + '">' +
          '<span class="pill ' + (p.featured ? 'pill--y' : '') + '">' + p.tag + '</span>' +
          '<div class="pn">' + p.name + '</div>' +
          '<div class="pc">' + p.courses.join(" + ") + ' · ' + p.lessons + ' درس</div>' +
          '<div class="pp"><b>' + money(p.price) + '</b><span>ج.م</span><s>' + money(p.old) + '</s></div></a>';
      }).join("") + '</div>' +
      '<div class="pad">' +
        '<div class="sec"><h2>المدرسين</h2><a class="more" href="#/teachers">كل المدرسين</a></div>' +
      '</div>' +
      '<div class="row-scroll">' + D.teachers.map(function (t) {
        return '<a class="tcard" href="#/teacher/' + t.id + '">' + tava(t) + '<b>' + t.name + '</b><span>' + t.title.split("—")[0].trim() + '</span></a>';
      }).join("") + '</div>' +
      '<div class="pad">' +
        '<div class="sec"><h2>المكتبة</h2><a class="more" href="#/library">كل المذكرات</a></div>' +
        '<div class="bstrip">' + D.booklets.slice(0, 2).map(function (b, bi) {
          return '<a class="bmini" href="#/library"><span class="bc">' + cover(b.subject, (bi % 4) + 1) + '</span>' +
            '<span><b>' + b.title + '</b><span>' + b.pages + ' ورقة · ' + b.price + ' ج.م</span></span></a>';
        }).join("") + '</div>' +
      '</div>' +
      footer();
    return { html: html, tab: "home" };
  };

  /* ================= COURSES ================= */
  V.courses = function () {
    const html =
      '<div class="pad" style="padding-top:14px">' +
        '<div class="search">' + ico("search") + '<input type="search" placeholder="دوّر على كورس أو مدرس" aria-label="بحث"></div>' +
      '</div>' +
      '<div class="chips" style="margin-top:12px">' +
        '<button class="chip" aria-pressed="true" data-f="all">الكل</button>' +
        '<button class="chip" aria-pressed="false" data-f="physics">فيزياء</button>' +
        '<button class="chip" aria-pressed="false" data-f="chemistry">كيمياء</button>' +
        '<button class="chip" aria-pressed="false" data-f="biology">أحياء</button>' +
        '<button class="chip" aria-pressed="false" data-f="code">برمجة</button>' +
      '</div>' +
      '<div class="pad">' +
        '<div class="list-head"><b id="cCount">' + D.courses.length + ' كورس متاح</b><span class="sort">الأحدث ' + ico("chevD") + '</span></div>' +
        '<div id="cList">' + D.courses.map(courseRow).join("") + '</div>' +
      '</div>' + footer();
    return { html: html, tab: "courses" };
  };

  /* ================= COURSE DETAIL ================= */
  const CH = {
    c1: [["الشحنة والمجال الكهربي", 6], ["المكثفات والتوصيلات", 5], ["التيار الكهربي وقانون أوم", 7], ["المجال المغناطيسي", 6], ["الحث الكهرومغناطيسي", 5], ["دوائر التيار المتردد", 3]],
    c2: [["المجموعات الوظيفية والتسمية", 6], ["الألكانات والألكينات", 5], ["الكحولات والإيثرات", 6], ["الأحماض والاسترات", 5], ["آليات التفاعل والتحليل", 4]],
    c3: [["قوانين مندل والوراثة", 6], ["الكروموسومات والارتباط", 5], ["DNA وتخليق البروتين", 7], ["الهندسة الوراثية", 6]],
    c4: [["أساسيات اللغة والمتغيرات", 8], ["الشروط والحلقات والدوال", 9], ["الكائنات والملفات", 8], ["قواعد البيانات", 7], ["مشروع تطبيق ويب", 8]],
    c5: [["الكم والفوتون", 4], ["الظاهرة الكهروضوئية", 4], ["مراجعة امتحانات", 4]],
    c6: [["تجهيز البيانات", 5], ["مقدمة تعلّم الآلة", 5], ["الشبكات العصبية", 4], ["مشروع مساعد ذكي", 4]]
  };
  const LESSON_NAMES = {
    "التيار الكهربي وقانون أوم": ["التيار الكهربي وشدة التيار", "قانون أوم والمقاومة الكهربية", "توصيل المقاومات وحل الدوائر"]
  };

  function accHTML(course, i, open) {
    const ch = CH[course.id][i];
    const names = LESSON_NAMES[ch[0]] || ["مقدمة الفصل", "الشرح الأساسي", "حل مسائل الامتحان"];
    const rows = names.map(function (nm, k) {
      const done = i < 2;
      return '<div class="lrow ' + (done ? 'done' : (open && k === 0 ? 'next' : 'lock')) + '">' +
        '<span class="st">' + ico(done ? "check" : (open && k === 0 ? "play" : "lock")) + '</span>' +
        '<span class="lt">الدرس ' + (k + 1) + ' — ' + nm + '</span>' +
        '<span class="ld">' + (12 + k * 4) + ':20</span></div>';
    }).join("");
    return '<div class="acc ' + (open ? 'open' : '') + '">' +
      '<button class="acc-h" type="button"><span class="n">0' + (i + 1) + '</span><b>' + ch[0] + '</b>' +
      '<span class="c">' + ch[1] + ' دروس</span>' + ico("chevD") + '</button>' +
      '<div class="acc-b">' + rows + '</div></div>';
  }

  V.course = function (id) {
    const c = byId(D.courses, id) || D.courses[0];
    const t = byId(D.teachers, c.teacher);
    const off = c.old ? Math.round((1 - c.price / c.old) * 100) : 0;
    const html =
      '<div class="cover-hero">' + cover(c.subject, c.cover) +
        '<span class="tag">' + c.tag + ' · ' + c.level + '</span>' +
        '<button class="fav" type="button" data-toast="اتضاف للمحفوظات">' + ico("book") + '</button></div>' +
      '<div class="pad" style="padding-top:14px">' +
        '<h1 class="cd-title">' + c.title + '</h1>' +
        '<div class="trow">' + tava(t) +
          '<div><div class="tn">' + t.name + '</div><div class="tr">' + t.title + '</div></div>' +
          '<span class="verify" style="margin-inline-start:auto">' + ico("shield") + 'مدرس معتمد</span></div>' +
        '<div class="metrics">' +
          '<div><b>' + c.lessons + '</b><span>درس</span></div>' +
          '<div><b>' + c.hours + '</b><span>ساعة</span></div>' +
          '<div><b>' + c.rating.toFixed(1) + '</b><span>تقييم</span></div>' +
        '</div>' +
        '<div class="price-block"><div class="p"><b>' + money(c.price) + '</b><span>ج.م</span>' +
          (c.old ? '<s>' + money(c.old) + '</s><i>خصم ' + off + '%</i>' : '') + '</div>' +
          '<span class="k-ar">وصول كامل لـ 12 شهر</span></div>' +
        '<p style="font-size:12px;line-height:1.85;color:#3A3A42;font-weight:600;margin-bottom:16px">' + c.desc + '</p>' +
        '<div class="sec" style="margin-top:4px"><h2>هتتعلم إيه</h2></div>' +
        '<ul class="learn">' + c.learn.map(function (l, k) {
          return '<li><span class="b ' + ['b--b', 'b--y', 'b--r', ''][k % 4] + '"></span><span>' + l + '</span></li>';
        }).join("") + '</ul>' +
        '<div class="sec"><h2>محتوى الكورس</h2><span class="sec-note">' + CH[c.id].length + ' فصل</span></div>' +
        CH[c.id].map(function (_, i) { return accHTML(c, i, i === 2); }).join("") +
        '<div class="sec"><h2>تقييمات الطلاب</h2><span class="sec-note">' + money(c.ratings) + ' تقييم</span></div>' +
        '<div class="rate-block"><div class="rate-big"><b>' + c.rating.toFixed(1) + '</b>' +
          '<span class="stars">' + [0, 1, 2, 3, 4].map(function () { return ico("star"); }).join("") + '</span></div>' +
          '<div class="rbars">' + [[5, 78], [4, 15], [3, 4], [2, 2], [1, 1]].map(function (r) {
            return '<div class="rbar"><span class="n">' + r[0] + '</span><div class="bar bar--sm bar--y"><i style="width:' + r[1] + '%"></i></div></div>';
          }).join("") + '</div></div>' +
        '<div class="card" style="padding:12px;margin-top:12px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">' +
          '<b style="font-size:11.5px">محمود س.</b><span class="stars">' + [0, 1, 2, 3, 4].map(function () { return ico("star"); }).join("") + '</span>' +
          '<span class="k-ar" style="margin-inline-start:auto">من 3 أسابيع</span></div>' +
          '<p style="font-size:11.5px;line-height:1.8;color:#3A3A42;font-weight:600">أول مرة أفهم المكثفات من غير حفظ. حل المسائل بعد كل درس هو اللي فرق معايا في الامتحان.</p></div>' +
        '<div class="card" style="padding:12px;margin-top:12px;display:flex;gap:11px;align-items:center">' + tava(t) +
          '<div style="flex:1"><div class="tn" style="font-size:12px;font-weight:800">' + t.name + '</div>' +
          '<div class="tr" style="font-size:9.5px;color:var(--mute);font-weight:700">' + t.students.toLocaleString("en-US") + ' طالب · ' + t.years + ' سنة خبرة</div></div>' +
          '<a class="btn btn--ghost btn--sm" href="#/teacher/' + t.id + '"><span>الملف</span></a></div>' +
      '</div>' + footer();
    return { html: html, sub: true, title: "تفاصيل الكورس", noTab: true,
      cta: '<a class="btn btn--blue btn--full" href="#/checkout"><span>اشترك في الكورس · ' + money(c.price) + ' ج.م</span></a>' };
  };

  /* ================= LESSON ================= */
  V.lesson = function () {
    const html =
      '<div class="player"><span class="sh pl-c"></span><span class="sh pl-t"></span>' +
        '<span class="pl-tag">الدرس 12 · الفصل 3</span>' +
        '<button class="play-btn" type="button" data-toast="الفيديو هيشتغل هنا">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.8 19 12 8 19.2z" fill="#0E0E11"/></svg></button>' +
        '<div class="pl-time"><span class="t">3:40</span><div class="pline"><i></i><u></u></div><span class="t">14:20</span></div>' +
      '</div>' +
      '<div class="pad" style="padding-top:14px">' +
        '<div class="les-h"><h1>التيار الكهربي وقانون أوم</h1></div>' +
        '<div class="les-meta"><span class="mchip">' + ico("video") + 'الفيزياء</span>' +
          '<span class="mchip">' + ico("clock") + '14:20</span>' +
          '<span class="mchip">' + ico("doc") + 'مرفقات 2</span>' +
          '<span class="mchip">' + ico("check") + 'اتفرجت 27%</span></div>' +
        '<div class="note"><h4>' + ico("spark") + 'ملخص الدرس</h4>' +
          '<p>قانون أوم بيربط بين <b>فرق الجهد</b> و<b>شدة التيار</b> والمقاومة: V = I × R. لو الجهد ثابت والمقاومة قلت، التيار بيزيد. وفي التوصيل على التوالي بتجمع المقاومات، وعلى التوازي بتجمع مقلوباتها.</p></div>' +
        '<div class="sec"><h2>مرفقات الدرس</h2><span class="sec-note">2 ملفات</span></div>' +
        '<div class="att"><span class="ic">' + ico("doc") + '</span><div><b>ورقة مسائل قانون أوم</b><span>PDF · 6 صفحات · 1.2 ميجا</span></div>' +
          '<button class="dl" type="button" data-toast="بيتحمّل…">' + ico("download") + '</button></div>' +
        '<div class="att"><span class="ic">' + ico("doc") + '</span><div><b>ملخص الفصل الثالث</b><span>PDF · 3 صفحات · 620 كيلو</span></div>' +
          '<button class="dl" type="button" data-toast="بيتحمّل…">' + ico("download") + '</button></div>' +
        '<div class="sec"><h2>اللي بعده</h2></div>' +
        '<a class="crow" href="#/quiz" style="align-items:center">' +
          '<span class="ic" style="width:56px;height:56px;flex:0 0 56px;display:grid;place-items:center;border:2px solid var(--ink);background:var(--yellow)">' + ico("target") + '</span>' +
          '<span class="info"><h3>كويز الفصل الثالث</h3><span class="t">10 أسئلة · 8 دقايق</span>' +
          '<span class="foot"><span class="k-ar">يقيس فهمك قبل ما تكمل</span><span class="rating">' + ico("chev") + '</span></span></span></a>' +
        '<div class="sec"><h2>فصول الكورس</h2><span class="sec-note">6 فصول</span></div>' +
        '<div class="acc open"><button class="acc-h" type="button"><span class="n">03</span><b>التيار الكهربي وقانون أوم</b><span class="c">7 دروس</span>' + ico("chevD") + '</button>' +
        '<div class="acc-b">' +
          '<div class="lrow done"><span class="st">' + ico("check") + '</span><span class="lt">الدرس 10 — التيار الكهربي وشدة التيار</span><span class="ld">16:05</span></div>' +
          '<div class="lrow done"><span class="st">' + ico("check") + '</span><span class="lt">الدرس 11 — المقاومة والعوامل المؤثرة</span><span class="ld">18:30</span></div>' +
          '<div class="lrow next"><span class="st">' + ico("play") + '</span><span class="lt">الدرس 12 — قانون أوم والمقاومة الكهربية</span><span class="ld">14:20</span></div>' +
          '<div class="lrow lock"><span class="st">' + ico("lock") + '</span><span class="lt">الدرس 13 — توصيل المقاومات</span><span class="ld">17:15</span></div>' +
        '</div></div>' +
      '</div>' + footer();
    return { html: html, sub: true, title: "الدرس 12", noTab: true,
      cta: '<button class="btn btn--ghost" type="button" data-toast="اتحفظ في ملاحظاتك">' + ico("book") + '</button>' +
           '<a class="btn btn--blue" style="flex:1" href="#/quiz"><span>التالي: كويز الفصل</span></a>' };
  };

  /* ================= QUIZ ================= */
  let QZ = { i: 0, pick: null, score: 0, done: false };
  const AR = ["أ", "ب", "ج", "د"];

  function quizCTA() {
    if (QZ.done) return '<a class="btn btn--ghost" href="#/course/c1"><span>ارجع للكورس</span></a>' +
      '<button class="btn btn--blue" style="flex:1" type="button" data-qreset><span>عيد الكويز</span></button>';
    if (QZ.pick === null) return '<button class="btn btn--disabled btn--full" type="button"><span>اختار إجابة الأول</span></button>';
    return '<button class="btn btn--blue btn--full" type="button" data-qnext><span>' +
      (QZ.i === D.quiz.questions.length - 1 ? "شوف النتيجة" : "السؤال التالي") + '</span></button>';
  }

  function quizScreen() {
    const n = D.quiz.questions.length;
    if (QZ.done) {
      const pct = Math.round((QZ.score / n) * 100);
      return '<div class="pad" style="padding-top:22px;text-align:center">' +
        '<span class="kicker"><i class="sq sq--y"></i>نتيجة الكويز</span>' +
        '<div style="margin:16px auto 10px;width:150px;height:150px;border:3px solid var(--ink);border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#fff,#F4F3EE)">' +
          '<div><b class="num" style="font-size:38px;display:block;line-height:1">' + QZ.score + '/' + n + '</b>' +
          '<span style="font-size:10px;font-weight:700;color:var(--mute)">' + pct + '% صح</span></div></div>' +
        '<h1 style="font-size:19px;font-weight:900;margin-bottom:6px">' + (pct >= 75 ? "شغل ممتاز، كمل كده" : "محتاج مراجعة سريعة") + '</h1>' +
        '<p style="font-size:11.5px;line-height:1.8;color:var(--mute);font-weight:600;margin-bottom:16px">' +
          (pct >= 75 ? "عدّيت الكويز وسجلنا تقدمك في الفصل الثالث." : "راجع الأسئلة اللي غلطت فيها وبعدها عيد الكويز.") + '</p>' +
        '<div class="sq-grid" style="text-align:right">' +
          '<div class="sq-stat sq-stat--b"><i></i><b>' + QZ.score + '</b><span>إجابات صح</span></div>' +
          '<div class="sq-stat sq-stat--r"><i></i><b>' + (n - QZ.score) + '</b><span>محتاجة مراجعة</span></div>' +
        '</div></div>';
    }
    const q = D.quiz.questions[QZ.i];
    return '<div class="pad" style="padding-top:14px">' +
      '<div class="q-head"><span class="q-count">سؤال <b>' + (QZ.i + 1) + '</b> <span>من ' + n + '</span></span>' +
        '<span class="timer">' + ico("timer") + '1:18</span></div>' +
      '<div class="segs">' + D.quiz.questions.map(function (_, k) {
        return '<span class="seg ' + (k < QZ.i ? 'done' : (k === QZ.i ? 'on' : '')) + '"></span>';
      }).join("") + '</div>' +
      '<div class="q-text">' + q.q + '</div>' +
      q.options.map(function (o, k) {
        let cls = "opt";
        if (QZ.pick !== null) {
          if (k === q.answer) cls += " right";
          else if (k === QZ.pick) cls += " wrong";
        }
        return '<button class="' + cls + '" type="button" data-opt="' + k + '"><span class="k">' + AR[k] + '</span><span>' + o + '</span></button>';
      }).join("") +
      (QZ.pick !== null ? '<div class="why"><b>' + (QZ.pick === q.answer ? "إجابة صح" : "الإجابة الصح: " + q.options[q.answer]) + '</b>' + q.why + '</div>' : '') +
      '<p style="font-size:10px;font-weight:700;color:var(--faint);margin-top:14px;text-align:center">' + D.quiz.course + ' · ' + D.quiz.chapter + '</p>' +
      '</div>';
  }

  V.quiz = function () {
    return { html: quizScreen(), sub: true, title: "كويز الفصل الثالث", noTab: true, cta: quizCTA() };
  };

  /* ================= PACKAGES ================= */
  V.packages = function () {
    const html =
      '<div class="hero" style="padding:22px 20px 24px">' +
        '<span class="sh sh-c" style="width:120px;height:120px;left:-40px;bottom:-46px"></span>' +
        '<span class="sh sh-t" style="left:auto;right:60px;top:auto;bottom:6px;transform:rotate(10deg);opacity:.85"></span>' +
        '<span class="kicker"><i class="sq sq--y"></i>الباقات</span>' +
        '<h1 style="font-size:28px;margin:10px 0 8px">وفّر أكتر<br><span class="hl">لما تاخد باقة.</span></h1>' +
        '<p style="max-width:250px">كل باقة فيها الكورسات كاملة، بنوك الأسئلة، المراجعات، وشهادة إتمام معتمدة.</p>' +
      '</div>' +
      '<div class="pad" style="padding-top:18px">' +
      D.packages.map(function (p) {
        return '<div class="pkg ' + (p.featured ? 'pkg--feat' : '') + '">' +
          '<div class="pkg-h"><span class="pkg-tag">' + p.tag + '</span>' +
            '<h3>' + p.name + '</h3>' +
            '<div class="sub">' + p.courses.join(" · ") + '</div>' +
            '<div class="sub" style="margin-top:3px">' + p.lessons + ' درس · ' + p.hours + ' ساعة</div></div>' +
          '<div class="pkg-b"><ul class="pkg-list">' + p.perks.map(function (k) {
            return '<li>' + ico("check") + '<span>' + k + '</span></li>';
          }).join("") + '</ul>' +
          '<div class="pkg-foot"><div><div class="pkg-price"><b>' + money(p.price) + '</b><span>ج.م</span><s>' + money(p.old) + '</s></div>' +
            '<div style="margin-top:5px"><span class="save">توفير ' + money(p.save) + ' ج.م</span></div></div>' +
            '<a class="btn ' + (p.featured ? 'btn--yellow' : 'btn--ghost') + ' btn--sm" href="#/checkout"><span>اشترك</span></a></div>' +
          '</div></div>';
      }).join("") +
      '<div class="included"><h4>كل الباقات فيها</h4><div class="g">' +
        [["شهادة إتمام", "check"], ["بنوك أسئلة", "doc"], ["مراجعة نهائية", "target"], ["دعم فني", "help"]].map(function (x) {
          return '<span class="i">' + ico(x[1]) + x[0] + '</span>';
        }).join("") + '</div></div>' +
      '<p style="font-size:10px;font-weight:700;color:var(--faint);line-height:1.8;margin-top:14px">الأسعار شاملة ضريبة القيمة المضافة. الباقة بتتفعل على حسابك فورًا بعد الدفع.</p>' +
      '</div>' + footer();
    return { html: html, tab: "packages", title: "الباقات" };
  };

  /* ================= TEACHERS ================= */
  V.teachers = function () {
    const html =
      '<div class="pad" style="padding-top:14px">' +
        '<div class="search">' + ico("search") + '<input type="search" placeholder="دوّر على مدرس أو مادة" aria-label="بحث عن مدرس"></div>' +
        '<div class="list-head"><b>' + D.teachers.length + ' مدرس معتمد</b><span class="sort">الأعلى تقييمًا ' + ico("chevD") + '</span></div>' +
        D.teachers.map(function (t) {
          return '<a class="tl" href="#/teacher/' + t.id + '">' + tava(t) +
            '<span class="info"><b>' + t.name + '</b><div class="role">' + t.title + '</div>' +
            '<span class="m"><span class="rating">' + ico("star") + t.rating.toFixed(1) + '</span><span>' + t.students.toLocaleString("en-US") + ' طالب</span><span>' + t.courses + ' كورس</span></span></span>' +
            '<span class="go">' + ico("chev") + '</span></a>';
        }).join("") +
      '</div>' + footer();
    return { html: html, tab: "teachers", title: "المدرسين" };
  };

  V.teacher = function (id) {
    const t = byId(D.teachers, id) || D.teachers[0];
    const list = D.courses.filter(function (c) { return c.teacher === t.id; });
    const html =
      '<div class="th-hero"><span class="sh sh-c" style="width:130px;height:130px;left:-44px;bottom:-40px"></span>' +
        '<span class="sh sh-t" style="left:26px;right:auto;top:auto;bottom:-16px;opacity:.9"></span>' +
        tava(t) +
        '<h1>' + t.name + '</h1><div class="role">' + t.title + '</div>' +
        '<div class="ms"><div><b>' + t.rating.toFixed(1) + '</b><span>تقييم</span></div>' +
          '<div><b>' + t.students.toLocaleString("en-US") + '</b><span>طالب</span></div>' +
          '<div><b>' + t.years + '</b><span>سنة خبرة</span></div>' +
          '<div><b>' + list.length + '</b><span>كورس</span></div></div></div>' +
      '<div class="pad" style="padding-top:16px">' +
        '<p style="font-size:12px;line-height:1.9;color:#3A3A42;font-weight:600">' + t.bio + '</p>' +
        '<div class="sec"><h2>كورسات ' + t.name.split(" ").slice(1).join(" ") + '</h2></div>' +
        list.map(courseRow).join("") +
        '<div class="included"><h4>طريقة الشرح</h4><div class="g">' +
          [["فيديو مشروح", "video"], ["بنك أسئلة", "doc"], ["متابعة أسبوعية", "chart"], ["شهادة", "check"]].map(function (x) {
            return '<span class="i">' + ico(x[1]) + x[0] + '</span>';
          }).join("") + '</div></div>' +
      '</div>' + footer();
    return { html: html, sub: true, title: "ملف المدرس", noTab: true,
      cta: '<a class="btn btn--blue btn--full" href="#/courses"><span>شوف كل الكورسات</span></a>' };
  };

  /* ================= PROGRESS ================= */
  V.progress = function () {
    const p = D.progress;
    const max = Math.max.apply(null, p.week.map(function (w) { return w.v; }));
    const circ = 326.7;
    const html =
      '<div class="pad" style="padding-top:14px">' +
        '<span class="kicker"><i class="sq sq--b"></i>آخر 30 يوم</span>' +
        '<div class="ring-wrap" style="margin-top:10px">' +
          '<div class="ring"><svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">' +
            '<circle cx="60" cy="60" r="52" fill="none" stroke="#E7E6DF" stroke-width="12"/>' +
            '<circle cx="60" cy="60" r="52" fill="none" stroke="#1B4BE0" stroke-width="12" stroke-dasharray="' + circ + '" stroke-dashoffset="' + (circ * (1 - p.percent / 100)).toFixed(1) + '"/>' +
          '</svg><div class="lbl"><b>' + p.percent + '%</b><span>إنجاز</span></div></div>' +
          '<div class="ring-txt"><b>كمّلت ' + p.done + ' من ' + p.total + ' درس</b>' +
            '<p>فاضلك ' + (p.total - p.done) + ' درس في الباقة. بمعدل درس يوميًا تخلص قبل الامتحان بـ 3 أسابيع.</p></div>' +
        '</div>' +
        '<div class="sq-grid">' +
          '<div class="sq-stat sq-stat--b"><i></i><b>' + p.hours + '</b><span>ساعة مشاهدة</span></div>' +
          '<div class="sq-stat sq-stat--y"><i></i><b>' + money(p.steps) + '</b><span>خطوة</span></div>' +
          '<div class="sq-stat sq-stat--r"><i></i><b>' + p.streak + ' أيام</b><span>سلسلة متواصلة</span></div>' +
          '<div class="sq-stat"><i></i><b>' + D.progress.subjects.length + '</b><span>كورسات نشطة</span></div>' +
        '</div>' +
        '<div class="sec"><h2>مشاهدة الأسبوع</h2><span class="sec-note">بالدقايق</span></div>' +
        '<div class="wk">' + p.week.map(function (w) {
          return '<span class="b ' + (w.v === max ? 'max' : '') + '"><em>' + w.v + '</em><i style="height:' + Math.round((w.v / max) * 100) + '%"></i></span>';
        }).join("") + '</div>' +
        '<div class="wk-l">' + p.week.map(function (w) { return '<span>' + w.d + '</span>'; }).join("") + '</div>' +
        '<div class="sec"><h2>تقدّمك في كل كورس</h2></div>' +
        p.subjects.map(function (s) {
          return '<div class="subj"><div class="subj-h"><b>' + s.name + '</b><span>' + s.done + '/' + s.total + ' · ' + s.pct + '%</span></div>' +
            '<div class="bar bar--' + (s.color === "blue" ? "" : (s.color === "yellow" ? "y" : (s.color === "red" ? "r" : "ink"))) + '"><i style="width:' + s.pct + '%"></i></div></div>';
        }).join("") +
        '<div class="sec"><h2>شهاداتك</h2></div>' +
        '<a class="cert-card" href="#/certificate"><span class="seal">' + ico("star") + '</span>' +
          '<span><b>شهادة إتمام — Python من الصفر</b><span>صادرة 12 ديسمبر 2026 · جاهزة للتحميل</span></span>' +
          '<span style="margin-inline-start:auto">' + ico("chev") + '</span></a>' +
      '</div>' + footer();
    return { html: html, tab: "progress", title: "تقدّمي" };
  };

  /* ================= NOTIFICATIONS ================= */
  const NICON = { quiz: ["ic--q", "target"], video: ["ic--v", "video"], pay: ["ic--p", "card"], offer: ["ic--o", "spark"], reply: ["ic--r", "help"] };
  V.notifications = function () {
    function row(n) {
      const ic = NICON[n.type] || NICON.reply;
      return '<div class="nrow ' + (n.unread ? 'unread' : '') + '">' +
        '<span class="ic ' + ic[0] + '">' + ico(ic[1]) + '</span>' +
        '<span style="flex:1;min-width:0"><b>' + n.title + '</b><p>' + n.body + '</p><span class="time">' + n.time + '</span></span>' +
        (n.unread ? '<span class="ud"></span>' : '') + '</div>';
    }
    const today = D.notifications.filter(function (n) { return n.time.indexOf("اليوم") === 0; });
    const yest = D.notifications.filter(function (n) { return n.time.indexOf("أمس") === 0; });
    const older = D.notifications.filter(function (n) { return n.time.indexOf("اليوم") !== 0 && n.time.indexOf("أمس") !== 0; });
    const html =
      '<div class="pad" style="padding-top:14px">' +
        '<div class="list-head" style="margin-top:0"><b>2 غير مقروءة</b><button class="chip" type="button" data-toast="اتقروا كلهم">تحديد الكل كمقروء</button></div>' +
        '<div class="ngroup"><i class="sq"></i>اليوم</div>' + today.map(row).join("") +
        '<div class="ngroup"><i class="sq"></i>أمس</div>' + yest.map(row).join("") +
        '<div class="ngroup"><i class="sq"></i>أقدم</div>' + older.map(row).join("") +
      '</div>' + footer();
    return { html: html, sub: true, title: "الإشعارات", noTab: true };
  };

  /* ================= ACCOUNT ================= */
  V.account = function () {
    const s = D.student;
    const html =
      '<div class="prof"><span class="avatar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.6" r="4"/><path d="M4.2 21c0-4.3 3.5-6.9 7.8-6.9s7.8 2.6 7.8 6.9z"/></svg></span>' +
        '<span style="flex:1;min-width:0"><b>' + s.name + '</b><span>' + s.grade + ' · ' + s.school + '</span></span>' +
        '<button class="ed" type="button" data-toast="تعديل الملف">' + ico("gear") + '</button></div>' +
      '<div class="sub-card card--dark">' +
        '<span class="k">SUBSCRIPTION</span>' +
        '<b>باقة الثانوية — علمي علوم</b>' +
        '<p>نشطة لحد 30 يونيو 2027</p>' +
        '<div class="pr"><div class="bar"><i style="width:62%"></i></div><span class="days">186 يوم</span></div>' +
      '</div>' +
      '<div class="wallet"><span class="ic">' + ico("spark") + '</span>' +
        '<span><b>' + money(s.steps) + ' خطوة</b><span>تساوي خصم 124 ج.م على أي كورس</span></span>' +
        '<button class="act" type="button" data-toast="اتفتح الاستبدال">استبدل</button></div>' +
      '<div class="menu">' +
        [["تقدّمي", "chart", "#/progress"], ["كورساتي", "grid", "#/courses"], ["المكتبة", "book", "#/library"],
         ["الإشعارات", "bell", "#/notifications"], ["طرق الدفع", "card", "#/checkout"], ["الإعدادات", "gear", "#/settings"],
         ["الدعم الفني", "help", "#/assistant"]].map(function (r) {
          return '<a class="mrow" href="' + r[2] + '"><span class="ic">' + ico(r[1]) + '</span><b>' + r[0] + '</b>' + ico("chev") + '</a>';
        }).join("") +
        '<a class="mrow mrow--danger" href="#/login"><span class="ic">' + ico("logout") + '</span><b>تسجيل الخروج</b>' + ico("chev") + '</a>' +
      '</div>' + footer();
    return { html: html, tab: "account", title: "حسابي" };
  };

  /* ================= SETTINGS ================= */
  V.settings = function () {
    const tog = function (label, on, sub) {
      return '<div class="srow"><span style="flex:1"><b style="display:block">' + label + '</b>' +
        (sub ? '<span class="v">' + sub + '</span>' : '') + '</span>' +
        '<button class="sw ' + (on ? 'on' : '') + '" type="button" role="switch" aria-checked="' + (on ? "true" : "false") + '" data-tog><i></i></button></div>';
    };
    const html =
      '<div class="pad" style="padding-top:14px"><span class="kicker"><i class="sq sq--b"></i>الإعدادات</span></div>' +
      '<div class="ngroup" style="padding-inline:20px"><i class="sq"></i>الإشعارات</div>' +
      '<div class="menu" style="border-top:0">' +
        tog("إشعارات الدروس الجديدة", true) +
        tog("تذكير المراجعة اليومي", true, "8:00 م") +
        tog("عروض وخصومات", false) +
      '</div>' +
      '<div class="ngroup" style="padding-inline:20px"><i class="sq"></i>التشغيل</div>' +
      '<div class="menu" style="border-top:0">' +
        '<div class="srow"><b>جودة الفيديو</b><span class="v">1080p</span>' + ico("chev") + '</div>' +
        '<div class="srow"><b>التحميل على الواي فاي فقط</b><span class="v">مفعّل</span>' + ico("chev") + '</div>' +
        '<div class="srow"><b>اللغة</b><span class="v">العربية</span>' + ico("chev") + '</div>' +
      '</div>' +
      '<div class="ngroup" style="padding-inline:20px"><i class="sq"></i>الحساب</div>' +
      '<div class="menu" style="border-top:0">' +
        '<a class="mrow" href="#/certificate"><span class="ic">' + ico("star") + '</span><b>شهاداتي</b>' + ico("chev") + '</a>' +
        '<a class="mrow" href="#/login"><span class="ic">' + ico("logout") + '</span><b>تسجيل الخروج</b>' + ico("chev") + '</a>' +
      '</div>' +
      '<p style="text-align:center;font-size:9.5px;font-weight:700;color:var(--faint);margin:20px 0">الخطوة أكاديمي · الإصدار 2.7.4</p>' +
      footer();
    return { html: html, sub: true, title: "الإعدادات", noTab: true };
  };

  /* ================= CHECKOUT ================= */
  V.checkout = function () {
    const p = D.packages[0];
    const total = p.price - 175;
    const html =
      '<div class="pad" style="padding-top:14px">' +
        '<span class="kicker"><i class="sq sq--y"></i>الخطوة الأخيرة</span>' +
        '<h1 style="font-size:20px;font-weight:900;margin:8px 0 12px;letter-spacing:-.4px">إتمام الاشتراك</h1>' +
        '<div class="osum"><div class="osum-h"><b>ملخص الطلب</b><span class="pill pill--ink">باقة</span></div>' +
          '<div class="osum-b">' +
            '<div class="oitem"><b>' + p.name + '</b><span>' + p.lessons + ' درس</span></div>' +
            '<div class="oitem"><span>' + p.courses.join(" + ") + '</span><b>' + money(p.price) + ' ج.م</b></div>' +
            '<div class="oitem"><span>كود KHOTWA10</span><b style="color:#0F7A46">− 175 ج.م</b></div>' +
            '<div class="oitem"><span>ضريبة القيمة المضافة</span><b>مشمولة</b></div>' +
          '</div>' +
          '<div class="ototal"><span>الإجمالي</span><b>' + money(total) + ' ج.م</b></div>' +
        '</div>' +
        '<div class="promo"><input type="text" value="KHOTWA10" aria-label="كود الخصم"><button class="btn btn--ghost btn--sm" type="button" data-toast="الكود مطبّق">تطبيق</button></div>' +
        '<div class="sec"><h2>طريقة الدفع</h2><span class="sec-note">كل الطرق متاحة</span></div>' +
        '<div class="pay">' +
          '<div class="pay-r on" data-pay><span class="rd"><i></i></span><b>فودافون كاش</b><span class="brand b-vf">vodafone cash</span></div>' +
          '<div class="pay-r" data-pay><span class="rd"><i></i></span><b>إنستاباي</b><span class="brand b-ip">InstaPay</span></div>' +
          '<div class="pay-r" data-pay><span class="rd"><i></i></span><b>فوري</b><span class="brand b-fa">fawry</span></div>' +
          '<div class="pay-r" data-pay><span class="rd"><i></i></span><b>بطاقة بنكية</b><span class="brand b-visa">VISA</span></div>' +
          '<div class="pay-r" data-pay><span class="rd"><i></i></span><b>Apple Pay</b><span class="brand b-ap">&#63743; Pay</span></div>' +
        '</div>' +
        '<div class="secure">' + ico("lock") + 'الدفع مشفّر ومحمي · مفيش بيانات كارت بتتخزن</div>' +
        '<p style="font-size:9.5px;font-weight:700;color:var(--faint);line-height:1.9;margin-top:14px">بالضغط على «ادفع» أنت موافق على شروط الاستخدام وسياسة الاسترداد. الاشتراك بيتفعل فورًا على حسابك.</p>' +
      '</div>';
    return { html: html, sub: true, title: "إتمام الاشتراك", noTab: true,
      cta: '<button class="btn btn--blue btn--full" type="button" data-toast="الدفع تجريبي في النموذج ده"><span>ادفع ' + money(total) + ' ج.م</span></button>' };
  };

  /* ================= LIBRARY ================= */
  V.library = function () {
    const html =
      '<div class="pad" style="padding-top:14px">' +
        '<div class="search">' + ico("search") + '<input type="search" placeholder="دوّر على مذكرة أو ملخص" aria-label="بحث في المكتبة"></div>' +
        '<div class="chips" style="margin-top:12px">' +
          '<button class="chip" aria-pressed="true" data-f="all">الكل</button>' +
          '<button class="chip" aria-pressed="false" data-f="physics">فيزياء</button>' +
          '<button class="chip" aria-pressed="false" data-f="chemistry">كيمياء</button>' +
          '<button class="chip" aria-pressed="false" data-f="biology">أحياء</button>' +
          '<button class="chip" aria-pressed="false" data-f="code">برمجة</button>' +
        '</div>' +
        '<div class="list-head"><b>4 مذكرات</b><span class="sort">الأحدث ' + ico("chevD") + '</span></div>' +
        '<div class="lib">' + D.booklets.map(function (b, bi) {
          return '<a class="lb" href="#/checkout" data-s="' + b.subject + '"><div class="cv">' + cover(b.subject, (bi % 4) + 1) + '</div>' +
            '<div class="bd"><b>' + b.title + '</b><div class="pg">' + b.kind + ' · ' + b.pages + ' ورقة</div>' +
            '<div class="f"><span class="pr">' + b.price + '<small>ج.م</small></span><span class="pill">PDF</span></div></div></a>';
        }).join("") + '</div>' +
        '<div class="included" style="margin-top:16px"><h4>نسخة مطبوعة؟</h4>' +
          '<p style="font-size:11px;line-height:1.8;font-weight:600;color:#3A3A42">المذكرات المطبوعة متاحة من مقر الأكاديمية في الدقي، أو بتوصيل لباب البيت مقابل 40 ج.م.</p></div>' +
      '</div>' + footer();
    return { html: html, tab: "library", title: "المكتبة" };
  };

  /* ================= ASSISTANT ================= */
  V.assistant = function () {
    const html =
      '<div class="chat">' + D.assistant.messages.map(function (m) {
        return '<div class="msg msg--' + (m.who === "user" ? "me" : "bot") + '">' +
          (m.who === "user" ? '' : '<div class="who"><i class="sq"></i>' + D.assistant.name + '</div>') +
          m.text + '</div>';
      }).join("") + '</div>' +
      '<div class="qchips">' + D.assistant.chips.map(function (c) {
        return '<button class="chip" type="button" data-toast="مساعد خطوة بيرد هنا">' + c + '</button>';
      }).join("") + '</div>' +
      '<div style="height:84px"></div>' +
      '<div class="inputbar"><input type="text" placeholder="اسأل مساعد خطوة…" aria-label="رسالة"><button class="snd" type="button" data-toast="مساعد خطوة بيرد هنا">' + ico("send") + '</button></div>';
    return { html: html, sub: true, title: "مساعد خطوة", noTab: true };
  };

  /* ================= LOGIN ================= */
  V.login = function () {
    const html =
      '<div class="auth"><div class="shapes"><span class="s1"></span><span class="s2"></span><span class="s3"></span></div>' +
        '<img class="auth-logo" src="logo.png" alt="الخطوة أكاديمي">' +
        '<h1>أهلاً بيك تاني</h1>' +
        '<p class="sub">ادخل بحسابك وكمّل من حيث وقفت.</p>' +
        '<div class="field"><label>رقم الموبايل</label><input type="tel" value="0100 123 4567" aria-label="رقم الموبايل"></div>' +
        '<div class="field"><label>كلمة السر</label><input type="password" value="khatwa2027" aria-label="كلمة السر"></div>' +
        '<div class="crit"><span class="ok">' + ico("check") + '8 حروف على الأقل</span>' +
          '<span class="ok">' + ico("check") + 'رقم ورمز</span>' +
          '<span>' + ico("check") + 'حروف كبيرة</span></div>' +
        '<a class="btn btn--blue btn--full" href="#/home"><span>دخول</span></a>' +
        '<div class="auth-alt">أو</div>' +
        '<a class="btn btn--ghost btn--full" href="#/home"><span>دخول ببصمة الوجه</span></a>' +
        '<p class="auth-foot">معندكش حساب؟ <a href="#/home">أنشئ حساب جديد</a></p>' +
        '<p class="auth-foot" style="margin-top:26px"><a href="#/home" style="border:0;color:var(--mute)">تخطّي ودخول كزائر</a></p>' +
      '</div>';
    return { html: html, bare: true, noTab: true };
  };

  /* ================= CERTIFICATE ================= */
  V.certificate = function () {
    const html =
      '<div class="pad" style="padding-top:16px"><span class="kicker"><i class="sq sq--y"></i>شهادة معتمدة</span></div>' +
      '<div class="cert">' +
        '<div class="kk">AL-KHOTWA ACADEMY</div>' +
        '<h1>شهادة إتمام كورس</h1>' +
        '<div class="nm">أحمد محمود</div>' +
        '<p>أتم بنجاح كورس <b>Python من الصفر — بناء تطبيقات</b><br>بإجمالي <b>22 ساعة</b> تدريب و<b>40 درس</b>، واجتاز التقييم النهائي بنسبة <b>88%</b>.</p>' +
        '<div class="seal">' + ico("star") + '</div>' +
        '<div class="codes"><span>تاريخ الإصدار<b>12 ديسمبر 2026</b></span>' +
          '<span>رقم الشهادة<b>KH-PY-2291</b></span></div>' +
      '</div>' +
      '<div class="pad">' +
        '<div class="included" style="margin-top:4px"><h4>الشهادة دي تثبت إيه</h4>' +
          '<p style="font-size:11px;line-height:1.8;font-weight:600;color:#3A3A42">شهادة إتمام من الأكاديمية برقم تحقق فريد، تقدر تشاركها على LinkedIn أو تبعتھا لصاحب عمل. للتحقق: khotwa.academy/verify</p></div>' +
        '<p style="font-size:9.5px;font-weight:700;color:var(--faint);line-height:1.9;margin-top:14px">الشهادة صالحة ومربوطة بحسابك. أي تعديل على بيانات الحساب بيوقف صلاحيتها.</p>' +
      '</div>';
    return { html: html, sub: true, title: "شهادة الإتمام", noTab: true,
      cta: '<button class="btn btn--ghost" type="button" data-toast="بيتحمّل PDF">' + ico("download") + '</button>' +
           '<button class="btn btn--blue" style="flex:1" type="button" data-toast="اتفتح المشاركة"><span>شارك الشهادة</span></button>' };
  };

  /* ================= SHELL ================= */
  function mainHdr() {
    return '<div class="hdr-in">' +
      '<a class="brand" href="#/home" aria-label="الخطوة أكاديمي"><img src="logo-mark.png" alt="الخطوة أكاديمي"></a>' +
      '<span class="hdr-sp"></span>' +
      '<a class="icon-btn" href="#/notifications" aria-label="الإشعارات">' + ico("bell") + '<span class="dot"></span></a>' +
      '<a class="avatar" href="#/account" aria-label="حسابي"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.6" r="4"/><path d="M4.2 21c0-4.3 3.5-6.9 7.8-6.9s7.8 2.6 7.8 6.9z"/></svg></a></div>';
  }
  function subHdr(title) {
    return '<div class="hdr-in hdr--sub">' +
      '<button class="back" type="button" data-back aria-label="رجوع">' + ico("back") + '</button>' +
      '<span class="hdr-title">' + (title || "") + '</span>' +
      '<button class="icon-btn" type="button" data-toast="اتفتح المشاركة" aria-label="مشاركة">' + ico("share") + '</button></div>';
  }
  function tabbarHTML(active) {
    const items = [["home", "home", "الرئيسية"], ["courses", "grid", "الكورسات"]];
    const items2 = [["progress", "chart", "تقدّمي"], ["account", "user", "حسابي"]];
    const a = function (k, ic, lb) {
      return '<a class="tab ' + (active === k ? 'on' : '') + '" href="#/' + k + '">' + ico(ic) + '<span>' + lb + '</span></a>';
    };
    return '<nav class="tabbar" aria-label="التنقل">' +
      items.map(function (i) { return a(i[0], i[1], i[2]); }).join("") +
      '<a class="tab tab-center ' + (active === "assistant" ? 'on' : '') + '" href="#/assistant"><img src="logo-mark.png" alt="مساعد خطوة"><span>مساعد</span></a>' +
      items2.map(function (i) { return a(i[0], i[1], i[2]); }).join("") + '</nav>';
  }

  function parseHash() {
    const raw = (location.hash || "#/home").replace(/^#\/?/, "");
    const parts = raw.split("/");
    return { name: parts[0] || "home", param: parts[1] || "" };
  }

  function render() {
    const r = parseHash();
    const fn = V[r.name] || V.home;
    let v;
    try { v = fn(r.param) || V.home(); }
    catch (err) { if (window.console) console.error(err); v = V.home(); }

    const hdr = $("#hdr"), main = $("#main"), tab = $("#tab"), cta = $("#cta");
    hdr.innerHTML = v.bare ? "" : (v.sub ? subHdr(v.title) : mainHdr());
    hdr.style.display = v.bare ? "none" : "";
    main.className = "main" + (v.noTab ? " no-tab" : "") + (v.cta ? " has-cta" : "");
    main.innerHTML = v.html;
    if (v.noTab) { tab.hidden = true; tab.innerHTML = ""; }
    else { tab.hidden = false; tab.innerHTML = tabbarHTML(v.tab); }
    if (v.cta) { cta.hidden = false; cta.innerHTML = v.cta; }
    else { cta.hidden = true; cta.innerHTML = ""; }
    document.title = (v.title ? v.title + " · " : "") + "الخطوة أكاديمي";
    window.scrollTo(0, 0);
  }

  /* ---------------- interactions ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 1800);
  }

  function applyFilter(f) {
    $$(".chip[data-f]").forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-f") === f ? "true" : "false");
    });
    let n = 0;
    $$("#cList [data-s], .lib [data-s]").forEach(function (r) {
      const show = f === "all" || r.getAttribute("data-s") === f;
      r.style.display = show ? "" : "none";
      if (show) n++;
    });
    const cnt = $("#cCount");
    if (cnt) cnt.textContent = n + " كورس متاح";
  }

  document.addEventListener("click", function (e) {
    const el = e.target;
    if (!el.closest) return;

    const back = el.closest("[data-back]");
    if (back) { e.preventDefault(); if (history.length > 1) history.back(); else location.hash = "#/home"; return; }

    const acc = el.closest(".acc-h");
    if (acc) { acc.parentNode.classList.toggle("open"); return; }

    const chip = el.closest(".chip[data-f]");
    if (chip) { applyFilter(chip.getAttribute("data-f")); return; }

    const opt = el.closest("[data-opt]");
    if (opt) {
      if (QZ.done || QZ.pick !== null) return;
      const k = Number(opt.getAttribute("data-opt"));
      QZ.pick = k;
      if (k === D.quiz.questions[QZ.i].answer) QZ.score++;
      render();
      return;
    }

    const nxt = el.closest("[data-qnext]");
    if (nxt) {
      if (QZ.i === D.quiz.questions.length - 1) QZ.done = true;
      else QZ.i++;
      QZ.pick = null;
      render();
      return;
    }

    const rst = el.closest("[data-qreset]");
    if (rst) { QZ = { i: 0, pick: null, score: 0, done: false }; render(); return; }

    const tg = el.closest("[data-tog]");
    if (tg) {
      const on = tg.classList.toggle("on");
      tg.setAttribute("aria-checked", on ? "true" : "false");
      return;
    }

    const pay = el.closest("[data-pay]");
    if (pay) {
      $$("[data-pay]").forEach(function (p) { p.classList.remove("on"); });
      pay.classList.add("on");
      return;
    }

    const tst = el.closest("[data-toast]");
    if (tst) { toast(tst.getAttribute("data-toast")); return; }
  });

  window.addEventListener("hashchange", render);
  render();
})();
