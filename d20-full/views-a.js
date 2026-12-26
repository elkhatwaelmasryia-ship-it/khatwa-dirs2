/* الشاشات — جزء أ: الترحيب، الدخول، الدور، إنشاء الحساب، الرئيسية، كورساتي، الكورسات، صفحة الكورس */
const V = {};

/* ---------- شاشة الترحيب ---------- */
V.splash = function(){
  return '<div class="splash">' +
    '<div class="plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
    '<h1>كل خطوة بتبني مستقبلك</h1>' +
    '<p>منصة الخطوة أكاديمي — كورسات الثانوية العامة مع نخبة المدرسين، ومتابعة حقيقية لتقدّمك.</p>' +
    '<div class="load"><i></i></div>' +
    '<button class="btn primary" style="margin-top:8px;min-width:186px" data-go="login">يلا نبدأ</button>' +
    '<p class="tiny" style="margin-top:14px">الإصدار 2.0 · الخطوة أكاديمي</p>' +
  '</div>';
};

/* ---------- تسجيل الدخول ---------- */
V.login = function(){
  return '<div class="screen tight">' +
    '<div class="auth-head">' +
      '<div class="plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
      '<h2 style="margin:0 0 4px;font-size:17px">أهلاً بيك تاني</h2>' +
      '<p class="small muted" style="margin:0">ادخل رقمك وكلمة السر وابدأ من حيث ما سبت</p>' +
    '</div>' +
    '<div class="sec" style="margin-top:6px">' +
      '<div class="field"><label>رقم الموبايل</label>' +
        '<input class="input num" type="tel" dir="ltr" value="0106 138 6911" aria-label="رقم الموبايل"></div>' +
      '<div class="field"><label>كلمة السر</label>' +
        '<input class="input" type="password" value="khatwa2026" aria-label="كلمة السر"></div>' +
      '<div class="inline" style="justify-content:flex-end;margin:-4px 0 12px">' +
        '<button class="btn ghost sm" data-act="soon">نسيت كلمة السر؟</button>' +
      '</div>' +
      '<button class="btn primary block" data-go="home">دخول</button>' +
      '<div class="sso">' +
        '<button class="btn" data-act="soon">' + solid('google', 17) + ' Google</button>' +
        '<button class="btn" data-act="soon">' + solid('apple', 17) + ' Apple</button>' +
      '</div>' +
      '<div class="inline" style="justify-content:center;gap:6px;margin-top:16px">' +
        '<span class="tiny">معندكش حساب؟</span>' +
        '<button class="btn ghost sm" data-go="role">اعمل حساب جديد</button>' +
      '</div>' +
      '<div class="inline" style="justify-content:center;margin-top:6px">' +
        '<button class="btn ghost sm" data-go="role">الدخول كولي أمر أو مدرس</button>' +
      '</div>' +
    '</div>' +
    '<p class="tiny center" style="margin-top:20px">بالدخول أنت موافق على شروط الاستخدام وسياسة الخصوصية</p>' +
  '</div>';
};

/* ---------- اختيار الدور ---------- */
V.role = function(){
  const roles = [
    { id: 'student', t: 'طالب', s: 'كورساتك، درجاتك وتقدّمك', i: 'user' },
    { id: 'parent', t: 'ولي أمر', s: 'متابعة تقدّم ابنك ومدفوعاته', i: 'users' },
    { id: 'teacher', t: 'مدرس', s: 'كورساتك وطلابك وحصصك', i: 'award' }
  ];
  return '<div class="screen tight">' +
    '<h2 class="headline" style="margin-top:8px">هتدخل المنصة إزاي؟</h2>' +
    '<p class="sub-line" style="margin-bottom:18px">اختار نوع الحساب، وكل نوع ليه شاشاته وصلاحياته.</p>' +
    roles.map(r =>
      '<button class="pick' + (S.role === r.id ? ' on' : '') + '" data-act="role" data-v="' + r.id + '">' +
        '<span class="ico">' + icon(r.i, 19) + '</span>' +
        '<span class="grow"><b>' + r.t + '</b><span class="tiny">' + r.s + '</span></span>' +
        '<span class="tick">' + icon('check', 13) + '</span>' +
      '</button>'
    ).join('') +
    '<div class="soft-note" style="margin-top:8px">' + icon('shield', 15) +
      '<span>بياناتك محفوظة على حساب المنصة بس، ومش بتظهر لأي طالب تاني.</span></div>' +
    '<button class="btn primary block" style="margin-top:18px" data-go="signup">كمّل</button>' +
    '<div class="center" style="margin-top:12px">' +
      '<button class="btn ghost sm" data-go="login">عندي حساب — سجّل الدخول</button>' +
    '</div>' +
  '</div>';
};

