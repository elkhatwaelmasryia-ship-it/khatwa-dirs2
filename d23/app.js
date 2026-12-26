/* ============================================================
   الخطوة أكاديمي — d23 · أوبسيديان
   ============================================================ */
const STATE = { filter: 'all', ltab: 'attach', qi: 0, qpick: null, accent: '#7C5CFF', rating: 4 };

/* ---------- numerals ---------- */
const AR = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/* ---------- icons ---------- */
const s = (p, extra) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${extra || ''}>${p}</svg>`;
const IC = {
  home: s('<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-3.2V15H8.7v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>'),
  book: s('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v13a1.6 1.6 0 0 0-1.6-1.6H5.5A1.5 1.5 0 0 1 4 15.9z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v13a1.6 1.6 0 0 1 1.6-1.6h4.9A1.5 1.5 0 0 0 20 15.9z"/>'),
  layers: s('<path d="m12 3 8 4.5-8 4.5L4 7.5z"/><path d="m4 12 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/>'),
  chart: s('<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 15v-4"/><path d="M12.5 15V7.5"/><path d="M17 15v-6"/>'),
  user: s('<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>'),
  bell: s('<path d="M18 15V10a6 6 0 1 0-12 0v5l-1.5 2.5h15z"/><path d="M9.5 20a2.5 2.5 0 0 0 5 0"/>'),
  play: s('<path d="M8 5.5 18 12 8 18.5z" fill="currentColor" stroke="none"/>'),
  pause: s('<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>'),
  chev: s('<path d="m14 6-6 6 6 6"/>'),
  chevD: s('<path d="m6 9 6 6 6-6"/>'),
  back: s('<path d="m10 6 6 6-6 6"/>'),
  lock: s('<rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
  star: s('<path d="m12 4 2.3 4.9 5.2.7-3.8 3.7.9 5.3-4.6-2.6-4.6 2.6.9-5.3L4.5 9.6l5.2-.7z" fill="currentColor" stroke="none"/>'),
  starF: s('<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z" fill="currentColor" stroke="none"/>'),
  check: s('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  bookmark: s('<path d="M6.5 4h11v16l-5.5-4-5.5 4z"/>'),
  file: s('<path d="M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z"/><path d="M14 3.5V7.5H18"/>'),
  table: s('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M9.5 10v9"/>'),
  down: s('<path d="M12 4v11"/><path d="m7.5 11 4.5 4.5L16.5 11"/><path d="M5 20h14"/>'),
  head: s('<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><path d="M4 13h2.5v5H5.5A1.5 1.5 0 0 1 4 16.5z"/><path d="M20 13h-2.5v5h1A1.5 1.5 0 0 0 20 16.5z"/><path d="M17.5 18v.5a2.5 2.5 0 0 1-2.5 2.5h-2"/>'),
  wallet: s('<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor" stroke="none"/>'),
  steps: s('<path d="M4 19h4v-4H4zM9.5 15h4V9.5h-4zM15 9.5h4V4h-4z"/>'),
  fire: s('<path d="M12 3.5c3 3.2 5 5.7 5 9a5 5 0 0 1-10 0c0-1.6.6-2.9 1.6-4.2.4 1 .9 1.6 1.7 2.1.6-2.6.7-4.7 1.7-6.9z"/>'),
  award: s('<circle cx="12" cy="9.5" r="5"/><path d="m8.8 13.6-1.3 6.4 4.5-2.4 4.5 2.4-1.3-6.4"/>'),
  bag: s('<path d="M5.5 8h13l-1 11.5a1.5 1.5 0 0 1-1.5 1.4H8a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  live: s('<rect x="3.5" y="6" width="12" height="12" rx="2.5"/><path d="m15.5 12 5-3v9l-5-3z"/>'),
  gear: s('<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2M12 18.5v2M4.9 7.9l1.7 1.7M17.4 14.4l1.7 1.7M3.5 12h2M18.5 12h2M4.9 16.1l1.7-1.7M17.4 9.6l1.7-1.7"/>'),
  out: s('<path d="M14 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H14"/><path d="m17 8.5 3.5 3.5L17 15.5"/><path d="M10 12h10.5"/>'),
  edit: s('<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L9 18l-4 1 1-4z"/>'),
  spark: s('<path d="M12 3v4M12 17v4M4.5 12h4M15.5 12h4M6.7 6.7l2.6 2.6M14.7 14.7l2.6 2.6M17.3 6.7l-2.6 2.6M9.3 14.7l-2.6 2.6"/>'),
  family: s('<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.3"/><path d="M14.5 19a4.2 4.2 0 0 1 6.5-3.4"/>'),
  board: s('<rect x="3.5" y="4.5" width="17" height="11" rx="2"/><path d="M12 15.5V19M8.5 21h7"/>')
};

/* ---------- cover art ---------- */
const ART = {
  physics: `<svg viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2"><circle cx="60" cy="60" r="4" fill="rgba(255,255,255,.85)" stroke="none"/><ellipse cx="60" cy="60" rx="42" ry="17"/><ellipse cx="60" cy="60" rx="42" ry="17" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="42" ry="17" transform="rotate(120 60 60)"/></svg>`,
  physics2: `<svg viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="M20 88c14 0 14-52 28-52s14 52 28 52 14-30 24-30"/><path d="M20 98h80"/><circle cx="48" cy="36" r="3" fill="rgba(255,255,255,.8)" stroke="none"/></svg>`,
  chemistry: `<svg viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="M52 22h16M56 22v18L38 82a8 8 0 0 0 7 12h30a8 8 0 0 0 7-12L64 40V22"/><path d="M45 66h30"/><circle cx="55" cy="76" r="3" fill="rgba(255,255,255,.7)" stroke="none"/><circle cx="66" cy="82" r="2.2" fill="rgba(255,255,255,.5)" stroke="none"/></svg>`,
  biology: `<svg viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="M46 20c0 20 28 20 28 40s-28 20-28 40"/><path d="M74 20c0 20-28 20-28 40s28 20 28 40"/><path d="M49 32h22M49 46h22M49 74h22M49 88h22"/></svg>`,
  code: `<svg viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="m46 44-16 16 16 16"/><path d="m74 44 16 16-16 16"/><path d="m66 36-12 48"/></svg>`,
  english: `<svg viewBox="0 0 120 120" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="M28 38h64M28 58h44M28 78h54"/><circle cx="88" cy="78" r="9"/></svg>`,
  pkg1: `<svg viewBox="0 0 240 120" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.1"><circle cx="196" cy="26" r="52"/><circle cx="196" cy="26" r="30"/><path d="M-10 96h120"/><path d="M-10 108h80"/></svg>`,
  pkg2: `<svg viewBox="0 0 240 120" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.1"><path d="M150 10 210 10 210 70"/><path d="M150 70 210 10"/><circle cx="60" cy="80" r="40"/></svg>`,
  pkg3: `<svg viewBox="0 0 240 120" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.1"><rect x="150" y="18" width="60" height="60" rx="14"/><path d="m168 48 8 8 18-18"/><path d="M-10 100h100"/></svg>`,
  pdf: `<svg viewBox="0 0 120 90" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="M42 14h26l14 14v48H42z"/><path d="M68 14v14h14"/><path d="M50 44h20M50 54h20M50 64h12"/></svg>`,
  book: `<svg viewBox="0 0 120 90" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"><path d="M28 20h26a8 8 0 0 1 8 8v44a6 6 0 0 0-6-6H28z"/><path d="M94 20H68a8 8 0 0 0-8 8v44a6 6 0 0 1 6-6h28z"/></svg>`
};
const CV = { physics: 'cv-physics', physics2: 'cv-physics2', chemistry: 'cv-chemistry', biology: 'cv-biology', code: 'cv-code', english: 'cv-english', pkg1: 'cv-pkg1', pkg2: 'cv-pkg2', pkg3: 'cv-pkg3', pdf: 'cv-pdf', book: 'cv-book' };

