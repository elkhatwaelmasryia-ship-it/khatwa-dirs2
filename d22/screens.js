/* ============ أيقونات ومساعدات ============ */
const SV = {
  home:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4V14h-5v6.5h-4A1.5 1.5 0 0 1 4 19z"/></svg>',
  grid:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
  spark:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 3.5l1.9 4.9 4.9 1.9-4.9 1.9L12 17.1l-1.9-4.9L5.2 10.3l4.9-1.9z"/><path d="M18.5 15.5l.9 2.2 2.1.9-2.1.9-.9 2.2-.9-2.2-2.1-.9 2.1-.9z"/></svg>',
  chart:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 19V11"/><path d="M12 19V5"/><path d="M19 19v-5"/></svg>',
  user:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/></svg>',
  bell:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10z"/><path d="M10 18.5a2.2 2.2 0 0 0 4 0"/></svg>',
  back:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  chev:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg>',
  star:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z"/></svg>',
  lock:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="9.5" rx="2.5"/><path d="M8.5 10V8a3.5 3.5 0 0 1 7 0v2"/></svg>',
  play:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>',
  check:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  dl:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 4v10"/><path d="M8 10.5l4 4 4-4"/><path d="M5 19h14"/></svg>',
  clock:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/></svg>',
  users:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="9" cy="9" r="3"/><path d="M3.5 19c.9-3 3-4.5 5.5-4.5S13.6 16 14.5 19"/><path d="M15.5 6.4a3 3 0 0 1 0 5.6"/><path d="M17 14.6c2 .4 3.3 1.9 3.9 4.4"/></svg>',
  book:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M4 5.2c0-.7.5-1.2 1.2-1.2H11v16H5.2c-.7 0-1.2-.5-1.2-1.2z"/><path d="M20 5.2c0-.7-.5-1.2-1.2-1.2H13v16h5.8c.7 0 1.2-.5 1.2-1.2z"/><path d="M4 19.6c0-.4.3-.6.7-.6H11"/></svg>',
  board:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="11" rx="2"/><path d="M12 15v5M8.5 20h7"/><path d="M7.5 11l2.6-3 2.2 2 2-2.6 2.2 2.4"/></svg>',
  wallet:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="17" height="12" rx="3"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1.2"/></svg>',
  set:'<svg fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.8"/><path d="M12 3.6l1 2.1 2.3-.5.7 2.2 2.1 1-.5 2.3 1.4 1.9-1.7 1.6.2 2.3-2.3.5-1 2.1-2.2-.7-2.1.9-1.1-2-2.3-.4.3-2.3-1.6-1.7 1.6-1.7-.3-2.3 2.3-.5 1-2.1 2.2.7z"/></svg>',
  bm:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.6L6 20V5.5a1 1 0 0 1 1-1z"/></svg>',
  plus:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 5.5v13M5.5 12h13"/></svg>',
  search:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  wa:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M4.5 19.5l1.2-3.6a7.5 7.5 0 1 1 3 2.7z"/><path d="M9.4 9.6c.3 2 1.8 3.6 3.9 4.2l1-1 1.6.7c-.3 1-1.2 1.6-2.2 1.5-2.9-.3-5-2.5-5.3-5.3-.1-1 .5-1.9 1.5-2.2l.7 1.6z"/></svg>',
  phone:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M6 4.5h3l1.3 3.2-2 1.4a9.5 9.5 0 0 0 4.6 4.6l1.4-2 3.2 1.3v3a1.5 1.5 0 0 1-1.7 1.5C10.7 16.8 6.9 13 6.2 6.2A1.5 1.5 0 0 1 7.7 4.5z"/></svg>',
  msg:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M4.5 6.5h15v9.5a1.5 1.5 0 0 1-1.5 1.5H9l-4.5 3z"/></svg>',
  video:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="3.5" y="6" width="12" height="12" rx="3"/><path d="M15.5 11l5-2.6v7.2l-5-2.6z"/></svg>',
  offer:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M11.5 3.5h6a1.5 1.5 0 0 1 1.5 1.5v6L11 19a1.6 1.6 0 0 1-2.2 0L3.6 13a1.6 1.6 0 0 1 0-2.2z"/><circle cx="15.5" cy="7.8" r="1.2"/></svg>',
  cert:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="10" r="5"/><path d="M9 14.5 8 21l4-2 4 2-1-6.5"/></svg>',
  head:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 13v-1a7 7 0 0 1 14 0v1"/><rect x="3.5" y="13" width="3.5" height="5.5" rx="1.5"/><rect x="17" y="13" width="3.5" height="5.5" rx="1.5"/><path d="M19 18.5v.5a2.5 2.5 0 0 1-2.5 2.5H13"/></svg>',
  filter:'<svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M4 7h16M7 12h10M10 17h4"/></svg>'
};
const star = '<svg viewBox="0 0 24 24" style="width:11px;height:11px;fill:#FFC45E;stroke:none"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z"/></svg>';
const courseById = id => D.courses.find(c => c.id === id) || D.courses[0];

