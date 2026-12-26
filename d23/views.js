/* ===== views part 1: home, courses, course, lesson, quiz ===== */
window.VIEWS = window.VIEWS || {};

/* ---------- home ---------- */
VIEWS.home = function () {
  const s = DATA.student;
  const subscribed = DATA.courses.filter(c => c.subscribed);
  const html = `
  ${TOP.home()}
  <div class="pad">
    <div class="eyebrow">${s.grade}</div>
    <h1 class="h1" style="margin-top:2px">مساء الخير، ${s.first}</h1>
    <p class="sub" style="margin-top:4px">فاضل ٩ دروس في الفيزياء قبل امتحان الباب.</p>

    <div class="hero" style="margin-top:16px">
      <div class="row">
        <div class="ring" style="--p:62"><div class="bg"></div><div class="in">٦٢٪</div></div>
        <div style="min-width:0;flex:1">
          <h3>الفيزياء — ثالثة ثانوي</h3>
          <div class="sub">كمّلت ١٥ درس من ٢٤ · آخر درس النهاردة</div>
        </div>
      </div>
      <a class="play" href="#/lesson/l4">
        <span class="pbtn">${IC.play}</span>
        <span class="tx"><b>معادلات الحركة الثلاث</b><span>الدرس ٤ · الحركة في خط مستقيم · ٢١:١٥</span></span>
        <span class="go">${IC.chev}</span>
      </a>
    </div>

    <div class="stats">
      <div class="stat"><b class="num">٣٤</b><span>درس مكتمل</span></div>
      <div class="stat"><b class="num">١٤:٠٢</b><span>ساعة مشاهدة</span></div>
      <div class="stat"><b class="num">١٢</b><span>يوم متواصل</span></div>
    </div>
  </div>

  <div class="pad">
    <div class="sec"><div><h2>كورساتي</h2><div class="kicker">٢ كورس شغّال</div></div><a class="link" href="#/progress">تقدّمي ${IC.chev}</a></div>
    <div class="clist">
      ${subscribed.map(c => COURSE_CARD(c, true)).join('')}
    </div>
  </div>

  <div class="sec pad"><div><h2>الباقات</h2><div class="kicker">وفّر لحد ٢٦٪ على المنهج كامل</div></div><a class="link" href="#/packages">الكل ${IC.chev}</a></div>
  <div class="rail">${DATA.packages.map(PKG_CARD).join('')}</div>

  <div class="pad">
    <div class="banner" style="margin-top:22px">
      <div class="bx">
        <h3>المراجعة النهائية بدأت</h3>
        <p>٣ مراجعات فيزياء وكيمياء وأحياء — ٤٨٠ ج.م بدل ٦٤٠.</p>
        <a class="btn acc" href="#/packages">اعرف التفاصيل</a>
      </div>
      <div class="deco">${IC.spark}</div>
    </div>
  </div>

  <div class="sec pad"><div><h2>المدرسين</h2><div class="kicker">٥ مدرسين معتمدين</div></div><a class="link" href="#/teachers">الكل ${IC.chev}</a></div>
  <div class="rail">${DATA.teachers.slice(0, 4).map(TEACHER_CARD).join('')}</div>

  <div class="sec pad"><div><h2>كورسات متاحة</h2><div class="kicker">ابدأ من أي باب</div></div><a class="link" href="#/courses">الكل ${IC.chev}</a></div>
  <div class="pad clist">${DATA.courses.filter(c => !c.subscribed).slice(0, 3).map(c => COURSE_CARD(c)).join('')}</div>

  ${FOOT()}`;
  return { html };
};

