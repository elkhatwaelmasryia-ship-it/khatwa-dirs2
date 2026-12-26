/* ============================================================
   الخطوة أكاديمي — d26 · الشاشات (1): الرئيسية، الكورسات،
   تفاصيل الكورس، الدرس، الاختبار، الباقات
   ============================================================ */
(function () {
  "use strict";
  var D = window.D26;
  var U = window.D26UI;
  var ic = U.ic, topbar = U.topbar, tabbar = U.tabbar, money = U.money,
      ring = U.ring, spark = U.spark, sect = U.sect, esc = U.esc, n = U.n;

  /* ---------------- 1. الرئيسية ---------------- */
  function home() {
    var o = D.overview;
    var week = D.week.map(function (w) {
      return '<div class="weekbar' + (w.v > 70 ? " is-on" : "") + '">' +
        '<i style="height:' + w.v + '%"></i><span>' + w.d + "</span></div>";
    }).join("");

    var stats = [
      '<div class="stat"><div class="stat__label">نقاط الخطوات</div>' +
        '<div class="stat__value num">1,240</div>' +
        '<div class="stat__foot"><span class="delta"><span class="ltr">+85</span> هذا الأسبوع</span><span class="stat__hint">باقي 125 لكورس</span></div></div>',

      '<div class="stat"><div class="stat__label">الترتيب على الدفعة</div>' +
        '<div class="stat__value num">37</div>' +
        '<div class="stat__foot"><span class="delta">▲ 6 مراكز</span><span class="stat__hint">من 2,140 طالب</span></div></div>',

      '<div class="stat"><div class="stat__label">متوسط الدرجات</div>' +
        '<div class="stat__value num">86<small>%</small></div>' +
        '<div class="stat__foot"><span class="stat__hint">آخر 6 اختبارات</span>' + spark(D.sparks.score, 62, 22) + "</div></div>",

      '<div class="stat"><div class="stat__label">وقت المشاهدة</div>' +
        '<div class="stat__value num">6.5<small>ساعة</small></div>' +
        '<div class="stat__foot"><span class="delta"><span class="ltr">+18%</span> هذا الأسبوع</span></div></div>'
    ].join("");

    var suggested = D.courses.filter(function (c) { return !c.enrolled; }).slice(0, 2)
      .map(U.courseCard).join("");

    return (
      '<div class="screen">' +
      topbar({ brand: true, bell: true, avatar: true }) +
      '<div class="scroll scroll--pad">' +

      '<div class="between" style="margin:6px 2px 12px">' +
        '<div><div style="font-size:19px;font-weight:800;letter-spacing:-.03em">مساء الخير، ' + esc(D.student.first) + "</div>" +
        '<div class="muted" style="font-size:11px;margin-top:1px">' + esc(D.student.stage) + " · " + esc(D.student.track) + "</div></div>" +
        '<span class="chip chip--coral">' + ic("flame", 12) + '<span class="num">' + o.streak + "</span> يوم متتالي</span>" +
      "</div>" +

      '<div class="card card--dark hero">' +
        '<div class="hero__top">' +
          "<div>" +
            '<div class="hero__label">إنجاز الترم الدراسي</div>' +
            '<div class="hero__value num">' + o.progress + "<small>%</small></div>" +
            '<div class="hero__note">' + o.lessonsDone + " من " + o.lessonsTotal + " درس · متبقي " + (o.lessonsTotal - o.lessonsDone) + " درس</div>" +
          "</div>" +
          ring(o.progress, 92, 7, "112", "درس مكتمل") +
        "</div>" +
        '<div class="hero__foot">' +
          '<div class="hero__stat"><b class="num">' + o.hours + '</b><span>ساعة مشاهدة</span></div>' +
          '<div class="hero__stat"><b class="num">' + n(o.points) + '</b><span>نقطة خطوات</span></div>' +
          '<div class="hero__stat"><b class="num">' + o.avgScore + '%</b><span>متوسط الدرجات</span></div>' +
        "</div>" +
      "</div>" +

      '<div class="statgrid">' + stats + "</div>" +

      '<div class="sect">' + sect("كمّل من حيث وقفت", "كل الكورسات", "آخر درس اتفتح النهاردة ٢:٤٥ م") +
        '<div class="card card--flat">' +
          '<div class="resume">' +
            '<div class="resume__thumb">فيزياء</div>' +
            '<div class="resume__body">' +
              '<div class="resume__title">الفيزياء الحديثة — الثالث الثانوي</div>' +
              '<div class="resume__meta">الدرس 14 · ظاهرة كومبتون · 18:24 / 21:15</div>' +
            "</div>" +
            '<button class="resume__btn" type="button" data-go="lesson" aria-label="كمّل الدرس">' + ic("play", 16) + "</button>" +
          "</div>" +
          '<div class="progress"><i style="width:62%"></i></div>' +
          '<div class="between" style="margin-top:7px">' +
            '<span class="stat__hint">62% من الكورس · 17 من 28 درس</span>' +
            '<span class="stat__hint">مشترك حتى 30 يونيو 2027</span>' +
          "</div>" +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("نشاطك هذا الأسبوع", "", "6.5 ساعة إجمالًا · أعلى بنسبة 18% من الأسبوع اللي فات") +
        '<div class="card chartcard">' +
          '<div class="between"><span class="eyebrow">دقائق المشاهدة</span>' +
          '<span class="delta"><span class="ltr">+18%</span></span></div>' +
          '<div class="weekbars">' + week + "</div>" +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("مقترح لك", "عرض الكل", "مبني على مستواك في المواد العلمية") +
        suggested +
      "</div>" +

      '<div class="sect">' + sect("الباقات", "كل الباقات", "وفّر حتى 330 ج.م على الترم") +
        '<a class="card card--dark" href="#/packages" style="display:block;padding:15px">' +
          '<div class="between" style="align-items:flex-start">' +
            "<div>" +
              '<span class="chip chip--dark" style="font-size:9px">باقة</span>' +
              '<div style="font-size:14px;font-weight:800;margin-top:9px;letter-spacing:-.02em">باقة علمي علوم</div>' +
              '<div style="font-size:10.5px;color:rgba(255,255,255,.6);margin-top:3px">فيزياء + كيمياء + أحياء · 68 درس</div>' +
            "</div>" +
            '<div style="text-align:left">' +
              '<div class="num" style="font-size:24px;font-weight:800;letter-spacing:-.04em;line-height:1">620</div>' +
              '<div style="font-size:9.5px;color:rgba(255,255,255,.5);margin-top:3px">ج.م بدل 700</div>' +
            "</div>" +
          "</div>" +
        "</a>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("home") +
      "</div>"
    );
  }

  /* ---------------- 2. الكورسات ---------------- */
  function courses() {
    var list = D.courses.map(function (c) {
      return '<div data-cat="' + esc(c.subject) + " " + (c.enrolled ? "مشترك" : "") + '">' + U.courseCard(c) + "</div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ title: "الكورسات", sub: "6 كورسات · 144 درس", search: true }) +
      '<div class="scroll scroll--pad">' +

      '<div class="search">' + ic("search", 16) +
        '<input type="search" placeholder="ابحث عن كورس أو مدرس" aria-label="بحث">' +
        '<span class="chip chip--ghost" style="padding:2px 7px;font-size:9.5px">⌘ K</span>' +
      "</div>" +

      '<div class="chips" style="margin-top:12px">' +
        '<button class="chipbtn is-on" type="button" data-chip data-filter="all">الكل <span class="num">6</span></button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="فيزياء">فيزياء</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="كيمياء">كيمياء</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="أحياء">أحياء</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="رياضيات">رياضيات</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="برمجة">برمجة</button>' +
        '<button class="chipbtn" type="button" data-chip data-filter="إنجليزي">إنجليزي</button>' +
      "</div>" +

      '<div class="between" style="margin:16px 2px 10px">' +
        '<span class="eyebrow">النتائج · 6 كورسات</span>' +
        '<span class="stat__hint">ترتيب: الأحدث</span>' +
      "</div>" +

      list +

      '<div class="card card--dark" style="margin-top:6px;padding:15px">' +
        '<div class="between">' +
          "<div>" +
            '<div style="font-size:12.5px;font-weight:700">مش لاقي اللي بتدور عليه؟</div>' +
            '<div style="font-size:10.5px;color:rgba(255,255,255,.6);margin-top:3px">ابعتلنا المادة والمرحلة وهنضيفها للخطة</div>' +
          "</div>" +
          '<button class="btn btn--sm" style="background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.18)" type="button" data-toast="تم إرسال طلبك">اطلب</button>' +
        "</div>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +
      tabbar("courses") +
      "</div>"
    );
  }

  /* ---------------- 3. تفاصيل الكورس ---------------- */
  function course() {
    var c = D.courses[0];
    var t = D.teachers[0];

    var chapters = c.chapters.map(function (ch, ci) {
      var lessons = ch.lessons.map(function (l, li) {
        var cls = l.done ? "lesson lesson--done" : l.current ? "lesson lesson--current" : "lesson";
        var end = l.done ? '<span style="color:var(--coral)">' + ic("check", 13) + "</span>"
          : l.current ? '<span class="chip chip--coral" style="padding:1px 6px;font-size:8.5px">الحالي</span>'
          : '<span class="chev">' + ic("lock", 12) + "</span>";
        return '<div class="' + cls + '"><span class="lesson__n num">' + (ci + 1) + "." + (li + 1) + "</span>" +
          '<span class="lesson__t">' + esc(l.t) + '</span><span class="lesson__d">' + esc(l.d) + "</span>" + end + "</div>";
      }).join("");

      return '<div class="chapter">' +
        '<button class="chapter__head" type="button" data-acc>' +
          '<span class="chapter__idx num">' + (ci + 1) + "</span>" +
          '<span class="chapter__title">' + esc(ch.t) + "</span>" +
          '<span class="chapter__count num">' + ch.lessons.length + " دروس</span>" +
          '<span class="chev">' + ic("chevron", 14) + "</span>" +
        "</button>" +
        '<div class="chapter__panel"' + (ci === 1 ? "" : " hidden") + ">" + lessons + "</div>" +
      "</div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "courses", title: "تفاصيل الكورس", actions:
        '<button class="iconbtn" type="button" data-toast="اتحفظ في قائمتك">' + ic("bookmark", 16) + "</button>" }) +
      '<div class="scroll scroll--cta">' +

      '<div class="thumb" style="width:100%;height:168px;flex:none;border-radius:20px;padding:14px;align-items:flex-end">' +
        '<span class="tag">الأكثر مبيعًا</span>' +
        '<div style="position:relative;z-index:2">' +
          '<span style="display:block;font-size:26px;font-weight:800;letter-spacing:-.03em;line-height:1.1;color:#fff">فيزياء</span>' +
          '<span style="display:block;font-size:8.5px;letter-spacing:.18em;color:rgba(255,255,255,.5);margin-top:4px">PHYSICS · SEC 3</span>' +
        "</div>" +
        '<div style="position:absolute;inset-inline-end:14px;bottom:14px;display:flex;gap:6px;z-index:2">' +
          '<span class="chip chip--dark">28 درس</span>' +
          '<span class="chip chip--dark">16 ساعة</span>' +
        "</div>" +
        '<div style="position:absolute;inset-inline-start:14px;bottom:14px;display:flex;gap:6px;z-index:2">' +
          '<span class="chip chip--dark">' + ic("star", 11) + '<span class="num">4.9</span></span>' +
          '<span class="chip chip--dark"><span class="num">2,360</span> طالب</span>' +
        "</div>" +
      "</div>" +

      '<div style="margin-top:14px">' +
        '<h1 style="font-size:19px;font-weight:800;letter-spacing:-.03em;line-height:1.3">الفيزياء الحديثة — الثالث الثانوي</h1>' +
        '<div class="row gap6" style="margin-top:6px">' +
          '<span class="rating">' + ic("star", 12) + '<span class="num">4.9</span></span>' +
          '<span class="stat__hint">(441 تقييم)</span>' +
          '<span class="faint">·</span>' +
          '<span class="stat__hint num">2,360 طالب</span>' +
        "</div>" +
      "</div>" +

      '<div class="card card--tight" style="margin-top:12px">' +
        '<div class="between">' +
          '<div class="row gap10">' +
            '<div class="tavatar"><span>ك</span></div>' +
            '<div><div class="tname">أ. كريم عبد الله ' + '<span class="verified">' + ic("shield", 13) + "</span></div>" +
            '<div class="tmeta">مدرس فيزياء · 14 سنة خبرة</div></div>' +
          "</div>" +
          '<button class="btn btn--sm btn--ghost" type="button" data-go="teacher">الملف</button>' +
        "</div>" +
      "</div>" +

      '<div class="statgrid" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">التقييم</div><div class="stat__value num" style="font-size:17px">4.9</div></div>' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">الطلاب</div><div class="stat__value num" style="font-size:17px">2,360</div></div>' +
        '<div class="stat" style="padding:10px 11px"><div class="stat__label">إنجازك</div><div class="stat__value num" style="font-size:17px;color:var(--coral-3)">62%</div></div>' +
      "</div>" +

      '<div class="card card--dark" style="margin-top:12px;padding:14px">' +
        '<div class="between"><span style="font-size:11.5px;color:rgba(255,255,255,.7)">تقدمك في الكورس</span>' +
        '<span class="num" style="font-size:11.5px;font-weight:700">17 / 28 درس</span></div>' +
        '<div class="progress progress--dark"><i style="width:62%"></i></div>' +
        '<div class="between" style="margin-top:8px">' +
          '<span style="font-size:9.5px;color:rgba(255,255,255,.5)">آخر فتح: النهاردة ٢:٤٥ م</span>' +
          '<span style="font-size:9.5px;color:rgba(255,255,255,.5)">متبقي 11 درس</span>' +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("عن الكورس", "", "") +
        '<p style="font-size:11.5px;color:var(--muted);line-height:1.85">' + esc(c.desc) + "</p>" +
      "</div>" +

      '<div class="sect">' + sect("المحتوى", "", "4 فصول · 28 درس · 16 ساعة") +
        '<div class="rows">' + chapters + "</div>" +
      "</div>" +

      '<div class="sect">' + sect("التقييمات", "كل التقييمات", "") +
        '<div class="card card--flat">' +
          '<div class="between">' +
            '<div><div class="kpi num" style="font-size:30px">4.9</div><div class="stat__hint">من 441 تقييم</div></div>' +
            '<div style="flex:1;margin-inline-start:16px">' +
              [92, 6, 1, 0, 1].map(function (p, i) {
                return '<div class="row gap6" style="margin-bottom:4px">' +
                  '<span class="num" style="font-size:9px;color:var(--faint);width:8px">' + (5 - i) + "</span>" +
                  '<div class="progress" style="margin:0;flex:1"><i style="width:' + p + '%"></i></div>' +
                  '<span class="num" style="font-size:8.5px;color:var(--faint);width:22px;text-align:left">' + p + "%</span></div>";
              }).join("") +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>" +

      U.brandfoot() +
      "</div>" +

      '<div class="cta">' +
        '<div class="cta__price"><b>240 <span style="font-size:10px;font-weight:600">ج.م</span></b><span>مشترك · حتى يونيو 2027</span></div>' +
        '<button class="btn btn--primary" type="button" data-go="lesson">' + ic("play", 15) + " كمّل الدرس 14</button>" +
      "</div>" +
      "</div>"
    );
  }

  /* ---------------- 4. الدرس ---------------- */
  function lesson() {
    var acts = [
      ["ملاحظات", "file"], ["مرفقات", "book"], ["أسئلة", "users"], ["تنزيل", "download"]
    ].map(function (a) {
      return '<button class="card card--tight" type="button" style="flex:1;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:5px" data-toast="' + a[0] + '">' +
        '<span style="color:var(--ink-2)">' + ic(a[1], 17) + "</span>" +
        '<span style="font-size:9.5px;font-weight:600;color:var(--muted)">' + a[0] + "</span></button>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ back: "course", title: "الفيزياء الحديثة", sub: "الدرس 14 من 28", actions:
        '<button class="iconbtn" type="button" aria-label="المزيد">' + ic("more", 16) + "</button>" }) +
      '<div class="scroll scroll--cta">' +

      '<div class="player">' +
        '<span class="player__badge">1080p</span>' +
        '<button class="player__play" type="button" data-toast="الفيديو هيكمّل من 18:24">' + ic("play", 22) + "</button>" +
        '<div class="player__bar">' +
          '<div class="player__track"><i></i></div>' +
          '<div class="player__times"><span>18:24</span><span>21:15</span></div>' +
        "</div>" +
      "</div>" +

      '<div style="margin-top:14px">' +
        '<h1 style="font-size:16.5px;font-weight:800;letter-spacing:-.02em;line-height:1.4">ظاهرة كومبتون — الشرح الكامل</h1>' +
        '<div class="course__meta" style="margin-top:4px"><span>الفصل الثاني · الكوانتم</span><i></i>' +
        '<span class="num">21:15 دقيقة</span><i></i><span>أ. كريم عبد الله</span></div>' +
      "</div>" +

      '<div class="row gap8" style="margin-top:12px">' + acts + "</div>" +

      '<div class="segment" style="margin-top:14px">' +
        '<button type="button" data-seg class="is-on">نظرة عامة</button>' +
        '<button type="button" data-seg>ملاحظاتي <span class="num">3</span></button>' +
        '<button type="button" data-seg>المرفقات <span class="num">2</span></button>' +
      "</div>" +

      '<div class="card" style="margin-top:12px">' +
        '<div class="eyebrow">ملخص الدرس</div>' +
        '<p style="font-size:11.5px;color:var(--muted);line-height:1.9;margin-top:6px">' +
          "ظاهرة كومبتون هي تشتت فوتون على إلكترون حر، وفيه بيزيد الطول الموجي للفوتون على حساب طاقة الإلكترون. الدرس بيشرح التجربة خطوة بخطوة، ويطلع منها القانون، وبعدها بيحل 4 مسائل على نفس النمط اللي بييجي في الامتحان." +
        "</p>" +
        '<div style="margin-top:12px;display:flex;flex-direction:column;gap:7px">' +
          ["تجربة كومبتون والجهاز المستخدم", "استنتاج قانون كومبتون", "4 مسائل محلولة على النمط الوزاري"].map(function (x) {
            return '<div class="row gap8" style="font-size:11px;color:var(--ink-2)">' +
              '<span style="color:var(--coral);flex:0 0 14px">' + ic("check", 14) + "</span>" + esc(x) + "</div>";
          }).join("") +
        "</div>" +
        '<div class="hair" style="margin:12px 0"></div>' +
        '<div class="between">' +
          '<div><div style="font-size:10.5px;color:var(--faint)">مرفقات الدرس</div>' +
          '<div style="font-size:11.5px;font-weight:600;margin-top:2px">ملخص PDF · 4.2 MB</div></div>' +
          '<button class="btn btn--sm btn--ghost" type="button" data-go="library">فتح</button>' +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("الدرس التالي", "", "") +
        '<a class="card card--tight" href="#/quiz" style="display:block">' +
          '<div class="between">' +
            '<div class="row gap10">' +
              '<div class="rows__icon rows__icon--coral">' + ic("target", 16) + "</div>" +
              '<div><div style="font-size:11.5px;font-weight:700">اختبار سريع — الفصل الثاني</div>' +
              '<div class="stat__hint">10 أسئلة · 6 دقائق</div></div>' +
            "</div>" +
            '<span class="chev">' + ic("forward", 16) + "</span>" +
          "</div>" +
        "</a>" +
      "</div>" +

      '<div class="sect">' + sect("ملاحظاتك على الدرس", "", "") +
        '<div class="card card--flat"><div class="row gap8" style="font-size:11px;color:var(--muted)">' +
          ic("file", 15) + '<span>18:24 — “الطول الموجي بيتغير بمقدار h/mc (1 − cosθ)”</span>' +
        "</div></div>" +
      "</div>" +

      "</div>" +

      '<div class="cta">' +
        '<button class="btn btn--ghost" type="button" style="flex:0 0 46px;padding:0" aria-label="السابق">' + ic("back", 16) + "</button>" +
        '<button class="btn btn--primary" type="button" data-go="quiz">الدرس التالي · اختبار</button>' +
      "</div>" +
      "</div>"
    );
  }

  /* ---------------- 5. الاختبار ---------------- */
  function quiz() {
    var q = D.quiz;
    var letters = ["أ", "ب", "ج", "د"];
    var opts = q.options.map(function (o, i) {
      return '<button class="option' + (i === q.selected ? " is-picked" : "") + '" type="button" data-opt>' +
        '<span class="option__key">' + letters[i] + "</span>" +
        '<span class="option__t">' + esc(o) + "</span></button>";
    }).join("");

    var dots = "";
    for (var i = 1; i <= q.total; i++) {
      dots += '<i class="' + (i < q.index ? "done" : i === q.index ? "on" : "") + '"></i>';
    }

    return (
      '<div class="screen">' +
      topbar({ back: "lesson", title: "اختبار الفصل الثاني", sub: q.chapter, actions:
        '<span class="chip">' + ic("timer", 12) + '<span class="num">' + q.timer + "</span></span>" }) +
      '<div class="scroll scroll--cta">' +

      '<div class="between" style="margin:6px 2px 0">' +
        '<span class="eyebrow">السؤال ' + q.index + " من " + q.total + "</span>" +
        '<span class="stat__hint">درجة النجاح 60%</span>' +
      "</div>" +
      '<div class="quizdots">' + dots + "</div>" +

      '<div class="card card--dark" style="margin-top:14px;padding:16px">' +
        '<span class="chip chip--dark" style="font-size:9px">اختيار من متعدد</span>' +
        '<div style="font-size:15px;font-weight:700;line-height:1.75;margin-top:10px">' + esc(q.question) + "</div>" +
        '<div style="font-size:9.5px;color:rgba(255,255,255,.45);margin-top:8px">نقطة واحدة · الفصل الثاني</div>' +
      "</div>" +

      '<div style="margin-top:14px">' + opts + "</div>" +

      '<div class="row gap8" style="margin-top:4px;color:var(--faint);font-size:10px">' +
        ic("shield", 13) + "<span>" + esc(q.note) + "</span>" +
      "</div>" +

      '<div class="card card--flat" style="margin-top:14px">' +
        '<div class="between"><span style="font-size:11px;color:var(--muted)">إجاباتك حتى الآن</span>' +
        '<span class="num" style="font-size:11px;font-weight:700">2 من 10</span></div>' +
        '<div class="progress"><i style="width:20%"></i></div>' +
      "</div>" +

      "</div>" +

      '<div class="cta">' +
        '<button class="btn btn--ghost" type="button" data-toast="تم تخطي السؤال">تخطي</button>' +
        '<button class="btn btn--primary" type="button" data-toast="اتسجّل — السؤال 4">السؤال التالي</button>' +
      "</div>" +
      "</div>"
    );
  }

  /* ---------------- 6. الباقات ---------------- */
  function packages() {
    var cards = D.packages.map(function (p) {
      var feats = p.features.map(function (f) {
        return "<li>" + ic("check", 14) + "<span>" + esc(f) + "</span></li>";
      }).join("");
      return '<div class="pkg' + (p.featured ? " pkg--featured" : "") + '">' +
        (p.badge ? '<span class="pkg__badge">' + esc(p.badge) + "</span>" : "") +
        '<div style="margin-top:' + (p.badge ? "10px" : "0") + '">' +
          '<div class="pkg__name">' + esc(p.name) + "</div>" +
          '<div class="pkg__sub">' + esc(p.sub) + "</div>" +
        "</div>" +
        '<div class="pkg__price"><b class="num">' + n(p.price) + "</b><em>ج.م</em>" +
          '<s class="num">' + n(p.oldPrice) + "</s>" +
          '<span class="chip ' + (p.featured ? "chip--dark" : "chip--coral") + '" style="margin-inline-start:auto;font-size:9px">وفّر ' + p.save + "</span>" +
        "</div>" +
        '<ul class="pkg__feat">' + feats + "</ul>" +
        '<div class="pkg__meta"><span class="num">' + p.courses + " كورسات</span><span class=\"num\">" + p.lessons + " درس</span><span class=\"num\">" + p.hours + " ساعة</span></div>" +
        '<button class="btn ' + (p.featured ? "btn--primary" : "btn--dark") + ' btn--block" type="button" style="margin-top:13px" data-go="checkout">اشترك في الباقة</button>' +
      "</div>";
    }).join("");

    return (
      '<div class="screen">' +
      topbar({ title: "الباقات", sub: "الترم الأول 2026 / 2027" }) +
      '<div class="scroll scroll--pad">' +

      '<div class="card card--dark" style="padding:16px">' +
        '<div class="between">' +
          "<div>" +
            '<div class="hero__label">وفّر في الترم</div>' +
            '<div class="hero__value num" style="font-size:34px">330<small>ج.م</small></div>' +
            '<div class="hero__note">أعلى توفير في باقة الترم الكامل</div>' +
          "</div>" +
          '<div style="text-align:left">' +
            '<div class="num" style="font-size:11px;color:rgba(255,255,255,.6)">1,150 ج.م</div>' +
            '<div style="font-size:9.5px;color:rgba(255,255,255,.4)">بدل 1,480</div>' +
          "</div>" +
        "</div>" +
      "</div>" +

      '<div class="sect">' + sect("اختار الباقة", "", "كل الباقات تشمل الملفات والاختبارات") + cards + "</div>" +

      '<div class="card card--flat">' +
        '<div class="eyebrow">كل الباقات تشمل</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:9px">' +
          ["مشاهدة غير محدودة طول الترم", "بنوك أسئلة واختبارات بعد كل فصل", "ملفات ومذكرات PDF قابلة للتنزيل", "متابعة تقدم أسبوعية على حسابك"].map(function (x) {
            return '<div class="row gap8" style="font-size:11px;color:var(--muted)">' +
              '<span style="color:var(--coral);flex:0 0 14px">' + ic("check", 14) + "</span>" + esc(x) + "</div>";
          }).join("") +
        "</div>" +
      "</div>" +

      '<p class="stat__hint" style="text-align:center;margin-top:12px">الأسعار بالجنيه المصري وتشمل ضريبة القيمة المضافة · إلغاء خلال 14 يوم</p>' +

      U.brandfoot() +
      "</div>" +
      tabbar("packages") +
      "</div>"
    );
  }

  U.register([
    { id: "home", name: "الرئيسية", render: home },
    { id: "courses", name: "الكورسات", render: courses },
    { id: "course", name: "تفاصيل كورس", render: course },
    { id: "lesson", name: "الدرس / الفيديو", render: lesson },
    { id: "quiz", name: "الاختبار", render: quiz },
    { id: "packages", name: "الباقات", render: packages }
  ]);
})();
