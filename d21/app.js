/* ================= الخطوة أكاديمي · D21 · core ================= */

const ICONS = {
  home:'<path d="M3 10.6 12 3l9 7.6V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book:'<path d="M4 5h6.5A1.5 1.5 0 0 1 12 6.5V20a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6.5A1.5 1.5 0 0 0 12 6.5V20a2 2 0 0 1 2-2h6z"/>',
  layers:'<path d="m12 3 9 4.6-9 4.6L3 7.6z"/><path d="m3 12.4 9 4.6 9-4.6"/><path d="m3 16.9 9 4.6 9-4.6"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.5-3.4 2.9-5.2 6-5.2s5.5 1.8 6 5.2"/><path d="M16 5.4a3 3 0 0 1 0 5.4M17.6 20c-.2-2-.8-3.6-1.8-4.7"/>',
  user:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20.5c.7-3.6 3.6-5.6 7-5.6s6.3 2 7 5.6"/>',
  bell:'<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2H5z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4.2 4.2"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="1"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
  play:'<path d="M8 5v14l11-7z"/>',
  check:'<path d="m4 12.5 5 5L20 6.5"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  star:'<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.8l5.9-.8z"/>',
  arrow:'<path d="M20 12H4M11 5l-7 7 7 7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M3.6 7.4l2.6 1.5M17.8 15.1l2.6 1.5M3.6 16.6l2.6-1.5M17.8 8.9l2.6-1.5"/>',
  card:'<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M3 10h18"/>',
  chat:'<path d="M4 5h16v11H12l-5 4v-4H4z"/>',
  grid:'<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
  list:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
  bag:'<path d="M5.5 8h13l1 12h-15z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5V8a3 3 0 0 0 3 3M16 5.5h2.5V8a3 3 0 0 1-3 3"/><path d="M12 13v4M9 20h6"/>',
  chart:'<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>'
};
const ic = (n, cls) => `<svg viewBox="0 0 24 24" class="${cls || ''}" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const verified = `<span class="badge-verified"><svg viewBox="0 0 24 24"><path d="M12 1.8 14.9 4l3.6-.4 1.1 3.5 3.1 1.9-1.6 3.3 1.6 3.3-3.1 1.9-1.1 3.5-3.6-.4L12 22.2 9.1 20l-3.6.4-1.1-3.5L1.3 15l1.6-3.3L1.3 8.4l3.1-1.9 1.1-3.5L9.1 4z"/><path d="m7.6 12.2 2.9 2.9 5.9-6" fill="none" stroke="#fff" stroke-width="1.9"/></svg></span>`;

/* ---------------------------- data ---------------------------- */
const STUDENT = {
  name:'أحمد محمود', grade:'الثالث الثانوي · علمي علوم', school:'مدارس النيل المصرية',
  joined:'سبتمبر 2026', streak:6, minutes:742, points:1280
};

const TEACHERS = {
  t1:{ id:'t1', name:'أ. محمد عبد الرحمن', subject:'الفيزياء', role:'مدرّس الفيزياء · المرحلة الثانوية', verified:true,
       rating:4.9, students:2840, courses:3, years:14,
       bio:'مدرّس فيزياء بخبرة 14 سنة في تدريس الثانوية العامة، متخصص في تحويل مسائل الفيزياء إلى نماذج قابلة للتكرار. صاحب منهج «المسألة الواحدة» في شرح الكهربية الحديثة.' },
  t2:{ id:'t2', name:'د. منى السيد', subject:'الكيمياء', role:'دكتورة الكيمياء · كلية العلوم', verified:true,
       rating:4.8, students:1965, courses:2, years:11,
       bio:'دكتورة كيمياء، أستاذة مساعدة سابقة، تشرح الكيمياء العضوية والتحليلية بمنهج مبني على التجربة والنتيجة قبل القاعدة.' },
  t3:{ id:'t3', name:'أ. كريم فتحي', subject:'الأحياء', role:'مدرّس الأحياء · الثانوية العامة', verified:true,
       rating:4.7, students:1420, courses:2, years:9,
       bio:'مدرّس أحياء، يبني الشرح على الرسوم والأنظمة الحيوية المتكاملة، وله سلسلة مراجعات نهائية معتمدة على بنك أسئلة الوزارة.' },
  t4:{ id:'t4', name:'م. يوسف الشاذلي', subject:'البرمجة', role:'مهندس برمجيات · مدرّب Python', verified:false,
       rating:4.6, students:980, courses:2, years:7,
       bio:'مهندس برمجيات ومدرّب بايثون، يعمل على بناء مشروعات حقيقية من أول درس، والمنهج مبني على التطبيق لا الحفظ.' }
};

const COURSES = [
  { id:'phy301', code:'PHY 301', title:'الفيزياء · الكهربية الحديثة', short:'الفيزياء', grade:'الثالث الثانوي', teacher:'t1',
    price:320, old:420, lessons:36, hours:14, rating:4.9, reviews:412, art:'a', tag:'ثانوي', subscribed:true, progress:72,
    chapters:[
      { n:'01', t:'الشحنة والمجال الكهربي', c:6, free:false },
      { n:'02', t:'الجهد والمكثفات', c:7, free:false },
      { n:'03', t:'التيار الكهربي وقانون أوم', c:6, free:false },
      { n:'04', t:'دوائر التيار المستمر', c:8, free:true },
      { n:'05', t:'المجال المغناطيسي والحث', c:9, free:false }
    ]},
  { id:'chem302', code:'CHEM 302', title:'الكيمياء · العضوية والتحليلية', short:'الكيمياء', grade:'الثالث الثانوي', teacher:'t2',
    price:300, old:380, lessons:32, hours:12, rating:4.8, reviews:366, art:'b', tag:'ثانوي', subscribed:true, progress:48,
    chapters:[
      { n:'01', t:'الروابط والهجنة', c:5, free:false },
      { n:'02', t:'الهيدروكربونات', c:7, free:false },
      { n:'03', t:'الكحولات والإيثرات', c:6, free:true },
      { n:'04', t:'الألدهيدات والكيتونات', c:6, free:false },
      { n:'05', t:'التحليل الكيميائي', c:8, free:false }
    ]},
  { id:'bio303', code:'BIO 303', title:'الأحياء · الوراثة والمناعة', short:'الأحياء', grade:'الثالث الثانوي', teacher:'t3',
    price:280, old:340, lessons:28, hours:11, rating:4.7, reviews:298, art:'c', tag:'ثانوي', subscribed:false, progress:0,
    chapters:[
      { n:'01', t:'الانقسام الخلوي', c:5, free:true },
      { n:'02', t:'الوراثة المندلية', c:7, free:false },
      { n:'03', t:'الأحماض النووية', c:6, free:false },
      { n:'04', t:'المناعة والأمراض', c:6, free:false },
      { n:'05', t:'مراجعة شاملة', c:4, free:false }
    ]},
  { id:'py101', code:'CS 101', title:'برمجة Python · من الصفر', short:'البرمجة', grade:'كل الصفوف', teacher:'t4',
    price:450, old:0, lessons:44, hours:18, rating:4.6, reviews:174, art:'d', tag:'مهارات', subscribed:false, progress:0,
    chapters:[
      { n:'01', t:'المتغيرات وأنواع البيانات', c:8, free:true },
      { n:'02', t:'الشروط والحلقات', c:9, free:false },
      { n:'03', t:'الدوال والمكتبات', c:9, free:false },
      { n:'04', t:'الملفات وقواعد البيانات', c:9, free:false },
      { n:'05', t:'مشروع تطبيقي كامل', c:9, free:false }
    ]},
  { id:'math304', code:'MATH 304', title:'الرياضيات البحتة · التفاضل والتكامل', short:'الرياضيات', grade:'الثالث الثانوي', teacher:'t1',
    price:260, old:0, lessons:30, hours:13, rating:4.8, reviews:221, art:'a', tag:'ثانوي', subscribed:false, progress:0,
    chapters:[
      { n:'01', t:'النهايات والاتصال', c:6, free:true },
      { n:'02', t:'التفاضل وتطبيقاته', c:8, free:false },
      { n:'03', t:'التكامل المحدد', c:8, free:false },
      { n:'04', t:'المعادلات التفاضلية', c:8, free:false }
    ]},
  { id:'phy201', code:'PHY 201', title:'الفيزياء · الميكانيكا', short:'الفيزياء', grade:'الثاني الثانوي', teacher:'t1',
    price:0, old:0, lessons:24, hours:9, rating:4.7, reviews:143, art:'b', tag:'مجاني', subscribed:false, progress:0,
    chapters:[
      { n:'01', t:'الحركة في خط مستقيم', c:6, free:true },
      { n:'02', t:'قوانين نيوتن', c:6, free:true },
      { n:'03', t:'الشغل والطاقة', c:6, free:true },
      { n:'04', t:'الزخم والتصادم', c:6, free:true }
    ]}
];

const PACKAGES = [
  { id:'pk1', name:'باقة العلوم كاملة', sub:'فيزياء · كيمياء · أحياء', courses:3, price:850, old:1160, months:12,
    feats:['٣ كورسات كاملة · ٩٦ درسًا','٤٦ اختبارًا تفاعليًا','مذكّرات PDF لكل فرع','متابعة أسبوعية مع المدرّس','شهادة إتمام معتمدة'] },
  { id:'pk2', name:'باقة الثانوية العامة', sub:'المواد الأساسية كاملة', courses:5, price:1450, old:1980, months:12,
    feats:['٥ كورسات · ١٧٠ درسًا','بنك أسئلة الوزارة كامل','مراجعات ليلة الامتحان','جروب دعم مباشر','شهادة إتمام معتمدة'] },
  { id:'pk3', name:'باقة المهارات', sub:'برمجة · مهارات رقمية', courses:2, price:600, old:760, months:6,
    feats:['كورسا بايثون والمهارات','٤٤ ساعة تدريب عملي','مشروع تخرّج مُقيَّم','مراجعة كود فردية'] }
];

const STORE = [
  { id:'s1', t:'مذكّرة الفيزياء · الكهربية', m:'PDF · 148 صفحة', price:120, art:'a', code:'PHY-N1' },
  { id:'s2', t:'بنك أسئلة الكيمياء 2027', m:'PDF · 620 سؤالًا', price:150, art:'b', code:'CHEM-N2' },
  { id:'s3', t:'ملخّص الأحياء · الوراثة', m:'PDF · 96 صفحة', price:90, art:'c', code:'BIO-N3' },
  { id:'s4', t:'كتيّب تدريبات Python', m:'PDF · 210 صفحة', price:180, art:'d', code:'CS-N4' }
];

const NOTIFS = [
  { d:'اليوم', items:[
    { ic:'play', t:'الدرس الجديد متاح: «المكثفات على التوالي والتوازي»', m:'الفيزياء · الفصل الثاني · منذ ساعتين', unread:true },
    { ic:'check', t:'نتيجة اختبار «قانون أوم» · 18 من 20', m:'الكيمياء · منذ 5 ساعات', unread:true },
    { ic:'card', t:'تم تجديد باقة العلوم حتى سبتمبر 2027', m:'الحساب والمحفظة · منذ 7 ساعات', unread:false }
  ]},
  { d:'أمس', items:[
    { ic:'chat', t:'ردّ المدرّس على سؤالك في «الدوائر المركّبة»', m:'الفيزياء · أمس 9:12 م', unread:false },
    { ic:'trophy', t:'وصلت إلى 1280 نقطة · المركز 34 في دفعتك', m:'النقاط والترتيب · أمس 6:40 م', unread:false },
    { ic:'doc', t:'مذكّرة المراجعة النهائية أُضيفت إلى مرفقات الكورس', m:'الكيمياء · أمس 1:05 م', unread:false }
  ]},
  { d:'الجمعة 24 ديسمبر', items:[
    { ic:'bell', t:'تذكير: اختبار الأسبوع الرابع يفتح السبت 8 م', m:'الأحياء · 24 ديسمبر', unread:false }
  ]}
];

const WALLET = [
  { d:'26 ديسمبر', t:'باقة العلوم كاملة', m:'خصم 12%', v:'−850 ج.م' },
  { d:'18 ديسمبر', t:'شراء مذكّرة الفيزياء', m:'PDF', v:'−120 ج.م' },
  { d:'12 ديسمبر', t:'إيداع محفظة', m:'فودافون كاش', v:'+1000 ج.م' },
  { d:'2 ديسمبر', t:'كورس الكيمياء · قسط ثانٍ', m:'خصم 8%', v:'−160 ج.م' }
];

const WEEK = [ ['س',95], ['ح',140], ['ن',60], ['ث',180], ['ر',120], ['خ',35], ['ج',112] ];

/* ---------------------------- state ---------------------------- */
const LS = 'khatwa-d21';
const store = {
  route:'/splash', role:'student', subscribed:{ phy301:true, chem302:true },
  saved:{ bio303:true }, notes:'', quiz:null, tab:'list', chapter:null
};
try { Object.assign(store, JSON.parse(localStorage.getItem(LS) || '{}')); } catch(e){}
const save = () => { try { localStorage.setItem(LS, JSON.stringify({ subscribed:store.subscribed, saved:store.saved, role:store.role, route:store.route })); } catch(e){} };

const money = v => v === 0 ? 'مجاني' : v.toLocaleString('en-US') + ' ج.م';
const num = v => v.toLocaleString('en-US');
const initials = n => n.replace(/^(د\.|أ\.|م\.)\s*/,'').split(' ')[0][0];
const courseById = id => COURSES.find(c => c.id === id) || COURSES[0];
const isSub = id => !!store.subscribed[id];

/* ---------------------------- shell ---------------------------- */
const TABS = [
  { k:'home', l:'الرئيسية', ic:'home', href:'#/home' },
  { k:'courses', l:'الكورسات', ic:'book', href:'#/courses' },
  { k:'packages', l:'الباقات', ic:'layers', href:'#/packages' },
  { k:'teachers', l:'المدرّسون', ic:'users', href:'#/teachers' },
  { k:'account', l:'حسابي', ic:'user', href:'#/account' }
];

function topbar(o){
  o = o || {};
  return `<header class="topbar"><div class="topbar__in">
    ${o.back ? `<button class="back" data-go="${o.back}">${ic('chev')}<span>رجوع</span></button>` : `<span class="topbar__logo"><img src="logo.png" alt="الخطوة أكاديمي"></span>`}
    <div class="topbar__txt">
      <div class="topbar__eyebrow">${o.eyebrow || 'AL-KHOTWA ACADEMY'}</div>
      <div class="topbar__title">${o.title || 'الخطوة أكاديمي'}</div>
    </div>
    ${o.right === 'none' ? '' : `<button class="icon-btn" data-go="#/notifications" aria-label="الإشعارات">${ic('bell')}${(o.unread === false) ? '' : '<span class="dot"></span>'}</button>`}
  </div></header>`;
}
function tabbar(active){
  return `<nav class="tabbar">${TABS.map(t => `<a class="tabbar__i ${active === t.k ? 'on' : ''}" href="${t.href}">${ic(t.ic)}<span class="tabbar__l">${t.l}</span></a>`).join('')}</nav>`;
}
function footer(){
  return `<footer class="footer">
    <div class="footer__logos">
      <img src="logo.png" alt="الخطوة أكاديمي">
      <span class="sep"></span>
      <span style="font-size:10.5px;line-height:1.4;font-weight:600;letter-spacing:0">أكاديمية الخطوة المصرية<br><span style="font-weight:400;color:var(--mute)">للتدريب المهني · الزقازيق</span></span>
    </div>
    <div class="body--sm">منصة الخطوة أكاديمي · محاضرات واختبارات ومتابعة أسبوعية</div>
    <div class="footer__lines">
      <span class="kick">EST. 2019 · ZAGAZIG</span>
      <span class="kick">© 2026</span>
    </div>
  </footer>`;
}

/* ---------------------------- router ---------------------------- */
const ROUTES = {
  '/splash':      { fn:'splash', bare:true },
  '/auth':        { fn:'auth', bare:true },
  '/home':        { fn:'home', tab:'home', title:'الرئيسية', eyebrow:'HOME · 01' },
  '/courses':     { fn:'courses', tab:'courses', title:'الكورسات', eyebrow:'CATALOGUE · 02' },
  '/course':      { fn:'course', title:'تفاصيل الكورس', eyebrow:'COURSE', back:'#/courses' },
  '/lesson':      { fn:'lesson', title:'مشغّل الدرس', eyebrow:'LESSON', back:'#/course' },
  '/quiz':        { fn:'quiz', title:'الاختبار', eyebrow:'ASSESSMENT', back:'#/lesson' },
  '/packages':    { fn:'packages', tab:'packages', title:'الباقات', eyebrow:'PLANS · 03' },
  '/store':       { fn:'store', title:'المتجر', eyebrow:'STORE · 04', back:'#/home' },
  '/teachers':    { fn:'teachers', tab:'teachers', title:'المدرّسون', eyebrow:'FACULTY · 05' },
  '/teacher':     { fn:'teacher', title:'صفحة المدرّس', eyebrow:'FACULTY', back:'#/teachers' },
  '/account':     { fn:'account', tab:'account', title:'حسابي', eyebrow:'ACCOUNT · 06' },
  '/progress':    { fn:'progress', title:'تقدّمي', eyebrow:'PROGRESS', back:'#/account' },
  '/notifications':{ fn:'notifications', title:'الإشعارات', eyebrow:'INBOX', back:'#/home' },
  '/wallet':      { fn:'wallet', title:'المحفظة', eyebrow:'WALLET', back:'#/account' },
  '/settings':    { fn:'settings', title:'الإعدادات', eyebrow:'SETTINGS', back:'#/account' },
  '/support':     { fn:'support', title:'الدعم', eyebrow:'SUPPORT', back:'#/account' },
  '/admin':       { fn:'admin', title:'لوحة التحكم', eyebrow:'ADMIN', back:'#/account' }
};

function parse(){
  const raw = (location.hash || '#/splash').replace(/^#/, '');
  const parts = raw.split('/').filter(Boolean);
  const key = '/' + (parts[0] || 'splash');
  const param = parts[1] ? decodeURIComponent(parts[1]) : null;
  const param2 = parts[2] ? decodeURIComponent(parts[2]) : null;
  return { key, param, param2, route:ROUTES[key] || ROUTES['/home'] };
}

function render(){
  const { key, param, param2, route } = parse();
  store.route = key;
  const app = document.getElementById('app');
  const fn = window.SCREENS && window.SCREENS[route.fn];
  if (!fn) { app.innerHTML = '<div class="empty">…</div>'; return; }

  if (route.bare) {
    app.className = 'app app--bare';
    app.innerHTML = `<div class="view view--flush fade-in">${fn(param, param2)}</div>`;
    fixArabicTracking(app);
    save();
    return;
  }
  app.className = 'app';
  const noTab = ['/store','/progress','/wallet','/notifications','/settings','/support','/admin','/lesson','/quiz','/course','/teacher'].includes(key);
  app.innerHTML = topbar({
      title: route.title, eyebrow: route.eyebrow,
      back: route.back ? (param ? route.back : '#/home') : null
    })
    + `<main class="view fade-in">${fn(param, param2)}</main>`
    + (noTab ? '' : tabbar(route.tab));
  fixArabicTracking(app);
  window.scrollTo(0, 0);
  save();
}

/* Arabic must not carry Latin tracking: zero it wherever Arabic appears */
function fixArabicTracking(root){
  root.querySelectorAll('.kick,.field label,.state,.art__tag,.art__code,.tabbar__l').forEach(el => {
    if (/[\u0600-\u06FF]/.test(el.textContent || '')) el.style.letterSpacing = 'normal';
  });
}

/* ---------------------------- actions ---------------------------- */
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) {
    const href = go.getAttribute('data-go');
    if (href.startsWith('#')) { location.hash = href; }
    return;
  }
  const act = e.target.closest('[data-act]');
  if (!act) return;
  const a = act.getAttribute('data-act');
  const id = act.getAttribute('data-id');

  if (a === 'subscribe') {
    store.subscribed[id] = true; save(); render();
  } else if (a === 'unsubscribe') {
    delete store.subscribed[id]; save(); render();
  } else if (a === 'save') {
    store.saved[id] = !store.saved[id]; save(); render();
  } else if (a === 'role') {
    store.role = id; save(); render();
  } else if (a === 'login') {
    location.hash = '#/home';
  } else if (a === 'tabview') {
    store.tab = id; render();
  } else if (a === 'quiz-opt') {
    store.quiz = store.quiz || {}; store.quiz.pick = id; render();
  } else if (a === 'quiz-next') {
    store.quiz = store.quiz || {}; store.quiz.done = true; render();
  } else if (a === 'quiz-reset') {
    store.quiz = null; render();
  } else if (a === 'toggle') {
    act.classList.toggle('on');
  }
});

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => { render(); });
render();

/* live search on catalogue */
document.addEventListener('input', e => {
  const inp = e.target.closest('[data-filter-input]');
  if (!inp) return;
  const q = inp.value.trim();
  document.querySelectorAll('[data-filter-list] .row').forEach(r => {
    r.style.display = (!q || r.textContent.includes(q)) ? '' : 'none';
  });
});