/* ---------- courses ---------- */
VIEWS.courses = function () {
  const f = STATE.filter || 'all';
  const cats = [['all', 'الكل'], ['science', 'علمي'], ['code', 'برمجة'], ['lang', 'لغات']];
  const list = DATA.courses.filter(c => f === 'all' || c.cat === f);
  return {
    html: `
    ${TOP.back('الكورسات', '٦ كورسات')}
    <div class="filters">${cats.map(([k, l]) => `<button class="chip ${f === k ? 'on' : ''}" data-act="filter" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="pad" style="margin-top:12px">
      <div class="clist">${list.map(c => COURSE_CARD(c, c.subscribed)).join('')}</div>
      <p class="dim" style="font-size:11px;text-align:center;margin-top:18px">كل الأسعار بالجنيه المصري · الدفع فيزا / ماستركارد / فودافون كاش / إنستاباي</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- course detail ---------- */
VIEWS.course = function (id) {
  const c = DATA.courses.find(x => x.id === (id || 'c1')) || DATA.courses[0];
  STATE.courseId = c.id;
  const t = DATA.teachers.find(x => x.id === c.teacher);
  const chaps = DATA.chapMap[c.id] || DATA.chapters;
  const locked = !c.subscribed;
  return {
    html: `
    ${TOP.back('تفاصيل الكورس', c.catLabel)}
    <div class="cd-hero">
      <div class="cover ${CV[c.cover] || 'cv-physics'}">${ART[c.cover] || ART.physics}</div>
      <div class="ov"></div>
      <div class="ct">
        <h2>${c.title}</h2>
        <div class="s">${c.sub} · ${t.name}</div>
      </div>
    </div>
    <div class="cd-meta">
      <div class="m"><b class="num">${AR(c.lessons)}</b><span>درس</span></div>
      <div class="m"><b class="num">${AR(c.hours)}</b><span>ساعة</span></div>
      <div class="m"><b class="num">${AR(c.rating)}</b><span>تقييم</span></div>
      <div class="m"><b class="num">${AR(c.students)}</b><span>طالب</span></div>
    </div>

    <div class="pad" style="margin-top:16px">
      <p class="sub">${c.id === 'c1' ? 'الكورس بيغطي المنهج كامل بالترتيب الرسمي، وكل باب بينتهي بامتحان قصير وحل مفصّل. المراجعة النهائية جوه الكورس مجانًا.' : 'شرح مرتب من أول باب لآخر باب، مع مرفقات PDF وأسئلة بعد كل درس وامتحان على كل جزء.'}</p>

      <div class="teacher-row">
        <div class="av">${t.short.charAt(0)}</div>
        <div style="flex:1;min-width:0">
          <b>${t.name} ${t.verified ? '<span class="rate" style="color:#9BE7FF">' + IC.check + ' موثّق</span>' : ''}</b>
          <span>${t.title} · ${AR(t.students)} طالب</span>
        </div>
        <a class="btn sm ghost" href="#/teacher/${t.id}">الملف</a>
      </div>

      <div class="sec"><h2>المحتوى</h2><span class="dim" style="font-size:11px">${AR(chaps.length)} أبواب · ${AR(c.lessons)} درس</span></div>
      ${chaps.map((ch, i) => `
        <div class="acc-item ${i === 0 ? 'open' : ''}" data-acc>
          <button class="acc-head" data-act="acc">
            <span class="n num">${AR(i + 1)}</span>
            <b>${ch.t}</b>
            <span class="c">${AR(ch.n)} دروس</span>
            <span class="cv">${IC.chevD}</span>
          </button>
          <div class="acc-body">
            ${ch.lessons.map((l, j) => `
              <div class="lrow">
                <span class="ic ${l.done ? 'ok' : ''}">${l.done ? IC.check : (locked && i > 0 ? IC.lock : IC.play)}</span>
                <span class="tx"><b>${l.t}</b><span>الدرس ${AR(j + 1)} · ${AR(l.d)}</span></span>
                ${locked && !l.done && i > 0 ? `<span class="lk">${IC.lock}</span>` : `<a class="lk" href="#/lesson/${l.id}">${IC.chev}</a>`}
              </div>`).join('')}
          </div>
        </div>`).join('')}

      <div class="sec"><h2>تقييمات الطلبة</h2><span class="rate">${IC.star} ${AR(c.rating)} <span class="dim" style="font-size:11px">(${AR(c.ratings)})</span></span></div>
      <div class="card pad">
        <div style="display:flex;gap:10px">
          <div class="ava" style="width:34px;height:34px;border-radius:11px;font-size:12px">م</div>
          <div style="flex:1">
            <b style="font-size:12.5px">مصطفى عبد الرحمن</b>
            <div class="dim" style="font-size:10.5px">من أسبوع</div>
            <p class="sub" style="margin-top:5px">أول مرة أفهم الباب من غير حفظ. حل الأسئلة بعد كل درس هو اللي فرق معايا.</p>
          </div>
        </div>
      </div>
    </div>
    ${locked ? `
    <div class="buybar">
      <div class="pr"><b class="num">${AR(c.price)} <small style="font-size:11px;font-weight:500;color:var(--txt-2)">ج.م</small></b><span>${c.oldPrice ? 'بدل ' + AR(c.oldPrice) + ' ج.م · ' : ''}صلاحية سنة</span></div>
      <button class="btn acc" data-act="buy" data-id="${c.id}">اشترك في الكورس</button>
    </div>` : `<div class="buybar"><div class="pr"><b>أنت مشترك</b><span>صلاحية لحد سبتمبر ٢٠٢٧</span></div><a class="btn ok" href="#/lesson/l4">${IC.play} كمّل المشاهدة</a></div>`}
    `
  };
};

/* ---------- lesson ---------- */
VIEWS.lesson = function (id) {
  const L = DATA.lesson;
  const tab = STATE.ltab || 'attach';
  const c = DATA.courses.find(x => x.id === (STATE.courseId || 'c1')) || DATA.courses[0];
  const chaps = DATA.chapMap[c.id] || DATA.chapters;
  let titleT = L.title, durT = L.dur, chapT = L.chapter, nextT = L.next, descT = L.desc, idxT = L.index, totT = L.total, nextId = 'l5';
  if (c.id !== 'c1') {
    let flat = [];
    chaps.forEach(ch => ch.lessons.forEach(l => flat.push({ ...l, ch: ch.t })));
    const at = flat.findIndex(x => x.id === id);
    if (at >= 0) {
      titleT = flat[at].t; durT = flat[at].d; chapT = flat[at].ch;
      nextT = at + 1 < flat.length ? flat[at + 1].t : '';
      nextId = at + 1 < flat.length ? flat[at + 1].id : flat[at].id;
      idxT = at + 1; totT = flat.length;
      descT = 'شرح الدرس خطوة بخطوة مع الأمثلة، ومرفقات PDF وأسئلة على الجزء ده.';
    }
  }
  const body = {
    attach: `
      <div class="attach"><span class="ic">${IC.file}</span><div style="flex:1"><b>ملخص الدرس — معادلات الحركة</b><span>PDF · ١.٢ ميجا</span></div><span class="lk dim">${IC.down}</span></div>
      <div class="attach"><span class="ic">${IC.file}</span><div style="flex:1"><b>ورقة مسائل الدرس الرابع</b><span>PDF · ٦٨٠ كيلو</span></div><span class="lk dim">${IC.down}</span></div>
      <div class="attach"><span class="ic">${IC.table}</span><div style="flex:1"><b>جدول القوانين — الترم الأول</b><span>PDF · ٣ صفحات</span></div><span class="lk dim">${IC.down}</span></div>`,
    quiz: `
      <div class="card pad" style="text-align:center">
        <div style="font-size:13px;font-weight:600">كويز الدرس الرابع</div>
        <p class="sub" style="margin-top:4px">٥ أسئلة · ٦ دقايق · بيحسب في تقدّمك</p>
        <a class="btn acc wide" style="margin-top:12px" href="#/quiz">ابدأ الكويز</a>
      </div>`,
    rate: `
      <div class="card pad" style="text-align:center">
        <div style="font-size:13px;font-weight:600">الدرس ده فادك؟</div>
        <div style="display:flex;justify-content:center;gap:8px;margin-top:10px;color:#F3D07A">
          ${[1,2,3,4,5].map(i => `<button data-act="rate" data-v="${i}" style="width:30px;height:30px;color:${i <= (STATE.rating || 4) ? '#F3D07A' : 'rgba(255,255,255,.2)'}">${IC.starF}</button>`).join('')}
        </div>
        <p class="sub" style="margin-top:8px">تقييمك بيساعد المدرس يظبط اللي جاي.</p>
      </div>`,
    notes: `
      <textarea class="note-box" placeholder="اكتب ملاحظتك هنا… بتتحفظ تلقائيًا مع الدرس">${STATE.note || ''}</textarea>
      <div style="display:flex;gap:8px;margin-top:9px">
        <button class="btn sm ghost" style="flex:1" data-act="toast" data-v="الملاحظة اتحفظت">حفظ الملاحظة</button>
        <a class="btn sm acc" style="flex:1" href="#/support">اسأل الدعم</a>
      </div>`
  }[tab];

  return {
    html: `
    ${TOP.back(c.title, chapT)}
    <div class="player">
      <div class="cover ${CV[c.cover]}">${ART[c.cover]}</div>
      <div class="veil"></div>
      <div class="badge-live">الدرس ${AR(idxT)} من ${AR(totT)}</div>
      <div class="pbig"><span>${IC.play}</span></div>
      <div class="bar">
        <div class="track"><i style="width:38%"></i></div>
        <div class="t"><span>٠٨:٠٥ / ${AR(durT)}</span><span>١× سرعة</span></div>
      </div>
    </div>

    <div class="pad" style="margin-top:14px">
      <h2 class="h2">${titleT}</h2>
      <p class="sub" style="margin-top:5px">${descT}</p>
      <div style="display:flex;gap:8px;margin-top:12px">
        <a class="btn sm acc" style="flex:1" href="#/lesson/${nextId}">${IC.play} ${nextT ? 'الدرس التالي: ' + nextT : 'آخر درس في الباب'}</a>
        <button class="btn sm ghost" data-act="toast" data-v="اتضاف للمحفوظات">${IC.bookmark}</button>
      </div>
    </div>

    <div class="ltabs">
      ${[['attach','المرفقات'],['quiz','الكويز'],['rate','التقييم'],['notes','ملاحظات']].map(([k, l]) => `<button data-act="ltab" data-v="${k}" aria-pressed="${tab === k}">${l}</button>`).join('')}
    </div>
    <div class="pad" style="margin-top:12px">${body}</div>
    ${FOOT()}`
  };
};

/* ---------- quiz ---------- */
VIEWS.quiz = function () {
  const i = STATE.qi || 0;
  const q = DATA.quiz[i];
  const picked = STATE.qpick;
  const done = picked != null;
  return {
    html: `
    ${TOP.back('كويز الدرس الرابع', 'الفيزياء · أ. كريم عبد الله')}
    <div class="qbar"><div class="track"><i style="width:${((i + 1) / DATA.quiz.length) * 100}%"></i></div><span>السؤال ${AR(i + 1)} من ${AR(DATA.quiz.length)}</span></div>
    <div class="qcard">
      <div class="q">${q.q}</div>
      ${q.opts.map((o, k) => {
        let cls = '';
        if (done && k === q.a) cls = 'right';
        else if (done && k === picked) cls = 'wrong';
        else if (!done && k === picked) cls = 'sel';
        return `<button class="opt ${cls}" data-act="qpick" data-v="${k}"><span class="k num">${['أ','ب','ج','د'][k]}</span><span>${o}</span></button>`;
      }).join('')}
    </div>
    <div class="pad" style="margin-top:14px">
      ${done ? `<div class="card pad" style="border-color:rgba(59,214,155,.28)">
        <div style="display:flex;align-items:center;gap:8px;color:#8BF0C8;font-size:12.5px;font-weight:600">${IC.check} ${picked === q.a ? 'إجابة صحيحة' : 'الإجابة الصحيحة هي ' + ['أ','ب','ج','د'][q.a]}</div>
        <p class="sub" style="margin-top:6px">${q.a === 1 ? 'من معادلة السرعة v = v₀ + at: ٥ + (٢ × ٣) = ١١ م/ث.' : 'راجع معادلة الحركة الثانية في ملخص الدرس قبل السؤال اللي بعده.'}</p>
      </div>` : ''}
      <button class="btn acc wide" style="margin-top:12px" data-act="${done ? (i + 1 < DATA.quiz.length ? 'qnext' : 'qfinish') : 'toast'}" data-v="اختر إجابة من فوق">${done ? (i + 1 < DATA.quiz.length ? 'السؤال التالي' : 'خلّص الكويز') : 'اختر إجابة الأول'}</button>
      <div class="card pad" style="margin-top:14px">
        <div class="sub" style="font-size:11.5px">الأسئلة بتتصحح فورًا، والنتيجة بتتسجل في تقدّمك وتتحسب في نقاط الخطوات.</div>
      </div>
    </div>`
  };
};
