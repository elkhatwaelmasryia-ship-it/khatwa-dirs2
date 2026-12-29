/* الخطوة أكاديمي — m8 «نبض» : مسار كامل بفتح متحرك للشعار، اختيار نوع بصفوف تتفتح، وبروجرس حي */
(function(){
  'use strict';
  var V = window.V || {};
  var LOGO = V.logo || '../../assets/opt/logo-mark.png';
  var app = document.getElementById('app');
  var S = { name:'', phone:'', pass:'', pass2:'', type:'student', stage:'', terms:false, code:'', flow:'signup', chips:true, tab:'tab_home' };

  var LINE = {
    back:'<path d="M9 6l6 6-6 6"/>',
    eye:'<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>',
    eyeOff:'<path d="M4 4l16 16"/><path d="M9.9 5.1A9.6 9.6 0 0112 4.9c6 0 9.5 5.4 9.5 5.4a17 17 0 01-3.3 3.8"/><path d="M6.4 7.3A16.7 16.7 0 002.5 10.3s3.5 5.4 9.5 5.4a9 9 0 003.4-.7"/>',
    user:'<circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 19.5c1.3-3.2 4-4.9 7.2-4.9s5.9 1.7 7.2 4.9"/>',
    teacher:'<path d="M3 8.5L12 4l9 4.5-9 4.5-9-4.5z"/><path d="M7 11v4.2c0 1.6 2.2 2.8 5 2.8s5-1.2 5-2.8V11"/>',
    parent:'<circle cx="8.6" cy="8.4" r="2.9"/><circle cx="16.4" cy="9.6" r="2.3"/><path d="M3.4 19c.9-2.8 2.9-4.3 5.2-4.3s4.3 1.5 5.2 4.3"/><path d="M14.6 19c.6-2 1.9-3.2 3.6-3.2s3 1.2 3.6 3.2"/>',
    check:'<path d="M4.5 12.5l5 5 10-11"/>',
    lock:'<rect x="4.5" y="10" width="15" height="10.5" rx="3"/><path d="M8 10V7.6a4 4 0 018 0V10"/>',
    phone:'<rect x="5" y="2.8" width="14" height="18.4" rx="3"/><path d="M10.6 18.2h2.8"/>',
    shield:'<path d="M12 3.2l7 2.8v5.4c0 4.2-2.9 7.6-7 9.4-4.1-1.8-7-5.2-7-9.4V6z"/><path d="M9 12l2.2 2.2L15.4 10"/>',
    google:'<path fill="#4285F4" stroke="none" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path fill="#34A853" stroke="none" d="M12 22c2.7 0 4.9-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.9 5.9 0 01-5.6-4.1H3.1v2.6A10 10 0 0012 22z"/><path fill="#FBBC05" stroke="none" d="M6.4 14a6 6 0 010-3.8V7.6H3.1a10 10 0 000 8.9L6.4 14z"/><path fill="#EA4335" stroke="none" d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9A10 10 0 003.1 7.6L6.4 10A5.9 5.9 0 0112 5.9z"/>',
    apple:'<path fill="currentColor" stroke="none" d="M16.1 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.1 0-2.2-.9-2.2-3.4zM14.3 5.6c.6-.7 1-1.7.9-2.6-.9.1-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.5 1 .1 1.9-.5 2.5-1.2z"/>'
  };

  function svg(p, size){
    return '<svg width="' + (size||20) + '" height="' + (size||20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (V.stroke||1.6) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  function solid(p, size){
    return '<svg width="' + (size||20) + '" height="' + (size||20) + '" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  }

  var wrap = document.getElementById('sheet-wrap'), sheet = document.getElementById('sheet');
  function openSheet(html){ sheet.innerHTML = '<div class="grab"></div>' + html; wrap.classList.add('open'); wrap.setAttribute('aria-hidden','false'); }
  function closeSheet(){ wrap.classList.remove('open'); wrap.setAttribute('aria-hidden','true'); }
  wrap.addEventListener('click', function(e){ if(e.target.hasAttribute('data-close')) closeSheet(); });
  var toastEl;
  function toast(msg){
    if(!toastEl){ toastEl = document.createElement('div'); toastEl.className='toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function(){ toastEl.classList.remove('show'); }, 2300);
  }

  var ROUTES = ['splash','load1','load2','load3','home','type','type1','type2','type3','account','signup','otp','stage','login','forgot','done','chat','tab_home','tab_courses','tab_explore','tab_account'];
  function route(){ return location.hash.replace('#/','') || 'splash'; }
  /* replace مش push: المسار كله بياخد خطوة واحدة في الهيستوري، فالرجوع من المنصة
     ميرجعش على شاشة الكود ولا أي شاشة تانية من مسار الدخول */
  function go(r){
    var h = '#/' + r;
    if(history.replaceState){
      try{ history.replaceState(null, '', h); }catch(e){ location.hash = h; return; }
      render();
    } else location.hash = h;
  }
  var PLATFORM_URL = '../../index.html';
  function enterPlatform(){
    try{
      localStorage.setItem('khatwa.session', JSON.stringify({
        name: S.name, phone: S.phone, type: S.type, stage: S.stage, at: Date.now()
      }));
    }catch(e){}
    var q = ['from=auth'];
    if(S.type) q.push('t=' + encodeURIComponent(S.type));
    if(S.stage) q.push('s=' + encodeURIComponent(S.stage));
    /* الدخول على المنصة الأصلية نفسها */
    location.replace(PLATFORM_URL + '?' + q.join('&') + '#/home');
  }
  window.addEventListener('hashchange', render);
  var timers = [];
  function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

  var VIEW = {};

  function shell(inner){
    return '<div class="screen">' + inner + '</div>';
  }
  function brand(){
    return '<div class="brand"><img class="lock" src="../../assets/opt/logo-official-v2.png?v=2" alt="الخطوة أكاديمي"></div>';
  }
  function backBtn(to){
    return '<button class="back" data-go="' + to + '" aria-label="رجوع">' + svg(LINE.back, 18) + '</button>';
  }
  function steps(n){
    var pct = [40, 72, 100][n] || 40;
    return '<div class="pbar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="pnum">الخطوة ' + (n + 1) + ' من 3</div>';
  }
  function roleTabs(){
    var T = [['student','طالب'],['parent','ولي أمر'],['teacher','مدرس']];
    return '<div class="rtabs">' + T.map(function(t){
      return '<button class="rtab' + (S.type === t[0] ? ' on' : '') + '" data-act="type" data-v="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }

  var DOODLE = {
    cam:'<rect x="2.6" y="7.2" width="18.8" height="12.6" rx="3.2"/><path d="M8.6 7.2l1.5-2.6h3.8l1.5 2.6"/><circle cx="12" cy="13.4" r="3.3"/>',
    books:'<path d="M3.6 6.2h5.6a2.2 2.2 0 012.2 2.2v11.4a2.2 2.2 0 00-2.2-2.2H3.6z"/><path d="M20.4 6.2h-5.6a2.2 2.2 0 00-2.2 2.2v11.4a2.2 2.2 0 012.2-2.2h5.6z"/>',
    cap:'<path d="M2.4 9.1L12 4.4l9.6 4.7L12 13.8z"/><path d="M6.6 11.2v4.6c0 1.7 2.4 3 5.4 3s5.4-1.3 5.4-3v-4.6"/>',
    pen:'<path d="M4.2 19.8l1-4.4L16.4 4.2a2.1 2.1 0 013 3L8.2 18.6z"/><path d="M14.6 6.1l3.3 3.3"/>',
    chat:'<path d="M3.8 5.6h16.4v10.2H9.4l-5.6 4z"/>',
    bulb:'<path d="M9.2 18.2h5.6"/><path d="M10.2 21h3.6"/><path d="M12 3.2a6 6 0 00-3.4 10.9v2.1h6.8v-2.1A6 6 0 0012 3.2z"/>',
    play:'<circle cx="12" cy="12" r="8.4"/><path d="M10.4 8.4l5.8 3.6-5.8 3.6z"/>',
    star:'<path d="M12 3.4l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.8l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>'
  };
  /* 4 أيقونات بس: كتب فوق يمين، طاقية تحت شمال، قلم تحت يمين، وعلامة التشغيل فوق شمال */
  var DD = [
    ['play',   0.4,  1.6, 126,  -8],
    ['books', 66.5,  1.6, 126,   7],
    ['cap',    0.4, 82,   126,   5],
    ['pen',   66.5, 82.5, 126,  -7]
  ];
  function doodles(){
    return DD.map(function(d, i){
      return '<svg class="dd" style="left:' + d[1] + '%;top:' + d[2] + '%;width:' + d[3] + 'px;height:' + d[3] + 'px;transform:rotate(' + d[4] + 'deg);animation-delay:' + (i * 1.1).toFixed(1) + 's" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + DOODLE[d[0]] + '</svg>';
    }).join('');
  }
  VIEW.splash = function(){
    return '<div class="splash lds">' +
      '<div class="lds-bg">' + doodles() + '</div>' +
      '<div class="lds-in">' +
        '<img class="lds-logo" src="../../assets/opt/logo-official-v2.png?v=2" alt="الخطوة أكاديمي">' +
        '<span class="lds-bar"><i></i></span>' +
      '</div>' +
    '</div>';
  };
  VIEW.load1 = function(){ return VIEW.splash(); };
  VIEW.load2 = function(){ return VIEW.splash(); };
  VIEW.load3 = function(){ return VIEW.splash(); };

  VIEW.home = function(){
    return '<div class="splash s8">' +
      '<img class="wm" src="' + LOGO + '" alt="">' +
      '<span class="s8-sweep"></span>' +
      '<div class="s8-top"><img src="' + LOGO + '" alt=""><span>الخطوة أكاديمي</span></div>' +
      '<div class="s8-body">' +
        '<p class="s8-kicker">منصة تعليمية</p>' +
        '<h1>كل خطوة<br>بتصنع مستقبلك</h1>' +
      '</div>' +
      '<div class="s8-foot">' +
        '<button class="btn primary s8-cta" data-act="start">يلا نبدأ</button>' +
        '<p class="foot">عندك حساب؟ <button class="link" data-go="login">سجّل دخول</button></p>' +
      '</div>' +
    '</div>';
  };

  var TYPES = [['student','طالب','اتذاكر واتعلم واتقدم مع محاضرين فاهمين مستواك خطوة بخطوة.', LINE.user],
               ['parent','ولي أمر','تابع مستوى ابنك بوضوح: الحضور والدرجات والتقارير أول بأول.', LINE.parent],
               ['teacher','مدرس','انشر كورساتك، حدّد مواعيدك، وابني جمهورك على المنصة.', LINE.teacher]];
  var ROLES = [
    ['student', 'طالب', 'اتعلم واتقدّم مع مدرسين فاهمين', 'user'],
    ['parent',  'ولي أمر', 'تابع مستوى ابنك بوضوح', 'parent'],
    ['teacher', 'مدرس', 'انشر كورساتك واكسب من مجهودك', 'teacher']
  ];
  /* أفاتارات ملوّنة (وش + شعر + هدوم) جوه دايرة سماوي فاتح */
  function avatar(kind){
    var skin = '#f2c8a3', skin2 = '#e0b088', hairC = '#262a33', eye = '#262a33';
    var shoulders = function(c){
      return '<path d="M32 43.4c13 0 22 8.8 23.8 19.6.3 1.6-.9 3-2.5 3H10.7c-1.6 0-2.8-1.4-2.5-3C10 52.2 19 43.4 32 43.4z" fill="' + c + '"/>';
    };
    var neck = '<path d="M27.4 32.5h9.2v10c0 2.3-2 3.8-4.6 3.8s-4.6-1.5-4.6-3.8z" fill="' + skin2 + '"/>';
    var ears = '<circle cx="20" cy="27" r="2.2" fill="' + skin + '"/><circle cx="44" cy="27" r="2.2" fill="' + skin + '"/>';
    var head = '<circle cx="32" cy="26" r="11.9" fill="' + skin + '"/>';
    var hair = '<path d="M20.1 23.6a11.9 11.9 0 0 1 23.8 0z" fill="' + hairC + '"/>';
    var eyes = '<circle cx="27.4" cy="27.6" r="1.35" fill="' + eye + '"/><circle cx="36.6" cy="27.6" r="1.35" fill="' + eye + '"/>';
    var mouth = '<path d="M29.3 32.6q2.7 2 5.4 0" stroke="' + eye + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
    var body, extra = '';
    if(kind === 'parent'){
      body = shoulders('#1e3a60') +
        '<path d="M25.8 43.8 32 52.4l6.2-8.6-2.9-1.6L32 46.4l-3.3-4.2z" fill="#eef3fa"/>' +
        '<path d="M32 46.8l2.2 3.4-2.2 11.6-2.2-11.6z" fill="#2f6fd0"/>';
      extra = '<path d="M20.8 29.4c.8 6.2 5.4 9.9 11.2 9.9s10.4-3.7 11.2-9.9c-1.7 3.5-5.7 5.3-11.2 5.3s-9.5-1.8-11.2-5.3z" fill="' + hairC + '"/>';
    } else if(kind === 'teacher'){
      body = shoulders('#2f6fd0') +
        '<path d="M25.8 43.8 32 52.4l6.2-8.6-2.9-1.6L32 46.4l-3.3-4.2z" fill="#eef3fa"/>';
      extra = '<g stroke="' + hairC + '" stroke-width="1.5" fill="none" stroke-linecap="round">' +
        '<circle cx="27.4" cy="27.4" r="4.1"/><circle cx="36.6" cy="27.4" r="4.1"/>' +
        '<path d="M31.5 27.4h1M23.3 26.6l-2-1.2M40.7 26.6l2-1.2"/></g>';
    } else {
      body = shoulders('#3d7fd6') +
        '<path d="M26.4 43.8c1.4 2.4 3.1 3.8 5.6 3.8s4.2-1.4 5.6-3.8" stroke="#eef3fa" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#e9f1fb"/>' +
      body + neck + head + ears + hair + extra + eyes + mouth + '</svg>';
  }

  VIEW.type = function(){
    return '<div class="screen ty">' +
      '<div class="tbar ty-tb">' + backBtn('home') +
        '<div class="typo-brand"><img class="lock2" src="../../assets/opt/logo-official-v2.png?v=2" alt="الخطوة أكاديمي"></div>' +
      '</div>' +
      '<h2 class="ty-h ty-h1">أهلاً بيك! اختار طريقك معانا</h2>' +
      '<p class="ty-s">هنجهّز لك التجربة المناسبة</p>' +
      '<div class="ty-list">' + ROLES.map(function(c, k){
        var on = S.type === c[0];
        return '<button class="ty-c' + (on ? ' on' : '') + '" data-act="type" data-v="' + c[0] + '" style="animation-delay:' + (0.04 + k * 0.07).toFixed(2) + 's">' +
          '<span class="ty-av">' + avatar(c[0]) + '</span>' +
          '<span class="ty-tx"><b>' + c[1] + '</b><small>' + c[2] + '</small></span>' +
          '<span class="ty-r">' + svg(LINE.check, 19) + '</span>' +
        '</button>';
      }).join('') + '</div>' +
      '<button class="btn primary ty-cta" data-act="typeNext">تسجيل الدخول</button>' +
      '<p class="foot ty-foot">معنديش حساب، <button class="link" data-go="signup">أنشئ حساب</button></p>' +
      '<button class="demo" data-act="demo">دخول تجريبي</button>' +
      '<div class="ty-grow"></div>' +
    '</div>';
  };

  function tIdx(){ var i = 0; TYPES.forEach(function(c, k){ if(c[0] === S.type) i = k; }); return i; }
  function tbar8(){
    return '<div class="tbar">' + backBtn('home') +
      '<div class="typo-brand"><img class="lock2" src="../../assets/opt/logo-official-v2.png?v=2" alt="الخطوة أكاديمي"></div></div>';
  }
  var BUST = '<circle cx="40" cy="26" r="16"/><path d="M40 44c-20 0-32 16-32 44v42h64v-42c0-28-12-44-32-44z"/>';
  var SIL = {
    student: BUST + '<rect x="55" y="62" width="19" height="30" rx="9"/>' +
             '<path d="M53 52c3 8 3 16 3 24" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>',
    parent: '<g transform="translate(20,0) scale(.82)">' + BUST + '</g>' +
            '<g transform="translate(-2,52) scale(.56)">' + BUST + '</g>',
    teacher: BUST + '<rect x="0" y="48" width="30" height="40" rx="5"/>' +
             '<path d="M30 64l12 5" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>'
  };
  VIEW.type1 = function(){
    var i = tIdx(), cur = TYPES[i];
    return shell(
      tbar8() +
      '<h2 class="tv1-h">مين انت؟</h2>' +
      '<p class="tv1-s">اختار وهنظبط تجربتك على مقاسك.</p>' +
      '<div class="seg">' + TYPES.map(function(c){
        return '<button class="' + (c[0] === S.type ? 'on' : '') + '" data-act="type" data-v="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="prev">' +
        '<span class="prev-ic">' + svg(cur[3], 52) + '</span>' +
        '<b class="prev-t">' + cur[1] + '</b>' +
        '<p class="prev-d">' + cur[2] + '</p>' +
      '</div>' +
      '<button class="btn primary" data-act="typeNext">كمّل</button>'
    );
  };
  VIEW.type2 = function(){
    var i = tIdx(), cur = TYPES[i];
    return shell(
      tbar8() +
      '<h2 class="tv1-h">مين انت؟</h2>' +
      '<p class="tv1-s">دوس على اللي يشبهك.</p>' +
      '<div class="scene">' +
      '<div class="figs">' + TYPES.map(function(c){
        return '<button class="fig' + (c[0] === S.type ? ' on' : '') + '" data-act="type" data-v="' + c[0] + '">' +
          '<svg width="74" height="118" viewBox="0 0 80 132" fill="currentColor" aria-hidden="true">' + SIL[c[0]] + '</svg>' +
          '<b>' + c[1] + '</b></button>';
      }).join('') + '</div>' +
      '<p class="fig-d">' + cur[2] + '</p>' +
      '</div>' +
      '<button class="btn primary" data-act="typeNext">كمّل</button>'
    );
  };
  VIEW.type3 = function(){
    return '<div class="screen tv3">' +
      '<div class="tv3-bg">' + VIEW.home() + '</div>' +
      '<span class="tv3-scrim"></span>' +
      '<div class="sheet8">' +
        '<span class="grab"></span>' +
        '<h3>مين انت؟</h3>' +
        '<p>اختار وهنكمّل على طول.</p>' +
        TYPES.map(function(c){
          return '<button class="srow" data-act="typeGo" data-v="' + c[0] + '">' +
            '<i>' + svg(c[3], 22) + '</i><span>' + c[1] + '</span>' +
            '<em>' + svg(LINE.back, 18) + '</em></button>';
        }).join('') +
      '</div>' +
    '</div>';
  };

  VIEW.signup = function(){
    return '<div class="screen su">' +
      backBtn('account') + steps(0) +
      '<h2 class="title">إنشاء حساب</h2>' +
      '<p class="sub">دقيقة واحدة وتكون جاهز تبدأ أول خطوة.</p>' +
      roleTabs() +
      '<div class="field"><label class="lbl">الاسم بالكامل</label>' +
        '<div class="inp" id="f-name">' + svg(LINE.user, 17) + '<input id="name" type="text" placeholder="اسمك زي ما هو في المدرسة" value="' + S.name + '"></div>' +
        '<div class="hint" id="h-name">اكتب اسمك (3 حروف على الأقل)</div></div>' +
      '<div class="field"><label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-phone2"><span class="pre">+20</span>' + svg(LINE.phone, 17) + '<input id="phone2" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '"></div>' +
        '<div class="hint" id="h-phone2">اكتب رقم موبايل مصري صحيح (11 رقم)</div></div>' +
      '<div class="field"><label class="lbl">كلمة السر</label>' +
        '<div class="inp" id="f-pass2">' + svg(LINE.lock, 17) + '<input id="pass2" type="password" placeholder="6 حروف على الأقل" value="' + S.pass + '">' +
        '<button class="eye" data-act="togglePass" data-v="pass2" aria-label="إظهار كلمة السر">' + svg(LINE.eye, 16) + '</button></div></div>' +
      '<div class="field"><label class="lbl">تأكيد كلمة السر</label>' +
        '<div class="inp" id="f-pass3">' + svg(LINE.check, 17) + '<input id="pass3" type="password" placeholder="اكتبها تاني" value="' + S.pass2 + '">' +
        '<button class="eye" data-act="togglePass" data-v="pass3" aria-label="إظهار كلمة السر">' + svg(LINE.eye, 16) + '</button></div></div>' +
      '<div class="reqs" id="reqs">' +
        '<span class="rq" id="rq-len"><i>' + svg(LINE.check, 10) + '</i>6 حروف على الأقل</span>' +
        '<span class="rq" id="rq-num"><i>' + svg(LINE.check, 10) + '</i>فيها رقم</span>' +
        '<span class="rq" id="rq-mix"><i>' + svg(LINE.check, 10) + '</i>حرف كبير ورمز</span>' +
        '<span class="rq" id="rq-match"><i>' + svg(LINE.check, 10) + '</i>كلمتا السر متطابقتين</span>' +
      '</div>' +
      '<div class="check' + (S.terms ? ' on' : '') + '" id="terms" data-act="toggleTerms"><span class="box">' + svg(LINE.check, 12) + '</span><span>أوافق على <b>الشروط والأحكام</b> و<b>سياسة الخصوصية</b>.</span></div>' +
      '<div class="su-bot">' +
        '<button class="btn primary" data-act="signup">التالي</button>' +
        '<p class="foot">عندك حساب بالفعل؟ <button class="link" data-go="login">سجّل الدخول</button></p>' +
      '</div>' +
    '</div>';
  };

  VIEW.account = function(){
    return '<div class="screen fk-scr">' +
      backBtn('type') +
      '<h2 class="title">عندك حساب؟</h2>' +
      '<p class="sub">اختار خطوتك وهنكمّل معاك.</p>' +
      '<div class="fk">' +
        '<svg class="fk-svg" viewBox="0 0 360 560" preserveAspectRatio="none" fill="none" aria-hidden="true">' +
          '<path class="fk-stem" d="M180 560V300" stroke="#c6d8f0" stroke-width="3" stroke-linecap="round"/>' +
          '<path class="fk-br" d="M120 196C158 222 168 272 180 300" stroke="#c6d8f0" stroke-width="3" stroke-linecap="round"/>' +
          '<path class="fk-br fk-br2" d="M240 196C202 222 192 272 180 300" stroke="#c6d8f0" stroke-width="3" stroke-linecap="round"/>' +
          '<circle class="fk-dot" cx="180" cy="300" r="6" fill="#0a5cb8"/>' +
        '</svg>' +
        '<button class="fk-btn fk-l" data-act="pick" data-v="login">' +
          '<span class="fk-node">' + svg(LINE.user, 30) + '</span>' +
          '<span class="fk-t"><b>عندي حساب</b><small>ادخل بموبايلك</small></span>' +
        '</button>' +
        '<button class="fk-btn fk-r" data-act="pick" data-v="signup">' +
          '<span class="fk-node">' + svg('<path d="M12 5v14M5 12h14"/>', 30) + '</span>' +
          '<span class="fk-t"><b>حساب جديد</b><small>ابدأ في دقيقة</small></span>' +
        '</button>' +
      '</div>' +
    '</div>';
  };

  VIEW.login = function(){
    return shell(
      backBtn('account') +
      '<div class="head">' + brand() + '</div>' +
      '<h2 class="title">نوّرت من تاني</h2>' +
      '<p class="sub">ادخل بحسابك وكمّل من حيث وقفت.</p>' +
      roleTabs() +
      '<div class="field"><label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-phone"><span class="pre">+20</span>' + svg(LINE.phone, 17) + '<input id="phone" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '"></div>' +
        '<div class="hint" id="h-phone">اكتب رقم موبايل مصري صحيح (11 رقم)</div></div>' +
      '<div class="field"><label class="lbl">كلمة السر</label>' +
        '<div class="inp" id="f-pass">' + svg(LINE.lock, 17) + '<input id="pass" type="password" placeholder="كلمة السر" value="' + S.pass + '">' +
        '<button class="eye" data-act="togglePass" data-v="pass" aria-label="إظهار كلمة السر">' + svg(LINE.eye, 16) + '</button></div>' +
        '<div class="hint" id="h-pass">كلمة السر مطلوبة</div></div>' +
      '<div class="reqs" id="reqs">' +
        '<span class="rq" id="rq-len"><i>' + svg(LINE.check, 10) + '</i>6 حروف على الأقل</span>' +
        '<span class="rq" id="rq-num"><i>' + svg(LINE.check, 10) + '</i>فيها رقم</span>' +
        '<span class="rq" id="rq-mix"><i>' + svg(LINE.check, 10) + '</i>حرف كبير ورمز</span>' +
      '</div>' +
      '<div class="row-end"><button class="link" data-act="forgot">نسيت كلمة السر؟</button></div>' +
      '<button class="btn primary" data-act="login">سجّل الدخول</button>' +
      '<div class="or"><i></i><span>أو</span><i></i></div>' +
      '<div class="socials">' +
        '<button class="btn social google" data-act="social" data-v="جوجل">' + solid(LINE.google, 18) + '<span>جوجل</span></button>' +
        '<button class="btn social apple" data-act="social" data-v="أبل">' + solid(LINE.apple, 18) + '<span>أبل</span></button>' +
      '</div>' +
      '<p class="foot">معندكش حساب؟ <button class="link" data-go="signup">إنشاء حساب جديد</button></p>'
    );
  };

  function otpBoxes(){
    return '<div class="otp" id="otp">' + [0,1,2,3].map(function(i){
      return '<input id="o' + i + '" type="tel" inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="رقم ' + (i+1) + '">';
    }).join('') + '</div>';
  }
  function digits(v){ return String(v||'').replace(/\D/g,''); }
  function maskedPhone(){
    var d = digits(S.phone || '');
    if(d.length < 11) return '\u2066+20 1XX XXX XXXX\u2069';
    return '\u2066+20 ' + d.slice(1,4) + ' ' + d.slice(4,7) + ' ' + d.slice(7,11) + '\u2069';
  }
  function startCountdown(){
    var left = 45, el = document.getElementById('rt');
    if(!el) return;
    (function tick(){
      if(!document.getElementById('rt')) return;
      el.textContent = left > 0 ? '0:' + (left < 10 ? '0' + left : left) : 'دلوقتي';
      if(left <= 0) return;
      left--; timers.push(setTimeout(tick, 1000));
    })();
  }

  VIEW.otp = function(){
    return shell(
      backBtn(S.flow === 'reset' ? 'forgot' : (S.flow === 'login' ? 'login' : 'signup')) + steps(1) +
      '<h2 class="title">كود التحقق</h2>' +
      '<p class="sub">بعتنالك 4 أرقام على <b>' + maskedPhone() + '</b>. اكتبهم عشان نتأكد إن الرقم بتاعك.</p>' +
      otpBoxes() +
      '<div class="row-end"><button class="link" data-act="resend">مبعتش؟ ابعت تاني <span id="rt" class="cd">0:45</span></button></div>' +
      '<button class="btn primary" data-act="verifyOtp">تأكيد الكود</button>' +
      '<p class="foot">الرقم غلط؟ <button class="link" data-go="' + (S.flow === 'reset' ? 'forgot' : (S.flow === 'login' ? 'login' : 'signup')) + '">عدّل رقمك</button></p>'
    );
  };

  var STG2 = [
    ['إعدادي','1 · 2 · 3 إعدادي',['أولى إعدادي','تانية إعدادي','تالتة إعدادي']],
    ['ثانوي','1 · 2 · 3 ثانوي',['أولى ثانوي','تانية ثانوي','تالتة ثانوي']],
    ['طالب جامعي','كليات ومعاهد عليا',null],
    ['أزهري','الثانوية الأزهرية',null],
    ['طالب دبلومات','دبلوم فني وصحي',null],
    ['معادلة مع د. أحمد الشيخ','معادلة دبلوم / معهد',['معادلة دبلوم','معادلة معهد']],
    ['طالب تابع لأكاديمية الخطوة','5 أقسام',['طالب تمريض','طالب مساحة وخرائط','إدارة الأعمال ونظم المعلومات','قضايا جوية','تبريد وتكييف']]
  ];
  function stageCur(){
    for(var i = 0; i < STG2.length; i++){ if(STG2[i][0] === S.stage) return STG2[i]; }
    return null;
  }
  function paintStage(){
    var wrap = document.getElementById('subwrap'); if(!wrap) return;
    var cur = stageCur(), subs = cur && cur[2];
    wrap.innerHTML = subs
      ? '<div class="subq"><b>اختار ' + cur[0] + '</b>' +
          '<button class="sback" data-act="stageBack">رجوع</button></div>' +
        '<div class="subgrid">' + subs.map(function(s){
          return '<button class="subb' + (S.stageSub === s ? ' on' : '') + '" data-act="stageSub" data-v="' + s + '">' + s + '</button>';
        }).join('') + '</div>'
      : '';
    var cta = document.getElementById('stageCta');
    if(cta) cta.disabled = !(S.stage && (!subs || S.stageSub));
    var g = document.querySelector('.stages');
    if(g) Array.prototype.forEach.call(g.children, function(b){
      b.classList.toggle('on', b.getAttribute('data-v') === S.stage);
    });
  }
  VIEW.stage = function(){
    return shell(
      backBtn('otp') + steps(2) +
      '<h2 class="title">مرحلتك الدراسية</h2>' +
      '<p class="sub">على أساسها بنعرضلك الكورسات والمحاضرين المناسبين ليك.</p>' +
      '<div class="stages grid">' + STG2.map(function(s){
        return '<button class="stg' + (S.stage === s[0] ? ' on' : '') + '" data-act="stage" data-v="' + s[0] + '"><b>' + s[0] + '</b><small>' + s[1] + '</small></button>';
      }).join('') + '</div>' +
      '<div id="subwrap"></div>' +
      '<button class="btn primary" id="stageCta" data-act="stageNext"' + (S.stage && (!stageCur() || !stageCur()[2] || S.stageSub) ? '' : ' disabled') + '>يلا نبدأ</button>'
    );
  };

  VIEW.forgot = function(){
    return shell(
      backBtn('login') +
      '<h2 class="title">نسيت كلمة السر؟</h2>' +
      '<p class="sub">اكتب رقم موبايلك وهنبعتلك كود ترجّع بيه حسابك — من غير ما تعمل حساب جديد.</p>' +
      '<div class="field"><label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-fp"><span class="pre">+20</span>' + svg(LINE.phone, 17) + '<input id="fp" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '"></div>' +
        '<div class="hint" id="h-fp">اكتب رقم موبايل مصري صحيح (11 رقم)</div></div>' +
      '<button class="btn primary" data-act="sendReset">ابعت الكود</button>' +
      '<p class="foot">فاكرها؟ <button class="link" data-go="login">سجّل الدخول</button></p>'
    );
  };

  VIEW.done = function(){
    return shell(
      '<div class="done">' +
        '<div class="done-ic">' + svg(LINE.check, 42) + '</div>' +
        '<h2 class="title">أهلاً بيك يا ' + (S.name || 'صاحبنا').split(' ')[0] + '</h2>' +
        '<p class="sub">حسابك جاهز' + (S.stage ? ' على ' + S.stage : '') + '. أول خطوة بتبتدي بدرس واحد.</p>' +
        '<button class="btn primary" data-act="finish">ادخل على المنصة</button>' +
        '<p class="foot">تقدر تعدّل بياناتك في أي وقت من «حسابي».</p>' +
      '</div>'
    );
  };


  /* ---- smart fields: floating labels + live validity + strength ---- */
  function decorate(){
    Array.prototype.forEach.call(document.querySelectorAll('.field'), function(f){
      var lbl = f.querySelector('.lbl'), el = f.querySelector('.inp');
      if(el && lbl && !el.querySelector('.flbl')){
        var s = document.createElement('span'); s.className='flbl'; s.textContent = lbl.textContent; el.appendChild(s);
      }
      if(el && !el.querySelector('.ok')){
        var k = document.createElement('span'); k.className='ok'; k.innerHTML = svg(LINE.check, 12); el.appendChild(k);
      }
      if(el) el.classList.toggle('haspre', !!el.querySelector('.pre'));
      var inp = el && el.querySelector('input');
      if(el) checkField(el);
    });
  }
  function checkField(el){
    var inp = el.querySelector('input'); if(!inp) return;
    var id = inp.id, v = inp.value, ok = false;
    el.classList.toggle('has', !!v);
    if(id === 'name') ok = v.trim().length >= 3;
    else if(/^(phone|phone2|fp)$/.test(id)) ok = validPhone(v);
    else if(/^(pass|pass2)$/.test(id)) ok = v.length >= 6;
    else if(id === 'pass3'){ var p1 = document.getElementById('pass2'); ok = !!v && !!p1 && v === p1.value; }
    el.classList.toggle('good', ok);
    paintReqs();
  }

  /* ---- المساعد الذكي: بار سفلي + شاشة شات ---- */
  var AI_ICON = '<path d="M12 3.6l1.85 4.5 4.5 1.85-4.5 1.85L12 16.3l-1.85-4.5L5.65 9.95l4.5-1.85z"/><path d="M17.9 15.3l.85 2.05 2.05.85-2.05.85-.85 2.05-.85-2.05-2.05-.85 2.05-.85z"/>';
  var BARI = [
    ['home','الرئيسية','<path d="M4 10.6 12 4.2l8 6.4V20a1 1 0 0 1-1 1h-4.2v-6H9.2v6H5a1 1 0 0 1-1-1z"/>'],
    ['courses','كورساتي','<rect x="3.2" y="6.4" width="12.6" height="11.2" rx="3"/><path d="M15.8 10.8l4.6-2.7v7.8l-4.6-2.7z"/>'],
    ['explore','استكشف','<circle cx="9" cy="8.4" r="3.1"/><path d="M3.4 19c.8-2.9 2.9-4.5 5.6-4.5s4.8 1.6 5.6 4.5"/><circle cx="17.4" cy="9.6" r="2.3"/><path d="M16.6 14.7c2.2.2 3.7 1.6 4.2 4.1"/>'],
    ['account','حسابي','<circle cx="12" cy="8.2" r="3.5"/><path d="M5.2 19.4c1.2-3.1 3.8-4.8 6.8-4.8s5.6 1.7 6.8 4.8"/>']
  ];
  function barItem(it, active){
    return '<button class="bar-i' + (active === it[0] ? ' on' : '') + '" data-go="tab_' + it[0] + '">' +
      svg(it[2], 21) + '<span>' + it[1] + '</span></button>';
  }
  function BAR(active){
    var h = BARI.slice(0, 2).map(function(it){ return barItem(it, active); }).join('');
    h += '<button class="bar-ai' + (active === 'ai' ? ' on' : '') + '" data-go="chat" aria-label="مساعد خطوة">' + svg(AI_ICON, 23) + '</button>';
    h += BARI.slice(2).map(function(it){ return barItem(it, active); }).join('');
    return '<nav class="bar">' + h + '</nav>';
  }

  var CH = [{a:1, t:'أهلاً بيك يا زياد\nأنا مساعد خطوة. أقدر أشرحلك أي درس، أرشّحلك كورس على مستواك، أو أجاوبك على أي سؤال عن المنصة.'}];
  var CHIPS = ['اشرحلي درس بطريقة سهلة','رشّحلي كورس على مستواي','إيه نظام النقاط؟'];
  var REPLIES = {
    'اشرحلي درس بطريقة سهلة':'تمام. اكتبلي اسم الدرس أو المادة، وأنا هقسّمه لك 3 أجزاء قصيرة، ومع كل جزء مثال من الواقع، وفي الآخر 3 أسئلة أتأكد إنك فهمت.',
    'رشّحلي كورس على مستواي':'على أساس مرحلتك، أرشّحلك «تأسيس الرياضيات» و«الإنجليزي — محادثة». الاتنين بيبدأوا من الصفر، ومع كل حصة ملف PDF وواجب قصير. تحب أفتحلك واحد فيهم؟',
    'إيه نظام النقاط؟':'كل فيديو تخلّصه = +2 نقطة، وكل 15 دقيقة على المنصة = +1 نقطة، و365 نقطة = كورس مجاني. رصيدك وتاريخ نقاطك في صفحة «حسابي».'
  };
  function chList(){
    var h = CH.map(function(m){ return '<div class="msg ' + (m.a ? 'a' : 'u') + '">' + m.t + '</div>'; }).join('');
    if(S.chips) h += '<div class="chips">' + CHIPS.map(function(c){
      return '<button class="chip" data-act="chatChip" data-v="' + c + '">' + c + '</button>'; }).join('') + '</div>';
    return h;
  }
  function chScroll(){ var b = document.getElementById('chbody'); if(b) b.scrollTop = b.scrollHeight; }
  function pushMsg(a, text){
    S.chips = false;
    CH.push({a: !!a, t: text});
    var b = document.getElementById('chbody'); if(!b) return;
    b.innerHTML = chList() + '<div class="typing"><i></i><i></i><i></i></div>';
    chScroll();
  }
  function replyFor(v){
    var r = REPLIES[v] || 'وصلني سؤالك. أقدر أساعدك في الكورسات والاشتراك والنقاط، أو أشرحلك أي درس خطوة بخطوة — قوللي أكتر عن اللي محتاجه.';
    setTimeout(function(){
      var b = document.getElementById('chbody'); if(!b) return;
      CH.push({a:true, t:r});
      b.innerHTML = chList();
      chScroll();
    }, 950);
  }

  function tbh(title){
    return '<div class="tb-hd"><div class="tb-br"><img src="../../assets/opt/logo-mark.png" alt=""><span>الخطوة أكاديمي</span></div></div>' +
      (title ? '<h1 class="tb-ttl">' + title + '</h1>' : '');
  }
  var COURSES = [
    ['الفيزياء — الحركة في اتجاه واحد','د. أحمد الشريف',62,'4 من 8 حصص'],
    ['الرياضيات — التأسيس','د. محمد أبو العينين',34,'3 من 9 حصص'],
    ['الإنجليزي — محادثة','د. منى السيد',88,'7 من 8 حصص']
  ];
  function courseCard(c){
    return '<div class="tb-card"><div class="tb-th"><span>' + c[0].split('—')[0].trim() + '</span></div>' +
      '<div class="tb-cc"><b>' + c[0] + '</b><small>' + c[1] + '</small>' +
      '<div class="tb-prog"><i style="width:' + c[2] + '%"></i></div>' +
      '<span class="tb-meta">' + c[3] + ' · ' + c[2] + '%</span></div></div>';
  }
  VIEW.tab_home = function(){
    return '<div class="screen tb">' +
      '<div class="tb-body">' + tbh('') +
        '<div class="tb-hi"><b>أهلًا يا زياد</b><h1>كمّل خطوتك <em>النهاردة</em>.</h1></div>' +
        '<div class="tb-hero"><small>تابع من حيث وقفت</small><b>الفيزياء — الحركة في اتجاه واحد</b>' +
          '<div class="tb-prog"><i style="width:62%"></i></div>' +
          '<div class="tb-hrow"><span>62% · الحصة 4 من 8</span><button class="tb-play" data-act="soon">كمّل</button></div></div>' +
        '<div class="tb-sec"><b>كورساتك</b><button class="tb-more" data-go="tab_courses">الكل</button></div>' +
        courseCard(COURSES[0]) + courseCard(COURSES[1]) +
      '</div>' + BAR('home') + '</div>';
  };
  VIEW.tab_courses = function(){
    return '<div class="screen tb">' +
      '<div class="tb-body">' + tbh('كورساتي') +
        '<div class="tb-chips"><button class="on">الكل</button><button>قيد التقدم</button><button>مكتمل</button></div>' +
        COURSES.map(courseCard).join('') +
      '</div>' + BAR('courses') + '</div>';
  };
  VIEW.tab_explore = function(){
    var cats = [['رياضيات','24 كورس'],['فيزياء','18 كورس'],['إنجليزي','16 كورس'],['برمجة','12 كورس']];
    return '<div class="screen tb">' +
      '<div class="tb-body">' + tbh('استكشف') +
        '<div class="tb-search">' + svg('<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 20 20"/>', 17) + '<span>دوّر على كورس أو مدرس…</span></div>' +
        '<div class="tb-grid">' + cats.map(function(c){
          return '<button class="tb-tile" data-act="soon"><b>' + c[0] + '</b><small>' + c[1] + '</small></button>'; }).join('') + '</div>' +
      '</div>' + BAR('explore') + '</div>';
  };
  VIEW.tab_account = function(){
    var rows = [['نقاطي','365 نقطة = كورس مجاني'],['كورساتي','3 كورسات'],['الإشعارات','2 جديد'],['المساعدة والدعم','']];
    return '<div class="screen tb">' +
      '<div class="tb-body">' + tbh('حسابي') +
        '<div class="tb-prof"><span class="tb-av">ز</span><div class="tb-pi"><b>زياد الشيّخ</b>' +
          '<small>' + (S.type === 'parent' ? 'ولي أمر' : S.type === 'teacher' ? 'مدرس' : 'طالب') + ' — الصف الثالث الإعدادي</small></div>' +
          '<span class="tb-pts">140 نقطة</span></div>' +
        '<div class="tb-list">' + rows.map(function(r){
          return '<button class="tb-row" data-act="soon"><b>' + r[0] + '</b><small>' + r[1] + '</small>' + svg('<path d="M9 6l6 6-6 6"/>', 16) + '</button>'; }).join('') + '</div>' +
        '<button class="tb-out" data-go="splash">تسجيل الخروج</button>' +
      '</div>' + BAR('account') + '</div>';
  };

  VIEW.chat = function(){
    return '<div class="screen ch">' +
      '<div class="ch-hd">' + backBtn(S.tab || 'tab_home') +
        '<span class="ch-av"><img src="../../assets/opt/logo-circle.png" alt=""></span>' +
        '<div class="ch-id"><b>مساعد خطوة<span class="ch-live"><i></i>متصل الآن</span></b>' +
          '<small>مساعدك الذكي — بيفهم مصري</small></div>' +
      '</div>' +
      '<div class="ch-body" id="chbody">' + chList() + '</div>' +
      '<div class="ch-in">' +
        '<input id="chText" class="ch-fld" placeholder="اكتب رسالتك…" autocomplete="off">' +
        '<button class="ch-send" data-act="chatSend" aria-label="إرسال">' + svg('<path d="M20.4 3.6 3.2 10.4l6.6 2.3 2.3 6.6z"/><path d="M20.4 3.6 9.8 12.7"/>', 19) + '</button>' +
      '</div>' +
      BAR('ai') +
    '</div>';
  };

  var NO_ENTER = false;
  var ghostTimer = 0;
  function crossFade(){
    var old = app.querySelector('.screen');
    if(!old || old.classList.contains('splash')) return;
    var g = old.cloneNode(true);
    g.className = old.className + ' scr-out';
    g.style.position = 'fixed';
    g.style.top = '0'; g.style.left = '0'; g.style.right = '0'; g.style.bottom = '0';
    g.style.zIndex = '60'; g.style.pointerEvents = 'none'; g.style.overflow = 'hidden';
    document.body.appendChild(g);
    clearTimeout(ghostTimer);
    ghostTimer = setTimeout(function(){ if(g.parentNode) g.parentNode.removeChild(g); }, 260);
  }
  function render(){
    clearTimers();
    var r = route();
    if(ROUTES.indexOf(r) < 0) r = 'splash';
    if(!NO_ENTER) crossFade();
    if(r.indexOf('tab_') === 0) S.tab = r;
    app.innerHTML = VIEW[r]();
    document.body.setAttribute('data-screen', r);
    if(NO_ENTER){
      var ns = document.querySelector('.screen');
      if(ns) ns.style.animation = 'none';
      NO_ENTER = false;
    }
    if(r === 'splash'){ timers.push(setTimeout(splashOut, 2700)); }
    decorate();
    if(r === 'otp'){
      startCountdown();
      var first = document.getElementById('o0');
      if(first) setTimeout(function(){ try{ first.focus(); }catch(e){} }, 150);
    }
  }

  function whiteReveal(from, to){
    var r = from.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var dx = Math.max(cx, window.innerWidth - cx), dy = Math.max(cy, window.innerHeight - cy);
    var R = Math.ceil(Math.sqrt(dx * dx + dy * dy)) + 12;
    var d = document.createElement('div');
    d.className = 'reveal';
    d.style.width = (R * 2) + 'px';
    d.style.height = (R * 2) + 'px';
    d.style.left = (cx - R) + 'px';
    d.style.top = (cy - R) + 'px';
    var s0 = Math.max(0.0001, (r.height / 2) / R);
    d.style.transform = 'translateZ(0) scale(' + s0.toFixed(5) + ')';
    document.body.classList.add('reveal-on');
    document.body.appendChild(d);
    void d.offsetWidth;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      d.style.transform = 'translateZ(0) scale(1)';
    }); });
    timers.push(setTimeout(function(){
      NO_ENTER = true;
      go(to);
      requestAnimationFrame(function(){ requestAnimationFrame(function(){
        d.style.transition = 'opacity .16s linear';
        d.style.opacity = '0';
        setTimeout(function(){
          if(d.parentNode) d.parentNode.removeChild(d);
          document.body.classList.remove('reveal-on');
        }, 200);
      }); });
    }, 680));
  }

  function splashOut(){
    var sp = document.querySelector('.splash.lds');
    NO_ENTER = true;
    go('home');
    var home = document.querySelector('#app .splash.s8');
    if(!sp || !home) return;
    /* السبليش يفضل تحت والهوم الكحلي يطلع فوقه من تحت — مفيش fade للشاشة كلها */
    app.insertBefore(sp, home);
    void sp.offsetWidth;
    home.style.animation = 'none';
    void home.offsetWidth;
    home.style.animation = 'ldsRise .8s cubic-bezier(.33,0,.15,1) both';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      sp.classList.add('lds-out');
    }); });
    setTimeout(function(){ if(sp.parentNode) sp.parentNode.removeChild(sp); }, 900);
  }

  function paintType(){
    var w = document.getElementById('ty-w'); if(!w) return;
    var i = tIdx(), cur = TYPES[i];
    w.style.opacity = 0;
    var d = document.getElementById('ty-d'); if(d) d.style.opacity = 0;
    var ic = document.getElementById('ty-ic'); if(ic) ic.style.opacity = 0;
    setTimeout(function(){
      var w2 = document.getElementById('ty-w'); if(w2){ w2.textContent = cur[1]; w2.style.opacity = 1; }
      var d2 = document.getElementById('ty-d'); if(d2){ d2.textContent = cur[2]; d2.style.opacity = 1; }
      var i2 = document.getElementById('ty-ic'); if(i2){ i2.innerHTML = svg(cur[3], 26); i2.style.opacity = 1; }
      var dots = document.getElementById('ty-dots');
      if(dots) Array.prototype.forEach.call(dots.children, function(b, k){ b.classList.toggle('on', k === i); });
    }, 120);
  }

  function paintReqs(){
    var p = document.getElementById('pass') || document.getElementById('pass2');
    var v = p ? (p.value || '') : '';
    var st = {
      len: v.length >= 6,
      num: /[0-9]/.test(v),
      mix: /[A-Z]/.test(v) && /[^A-Za-z0-9]/.test(v)
    };
    ['len','num','mix'].forEach(function(k){
      var el = document.getElementById('rq-' + k);
      if(el) el.classList.toggle('on', !!st[k]);
    });
    var m = document.getElementById('rq-match');
    if(m){
      var c = document.getElementById('pass3');
      var ok = !!c && c.value.length > 0 && c.value === v;
      m.classList.toggle('on', ok);
    }
  }

  function mark(id, bad){ var el = document.getElementById(id); if(el) el.classList.toggle('bad', !!bad); }
  function hint(id, show){ var el = document.getElementById(id); if(el) el.classList.toggle('show', !!show); }
  function validPhone(v){
    var d = digits(v);
    if(d.length === 11 && d.charAt(0) === '0') return true;
    if(d.length === 10 && d.charAt(0) === '1') return true;
    if(d.length === 12 && d.indexOf('20') === 0 && d.charAt(2) === '1') return true;
    return false;
  }

  var ACT = {
    soon: function(){ toast('قريب جدًا — الشاشة دي بتتبني'); },
    chatSend: function(){
      var el = document.getElementById('chText'); if(!el) return;
      var v = (el.value || '').trim(); if(!v) return;
      el.value = '';
      pushMsg(false, v); replyFor(v);
    },
    chatChip: function(v){ pushMsg(false, v); replyFor(v); },
    barTab: function(){ toast('التنقل الحقيقي جوه المنصة — دي معاينة للبار'); },
    togglePass: function(v){
      var inp = document.getElementById(v); if(!inp) return;
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      var btn = document.querySelector('.eye[data-v="' + v + '"]');
      if(btn){ btn.classList.toggle('on', show); btn.innerHTML = svg(show ? LINE.eyeOff : LINE.eye, 16); }
    },
    toggleTerms: function(){
      S.terms = !S.terms;
      var el = document.getElementById('terms'); if(el) el.classList.toggle('on', S.terms);
    },
    social: function(v){ toast('الدخول بحساب ' + v + ' هيتفعّل مع النسخة النهائية'); },
    forgot: function(){ S.flow = 'reset'; go('forgot'); },
    sendReset: function(){
      var v = document.getElementById('fp');
      if(!v || !validPhone(v.value)){ mark('f-fp', true); hint('h-fp', true); toast('اكتب رقم موبايل صحيح الأول'); return; }
      S.phone = v.value; S.flow = 'reset'; go('otp');
    },
    resend: function(){ toast('بعتنالك كود جديد على ' + maskedPhone()); startCountdown(); },
    verifyOtp: function(){
      var code = '';
      for(var i=0;i<4;i++){ var el = document.getElementById('o'+i); code += (el && el.value) || ''; }
      if(code.length !== 4){ toast('اكتب الـ4 أرقام'); return; }
      S.code = code;
      if(S.flow === 'reset'){ toast('الكود صح — تقدر تحط كلمة سر جديدة'); go('login'); return; }
      go('stage');
    },
    login: function(){
      var ph = document.getElementById('phone'), ps = document.getElementById('pass');
      var okP = validPhone(ph.value), okS = ps.value.length >= 6;
      mark('f-phone', !okP); hint('h-phone', !okP);
      mark('f-pass', !okS); hint('h-pass', !okS);
      if(!okP || !okS){ toast('راجع البيانات اللي فوق'); return; }
      S.phone = ph.value; S.pass = ps.value;
      S.flow = 'login'; go('otp');
    },
    signup: function(){
      var n = document.getElementById('name'), ph = document.getElementById('phone2'),
          p1 = document.getElementById('pass2'), p2 = document.getElementById('pass3');
      var okN = n.value.trim().length >= 3, okP = validPhone(ph.value);
      var okPass = p1.value.length >= 6;
      var okMatch = !!p1.value && p1.value === p2.value;
      mark('f-name', !okN); hint('h-name', !okN);
      mark('f-phone2', !okP); hint('h-phone2', !okP);
      mark('f-pass2', !okPass); hint('h-pass2', !okPass);
      mark('f-pass3', !okMatch); hint('h-pass3', !okMatch && !!p2.value);
      if(!okN || !okP || !okPass || !okMatch){ toast('كمّل البيانات الناقصة'); return; }
      if(!S.terms){ toast('لازم توافق على الشروط والأحكام'); return; }
      S.name = n.value.trim(); S.phone = ph.value; S.pass = p1.value;
      S.flow = 'signup'; go('otp');
    },
    start: function(){
      var el = document.querySelector('.s8-cta');
      if(!el){ go('login'); return; }
      whiteReveal(el, 'type');
    },
    type: function(v){
      S.type = v;
      if(document.getElementById('ty-w')){ paintType(); return; }
      var cards = document.querySelectorAll('.ty-c');
      if(cards.length){
        Array.prototype.forEach.call(cards, function(b){
          b.classList.toggle('on', b.getAttribute('data-v') === v);
        });
        return;
      }
      Array.prototype.forEach.call(document.querySelectorAll('.rtab'), function(b){
        b.classList.toggle('on', b.getAttribute('data-v') === v);
      });
    },
    typeNext: function(){ go('account'); },
    demo: function(){ enterPlatform(); },
    pick: function(v){
      var b = document.querySelector('.fk-btn[data-v="' + v + '"]');
      if(b) b.classList.add('on');
      setTimeout(function(){ go(v); }, 230);
    },
    typeGo: function(v){ S.type = v; go('account'); },
    typeStep: function(d){ var O = ['student','parent','teacher']; var i = O.indexOf(S.type); if(i < 0) i = 0; S.type = O[(i + (d > 0 ? 1 : 2)) % 3]; render(); },
    stage: function(v){ S.stage = v; S.stageSub = ''; paintStage(); },
    stageSub: function(v){ S.stageSub = v; paintStage(); },
    stageBack: function(){ S.stage = ''; S.stageSub = ''; render(); },
    stageNext: function(){
      if(!S.stage){ toast('اختار مرحلتك الدراسية'); return; }
      var cur = stageCur();
      if(cur && cur[2] && !S.stageSub){ toast('اختار ' + cur[0] + ' الأول'); return; }
      enterPlatform();
    },
    finish: function(){ enterPlatform(); }
  };

  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-act],[data-go]');
    if(!t) return;
    if(t.hasAttribute('data-close')){ closeSheet(); return; }
    if(t.hasAttribute('data-go')){ e.preventDefault(); go(t.getAttribute('data-go')); return; }
    var act = t.getAttribute('data-act');
    if(ACT[act]){ e.preventDefault(); ACT[act](t.getAttribute('data-v')); }
  });
  document.addEventListener('keydown', function(e){
    var id = e.target.id || '';
    if(id === 'chText' && e.key === 'Enter'){ e.preventDefault(); ACT.chatSend(); return; }
    if(/^o[0-3]$/.test(id) && e.key === 'Backspace' && !e.target.value){
      var n = parseInt(id.slice(1), 10);
      if(n > 0){ var pv = document.getElementById('o' + (n - 1)); if(pv){ pv.focus(); pv.value = ''; e.preventDefault(); } }
    }
  });
  document.addEventListener('input', function(e){
    var _f = e.target.closest ? e.target.closest('.inp') : null; if(_f) checkField(_f);
    if(e.target.id === 'pass') paintReqs();
    var id = e.target.id || '';
    if(id === 'phone' || id === 'phone2' || id === 'fp'){ e.target.value = digits(e.target.value).slice(0,11); }
    if(/^o[0-3]$/.test(id)){
      e.target.value = digits(e.target.value).slice(0,1);
      var n = parseInt(id.slice(1), 10);
      if(e.target.value && n < 3){ var nx = document.getElementById('o' + (n + 1)); if(nx) nx.focus(); }
    }
    if(id === 'pass3'){
      var p1 = document.getElementById('pass2');
      var same = p1 && e.target.value && p1.value === e.target.value;
      mark('f-pass3', !!e.target.value && !same); hint('h-pass3', !!e.target.value && !same);
    }
  });


  var _sx = 0;
  document.addEventListener('touchstart', function(e){
    var s = e.target.closest && e.target.closest('.swipe'); if(s && e.touches[0]) _sx = e.touches[0].clientX;
  }, {passive:true});
  document.addEventListener('touchend', function(e){
    var s = e.target.closest && e.target.closest('.swipe'); if(!s || !e.changedTouches[0]) return;
    var dx = e.changedTouches[0].clientX - _sx;
    if(Math.abs(dx) > 40) ACT.typeStep(dx > 0 ? 1 : -1);
  }, {passive:true});
  render();
})();