/* ---------- shared bits ---------- */
const TOP = {
  home() {
    return `<header class="top">
      <span class="lp"><img src="logo.png" alt="الخطوة أكاديمي"></span>
      <div class="grow"></div>
      <a class="ibtn dot" href="#/notifications" aria-label="الإشعارات">${IC.bell}</a>
      <a class="ava" href="#/account" aria-label="الحساب">${DATA.student.initials}</a>
    </header>`;
  },
  back(title, sub) {
    return `<header class="top">
      <a class="ibtn" href="#" data-act="back" aria-label="رجوع">${IC.back}</a>
      <div class="grow"><div class="top-title">${title}</div>${sub ? `<div class="top-sub">${sub}</div>` : ''}</div>
      <span class="lp"><img src="logo.png" alt="الخطوة أكاديمي"></span>
    </header>`;
  }
};

const FOOT = () => `<div class="foot"><span class="fl"><img src="logo.png" alt="الخطوة أكاديمي"></span><p>${DATA.academy.name} · ${DATA.academy.line}<br>كل خطوة بتبني مستقبلك</p></div>`;

const COURSE_CARD = (c, mine) => {
  const t = DATA.teachers.find(x => x.id === c.teacher);
  return `<a class="ccard" href="#/course/${c.id}">
    <div class="cover ${CV[c.cover]}">${ART[c.cover]}${c.badge ? `<span class="ribbon">${c.badge}</span>` : ''}</div>
    <div class="body">
      <div class="ttl">${c.title}</div>
      <div class="tch">${t.name}</div>
      <div class="meta"><span class="rate">${IC.star} ${AR(c.rating)}</span><i></i><span class="num">${AR(c.lessons)} درس</span><i></i><span class="num">${AR(c.hours)} ساعة</span></div>
      ${mine && c.progress ? `<div class="prog"><i style="width:${c.progress}%"></i></div>` : ''}
      <div class="foot">
        ${c.subscribed
          ? `<span class="chip tiny ok">${IC.check} أنت مشترك</span>`
          : `<span class="price">${AR(c.price)}<small>ج.م</small>${c.oldPrice ? `<span class="old">${AR(c.oldPrice)}</span>` : ''}</span>`}
        ${mine && c.progress ? `<span class="dim num" style="font-size:11px">${AR(c.progress)}٪</span>` : `<span class="chip tiny">${c.catLabel}</span>`}
      </div>
    </div>
  </a>`;
};

