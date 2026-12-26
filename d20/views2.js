/* الشاشات — جزء 2: الدرس، الكويز، الباقات، المدرسين، صفحة المدرس، الحساب */
S.lessonTab = 'files';
S.rate = 0;

/* ---------- الدرس ---------- */
V.lesson = function(args){
  const c = courseById(args[0]) || DB.courses[0];
  const n = Number(args[1] || 1);
  const all = flatLessons(c);
  const l = all.filter(x => x.n === n)[0] || all[0];
  const idx = all.indexOf(l);
  const next = all[idx + 1];
  const done = l.done || isDone(c.id, l.n);
  const tab = S.lessonTab || 'files';
  const tabs = [['files', 'مرفقات'], ['quiz', 'كويز'], ['notes', 'ملاحظات'], ['rate', 'تقييم'], ['help', 'دعم']];

  let body = '';
  if(tab === 'files'){
    body = ['ملخص الدرس — PDF|2.4 MB', 'ورقة مسائل الحركة الدورانية|1.1 MB'].map(f => {
      const p = f.split('|');
      return '<div class="menu-row" data-act="soon"><span class="ico">' + icon('download', 16) + '</span>' +
        '<span class="grow"><b>' + p[0] + '</b><span class="tiny">PDF · ' + p[1] + '</span></span>' +
        '<span class="chev">' + icon('chev', 16) + '</span></div>';
    }).join('');
  } else if(tab === 'quiz'){
    body = '<div class="card press" style="padding:14px">' +
      '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">كويز الدرس — 5 أسئلة</b><span class="tiny">7 دقايق</span></div>' +
      '<p class="small muted" style="margin:7px 0 12px">5 أسئلة على الحركة الدورانية، ومراجعة كاملة بعد التسليم.</p>' +
      '<button class="btn primary block sm" data-go="quiz/' + c.id + '">ابدأ الكويز</button></div>';
  } else if(tab === 'notes'){
    body = '<div class="card press" style="padding:14px">' +
      '<textarea class="input" data-note-input placeholder="اكتب ملاحظتك على الدرس هنا…">' + ((S.notes[lessonKey(c.id, l.n)] || '').replace(/</g, '&lt;')) + '</textarea>' +
      '<button class="btn block sm" style="margin-top:10px" data-act="saveNote" data-v="' + c.id + ':' + l.n + '">احفظ الملاحظة</button></div>';
  } else if(tab === 'rate'){
    body = '<div class="card press center" style="padding:18px">' +
      '<p class="small muted" style="margin:0 0 10px">قيّم الدرس من 5 نجوم</p>' +
      '<div class="inline" style="justify-content:center;gap:7px">' +
        [1,2,3,4,5].map(i => '<button data-act="rate" data-v="' + i + '" style="color:' + (S.rate >= i ? '#a97f45' : 'var(--ink-3)') + '">' + icon('star', 26) + '</button>').join('') +
      '</div>' +
      '<p class="tiny" style="margin:12px 0 0">' + (S.rate ? 'شكراً — سجّلنا تقييمك ' + S.rate + ' من 5' : 'لسه مقيّمتش') + '</p></div>';
  } else {
    body = '<div class="card press" style="padding:14px">' +
      '<p class="small muted" style="margin:0 0 12px">عندك مشكلة في الدرس أو في الصوت؟ فريق الدعم موجود من 9ص لـ 11م.</p>' +
      '<button class="btn block sm" data-go="support">تواصل مع الدعم</button></div>';
  }

  return '<div class="screen tight">' +
    '<div class="player">' +
      '<span class="lbl">' + c.subject + ' · الدرس ' + l.n + '</span>' +
      '<button class="play" data-act="play" aria-label="تشغيل">' + icon('play', 24) + '</button>' +
      '<div class="pl-bar"><span class="num">' + l.dur + '</span>' +
        '<span class="bar"><i style="width:' + (done ? '100' : '18') + '%"></i></span>' +
        '<span class="num">' + (done ? '31:20' : '00:00') + '</span></div>' +
    '</div>' +

    '<div class="card" style="margin-top:14px;padding:14px">' +
      '<b style="font-size:14px;display:block;line-height:1.5">' + l.title + '</b>' +
      '<div class="meta" style="margin-top:5px">' + c.teacher + ' · ' + l.dur + ' · الدرس ' + l.n + ' من ' + c.lessons + '</div>' +
      '<div class="inline" style="justify-content:space-between;margin-top:12px">' +
        '<button class="btn sm' + (done ? '' : ' primary') + '" data-act="complete" data-v="' + c.id + ':' + l.n + '">' +
          (done ? icon('check', 14) + ' مكتمل' : 'علّمه كمكتمل') + '</button>' +
        (next ? '<button class="btn sm" data-go="lesson/' + c.id + '/' + next.n + '">الدرس التالي: ' + next.n + ' ' + icon('arrow', 14) + '</button>'
              : '<span class="tiny">آخر درس في الكورس</span>') +
      '</div>' +
    '</div>' +

    '<div class="chips" style="margin-top:14px">' +
      tabs.map(t => '<button class="chip' + (tab === t[0] ? ' on' : '') + '" data-act="setTab" data-v="' + t[0] + '">' + t[1] + '</button>').join('') +
    '</div>' +
    '<div style="margin-top:4px">' + body + '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>دروس الكورس</h2><span class="tiny">' + (idx + 1) + ' من ' + all.length + '</span></div>' +
      all.slice(Math.max(0, idx - 2), idx + 3).map(x => {
        const d2 = x.done || isDone(c.id, x.n);
        return '<div class="lesson' + (d2 ? ' done' : '') + (x.n === l.n ? ' on' : '') + '" data-go="lesson/' + c.id + '/' + x.n + '"' +
          (x.n === l.n ? ' style="box-shadow:var(--in-sm);background:var(--grad-press)"' : '') + '>' +
          '<span class="n">' + (d2 ? icon('check', 13) : x.n) + '</span>' +
          '<span class="grow"><b>' + x.title + '</b><span class="tiny">' + x.dur + '</span></span>' +
          (x.n === l.n ? '<span class="badge acc">بيتشغل</span>' : '') +
        '</div>';
      }).join('') +
    '</div>' +
  '</div>';
};