/* ---------- إنشاء حساب (٣ خطوات) ---------- */
V.signup = function(args){
  if(args && args[0]) S.signup.step = Math.min(3, Math.max(1, Number(args[0])));
  const sg = S.signup;
  const steps = [['المرحلة', 1], ['نوع المدرسة', 2], ['المسار', 3]];
  const step = sg.step;

  const stepper = '<div class="steps">' + steps.map(s =>
    '<div class="step' + (step === s[1] ? ' on' : (step > s[1] ? ' done' : '')) + '">' +
      '<i>' + (step > s[1] ? '✓' : s[1]) + '</i><span>' + s[0] + '</span></div>'
  ).join('') + '</div>';

  let body = '';
  if(step === 1){
    body = '<h2 class="headline">أنت في أنهي مرحلة؟</h2>' +
      '<p class="sub-line" style="margin-bottom:16px">هنعرضلك الكورسات والمنهج المناسب لمرحلتك.</p>' +
      DB.signup.stages.map(s =>
        '<button class="pick' + (sg.stage === s.id ? ' on' : '') + '" data-act="pickStage" data-v="' + s.id + '">' +
          '<span class="ico">' + icon(s.icon, 19) + '</span>' +
          '<span class="grow"><b>' + s.t + '</b><span class="tiny">' + s.s + '</span></span>' +
          '<span class="tick">' + icon('check', 13) + '</span>' +
        '</button>'
      ).join('');
  } else if(step === 2){
    body = '<h2 class="headline">نوع مدرستك إيه؟</h2>' +
      '<p class="sub-line" style="margin-bottom:16px">عشان نظبط لغة الشرح والمنهج اللي بيتدرّس.</p>' +
      DB.signup.schools.map(s =>
        '<button class="pick' + (sg.school === s.id ? ' on' : '') + '" data-act="pickSchool" data-v="' + s.id + '">' +
          '<span class="ico">' + icon(s.icon, 19) + '</span>' +
          '<span class="grow"><b>' + s.t + '</b><span class="tiny">' + s.s + '</span></span>' +
          '<span class="tick">' + icon('check', 13) + '</span>' +
        '</button>'
      ).join('');
  } else {
    const stage = DB.signup.stages.filter(x => x.id === sg.stage)[0] || DB.signup.stages[2];
    const school = DB.signup.schools.filter(x => x.id === sg.school)[0] || DB.signup.schools[0];
    body = '<h2 class="headline">شعبتك أو شهادتك؟</h2>' +
      '<p class="sub-line" style="margin-bottom:16px">آخر خطوة، وبعدها الكورسات تفتح على طول.</p>' +
      DB.signup.tracks.map(t =>
        '<button class="pick' + (sg.track === t.id ? ' on' : '') + '" data-act="pickTrack" data-v="' + t.id + '">' +
          '<span class="ico">' + icon(t.icon, 19) + '</span>' +
          '<span class="grow"><b>' + t.t + '</b><span class="tiny">' + t.s + '</span></span>' +
          '<span class="tick">' + icon('check', 13) + '</span>' +
        '</button>'
      ).join('') +
      '<div class="card press" style="padding:13px;margin-top:6px">' +
        '<div class="kv"><span>المرحلة</span><b>' + stage.t + '</b></div>' +
        '<div class="kv"><span>نوع المدرسة</span><b>' + school.t + '</b></div>' +
        '<div class="kv"><span>المسار</span><b>' + (DB.signup.tracks.filter(x => x.id === sg.track)[0] || { t: 'لسه مختارش' }).t + '</b></div>' +
      '</div>' +
      '<div class="soft-note" style="margin-top:10px">' + icon('target', 15) +
        '<span>لو شهادتك أجنبية (IGCSE / American)، المنصة بتجهّزلك مسار المعادلة مع المواد المطلوبة من الوزارة.</span></div>';
  }

  const cta = step === 3
    ? '<button class="btn primary block" style="margin-top:16px" data-act="finishSignup">إنشاء الحساب</button>'
    : '<button class="btn block" style="margin-top:16px" data-act="signupBack">رجوع</button>';

  return '<div class="screen tight">' +
    stepper + body + cta +
    '<p class="tiny center" style="margin-top:14px">خطوة <span class="num">' + step + '</span> من <span class="num">3</span> · تقدر تعدّل أي وقت</p>' +
  '</div>';
};