const PKG_CARD = p => `<a class="pkg" href="#/packages">
  <div class="cover ${CV[p.cover]}">${ART[p.cover]}<span class="gl"></span>
    <span class="tag chip solid tiny">${p.tag}</span>
    <span class="lb">${AR(p.courses)} كورسات</span>
  </div>
  <div class="pbody">
    <h4>${p.title}</h4>
    <div class="sub" style="font-size:11px">${p.sub}</div>
    <div class="pmeta">
      <span class="price" style="font-size:14px">${AR(p.price)}<small>ج.م</small></span>
      <span class="dim" style="font-size:10.5px">خصم ${AR(p.off)}٪</span>
    </div>
  </div>
</a>`;

const TEACHER_CARD = t => `<a class="tcard" href="#/teacher/${t.id}">
  <div class="av">${t.short.charAt(0)}</div>
  <b>${t.name}</b>
  <span>${t.subject}</span>
  <div class="rate">${IC.star} ${AR(t.rating)}</div>
</a>`;

/* ---------- router ---------- */
const ROUTES = [
  ['welcome', () => VIEWS.welcome()],
  ['home', () => VIEWS.home()],
  ['courses', () => VIEWS.courses()],
  ['course', p => VIEWS.course(p[0])],
  ['lesson', p => VIEWS.lesson(p[0])],
  ['quiz', () => VIEWS.quiz()],
  ['packages', () => VIEWS.packages()],
  ['teachers', () => VIEWS.teachers()],
  ['teacher', p => VIEWS.teacher(p[0])],
  ['account', () => VIEWS.account()],
  ['progress', () => VIEWS.progress()],
  ['notifications', () => VIEWS.notifications()],
  ['wallet', () => VIEWS.wallet()],
  ['store', () => VIEWS.store()],
  ['settings', () => VIEWS.settings()],
  ['support', () => VIEWS.support()],
  ['saved', () => VIEWS.saved()],
  ['live', () => VIEWS.live()]
];

const TABS = [
  ['home', 'الرئيسية', 'home'],
  ['courses', 'الكورسات', 'book'],
  ['packages', 'الباقات', 'layers'],
  ['progress', 'تقدّمي', 'chart'],
  ['account', 'الحساب', 'user']
];

function parseHash() {
  const raw = (location.hash || '#/home').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length) return { name: 'home', params: [] };
  return { name: parts[0], params: parts.slice(1) };
}

function activeTab(name) {
  if (['home'].includes(name)) return 'home';
  if (['courses', 'course', 'lesson', 'quiz', 'saved', 'teachers', 'teacher'].includes(name)) return 'courses';
  if (['packages', 'store', 'live'].includes(name)) return 'packages';
  if (['progress', 'wallet', 'notifications'].includes(name)) return 'progress';
  return 'account';
}

function renderTabs(name) {
  const cur = activeTab(name);
  document.getElementById('tabbar').innerHTML = TABS.map(([k, l, i]) =>
    `<a class="tab" href="#/${k}" ${cur === k ? 'aria-current="page"' : ''} aria-label="${l}">${IC[i]}<span>${l}</span></a>`
  ).join('');
}