/* ---------- الكويز ---------- */
V.quiz = function(args){
  const q = DB.quiz;
  const c = courseById(args[0]) || DB.courses[0];
  const picked = S.quiz.picked;
  const submitted = S.quiz.submitted;
  const right = picked === q.correct;
  return '<div class="screen tight">' +
    '<div class="card" style="padding:14px">' +
      '<div class="inline" style="justify-content:space-between"><span class="badge acc">' + q.title + '</span><span class="tiny">سؤال 1 من 5</span></div>' +
      '<div class="bar thin" style="margin-top:11px"><i style="width:' + (submitted ? '20' : '4') + '%"></i></div>' +
      '<p style="margin:14px 0 2px;font-size:13.5px;font-weight:600;line-height:1.8">' + q.q + '</p>' +
    '</div>' +
    '<div class="sec" style="margin-top:12px">' +
      q.opts.map((o, i) => {
        let cls = 'q-opt';
        if(!submitted && picked === i) cls += ' on';
        if(submitted && i === q.correct) cls += ' right';
        if(submitted && picked === i && i !== q.correct) cls += ' wrong';
        const key = submitted
          ? (i === q.correct ? icon('check', 14) : (picked === i ? icon('close', 14) : ['أ','ب','ج','د'][i]))
          : ['أ','ب','ج','د'][i];
        return '<button class="' + cls + '" data-act="quizPick" data-v="' + i + '"><span class="k">' + key + '</span><span class="grow" style="text-align:start">' + o + '</span></button>';
      }).join('') +
    '</div>' +
    (submitted
      ? '<div class="card gloss" style="margin-top:14px;padding:14px">' +
          '<div class="inline" style="justify-content:space-between"><b style="font-size:13.5px">' + (right ? 'إجابة صح ✓' : 'الإجابة غلط') + '</b><span class="badge" style="background:rgba(255,255,255,.18);box-shadow:none">+' + (right ? '20' : '0') + ' خطوة</span></div>' +
          '<p class="small" style="margin:8px 0 0;line-height:1.8;opacity:.9">' + q.note + '</p>' +
        '</div>' +
        '<div class="inline" style="gap:9px;margin-top:12px">' +
          '<button class="btn block" data-act="quizReset">أعد المحاولة</button>' +
          '<button class="btn primary block" data-go="lesson/' + c.id + '/2">الدرس التالي</button>' +
        '</div>'
      : '<button class="btn primary block" style="margin-top:16px" data-act="quizSubmit">سلّم الإجابة</button>') +
    '<p class="tiny center" style="margin-top:14px">الدرجة النهائية 5 أسئلة · النجاح من 3</p>' +
  '</div>';
};

