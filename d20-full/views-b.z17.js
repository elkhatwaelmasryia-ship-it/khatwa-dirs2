/* الشاشات — جزء ب: الدرس، الكويز، الباقات، المدرسين، صفحة المدرس، الحساب، تقدّمي، الإشعارات، المتجر، المحفوظات والمحفظة، الإعدادات، الدعم، مساعد خطوة */

/* ---------- الدرس ---------- */
function qaSeed(c, l){
  return [
    { q: 'مش فاهم الجزء العملي في «' + l.title + '» — ممكن مثال تاني على نفس الفكرة؟',
      ts: 'امبارح ٩:١٤ م',
      a: 'تمام، هرفع مثال محلول تاني على نفس الجزء وأربطه بمسائل الامتحان. راجع الفيديو من الدقيقة ٦ وبعدها جرّب المسألة اللي في المرفقات.',
      ats: 'امبارح ١٠:٠٢ م' },
    { q: 'في مسألة رقم ٣ في ورقة المسائل، ليه اتجاه العزم سالب؟', ts: 'النهاردة ١١:٤٠ ص', a: '', ats: '' }
  ];
}
V.lesson = function(args){
  const c = courseById(args[0]) || DB.courses[0];
  const n = Number(args[1] || 1);
  const all = flatLessons(c);
  const l = all.filter(x => x.n === n)[0] || all[0];
  const idx = all.indexOf(l);
  const next = all[idx + 1];
  const done = l.done || isDone(c.id, l.n);
  const tab = S.lessonTab || 'files';
  const tabs = [['files', 'مرفقات'], ['quiz', 'كويز'], ['ask', 'اسأل المدرّس'], ['help', 'دعم']];

  let body = '';
  if(tab === 'files'){
    body = ['ملخص الدرس — PDF|2.4 MB', 'ورقة مسائل الحركة الدورانية|1.1 MB', 'أسئلة الأعوام السابقة — PDF|1.7 MB'].map(f => {
      const p = f.split('|');
      return '<div class="file-row pdf" data-act="soon">' +
        '<span class="pdf-ic">' + icon('doc', 17) + '</span>' +
        '<span class="grow"><b>' + p[0] + '</b><span class="tiny">PDF · ' + p[1] + '</span></span>' +
        '<span class="chev">' + icon('download', 16) + '</span></div>';
    }).join('');
  } else if(tab === 'quiz'){
    body = '<div class="card press" style="padding:14px">' +
      '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">كويز الدرس — 5 أسئلة</b><span class="tiny">7 دقايق</span></div>' +
      '<p class="small muted" style="margin:7px 0 12px">5 أسئلة على الحركة الدورانية، ومراجعة كاملة بعد التسليم.</p>' +
      '<button class="btn primary block sm" data-go="quiz/' + c.id + '">ابدأ الكويز</button></div>';
  } else if(tab === 'ask'){
    const k = lessonKey(c.id, l.n);
    if(!S.qna) S.qna = {};
    if(!S.qna[k]) S.qna[k] = qaSeed(c, l);
    body = '<div class="qa">' +
      S.qna[k].map((it, qi) =>
        '<div class="qa-item">' +
          '<div class="qa-q"><p>' + it.q + '</p><span class="qa-ts">' + it.ts + '</span></div>' +
          (it.a
            ? '<div class="qa-a"><span class="qa-av">' + icon('teacher', 14) + '</span>' +
                '<div class="qa-a-body"><div class="qa-a-h"><b>' + c.teacher + '</b>' + vbadge() +
                '<span class="qa-ts">' + it.ats + '</span></div><p>' + it.a + '</p></div></div>'
            : '<div class="qa-wait">' + icon('clock', 13) + ' في انتظار رد المدرّس</div>') +
        '</div>').join('') +
    '</div>' +
    '<div class="card qa-compose">' +
      '<div class="note-head"><span class="note-ic">' + icon('question', 15) + '</span><b>اسأل المدرّس</b></div>' +
      '<textarea class="input note-ta" id="qa-input" placeholder="اكتب سؤالك على الدرس…"></textarea>' +
      '<button class="btn primary block sm" style="margin-top:11px" data-act="askTeacher" data-v="' + c.id + ':' + l.n + '">ابعت السؤال</button>' +
    '</div>';
  } else if(tab === 'rate'){
    body = '<div class="card press center" style="padding:18px">' +
      '<p class="small muted" style="margin:0 0 10px">قيّم الدرس من 5 نجوم</p>' +
      '<div class="inline" style="justify-content:center;gap:7px">' +
        [1,2,3,4,5].map(i => '<button data-act="rate" data-v="' + i + '" style="color:' + (S.rate >= i ? '#a97f45' : 'var(--ink-3)') + '">' + icon('star', 26) + '</button>').join('') +
      '</div>' +
      '<p class="tiny" style="margin:12px 0 0">' + (S.rate ? 'شكراً — سجلنا تقييمك ' + S.rate + ' من 5' : 'لسه مقيّمتش') + '</p></div>';
  } else {
    body = '<div class="card press" style="padding:14px">' +
      '<p class="small muted" style="margin:0 0 12px">عندك مشكلة في الدرس أو في الصوت؟ فريق الدعم موجود من 9ص لـ 11م.</p>' +
      '<button class="btn block sm" data-go="support">تواصل مع الدعم</button></div>';
  }

  const dk = lessonKey(c.id, l.n);
  const pct = done ? 100 : 18;

  /* كل تابات الدرس كسلايدر واحد (ضغط + سوايب) */
  const order = ['files', 'quiz', 'ask', 'help'];
  const ti = Math.max(0, order.indexOf(tab));
  const pane = function(key){
    let html = '';
    if(key === 'files'){
      html = ['ملخص الدرس — PDF|2.4 MB', 'ورقة مسائل الحركة الدورانية|1.1 MB', 'أسئلة الأعوام السابقة — PDF|1.7 MB'].map(f => {
        const p = f.split('|');
        return '<div class="file-row pdf" data-act="soon">' +
          '<span class="pdf-ic">' + icon('doc', 17) + '</span>' +
          '<span class="grow"><b>' + p[0] + '</b><span class="tiny">PDF · ' + p[1] + '</span></span>' +
          '<span class="chev">' + icon('download', 16) + '</span></div>';
      }).join('');
    } else if(key === 'quiz'){
      html = '<div class="card press" style="padding:14px">' +
        '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">كويز الدرس — 5 أسئلة</b><span class="tiny">7 دقايق</span></div>' +
        '<p class="small muted" style="margin:7px 0 12px">5 أسئلة على ' + (l.title || c.subject) + '، ومراجعة كاملة بعد التسليم.</p>' +
        '<button class="btn primary block sm" data-go="quiz/' + c.id + '">ابدأ الكويز</button></div>';
    } else if(key === 'ask'){
      const k = lessonKey(c.id, l.n);
      if(!S.qna) S.qna = {};
      if(!S.qna[k]) S.qna[k] = qaSeed(c, l);
      const threads = S.qna[k].slice().reverse();
      html =
        '<div class="card qa-compose">' +
          '<div class="note-head"><span class="note-ic">' + icon('question', 15) + '</span><b>اكتب سؤالك للمدرّس</b></div>' +
          '<textarea class="input note-ta" id="qa-input" placeholder="اكتب سؤالك على الدرس…"></textarea>' +
          '<button class="btn primary block sm" style="margin-top:11px" data-act="askTeacher" data-v="' + c.id + ':' + l.n + '">ابعت السؤال</button>' +
        '</div>' +
        (threads.length ? '<div class="qa">' + threads.map(it =>
          '<div class="qa-item">' +
            '<div class="qa-q"><div class="qa-q-h"><span class="qa-me">' + icon('user', 11) + ' سؤالك</span>' +
              '<span class="qa-ts">' + it.ts + '</span></div><p>' + it.q + '</p></div>' +
            (it.a
              ? '<div class="qa-a"><span class="qa-av">' + icon('user', 14) + '</span>' +
                  '<div class="qa-a-body"><div class="qa-a-h"><b>' + c.teacher + '</b>' + vbadge() +
                  '<span class="qa-ts">' + it.ats + '</span></div><p>' + it.a + '</p></div></div>'
              : '<div class="qa-wait">' + icon('clock', 14) + '<span>في انتظار رد المدرّس</span></div>') +
          '</div>').join('') + '</div>'
          : '<div class="qa-empty tiny">لسه مفيش أسئلة على الدرس ده — ابعت أول سؤال.</div>');
    } else {
      html = '<div class="card press" style="padding:14px">' +
        '<p class="small muted" style="margin:0 0 12px">عندك مشكلة في الدرس أو في الصوت؟ فريق الدعم معاك من ٩ ص لـ ٩ م.</p>' +
        '<button class="btn block sm" data-go="support">تواصل مع الدعم</button></div>';
    }
    return html;
  };

  return '<div class="screen tight">' +
    '<div class="player">' +
      '<button class="dl-mini' + (isDownloaded(dk) ? ' on' : '') + '" data-act="toggleDownload" data-v="' + dk + '" aria-label="تحميل الفيديو">' +
        icon(isDownloaded(dk) ? 'check' : 'download', 15) + '</button>' +
      '<button class="play" data-act="play" aria-label="تشغيل">' + icon('play', 24) + '</button>' +
      '<div class="pl-bar"><span class="bar"><i id="pl-fill" style="width:' + pct + '%"></i></span></div>' +
    '</div>' +

    '<div class="lhead">' +
      (next ? '<button class="lnext" data-go="lesson/' + c.id + '/' + next.n + '"><span>التالي</span>' + icon('chev', 13) + '</button>' : '') +
      '<b class="ltitle">' + l.title + '</b>' +
      '<div class="lteach"><span>' + c.teacher + '</span>' + vbadge() + '</div>' +
    '</div>' +

    '<div class="chips ltabs" style="margin-top:16px">' +
      tabs.map(t => '<button class="chip' + (tab === t[0] ? ' on' : '') + '" data-act="setTab" data-v="' + t[0] + '">' + t[1] + '</button>').join('') +
    '</div>' +
    '<div class="cpanes lpanes" id="lpanes" style="margin-top:6px"><div class="ltrack' + (ti ? ' p' + ti : '') + '" id="ltrack">' +
      order.map((k, i) => '<div class="cpane" id="lpane-' + i + '">' + pane(k) + '</div>').join('') +
    '</div></div>' +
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
var PHOTO_IDS = ['phy3', 'statics', 'engchem'];
var PHOTO_PKGS = PHOTO_IDS.map(function(id){ return DB.packages.filter(function(p){ return p.id === id; })[0]; }).filter(Boolean);
var REST_PKGS = DB.packages.filter(function(p){ return PHOTO_IDS.indexOf(p.id) < 0; });
window.pkgToggle = function(btn){
  var box = document.getElementById('pkgRest');
  if(!box) return;
  var open = box.hasAttribute('hidden');
  if(open){ box.removeAttribute('hidden'); btn.textContent = 'عرض أقل'; }
  else { box.setAttribute('hidden', ''); btn.textContent = 'عرض الكل (' + REST_PKGS.length + ' باقة)'; }
};

V.packages = function(){
  return '<div class="screen tight">' +
    pageHead('ic-gift.png', 'قائمة الباقات', 'كل باقات السنة الدراسية في مكان واحد',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    '<div class="pkg-stack">' + PHOTO_PKGS.map(pkgCard).join('') + '</div>' +
    '<button class="press" style="width:100%;margin:12px 0;padding:13px;border-radius:16px;border:1.5px solid var(--line);background:#fff;font:600 14px/1 inherit;color:var(--brand)" onclick="pkgToggle(this)">عرض الكل (' + REST_PKGS.length + ' باقة)</button>' +
    '<div class="pkg-stack" id="pkgRest" hidden>' + REST_PKGS.map(pkgCard).join('') + '</div>' +
    '<div class="card press" style="padding:14px;margin-top:6px">' +
      '<div class="inline" style="gap:10px">' + icon('question', 18) + '<span class="small muted">الباقة بتفتح الكورسات كلها مرة واحدة، وبتفضل معاك لحد نهاية العام الدراسي.</span></div>' +
    '</div>' +
  '</div>';
};

/* ---------- المدرسين ---------- */
V.exList = function(){
  const q = (S.exSearch || '').trim();
  const tid = S.exTeacher || '', yr = S.exYear || '', srt = S.exSort || '';
  let pool = DB.courses.slice();
  if(q) pool = pool.filter(c => (c.title + ' ' + c.teacher + ' ' + c.subject + ' ' + c.stage).indexOf(q) >= 0);
  if(tid) pool = pool.filter(c => c.tid === tid);
  if(yr) pool = pool.filter(c => c.stage === yr);
  if(srt === 'asc') pool.sort((a, b) => a.price - b.price);
  else if(srt === 'desc') pool.sort((a, b) => b.price - a.price);
  const mine = pool.filter(c => isEnrolled(c));
  const rest = pool.filter(c => !isEnrolled(c));
  const none = '<div class="card press center" style="padding:22px"><p class="small muted" style="margin:0">مفيش نتايج مطابقة. جرّب كلمة تانية أو شيل الفلتر.</p></div>';
  return '<div class="hub-sec">' +
      '<div class="sec-head"><h2>العروض والباقات<img class="sic" src="ic-gift.png" alt=""></h2></div>' +
      '<div class="grid2 hub-grid">' + PHOTO_PKGS.map(pkgCard).join('') + '</div>' +
      '<button class="press" style="width:100%;margin:10px 0;padding:12px;border-radius:14px;border:1.5px solid var(--line);background:#fff;font:600 13px/1 inherit;color:var(--brand)" onclick="pkgToggle(this)">عرض الكل (' + REST_PKGS.length + ' باقة)</button>' +
      '<div class="grid2 hub-grid" id="pkgRest" hidden>' + REST_PKGS.map(pkgCard).join('') + '</div>' +
    '</div>' +
    '<div class="hub-sec">' +
      '<div class="sec-head"><h2>كورسات المنصة</h2><span class="tiny">' + rest.length + ' كورس</span></div>' +
      (rest.length ? '<div class="grid2 hub-grid">' + rest.map(myCard).join('') + '</div>' : none) +
    '</div>' +
    '<div class="hub-sec">' +
      '<div class="sec-head"><h2>كورساتك المشترك فيها</h2><span class="tiny">' + mine.length + ' كورس</span></div>' +
      (mine.length ? '<div class="grid2 hub-grid">' + mine.map(mineCard).join('') + '</div>' : none) +
    '</div>';
};

V.teachers = function(){
  const years = [];
  DB.courses.forEach(c => { if(years.indexOf(c.stage) < 0) years.push(c.stage); });
  const chip = (act, v, label, on) => '<button class="chip' + (on ? ' on' : '') + '" data-act="' + act + '" data-v="' + v + '">' + label + '</button>';
  const panel = S.exOpen
    ? '<div class="exf">' +
        '<div class="exf-row"><span class="exf-lbl">الترتيب</span><div class="exf-chips">' +
          chip('exSort', 'desc', 'السعر: الأعلى أولاً', S.exSort === 'desc') +
          chip('exSort', 'asc', 'السعر: الأقل أولاً', S.exSort === 'asc') +
        '</div></div>' +
        '<div class="exf-row"><span class="exf-lbl">المحاضر</span><div class="exf-chips">' +
          DB.teachers.map(t => chip('exTeacher', t.id, t.name.replace('د. ', '').replace('م. ', '').replace('أ. ', ''), S.exTeacher === t.id)).join('') +
        '</div></div>' +
        '<div class="exf-row"><span class="exf-lbl">السنة الدراسية</span><div class="exf-chips">' +
          years.map(y => chip('exYear', y, y, S.exYear === y)).join('') +
        '</div></div>' +
      '</div>'
    : '';
  return '<div class="screen tight">' +
    pageHead('ic-medal.png', 'المحاضرين', DB.courses.length + ' كورس و' + DB.packages.length + ' باقات على المنصة', '<button class="phead-x" data-go="mycourses" aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    '<div class="exbar">' +
      '<div class="search">' + icon('search', 17) +
        '<input type="search" placeholder="ابحث باسم محاضر أو كورس" data-exsearch value="' + (S.exSearch || '') + '" aria-label="بحث">' +
      '</div>' +
      '<button class="exf-btn' + (S.exOpen ? ' on' : '') + '" data-act="exOpen">' + icon('filter', 15) + '<span>فلترة</span></button>' +
    '</div>' +
    panel +
    '<div id="ex-list">' + V.exList() + '</div>' +
  '</div>';
};

/* ---------- صفحة المدرس ---------- */
V.teacher = function(args){
  const t = DB.teachers.filter(x => x.id === args[0])[0] || DB.teachers[0];
  const courses = DB.courses.filter(c => c.tid === t.id);
  const tcv = (courses.filter(c => c.cov)[0] || {}).cov || '';
  return '<div class="screen tight">' +
    '<div class="cover ccover' + (tcv ? ' has-cov' : '') + '">' + (tcv ? '<img class="ccov-img" src="' + tcv + '" alt="">' : art(courses[0] ? courses[0].art : 'book')) + '</div>' +
    '<div class="card" style="padding:18px;text-align:center;margin-top:14px">' +
      '<span class="ava lg photo" style="margin:0 auto 10px;width:68px;height:68px">' + tface(t) + '</span>' +
      '<b style="font-size:15px;display:block">' + t.name + '</b>' +
      '<span class="tiny">' + t.subject + '</span>' +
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
            '<div class="cover' + (c.cov ? ' has-cov' : '') + '" style="width:88px;height:64px;flex:0 0 auto">' + (c.cov ? '<img class="ccov-img" src="' + c.cov + '" alt="">' : art(c.art)) +
              '<div class="ct" style="padding:7px"><div class="top"></div><div class="btm"><span class="pill" style="font-size:9px;padding:2px 6px">' + c.subject + '</span></div></div></div>' +
            '<div class="grow"><b style="font-size:12.5px;line-height:1.45">' + c.title + '</b>' +
              '<div class="meta"><span>' + c.lessons + ' درس</span><span>' + c.hours + ' ساعة</span>' +
                (isEnrolled(c) ? '<span class="tc-on">مشترك</span>' : '') + '</div></div>' +
            '<b style="font-size:12px">' + (isEnrolled(c) ? '' : money(c.price)) + '</b>' +
          '</div>' +
        '</div>'
      ).join('') +
    '</div>' +
  '</div>';
};

/* ---------- الحساب ---------- */
function stepperBox(){
  const pts = (typeof S !== 'undefined' && S.steps) ? S.steps : 0;
  const MIL = [
    ['سجّل حسابك', 1],
    ['أول فيديو كامل', 2],
    ['١٠٠ نقطة', 100],
    ['كورس مجاني', 365]
  ];
  let cur = 0;
  for(let i = 0; i < MIL.length; i++){ if(pts >= MIL[i][1]) cur = i; }
  if(pts >= 365) cur = MIL.length - 1;
  const cells = MIL.map(function(m, i){
    const cls = i < cur ? ' done' : (i === cur ? ' cur' : '');
    return '<span class="stp' + cls + '"><i>' + (i < cur ? icon('check', 11) : (i + 1)) + '</i><b>' + m[0] + '</b></span>';
  }).join('<span class="stp-line"></span>');
  return '<button class="acct-stepper" data-go="steps">' +
      '<span class="stp-head"><b>نظام الخطوات</b><span class="tiny">' + pts.toLocaleString('en-US') + ' نقطة من ٣٦٥</span></span>' +
      '<span class="stp-track">' + cells + '</span>' +
    '</button>';
}

V.account = function(){
  const u = DB.user;
  const GRP = [
    ['الحساب', [
      { t:'ألعاب دراسية', s:'تحديات وكويزات سريعة', go:'games', img:'ic-medal.png' },
      { t:'المتجر', s:'ملخصات ومذكرات', go:'store', img:'ic-bag.png' },
      { t:'الكورسات المحفوظة', s:S.savedItems.length + ' كورسات محفوظة', go:'saved', img:'ic-doc.png' },
      { t:'الفيديوهات المحمّلة', s:(S.downloads || []).length + ' فيديو متاح أوفلاين', go:'downloads', img:'ic-video.png' }
    ]],
    ['الإعدادات', [
      { t:'إعدادات الحساب', s:'الاسم · الصف · المدرسة', go:'settings', i:'user' },
      { t:'المظهر', s:S.theme === 'dark' ? 'داكن' : 'فاتح', go:'appearance', i:'moon' },
      { t:'الإشعارات', s:'الدروس الجديدة · المراجعات', go:'notifications', i:'bell' }
    ]],
    ['المزيد من المعلومات', [
      { t:'هل تحتاج إلى المساعدة؟', go:'support', i:'headset' },
      { t:'من نحن', act:'info', v:'about', i:'spark' },
      { t:'الشروط والأحكام', act:'info', v:'terms', i:'shield' },
      { t:'مشاركة التطبيق', act:'shareApp', i:'share' },
      { t:'تقييم التطبيق', act:'rateSheet', i:'star' }
    ]]
  ];
  const row = r => {
    const ic = r.img ? '<img class="row3d" src="' + r.img + '" alt="">' : '<span class="row-ic">' + icon(r.i, 16) + '</span>';
    const txt = '<span class="grow"><b>' + r.t + '</b>' + (r.s ? '<span class="tiny">' + r.s + '</span>' : '') + '</span>';
    const chev = '<span class="chev">' + icon('chev', 16) + '</span>';
    return '<button class="acct-row" ' + (r.go ? 'data-go="' + r.go + '"' : 'data-act="' + r.act + '"' + (r.v ? ' data-v="' + r.v + '"' : '')) + '>' +
      (r.icLeft ? txt + ic + chev : ic + txt + chev) +
    '</button>';
  };
  return '<div class="screen tight">' +
    '<div class="acct-banner">' +
    '<div class="acct-hero">' +
      '<button class="acct-ava" data-act="openAvatar" aria-label="تغيير صورة البروفايل">' +
        (S.avatarPhoto ? '<img src="' + S.avatarPhoto + '" alt="">' : avatarSVG(S.avatar)) +
        '<span class="acct-cam">' + icon('camera', 14) + '</span>' +
      '</button>' +
      '<b class="acct-name">' + u.name + '</b>' +
      '<div class="acct-meta">' + acctStage() + ' · ' + u.school + '</div>' +
    '</div>' +
    '<div class="acct-pills">' +
      '<button class="acct-pill" data-go="progress">' + icon('chart', 16) + '<span>تقدّمي</span></button>' +
      '<button class="acct-pill" data-go="wallet">' + icon('wallet', 16) + '<span>المحفظة</span></button>' +
      '<button class="acct-pill" data-go="settings">' + icon('user', 16) + '<span>تعديل البيانات</span></button>' +
    '</div>' +
    '</div>' +
    '<button class="acct-wallet" data-go="wallet">' +
      '<span class="aw-glow"></span>' +
      '<span class="aw-top"><span class="aw-lbl">رصيد المحفظة</span><span class="aw-ic">' + icon('wallet', 17) + '</span></span>' +
      '<b class="aw-bal">' + money(DB.wallet.balance) + '</b>' +
      '<span class="aw-row"><span class="aw-note">تقدر تشحن وتدفع كورساتك من المحفظة</span>' +
        '<span class="aw-cta">' + icon('plus', 14) + ' اشحن</span></span>' +
    '</button>' +
    stepperBox() +
    '</div>' +
    GRP.map(g =>
      '<div class="grp-head">' + g[0] + '</div>' +
      '<div class="acct-grp">' + g[1].map(row).join('') + '</div>'
    ).join('') +
    '<div class="acct-grp logout-grp"><button class="acct-row logout" data-go="login">' +
      icon('logout', 16) + '<b>تسجيل الخروج</b></button></div>' +
    '<p class="tiny center" style="margin:18px 0 6px">الخطوة أكاديمي · الإصدار 2.0</p>' +
  '</div>';
};

/* ---------- ألعاب دراسية ---------- */
V.games = function(){
  const G = [
    ['تحدي سريع', '١٠ أسئلة · ٣ دقايق', 'clock'],
    ['بطاقات المراجعة', 'راجع قبل الامتحان', 'layers'],
    ['ترتيب الخطوات', 'رتّب حل المسألة', 'list'],
    ['تحدي الأصدقاء', 'العب مع زمايلك', 'users']
  ];
  return '<div class="screen tight">' +
    pageHead('ic-medal.png', 'ألعاب دراسية', 'تعلّم وانت بتلعب') +
    G.map(g =>
      '<div class="card" style="padding:13px;margin-bottom:10px">' +
        '<div class="inline" style="justify-content:space-between">' +
          '<span class="inline" style="gap:11px"><span class="row-ic">' + icon(g[2], 17) + '</span>' +
            '<span><b style="font-size:12.8px;display:block">' + g[0] + '</b><span class="tiny">' + g[1] + '</span></span></span>' +
          '<button class="btn sm" data-act="soon">ابدأ</button>' +
        '</div>' +
      '</div>'
    ).join('') +
    '<div class="soft-note">' + icon('spark', 15) + '<span>كل لعبة بتديك خطوات على حسابك، وتظهر في ترتيب زمايلك.</span></div>' +
  '</div>';
};

/* ---------- تقدّمي ---------- */
/* ---------- خطواتك ---------- */
function stepsCard(){
  const done = S.steps >= STEPS_GOAL;
  const left = Math.max(0, STEPS_GOAL - S.steps);
  const got = !!(S.stepsDay && S.stepsDay.got);
  return '<div class="card steps-hero">' +
    '<button class="steps-ring big" data-go="steps" aria-label="صفحة خطواتك">' +
      '<svg viewBox="0 0 120 120" aria-hidden="true">' +
        '<circle class="rbg" cx="60" cy="60" r="52"></circle>' +
        '<circle class="rfg" id="steps-ring-fg" cx="60" cy="60" r="52" style="stroke-dasharray:' + RING_LEN.toFixed(1) + ';stroke-dashoffset:' + (RING_LEN * (1 - Math.min(1, S.steps / STEPS_GOAL))).toFixed(1) + '"></circle>' +
      '</svg>' +
      '<span class="steps-in"><b class="num" id="steps-num">' + S.steps.toLocaleString('en-US') + '</b><span>من ٣٦٥ خطوة</span></span>' +
    '</button>' +
    '<p class="steps-line">فيديو كامل = <b>+٢</b> · ١٥ دقيقة على المنصة = <b>+١</b></p>' +
    '<div class="steps-day slim' + (got ? ' on' : '') + '" id="steps-day">' + stepsDayHtml() + '</div>' +
    (done ? '<button class="btn primary block" data-go="steps" style="margin-top:12px">اختار كورسك المجاني</button>' : '') +
    '<span class="tiny steps-left" id="steps-left">' + (done ? '' : 'فاضل لك ' + left + ' خطوة على الكورس المجاني') + '</span>' +
  '</div>';
}
function stepsNote(){
  const done = S.steps >= STEPS_GOAL;
  const left = Math.max(0, STEPS_GOAL - S.steps);
  return '<div class="card steps-note">' +
    '<div class="steps-note-top">' +
      '<div class="grow">' +
        '<b class="steps-note-t">' + (done ? 'مبروك! اختار كورسك المجاني' : 'إزاي بتكسب نقاط؟') + '</b>' +
        '<p class="tiny">فيديو كامل = <b>+٢</b> · ١٥ دقيقة على المنصة = <b>+١</b></p>' +
      '</div>' +
      '<span class="steps-badge"><b class="num" id="steps-note-num">' + S.steps.toLocaleString('en-US') + '</b><span>نقطة</span></span>' +
    '</div>' +
    '<div class="steps-bar"><i style="width:' + stepsPct().toFixed(1) + '%"></i></div>' +
  '</div>';
}
function lockCard(c, open){
  const left = Math.max(0, STEPS_GOAL - S.steps);
  const act = open ? ' data-act="claimReward" data-v="' + c.id + '"' : '';
  return '<div class="lockcard' + (open ? ' openable' : '') + '"' + act + '>' +
    '<div class="lockart">' + art(c.art) +
      '<span class="lock-badge">' + (open ? icon('check', 12) : icon('lock', 12)) + '</span>' +
    '</div>' +
    '<b class="lock-t">' + c.title.split('—')[0].trim() + '</b>' +
    '<div class="tiny lock-teacher">' + c.teacher + vbadge() + '</div>' +
    '<div class="lock-price pcard-price"><b class="num' + (open ? ' is-free' : '') + '">٣٦٥</b><span class="pcard-unit">نقطة</span></div>' +
    '<div class="lock-cta' + (open ? ' free' : '') + '">' + (open ? 'مجاني بالنقاط — افتحه' : 'فاضل لك ' + left + ' نقطة') + '</div>' +
  '</div>';
}
V.steps = function(){
  const done = S.steps >= STEPS_GOAL;
  const left = Math.max(0, STEPS_GOAL - S.steps);
  const avail = DB.courses.filter(c => !isEnrolled(c) && S.rewardCourse !== c.id);
  return '<div class="screen tight">' +
    pageHead('ic-medal.png', 'خطواتك',
      done ? 'مبروك! اختار كورسك المجاني' : 'فاضل ' + left + ' نقطة وتقدر تفتح كورس مجاني',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    stepsNote() +
    '<div class="sec">' +
      '<div class="sec-head"><h2>' + (done ? 'كورسات متاحة ليك' : 'كورسات تقدر تفتحها') + '</h2>' +
        '<span class="tiny">' + (done ? 'اختار واحد مجانًا' : 'كل كورس بـ ٣٦٥ نقطة') + '</span></div>' +
      (avail.length
        ? '<div class="grid2 hub-grid">' + avail.map(function(c){ return lockCard(c, done); }).join('') + '</div>'
        : '<div class="empty"><span class="empty-ic">' + icon('check', 24) + '</span><b>انت مشترك في كل الكورسات</b>' +
          '<p class="small muted">مفيش كورس فاضل تفتحه بالنقاط دلوقتي.</p></div>') +
    '</div>' +
  '</div>';
};

V.progress = function(){
  const u = DB.user;
  const mine = DB.courses.filter(c => isEnrolled(c));
  const max = Math.max.apply(null, DB.week.map(w => w.v));
  return '<div class="screen tight">' +
    pageHead('ic-medal.png', 'تقدّمي', 'شوف انت وصلت لفين وكمّلت قد إيه',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    '<div class="card" style="padding:18px">' +
      '<div class="inline" style="gap:16px">' +
        '<div style="position:relative;width:104px;height:104px;border-radius:50%;background:conic-gradient(#3f6a90 0 ' + u.percent + '%, #dbe2ec ' + u.percent + '% 100%);box-shadow:var(--in);flex:0 0 auto">' +
          '<div style="position:absolute;inset:10px;border-radius:50%;background:var(--grad);box-shadow:var(--out-sm);display:grid;place-items:center;text-align:center">' +
            '<div><b class="num" style="font-size:19px;letter-spacing:-.6px;display:block;line-height:1.1">' + u.percent + '%</b><span class="tiny">إنجاز</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="grow">' +
          '<b style="font-size:14px;display:block">مستواك الحالي</b>' +
          '<p class="small muted" style="margin:3px 0 9px">كمّلت ' + u.percent + '% من محتوى كورساتك. باقي 6 دروس وتخلص الفصل الأول.</p>' +
          '<div class="inline" style="gap:7px"><span class="badge ok">' + icon('fire', 12) + ' <span class="num">' + u.streak + '</span> يوم</span>' +
          '<span class="badge">' + icon('medal', 12) + ' المستوى 4</span></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="stats">' +
        '<div class="stat"><div class="v num">' + u.hours + '</div><div class="k">ساعة مشاهدة</div></div>' +
        '<div class="stat"><div class="v num">14</div><div class="k">درس مكتمل</div></div>' +
        '<div class="stat"><div class="v num" id="steps-tile">' + S.steps.toLocaleString('en-US') + '</div><div class="k">خطوة</div></div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>تقدّمك في كل كورس</h2></div>' +
      mine.map(c => {
        const p = courseProgress(c);
        return '<div class="card" style="padding:13px;margin-bottom:10px">' +
          '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">' + c.title.split('—')[0].trim() + '</b><span class="tiny num">' + p + '%</span></div>' +
          '<div class="bar thin" style="margin-top:9px"><i style="width:' + p + '%"></i></div>' +
          '<div class="inline" style="justify-content:space-between;margin-top:8px"><span class="tiny">' + c.teacher + '</span><span class="tiny">' + c.lessons + ' درس</span></div>' +
        '</div>';
      }).join('') +
      DB.courses.filter(c => !isEnrolled(c)).slice(0, 2).map(c =>
        '<div class="card press" style="padding:13px;margin-bottom:10px">' +
          '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">' + c.title.split('—')[0].trim() + '</b><span class="badge lock">' + icon('lock', 11) + ' مقفول</span></div>' +
          '<div class="inline" style="justify-content:space-between;margin-top:8px"><span class="tiny">' + c.lessons + ' درس · ' + c.hours + ' ساعة</span>' +
          '<button class="btn ghost sm" data-go="course/' + c.id + '">اشترك</button></div>' +
        '</div>'
      ).join('') +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>نشاطك الأسبوع ده</h2><span class="tiny">بالدقايق</span></div>' +
      '<div class="card" style="padding:14px">' +
        '<div class="chart">' +
          DB.week.map(w => '<div class="col' + (w.v < 25 ? ' off' : '') + '"><i style="height:' + Math.round((w.v / max) * 72) + 'px"></i><span>' + w.d.slice(0, 3) + '</span></div>').join('') +
        '</div>' +
        '<div class="inline" style="justify-content:space-between;margin-top:12px"><span class="tiny">إجمالي الأسبوع</span><b class="num" style="font-size:12.5px">328 دقيقة</b></div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>أوسمة</h2></div>' +
      '<div class="wrap">' +
        [['أول كورس', 'award'], ['7 أيام متواصلة', 'fire'], ['كويز كامل', 'medal'], ['أعلى درجة', 'star']].map((a, i) =>
          '<span class="badge' + (i < 3 ? ' acc' : '') + '">' + icon(a[1], 12) + ' ' + a[0] + '</span>'
        ).join('') +
      '</div>' +
    '</div>' +
  '</div>';
};

/* ---------- الإشعارات ---------- */
V.notifications = function(){
  const PREFS = [['notif', 'الدروس الجديدة', 'أول ما درس ينزل'], ['live', 'المراجعات المباشرة', 'قبل البث بنص ساعة'], ['wifi', 'التحميل على Wi-Fi فقط', 'عشان ما تستهلكش الباقة']];
  const fresh = S.notifRead ? [] : DB.notifications.filter(n => n.unread);
  const list = fresh.length
    ? fresh.map(n =>
        '<div class="note unread">' +
          '<span class="ico">' + icon(n.icon, 16) + '</span>' +
          '<div class="grow"><b>' + n.title + '</b><p>' + n.body + '</p><div class="when">' + n.when + '</div></div>' +
          '<span class="note-dot" aria-label="جديد"></span>' +
        '</div>').join('')
    : '<div class="empty-notes">' +
        '<span class="en-ic">' + icon('bell', 22) + '</span>' +
        '<b>لا توجد إشعارات جديدة</b>' +
        '<span class="tiny">لما ينزل درس جديد أو مراجعة مباشرة، هتلاقيها هنا.</span>' +
      '</div>';
  return '<div class="screen tight">' +
    pageHead('ic-live.png', 'الإشعارات', 'الجديد اللي محتاج انتباهك',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    '<div class="grp-head">مفاتيح الإشعارات</div>' +
    '<div class="acct-grp">' + PREFS.map(o =>
      '<div class="acct-row"><span class="row-ic">' + icon('bell', 16) + '</span>' +
        '<span class="grow"><b>' + o[1] + '</b><span class="tiny">' + o[2] + '</span></span>' +
        '<button class="switch' + (S.prefs[o[0]] ? ' on' : '') + '" data-act="togglePref" data-v="' + o[0] + '"><i></i></button>' +
      '</div>').join('') + '</div>' +
    (fresh.length
      ? '<div class="inline" style="justify-content:space-between;margin:18px 4px 10px">' +
          '<span class="tiny">' + fresh.length + ' إشعار غير مقروء</span>' +
          '<button class="btn ghost sm" data-act="readAll">تعليم الكل كمقروء</button>' +
        '</div>'
      : '<div class="inline" style="justify-content:space-between;margin:18px 4px 10px">' +
          '<span class="tiny">مفيش جديد</span>' +
        '</div>') +
    list +
    '<div class="card press" style="padding:14px;margin-top:6px">' +
      '<div class="inline" style="gap:10px">' + icon('bell', 17) + '<span class="small muted">هتوصلك إشعارات الدروس الجديدة والمراجعات المباشرة أول ما تنزل.</span></div>' +
    '</div>' +
  '</div>';
};

/* ---------- المتجر ---------- */
V.store = function(){
  const cartN = (S.cartItems || []).length, resN = (S.reserved || []).length;
  return '<div class="screen tight">' +
    pageHead('ic-shop.png', 'المتجر', 'لبس · كتب · أدوات') +
    '<div class="store-bar">' +
      '<button class="store-chip" data-go="cart">' + icon('cart', 15) + '<span>السلة</span>' + (cartN ? '<i class="chip-n">' + cartN + '</i>' : '') + '</button>' +
      '<button class="store-chip" data-go="reserved">' + icon('bookmark', 15) + '<span>المحجوزات</span>' + (resN ? '<i class="chip-n">' + resN + '</i>' : '') + '</button>' +
    '</div>' +
    '<div class="sec">' +
      storeGrid(DB.store) +
    '</div>' +
  '</div>';
};

/* ---------- الكورسات المحفوظة ---------- */
V.saved = function(){
  const ids = S.savedItems || [];
  const list = DB.courses.filter(c => ids.indexOf(c.id) > -1);
  return '<div class="screen tight">' +
    pageHead('ic-doc.png', 'الكورسات المحفوظة', 'الكورسات اللي حفظتها للرجوع ليها',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    (list.length
      ? '<div class="grid2 hub-grid">' + list.map(myCard).join('') + '</div>'
      : '<div class="empty"><span class="empty-ic">' + icon('bookmark', 26) + '</span>' +
        '<b>مفيش كورسات محفوظة</b><p class="small muted">دوس علامة الحفظ على أي كورس وهتلاقيه هنا.</p>' +
        '<button class="btn primary" data-go="teachers" style="margin-top:12px">اتفرج على الكورسات</button></div>') +
  '</div>';
};

/* ---------- المحفظة ---------- */
V.wallet = function(){
  const walletBody =
    '<div class="card gloss" style="padding:18px">' +
      '<div class="inline" style="justify-content:space-between"><span class="badge" style="background:rgba(255,255,255,.18);box-shadow:none;color:#eef5fb">رصيد المحفظة</span>' + icon('wallet', 18) + '</div>' +
      '<div style="font-size:28px;font-weight:700;letter-spacing:-1px;margin-top:14px">' + money(DB.wallet.balance) + '</div>' +
      '<p class="tiny" style="margin:4px 0 14px">تقدر تشحن وتدفع كورساتك من المحفظة مباشرة</p>' +
      '<div class="inline" style="gap:9px">' +
        '<button class="btn sm block" style="background:rgba(255,255,255,.94);color:#0a3f7d;box-shadow:0 8px 18px -10px rgba(0,0,0,.55)" data-act="soon">شحن الرصيد</button>' +
        '<button class="btn sm block" style="background:rgba(255,255,255,.16);color:#eef5fb;box-shadow:none;border:1px solid rgba(255,255,255,.24)" data-act="soon">كود شحن</button>' +
      '</div>' +
    '</div>' +
    '<div class="sec">' +
      '<div class="sec-head"><h2>آخر العمليات</h2></div>' +
      DB.wallet.tx.map(t =>
        '<div class="card" style="padding:12px;margin-bottom:9px">' +
          '<div class="inline" style="justify-content:space-between">' +
            '<div><b style="font-size:12px">' + t.t + '</b><div class="tiny">' + t.d + '</div></div>' +
            '<b style="font-size:12.5px;color:' + (t.v > 0 ? 'var(--good)' : 'var(--ink)') + '"><span class="num" dir="ltr">' + (t.v > 0 ? '+' : '−') + Math.abs(t.v) + '</span> ج.م</b>' +
          '</div>' +
        '</div>'
      ).join('') +
    '</div>';
  return '<div class="screen tight">' +
    pageHead('ic-wallet.png', 'المحفظة', 'رصيدك وآخر العمليات',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    walletBody +
  '</div>';
};

/* ---------- المظهر ---------- */
V.appearance = function(){
  const opt = (act, val, t, sub, on, ic, tStyle) =>
    '<button class="opt-row' + (on ? ' on' : '') + '" data-act="' + act + '" data-v="' + val + '">' +
      (ic ? '<span class="row-ic">' + icon(ic, 16) + '</span>' : '') +
      '<span class="grow"><b' + (tStyle ? ' style="' + tStyle + '"' : '') + '>' + t + '</b>' + (sub ? '<span class="tiny">' + sub + '</span>' : '') + '</span>' +
      (on ? '<span class="opt-check">' + icon('check', 12) + '</span>' : '') +
    '</button>';
  const FSS = [['s', 'صغير', 'تشوف محتوى أكتر في الشاشة', 'calc(11.5px * var(--fs))'], ['m', 'متوسط', 'المقاس المريح للأغلبية', 'calc(14px * var(--fs))'], ['l', 'كبير', 'أوضح للقراية الطويلة', 'calc(18.5px * var(--fs))']];
  const RAD = [['sharp', 'حادة', 'زوايا مربعة وحديثة'], ['mid', 'متوسطة', 'الشكل الحالي'], ['round', 'مدورة جدًا', 'كروت ناعمة زي iOS']];
  const HUES = [[212, 'أزرق الخطوة'], [190, 'سماوي'], [160, 'أخضر'], [120, 'زيتي'], [75, 'ليموني'], [45, 'ذهبي'], [25, 'برتقالي'], [5, 'أحمر'], [335, 'وردي'], [275, 'بنفسجي']];
  return '<div class="screen tight">' +
    '<div class="phead ic-first">' +
      '<span class="phead-txt"><b>المظهر</b><span>شكل المنصة اللي يريحك</span></span>' +
      '<span class="phead-ic solid-ic">' + icon('moon', 20) + '</span>' +
      '<span class="phead-act"><button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button></span>' +
    '</div>' +
    '<div class="app-sec-t">الوضع</div>' +
    '<div class="opt-list">' +
      opt('setTheme2', 'light', 'فاتح', 'أسطح بيضاء ومريحة في النهار', S.theme === 'light', 'sun') +
      opt('setTheme2', 'dark', 'داكن', 'أسطح غامقة مريحة للعين بالليل', S.theme === 'dark', 'moon') +
    '</div>' +
    '<div class="app-sec-t">حجم النص</div>' +
    '<div class="opt-list">' + FSS.map(f => opt('setFs', f[0], f[1], f[2], (S.fs === 1 && f[0] === 'm') || (S.fs < 1 && f[0] === 's') || (S.fs > 1 && f[0] === 'l'), null, f[3])).join('') + '</div>' +
    '<div class="app-sec-t">لون المنصة</div>' +
    '<div class="set-card" style="padding:14px">' +
      '<div class="sw-row">' +
        HUES.map(h => '<button class="sw' + (S.hue === h[0] ? ' on' : '') + '" style="--sw:' + hx(h[0], 78, 46) + '" data-act="setHue" data-v="' + h[0] + '" aria-label="' + h[1] + '"></button>').join('') +
        '<button class="sw sw-more" data-act="colorSheet" aria-label="كل الألوان">···</button>' +
      '</div>' +
      '<p class="tiny" style="margin:10px 0 0">اللون بيتغيّر في كل حاجة: الأزرار، اللينكات، الأيقونات، التوهجات، واللوجو.</p>' +
    '</div>' +
    '<div class="app-sec-t">الحواف</div>' +
    '<div class="opt-list">' + RAD.map(r => opt('setRad', r[0], r[1], r[2], (S.rad === 1 && r[0] === 'mid') || (S.rad < 1 && r[0] === 'sharp') || (S.rad > 1 && r[0] === 'round'))).join('') + '</div>' +
  '</div>';
};

/* ---------- إعدادات الحساب ---------- */
V.settings = function(){
  const A = S.acct;
  const row = (ic, lbl, val, st, cls, dir, act, v) =>
    '<button class="set-row" data-act="' + act + '" data-v="' + v + '">' +
      '<span class="row-ic">' + icon(ic, 16) + '</span>' +
      '<span class="grow"><span class="set-lbl">' + lbl + '</span>' +
        '<b class="set-val"' + (dir ? ' dir="ltr"' : '') + '>' + val + '</b></span>' +
      (st ? '<span class="set-status ' + cls + '">' + st + '</span>' : '') +
      '<span class="chev">' + icon('chev', 16) + '</span>' +
    '</button>';
  return '<div class="screen tight">' +
    pageHead('ic-gear.png', 'إعدادات الحساب', 'بياناتك الأساسية',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    '<div class="set-hero">' +
      '<button class="set-ava" data-act="openAvatar" aria-label="صورة شخصية">' +
        (S.avatarPhoto ? '<img src="' + S.avatarPhoto + '" alt="">' : avatarSVG(S.avatar)) +
      '</button>' +
      '<button class="set-link" data-act="openAvatar">إضافة صورة شخصية</button>' +
    '</div>' +
    '<div class="set-card">' +
      row('user', 'الاسم', A.name, 'موثّق', 'ok', '', 'acctSheet', 'name') +
      row('pin', 'الدولة & المدينة', A.place, '', '', '', 'acctSheet', 'place') +
      row('phone', 'رقم الهاتف', A.phone, A.phoneVerified ? 'موثّق' : 'غير مؤكد', A.phoneVerified ? 'ok' : 'no', 'ltr', 'acctSheet', 'phone') +
      row('mail', 'البريد الإلكتروني', A.email, A.emailVerified ? 'موثّق' : 'غير مؤكد', A.emailVerified ? 'ok' : 'no', 'ltr', 'acctSheet', 'email') +
    '</div>' +
    '<div class="set-card">' +
      row('award', 'المرحلة الدراسية', acctStage(), '', '', '', 'pickSheet', 'stage') +
      row('school', 'نوع المدرسة', acctSchool(), '', '', '', 'pickSheet', 'school') +
      row('route', 'المسار', acctTrack(), '', '', '', 'pickSheet', 'track') +
    '</div>' +
    '<div class="set-card">' +
      '<button class="set-row" data-act="acctSheet" data-v="pass">' +
        '<span class="row-ic">' + icon('lock', 16) + '</span>' +
        '<span class="grow"><span class="set-lbl">كلمة المرور</span><b class="set-val set-dots">••••••••••••</b></span>' +
        '<span class="chev">' + icon('chev', 16) + '</span>' +
      '</button>' +
    '</div>' +
    '<p class="tiny center" style="margin-top:4px">دوس على أي صف تغيّره. لو غيّرت المرحلة أو نوع المدرسة، الكورسات اللي بتظهرلك بتتظبط على اختيارك.</p>' +
  '</div>';
};

/* ---------- الدعم الفني ---------- */
/* ---------- الفيديوهات المحمّلة ---------- */
V.downloads = function(){
  const items = (S.downloads || []).map(function(k){
    const p = k.split(':');
    const c = courseById(p[0]);
    const l = c ? flatLessons(c).filter(function(x){ return x.n === Number(p[1]); })[0] : null;
    return (c && l) ? { c: c, l: l, k: k } : null;
  }).filter(Boolean);
  return '<div class="screen tight">' +
    pageHead('ic-video.png', 'الفيديوهات المحمّلة',
      items.length ? items.length + ' فيديو متاح أوفلاين' : 'اتفرج على دروسك من غير نت',
      '<button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true) +
    (items.length
      ? '<div class="grid2 hub-grid">' + items.map(function(it){
          return pcard({
            pkg: true, sm: true,
            art: it.c.art, cov: it.c.cov,
            rate: it.c.rating || '4.8',
            title: it.l.title,
            sub: '<span class="pcard-teacher">' + it.c.teacher + '</span>' + vbadge(),
            meta: '<span class="pcard-chip">' + icon('download', 11) + ' ' + dlMb(it.l).toFixed(1) + ' ميجا</span>' +
              '<span class="pcard-chip">' + icon('clock', 11) + ' ' + (it.l.mins || 12) + ' دقيقة</span>',
            priceHtml: '<span class="pcard-chip empty"></span>',
            cta: 'مسح التحميل', ctaClass: 'is-remove', ctaAct: 'removeDownload', ctaV: it.k,
            go: 'lesson/' + it.c.id + '/' + it.l.n
          });
        }).join('') + '</div>'
      : '<div class="empty"><span class="empty-ic">' + icon('download', 26) + '</span>' +
        '<b>لا توجد فيديوهات محمّلة</b>' +
        '<p class="small muted">نزّل أي درس من صفحة الكورس وهتلاقيه هنا جاهز من غير نت.</p>' +
        '<button class="btn primary" data-go="mycourses" style="margin-top:12px">روح لكورساتي</button></div>') +
  '</div>';
};

V.support = function(){
  return '<div class="screen tight">' +
    '<div class="card" style="padding:16px">' +
      '<div class="inline" style="gap:11px">' +
        '<span class="ava md acc">' + icon('headset', 20) + '</span>' +
        '<div class="grow"><b style="font-size:13.5px">فريق دعم الخطوة</b><div class="tiny">متاح من 9 صباحاً لـ 11 مساءً</div></div>' +
        '<span class="badge ok">متصل</span>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="field"><label>اكتب مشكلتك</label><textarea class="input" data-support-input placeholder="مثال: فيديو الدرس 3 واقف عند الدقيقة 12…"></textarea></div>' +
      '<button class="btn primary block" data-act="supportSend">ابعت الرسالة</button>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>مواضيع سريعة</h2></div>' +
      '<div class="wrap">' +
        ['مشكلة في الفيديو', 'الدفع والاشتراك', 'نسيت كلمة السر', 'شهادة إتمام', 'مشكلة في الكويز'].map(t =>
          '<button class="chip" data-act="soon">' + t + '</button>'
        ).join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>تواصل معنا</h2></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('pin', 16) + '</span><span class="grow"><b>واتساب الدعم</b><span class="tiny">رد خلال 15 دقيقة</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('phone', 16) + '</span><span class="grow"><b>مكالمة مع الدعم</b><span class="tiny">من 10ص لـ 6م</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('history', 16) + '</span><span class="grow"><b>تذاكري السابقة</b><span class="tiny">آخر تذكرة من 3 أيام</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
    '</div>' +
  '</div>';
};

/* ---------- مساعد خطوة ---------- */
V.assistant = function(){
  const quick = ['فين وقفت؟', 'لخّصلي الدرس', 'أرشحلي كورس', 'امتحنّي ٣ أسئلة'];
  const msgs = (S.msgs || DB.chat).map(m => {
    if(m.from === 'me'){
      return '<div class="msg me">' + m.text + '</div>';
    }
    return '<div class="msg ai">' + m.text +
      (m.formula ? '<div class="formula" dir="ltr">' + m.formula + '</div>' : '') +
      (m.actions ? '<div class="bub-actions">' + m.actions.map(a =>
        '<button class="mini" data-go="' + a[1] + '">' + a[0] + icon('arrow', 12) + '</button>').join('') + '</div>' : '') +
      '</div>';
  }).join('');

  return '<div class="screen tight">' +
    '<div class="soft-note" style="margin-bottom:12px">' + icon('spark', 15) +
      '<span>مساعد خطوة بيقرا كورساتك وتقدّمك، وبيجاوبك على المنهج وعلى أي حاجة في حسابك.</span></div>' +
    '<div class="chat">' + msgs +
      (S.typing ? '<div class="msg ai"><span class="typing"><i></i><i></i><i></i></span></div>' : '') +
    '</div>' +
  '</div>' +
  '<div class="composer">' +
      '<div class="quick">' +
        quick.map(q => '<button class="chip" data-act="chatQuick" data-v="' + q + '">' + q + '</button>').join('') +
      '</div>' +
      '<div class="row-in">' +
        '<input class="input" data-chat-input placeholder="اسأل مساعد خطوة…" aria-label="رسالتك">' +
        '<button class="send" data-act="chatSend" aria-label="إرسال">' + icon('send', 19) + '</button>' +
      '</div>' +
    '</div>';
};
