/* المحرّك — التوجيه، الهيدر، البار السفلي، الشيتات، الأحداث */
/* رقم واتساب الدعم (خطوة سبورت) — بيتبدل من السطر ده بس */
const SUPPORT_WA = '';
const SUPPORT_TEL = '+201031854086';
const SUP_FROM = 9, SUP_TO = 21; /* ساعات الخط الساخن بتوقيت مصر */
function cairoHour(){
  try{
    const h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', hour12: false }).format(new Date());
    return parseInt(h, 10) % 24;
  }catch(e){ return new Date().getHours(); }
}
function supCallOpen(){ const h = cairoHour(); return h >= SUP_FROM && h < SUP_TO; }
const S = {
  route: 'home', args: [], theme: 'light',
  enrolled: { phys3: true }, done: {}, cart: 0, cartItems: [], reserved: [], notes: {}, promo: 0, promoCode: '',
  filter: 'الكل', sort: 'rating', view: 'list', search: '',
  quiz: { picked: null, submitted: false },
  role: 'student',
  signup: { step: 1, stage: null, school: null, track: null },
  savedTab: 'files',
  avatar: 'doctor', avaPending: null, avatarPhoto: '',
  myTab: 'all',
  exSearch: '', exSort: '', exTeacher: '', exYear: '', exOpen: false,
  prefs: { notif: true, wifi: false, live: true },
  msgs: null,
  typing: false,
  payMethod: 0,
  rate: 0,
  lessonTab: 'files',
  resumeHidden: false,
  secClosed: {},
  savedItems: ['chem3','bio3','py','ar3'],
  downloads: ['phys3:3','phys3:5','chem3:1'],
  steps: 248, stepsDay: null, stepsVids: {}, rewardCourse: '',
  ctab: 0, qna: null, crate: null,
  fs: 1, rad: 1, hue: 212, sat: 82, lvl: 45, supType: 0, supMsg: '', fabHide: false,
  acct: { name: 'أحمد محمود', place: 'مصر — الجيزة', phone: '+20 106 138 6911',
          email: 'ahmed.mahmoud@gmail.com', phoneVerified: true, emailVerified: false,
          stage: 'g3', school: 'lang', track: 'sci' }
};

function acctStage(){ return (DB.signup.stages.filter(function(x){ return x.id === S.acct.stage; })[0] || DB.signup.stages[2]).t; }
function acctSchool(){ return (DB.signup.schools.filter(function(x){ return x.id === S.acct.school; })[0] || DB.signup.schools[0]).t; }
function acctTrack(){ return (DB.signup.tracks.filter(function(x){ return x.id === S.acct.track; })[0] || DB.signup.tracks[0]).t; }

function load(){
  try{
    const raw = localStorage.getItem('khatwa_d20_full_v2');
    if(raw){
      const d = JSON.parse(raw);
      if(d.theme) S.theme = d.theme;
      if(d.avatar) S.avatar = d.avatar;
      if(d.enrolled) S.enrolled = d.enrolled;
      if(d.done) S.done = d.done;
      if(d.cart) S.cart = d.cart;
      if(d.cartItems) S.cartItems = d.cartItems;
      if(d.reserved) S.reserved = d.reserved;
      if(d.notes) S.notes = d.notes;
      if(d.prefs) S.prefs = Object.assign(S.prefs, d.prefs);
      if(d.role) S.role = d.role;
      if(d.savedItems) S.savedItems = d.savedItems;
      if(d.downloads) S.downloads = d.downloads;
      if(typeof d.steps === 'number') S.steps = d.steps;
      if(d.stepsDay) S.stepsDay = d.stepsDay;
      if(d.stepsVids) S.stepsVids = d.stepsVids;
      if(d.rewardCourse) S.rewardCourse = d.rewardCourse;
      if(d.acct) S.acct = Object.assign(S.acct, d.acct);
      if(d.fs) S.fs = d.fs;
      if(d.rad) S.rad = d.rad;
      if(typeof d.hue === 'number') S.hue = d.hue;
      if(typeof d.sat === 'number') S.sat = d.sat;
      if(typeof d.lvl === 'number') S.lvl = d.lvl;
      if(d.notifRead) S.notifRead = true;
      if(typeof d.resumeHidden === 'boolean') S.resumeHidden = d.resumeHidden;
      if(d.secClosed && typeof d.secClosed === 'object') S.secClosed = d.secClosed;
      if(d.qna && typeof d.qna === 'object') S.qna = d.qna;
      if(d.crate && typeof d.crate === 'object') S.crate = d.crate;
    }
  }catch(e){}
}
function save(){
  try{
    localStorage.setItem('khatwa_d20_full_v2', JSON.stringify({
      theme: S.theme, enrolled: S.enrolled, done: S.done, cart: S.cart,
      cartItems: S.cartItems, reserved: S.reserved,
      notes: S.notes, prefs: S.prefs, role: S.role, savedItems: S.savedItems, downloads: S.downloads,
      steps: S.steps, stepsDay: S.stepsDay, stepsVids: S.stepsVids, rewardCourse: S.rewardCourse, qna: S.qna, crate: S.crate,
      resumeHidden: S.resumeHidden, secClosed: S.secClosed, avatar: S.avatar, acct: S.acct, fs: S.fs, rad: S.rad, hue: S.hue, sat: S.sat, lvl: S.lvl, notifRead: S.notifRead
    }));
  }catch(e){}
}

const HDR = {
  splash:   { title: 'الخطوة أكاديمي', sub: 'شاشة الترحيب' },
  login:    { title: 'تسجيل الدخول', sub: 'أهلاً بيك تاني' },
  role:     { title: 'نوع الحساب', sub: 'اختار وابدأ' },
  signup:   { title: 'إنشاء حساب', sub: '3 خطوات بس' },
  home:     { title: 'الخطوة أكاديمي', sub: 'منصة تعليمية' },
  mycourses:{ title: 'كورساتي', sub: 'كل كورسات المنصة' },
  courses:  { title: 'الكورسات', sub: 'اختر مادتك وابدأ' },
  cart:     { title: 'السلة', sub: 'اللي هتشتريه' },
  reserved: { title: 'المحجوزات', sub: 'اللي حجزته' },
  course:   { title: 'تفاصيل الكورس', back: true },
  lesson:   { title: 'الدرس', back: true },
  quiz:     { title: 'كويز الدرس', back: true },
  packages: { title: 'الباقات والعروض', sub: 'وفّر أكتر' },
  teachers: { title: 'استكشف', sub: 'نخبة الثانوية العامة' },
  teacher:  { title: 'صفحة المحاضر', back: true },
  account:  { title: 'حسابي', sub: 'بياناتك واشتراكاتك' },
  games:    { title: 'ألعاب دراسية', back: true },
  wallet:   { title: 'المحفظة' },
  appearance: { title: 'المظهر' },
  progress: { title: 'تقدّمي', back: true },
  notifications: { title: 'الإشعارات', back: true },
  store:    { title: 'المتجر', back: true },
  saved:    { title: 'الكورسات المحفوظة' },
  downloads:{ title: 'الفيديوهات المحمّلة' },
  steps:    { title: 'خطواتك' },
  settings: { title: 'إعدادات الحساب' },
  support:  { title: 'الدعم الفني', back: true },
  assistant:{ title: 'مساعد خطوة', ai: true, back: true }
};

const TABS = [
  { r: 'home', label: 'الرئيسية', i: 'home' },
  { r: 'mycourses', label: 'كورساتي', i: 'screenplay' },
  { r: 'teachers', label: 'استكشف', i: 'users' },
  { r: 'account', label: 'حسابي', i: 'user' }
];

const ROUTES = ['splash','login','role','signup','home','mycourses','courses','course','lesson','quiz','packages','teachers','teacher','account','games','wallet','appearance','progress','notifications','store','saved','downloads','steps','cart','reserved','settings','support','assistant'];

function parseRoute(){
  const h = (location.hash || '').replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  return { name: parts[0] || 'home', args: parts.slice(1) };
}
function go(path){
  const sh = document.getElementById('sheet');
  if(sh && String(sh.className).indexOf('open') >= 0) closeSheet();
  location.hash = '#/' + path;
}

function courseById(id){ return DB.courses.filter(c => c.id === id)[0]; }
function isEnrolled(c){ return !!(c.enrolled || S.enrolled[c.id]); }
function lessonKey(cid, n){ return cid + ':' + n; }
function isDone(cid, n){ return !!S.done[lessonKey(cid, n)]; }
function flatLessons(c){
  const out = [];
  c.chapters.forEach(ch => ch.lessons.forEach(l => out.push(l)));
  return out;
}
function dlMb(l){
  const p = (l.dur || '20:00').split(':');
  const m = Number(p[0]) + Number(p[1] || 0) / 60;
  return Math.round((m * 1.75 + 11) * 10) / 10;
}
function isDownloaded(k){ return (S.downloads || []).indexOf(k) > -1; }
const STEPS_GOAL = 365;
const RING_LEN = 2 * Math.PI * 52;
function dayKey(){
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function stepsSync(){
  if(!S.stepsDay || S.stepsDay.d !== dayKey()) S.stepsDay = { d: dayKey(), min: 0, got: false };
}
function stepsPct(){ return Math.min(100, (S.steps / STEPS_GOAL) * 100); }
function syncStepsUI(){
  const n = document.getElementById('steps-num');
  if(n) n.textContent = S.steps.toLocaleString('en-US');
  const bar = document.getElementById('steps-bar');
  if(bar) bar.style.width = stepsPct().toFixed(1) + '%';
  const fg = document.getElementById('steps-ring-fg');
  if(fg) fg.style.strokeDashoffset = (RING_LEN * (1 - Math.min(1, S.steps / STEPS_GOAL))).toFixed(1);
  const left = document.getElementById('steps-left');
  if(left) left.textContent = S.steps >= STEPS_GOAL ? 'وصلت! اختار كورسك المجاني' : 'فاضل ' + Math.max(0, STEPS_GOAL - S.steps) + ' خطوة وتقدر تختار كورس مجاني';
  const tile = document.getElementById('steps-tile');
  if(tile) tile.textContent = S.steps.toLocaleString('en-US');
  const nn = document.getElementById('steps-note-num');
  if(nn) nn.textContent = S.steps.toLocaleString('en-US');
  const cnt = document.getElementById('steps-count');
  if(cnt) cnt.textContent = S.steps.toLocaleString('en-US') + ' / 365';
  const day = document.getElementById('steps-day');
  if(day){ day.innerHTML = stepsDayHtml(); day.classList.toggle('on', !!(S.stepsDay && S.stepsDay.got)); }
}
function stepsDayHtml(){
  const got = S.stepsDay && S.stepsDay.got;
  const min = S.stepsDay ? S.stepsDay.min : 0;
  if(got) return icon('check', 14) + '<span>فتحت المنصة النهاردة ✓ — خدت نقطة النهاردة</span>';
  return icon('clock', 14) + '<span>فاضل ' + Math.max(0, 15 - min) + ' دقيقة على المنصة النهاردة وتاخد <b>+2 خطوة</b></span>';
}
function celebrate(n, why){
  if(document.documentElement.getAttribute('data-reduce')) return;
  const el = document.createElement('div');
  el.className = 'cheer';
  let dots = '';
  for(let i = 0; i < 16; i++) dots += '<i style="--a:' + Math.round(i * 22.5) + 'deg;--dl:' + (i % 4) * 40 + 'ms"></i>';
  el.innerHTML = '<div class="cheer-core"><b>+' + n + ' خطوة</b><span>' + (why || '') + '</span></div>' + dots;
  document.body.appendChild(el);
  setTimeout(function(){ el.classList.add('out'); }, 1250);
  setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 1800);
}
function addSteps(n, why){
  S.steps += n;
  save();
  celebrate(n, why);
  syncStepsUI();
  if(S.route === 'steps') render();
}
function stepsTick(){
  stepsSync();
  if(S.stepsDay.got || S.stepsDay.min >= 15) return;
  S.stepsDay.min += 1;
  if(S.stepsDay.min >= 15){ S.stepsDay.got = true; addSteps(1, 'فتحت المنصة 15 دقيقة'); }
  else { save(); syncStepsUI(); }
}
function courseProgress(c){
  const ls = flatLessons(c);
  const done = ls.filter(l => l.done || isDone(c.id, l.n)).length;
  return Math.round((done / ls.length) * 100);
}
function money(n){ return '<span class="num">' + n.toLocaleString('en-US') + '</span> ج.م'; }