/* ---------- الرئيسية ---------- */
V.home = function(){
  const u = DB.user;
  const mine = DB.courses.filter(c => isEnrolled(c));
  const cur = mine[0] || DB.courses[0];
  const all = flatLessons(cur);
  const nextLesson = all.filter(l => !(l.done || isDone(cur.id, l.n)))[0] || all[0];
  const locked = DB.courses.filter(c => !isEnrolled(c)).slice(0, 2);
  const max = Math.max.apply(null, DB.week.map(w => w.v));

  return '<div class="screen">' +
    '<div class="row">' +
      '<span class="ava md acc">أم</span>' +
      '<div class="grow"><b style="font-size:15px">أهلاً بيك، ' + u.short + '</b>' +
        '<div class="tiny">' + u.grade + ' · علمي علوم</div></div>' +
      '<button class="icon-btn" data-go="notifications" aria-label="الإشعارات">' + icon('bell', 18) + '<i class="dot"></i></button>' +
    '</div>' +
    '<div class="inline" style="margin-top:8px"><span class="badge ok">' + icon('fire', 12) + ' <span class="num">' + u.streak + '</span> يوم متواصل</span></div>' +

    '<div class="sec">' +
      '<div class="card gloss" style="padding:16px">' +
        '<div class="inline" style="justify-content:space-between">' +
          '<span class="badge" style="background:rgba(255,255,255,.16);box-shadow:none;color:#eef5fb">كمّل من حيث وقفت</span>' +
          '<span class="tiny">' + cur.subject + '</span>' +
        '</div>' +
        '<h3 style="margin:12px 0 2px;font-size:15px;font-weight:700">' + nextLesson.title + '</h3>' +
        '<p class="small" style="margin:0 0 12px;opacity:.82">' + cur.teacher + ' · الدرس ' + nextLesson.n + ' من ' + cur.lessons + '</p>' +
        '<div class="bar" style="background:rgba(255,255,255,.18);box-shadow:inset 0 1px 3px rgba(0,0,0,.3)">' +
          '<i style="width:' + courseProgress(cur) + '%;background:linear-gradient(90deg,#eaf3fb,#b9d5ec)"></i></div>' +
        '<div class="inline" style="justify-content:space-between;margin-top:12px">' +
          '<span class="tiny">أنجزت <span class="num">' + courseProgress(cur) + '%</span> من الكورس</span>' +
          '<button class="btn sm" style="background:rgba(255,255,255,.94);color:#0a3f7d;box-shadow:0 6px 14px -8px rgba(0,0,0,.5)" data-go="lesson/' + cur.id + '/' + nextLesson.n + '">كمّل الدرس ' + icon('play', 14) + '</button>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="stats">' +
        '<div class="stat"><div class="v num">' + u.hours + '</div><div class="k">ساعة مشاهدة</div></div>' +
        '<div class="stat"><div class="v num">' + u.percent + '%</div><div class="k">إنجاز</div></div>' +
        '<div class="stat"><div class="v num">' + u.steps.toLocaleString('en-US') + '</div><div class="k">خطوة</div></div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<button class="promo" style="width:100%;text-align:start" data-go="assistant">' +
        '<span class="glow"></span>' +
        '<span class="ava ai"><img src="logo-mark.png" alt=""></span>' +
        '<span class="grow"><b>مساعد خطوة</b><span class="tiny">اسألني في أي درس أو خلّيني أرشحلك كورس</span></span>' +
        '<span style="color:var(--accent)">' + icon('spark', 20) + '</span>' +
      '</button>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>كورساتي</h2><button data-go="mycourses">كل كورساتي</button></div>' +
      '<div class="hscroll">' +
        mine.concat(locked.slice(0, 1)).map(c => {
          const en = isEnrolled(c);
          return '<div class="card" style="padding:11px" data-go="course/' + c.id + '">' +
            '<div class="cover" style="height:104px">' + art(c.art) +
              '<div class="ct"><div class="top"><span class="pill">' + c.subject + '</span></div>' +
              '<div class="btm"><div><h4>' + c.title.split('—')[0].trim() + '</h4><div class="sub">' + c.teacher + '</div></div></div></div>' +
            '</div>' +
            '<div class="inline" style="justify-content:space-between;margin-top:10px">' +
              '<span class="tiny">' + (en ? courseProgress(c) + '% مكتمل' : money(c.price)) + '</span>' +
              '<span class="tiny">' + c.lessons + ' درس</span>' +
            '</div>' +
            '<div class="bar thin" style="margin-top:6px"><i style="width:' + (en ? courseProgress(c) : 0) + '%"></i></div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>الباقات</h2><button data-go="packages">كل الباقات</button></div>' +
      '<div class="card" style="padding:13px" data-go="packages">' +
        '<div class="row">' +
          '<div class="cover" style="width:82px;height:66px;flex:0 0 auto">' + art('hex') +
            '<div class="ct" style="padding:8px"><div class="top"></div><div class="btm"><span class="pill">باقة</span></div></div>' +
          '</div>' +
          '<div class="grow"><b>باقة العلوم</b><div class="tiny">فيزياء + كيمياء + أحياء · 3 كورسات</div>' +
            '<div class="price-line" style="margin-top:6px"><b style="font-size:13px">' + money(2100) + '</b>' +
            '<span class="old">2,550 ج.م</span></div>' +
          '</div>' +
          '<span class="badge" style="color:var(--good)">توفير 450</span>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>مدرسين المنصة</h2><button data-go="teachers">الكل</button></div>' +
      '<div class="grid4">' +
        DB.teachers.slice(0, 4).map(t =>
          '<button class="tcard" data-go="teacher/' + t.id + '">' +
            '<span class="ava md" style="margin:0 auto">' + t.initials + '</span>' +
            '<b>' + t.name.replace('د. ', '').replace('م. ', '').replace('أ. ', '') + '</b>' +
            '<span>' + t.subject + '</span>' +
          '</button>'
        ).join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>المتجر</h2><button data-go="store">الكل</button></div>' +
      '<div class="grid2">' +
        DB.store.slice(0, 2).map(s =>
          '<div class="card" style="padding:11px">' +
            '<div class="cover" style="height:76px;border-radius:12px">' + art('book') +
              '<div class="ct" style="padding:8px"><div class="top"><span class="pill" style="font-size:9px;padding:2px 6px">' + s.kind + '</span></div><div class="btm"></div></div>' +
            '</div>' +
            '<b style="font-size:11px;display:block;margin-top:8px;line-height:1.5">' + s.title + '</b>' +
            '<div class="inline" style="justify-content:space-between;margin-top:8px">' +
              '<b style="font-size:11.5px">' + money(s.price) + '</b>' +
              '<button class="btn sm" style="height:30px;font-size:11px;padding:0 11px;color:var(--ink-2)" data-go="store">اشتري</button>' +
            '</div>' +
          '</div>'
        ).join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>نشاطك الأسبوع ده</h2><span class="tiny">بالدقايق</span></div>' +
      '<div class="card" style="padding:14px">' +
        '<div class="chart">' +
          DB.week.map(w => '<div class="col' + (w.v < 25 ? ' off' : '') + '"><i style="height:' + Math.round((w.v / max) * 66) + 'px"></i><span>' + w.d.slice(0, 3) + '</span></div>').join('') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="foot">' +
      '<div class="logo-tile"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
      '<div class="grow"><b>الخطوة أكاديمي</b><div class="tiny">منصة تعليمية · جميع الحقوق محفوظة 2026</div></div>' +
    '</div>' +
  '</div>';
};

/* ---------- كورساتي ---------- */
V.mycourses = function(){
  const mine = DB.courses.filter(c => isEnrolled(c));
  const rest = DB.courses.filter(c => !isEnrolled(c));
  const tab = S.myTab || 'all';
  const list = tab === 'all' ? mine.concat(rest.slice(0, 3)) : tab === 'active' ? mine : [];
  const avg = mine.length ? Math.round(mine.reduce((a, c) => a + courseProgress(c), 0) / mine.length) : 0;

  return '<div class="screen tight">' +
    '<div class="card gloss" style="padding:15px">' +
      '<div class="inline" style="justify-content:space-between">' +
        '<span class="badge" style="background:rgba(255,255,255,.18);box-shadow:none;color:#eef5fb">' + mine.length + ' كورس مشترك</span>' +
        '<span class="tiny">' + DB.user.grade + '</span>' +
      '</div>' +
      '<div class="inline" style="justify-content:space-between;align-items:flex-end;margin-top:12px">' +
        '<div><div class="tiny">متوسط تقدّمك</div>' +
          '<div style="font-size:26px;font-weight:700;letter-spacing:-.9px;line-height:1.2" class="num">' + avg + '%</div></div>' +
        '<button class="btn sm" style="background:rgba(255,255,255,.94);color:#0a3f7d;box-shadow:0 8px 18px -10px rgba(0,0,0,.55)" data-go="courses">اكتشف كورسات</button>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="seg" style="margin-bottom:14px">' +
        [['all', 'الكل'], ['active', 'الجاري'], ['done', 'المكتمل']].map(t =>
          '<button class="' + (tab === t[0] ? 'on' : '') + '" data-act="myTab" data-v="' + t[0] + '">' + t[1] + '</button>'
        ).join('') +
      '</div>' +
      (list.length ? list.map(c => {
        const en = isEnrolled(c);
        const p = en ? courseProgress(c) : 0;
        return '<div class="card" style="padding:12px;margin-bottom:11px" data-go="course/' + c.id + '">' +
          '<div class="row">' +
            '<div class="cover" style="width:88px;height:72px;flex:0 0 auto">' + art(c.art) +
              '<div class="ct" style="padding:7px"><div class="top"><span class="pill" style="font-size:9px;padding:2px 6px">' + c.subject + '</span></div><div class="btm"></div></div>' +
            '</div>' +
            '<div class="grow">' +
              '<b style="font-size:12.5px;line-height:1.45">' + c.title + '</b>' +
              '<div class="meta"><span>' + c.teacher + '</span><span>' + c.lessons + ' درس</span></div>' +
              (en
                ? '<div class="mini-progress"><span class="bar thin"><i style="width:' + p + '%"></i></span><span class="tiny num">' + p + '%</span></div>'
                : '<div class="inline" style="justify-content:space-between;margin-top:7px"><b style="font-size:12px">' + money(c.price) + '</b>' +
                  '<span class="badge lock">' + icon('lock', 11) + ' مقفول</span></div>') +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('') : '<div class="card press center" style="padding:24px"><p class="small muted" style="margin:0">مفيش كورسات في القسم ده لسه.</p></div>') +
    '</div>' +

    '<div class="soft-note">' + icon('clock', 15) +
      '<span>تقدّمك بيتحفظ تلقائي في كل درس، وتقدر تكمّل من أي جهاز بنفس الحساب.</span></div>' +
  '</div>';
};

/* ---------- كل الكورسات ---------- */
V.courseList = function(){
  const subjects = ['الكل', 'فيزياء', 'كيمياء', 'أحياء', 'برمجة', 'لغة عربية'];
  let list = DB.courses.filter(c => S.filter === 'الكل' || c.subject === S.filter);
  if(S.search.trim()){
    const q = S.search.trim();
    list = list.filter(c => (c.title + ' ' + c.teacher + ' ' + c.subject).indexOf(q) >= 0);
  }
  if(S.sort === 'price') list = list.slice().sort((a, b) => a.price - b.price);
  else if(S.sort === 'lessons') list = list.slice().sort((a, b) => b.lessons - a.lessons);
  else list = list.slice().sort((a, b) => b.rating - a.rating);

  if(!list.length) return '<div class="card press center" style="padding:26px"><p class="small muted" style="margin:0">مفيش كورس بالاسم ده. جرّب كلمة تانية.</p></div>';

  return list.map(c => {
    const en = isEnrolled(c);
    return '<div class="card" style="padding:11px;margin-bottom:11px" data-go="course/' + c.id + '">' +
      '<div class="row">' +
        '<div class="cover" style="width:96px;height:78px;flex:0 0 auto">' + art(c.art) +
          '<div class="ct" style="padding:7px"><div class="top"><span class="pill" style="font-size:9px;padding:2px 6px">' + c.subject + '</span></div><div class="btm"></div></div>' +
        '</div>' +
        '<div class="grow">' +
          '<b style="font-size:12.5px;line-height:1.45">' + c.title + '</b>' +
          '<div class="meta"><span>' + c.teacher + '</span></div>' +
          '<div class="meta">' +
            '<span class="inline" style="gap:3px;color:#a97f45">' + icon('star', 12) + '<span class="num">' + c.rating + '</span></span>' +
            '<span>' + c.lessons + ' درس</span><span>' + c.hours + ' ساعة</span>' +
          '</div>' +
          '<div class="inline" style="justify-content:space-between;margin-top:8px">' +
            '<b style="font-size:12.5px">' + (en ? '<span style="font-weight:700">' + courseProgress(c) + '%</span> <span class="tiny">مكتمل</span>' : money(c.price)) + '</b>' +
            (en
              ? '<span class="badge ok">' + icon('check', 12) + ' أنت مشترك</span>'
              : '<span class="badge lock">' + icon('lock', 12) + ' مقفول</span>') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
};

V.courses = function(){
  return '<div class="screen tight">' +
    '<div class="search">' + icon('search', 18) +
      '<input type="search" placeholder="ابحث عن كورس أو مدرس" data-search value="' + (S.search || '') + '" aria-label="بحث">' +
    '</div>' +
    '<div class="chips" style="margin-top:12px">' +
      ['الكل', 'فيزياء', 'كيمياء', 'أحياء', 'برمجة', 'لغة عربية'].map(s =>
        '<button class="chip' + (S.filter === s ? ' on' : '') + '" data-act="filter" data-v="' + s + '">' + s + '</button>'
      ).join('') +
    '</div>' +
    '<div class="inline" style="justify-content:space-between;margin:4px 0 10px">' +
      '<span class="tiny">' + DB.courses.length + ' كورس متاح</span>' +
      '<span class="inline" style="gap:6px;color:var(--ink-3)">' + icon('filter', 14) +
        '<button class="chip' + (S.sort === 'rating' ? ' on' : '') + '" style="height:28px;font-size:10.5px" data-act="sort" data-v="rating">الأعلى تقييماً</button>' +
        '<button class="chip' + (S.sort === 'price' ? ' on' : '') + '" style="height:28px;font-size:10.5px" data-act="sort" data-v="price">الأقل سعراً</button>' +
      '</span>' +
    '</div>' +
    '<div id="course-list">' + V.courseList() + '</div>' +
  '</div>';
};

/* ---------- صفحة الكورس ---------- */
V.course = function(args){
  const c = courseById(args[0]) || DB.courses[0];
  const en = isEnrolled(c);
  const prog = courseProgress(c);
  return '<div class="screen tight">' +
    '<div class="cover" style="height:172px;border-radius:22px">' + art(c.art) +
      '<div class="ct" style="padding:14px">' +
        '<div class="top"><span class="pill">' + c.subject + '</span>' +
          '<span class="pill" style="background:rgba(255,255,255,.22)">' + c.level + '</span></div>' +
        '<div class="btm">' +
          '<div><h4 style="font-size:16px;margin-bottom:3px">' + c.title + '</h4>' +
          '<div class="sub">' + c.teacher + '</div></div>' +
          (en ? '<span class="price">' + prog + '% مكتمل</span>' : '') +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="card" style="margin-top:14px;padding:14px">' +
      '<div class="row">' +
        '<div class="grow"><b style="font-size:14px">' + c.title + '</b>' +
          '<div class="meta"><span>' + c.teacher + '</span>' +
          '<span class="inline" style="gap:3px;color:#a97f45">' + icon('star', 12) + '<span class="num">' + c.rating + '</span> (' + c.votes + ')</span></div>' +
        '</div>' +
        '<button class="icon-btn" data-go="teacher/' + c.tid + '" aria-label="صفحة المدرس">' + icon('user', 18) + '</button>' +
      '</div>' +
      '<div class="wrap" style="margin-top:12px">' +
        '<span class="chip tag">' + icon('play', 12) + ' ' + c.lessons + ' درس</span>' +
        '<span class="chip tag">' + icon('clock', 12) + ' ' + c.hours + ' ساعة</span>' +
        '<span class="chip tag">' + icon('award', 12) + ' شهادة إتمام</span>' +
        '<span class="chip tag">' + icon('download', 12) + ' مذكرات PDF</span>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      (en
        ? '<div class="card press" style="padding:13px">' +
            '<div class="inline" style="justify-content:space-between"><span class="badge ok">' + icon('check', 12) + ' أنت مشترك</span>' +
            '<span class="tiny">تقدّمك <span class="num" dir="ltr">' + prog + '%</span></span></div>' +
            '<div class="bar thin" style="margin-top:9px"><i style="width:' + prog + '%"></i></div>' +
          '</div>'
        : '<div class="card gloss" style="padding:14px">' +
            '<div class="inline" style="justify-content:space-between;align-items:flex-end">' +
              '<div><span class="tiny">سعر الكورس كامل</span>' +
                '<div class="price-line" style="margin-top:2px"><span style="font-size:20px;font-weight:700;letter-spacing:-.5px">' + money(c.price) + '</span>' +
                '<span class="old">' + c.old + ' ج.م</span></div></div>' +
              '<button class="btn" style="background:rgba(255,255,255,.94);color:#0a3f7d;box-shadow:0 8px 18px -10px rgba(0,0,0,.55)" data-act="pay" data-v="' + c.id + '">اشترك في الكورس</button>' +
            '</div>' +
          '</div>') +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>عن الكورس</h2></div>' +
      '<p class="small muted" style="margin:0;line-height:1.85">' + c.about + '</p>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>محتوى الكورس</h2><span class="tiny">' + c.chapters.length + ' فصول · ' + c.lessons + ' درس</span></div>' +
      c.chapters.map((ch, ci) => {
        const chDone = ch.lessons.filter(l => l.done || isDone(c.id, l.n)).length;
        return '<div class="chapter-head">' +
          '<div class="inline" style="gap:8px"><span class="ava sm">' + (ci + 1) + '</span><b>' + ch.title + '</b></div>' +
          '<span class="tiny" dir="ltr">' + chDone + ' / ' + ch.lessons.length + '</span>' +
        '</div>' +
        ch.lessons.map(l => {
          const done = l.done || isDone(c.id, l.n);
          const locked = !en;
          return '<div class="lesson' + (done ? ' done' : '') + (locked ? ' locked' : '') + '" ' +
            (locked ? 'data-act="pay" data-v="' + c.id + '"' : 'data-go="lesson/' + c.id + '/' + l.n + '"') + '>' +
            '<span class="n">' + (done ? icon('check', 13) : locked ? icon('lock', 12) : l.n) + '</span>' +
            '<span class="grow"><b>' + l.title + '</b><span class="tiny">' + l.dur + (done ? ' · مكتمل' : '') + '</span></span>' +
            '<span style="color:var(--ink-3)">' + (locked ? '' : icon('play', 15)) + '</span>' +
          '</div>';
        }).join('');
      }).join('') +
      (!en ? '<div class="locked-note">' + icon('lock', 14) + ' الفصول مقفولة لحد ما تشترك في الكورس</div>' : '') +
    '</div>' +
  '</div>';
};