/* ---------- الباقات ---------- */
V.packages = function(){
  const feat = DB.packages.filter(p => p.featured)[0];
  const rest = DB.packages.filter(p => !p.featured);
  return '<div class="screen tight">' +
    '<div class="card gloss" style="padding:16px">' +
      '<div class="inline" style="justify-content:space-between"><span class="badge" style="background:rgba(255,255,255,.18);box-shadow:none;color:#eef5fb">الأكثر توفيراً</span><span class="tiny">' + feat.courses + ' كورسات</span></div>' +
      '<h3 style="margin:12px 0 2px;font-size:17px">' + feat.title + '</h3>' +
      '<p class="small" style="margin:0 0 12px;opacity:.82">' + feat.sub + ' · ' + feat.hours + ' ساعة محتوى</p>' +
      '<div class="price-line"><span style="font-size:24px;font-weight:700;letter-spacing:-.8px">' + money(feat.price) + '</span></div>' +
      '<div class="price-line" style="margin-top:2px">' +
        '<span class="old" style="opacity:.85">بدل ' + feat.old + ' ج.م</span>' +
        '<span class="badge" style="background:rgba(255,255,255,.18);box-shadow:none;color:#eef5fb">توفير ' + feat.save + ' ج.م</span>' +
      '</div>' +
      '<div class="stack" style="margin-top:14px">' +
        feat.items.map(i => '<div class="inline small" style="gap:8px;opacity:.94">' + icon('check', 14) + '<span>' + i + '</span></div>').join('') +
      '</div>' +
      '<button class="btn block" style="margin-top:15px;background:rgba(255,255,255,.94);color:#25405a;box-shadow:0 10px 22px -12px rgba(0,0,0,.6)" data-act="payPkg" data-v="' + feat.id + '">اشترك في الباقة</button>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>باقات تانية</h2><span class="tiny">تقدر ترقّي في أي وقت</span></div>' +
      rest.map(p =>
        '<div class="card" style="padding:14px;margin-bottom:11px">' +
          '<div class="inline" style="justify-content:space-between"><b style="font-size:13.5px">' + p.title + '</b><span class="badge">' + p.courses + ' كورس</span></div>' +
          '<p class="tiny" style="margin:3px 0 10px">' + p.sub + ' · ' + p.hours + ' ساعة</p>' +
          '<div class="inline" style="justify-content:space-between">' +
            '<div class="price-line"><b style="font-size:14px">' + money(p.price) + '</b><span class="old">' + p.old + ' ج.م</span></div>' +
            '<button class="btn sm" data-act="payPkg" data-v="' + p.id + '">اشترك</button>' +
          '</div>' +
        '</div>'
      ).join('') +
    '</div>' +

    '<div class="card press" style="padding:14px;margin-top:6px">' +
      '<div class="inline" style="gap:10px">' + icon('question', 18) + '<span class="small muted">الباقة بتفتح الكورسات كلها مرة واحدة، وبتفضل معاك لحد نهاية العام الدراسي.</span></div>' +
    '</div>' +
  '</div>';
};

/* ---------- المدرسين ---------- */
V.teachers = function(){
  const list = S.view === 'grid';
  return '<div class="screen tight">' +
    '<div class="seg" style="margin-bottom:14px">' +
      '<button class="' + (list ? '' : 'on') + '" data-act="view" data-v="list">' + 'قائمة</button>' +
      '<button class="' + (list ? 'on' : '') + '" data-act="view" data-v="grid">' + 'شبكة</button>' +
    '</div>' +
    (list
      ? '<div class="grid2">' + DB.teachers.map(t =>
          '<button class="card" style="padding:14px;text-align:center" data-go="teacher/' + t.id + '">' +
            '<span class="ava lg" style="margin:0 auto 9px">' + t.initials + '</span>' +
            '<b style="font-size:12px;display:block">' + t.name + '</b>' +
            '<span class="tiny">' + t.subject + ' · ' + t.courses + ' كورس</span>' +
            '<div class="inline" style="justify-content:center;gap:3px;margin-top:6px;color:#a97f45">' + icon('star', 11) + '<span class="num tiny" style="color:inherit">' + t.rating + '</span></div>' +
          '</button>'
        ).join('') + '</div>'
      : DB.teachers.map(t =>
          '<div class="card" style="padding:13px;margin-bottom:11px" data-go="teacher/' + t.id + '">' +
            '<div class="row">' +
              '<span class="ava md">' + t.initials + '</span>' +
              '<div class="grow"><b>' + t.name + '</b>' +
                '<div class="meta"><span>' + t.subject + '</span><span>' + t.courses + ' كورس</span>' +
                '<span class="inline" style="gap:3px;color:#a97f45">' + icon('star', 11) + '<span class="num">' + t.rating + '</span></span></div>' +
              '</div>' +
              '<span class="chev" style="color:var(--ink-3)">' + icon('chev', 16) + '</span>' +
            '</div>' +
          '</div>'
        ).join('')) +
  '</div>';
};

