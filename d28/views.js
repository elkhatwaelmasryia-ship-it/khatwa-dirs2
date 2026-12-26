/* ============================================================
   d28 — الشاشات (1/2): البداية، الدخول، الرئيسية، الكورسات،
   تفاصيل الكورس، الدرس، الكويز، النتيجة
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

  function crow(c, course, i) {
    var meta = '<span>' + course.tag.split("·")[0].trim() + '</span>' +
      '<span class="sep"></span><span>' + course.lessons + ' درس</span>' +
      '<span class="sep"></span><span>' + course.hours + ' ساعة</span>';
    var right = course.enrolled
      ? '<span class="pct tnum">' + course.progress + '%</span>'
      : '<span class="price tnum">' + course.price + ' <em>ج.م</em></span>';
    return '<a class="crow" href="#/course/' + course.id + '">' +
      '<span class="idx tnum">' + (i < 9 ? "0" : "") + (i + 1) + '</span>' +
      '<span class="mid">' +
        '<h3 class="title">' + course.title + '</h3>' +
        '<p class="meta">' + meta + '</p>' +
        (course.enrolled ? c.bar(course.progress) : '') +
      '</span>' +
      '<span class="right">' + right + '</span>' +
      '</a>';
  }

  function teacherRow(c, t) {
    return '<a class="lrow" href="#/teacher/' + t.id + '">' +
      '<span class="mono">' + t.initial + '</span>' +
      '<span class="grow"><span class="t">' + t.name + '</span>' +
      '<span class="s">' + t.subject + ' · ' + t.students.toLocaleString("en-US") + ' طالب</span></span>' +
      '<span class="end"><span class="val tnum">' + t.rating + '</span>' + c.ic("next") + '</span>' +
      '</a>';
  }

  /* ---------------- 01 · البداية ---------------- */
  window.VIEWS.start = function (arg, c) {
    return '<section class="pad start">' +
      '<div class="start-top"><span class="micro">AL-KHOTWA ACADEMY</span>' +
      '<span class="micro ar">منصة تعليمية</span></div>' +
      '<img class="logo start-logo" src="logo.png" alt="الخطوة أكاديمي">' +
      '<h1 class="d1 start-h">كل خطوة<br>بتبني<br><span class="grad">مستقبلك</span></h1>' +
      '<p class="lead start-lead">فيزياء، كيمياء، أحياء وبرمجة — دروس قصيرة، كويز بعد كل درس، ومتابعة تقولك إنت فين بالظبط.</p>' +
      '<a class="btn btn-blue" href="#/home">يلا نبدأ</a>' +
      '<button class="btn-quiet center start-alt" type="button" data-act="go" data-val="#/login">عندك حساب؟ سجّل الدخول</button>' +
      '<div class="start-foot"><span class="micro" dir="ltr">EST. 2014 · 48,000 STUDENTS</span></div>' +
      '</section>';
  };

  /* ---------------- 02 · تسجيل الدخول ---------------- */
  window.VIEWS.login = function (arg, c) {
    return '<section class="pad" style="padding-top:24px">' +
      '<span class="micro">SIGN IN</span>' +
      '<h1 class="d2 mt10">ادخل على<br>حسابك</h1>' +
      '<p class="lead mt14">فاضل خطوة واحدة وترجع من حيث وقفت.</p>' +
      '<div class="mt24">' +
        '<div class="field has-suffix"><label for="phone">رقم الموبايل</label>' +
        '<span class="suffix">+20</span><input id="phone" inputmode="tel" autocomplete="tel" placeholder="100 123 4567"></div>' +
        '<div class="field mt18"><label for="pass">كلمة المرور</label>' +
        '<input id="pass" type="password" autocomplete="current-password" placeholder="••••••••"></div>' +
      '</div>' +
      '<div class="row-between mt14"><a class="linkline" href="#/login">نسيت كلمة المرور؟</a>' +
      '<span class="micro">SECURE · SSL</span></div>' +
      '<button class="btn btn-blue mt24" type="button" data-act="go" data-val="#/home">دخول</button>' +
      '<div class="divider"><span>أو</span></div>' +
      '<div class="stack">' +
        '<button class="btn btn-ghost" type="button" data-act="go" data-val="#/home">الدخول بجوجل</button>' +
        '<button class="btn btn-ghost" type="button" data-act="go" data-val="#/home">الدخول بآبل</button>' +
      '</div>' +
      '<p class="center mut mt24" style="font-size:13px">ما عندكش حساب؟ ' +
      '<a class="blue" style="font-weight:700" href="#/start">اعمل حساب جديد</a></p>' +
      '</section>';
  };

  /* ---------------- 03 · الرئيسية ---------------- */
  window.VIEWS.home = function (arg, c) {
    var s = c.D.student;
    var phys = c.D.courses[0];
    var rows = c.D.courses.filter(function (x) { return x.enrolled; })
      .map(function (x) { return crow(c, x, c.D.courses.indexOf(x)); }).join("");

    return '<section class="pad" style="padding-top:6px">' +
      '<div class="panel-dark hero">' +
        '<div class="hero-top"><span class="micro">WEEK 09 · PHYSICS</span>' +
        '<span class="pct tnum">' + s.overall + '%</span></div>' +
        '<h1 class="d1 hero-h">كمّل<br>من حيث<br><span class="hero-blue">وقفت</span></h1>' +
        '<div class="hero-card">' +
          '<span class="t">الدرس 7 — الحركة الدائرية</span>' +
          '<span class="m">18 دقيقة · أ. كريم عبد الله</span>' +
          c.bar(s.overall, "bar-dark") +
        '</div>' +
        '<a class="btn btn-blue" href="#/lesson/l7">افتح الدرس ' + c.ic("next") + '</a>' +
      '</div>' +

      '<div class="kpis">' +
        '<div class="kpi"><div class="v tnum">' + s.lessonsDone + '</div><span class="k">درس مكتمل</span></div>' +
        '<div class="kpi"><div class="v tnum">' + s.hours + '<em>س</em></div><span class="k">وقت مشاهدة</span></div>' +
        '<div class="kpi"><div class="v tnum">' + s.overall + '<em>%</em></div><span class="k">نسبة الإنجاز</span></div>' +
      '</div>' +

      '<div class="sec">' +
        '<div class="sec-head"><h2 class="h-sec">كورساتك</h2>' +
        '<a class="linkline" href="#/courses">الكل ' + c.ic("next") + '</a></div>' +
        rows +
      '</div>' +

      '<div class="sec">' +
        '<a class="panel-dark band" href="#/packages">' +
          '<div><span class="micro">SUBSCRIPTION</span>' +
          '<h3 class="band-h">باقة الترم</h3>' +
          '<p class="band-p">كل الكورسات · 4 شهور · جلسات مباشرة</p></div>' +
          '<div class="band-end"><div class="band-price tnum">899 <em>ج.م</em></div>' +
          '<span class="band-cta">اشترك ' + c.ic("next") + '</span></div>' +
        '</a>' +
      '</div>' +

      '<div class="sec">' +
        '<div class="sec-head"><h2 class="h-sec">مدرسين</h2>' +
        '<a class="linkline" href="#/teachers">الكل ' + c.ic("next") + '</a></div>' +
        teacherRow(c, c.D.teachers[0]) + teacherRow(c, c.D.teachers[1]) +
      '</div>' +

      '<div class="sec-tight mt24">' +
        '<a class="lrow" href="#/store" style="border-top:1px solid var(--line)">' +
          '<span class="mono sm">' + c.ic("book") + '</span>' +
          '<span class="grow"><span class="t">المتجر</span>' +
          '<span class="s">كتب وملازم ومستلزمات الدراسة</span></span>' +
          '<span class="end">' + c.ic("next") + '</span>' +
        '</a>' +
      '</div>' +

      foot(c) +
      '</section>';
  };

  /* ---------------- 04 · الكورسات ---------------- */
  window.VIEWS.courses = function (arg, c) {
    var chips = [
      { id: "all", label: "الكل" },
      { id: "sec", label: "ثانوية عامة" },
      { id: "code", label: "برمجة" },
      { id: "skills", label: "مهارات" }
    ];
    var list = c.D.courses.filter(function (x) {
      return c.state.chip === "all" || x.track === c.state.chip;
    });
    var rows = list.length
      ? list.map(function (x) { return crow(c, x, c.D.courses.indexOf(x)); }).join("")
      : '<div class="empty"><span class="micro">EMPTY</span><p class="lead mt10">مفيش كورسات في القسم ده لسه. أول كورس بينزل هنا أول ما يجهز.</p></div>';

    return '<section class="pad" style="padding-top:8px">' +
      '<div class="row-between"><h1 class="d2">الكورسات</h1>' +
      '<span class="micro tnum" dir="ltr">0' + c.D.courses.length + ' COURSES</span></div>' +
      '<p class="lead mt10">كل كورس مقسوم لدروس قصيرة، وكويز بعد كل درس بيحسب في تقدمك.</p>' +
      '<a class="searchbar mt18" href="#/search">' + c.ic("search") + '<span>ابحث في الكورسات والمدرسين</span></a>' +
      '<div class="chips mt18">' + chips.map(function (ch) {
        return '<button class="chip' + (c.state.chip === ch.id ? " on" : "") + '" type="button" ' +
          'data-act="chip" data-val="' + ch.id + '">' + ch.label + '</button>';
      }).join("") + '</div>' +
      '<div class="mt6">' + rows + '</div>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 05 · تفاصيل الكورس ---------------- */
  window.VIEWS.course = function (id, c) {
    var k = c.cById(id);
    var t = c.tById(k.teacher);
    var chapters = k.chapters.map(function (ch, i) {
      var open = !!c.state.chapters[i];
      var lessons = ["مقدمة الدرس", "الشرح الأساسي", "مسائل محلولة", "تدريب سريع"];
      var inner = '<div class="chapter-body">' + lessons.map(function (nm, j) {
        var state = i < 2 ? "done" : (i === 2 && j === 0 ? "now" : "locked");
        return '<div class="lesson-row">' +
          '<span class="lno tnum">' + (j + 1) + '</span>' +
          '<span class="lname">' + nm + ' — ' + ch.title + '</span>' +
          '<span class="lend">' + (state === "done" ? '<span class="tick">' + c.ic("check") + '</span>'
            : state === "now" ? '<span class="tag">التالي</span>' : '<span class="lock">' + c.ic("lock") + '</span>') + '</span>' +
          '</div>';
      }).join("") + '</div>';

      return '<div class="chapter' + (open ? " open" : "") + '">' +
        '<button class="chapter-head" type="button" data-act="chapter" data-val="' + i + '">' +
        '<span class="chno tnum">' + (i + 1 < 10 ? "0" : "") + (i + 1) + '</span>' +
        '<span class="chmain"><span class="cht">' + ch.title + '</span>' +
        '<span class="chs">' + ch.count + ' دروس · ' + (ch.done ? ch.done + ' مكتمل' : 'لسه مفتوحش') + '</span></span>' +
        '<span class="chev">' + c.ic("next") + '</span></button>' + (open ? inner : "") + '</div>';
    }).join("");

    return '<section class="pad" style="padding-top:6px">' +
      '<div class="panel-dark course-hero">' +
        '<span class="micro">' + k.tag + '</span>' +
        '<h1 class="d1 course-title">' + k.title + '</h1>' +
        '<p class="lead course-sub">' + k.short + '</p>' +
        '<div class="course-meta">' +
          '<span><b class="tnum">' + k.rating + '</b> تقييم</span><span class="sep"></span>' +
          '<span><b class="tnum">' + k.students.toLocaleString("en-US") + '</b> طالب</span><span class="sep"></span>' +
          '<span><b class="tnum">' + k.lessons + '</b> درس</span>' +
        '</div>' +
      '</div>' +

      '<div class="price-row">' +
        '<div><span class="micro">' + (k.enrolled ? "أنت مشترك" : "سعر الكورس") + '</span>' +
        '<div class="price-big tnum">' + (k.enrolled ? "68<em>%</em>" : k.price + ' <em>ج.م</em>') + '</div></div>' +
        (k.enrolled ? '<span class="tag">مشترك</span>'
          : (k.was ? '<span class="was tnum">' + k.was + ' ج.م</span>' : '')) +
      '</div>' +
      (k.enrolled
        ? '<a class="btn btn-blue" href="#/lesson/l7">كمّل من الدرس 7 ' + c.ic("next") + '</a>'
        : '<button class="btn btn-blue" type="button" data-act="go" data-val="#/checkout">اشترك في الكورس</button>') +

      '<div class="sec">' +
        '<div class="sec-head"><h2 class="h-sec">المحتوى</h2>' +
        '<span class="micro tnum">' + k.chapters.length + ' CHAPTERS</span></div>' +
        '<div class="chapters">' + chapters + '</div>' +
      '</div>' +

      '<div class="sec">' +
        '<div class="sec-head"><h2 class="h-sec">المدرس</h2></div>' +
        teacherRow(c, t) +
      '</div>' +

      '<div class="sec">' +
        '<div class="sec-head"><h2 class="h-sec">عن الكورس</h2></div>' +
        '<p class="lead">' + k.about + '</p>' +
        '<div class="pill-note mt14">' + c.ic("shield") + '<span>الدفع آمن · استرداد خلال 7 أيام لو ماحضرتش أول درس</span></div>' +
      '</div>' +
      foot(c) +
      '</section>';
  };

  /* ---------------- 06 · الدرس ---------------- */
  window.VIEWS.lesson = function (id, c) {
    var k = c.D.courses[0];
    var cur = k.current;
    var tabs = ["المرفقات", "الكويز", "ملاحظات"];
    var t = c.state.tab;
    var body;
    if (t === 0) {
      body = '<div class="files">' +
        '<a class="lrow" href="#/lesson/l7"><span class="mono sm">' + c.ic("download") + '</span>' +
        '<span class="grow"><span class="t">ملزمة الحركة الدائرية</span><span class="s">PDF · 12 صفحة · 2.4 MB</span></span></a>' +
        '<a class="lrow" href="#/lesson/l7"><span class="mono sm">' + c.ic("download") + '</span>' +
        '<span class="grow"><span class="t">مسائل محلولة — 18 مسألة</span><span class="s">PDF · 6 صفحات · 1.1 MB</span></span></a>' +
        '</div>';
    } else if (t === 1) {
      body = '<div class="quiz-card">' +
        '<span class="micro">QUIZ · 5 QUESTIONS</span>' +
        '<h3 class="d3 mt10">كويز الدرس 7</h3>' +
        '<p class="lead mt6">5 أسئلة على الحركة الدائرية — الدرجة بتتحسب في تقدمك.</p>' +
        '<a class="btn btn-blue mt18" href="#/quiz">ابدأ الكويز ' + c.ic("next") + '</a>' +
        '</div>';
    } else {
      body = '<div class="note-box">' +
        '<span class="micro">NOTE · 02:14</span>' +
        '<p class="lead mt10">العجلة المركزية مابتغيّرش السرعة، بتغيّر اتجاهها. عشان كده الجسم بيكمّل في دايرة.</p>' +
        '<button class="btn-quiet" type="button" data-act="toast" data-msg="اتحفظت في ملاحظاتك">حفظ الملاحظة</button>' +
        '</div>';
    }

    return '<section class="pad" style="padding-top:8px">' +
      '<div class="row-between"><span class="micro tnum">LESSON 07 / 48</span>' +
      '<span class="micro ar">' + k.title + '</span></div>' +
      '<div class="mt10">' + c.bar(68) + '</div>' +
      '<div class="player mt18">' +
        '<span class="hd">HD</span>' +
        '<button class="play" type="button" data-act="play" aria-label="تشغيل">' + c.ic("play") + '</button>' +
        '<span class="scrub"><i></i></span>' +
        '<span class="dur tnum">06:12 / 18:24</span>' +
      '</div>' +
      '<span class="micro mt18">الدرس 7 — الحركة الدائرية</span>' +
      '<h1 class="d3 mt6">العجلة المركزية<br>وقوة الجذب</h1>' +
      '<p class="lead mt10">إزاي جسم بيكمّل في دايرة بسرعة ثابتة وبرضه عنده عجلة؟ الحصة دي بتفكك الفكرة من التجربة، وبعدها مسائل على قانون a = v²/r.</p>' +
      '<div class="actions">' +
        '<button class="act" type="button" data-act="toast" data-msg="اتضاف للمحفوظات">' + c.ic("bookmark") + '<span>حفظ</span></button>' +
        '<button class="act" type="button" data-act="toast" data-msg="الملاحظة اتفتحت">' + c.ic("note") + '<span>ملاحظة</span></button>' +
        '<button class="act" type="button" data-act="toast" data-msg="بدأ التحميل">' + c.ic("download") + '<span>تحميل</span></button>' +
      '</div>' +
      '<div class="tabs mt24">' + tabs.map(function (nm, i) {
        return '<button type="button" class="' + (i === t ? "on" : "") + '" data-act="tab" data-val="' + i + '">' + nm + '</button>';
      }).join("") + '</div>' +
      '<div class="mt14">' + body + '</div>' +
      '<a class="next-lesson mt24" href="#/lesson/l8">' +
        '<span class="micro">التالي</span>' +
        '<span class="nl-t">الدرس 8 — الجاذبية الكونية</span>' +
        '<span class="nl-m">16:40 · أ. كريم عبد الله</span>' +
      '</a>' +
      '</section>';
  };

  /* ---------------- 07 · الكويز ---------------- */
  window.VIEWS.quiz = function (arg, c) {
    var q = c.D.quiz;
    var i = c.state.quiz.i;
    var item = q.questions[i];
    var dots = q.questions.map(function (_, j) {
      return '<i class="' + (j <= i ? "on" : "") + '"></i>';
    }).join("");

    return '<section class="pad" style="padding-top:16px">' +
      '<div class="row-between"><span class="micro">QUIZ · ' + q.latin + '</span>' +
      '<span class="micro tnum" dir="ltr">' + (i + 1) + " / " + q.questions.length + '</span></div>' +
      '<div class="step-dots mt14">' + dots + '</div>' +
      '<span class="micro mt24">' + q.lesson + '</span>' +
      '<h1 class="q-text mt10">' + item.q + '</h1>' +
      '<div class="mt18">' + item.options.map(function (op, j) {
        return '<button class="opt' + (c.state.quiz.sel === j ? " on" : "") + '" type="button" data-act="opt" data-val="' + j + '">' +
          '<span class="mark">' + c.ic("check") + '</span><span>' + op + '</span></button>';
      }).join("") + '</div>' +
      '<button class="btn btn-blue mt24" type="button" data-act="quiz-next">' +
        (i + 1 < q.questions.length ? "تأكيد والانتقال" : "خلّص الكويز") + '</button>' +
      '<p class="pill-note mt14">' + c.ic("info") + '<span>الدرجة بتتحسب في تقدمك، وتقدر تعيد الكويز مرة واحدة.</span></p>' +
      '</section>';
  };

  /* ---------------- 08 · النتيجة ---------------- */
  window.VIEWS.result = function (arg, c) {
    var q = c.D.quiz;
    var ans = c.state.quiz.answers;
    var correct = 0;
    q.questions.forEach(function (it, i) { if (ans[i] === it.answer) correct++; });
    if (!ans.length) correct = 4;
    var total = q.questions.length;
    var pct = Math.round((correct / total) * 100);

    var review = q.questions.map(function (it, i) {
      var ok = ans[i] === it.answer;
      if (!ans.length) ok = i < 4;
      return '<div class="rev-row">' +
        '<span class="rev-ic ' + (ok ? "ok" : "no") + '">' + c.ic(ok ? "check" : "close") + '</span>' +
        '<span class="rev-q">' + it.q + '</span></div>';
    }).join("");

    return '<section class="pad center" style="padding-top:28px">' +
      '<span class="micro">RESULT · LESSON 07</span>' +
      '<div class="mega tnum">' + pct + '<em>%</em></div>' +
      '<p class="lead mt14">' + correct + ' صح من ' + total + ' — راجع الأسئلة اللي غلطت فيها، وأعد الكويز عشان تثبّت الفكرة.</p>' +
      '<div class="kpis mt24">' +
        '<div class="kpi"><div class="v tnum">' + correct + '</div><span class="k">إجابة صح</span></div>' +
        '<div class="kpi"><div class="v tnum">' + (total - correct) + '</div><span class="k">إجابة خطأ</span></div>' +
        '<div class="kpi"><div class="v tnum">12<em>د</em></div><span class="k">وقت الحل</span></div>' +
      '</div>' +
      '<div class="review mt24">' + review + '</div>' +
      '<a class="btn btn-blue mt24" href="#/lesson/l8">التالي: الدرس 8 ' + c.ic("next") + '</a>' +
      '<button class="btn-quiet center mt14" type="button" data-act="quiz-restart" style="display:block;margin:14px auto 0">أعد المحاولة</button>' +
      '</section>';
  };
})();