function foot(){
  return `<div class="pfoot">
    <div class="lg">
      <div class="tile"><img src="logo.png" alt="الخطوة أكاديمي"></div>
      <div class="wm"><b>الخطوة أكاديمي</b><span>AL-KHOTWA ACADEMY</span></div>
    </div>
    <p>الخطوة أكاديمي — منصة تعليمية تابعة لأكاديمية الخطوة المصرية<br>الزقازيق · كوبري الجامعة</p>
    <div class="dsc">نموذج تصميم · بيانات تجريبية</div>
  </div>`;
}

function courseCard(c){
  return `<article class="course" data-go="#/course/${c.id}">
    <div class="cv" style="background:${c.mesh}">
      <div class="mesh"></div>
      <span class="glyph">${c.glyph}</span>
      <span class="chipx">${c.tag}</span>
      <button class="bm" data-act="bm" aria-label="حفظ"><svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.6L6 20V5.5a1 1 0 0 1 1-1z"/></svg></button>
    </div>
    <div class="in">
      <h4>${c.short}</h4>
      <p class="who">${c.teacher}</p>
      <div class="foot">
        <div class="price">${c.price}<span class="cur">ج.م</span></div>
        <div class="rate">${star}${c.rating}</div>
      </div>
    </div>
  </article>`;
}

function teacherRow(t){
  return `<button class="teacher-row" data-go="#/teacher/${t.id}">
    <div class="av" style="background:${t.mesh}">${t.initials}
      <span class="vf"><svg fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
    </div>
    <div class="tx"><b>${t.name}</b><span>${t.subject} · ${t.grade}</span></div>
    <div class="st"><b>${t.rating}</b>${t.students.toLocaleString('en')} طالب</div>
    <svg class="arw" viewBox="0 0 24 24" style="width:14px;height:14px;stroke:var(--ink-3);stroke-width:1.8;fill:none"><path d="M14 6l-6 6 6 6"/></svg>
  </button>`;
}

/* ============ الشاشات ============ */
window.SCREENS = {};

/* ---------- 1 · سبلاش ---------- */
SCREENS.splash = {
  chrome:'none',
  render(){
    return `<div class="splash">
      <div class="halo"><img src="logo.png" alt="الخطوة أكاديمي"></div>
      <h1>كل خطوة بتبني<br><b>مستقبلك</b></h1>
      <div class="load"><i></i><i></i><i></i></div>
      <a class="btn btn-primary enter" data-go="#/auth">يلا نبدأ</a>
      <div class="sfoot">منصة تابعة لأكاديمية الخطوة المصرية</div>
    </div>`;
  }
};

/* ---------- 2 · الدخول واختيار الدور ---------- */
SCREENS.auth = {
  chrome:'none',
  render(){
    const roles = [
      { id:'student', t:'طالب', s:'كورساتك، درجاتك، وتقدمك', ic:SV.user },
      { id:'parent', t:'ولي أمر', s:'متابعة الحضور والدرجات', ic:SV.users },
      { id:'teacher', t:'محاضر', s:'كورساتك وطلابك وإيراداتك', ic:SV.board }
    ];
    return `<div class="auth">
      <div style="display:flex;align-items:center;gap:12px;margin:18px 0 26px">
        <div class="brandmark" style="width:46px;height:46px;flex:0 0 46px"><img src="logo.png" alt=""></div>
        <div><div style="font-size:13px;font-weight:600">الخطوة أكاديمي</div>
        <div style="font-size:10.5px;color:var(--ink-3)">منصة تعليمية</div></div>
      </div>
      <h1 class="lead">أهلًا بيك،<br>اختار حسابك وابدأ</h1>
      <p class="sub">حساب واحد لكل أدوارك، وتقدر تبدّل بينهم في أي وقت.</p>
      <div class="role">
        ${roles.map((r,i)=>`<button class="role-card${i===0?' on':''}" data-act="role">
          <span class="ic">${r.ic}</span>
          <span class="tx"><b>${r.t}</b><span>${r.s}</span></span>
          <span class="tick">${SV.check}</span>
        </button>`).join('')}
      </div>
      <div class="field"><label>البريد الإلكتروني أو رقم الموبايل</label>
        <input value="ahmed.mostafa@example.com" dir="ltr" style="text-align:right"></div>
      <div class="field"><label>كلمة المرور</label><input type="password" value="••••••••"></div>
      <button class="btn btn-primary btn-block" data-go="#/home">دخول للمنصة</button>
      <div class="alt">لسه معندكش حساب؟ <b>أنشئ حساب جديد</b></div>
      <div class="pfoot" style="border:0;padding-top:22px"><p>الخطوة أكاديمي · أكاديمية الخطوة المصرية</p></div>
    </div>`;
  }
};