/* ---------- صفحة المدرس ---------- */
V.teacher = function(args){
  const t = DB.teachers.filter(x => x.id === args[0])[0] || DB.teachers[0];
  const courses = DB.courses.filter(c => c.tid === t.id);
  return '<div class="screen tight">' +
    '<div class="card" style="padding:18px;text-align:center">' +
      '<span class="ava lg" style="margin:0 auto 10px;width:68px;height:68px;font-size:19px">' + t.initials + '</span>' +
      '<b style="font-size:15px;display:block">' + t.name + '</b>' +
      '<span class="tiny">' + t.subject + ' · الثانوية العامة</span>' +
      '<p class="small muted" style="margin:10px 0 0;line-height:1.8">' + t.bio + '</p>' +
      '<div class="stats" style="margin-top:14px">' +
        '<div class="stat"><div class="v num">' + t.courses + '</div><div class="k">كورس</div></div>' +
        '<div class="stat"><div class="v num">' + t.students + '</div><div class="k">طالب</div></div>' +
        '<div class="stat"><div class="v num">' + t.rating + '</div><div class="k">تقييم</div></div>' +
      '</div>' +
    '</div>' +
    '<div class="sec">' +
      '<div class="sec-head"><h2>كورساته</h2><span class="tiny">' + courses.length + ' كورس</span></div>' +
      courses.map(c =>
        '<div class="card" style="padding:11px;margin-bottom:11px" data-go="course/' + c.id + '">' +
          '<div class="row">' +
            '<div class="cover" style="width:80px;height:64px;flex:0 0 auto">' + art(c.art) +
              '<div class="ct" style="padding:7px"><div class="top"></div><div class="btm"><span class="pill" style="font-size:9px;padding:2px 6px">' + c.subject + '</span></div></div></div>' +
            '<div class="grow"><b style="font-size:12.5px;line-height:1.45">' + c.title + '</b>' +
              '<div class="meta"><span>' + c.lessons + ' درس</span><span>' + c.hours + ' ساعة</span></div></div>' +
            '<b style="font-size:12px">' + money(c.price) + '</b>' +
          '</div>' +
        '</div>'
      ).join('') +
    '</div>' +
  '</div>';
};

/* ---------- الحساب ---------- */
V.account = function(){
  const u = DB.user;
  const rows = [
    ['book', 'كورساتي', DB.courses.filter(c => isEnrolled(c)).length + ' كورس نشط', 'courses'],
    ['download', 'المحفوظات', '4 ملفات', 'soon'],
    ['bell', 'الإشعارات', 'إشعارين غير مقروءين', 'notifications'],
    ['wallet', 'المحفظة', '350 ج.م رصيد', 'wallet'],
    ['cart', 'المتجر', 'ملخصات ومذكرات', 'store'],
    ['settings', 'الإعدادات', 'المظهر والإشعارات', 'settings'],
    ['headset', 'الدعم الفني', 'من 9ص لـ 11م', 'support']
  ];
  return '<div class="screen tight">' +
    '<div class="card gloss" style="padding:18px 18px 20px;overflow:hidden">' +
      '<div style="position:absolute;inset-inline-end:-30px;top:-40px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.22),rgba(255,255,255,0) 70%)"></div>' +
      '<div style="position:absolute;inset-inline-start:-40px;bottom:-60px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.12),rgba(255,255,255,0) 70%)"></div>' +
      '<div class="row" style="position:relative">' +
        '<span class="ava lg" style="background:rgba(255,255,255,.92);color:#25405a;box-shadow:0 10px 22px -12px rgba(0,0,0,.6)">أم</span>' +
        '<div class="grow"><b style="font-size:16px">' + u.name + '</b>' +
          '<div class="tiny" style="margin-top:2px">' + u.grade + '</div>' +
          '<div class="tiny">' + u.track + '</div></div>' +
      '</div>' +
      '<div class="inline" style="justify-content:space-between;margin-top:16px;position:relative">' +
        '<div><div class="tiny">كود الطالب</div><b class="num" style="font-size:12.5px">' + u.code + '</b></div>' +
        '<div class="center"><div class="tiny">الخطوات</div><b class="num" style="font-size:12.5px">' + u.steps.toLocaleString('en-US') + '</b></div>' +
        '<div style="text-align:end"><div class="tiny">الإنجاز</div><b class="num" style="font-size:12.5px">' + u.percent + '%</b></div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="inline" style="gap:9px;margin-bottom:12px">' +
        '<button class="btn sm block" data-go="progress">' + icon('chart', 15) + ' تقدّمي</button>' +
        '<button class="btn sm block" data-act="soon">' + icon('edit', 15) + ' تعديل البيانات</button>' +
      '</div>' +
      rows.map(r =>
        '<div class="menu-row" data-' + (r[3] === 'soon' ? 'act="soon"' : 'go="' + r[3] + '"') + '>' +
          '<span class="ico">' + icon(r[0], 17) + '</span>' +
          '<span class="grow"><b>' + r[1] + '</b><span class="tiny">' + r[2] + '</span></span>' +
          '<span class="chev">' + icon('chev', 16) + '</span>' +
        '</div>'
      ).join('') +
      '<div class="menu-row" data-go="auth"><span class="ico">' + icon('logout', 17) + '</span>' +
        '<span class="grow"><b>تسجيل الخروج</b></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
    '</div>' +
  '</div>';
};