/* ---------- Header (اتشال بالكامل — مفيش بار علوي) ---------- */
const NEED_BACK = ['course','lesson','quiz','teacher','store','support','assistant','games'];
function renderHeader(){ /* لا يوجد هيدر */ }

/* ---------- Tab bar ---------- */
function renderTabbar(name){
  const hide = ['splash', 'login', 'role', 'signup', 'lesson', 'quiz', 'assistant'].indexOf(name) >= 0;
  const el = document.getElementById('tabbar');
  if(hide){ el.style.display = 'none'; el.innerHTML = ''; return; }
  el.style.display = '';
  el.innerHTML = TABS.map(t =>
    t.placeholder
      ? '<span class="tab tab-empty" aria-hidden="true"></span>'
      : '<button class="tab' + (t.r === name ? ' on' : '') + '" data-go="' + t.r + '">' + icon(t.i, 19) + '<span>' + t.label + '</span></button>'
  ).join('');
}

/* ---------- Render ---------- */
let lastScroll = 0;

/* ---------- الهوية القابلة للتخصيص: حجم النص، لون المنصة، الحواف ---------- */
function hslToRgb(h, s, l){
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if(h < 60){ r = c; g = x; } else if(h < 120){ r = x; g = c; }
  else if(h < 180){ g = c; b = x; } else if(h < 240){ g = x; b = c; }
  else if(h < 300){ r = x; b = c; } else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
function hx(h, s, l){ return 'hsl(' + h + ' ' + s + '% ' + l + '%)'; }
function hx6(h, s, l){
  const S1 = s / 100, L = l / 100;
  const k = n => (n + h / 30) % 12;
  const f = n => L - S1 * Math.min(L, 1 - L) * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const to = n => ('0' + Math.round(f(n) * 255).toString(16)).slice(-2);
  return '#' + to(0) + to(8) + to(4);
}
function applyLook(){
  const r = document.documentElement;
  const dark = S.theme === 'dark';
  const h = S.hue;
  const sa = Math.max(16, Math.min(100, S.sat));
  const lv = Math.max(0, Math.min(100, S.lvl)) / 100;
  const aL = dark ? (56 + lv * 26) : (25 + lv * 17);
  r.style.setProperty('--fs', String(S.fs));
  r.style.setProperty('--rad', String(S.rad));
  r.style.setProperty('--accent', hx(h, sa, aL));
  r.style.setProperty('--accent-soft', hx(h, Math.min(100, sa * 0.92), dark ? Math.min(92, aL + 12) : Math.min(72, aL + 13)));
  r.style.setProperty('--accent-ink', hx(h, Math.min(100, sa + 6), dark ? Math.min(94, aL + 12) : Math.max(12, aL - 8)));
  r.style.setProperty('--grad-accent',
    'linear-gradient(160deg,' + hx(h, Math.min(100, sa * 0.78), Math.min(76, aL + 29)) + ' 0%,' +
    hx(h, Math.min(100, sa * 0.86), aL + 11) + ' 36%,' + hx(h, sa, aL) + ' 70%,' + hx(h, Math.min(100, sa + 4), Math.max(10, aL - 10)) + ' 100%)');
  r.style.setProperty('--grad-hero',
    'linear-gradient(158deg,' + hx(h, Math.min(100, sa * 0.66), Math.max(14, aL - 7)) + ' 0%,' +
    hx(h, Math.min(100, sa * 0.72), Math.max(10, aL - 15)) + ' 48%,' + hx(h, Math.min(100, sa * 0.8), Math.max(6, aL - 22)) + ' 100%)');
  const rgb = hslToRgb(h, sa, aL);
  r.style.setProperty('--accent-rgb', rgb.join(','));
  r.style.setProperty('--logo-rot', String(h - 212));
}

function syncAppearance(){
  if(S.route !== 'appearance') return;
  const mark = (act, isOn) => {
    const btns = document.querySelectorAll('[data-act="' + act + '"]');
    for(let i = 0; i < btns.length; i++){
      const b = btns[i], on = isOn(b.getAttribute('data-v'));
      b.classList.toggle('on', on);
      const has = b.querySelector('.opt-check');
      if(on && !has){
        const sp = document.createElement('span');
        sp.className = 'opt-check';
        sp.innerHTML = icon('check', 12);
        b.appendChild(sp);
      } else if(!on && has){ has.parentNode.removeChild(has); }
    }
  };
  mark('setTheme2', v => v === S.theme);
  mark('setFs', v => (S.fs === 1 && v === 'm') || (S.fs < 1 && v === 's') || (S.fs > 1 && v === 'l'));
  mark('setRad', v => (S.rad === 1 && v === 'mid') || (S.rad < 1 && v === 'sharp') || (S.rad > 1 && v === 'round'));
  const sws = document.querySelectorAll('[data-act="setHue"]');
  for(let i = 0; i < sws.length; i++){ sws[i].classList.toggle('on', parseInt(sws[i].getAttribute('data-v'), 10) === S.hue); }
}

function paintPick(){
  const sv = document.getElementById('pick-sv'), dot = document.getElementById('pick-dot'), pv = document.getElementById('pick-prev');
  if(!sv) return;
  sv.style.background = 'linear-gradient(to top,#000,rgba(0,0,0,0)),linear-gradient(to right,#fff,hsl(' + S.hue + ' 100% 50%))';
  if(dot){ dot.style.left = (S.hue / 360 * 100) + '%'; dot.style.top = ((100 - S.sat) / 100 * 100) + '%'; }
  if(pv) pv.style.background = 'linear-gradient(135deg,' + hx(S.hue, S.sat, 62) + ',' + hx(S.hue, S.sat, S.theme === 'dark' ? 70 : 33) + ')';
}

function renderFab(name){
  const el = document.getElementById('fab');
  if(!el) return;
  if(name !== 'home'){ el.innerHTML = ''; return; }
  el.innerHTML = '<button class="fab' + (S.fabHide ? ' hide' : '') + '" data-act="supportSheet" aria-label="الدعم الفني">' + icon('headset', 22) + '</button>';
}

/* ---------- صفحة الكورس: التابّين والسوايب ---------- */
let paneObs = null;
function syncPaneH(){
  const panes = document.getElementById('cpanes');
  if(!panes) return;
  const i = Math.min(2, Math.max(0, S.ctab || 0));
  const p = document.getElementById('cpane-' + i);
  if(p && p.offsetHeight) panes.style.height = p.offsetHeight + 'px';
  if(typeof ResizeObserver !== 'undefined'){
    if(!paneObs) paneObs = new ResizeObserver(function(){ syncPaneH(); });
    paneObs.disconnect();
    if(p) paneObs.observe(p);
  }
}
function applyCourseTab(){
  const panes = document.getElementById('cpanes');
  const track = document.getElementById('ctrack');
  if(!panes || !track) return;
  const i = Math.min(2, Math.max(0, S.ctab || 0));
  track.classList.toggle('p1', i === 1);
  track.classList.toggle('p2', i === 2);
  const tabs = document.querySelectorAll('.ctabs .ctab');
  for(let k = 0; k < tabs.length; k++) tabs[k].classList.toggle('on', k === i);
  const ink = document.querySelector('.ctab-ink');
  if(ink){ ink.classList.toggle('i1', i === 1); ink.classList.toggle('i2', i === 2); }
  syncPaneH();
}
function syncLessonH(){
  const panes = document.getElementById('lpanes');
  if(!panes) return;
  const order = ['files', 'quiz', 'ask', 'help'];
  const i = Math.max(0, order.indexOf(S.lessonTab || 'files'));
  const p = document.getElementById('lpane-' + i);
  if(p && p.offsetHeight) panes.style.height = p.offsetHeight + 'px';
}
function wireLessonTabs(){
  const panes = document.getElementById('lpanes');
  const track = document.getElementById('ltrack');
  if(!panes || !track) return;
  syncLessonH();
  const order = ['files', 'quiz', 'ask', 'help'];
  let x0 = 0, y0 = 0, dx = 0, dy = 0, drag = false, decided = false;
  const w = function(){ return panes.clientWidth || 1; };
  const cur = function(){ return Math.max(0, order.indexOf(S.lessonTab || 'files')); };
  panes.addEventListener('pointerdown', function(e){
    drag = true; decided = false; x0 = e.clientX; y0 = e.clientY; dx = 0; dy = 0;
    track.style.transition = 'none';
    try{ panes.setPointerCapture(e.pointerId); }catch(err){}
  });
  panes.addEventListener('pointermove', function(e){
    if(!drag) return;
    dx = e.clientX - x0; dy = e.clientY - y0;
    if(!decided){
      if(Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      decided = true;
      if(Math.abs(dy) > Math.abs(dx)){ drag = false; track.style.transition = ''; track.style.transform = ''; return; }
    }
    const lim = (order.length - 1) * w();
    let off = -cur() * w() + dx;
    if(off > 0) off = off * 0.25;
    if(off < -lim) off = -lim + (off + lim) * 0.25;
    track.style.transform = 'translateX(' + off + 'px)';
  });
  const end = function(){
    if(!drag) return;
    drag = false;
    track.style.transition = '';
    track.style.transform = '';
    if(Math.abs(dx) > Math.min(60, w() * 0.2)){
      const to = Math.min(order.length - 1, Math.max(0, cur() + (dx < 0 ? 1 : -1)));
      ACT.setTab(order[to]);
    }
    dx = 0;
  };
  panes.addEventListener('pointerup', end);
  panes.addEventListener('pointercancel', end);
}

function wireCourseTabs(){
  const panes = document.getElementById('cpanes');
  const track = document.getElementById('ctrack');
  if(!panes || !track) return;
  syncPaneH();
  let x0 = 0, y0 = 0, dx = 0, dy = 0, drag = false, decided = false;
  const w = function(){ return panes.clientWidth || 1; };
  const base = function(){ return -(Math.min(2, Math.max(0, S.ctab || 0))) * w(); };
  panes.addEventListener('pointerdown', function(e){
    drag = true; decided = false; x0 = e.clientX; y0 = e.clientY; dx = 0; dy = 0;
    track.style.transition = 'none';
    try{ panes.setPointerCapture(e.pointerId); }catch(err){}
  });
  panes.addEventListener('pointermove', function(e){
    if(!drag) return;
    dx = e.clientX - x0; dy = e.clientY - y0;
    if(!decided){
      if(Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      decided = true;
      if(Math.abs(dy) > Math.abs(dx)){ drag = false; track.style.transition = ''; track.style.transform = ''; return; }
    }
    const lim = 2 * w();
    let off = base() + dx;
    if(off > 0) off = off * 0.25;
    if(off < -lim) off = -lim + (off + lim) * 0.25;
    track.style.transform = 'translateX(' + off + 'px)';
  });
  const end = function(){
    if(!drag) return;
    drag = false;
    track.style.transition = '';
    track.style.transform = '';
    if(Math.abs(dx) > Math.min(64, w() * 0.2)){
      const cur = Math.min(2, Math.max(0, S.ctab || 0));
      S.ctab = Math.min(2, Math.max(0, cur + (dx < 0 ? 1 : -1)));
    }
    dx = 0;
    applyCourseTab();
  };
  panes.addEventListener('pointerup', end);
  panes.addEventListener('pointercancel', end);
}

let mineFromHome = false, mineScroll = 0, pendingCard = null, keepScrollTo = null;
function renderKeep(){
  keepScrollTo = window.scrollY;
  render();
}
function cartSubtotal(items){
  return (items || []).reduce(function(sum, x){
    const it = DB.store.filter(y => y.id === x.id)[0];
    return sum + (it ? it.price * (x.qty || 1) : 0);
  }, 0);
}
function cartShip(sub){ return sub >= 750 ? 0 : 35; }
function render(){
  const { name, args } = parseRoute();
  const route = ROUTES.indexOf(name) >= 0 ? name : 'home';
  S.route = route; S.args = args;
  applyLook();
  let view = (typeof V !== 'undefined' && V[route]) ? V[route](args) : '<div class="screen"><p>الصفحة غير موجودة</p></div>';
  renderHeader(route);
  renderTabbar(route);
  renderFab(route);
  if(NEED_BACK.indexOf(route) >= 0){
    view = '<div class="topnav"><button class="icon-btn" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button></div>' + view;
  }
  document.getElementById('main').innerHTML = view;
  document.documentElement.setAttribute('data-theme', S.theme);
  if(keepScrollTo !== null){
    window.scrollTo(0, keepScrollTo);
    lastScroll = keepScrollTo;
    keepScrollTo = null;
  } else {
    window.scrollTo(0, 0);
    lastScroll = 0;
  }
  const tb = document.getElementById('tabbar');
  if(tb) tb.classList.remove('hide');
  S.fabHide = false;
  if(route === 'course') wireCourseTabs();
  if(route === 'lesson') wireLessonTabs();
  if(route === 'assistant') scrollChat();
}
function scrollChat(){
  requestAnimationFrame(function(){
    window.scrollTo(0, document.body.scrollHeight);
  });
}

/* ---------- Sheet ---------- */
function openSheet(html){
  const w = document.getElementById('sheet');
  w.className = 'sheet-wrap open';
  w.innerHTML = '<div class="sheet-scrim" data-close-sheet></div><div class="sheet"><div class="grab"></div>' +
    '<button class="sheet-close" data-close-sheet aria-label="إغلاق">' + icon('close', 16) + '</button>' + html + '</div>';
}
function closeSheet(){
  const w = document.getElementById('sheet');
  w.className = 'sheet-wrap';
  w.innerHTML = '';
}

let SUCC_T = null;
function successOverlay(label){
  const el = document.getElementById('succ');
  if(!el) return;
  el.className = 'succ-wrap open';
  el.innerHTML = '<div class="succ-card">' +
    '<span class="succ-ring"><svg viewBox="0 0 52 52" class="succ-svg" aria-hidden="true">' +
      '<circle class="succ-c" cx="26" cy="26" r="23"></circle>' +
      '<path class="succ-t" d="M14 27.5l8 8 16-17.5"></path>' +
    '</svg></span>' +
    '<b class="succ-lbl">' + label + '</b>' +
  '</div>';
  clearTimeout(SUCC_T);
  SUCC_T = setTimeout(function(){ el.className = 'succ-wrap'; el.innerHTML = ''; }, 1900);
}

/* ---------- شيت صورة البروفايل ---------- */
function avaSheet(){
  const cur = S.avaPending || S.avatar;
  openSheet(
    '<h3>صورة البروفايل</h3>' +
    '<p class="tiny" style="margin:0 0 4px">اختار أفاتار من المهن، أو ارفع صورة من تليفونك.</p>' +
    '<div class="ava-carousel">' +
      AVA.map(a =>
        '<button class="ava-card' + (cur === a.id ? ' on' : '') + '" data-act="pickAva" data-v="' + a.id + '">' +
          avatarSVG(a.id) + '<span>' + a.t + '</span>' +
        '</button>').join('') +
    '</div>' +
    '<button class="btn block" style="margin-top:6px" onclick="document.getElementById(\'ava-file\').click()">' + icon('upload', 16) + ' ارفع صورة من تليفونك</button>' +
    '<input id="ava-file" type="file" accept="image/*" style="display:none" onchange="ACT.avaFile(this)">' +
    '<button class="btn primary block" style="margin-top:10px" data-act="applyAva">استخدم الصورة</button>'
  );
  setTimeout(function(){
    const box = document.querySelector('.ava-carousel');
    const el = box && box.querySelector('.ava-card.on');
    if(box && el) box.scrollLeft = el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2;
  }, 40);
}

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- Payment sheet ---------- */
let PAY = null;
function paySheet(opts, keepPromo){
  PAY = opts;
  if(!keepPromo) S.promo = 0;
  const disc = Math.round((opts.amount * (S.promo || 0)) / 100);
  const total = opts.amount - disc;
  const detailBtn = opts.detailKind
    ? '<button class="pay-det" data-act="payDetails" data-v="' + opts.detailKind + '|' + opts.id + '">' + 'التفاصيل' + '</button>'
    : '';
  openSheet(
    '<h3>' + opts.title + '</h3>' +
    '<div class="pay-sub"><span>' + opts.sub + '</span>' + detailBtn + '</div>' +
    '<div class="card press pay-sum" style="padding:12px 14px">' + opts.rows +
      (disc ? '<div class="kv pay-disc"><span>خصم (' + (S.promoCode || '') + ')</span><b>−' + money(disc) + '</b></div>' : '') +
      (disc ? '<div class="kv"><span>الإجمالي بعد الخصم</span><b>' + money(total) + '</b></div>' : '') +
    '</div>' +
    '<div class="promo-row">' +
      '<input id="promo-input" class="promo-in" type="text" placeholder="كود خصم" autocomplete="off" value="' + (S.promoCode || '') + '">' +
      '<button class="promo-btn" data-act="applyPromo">تطبيق</button>' +
    '</div>' +
    '<p class="pay-cap">اختر طريقة الدفع</p>' +
    '<div class="pay-list">' +
      DB.pays.map((m, i) =>
        '<button class="pay-opt' + (S.payMethod === i ? ' on' : '') + '" data-act="pickPay" data-v="' + i + '">' +
          '<span class="mark m-' + m.mark + '">' + payMark(m.mark) + '</span>' +
          '<span class="grow"><b class="pay-lbl">' + m.label + '</b><span class="pay-hint">' + m.hint + '</span></span>' +
          '<span class="pay-radio">' + icon('check', 12) + '</span>' +
        '</button>'
      ).join('') +
    '</div>' +
    '<button class="btn primary block" style="margin-top:16px" data-act="' + opts.confirmAct + '" data-v="' + opts.id + '">ادفع ' + money(total) + '</button>' +
    '<p class="tiny center pay-secure">دفع آمن</p>'
  );
}

/* ---------- أنيميشن: المنتج بيطير للعربة ---------- */
function flyToCart(cardEl, kind){
  let target = document.querySelector('.home-head .icon-btn[data-act="openCart"]') ||
               document.querySelector('[data-act="openCart"]') ||
               document.querySelector('.store-bar [data-go="cart"]') ||
               document.querySelector('.cart-btn');
  if(!cardEl || !cardEl.animate){ renderKeep(); return; }
  const fallback = { left: 22, top: 18, width: 34, height: 34 };
  if(!target){ target = document.createElement('span'); target.className = 'fly-target-fallback'; target.style.cssText = 'position:fixed;left:22px;top:18px;width:34px;height:34px;pointer-events:none;opacity:0'; document.body.appendChild(target); }
  if(!target.getBoundingClientRect().width){ renderKeep(); return; }
  const from = cardEl.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const ghost = document.createElement('div');
  ghost.className = 'fly-ghost';
  const artEl = cardEl.querySelector('.scard-art');
  ghost.innerHTML = artEl ? artEl.innerHTML : '';
  ghost.style.left = from.left + 'px';
  ghost.style.top = from.top + 'px';
  ghost.style.width = Math.min(from.width, 110) + 'px';
  ghost.style.height = Math.min(from.height, 140) + 'px';
  document.body.appendChild(ghost);
  const dx = (to.left + to.width / 2) - (from.left + Math.min(from.width, 110) / 2);
  const dy = (to.top + to.height / 2) - (from.top + Math.min(from.height, 140) / 2);
  cardEl.classList.add('scard-out');
  const anim = ghost.animate([
    { transform: 'translate(0,0) scale(1)', opacity: .95 },
    { transform: 'translate(' + (dx * .55) + 'px,' + (dy * .35 - 60) + 'px) scale(.6)', opacity: .9, offset: .55 },
    { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12)', opacity: 0 }
  ], { duration: 620, easing: 'cubic-bezier(.4,.1,.5,1)' });
  target.classList.add('bump');
  setTimeout(function(){
    ghost.remove();
    cardEl.classList.remove('scard-out');
    target.classList.remove('bump');
    renderKeep();
  }, 640);
}

/* ---------- Actions ---------- */
const ACT = {
  soon: () => toast('قريبًا على المنصة'),
  toggleResume(){
    S.resumeHidden = !S.resumeHidden;
    save();
    render();
  },
  toggleSec(v, el){
    if(!v) return;
    const sec = el && el.closest ? el.closest('.sec') : null;
    S.secClosed = S.secClosed || {};
    const closed = !S.secClosed[v];
    S.secClosed[v] = closed;
    save();
    if(sec){
      sec.classList.toggle('closed', closed);
      if(el) el.setAttribute('aria-expanded', closed ? 'false' : 'true');
      if(el) el.setAttribute('aria-label', closed ? 'افتح القسم' : 'اقفل القسم');
    } else {
      render();
    }
  },
  pkgInfo(id){
    const p = DB.packages.filter(x => x.id === id)[0];
    if(!p){
      const c0 = DB.courses.filter(x => x.id === id)[0];
      if(c0){ go('course/' + c0.id); return; }
      return;
    }
    openSheet('<h3>' + p.title + '</h3>' +
      '<p class="small muted" style="margin:0 0 12px">' + p.sub + ' · ' + p.courses + ' كورسات · ' + p.hours + ' ساعة</p>' +
      '<div class="stack">' + p.items.map(i => '<div class="inline small" style="gap:8px">' + icon('check', 14) + '<span>' + i + '</span></div>').join('') + '</div>' +
      '<div class="inline" style="justify-content:space-between;margin-top:14px">' +
        '<span class="price-line"><b style="font-size:20px">' + money(p.price) + '</b></span>' +
        '<span class="tiny">' + p.courses + ' كورسات · ' + p.hours + ' ساعة</span></div>' +
      '<button class="btn primary block" style="margin-top:14px" data-act="payPkg" data-v="' + p.id + '">اشترك في الباقة</button>');
  },
  setTheme(v){
    S.theme = v === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', S.theme);
    save(); render();
  },
  /* ---- صورة البروفايل ---- */
  openAvatar(){
    S.avaPending = S.avatar;
    avaSheet();
  },
  pickAva(v){
    S.avaPending = v;
    avaSheet();
  },
  applyAva(){
    if(S.avaPending) S.avatar = S.avaPending;
    S.avatarPhoto = '';
    save(); closeSheet(); render();
    toast('تم تحديث صورة البروفايل');
  },
  avaFile(el){
    const f = el && el.files && el.files[0];
    if(!f) return;
    const r = new FileReader();
    r.onload = function(){
      S.avatarPhoto = r.result;
      closeSheet(); render();
      toast('تم تحديث صورة البروفايل');
    };
    r.readAsDataURL(f);
  },
  /* ---- المظهر والإشعارات ---- */
  /* ---- تعديل بيانات الحساب ---- */
  acctSheet(key){
    const F = {
      name:  ['الاسم', 'اكتب اسمك زي ما هو في شهادة الميلاد', 'text', 'الاسم بالكامل'],
      place: ['الدولة & المدينة', 'الدولة والمدينة اللي انت فيها', 'text', 'مثال: مصر — الجيزة'],
      phone: ['رقم الهاتف', 'هنبعتلك كود تأكيد على الرقم الجديد', 'tel', '01X XXXX XXXX'],
      email: ['البريد الإلكتروني', 'هنبعتلك لينك تأكيد على الإيميل', 'email', 'name@example.com'],
      pass:  ['كلمة المرور', '8 حروف على الأقل، ومتكونش سهلة', 'password', 'كلمة المرور الجديدة']
    };
    const f = F[key] || F.name;
    const cur = (key === 'pass') ? '' : (S.acct[key] || '');
    openSheet('<h3>' + f[0] + '</h3><p class="tiny" style="margin:0 0 12px">' + f[1] + '</p>' +
      '<input class="input" id="acct-inp" type="' + f[2] + '" value="' + cur + '" placeholder="' + f[3] + '"' +
        ((key === 'phone' || key === 'email') ? ' dir="ltr"' : '') + ' style="width:100%">' +
      '<button class="btn primary block" style="margin-top:12px" data-act="saveAcct" data-v="' + key + '">حفظ التغيير</button>');
    setTimeout(function(){ const i = document.getElementById('acct-inp'); if(i && i.focus) i.focus(); }, 150);
  },
  saveAcct(key){
    const el = document.getElementById('acct-inp');
    const v = el ? String(el.value || '').trim() : '';
    if(!v){ toast('اكتب القيمة الأول'); return; }
    if(key === 'pass'){
      if(v.length < 8){ toast('كلمة المرور 8 حروف على الأقل'); return; }
      toast('تم تغيير كلمة المرور');
    } else if(key === 'phone'){
      const digits = v.replace(/[^0-9]/g, '');
      if(digits.length < 10){ toast('رقم الهاتف ناقص'); return; }
      S.acct.phone = v; S.acct.phoneVerified = true;
      toast('تم تحديث رقم الهاتف');
    } else if(key === 'email'){
      if(v.indexOf('@') < 1 || v.indexOf('.') < 3){ toast('الإيميل مش مظبوط'); return; }
      S.acct.email = v; S.acct.emailVerified = false;
      toast('تم التحديث — محتاج تأكيد الإيميل');
    } else {
      S.acct[key] = v; toast('تم التحديث');
    }
    save(); closeSheet(); render();
  },
  pickSheet(kind){
    const list = DB.signup[kind === 'stage' ? 'stages' : kind === 'school' ? 'schools' : 'tracks'];
    const T = { stage: 'المرحلة الدراسية', school: 'نوع المدرسة', track: 'المسار' };
    const cur = S.acct[kind];
    openSheet('<h3>' + T[kind] + '</h3><p class="tiny" style="margin:0 0 12px">هنظبط الكورسات والمنهج على اختيارك.</p>' +
      list.map(s => '<button class="pick' + (cur === s.id ? ' on' : '') + '" data-act="setAcctPick" data-v="' + kind + ':' + s.id + '">' +
        '<span class="ico">' + icon(s.icon, 19) + '</span>' +
        '<span class="grow"><b>' + s.t + '</b><span class="tiny">' + s.s + '</span></span>' +
        '<span class="tick">' + icon('check', 13) + '</span>' +
      '</button>').join(''));
  },
  setAcctPick(v){
    const i = String(v).indexOf(':');
    const kind = String(v).slice(0, i), id = String(v).slice(i + 1);
    S.acct[kind] = id;
    save(); closeSheet(); render(); toast('تم التحديث');
  },
  /* ---- الدعم الفني العائم ---- */
  supportSheet(){
    const T = ['مشكلة في الدفع', 'مشكلة في الكورس', 'مشكلة في الحساب', 'اقتراح', 'أخرى'];
    openSheet('<h3>الدعم الفني</h3><p class="tiny" style="margin:0 0 12px">ابعتلنا مشكلتك وهنرد عليك على واتساب خطوة سبورت.</p>' +
      '<div class="sup-chips">' + T.map((t, i) =>
        '<button class="chip' + (S.supType === i ? ' on' : '') + '" data-act="supType" data-v="' + i + '">' + t + '</button>').join('') + '</div>' +
      '<textarea class="input sup-ta" id="sup-msg" placeholder="اكتب مشكلتك بالتفصيل...">' + (S.supMsg || '') + '</textarea>' +
      '<button class="btn primary block" style="margin-top:12px" data-act="supSend">إرسال الرسالة</button>' +
      '<div class="sup-call">' +
        '<div class="sup-call-t">التواصل هاتفيًا مع الدعم</div>' +
        (supCallOpen()
          ? '<a class="btn call block" href="tel:+201031854086">' + icon('headset', 18) + '<span>اتصل بينا</span></a>' +
            '<div class="sup-call-num" dir="ltr">0103 185 4086</div>'
          : '<span class="btn call block off" aria-disabled="true">' + icon('headset', 18) + '<span>اتصل بينا</span></span>' +
            '<div class="sup-call-h">متاح من 9 ص لـ9 م</div>') +
      '</div>');
  },
  supType(v){
    const el = document.getElementById('sup-msg');
    S.supMsg = el ? el.value : '';
    S.supType = parseInt(v, 10) || 0;
    save(); ACT.supportSheet();
  },
  supSend(){
    const el = document.getElementById('sup-msg');
    const msg = el ? String(el.value || '').trim() : '';
    if(!msg){ toast('اكتب مشكلتك الأول'); return; }
    const T = ['مشكلة في الدفع', 'مشكلة في الكورس', 'مشكلة في الحساب', 'اقتراح', 'أخرى'];
    const text = 'الخطوة أكاديمي — ' + T[S.supType] + '\n' + msg;
    const link = 'https://wa.me/' + SUPPORT_WA + '?text=' + encodeURIComponent(text);
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(function(){});
    window.open(link, '_blank');
    S.supMsg = ''; save(); closeSheet();
    toast(SUPPORT_WA ? 'فاتحلك واتساب الدعم' : 'الرسالة اتنسخت — رقم الدعم هيتضاف قريب');
  },
  /* ---- صفحة الكورس: تابّين + فصول ---- */
  courseTab(v){
    S.ctab = Math.min(2, Math.max(0, parseInt(v, 10) || 0));
    applyCourseTab();
  },
  courseRate(v){
    const str = String(v), i = str.indexOf(':');
    const cid = str.slice(0, i), val = parseInt(str.slice(i + 1), 10) || 0;
    if(!S.crate) S.crate = {};
    S.crate[cid] = val; save();
    const btns = document.querySelectorAll('.crate-stars .cstar');
    for(let k = 0; k < btns.length; k++) btns[k].classList.toggle('on', k < val);
    const note = document.getElementById('crate-note');
    if(note) note.textContent = 'شكراً — سجّلنا تقييمك ' + val + ' من 5';
    toast('شكراً على تقييمك');
  },
  chapTog(v){
    const k = String(v);
    const el = document.querySelector('[data-chap="' + k + '"]');
    if(!el) return;
    el.classList.toggle('open');
    syncPaneH();
    setTimeout(syncPaneH, 120);
    setTimeout(syncPaneH, 360);
  },
  /* ---- المظهر: حجم النص، اللون، الحواف ---- */
  setFs(v){ S.fs = v === 's' ? 0.92 : v === 'l' ? 1.1 : 1; save(); applyLook(); syncAppearance(); },
  setRad(v){ S.rad = v === 'sharp' ? 0.18 : v === 'round' ? 1.34 : 1; save(); applyLook(); syncAppearance(); },
  setHue(v){
    S.hue = parseInt(v, 10) || 0;
    save(); applyLook(); syncAppearance();
    const sh = document.getElementById('sheet');
    if(sh && sh.className.indexOf('open') >= 0){
      const bs = sh.querySelectorAll('[data-act="setHue"]');
      for(let i = 0; i < bs.length; i++){
        bs[i].classList.toggle('on', Math.abs(S.hue - parseInt(bs[i].getAttribute('data-v'), 10)) < 6);
      }
    }
  },
  pickColorSheet(){
    openSheet('<h3>لون مخصص</h3><p class="tiny" style="margin:0 0 12px">اسحب جوه المربع تختار أي لون، والسطوع من الشريط، أو اكتب كود اللون، أو خُد لون من أي عنصر في المنصة.</p>' +
      '<div class="pick-sv" id="pick-sv"><span class="pick-dot" id="pick-dot"></span></div>' +
      '<div class="pick-lvl"><span class="tiny">السطوع</span><input id="pick-lvl" type="range" min="0" max="100" value="' + S.lvl + '"></div>' +
      '<div class="pick-prev" id="pick-prev"></div>' +
      '<div class="pick-hex-row">' +
        '<span class="pick-hex-lbl">HEX</span>' +
        '<input class="pick-hex" id="pick-hex" type="text" inputmode="text" autocomplete="off" spellcheck="false" value="' + hx6(S.hue, S.sat, S.lvl) + '">' +
        '<input class="pick-native" id="pick-native" type="color" value="' + hx6(S.hue, S.sat, S.lvl) + '" aria-label="منتقي النظام">' +
      '</div>' +
      '<button class="btn block pick-drop" data-act="pickElement">' + icon('target', 16) + ' خُد لون عنصر من المنصة</button>' +
      '<button class="btn primary block" style="margin-top:10px" data-act="pickDone">تم</button>');
    setTimeout(function(){
      const hxIn = document.getElementById('pick-hex');
      const nat = document.getElementById('pick-native');
      if(hxIn) hxIn.addEventListener('change', function(){ ACT.setHex(hxIn.value); });
      if(nat) nat.addEventListener('input', function(){ ACT.setHex(nat.value); });
    }, 150);
    setTimeout(function(){
      const sv = document.getElementById('pick-sv');
      if(!sv) return;
      const set = e => {
        const r = sv.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        S.hue = Math.round(x * 359); S.sat = Math.round((1 - y) * 100);
        applyLook(); paintPick();
      };
      const mv = e => set(e);
      sv.addEventListener('pointerdown', function(e){ sv.setPointerCapture(e.pointerId); set(e); sv.addEventListener('pointermove', mv); });
      sv.addEventListener('pointerup', function(){ sv.removeEventListener('pointermove', mv); });
      sv.addEventListener('pointercancel', function(){ sv.removeEventListener('pointermove', mv); });
      const lv = document.getElementById('pick-lvl');
      if(lv) lv.addEventListener('input', function(){ S.lvl = parseInt(lv.value, 10) || 0; applyLook(); paintPick(); });
      paintPick();
    }, 140);
  },
  pickDone(){ save(); closeSheet(); syncAppearance(); },
  setHex(v){
    const m = String(v || '').trim().replace('#', '');
    if(!/^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(m)){ toast('اكتب كود لون صحيح زي #1d4ed8'); return; }
    const full = m.length === 3 ? m.split('').map(c => c + c).join('') : m;
    const r = parseInt(full.slice(0, 2), 16) / 255, g = parseInt(full.slice(2, 4), 16) / 255, b = parseInt(full.slice(4, 6), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0;
    if(d){ h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60); if(h < 0) h += 360; }
    S.hue = h; S.sat = Math.round((mx ? d / mx : 0) * 100); S.lvl = Math.round(mx * 100);
    save(); applyLook(); paintPick(); syncAppearance();
    const hxIn = document.getElementById('pick-hex'); if(hxIn) hxIn.value = hx6(S.hue, S.sat, S.lvl);
  },
  pickElement(){
    closeSheet();
    toast('دوس على أي عنصر تاخد لونه');
    const hl = document.createElement('style');
    hl.textContent = '.pick-target{outline:2.5px solid #2563eb !important;outline-offset:2px !important;border-radius:6px}';
    document.head.appendChild(hl);
    let last = null;
    const over = e => {
      const t = e.target;
      if(!t || t === document.body || t === document.documentElement) return;
      if(last) last.classList.remove('pick-target');
      last = t; t.classList.add('pick-target');
    };
    const done = e => {
      e.preventDefault(); e.stopPropagation();
      const t = e.target;
      document.removeEventListener('pointerover', over, true);
      document.removeEventListener('click', done, true);
      if(last) last.classList.remove('pick-target');
      if(hl.parentNode) hl.parentNode.removeChild(hl);
      let col = t ? getComputedStyle(t).backgroundColor : '';
      if(!col || col === 'rgba(0, 0, 0, 0)' || col === 'transparent'){
        col = t ? (getComputedStyle(t).color || '') : '';
      }
      const nums = String(col).match(/[\d.]+/g);
      if(nums && nums.length >= 3){
        const toHex = n => ('0' + Math.round(parseFloat(n)).toString(16)).slice(-2);
        ACT.setHex('#' + toHex(nums[0]) + toHex(nums[1]) + toHex(nums[2]));
        ACT.pickColorSheet();
        toast('خدت اللون ' + ('#' + toHex(nums[0]) + toHex(nums[1]) + toHex(nums[2])));
      } else {
        ACT.pickColorSheet();
        toast('العنصر ده مفيهوش لون خالص — جرّب عنصر تاني');
      }
    };
    document.addEventListener('pointerover', over, true);
    setTimeout(function(){ document.addEventListener('click', done, true); }, 60);
  },
  colorSheet(){
    const HUES = [];
    for(let i = 0; i < 360; i += 12) HUES.push(i);
    openSheet('<h3>لون المنصة</h3><p class="tiny" style="margin:0 0 12px">اختار أي لون، وكل حاجة في المنصة هتتحوّل له.</p>' +
      '<div class="sw-grid">' + HUES.map(h =>
        '<button class="sw' + (Math.abs(S.hue - h) < 6 ? ' on' : '') + '" style="--sw:' + hx(h, 78, 46) + ';--sw-l:' + hx(h, 90, 66) + ';--sw-d:' + hx(h, 72, 36) + '" data-act="setHue" data-v="' + h + '" aria-label="لون"></button>'
      ).join('') + '</div>' +
      '<button class="btn block pick-more" style="margin-top:14px" data-act="pickColorSheet">' + icon('target', 16) + ' لون مخصص — HEX وقطّارة</button>');
  },
  themeSheet(){
    const cur = S.theme;
    openSheet('<h3>المظهر</h3><p class="tiny" style="margin:0 0 12px">اختار شكل المنصة اللي يريحك.</p>' +
      [['light', 'فاتح', 'أسطح بيضاء ومريحة في النهار', 'sun'],
       ['dark', 'داكن', 'أسطح غامقة مريحة للعين بالليل', 'moon']].map(o =>
        '<button class="opt-row' + (cur === o[0] ? ' on' : '') + '" data-act="setTheme2" data-v="' + o[0] + '">' +
          '<span class="row-ic">' + icon(o[3], 16) + '</span>' +
          '<span class="grow"><b>' + o[1] + '</b><span class="tiny">' + o[2] + '</span></span>' +
          (cur === o[0] ? '<span class="opt-check">' + icon('check', 12) + '</span>' : '') +
        '</button>').join(''));
  },
  setTheme2(v){
    S.theme = v === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', S.theme);
    save(); applyLook(); syncAppearance();
  },
  notifSheet(){
    openSheet('<h3>الإشعارات</h3><p class="tiny" style="margin:0 0 12px">اختار اللي تحب يوصلك تنبيه بيه.</p>' +
      [['notif', 'الدروس الجديدة', 'أول ما درس ينزل'],
       ['live', 'المراجعات المباشرة', 'قبل البث بنص ساعة'],
       ['wifi', 'التحميل على Wi-Fi فقط', 'عشان ما تستهلكش الباقة']].map(o =>
        '<div class="opt-row"><span class="grow"><b>' + o[1] + '</b><span class="tiny">' + o[2] + '</span></span>' +
          '<button class="switch' + (S.prefs[o[0]] ? ' on' : '') + '" data-act="notifToggle" data-v="' + o[0] + '"><i></i></button>' +
        '</div>').join(''));
  },
  notifToggle(v){
    S.prefs[v] = !S.prefs[v];
    save(); render(); ACT.notifSheet();
  },
  /* ---- معلومات ---- */
  info(v){
    const P = {
      about: {
        t: 'من نحن',
        intro: 'الخطوة أكاديمي منصة تعليمية مصرية بتشتغل على كل المراحل — ابتدائي وإعدادي وثانوي — ومعاها أكاديمية متخصصة في التمريض والمساحة والخرائط والحاسبات وإدارة الأعمال، وقسم للمعادلات.',
        secs: [
          ['مين إحنا', 'فريق مدرسين للمراحل الدراسية في المواد الأساسية، وفريق أكاديمية متخصص في التمريض والمساحة والخرائط والحاسبات وإدارة الأعمال، ومعاهم د. أحمد الشيخ في قسم المعادلات: معادلات الدبلومات ومعادلات المعهد. كل كورس بيتبني على المنهج ومواصفات الامتحان، وبيتراجع قبل ما ينزل للمنصة.'],
          ['رسالتنا', 'إن الطالب يفهم مش يحفظ، ويلاقي كل حاجة محتاجها في مكان واحد: شرح، وتدريب، وملخص، وسؤال يبعته للمدرّس — سواء كان في ابتدائي أو إعدادي أو ثانوي أو في دبلوم الأكاديمية.'],
          ['هتلاقي إيه على المنصة', 'كورسات لكل المراحل من ابتدائي لإعدادي لثانوي، وكورسات الأكاديمية في التمريض والمساحة والخرائط والحاسبات وإدارة الأعمال، وقسم المعادلات. كل كورس مقسّم فصول ودروس، وبعد كل جزء كويز، ومرفقات PDF، وزرار «اسأل المدرّس» لو حاجة وقفت معاك، مع متابعة لتقدّمك، ومذكرات وكتب وأدوات في المتجر، وباقات بتوفّرلك لو عايز أكتر من كورس.'],
          ['نظام النقاط', 'درس فيديو كامل من أوله لآخره = نقطتين، وكل 15 دقيقة على المنصة وهي مفتوحة = نقطة واحدة. ولما توصل 365 نقطة تفتح كورس كامل مجانًا من صفحة «نظام الخطوات».'],
          ['لو احتجت حاجة', 'فريق الدعم موجود من صفحة «هل تحتاج إلى المساعدة؟» جوّه المنصة، ويساعدك في الاشتراك والفيديوهات والكويزات والشهادات.']
        ]
      },
      terms: {
        t: 'الشروط والأحكام',
        intro: 'الشروط دي بتنظّم استخدامك لمنصة الخطوة أكاديمي. استخدامك للمنصة معناه إنك موافق عليها، فخد دقيقة واقراها قبل ما تشترك.',
        secs: [
          ['الحساب', 'الحساب شخصي، وصاحبه مسؤول عن بياناته. متشاركش كلمة السر مع حد، ولو حسّيت إن حد دخل حسابك غيّرها وكلّم الدعم. البيانات اللي بتكتبها (الاسم والصف والمدرسة) بنستخدمها عشان نظهّرلك المحتوى المناسب ليك.'],
          ['الاشتراك والدفع', 'الاشتراك بيتفتح على حسابك بعد ما الدفع يتم، وبيتفعّل على طول. السعر اللي بيظهر في صفحة الكورس أو الباقة وقت الشراء هو اللي بيتحسب. شراء الكورس نهائي، والاشتراك للاستخدام الشخصي ومش بيتنقل لحساب تاني.'],
          ['المحتوى وحقوقه', 'كل الفيديوهات والمذكرات والملفات على المنصة ملك الخطوة أكاديمي والمدرسين اللي شرحوا. مسموحلك تستخدمها للتعلم الشخصي بس.'],
          ['الاستخدام المسموح', 'ممنوع تحميل المحتوى أو إعادة نشره أو بيعه أو تصويره، وممنوع مشاركة الحساب أو استخدام أي برنامج بيسحب المحتوى. الحساب اللي يخالف ده بيتوقف.'],
          ['النقاط والكورس المجاني', 'النقاط بتتحسب على نشاطك: درس فيديو كامل = نقطتين، وكل 15 دقيقة على المنصة وهي مفتوحة = نقطة واحدة (حتى لو بتتنقل بين الصفحات من غير فيديو)، والحد اليومي بيتحسب مرة واحدة. النقاط شخصية، مش بتتحول لفلوس، ومش بتتنقل لحساب تاني. الكورس المجاني بيتفتح لما توصل 365 نقطة، وتختاره من الكورسات اللي لسه مشتركش فيها.'],
          ['المتجر', 'المنتجات اللي بتشتريها من المتجر بتتسلّم من فرع الأكاديمية أو بالتوصيل حسب اللي تختاره وقت الشراء. لو المقاس غلط أو عايز تغيّر مقاس أو صنف، التبديل بيتم من داخل فرع الأكاديمية.'],
          ['الدعم', 'الدعم متاح من صفحة «هل تحتاج إلى المساعدة؟» في مواعيد العمل، وبنرد على أسئلة الحساب والدفع والمحتوى والكويزات.'],
          ['تعديلات الشروط', 'لو احتجنا نعدّل الشروط بنحدّثها هنا وبنكتب تاريخ آخر تحديث. استخدامك للمنصة بعد التحديث معناه إنك موافق على النسخة الجديدة.']
        ],
        note: 'آخر تحديث: ديسمبر 2026'
      }
    };
    const d = P[v] || P.about;
    openSheet('<h3>' + d.t + '</h3>' +
      '<p class="info-intro">' + d.intro + '</p>' +
      d.secs.map(function(x){
        return '<div class="info-sec"><b>' + x[0] + '</b><p>' + x[1] + '</p></div>';
      }).join('') +
      (d.note ? '<p class="info-note">' + d.note + '</p>' : ''));
  },
  shareApp(){
    const link = 'https://elkhatwaelmasryia-ship-it.github.io/khatwa-dirs2/d20-full/';
    openSheet('<h3>مشاركة التطبيق</h3><p class="small muted" style="margin:0 0 12px">ابعت رابط المنصة لأصحابك اللي بيذاكروا معاك.</p>' +
      '<div class="share-box">' + link + '</div>' +
      '<button class="btn primary block" style="margin-top:12px" data-act="copyLink">نسخ الرابط</button>');
  },
  copyLink(){
    const link = 'https://elkhatwaelmasryia-ship-it.github.io/khatwa-dirs2/d20-full/';
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).catch(function(){});
    toast('تم نسخ رابط التطبيق');
  },
  rateSheet(){
    const cur = S.rate || 0;
    openSheet('<h3>تقييم التطبيق</h3><p class="small muted" style="margin:0 0 6px">رأيك بيفرق معانا في تحسين المنصة.</p>' +
      '<div class="stars-row">' + [1,2,3,4,5].map(i =>
        '<button class="star-btn' + (i <= cur ? ' on' : '') + '" data-act="rateStar" data-v="' + i + '" aria-label="' + i + ' من 5">' + icon('star', 24) + '</button>').join('') + '</div>' +
      '<button class="btn primary block" style="margin-top:14px" data-act="rateSend">ابعت التقييم</button>');
  },
  rateStar(v){
    S.rate = Number(v);
    render(); ACT.rateSheet();
  },
  rateSend(){
    closeSheet();
    toast(S.rate ? 'شكرًا! سجّلنا تقييمك ' + S.rate + ' من 5' : 'اختار عدد النجوم الأول');
  },
  toggleSave(v){
    if(!v) return;
    const i = S.savedItems.indexOf(v);
    if(i > -1){ S.savedItems.splice(i,1); toast('اتشالت'); }
    else { S.savedItems.push(v); toast('اتحفظت'); }
    save(); render();
  },
  filter(v){ S.filter = v; render(); },
  sort(v){ S.sort = v; render(); },
  view(v){ S.view = v; render(); },
  search(v){ S.search = v; render(); },
  role(v){ S.role = v; save(); render(); },
  savedTab(v){ S.savedTab = v; render(); },
  myTab(v){ S.myTab = v; render(); },
  exSort(v){ S.exSort = (S.exSort === v ? '' : v); render(); },
  exTeacher(v){ S.exTeacher = (S.exTeacher === v ? '' : v); render(); },
  exYear(v){ S.exYear = (S.exYear === v ? '' : v); render(); },
  exOpen(){ S.exOpen = !S.exOpen; render(); },
  setTab(v){
    S.lessonTab = v;
    const order = ['files', 'quiz', 'ask', 'help'];
    const i = Math.max(0, order.indexOf(v));
    const track = document.getElementById('ltrack');
    if(track) track.className = 'ltrack' + (i ? ' p' + i : '');
    const chips = document.querySelectorAll('.ltabs .chip');
    for(let k = 0; k < chips.length; k++) chips[k].classList.toggle('on', k === i);
    syncLessonH();
    setTimeout(syncLessonH, 120);
    setTimeout(syncLessonH, 380);
  },

  /* إنشاء حساب */
  pickStage(v){ S.signup.stage = v; S.signup.step = 2; render(); },
  pickSchool(v){ S.signup.school = v; S.signup.step = 3; render(); },
  pickTrack(v){ S.signup.track = v; render(); },
  signupBack(){
    if(S.signup.step > 1){ S.signup.step -= 1; render(); }
    else go('login');
  },
  finishSignup(){
    if(!S.signup.track){ toast('اختار المسار الأول'); return; }
    S.role = 'student'; save();
    toast('تم إنشاء حسابك يا ' + DB.user.short + ' — أهلاً بيك');
    go('home');
  },

  /* الدفع */
  pay(cid){
    const c = courseById(cid);
    paySheet({
      title: 'إتمام الاشتراك', sub: c.title, id: cid, amount: c.price, confirmAct: 'confirmPay', detailKind: 'course',
      rows: '<div class="kv"><span>سعر الكورس</span><b>' + money(c.price) + '</b></div>' +
            '<div class="kv"><span>الإجمالي</span><b>' + money(c.price) + '</b></div>'
    });
  },
  applyPromo(){
    const el = document.getElementById('promo-input');
    const code = (el && el.value ? el.value : '').trim().toUpperCase();
    if(!code){ toast('اكتب كود الخصم الأول'); return; }
    if(code === 'KHATWA10' || code === 'خطوة10'){
      S.promo = 10; S.promoCode = code; save();
      paySheet(PAY, true);
      toast('تم تطبيق الكود — خصم 10%');
    } else {
      S.promo = 0; S.promoCode = ''; save();
      paySheet(PAY, true);
      toast('الكود مش صحيح');
    }
  },
  payDetails(v){
    const parts = String(v || '').split('|');
    const kind = parts[0], id = parts[1];
    if(kind === 'pkg'){ ACT.pkgInfo(id); return; }
    closeSheet(); go('course/' + id);
  },
  pickPay(v, el){
    S.payMethod = Number(v);
    document.querySelectorAll('.pay-opt').forEach(function(b){ b.classList.remove('on'); });
    if(el) el.classList.add('on');
  },
  enrollFree(cid){
    const c = courseById(cid);
    S.enrolled[cid] = true; save(); render();
    successOverlay('تمت العملية — الكورس المجاني اتفعّل');
  },
  confirmPay(cid){
    const c = courseById(cid);
    S.enrolled[cid] = true; save(); closeSheet(); render();
    successOverlay('تمت العملية — الكورس اتفعّل');
  },
  payPkg(id){
    const p = DB.packages.filter(x => x.id === id)[0];
    paySheet({
      title: p.title, sub: p.sub + ' · ' + p.courses + ' كورس', id: id, amount: p.price, confirmAct: 'confirmPkg', detailKind: 'pkg',
      rows: '<div class="kv"><span>سعر الباقة</span><b>' + money(p.price) + '</b></div>' +
            '<div class="kv"><span>الإجمالي</span><b>' + money(p.price) + '</b></div>'
    });
  },
  confirmPkg(id){
    const p = DB.packages.filter(x => x.id === id)[0];
    if(p.id === 'sci'){ S.enrolled.chem3 = true; S.enrolled.bio3 = true; S.enrolled.phys3 = true; }
    if(p.id === 'all'){ DB.courses.forEach(c => { S.enrolled[c.id] = true; }); }
    if(p.id === 'py'){ S.enrolled.py = true; }
    save(); closeSheet(); render();
    successOverlay('تمت العملية — ' + p.title + ' اتفعّلت');
  },

  /* الدرس والكويز */
  complete(cid, n){
    const k = lessonKey(cid, n);
    S.done[k] = !S.done[k];
    if(S.done[k] && !S.stepsVids[k]){ S.stepsVids[k] = 1; S.steps += 2; celebrate(2, 'خلّصت فيديو كامل'); }
    save(); render();
    toast(S.done[k] ? 'تم تسجيل الدرس كمكتمل' : 'تم إلغاء الإكمال');
  },
  quizPick(i){ S.quiz.picked = Number(i); render(); },
  quizSubmit(){ if(S.quiz.picked === null){ toast('اختر إجابة الأول'); return; } S.quiz.submitted = true; render(); },
  quizReset(){ S.quiz = { picked: null, submitted: false }; render(); },
  play(){
    const fill = document.getElementById('pl-fill');
    if(!fill || fill.getAttribute('data-playing') === '1') return;
    fill.setAttribute('data-playing', '1');
    fill.style.transition = 'width 7s linear';
    fill.style.width = '100%';
    setTimeout(function(){
      const r = parseRoute();
      if(r.name !== 'lesson') return;
      const k = lessonKey(r.args[0], r.args[1]);
      if(S.done[k]) return;
      S.done[k] = true;
      if(!S.stepsVids[k]){ S.stepsVids[k] = 1; S.steps += 2; celebrate(2, 'خلّصت فيديو كامل'); }
      save(); render();
      toast('خلصت الفيديو — +2 خطوة');
    }, 7200);
  },
  rate(v){ S.rate = Number(v); render(); toast('سجّلنا تقييمك ' + v + ' من 5'); },
  saveNote(cid, n){
    const el = document.querySelector('[data-note-input]');
    if(el){ S.notes[lessonKey(cid, n)] = el.value; save(); toast('تم حفظ الملاحظة'); }
  },
  askTeacher(cid, n){
    const el = document.getElementById('qa-input');
    const q = el ? String(el.value || '').trim() : '';
    if(!q){ toast('اكتب سؤالك الأول'); return; }
    const k = lessonKey(cid, n);
    if(!S.qna) S.qna = {};
    if(!S.qna[k]) S.qna[k] = [];
    S.qna[k].push({ q: q, ts: 'دلوقتي', a: '', ats: '' });
    save(); render();
    setTimeout(function(){ window.scrollTo(0, document.body.scrollHeight); }, 60);
    toast('وصل سؤالك للمدرّس — هيرد عليك هنا');
  },

  /* المتجر والحساب */
  openCart(){
    openSheet('<h3>العربة</h3>' +
      '<p class="small muted" style="margin:0 0 14px">اختار اللي تحبه</p>' +
      '<button class="btn block cart-choice" data-go="cart">' + icon('cart', 18) + ' السلة (' + (S.cartItems || []).length + ')</button>' +
      '<button class="btn block cart-choice" style="margin-top:10px" data-go="reserved">' + icon('bookmark', 18) + ' المحجوزات (' + (S.reserved || []).length + ')</button>');
  },
  sizeCheck(v, el){
    pendingCard = el && el.closest ? el.closest('.scard') : null;
    const parts = String(v || '').split('|');
    const id = parts[0], mode = parts[1] || 'cart', color = parts[2] || '';
    const it = (DB.store || []).filter(x => x.id === id)[0];
    if(!it) return;
    const gal = (it.gallery && it.gallery.length > 1)
      ? '<div class="gal-row">' + it.gallery.map(g => '<img src="' + g + '" alt="">').join('') + '</div>' : '';
    if(it.colors && it.colors.length && !color){
      openSheet('<h3>اختر اللون</h3>' +
        '<p class="small muted" style="margin:0 0 12px">' + it.title + ' — اللون مطلوب قبل ' + (mode === 'reserve' ? 'الحجز' : 'الشراء') + '</p>' +
        '<div class="color-row">' + it.colors.map(c =>
          '<button class="color-opt" data-act="sizeCheck" data-v="' + id + '|' + mode + '|' + c.id + '">' +
            '<img src="' + c.img + '" alt=""><span class="c-dot" style="background:' + (c.hex || '#ccc') + '"></span><b>' + c.label + '</b>' +
          '</button>').join('') + '</div>');
      return;
    }
    if(!it.sizes){ ACT.confirmAdd(id + '||' + mode + '|' + color, el); return; }
    openSheet('<h3>اختر المقاس</h3>' + gal +
      '<p class="small muted" style="margin:0 0 12px">' + it.title + (color ? ' — ' + ((it.colors || []).filter(c => c.id === color)[0] || {}).label : '') + ' — المقاس مطلوب قبل ' + (mode === 'reserve' ? 'الحجز' : 'الشراء') + '</p>' +
      '<div class="size-row">' + ['S','M','L'].map(z =>
        '<button class="size-opt" data-act="confirmAdd" data-v="' + id + '|' + z + '|' + mode + '|' + color + '">' + z + '</button>'
      ).join('') + '</div>');
  },
  confirmAdd(v, el){
    const parts = String(v || '').split('|');
    const id = parts[0], size = parts[1] || '', mode = parts[2] || 'cart', color = parts[3] || '';
    const it = (DB.store || []).filter(x => x.id === id)[0];
    if(!it) return;
    const cLabel = color ? ((it.colors || []).filter(c => c.id === color)[0] || {}).label || '' : '';
    const fly = (el && el.closest ? el.closest('.scard') : null) || pendingCard;
    closeSheet();
    if(mode === 'reserve'){
      S.reserved = (S.reserved || []).concat([{ id: id, size: size, color: color }]);
      save();
      flyToCart(fly, 'bookmark');
      toast('تم حجز «' + it.title + '»' + (cLabel ? ' — ' + cLabel : '') + (size ? ' — مقاس ' + size : ''));
    } else {
      const list = S.cartItems || [];
      const ex = list.filter(x => x.id === id && (x.size || '') === size && (x.color || '') === color)[0];
      if(ex) ex.qty = (ex.qty || 1) + 1;
      else list.push({ id: id, size: size, color: color, qty: 1 });
      S.cartItems = list; S.cart = list.length; save();
      flyToCart(fly, 'cart');
      toast('اتضاف «' + it.title + '» للعربة' + (cLabel ? ' — ' + cLabel : '') + (size ? ' — مقاس ' + size : ''));
    }
  },
  mineBack(){
    mineFromHome = false;
    go('home');
    setTimeout(function(){ window.scrollTo(0, mineScroll); }, 140);
  },
  changeSize(v){
    const parts = String(v || '').split('|');
    let kind = 'cart', idx;
    if(parts.length >= 2){ kind = parts[0]; idx = Number(parts[1]); } else { idx = Number(parts[0]); }
    const list = kind === 'cart' ? (S.cartItems || []) : (S.reserved || []);
    const it = list[idx];
    if(!it) return;
    const s = (DB.store || []).filter(x => x.id === it.id)[0] || {};
    openSheet('<h3>تغيير المقاس</h3>' +
      '<p class="small muted" style="margin:0 0 12px">' + (s.title || '') + ' — اختار المقاس الجديد</p>' +
      '<div class="size-row">' + ['S','M','L'].map(z =>
        '<button class="size-opt' + ((it.size || '') === z ? ' on' : '') + '" data-act="setSize" data-v="' + kind + '|' + idx + '|' + z + '">' + z + '</button>'
      ).join('') + '</div>');
  },
  setSize(v){
    const parts = String(v || '').split('|');
    let kind = 'cart', idx, z;
    if(parts.length >= 3){ kind = parts[0]; idx = Number(parts[1]); z = parts[2]; }
    else { idx = Number(parts[0]); z = parts[1]; }
    const list = kind === 'cart' ? (S.cartItems || []) : (S.reserved || []);
    const it = list[idx];
    if(!it || !z) return;
    const dup = list.filter((x, j) => j !== idx && x.id === it.id && (x.size || '') === z)[0];
    if(dup){ dup.qty = (dup.qty || 1) + (it.qty || 1); list.splice(idx, 1); }
    else { it.size = z; }
    if(kind === 'cart'){ S.cartItems = list; S.cart = list.length; } else { S.reserved = list; }
    save();
    closeSheet(); renderKeep();
    toast('اتغيّر المقاس لـ ' + z);
  },
  goFilter(v){
    S.filter = v || 'الكل';
    S.sort = S.sort || 'rating';
    go('courses');
  },
  cartQty(v){
    const parts = String(v || '').split('|');
    let kind = 'cart', idx, d;
    if(parts.length >= 3){ kind = parts[0]; idx = Number(parts[1]); d = Number(parts[2]); }
    else { idx = Number(parts[0]); d = Number(parts[1]); }
    const list = kind === 'cart' ? (S.cartItems || []) : (S.reserved || []);
    const it = list[idx];
    if(!it) return;
    it.qty = Math.max(1, Math.min(9, (it.qty || 1) + d));
    save(); renderKeep();
  },
  closeShop(){ go('home'); },
  checkoutReserved(){
    const items = S.reserved || [];
    if(!items.length) return;
    const total = items.reduce((a, x) => {
      const s = DB.store.filter(y => y.id === x.id)[0] || {};
      return a + (s.price || 0) * (x.qty || 1);
    }, 0);
    const count = items.reduce((a, x) => a + (x.qty || 1), 0);
    paySheet({
      title: 'إتمام الحجز', sub: count + ' منتج · الاستلام من الفرع', id: 'resv', amount: total,
      confirmAct: 'confirmReserved', detailKind: '',
      rows: '<div class="kv"><span>عدد القطع</span><b>' + count + '</b></div>' +
            '<div class="kv"><span>الإجمالي</span><b>' + money(total) + '</b></div>' +
            '<div class="kv"><span>الاستلام</span><b>من الفرع</b></div>'
    });
  },
  confirmReserved(){
    S.reservedPaid = true; save(); closeSheet(); render();
    successOverlay('تم الحجز — استلم حجوزاتك من الفرع');
  },
  dropItem(v){
    const parts = String(v || '').split('|');
    const kind = parts[0], idx = Number(parts[1]);
    if(kind === 'cart'){ S.cartItems.splice(idx, 1); S.cart = S.cartItems.length; }
    else { S.reserved.splice(idx, 1); }
    save(); render(); toast('اتشال من القائمة');
  },
  checkoutCart(){
    const items = S.cartItems || [];
    if(!items.length) return;
    const sub = cartSubtotal(items), ship = cartShip(sub), total = sub + ship;
    paySheet({
      title: 'إتمام الشراء', sub: items.length + ' منتج من المتجر', id: 'cart', amount: total,
      confirmAct: 'confirmCart', detailKind: '',
      rows: '<div class="kv"><span>عدد المنتجات</span><b>' + items.length + '</b></div>' +
            '<div class="kv"><span>قيمة المنتجات</span><b>' + money(sub) + '</b></div>' +
            '<div class="kv"><span>الشحن</span><b>' + (ship ? money(ship) : 'مجاني') + '</b></div>' +
            '<div class="kv"><span>الإجمالي</span><b>' + money(total) + '</b></div>'
    });
  },
  confirmCart(){
    S.cartItems = []; S.cart = 0; save(); closeSheet(); render();
    successOverlay('تمت العملية — هيوصلك في 2-4 أيام');
  },
  toggleDownload(v){
    if(!S.downloads) S.downloads = [];
    const i = S.downloads.indexOf(v);
    if(i > -1){ S.downloads.splice(i, 1); toast('اتمسح التحميل'); }
    else { S.downloads.push(v); toast('اتحمّل — هتلاقيه في الفيديوهات المحمّلة'); }
    save(); render();
  },
  removeDownload(v){
    if(!S.downloads) S.downloads = [];
    const i = S.downloads.indexOf(v);
    if(i > -1) S.downloads.splice(i, 1);
    save(); render(); toast('اتمسح التحميل');
  },
  claimReward(cid){
    if(S.steps < STEPS_GOAL){ toast('لسه فاضل ' + (STEPS_GOAL - S.steps) + ' خطوة'); return; }
    if(S.rewardCourse){ toast('انت خدت كورسك المجاني بالفعل'); return; }
    S.rewardCourse = cid;
    S.enrolled[cid] = true;
    save(); render();
    toast('مبروك! الكورس اتفعّل مجانًا');
    go('course/' + cid);
  },
  readAll(){ S.notifRead = true; DB.notifications.forEach(function(n){ n.unread = false; }); save(); render(); toast('تم تعليم كل الإشعارات كمقروءة'); },
  supportSend(){
    const el = document.querySelector('[data-support-input]');
    if(el && el.value.trim().length < 4){ toast('اكتب رسالتك الأول'); return; }
    if(el) el.value = '';
    toast('وصلتنا رسالتك — هيرد عليك فريق الدعم');
  },
  copyCode(){ toast('تم نسخ كود الطالب'); },
  togglePref(v){ S.prefs[v] = !S.prefs[v]; save(); render(); },

  /* مساعد خطوة */
  chatReset(){
    S.msgs = DB.chat.map(m => Object.assign({}, m));
    S.typing = false;
    render();
    toast('بدأنا محادثة جديدة');
  },
  chatQuick(v){
    const text = v;
    pushMe(text);
    render(); scrollChat();
    setTimeout(function(){
      const reply = DB.chatReplies[text] || 'تحت أمرك — أقدر أشرح الدرس خطوة بخطوة، أو أجيبلك أسئلة عليه. تحب نبدأ بإيه؟';
      S.msgs.push({ from: 'ai', text: reply });
      S.typing = false;
      render(); scrollChat();
    }, 900);
  },
  chatSend(){
    const el = document.querySelector('[data-chat-input]');
    if(!el) return;
    const text = el.value.trim();
    if(text.length < 2){ toast('اكتب سؤالك الأول'); return; }
    pushMe(text);
    el.value = '';
    render(); scrollChat();
    setTimeout(function(){
      const reply = replyFor(text);
      S.msgs.push({ from: 'ai', text: reply });
      S.typing = false;
      render(); scrollChat();
    }, 950);
  }
};

function pushMe(text){
  S.msgs.push({ from: 'me', text: text });
  S.typing = true;
}
function replyFor(text){
  const t = text.toLowerCase();
  if(/قصور|عزم/.test(t)) return 'عزم القصور الذاتي بيقيس مقاومة الجسم للدوران، وبيزيد مع مربع نصف القطر: <b>I = Σ m r²</b>. تحب نطبّقها على مسألة من الدرس 4؟';
  if(/سعر|اشتراك|باقة|فلوس|دفع/.test(t)) return 'الباقات عندنا: <b>باقة العلوم</b> 2,100 ج.م، <b>الباقة الشاملة</b> 3,400 ج.م، و<b>باقة البرمجة</b> 1,200 ج.م. وكلها بتتقسم على فوري وإنستاباي وفودافون كاش وتيلدا.';
  if(/كويز|امتحان|أسئلة/.test(t)) return 'أقدر أعملك كويز قصير على الدرس اللي وقفت عنده — 5 أسئلة ومراجعة بعد التسليم.';
  if(/كورس|ترشيح|أذاكر/.test(t)) return 'على مسارك (علمي علوم · لغات)، أهم 3 كورسات: الفيزياء مع د. أحمد الشريف، الكيمياء مع د. منى السيد، والأحياء مع د. شريف صبحي.';
  if(/فين وقفت|وقفت/.test(t)) return 'وقفت عند <b>الدرس 7 — توصيل المقاومات على التوالي والتوازي</b> في كورس الفيزياء. فاضلك 3 دروس وتخلص الفصل التاني.';
  return 'فهمت سؤالك. أقدر أساعدك في: شرح درس، تلخيص فصل، أسئلة تدريبية، أو اختيار الكورس المناسب. تحب نبدأ بإيه؟';
}

/* ---------- Events ---------- */
document.addEventListener('click', function(e){
  const t = e.target.closest('[data-go],[data-back],[data-act],[data-close-sheet]');
  if(!t) return;
  if(t.hasAttribute('data-close-sheet')){ closeSheet(); return; }
  if(t.hasAttribute('data-back')){ history.length > 1 ? history.back() : go('home'); return; }
  if(t.hasAttribute('data-go')){
    const sh = document.getElementById('sheet');
    if(sh && sh.className.indexOf('open') >= 0) closeSheet();
    const dest = t.getAttribute('data-go');
    if(t.hasAttribute('data-mine')){ mineFromHome = true; mineScroll = window.scrollY; }
    else if(t.className && String(t.className).indexOf('tab') > -1 && dest === 'mycourses'){ mineFromHome = false; }
    go(dest); return;
  }
  const act = t.getAttribute('data-act');
  const fn = ACT[act];
  if(fn){
    const v = t.getAttribute('data-v');
    fn(v, t);
  }
});

document.addEventListener('input', function(e){
  const el = e.target;
  if(el.hasAttribute('data-search')){
    S.search = el.value;
    const list = document.getElementById('course-list');
    if(list && typeof V !== 'undefined' && V.courseList) list.innerHTML = V.courseList();
  }
  if(el.hasAttribute('data-exsearch')){
    S.exSearch = el.value;
    const box = document.getElementById('ex-list');
    if(box && typeof V !== 'undefined' && V.exList) box.innerHTML = V.exList();
  }
});

document.addEventListener('keydown', function(e){
  if(e.key === 'Enter' && e.target && e.target.hasAttribute('data-chat-input')){
    e.preventDefault();
    ACT.chatSend();
  }
});

let ticking = false;
window.addEventListener('scroll', function(){
  if(ticking) return;
  ticking = true;
  requestAnimationFrame(function(){
    const y = window.scrollY || 0;
    const tb = document.getElementById('tabbar');
    if(tb && tb.style.display !== 'none'){
      if(y > lastScroll + 14 && y > 70) tb.classList.add('hide');
      else if(y < lastScroll - 8) tb.classList.remove('hide');
    }
    const fb = document.getElementById('fab');
    if(fb && fb.firstChild){
      if(y > lastScroll + 14 && y > 70) fb.firstChild.classList.add('hide');
      else if(y < lastScroll - 8) fb.firstChild.classList.remove('hide');
    }
    lastScroll = y;
    ticking = false;
  });
}, { passive: true });

window.addEventListener('hashchange', render);

/* ---------- Boot ---------- */
function boot(){
  load();
  S.msgs = DB.chat.map(m => Object.assign({}, m));
  stepsSync();
  if(!location.hash) location.hash = '#/home';
  render();
  setInterval(stepsTick, 60000);
}

/* ---------- سلايدر المنتجات: تحديث النقط + التنقل ---------- */
function storeStep(el){
  const card = el.children[0];
  if(!card) return 0;
  return card.getBoundingClientRect().width + 11;
}
function storeDots(el){
  const box = el.parentNode && el.parentNode.querySelector('.sdots');
  if(!box) return;
  const step = storeStep(el) * 2;
  if(!step) return;
  const page = Math.min(box.children.length - 1, Math.round(Math.abs(el.scrollLeft) / step));
  for(let i = 0; i < box.children.length; i++) box.children[i].classList.toggle('on', i === page);
}
document.addEventListener('scroll', function(e){
  const el = e.target;
  if(el && el.classList && el.classList.contains('srow')) storeDots(el);
}, true);
document.addEventListener('click', function(e){
  const d = e.target.closest && e.target.closest('[data-sdot]');
  if(!d) return;
  const box = d.parentNode;
  const wrap = box && box.parentNode ? box.parentNode.querySelector('.srow') : null;
  if(!wrap) return;
  const step = storeStep(wrap) * 2;
  const k = +d.getAttribute('data-sdot');
  wrap.scrollTo({ left: -(k * step), behavior: 'smooth' });
}, true);

/* ============ z10: تحميل الصور على الموبايل ============ */
(function(){
  function tuneImgs(){
    var list = document.images;
    for(var i=0;i<list.length;i++){
      var im = list[i];
      if(im.dataset.z10) continue;
      im.dataset.z10 = '1';
      im.decoding = 'async';
      var near = !!im.closest('.chero,.hero,.phead,.tabbar,.logo-hero,.logo-head,.brand-logo');
      im.loading = near ? 'eager' : 'lazy';
      if(near) im.setAttribute('fetchpriority','high');
      im.addEventListener('error', function(){ this.classList.add('imgfail'); }, false);
    }
  }
  var _render = window.render;
  window.render = function(){
    var out = _render.apply(this, arguments);
    try { tuneImgs(); } catch(e){}
    return out;
  };
  document.addEventListener('DOMContentLoaded', function(){ try{ tuneImgs(); }catch(e){} });
})();