function render() {
  const { name, params } = parseHash();
  const hit = ROUTES.find(r => r[0] === name) || ROUTES[1];
  const view = hit[1](params);
  const main = document.getElementById('main');
  main.innerHTML = view.html;
  main.classList.remove('fade-in');
  void main.offsetWidth;
  main.classList.add('fade-in');
  renderTabs(name);
  const hasBuy = !!main.querySelector('.buybar');
  document.getElementById('tabbar').style.display = (name === 'welcome' || hasBuy) ? 'none' : 'flex';
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
  window.scrollTo({ top: 0 });
  document.title = 'الخطوة أكاديمي — ' + (name === 'home' ? 'الرئيسية' : (document.querySelector('.top-title') || {}).textContent || 'منصة تعليمية');
  if (view.after) view.after();
  bindTop();
}

function bindTop() {
  const t = document.querySelector('.top');
  if (!t) return;
  const onScroll = () => t.classList.toggle('scrolled', window.scrollY > 6);
  window.removeEventListener('scroll', window.__sc || onScroll);
  window.__sc = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- sheet + toast ---------- */
const sheetHost = () => document.getElementById('sheet');

function closeSheet() {
  const h = sheetHost();
  h.classList.remove('on');
  h.innerHTML = '';
  h.setAttribute('aria-hidden', 'true');
}

function openBuy(id) {
  const c = DATA.courses.find(x => x.id === id) || DATA.packages.find(x => x.id === id);
  const isPkg = !!DATA.packages.find(x => x.id === id);
  const price = c.price, old = c.oldPrice;
  const h = sheetHost();
  h.innerHTML = `
    <div class="scrim" data-act="closesheet"></div>
    <div class="sheet" role="dialog" aria-modal="true">
      <div class="grab"></div>
      <h3>${isPkg ? 'تأكيد الاشتراك في الباقة' : 'تأكيد الاشتراك'}</h3>
      <p class="sub">${c.title}</p>
      <div class="line"><span>السعر</span><b class="num">${AR(price)} ج.م</b></div>
      ${old ? `<div class="line"><span>قبل الخصم</span><span class="dim num">${AR(old)} ج.م</span></div>` : ''}
      <div class="line"><span>الصلاحية</span><b>${isPkg ? AR(c.days) + ' يوم' : 'سنة كاملة'}</b></div>
      <div class="line"><span>طريقة الدفع</span><span class="dim">فودافون كاش · إنستاباي · فيزا</span></div>
      <button class="btn acc wide" data-act="paid" data-id="${id}">ادفع ${AR(price)} ج.م</button>
      <button class="btn ghost wide" style="margin-top:8px" data-act="closesheet">إلغاء</button>
    </div>`;
  h.classList.add('on');
  h.setAttribute('aria-hidden', 'false');
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2000);
}

/* ---------- interactions ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const v = el.dataset.v;

  if (act === 'back') { e.preventDefault(); history.length > 1 ? history.back() : (location.hash = '#/home'); return; }
  if (act === 'filter') { STATE.filter = v; render(); return; }
  if (act === 'acc') { el.parentElement.classList.toggle('open'); return; }
  if (act === 'ltab') { STATE.ltab = v; render(); return; }
  if (act === 'rate') { STATE.rating = +v; render(); toast('شكرًا على تقييمك'); return; }
  if (act === 'qpick') { if (STATE.qpick == null) { STATE.qpick = +v; render(); } return; }
  if (act === 'qnext') { STATE.qi = Math.min(STATE.qi + 1, DATA.quiz.length - 1); STATE.qpick = null; render(); return; }
  if (act === 'qfinish') { STATE.qi = 0; STATE.qpick = null; toast('نتيجتك ٢ من ٣ — كويس، راجع السؤال الغلط'); location.hash = '#/lesson/l4'; return; }
  if (act === 'accent') {
    STATE.accent = v;
    document.documentElement.style.setProperty('--acc', v);
    document.documentElement.style.setProperty('--acc-2', v);
    render();
    toast('لون المنصة اتغير');
    return;
  }
  if (act === 'sw') { el.classList.toggle('on'); return; }
  if (act === 'buy') { openBuy(el.dataset.id); return; }
  if (act === 'closesheet') { closeSheet(); return; }
  if (act === 'paid') {
    closeSheet();
    toast('اتفتحت صفحة الدفع — تجربة عرض بس');
    return;
  }
  if (act === 'toast') { toast(v || 'تم'); return; }
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

window.addEventListener('hashchange', render);

function boot() {
  if (!location.hash) location.hash = '#/home';
  render();
}
boot();
