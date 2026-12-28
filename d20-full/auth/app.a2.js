/* الخطوة أكاديمي — مسار الدخول والتسجيل · a1 */
(function(){
  'use strict';
  var LOGO = '../assets/opt/logo-mark.png';
  var app = document.getElementById('app');

  var S = {
    name: '', phone: '', pass: '', pass2: '', type: '', stage: '', terms: false, showPass: false
  };

  var IC = {
    back: '<path d="M9 6l6 6-6 6"/>',
    eye: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>',
    eyeOff: '<path d="M4 4l16 16"/><path d="M9.9 5.1A9.6 9.6 0 0112 4.9c6 0 9.5 5.4 9.5 5.4a17 17 0 01-3.3 3.8"/><path d="M6.4 7.3A16.7 16.7 0 002.5 10.3s3.5 5.4 9.5 5.4a9 9 0 003.4-.7"/>',
    user: '<circle cx="12" cy="8.2" r="3.6"/><path d="M4.8 19.5c1.3-3.2 4-4.9 7.2-4.9s5.9 1.7 7.2 4.9"/>',
    teacher: '<path d="M3 8.5L12 4l9 4.5-9 4.5-9-4.5z"/><path d="M7 11v4.2c0 1.6 2.2 2.8 5 2.8s5-1.2 5-2.8V11"/>',
    parent: '<circle cx="8.6" cy="8.4" r="2.9"/><circle cx="16.4" cy="9.6" r="2.3"/><path d="M3.4 19c.9-2.8 2.9-4.3 5.2-4.3s4.3 1.5 5.2 4.3"/><path d="M14.6 19c.6-2 1.9-3.2 3.6-3.2s3 1.2 3.6 3.2"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    lock: '<rect x="4.5" y="10" width="15" height="10.5" rx="3"/><path d="M8 10V7.6a4 4 0 018 0V10"/>',
    phone: '<path d="M7 3.5h10a2 2 0 012 2v13a2 2 0 01-2 2H7a2 2 0 01-2-2v-13a2 2 0 012-2z"/><path d="M10.6 17.4h2.8"/>',
    google: '<path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path fill="#34A853" d="M12 22c2.7 0 4.9-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.9 5.9 0 01-5.6-4.1H3.1v2.6A10 10 0 0012 22z"/><path fill="#FBBC05" d="M6.4 14a6 6 0 010-3.8V7.6H3.1a10 10 0 000 8.9L6.4 14z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9A10 10 0 003.1 7.6L6.4 10A5.9 5.9 0 0112 5.9z"/>',
    apple: '<path fill="#0b1420" d="M16.1 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.1 0-2.2-.9-2.2-3.4zM14.3 5.6c.6-.7 1-1.7.9-2.6-.9.1-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.5 1 .1 1.9-.5 2.5-1.2z"/>'
  };
  function svg(path, size, cls){
    return '<svg class="' + (cls || '') + '" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }
  function solid(path, size){
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
  }

  /* ---------- sheet + toast ---------- */
  var wrap = document.getElementById('sheet-wrap'), sheet = document.getElementById('sheet');
  function openSheet(html){ sheet.innerHTML = '<div class="grab"></div>' + html; wrap.classList.add('open'); wrap.setAttribute('aria-hidden','false'); }
  function closeSheet(){ wrap.classList.remove('open'); wrap.setAttribute('aria-hidden','true'); }
  wrap.addEventListener('click', function(e){ if(e.target.hasAttribute('data-close')) closeSheet(); });
  var toastEl;
  function toast(msg){
    if(!toastEl){ toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function(){ toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- router ---------- */
  var ROUTES = ['splash','login','signup','type','stage','done'];
  function route(){ return (location.hash.replace('#/','') || 'splash'); }
  function go(r){ location.hash = '#/' + r; }
  window.addEventListener('hashchange', render);

  var timers = [];
  function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

  function render(){
    clearTimers();
    var r = route();
    if(ROUTES.indexOf(r) < 0) r = 'splash';
    app.innerHTML = VIEW[r]();
    document.body.style.background = r === 'splash' ? '#08499a' : '';
    if(r === 'splash' && location.search.indexOf('hold') < 0){ timers.push(setTimeout(function(){ go('login'); }, 2100)); }
  }

  /* ---------- views ---------- */
  var VIEW = {};

  VIEW.splash = function(){
    return '<div class="splash">' +
      '<div class="splash-logo"><img src="' + LOGO + '" alt="الخطوة أكاديمي"></div>' +
      '<h1>الخطوة أكاديمي</h1>' +
      '<p>خطوتك الأولى للتفوق</p>' +
      '<div class="splash-bar"><i></i></div>' +
      '<div class="splash-foot">Al Khatwa Academy</div>' +
    '</div>';
  };

  function topBack(to){
    return '<div class="top"><button class="icon-btn" data-go="' + to + '" aria-label="رجوع">' + svg(IC.back, 18) + '</button></div>';
  }
  function brand(){
    return '<div class="brandline"><img src="' + LOGO + '" alt=""><span><b>الخطوة أكاديمي</b><span>Al Khatwa Academy</span></span></div>';
  }
  function steps(n){
    return '<div class="steps">' + [0,1,2].map(function(i){
      return '<i class="' + (i < n ? 'done' : (i === n ? 'on' : '')) + '"></i>';
    }).join('') + '</div>';
  }

  VIEW.login = function(){
    return '<div class="screen">' +
      brand() +
      '<h2 class="title">تسجيل الدخول</h2>' +
      '<p class="sub">ادخل بحسابك وكمّل من حيث وقفت — كورساتك وتقدمك مستنيينك.</p>' +
      '<div class="socials">' +
        '<button class="btn social" data-act="social" data-v="جوجل">' + solid(IC.google, 18) + ' جوجل</button>' +
        '<button class="btn social" data-act="social" data-v="أبل">' + solid(IC.apple, 18) + ' أبل</button>' +
      '</div>' +
      '<div class="or">أو بالرقم</div>' +
      '<div class="field">' +
        '<label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-phone"><span class="pre">+20</span>' + svg(IC.phone, 17, '') +
          '<input id="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="1X XXXX XXXX" value="' + S.phone + '">' +
        '</div>' +
        '<div class="hint" id="h-phone">اكتب رقم موبايل مصري صحيح (11 رقم)</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">كلمة السر</label>' +
        '<div class="inp" id="f-pass">' + svg(IC.lock, 17, '') +
          '<input id="pass" type="password" autocomplete="current-password" placeholder="كلمة السر" value="' + S.pass + '">' +
          '<button class="eye" data-act="togglePass" data-v="pass" aria-label="إظهار كلمة السر">' + svg(IC.eye, 16) + '</button>' +
        '</div>' +
        '<div class="hint" id="h-pass">كلمة السر مطلوبة</div>' +
      '</div>' +
      '<div class="row-between"><span></span><button class="link" data-act="forgot">نسيت كلمة السر؟</button></div>' +
      '<button class="btn primary" data-act="login">سجّل الدخول</button>' +
      '<p class="foot">معندكش حساب؟<button class="link" data-go="signup">إنشاء حساب</button></p>' +
      '<p class="terms">بالدخول انت موافق على <a href="#/login" data-act="terms">الشروط والأحكام</a> و<a href="#/login" data-act="terms">سياسة الخصوصية</a>.</p>' +
    '</div>';
  };

  VIEW.signup = function(){
    return '<div class="screen">' +
      topBack('login') +
      '<h2 class="title">إنشاء حساب</h2>' +
      '<p class="sub">دقيقة واحدة وتكون جاهز تبدأ أول خطوة.</p>' +
      '<div class="field">' +
        '<label class="lbl">الاسم بالكامل</label>' +
        '<div class="inp" id="f-name">' + svg(IC.user, 17) +
          '<input id="name" type="text" autocomplete="name" placeholder="اسمك زي ما هو في المدرسة" value="' + S.name + '">' +
        '</div>' +
        '<div class="hint" id="h-name">اكتب اسمك (٣ حروف على الأقل)</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-phone2"><span class="pre">+20</span>' + svg(IC.phone, 17) +
          '<input id="phone2" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '">' +
        '</div>' +
        '<div class="hint" id="h-phone2">اكتب رقم موبايل مصري صحيح (11 رقم)</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">كلمة السر</label>' +
        '<div class="inp" id="f-pass2">' + svg(IC.lock, 17) +
          '<input id="pass2" type="password" autocomplete="new-password" placeholder="اختار كلمة سر قوية" value="' + S.pass + '">' +
          '<button class="eye" data-act="togglePass" data-v="pass2" aria-label="إظهار كلمة السر">' + svg(IC.eye, 16) + '</button>' +
        '</div>' +
        '<div class="rules" id="rules">' +
          '<span class="rule" data-r="len"><i></i>٨ حروف على الأقل</span>' +
          '<span class="rule" data-r="up"><i></i>حرف كبير</span>' +
          '<span class="rule" data-r="num"><i></i>رقم</span>' +
          '<span class="rule" data-r="sym"><i></i>رمز</span>' +
        '</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">تأكيد كلمة السر</label>' +
        '<div class="inp" id="f-pass3">' + svg(IC.check, 17) +
          '<input id="pass3" type="password" autocomplete="new-password" placeholder="اكتبها تاني" value="' + S.pass2 + '">' +
          '<button class="eye" data-act="togglePass" data-v="pass3" aria-label="إظهار كلمة السر">' + svg(IC.eye, 16) + '</button>' +
        '</div>' +
        '<div class="hint" id="h-pass3">كلمتين السر مش متطابقين</div>' +
      '</div>' +
      '<div class="check" id="terms" data-act="toggleTerms"><span class="box">' + svg(IC.check, 13) + '</span>' +
        '<span>أوافق على <b>الشروط والأحكام</b> و<b>سياسة الخصوصية</b> وطريقة استرجاع الحساب.</span></div>' +
      '<div class="grow"></div>' +
      '<button class="btn primary" style="margin-top:18px" data-act="signup">إنشاء الحساب</button>' +
      '<p class="foot">عندك حساب بالفعل؟<button class="link" data-go="login">سجّل الدخول</button></p>' +
    '</div>';
  };

  VIEW.type = function(){
    var opts = [
      ['student','طالب','هتابع كورساتك وامتحاناتك وتقدمك', IC.user],
      ['teacher','مدرس','هترفع دروسك وتتابع طلبتك', IC.teacher],
      ['parent','ولي أمر','هتابع ابنك ومصروفاته وتعليمه', IC.parent]
    ];
    return '<div class="screen">' +
      topBack('signup') + steps(0) +
      '<h2 class="title">انت مين؟</h2>' +
      '<p class="sub">اختار نوع الحساب عشان نظبط تجربتك من أول لحظة.</p>' +
      opts.map(function(o){
        return '<button class="opt' + (S.type === o[0] ? ' on' : '') + '" data-act="type" data-v="' + o[0] + '">' +
          '<span class="opt-ic">' + svg(o[3], 22) + '</span>' +
          '<span class="grow"><b>' + o[1] + '</b><small>' + o[2] + '</small></span>' +
          '<span class="tick">' + (S.type === o[0] ? svg(IC.check, 13) : '') + '</span>' +
        '</button>';
      }).join('') +
      '<div class="grow"></div>' +
      '<button class="btn primary" data-act="typeNext">كمّل</button>' +
    '</div>';
  };

  VIEW.stage = function(){
    var ST = [
      ['معادلة','ثانوية عامة قديمة'],
      ['دبلوم معادلة','دبلوم + معادلة'],
      ['معهد','معاهد فنية وصحية'],
      ['طالب الأكاديمية','داخل الأكاديمية'],
      ['أزهري','الثانوية الأزهرية'],
      ['جامعي','كليات ومعاهد عليا'],
      ['ثانوي','١ / ٢ / ٣ ثانوي'],
      ['إعدادي','١ / ٢ / ٣ إعدادي'],
      ['ابتدائي','من ١ لـ ٦ ابتدائي'],
      ['خريج','بعد التخرج']
    ];
    return '<div class="screen">' +
      topBack('type') + steps(1) +
      '<h2 class="title">مرحلتك الدراسية</h2>' +
      '<p class="sub">على أساسها بنعرضلك الكورسات والمحاضرين المناسبين ليك.</p>' +
      '<div class="stage-grid">' +
        ST.map(function(s){
          return '<button class="stg' + (S.stage === s[0] ? ' on' : '') + '" data-act="stage" data-v="' + s[0] + '">' +
            '<b>' + s[0] + '</b><small>' + s[1] + '</small></button>';
        }).join('') +
      '</div>' +
      '<div class="grow"></div>' +
      '<button class="btn primary" style="margin-top:18px" data-act="stageNext">يلا نبدأ</button>' +
    '</div>';
  };

  VIEW.done = function(){
    return '<div class="screen center">' +
      '<div class="done-ic">' + svg(IC.check, 44) + '</div>' +
      '<h2 class="title" style="text-align:center">أهلاً بيك يا ' + (S.name || 'صاحبنا').split(' ')[0] + '</h2>' +
      '<p class="sub" style="text-align:center">حسابك جاهز' + (S.stage ? ' على ' + S.stage : '') + '. أول خطوة بتبدأ بدرس واحد.</p>' +
      '<button class="btn primary" data-act="finish">ادخل على المنصة</button>' +
      '<p class="foot">تقدر تعدّل بياناتك في أي وقت من «حسابي».</p>' +
    '</div>';
  };

  /* ---------- actions ---------- */
  function mark(id, bad){ var el = document.getElementById(id); if(el) el.classList.toggle('bad', !!bad); }
  function hint(id, show){ var el = document.getElementById(id); if(el) el.classList.toggle('show', !!show); }
  function digits(v){ return String(v || '').replace(/\D/g, ''); }
  function validPhone(v){ var d = digits(v); return d.length === 11 && d.charAt(0) === '1'; }
  function passScore(p){
    return { len: p.length >= 8, up: /[A-Z]/.test(p), num: /[0-9]/.test(p), sym: /[^A-Za-z0-9]/.test(p) };
  }
  function paintRules(p){
    var sc = passScore(p);
    Object.keys(sc).forEach(function(k){
      var el = document.querySelector('.rule[data-r="' + k + '"]');
      if(el) el.classList.toggle('ok', sc[k]);
    });
    return sc;
  }

  var ACT = {
    togglePass: function(v){
      var inp = document.getElementById(v); if(!inp) return;
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      var btn = document.querySelector('.eye[data-v="' + v + '"]');
      if(btn){ btn.classList.toggle('on', show); btn.innerHTML = svg(show ? IC.eyeOff : IC.eye, 16); }
    },
    toggleTerms: function(){
      S.terms = !S.terms;
      var el = document.getElementById('terms'); if(el) el.classList.toggle('on', S.terms);
    },
    social: function(v){
      toast('الدخول بحساب ' + v + ' هيتفعّل مع النسخة النهائية');
    },
    forgot: function(){
      openSheet('<h3>نسيت كلمة السر؟</h3><p>اكتب رقم موبايلك وهنبعتلك كود لاسترجاع الحساب.</p>' +
        '<div class="inp" style="margin-bottom:12px"><span class="pre">+20</span>' + svg(IC.phone, 17) +
          '<input id="fp" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX"></div>' +
        '<button class="btn primary" data-act="sendCode">ابعت الكود</button>');
    },
    sendCode: function(){
      var v = document.getElementById('fp');
      if(!v || !validPhone(v.value)){ toast('اكتب رقم موبايل صحيح الأول'); return; }
      closeSheet(); toast('بعتنالك كود على ' + v.value + ' (تجريبي)');
    },
    terms: function(){
      openSheet('<h3>الشروط والأحكام</h3><p>دي نسخة تجريبية للشكل — النص النهائي هييجي من الأكاديمية.</p>' +
        '<ul style="font-size:12px;color:#31445c;line-height:1.9;padding-inline-start:18px;margin:0 0 14px">' +
        '<li>الكورسات نهائية وغير قابلة للاسترجاع.</li>' +
        '<li>الاستبدال في المتجر داخل فرع الأكاديمية فقط.</li>' +
        '<li>النقاط بتتحسب على إكمال الفيديو والوقت على المنصة.</li>' +
        '</ul><button class="btn ghost" data-close>تمام</button>');
    },
    login: function(){
      var ph = document.getElementById('phone'), ps = document.getElementById('pass');
      var okP = validPhone(ph.value), okS = ps.value.length >= 6;
      mark('f-phone', !okP); hint('h-phone', !okP);
      mark('f-pass', !okS); hint('h-pass', !okS);
      if(!okP || !okS){ toast('راجع البيانات اللي فوق'); return; }
      S.phone = ph.value; go('type');
    },
    signup: function(){
      var n = document.getElementById('name'), ph = document.getElementById('phone2'),
          p1 = document.getElementById('pass2'), p2 = document.getElementById('pass3');
      var okN = n.value.trim().length >= 3, okP = validPhone(ph.value);
      var sc = passScore(p1.value), okPass = sc.len && sc.up && sc.num;
      var okMatch = p1.value && p1.value === p2.value;
      mark('f-name', !okN); hint('h-name', !okN);
      mark('f-phone2', !okP); hint('h-phone2', !okP);
      mark('f-pass2', !okPass);
      mark('f-pass3', !okMatch); hint('h-pass3', !okMatch && !!p2.value);
      if(!okN || !okP || !okPass || !okMatch){ toast('كمّل البيانات الناقصة'); return; }
      if(!S.terms){ toast('لازم توافق على الشروط والأحكام'); return; }
      S.name = n.value.trim(); S.phone = ph.value; S.pass = p1.value;
      go('type');
    },
    type: function(v){ S.type = v; render(); },
    typeNext: function(){
      if(!S.type){ toast('اختار نوع الحساب الأول'); return; }
      if(S.type === 'student'){ go('stage'); return; }
      S.stage = ''; go('done');
    },
    stage: function(v){ S.stage = v; render(); },
    stageNext: function(){
      if(!S.stage){ toast('اختار مرحلتك الدراسية'); return; }
      go('done');
    },
    finish: function(){ toast('جاهز — هنا هيتم فتح المنصة'); }
  };

  /* ---------- events ---------- */
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-act],[data-go]');
    if(!t) return;
    if(t.hasAttribute('data-close')){ closeSheet(); return; }
    if(t.hasAttribute('data-go')){ go(t.getAttribute('data-go')); return; }
    var act = t.getAttribute('data-act');
    if(ACT[act]){ e.preventDefault(); ACT[act](t.getAttribute('data-v')); }
  });
  document.addEventListener('input', function(e){
    var id = e.target.id;
    if(id === 'pass2') paintRules(e.target.value);
    if(id === 'pass3'){
      var p1 = document.getElementById('pass2');
      var same = p1 && e.target.value && p1.value === e.target.value;
      mark('f-pass3', !!e.target.value && !same); hint('h-pass3', !!e.target.value && !same);
    }
    if(id === 'phone' || id === 'phone2' || id === 'fp'){
      e.target.value = digits(e.target.value).slice(0, 11);
    }
  });

  render();
})();
