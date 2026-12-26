/* المحرّك — التوجيه، الهيدر، البار السفلي، الشيتات، الأحداث */
const S = {
  route: 'home', args: [], theme: 'light',
  enrolled: { phys3: true }, done: {}, cart: 0, notes: {},
  filter: 'الكل', sort: 'rating', view: 'list', search: '',
  quiz: { picked: null, submitted: false },
  role: 'student'
};

function load(){
  try{
    const raw = localStorage.getItem('khatwa_d20');
    if(raw){
      const d = JSON.parse(raw);
      if(d.theme) S.theme = d.theme;
      if(d.enrolled) S.enrolled = d.enrolled;
      if(d.done) S.done = d.done;
      if(d.cart) S.cart = d.cart;
      if(d.notes) S.notes = d.notes;
    }
  }catch(e){}
}
function save(){
  try{
    localStorage.setItem('khatwa_d20', JSON.stringify({
      theme: S.theme, enrolled: S.enrolled, done: S.done, cart: S.cart, notes: S.notes
    }));
  }catch(e){}
}

const HDR = {
  splash:   { title: 'الخطوة أكاديمي', sub: 'شاشة الترحيب' },
  auth:     { title: 'تسجيل الدخول', sub: 'اختر نوع الحساب' },
  home:     { title: 'الخطوة أكاديمي', sub: 'منصة تعليمية' },
  courses:  { title: 'الكورسات', sub: 'اختر مادتك وابدأ' },
  course:   { title: 'تفاصيل الكورس', back: true },
  lesson:   { title: 'الدرس', back: true },
  quiz:     { title: 'كويز الدرس', back: true },
  packages: { title: 'الباقات والعروض', sub: 'وفّر أكتر' },
  teachers: { title: 'المدرسين', sub: 'نخبة الثانوية العامة' },
  teacher:  { title: 'صفحة المدرس', back: true },
  account:  { title: 'حسابي', sub: 'بياناتك واشتراكاتك' },
  progress: { title: 'تقدّمي', back: true },
  notifications: { title: 'الإشعارات', back: true },
  store:    { title: 'المتجر', back: true },
  wallet:   { title: 'المحفظة', back: true },
  settings: { title: 'الإعدادات', back: true },
  support:  { title: 'الدعم الفني', back: true }
};

const TABS = [
  { r: 'home', label: 'الرئيسية', i: 'home' },
  { r: 'courses', label: 'الكورسات', i: 'book' },
  { r: 'packages', label: 'الباقات', i: 'layers' },
  { r: 'teachers', label: 'المدرسين', i: 'users' },
  { r: 'account', label: 'حسابي', i: 'user' }
];

function parseRoute(){
  const h = (location.hash || '').replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  return { name: parts[0] || 'home', args: parts.slice(1) };
}
function go(path){ location.hash = '#/' + path; }

function courseById(id){ return DB.courses.filter(c => c.id === id)[0]; }
function isEnrolled(c){ return !!(c.enrolled || S.enrolled[c.id]); }
function lessonKey(cid, n){ return cid + ':' + n; }
function isDone(cid, n){ return !!S.done[lessonKey(cid, n)]; }
function flatLessons(c){
  const out = [];
  c.chapters.forEach(ch => ch.lessons.forEach(l => out.push(l)));
  return out;
}
function courseProgress(c){
  const ls = flatLessons(c);
  const done = ls.filter(l => l.done || isDone(c.id, l.n)).length;
  return Math.round((done / ls.length) * 100);
}
function money(n){ return '<span class="num">' + n.toLocaleString('en-US') + '</span> ج.م'; }

/* ---------- Header ---------- */
function renderHeader(name){
  const cfg = HDR[name] || { title: 'الخطوة أكاديمي' };
  const el = document.getElementById('hdr');
  const back = cfg.back
    ? '<button class="icon-btn" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button>'
    : '';
  const bell = (name === 'home' || name === 'courses' || name === 'packages' || name === 'teachers')
    ? '<button class="icon-btn" data-go="notifications" aria-label="الإشعارات">' + icon('bell', 18) + '<i class="dot"></i></button>'
    : '';
  const title = back
    ? '<div class="hdr-titles"><b>' + cfg.title + '</b>' + (cfg.sub ? '<span>' + cfg.sub + '</span>' : '') + '</div>'
    : '<div class="hdr-brand"><div class="logo-tile"><img src="logo-mark.png" alt="الخطوة أكاديمي"></div>' +
      '<div class="hdr-titles"><b>' + cfg.title + '</b>' + (cfg.sub ? '<span>' + cfg.sub + '</span>' : '') + '</div></div>';
  el.innerHTML = back + title + '<div class="hdr-spacer"></div><div class="hdr-actions">' + bell +
    '<button class="icon-btn accent" data-go="support" aria-label="الدعم">' + icon('headset', 18) + '</button></div>';
}