/* ---------- 3 · الرئيسية ---------- */
SCREENS.home = {
  title:'الرئيسية', kicker:'الخطوة أكاديمي', nav:'home', chrome:'full', home:true,
  render(){
    const s = D.student;
    return `<div class="stagger">
      <div class="hello">
        <div class="av">أ</div>
        <div class="tx"><b>مساء الخير، ${s.short}</b><span>السبت 26 ديسمبر · ${s.grade.split(' — ')[0]}</span></div>
        <button class="bell" data-go="#/notifications" aria-label="الإشعارات">${SV.bell}<i></i></button>
      </div>

      <div class="card resume">
        <div class="cover">
          <div class="mesh" style="position:absolute;inset:0;background:radial-gradient(90% 130% at 18% 0%,rgba(155,107,255,.9),transparent 62%),radial-gradient(80% 120% at 92% 40%,rgba(244,94,192,.55),transparent 58%)"></div>
          <div class="rings"></div>
          <div class="glyph">ف</div>
          <span class="tagpill">أكمل من حيث وقفت</span>
          <div class="play">${SV.play}</div>
        </div>
        <div class="body">
          <div class="k">الفيزياء · الفصل 2</div>
          <h3>العزم والقصور الذاتي</h3>
          <p>الدرس 7 من 11 · 24 دقيقة</p>
          <div class="bar"><i style="width:62%"></i></div>
          <div class="row"><span>62% مكتمل من الفصل</span>
            <a class="go" data-go="#/lesson/phy">كمّل الدرس ${SV.chev}</a></div>
        </div>
      </div>

      <div class="stats">
        <div class="stat"><b>${s.hours}</b><span>ساعة مشاهدة</span></div>
        <div class="stat"><b>${s.lessons}</b><span>درس مكتمل</span></div>
        <div class="stat"><b>${s.points}</b><span>نقطة خطوة</span></div>
      </div>

      <div class="card week">
        <div class="top"><b>نشاطك هذا الأسبوع</b><span>6 أيام متواصلة</span></div>
        <div class="bars">
          ${D.week.map(w=>`<div class="col${w.on?' on':''}"><i style="height:${Math.round(w.v*0.58)}px"></i><span>${w.d}</span></div>`).join('')}
        </div>
      </div>

      <div class="h-sec"><h2>الكورسات</h2><a class="more" data-go="#/courses">كل الكورسات ${SV.chev}</a></div>
      <div class="hscroll">
        ${D.courses.map(courseCard).join('')}
      </div>

      <div class="h-sec"><h2>الباقات</h2><a class="more" data-go="#/packages">كل الباقات ${SV.chev}</a></div>
      <div class="pkg best">
        <div class="glow"></div>
        <span class="badge">الأكثر توفيرًا</span>
        <h3>باقة الثانوية الشاملة</h3>
        <p class="sub">فيزياء + كيمياء + أحياء — الترم الثاني</p>
        <ul>${D.packages[0].items.slice(0,3).map(i=>`<li>${SV.check}${i}</li>`).join('')}</ul>
        <div class="buy">
          <div class="price">${D.packages[0].price}<span class="cur">ج.م</span><span class="was">${D.packages[0].was}</span></div>
          <button class="btn btn-primary btn-sm" data-go="#/packages">اشترك في الباقة</button>
        </div>
      </div>

      <div class="h-sec"><h2>المحاضرين</h2><a class="more" data-go="#/teachers">كل المحاضرين ${SV.chev}</a></div>
      ${D.teachers.slice(0,3).map(teacherRow).join('')}

      <div class="h-sec"><h2>المتجر</h2><a class="more" data-go="#/store">المتجر ${SV.chev}</a></div>
      <div class="store-grid">
        ${D.store.slice(0,2).map(p=>`<div class="prod">
          <div class="cv" style="background:${p.mesh}"><span class="glyph">${p.glyph}</span></div>
          <div class="in"><b>${p.name}</b>
            <div class="foot"><div class="price">${p.price}<span class="cur">ج.م</span></div>
              <button class="add" data-act="add" aria-label="أضف">${SV.plus}</button></div>
          </div></div>`).join('')}
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 4 · الكورسات ---------- */
SCREENS.courses = {
  title:'الكورسات', kicker:'مكتبة الدورات', nav:'courses', chrome:'full',
  render(){
    return `<div class="screen">
      <div class="field" style="margin-top:6px">
        <div style="position:relative">
          <input placeholder="ابحث عن كورس أو محاضر" style="padding-right:42px;width:100%">
          <span style="position:absolute;right:14px;top:15px;width:18px;height:18px;color:var(--ink-3)">${SV.search.replace('<svg','<svg style="stroke:currentColor;stroke-width:1.7;fill:none;width:18px;height:18px"')}</span>
        </div>
      </div>
      <div class="chips" data-group="f">
        <button class="chip on" data-act="chip">الكل</button>
        <button class="chip" data-act="chip">ثانوي</button>
        <button class="chip" data-act="chip">جامعي</button>
        <button class="chip" data-act="chip">برمجة</button>
        <button class="chip" data-act="chip">صحة</button>
        <button class="chip" data-act="chip">لغات</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin:16px 0 12px">
        <span style="font-size:11px;color:var(--ink-3)">4 كورسات · مرتّبة بالأحدث</span>
        <button class="chip" style="height:30px" data-act="toast">${SV.filter} ترتيب</button>
      </div>
      ${D.courses.map(c=>`<div class="crow" data-go="#/course/${c.id}">
        <div class="cv" style="background:${c.mesh}"><span class="glyph">${c.glyph}</span></div>
        <div class="tx">
          <h4>${c.title}</h4>
          <div class="m">${c.teacher} · ${c.lessons} درس · ${c.hours} ساعة</div>
          <div class="foot">
            <div class="price">${c.price}<span class="cur">ج.م</span>${c.was?`<span class="was">${c.was}</span>`:''}</div>
            <div class="rate">${star}${c.rating}</div>
          </div>
          ${c.enrolled?`<div class="prog"><i style="width:${c.progress}%"></i></div>`:''}
        </div>
      </div>`).join('')}
      ${foot()}
    </div>`;
  }
};

/* ---------- 5 · تفاصيل كورس ---------- */
SCREENS.course = {
  title:'تفاصيل الكورس', kicker:'الفيزياء · الثالث الثانوي', chrome:'full', back:true, nav:'courses',
  render(id){
    const c = courseById(id);
    return `<div class="screen">
      <div class="hero">
        <div class="bg" style="background:${c.mesh}"><div class="rings"></div><span class="glyph">${c.glyph}</span></div>
        <div class="pad">
          <span style="display:inline-flex;height:22px;padding:0 10px;border-radius:7px;font-size:9.5px;align-items:center;background:rgba(9,6,26,.5);border:1px solid rgba(255,255,255,.2)">${c.tag}</span>
          <h2 style="margin-top:10px">${c.title}</h2>
          <div style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--ink-2)">${star} <b style="font-weight:600">${c.rating}</b> · ${c.students.toLocaleString('en')} طالب · ${c.lessons} درس</div>
          <div class="meta">
            <span>${SV.clock}${c.hours} ساعة</span>
            <span>${SV.video}${c.chapters.length} فصول</span>
            <span>${SV.cert}شهادة إتمام</span>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:12px;padding:16px 16px 14px;background:var(--glass-2)">
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:14px">
          <div>
            <div style="font-size:10px;color:var(--ink-3);margin-bottom:2px">سعر الكورس كامل</div>
            <div class="price" style="font-size:26px;line-height:1.1">${c.price}<span class="cur">ج.م</span><span class="was">${c.was}</span></div>
          </div>
          <div style="text-align:left;font-size:9.5px;color:var(--ink-3);line-height:1.7">دفعة واحدة<br>وصول دائم</div>
        </div>
        <button class="btn btn-primary btn-block" data-act="toast">اشترك في الكورس</button>
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:11px;font-size:9.5px;color:var(--ink-3)">
          <svg viewBox="0 0 24 24" style="width:12px;height:12px;stroke:#B79CFF;stroke-width:2;fill:none"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
          استرجاع كامل خلال 7 أيام · دفع آمن
        </div>
      </div>

      <div class="card" style="margin-top:12px;padding:16px">
        <div style="display:flex;align-items:center;gap:12px">
          <div class="av" style="width:42px;height:42px;border-radius:14px;background:${D.teachers.find(t=>t.id===c.teacherId).mesh};display:grid;place-items:center;font-weight:600;font-size:12.5px;color:#fff">${D.teachers.find(t=>t.id===c.teacherId).initials}</div>
          <div style="flex:1">
            <div style="font-size:12.5px;font-weight:600">${c.teacher}</div>
            <div style="font-size:10.5px;color:var(--ink-3)">${D.teachers.find(t=>t.id===c.teacherId).bio.slice(0,42)}…</div>
          </div>
          <button class="tb-btn" data-go="#/teacher/${c.teacherId}" style="width:34px;height:34px;flex:0 0 34px">${SV.chev}</button>
        </div>
      </div>

      <div class="h-sec" style="margin-top:24px"><h2>محتوى الكورس</h2><span style="font-size:10.5px;color:var(--ink-3)">${c.lessons} درس</span></div>
      <div class="card" style="padding:6px 16px">
        ${c.chapters.map((ch,i)=>`<div class="chap${ch.done?' done':''}${ch.play?' play':''}">
          <span class="n">${ch.done?SV.check.replace('<svg','<svg style="width:12px;height:12px;stroke:#fff;stroke-width:2.6;fill:none"'):(i+1)}</span>
          <span class="tx"><b>${ch.t}</b><span>${ch.n} دروس</span></span>
          <span class="lk">${ch.locked?SV.lock:SV.play.replace('<svg','<svg style="fill:#fff;stroke:none"')}</span>
        </div>`).join('')}
      </div>

      <div class="h-sec"><h2>تقييمات الطلاب</h2><span style="font-size:10.5px;color:var(--ink-3)">${c.rating} من 5</span></div>
      <div class="card" style="padding:16px">
        <div style="display:flex;gap:16px;align-items:center">
          <div style="text-align:center"><div style="font-size:30px;font-weight:600;line-height:1">${c.rating}</div>
            <div style="display:flex;gap:2px;margin-top:6px">${star.repeat(5)}</div>
            <div style="font-size:9.5px;color:var(--ink-3);margin-top:4px">${c.students.toLocaleString('en')} تقييم</div></div>
          <div style="flex:1">
            ${[92,64,28,9,4].map((v,i)=>`<div style="display:flex;align-items:center;gap:7px;margin-bottom:5px">
              <span style="font-size:9px;color:var(--ink-3);width:8px">${5-i}</span>
              <span style="flex:1;height:4px;border-radius:3px;background:rgba(255,255,255,.09);overflow:hidden"><i style="display:block;height:100%;width:${v}%;background:linear-gradient(to left,#B18CFF,#F45EC0)"></i></span>
            </div>`).join('')}
          </div>
        </div>
        <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line-2);font-size:11.5px;color:var(--ink-2);line-height:1.8">
          «أول مرة أفهم الحركة الدورانية من غير ما أحفظ. الرسم على السبورة بيفضل في دماغي.»
          <div style="font-size:10px;color:var(--ink-3);margin-top:6px">مريم ح. · منذ أسبوع</div>
        </div>
      </div>

      ${foot()}
    </div>`;
  }
};

/* ---------- 6 · الدرس ---------- */
SCREENS.lesson = {
  title:'الدرس', kicker:'الفيزياء · الفصل 2', chrome:'full', back:true, nav:'courses',
  render(){
    const L = D.lesson;
    return `<div class="screen">
      <div class="player">
        <div class="rings"></div>
        <div class="play"><i>${SV.play}</i></div>
        <div class="ctl">
          <div class="track"><i></i><b></b></div>
          <div class="t"><span>12:04</span><span>28:40</span></div>
        </div>
      </div>
      <div style="margin-top:14px">
        <div style="font-size:10.5px;color:var(--ink-3)">${L.chapter} · ${L.index}</div>
        <h2 style="margin:5px 0 0;font-size:19px;font-weight:600">${L.title}</h2>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn btn-ghost btn-sm" style="flex:1" data-act="toast">${SV.dl} تحميل</button>
        <button class="btn btn-ghost btn-sm" style="flex:1" data-act="bm">${SV.bm} حفظ</button>
        <button class="btn btn-primary btn-sm" style="flex:1" data-go="#/lesson/phy">التالي ${SV.chev}</button>
      </div>
      <div style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:16px;background:var(--grad-soft);border:1px solid rgba(180,150,255,.35);margin-top:12px">
        <div style="width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.16);display:grid;place-items:center">${SV.video}</div>
        <div style="flex:1;font-size:11px;line-height:1.6"><span style="color:var(--ink-3)">الدرس التالي</span><br><b style="font-weight:600">${L.next}</b></div>
        <span style="font-size:10px;color:var(--ink-3)">26 د</span>
      </div>

      <div class="seg" data-group="lt">
        <button class="on" data-act="seg" data-panel="p-files">المرفقات</button>
        <button data-act="seg" data-panel="p-quiz">الكويز</button>
        <button data-act="seg" data-panel="p-notes">ملاحظاتي</button>
        <button data-act="seg" data-panel="p-rate">التقييم</button>
      </div>

      <div id="p-files" class="panel">
        ${L.files.map(f=>`<div class="file"><div class="ic">${SV.book}</div>
          <div class="tx"><b>${f.n}</b><span>${f.s}</span></div>
          <button class="dl" data-act="toast">${SV.dl}</button></div>`).join('')}
        <div class="file"><div class="ic">${SV.book}</div>
          <div class="tx"><b>مذكرة الفصل كامل</b><span>3.8 ميجا · 24 صفحة</span></div>
          <button class="dl" data-act="toast">${SV.dl}</button></div>
      </div>

      <div id="p-quiz" class="panel" hidden>
        <div class="card" style="padding:16px">
          <div style="font-size:11px;color:var(--ink-3);margin-bottom:6px">كويز الدرس · 5 أسئلة</div>
          <div style="font-size:13.5px;line-height:1.7">${D.quiz.q}</div>
          <button class="btn btn-primary btn-block btn-sm" style="margin-top:14px" data-go="#/quiz">ابدأ الكويز</button>
        </div>
      </div>

      <div id="p-notes" class="panel" hidden>
        ${L.notes.map(n=>`<div class="note"><span class="tm">${n.t}</span><p>${n.p}</p></div>`).join('')}
        <button class="btn btn-ghost btn-block btn-sm" data-act="toast">${SV.plus} أضف ملاحظة عند الدقيقة الحالية</button>
      </div>

      <div id="p-rate" class="panel" hidden>
        <div class="card" style="padding:18px;text-align:center">
          <div style="font-size:12.5px;margin-bottom:10px">الدرس ده فادك؟</div>
          <div style="display:flex;gap:8px;justify-content:center">
            ${[1,2,3,4,5].map(i=>`<button data-act="rate" style="width:36px;height:36px;display:grid;place-items:center;border-radius:11px;background:rgba(255,255,255,.05);border:1px solid var(--line)">${star.replace('width:11px;height:11px','width:16px;height:16px')}</button>`).join('')}
          </div>
          <div style="font-size:10px;color:var(--ink-3);margin-top:10px">تقييمك يساعد باقي الطلاب</div>
        </div>
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 7 · الكويز ---------- */
SCREENS.quiz = {
  title:'الكويز', kicker:'الفيزياء · الحركة الدورانية', chrome:'full', back:true, nav:'courses',
  render(){
    return `<div class="screen">
      <div class="quiz-top">
        <span class="q">سؤال 2 من 5</span>
        <div class="dots"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div>
      </div>
      <div class="card" style="padding:20px 18px">
        <p class="qtext">${D.quiz.q}</p>
        ${D.quiz.opts.map((o,i)=>`<button class="opt" data-act="opt" data-i="${i}">
          <span class="k">${['أ','ب','ج','د'][i]}</span><span>${o}</span>
        </button>`).join('')}
        <div id="qres" hidden style="margin-top:6px;padding:12px 14px;border-radius:14px;background:rgba(52,211,153,.12);border:1px solid rgba(52,211,153,.3);font-size:11.5px;line-height:1.7;color:var(--ink-2)"></div>
        <button class="btn btn-primary btn-block" style="margin-top:16px" data-act="check">تحقّق من الإجابة</button>
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-top:14px;padding:0 4px">
        <span style="font-size:10.5px;color:var(--ink-3);flex:1">الوقت: 00:42 · محاولة واحدة</span>
        <button class="chip" data-act="toast" style="height:30px">تخطّي</button>
      </div>
      ${foot()}
    </div>`;
  }
};