/* ---------- Tab bar ---------- */
function renderTabbar(name){
  const hide = ['splash', 'auth', 'lesson', 'quiz'].indexOf(name) >= 0;
  const el = document.getElementById('tabbar');
  if(hide){ el.style.display = 'none'; el.innerHTML = ''; return; }
  el.style.display = '';
  el.innerHTML = TABS.map(t =>
    '<button class="tab' + (t.r === name ? ' on' : '') + '" data-go="' + t.r + '">' + icon(t.i, 19) + '<span>' + t.label + '</span></button>'
  ).join('');
}

/* ---------- Render ---------- */
let lastScroll = 0;
function render(){
  const { name, args } = parseRoute();
  const known = ['splash','auth','home','courses','course','lesson','quiz','packages','teachers','teacher','account','progress','notifications','store','wallet','settings','support'];
  const route = known.indexOf(name) >= 0 ? name : 'home';
  S.route = route; S.args = args;
  const view = (typeof V !== 'undefined' && V[route]) ? V[route](args) : '<div class="screen"><p>الصفحة غير موجودة</p></div>';
  renderHeader(route);
  renderTabbar(route);
  document.getElementById('main').innerHTML = view;
  document.documentElement.setAttribute('data-theme', S.theme);
  window.scrollTo(0, 0);
  lastScroll = 0;
  const tb = document.getElementById('tabbar');
  if(tb) tb.classList.remove('hide');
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

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- Actions ---------- */
const ACT = {
  soon: () => toast('قريبًا على المنصة'),
  setTheme(v){
    S.theme = v === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', S.theme);
    save(); render();
  },
  filter(v){ S.filter = v; render(); },
  sort(v){ S.sort = v; render(); },
  view(v){ S.view = v; render(); },
  search(v){ S.search = v; render(); },
  role(v){ S.role = v; render(); },
  pay(cid){
    const c = courseById(cid);
    openSheet(
      '<h3>إتمام الاشتراك</h3>' +
      '<p class="small muted" style="margin:0 0 12px">' + c.title + '</p>' +
      '<div class="card press" style="padding:12px 14px"><div class="kv"><span>سعر الكورس</span><b>' + money(c.price) + '</b></div>' +
      '<div class="kv"><span>رسوم المنصة</span><b>0 ج.م</b></div>' +
      '<div class="kv"><span>الإجمالي</span><b>' + money(c.price) + '</b></div></div>' +
      '<p class="tiny" style="margin:12px 0 4px">اختر طريقة الدفع</p>' +
      ['Apple Pay|AP','فودافون كاش|VF','إنستاباي|IPN','فيزا / ماستركارد|VISA'].map((m, i) => {
        const [label, mark] = m.split('|');
        return '<button class="pay-opt' + ((S.payMethod || 0) === i ? ' on' : '') + '" data-act="pickPay" data-v="' + i + '"><span class="mark">' + mark + '</span><span class="grow">' + label + '</span>' + icon('check', 16) + '</button>';
      }).join('') +
      '<button class="btn primary block" style="margin-top:16px" data-act="confirmPay" data-v="' + cid + '">ادفع ' + money(c.price) + '</button>' +
      '<p class="tiny center" style="margin:10px 0 0">دفع آمن · استرداد خلال 14 يوم</p>'
    );
  },
  pickPay(v, el){
    S.payMethod = Number(v);
    document.querySelectorAll('.pay-opt').forEach(function(b){ b.classList.remove('on'); });
    if(el) el.classList.add('on');
  },
  confirmPay(cid){
    const c = courseById(cid);
    S.enrolled[cid] = true; save(); closeSheet(); render();
    toast('تم تفعيل «' + c.subject + '» — بالتوفيق يا ' + DB.user.short);
  },
  complete(cid, n){
    S.done[lessonKey(cid, n)] = !S.done[lessonKey(cid, n)];
    save(); render();
    toast(S.done[lessonKey(cid, n)] ? 'تم تسجيل الدرس كمكتمل' : 'تم إلغاء الإكمال');
  },
  quizPick(i){ S.quiz.picked = Number(i); render(); },
  quizSubmit(){ if(S.quiz.picked === null){ toast('اختر إجابة الأول'); return; } S.quiz.submitted = true; render(); },
  quizReset(){ S.quiz = { picked: null, submitted: false }; render(); },
  addCart(id){
    S.cart += 1; save(); render();
    toast('تمت الإضافة للسلة');
  },
  readAll(){ DB.notifications.forEach(n => n.unread = false); render(); toast('تم تعليم كل الإشعارات كمقروءة'); },
  saveNote(cid, n){
    const el = document.querySelector('[data-note-input]');
    if(el){ S.notes[lessonKey(cid, n)] = el.value; save(); toast('تم حفظ الملاحظة'); }
  },
  supportSend(){
    const el = document.querySelector('[data-support-input]');
    if(el && el.value.trim().length < 4){ toast('اكتب رسالتك الأول'); return; }
    if(el) el.value = '';
    toast('وصلتنا رسالتك — هيرد عليك فريق الدعم');
  },
  copyCode(){ toast('تم نسخ كود الطالب'); },
  setTab(v){ S.lessonTab = v; render(); },
  rate(v){ S.rate = Number(v); render(); toast('سجّلنا تقييمك ' + v + ' من 5'); },
  play(){ toast('الفيديو بيشتغل على المنصة — ده نموذج تصميم'); },
  togglePref(v){ S.prefs[v] = !S.prefs[v]; render(); },
  payPkg(id){
    const p = DB.packages.filter(x => x.id === id)[0];
    openSheet(
      '<h3>' + p.title + '</h3>' +
      '<p class="small muted" style="margin:0 0 12px">' + p.sub + ' · ' + p.courses + ' كورس</p>' +
      '<div class="card press" style="padding:12px 14px"><div class="kv"><span>سعر الباقة</span><b>' + money(p.price) + '</b></div>' +
      '<div class="kv"><span>بدل ' + p.old + ' ج.م</span><b style="color:var(--good)">توفير ' + p.save + ' ج.م</b></div>' +
      '<div class="kv"><span>الإجمالي</span><b>' + money(p.price) + '</b></div></div>' +
      '<p class="tiny" style="margin:12px 0 4px">اختر طريقة الدفع</p>' +
      ['Apple Pay|AP','فودافون كاش|VF','إنستاباي|IPN','فيزا / ماستركارد|VISA'].map((m, i) => {
        const parts = m.split('|');
        return '<button class="pay-opt' + ((S.payMethod || 0) === i ? ' on' : '') + '" data-act="pickPay" data-v="' + i + '"><span class="mark">' + parts[1] + '</span><span class="grow">' + parts[0] + '</span>' + icon('check', 16) + '</button>';
      }).join('') +
      '<button class="btn primary block" style="margin-top:16px" data-act="confirmPkg" data-v="' + p.id + '">ادفع ' + money(p.price) + '</button>'
    );
  },
  confirmPkg(id){
    const p = DB.packages.filter(x => x.id === id)[0];
    if(p.id === 'sci'){ S.enrolled.chem3 = true; S.enrolled.bio3 = true; S.enrolled.phys3 = true; }
    if(p.id === 'all'){ DB.courses.forEach(c => { S.enrolled[c.id] = true; }); }
    if(p.id === 'py'){ S.enrolled.py = true; }
    save(); closeSheet(); render();
    toast('تم تفعيل ' + p.title);
  }
};

/* ---------- Events ---------- */
document.addEventListener('click', function(e){
  const t = e.target.closest('[data-go],[data-back],[data-act],[data-close-sheet]');
  if(!t) return;
  if(t.hasAttribute('data-close-sheet')){ closeSheet(); return; }
  if(t.hasAttribute('data-back')){ history.length > 1 ? history.back() : go('home'); return; }
  if(t.hasAttribute('data-go')){ go(t.getAttribute('data-go')); return; }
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
    lastScroll = y;
    ticking = false;
  });
}, { passive: true });

window.addEventListener('hashchange', render);

/* ---------- Boot ---------- */
function boot(){
  load();
  if(!location.hash) location.hash = '#/home';
  render();
}
