/* الخطوة أكاديمي — محرك مسار الدخول المشترك بين الاتجاهات (v1..v5) */
(function(){
  'use strict';
  var V = window.V || {};
  var LOGO = V.logo || '../../assets/opt/logo-mark.png';
  var app = document.getElementById('app');
  var S = { name:'', phone:'', pass:'', pass2:'', type:'', stage:'', terms:false, code:'', flow:'signup' };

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
    arrow:'<path d="M5 12h13"/><path d="M12 5.5l6.5 6.5-6.5 6.5"/>',
    google:'<path fill="#4285F4" stroke="none" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path fill="#34A853" stroke="none" d="M12 22c2.7 0 4.9-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1a5.9 5.9 0 01-5.6-4.1H3.1v2.6A10 10 0 0012 22z"/><path fill="#FBBC05" stroke="none" d="M6.4 14a6 6 0 010-3.8V7.6H3.1a10 10 0 000 8.9L6.4 14z"/><path fill="#EA4335" stroke="none" d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9A10 10 0 003.1 7.6L6.4 10A5.9 5.9 0 0112 5.9z"/>',
    apple:'<path fill="#0b1420" stroke="none" d="M16.1 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.1 0-2.2-.9-2.2-3.4zM14.3 5.6c.6-.7 1-1.7.9-2.6-.9.1-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.5 1 .1 1.9-.5 2.5-1.2z"/>'
  };
  var SOLID = {
    back:LINE.back, eye:LINE.eye, eyeOff:LINE.eyeOff, check:LINE.check, lock:LINE.lock, phone:LINE.phone, arrow:LINE.arrow,
    google:LINE.google, apple:LINE.apple,
    user:'<path fill="currentColor" stroke="none" d="M12 3.2a4.2 4.2 0 100 8.4 4.2 4.2 0 000-8.4zM12 13.2c-4 0-7.2 2.2-7.2 5.2 0 .8.6 1.4 1.4 1.4h11.6c.8 0 1.4-.6 1.4-1.4 0-3-3.2-5.2-7.2-5.2z"/>',
    teacher:'<path fill="currentColor" stroke="none" d="M11.4 3.4a1.4 1.4 0 011.2 0l8 3.9a.9.9 0 010 1.6l-8 3.9a1.4 1.4 0 01-1.2 0l-8-3.9a.9.9 0 010-1.6l8-3.9zM5.6 12.1v3.6c0 2 2.9 3.6 6.4 3.6s6.4-1.6 6.4-3.6v-3.6l-5.8 2.8a1.4 1.4 0 01-1.2 0l-5.8-2.8z"/>',
    parent:'<path fill="currentColor" stroke="none" d="M8.4 3.6a3.4 3.4 0 100 6.8 3.4 3.4 0 000-6.8zM16.6 4.9a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6zM8.4 11.6c-3.3 0-6 2-6 4.6 0 .8.6 1.4 1.4 1.4h9.2c.8 0 1.4-.6 1.4-1.4 0-2.6-2.7-4.6-6-4.6zM16.6 11.8c-.5 0-1 0-1.4.2 1.4 1.1 2.3 2.6 2.3 4.2 0 .5-.1 1-.3 1.4h2.2c.8 0 1.4-.6 1.4-1.4 0-2.4-2.2-4.4-4.2-4.4z"/>'
  };
  var IC = V.icons === 'solid' ? SOLID : LINE;

  function svg(p, size, cls){
    return '<svg class="' + (cls||'') + '" width="' + (size||20) + '" height="' + (size||20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (V.stroke||1.7) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  function solid(p, size){
    return '<svg width="' + (size||20) + '" height="' + (size||20) + '" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  }

  /* sheet + toast */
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

  /* router */
  var ROUTES = ['splash','login','signup','otp','type','stage','done','forgot'];
  function route(){ return location.hash.replace('#/','') || 'splash'; }
  function go(r){ location.hash = '#/' + r; }
  window.addEventListener('hashchange', render);
  var timers = [];
  function clearTimers(){ timers.forEach(clearTimeout); timers = []; }

  function render(){
    clearTimers();
    var r = route();
    if(ROUTES.indexOf(r) < 0) r = 'splash';
    app.innerHTML = VIEW[r]();
    document.body.setAttribute('data-screen', r);
    if(r === 'splash' && location.search.indexOf('hold') < 0){
      timers.push(setTimeout(function(){ go('login'); }, 2400));
    }
    if(r === 'otp') startCountdown();
    if(r === 'otp'){
      var first = document.getElementById('o0'); if(first) setTimeout(function(){ try{ first.focus(); }catch(e){} }, 120);
    }
  }

  var VIEW = {};

  VIEW.splash = function(){
    return '<div class="splash">' + (V.motif||'') + (V.graphic||'') +
      '<div class="sp-inner">' +
        '<div class="sp-logo"><img src="' + LOGO + '" alt="الخطوة أكاديمي"></div>' +
        '<h1>الخطوة أكاديمي</h1>' +
        '<p>خطوتك الأولى للتفوق</p>' +
        (V.dots ? '<div class="sp-dots"><i></i><i></i><i></i></div>' : '<div class="sp-bar"><i></i></div>') +
      '</div>' +
      '<div class="sp-foot">Al Khatwa Academy</div>' +
    '</div>';
  };

  function brand(){
    return '<div class="brand"><img src="' + LOGO + '" alt=""><span class="brand-t"><b>الخطوة أكاديمي</b><small>Al Khatwa Academy</small></span></div>';
  }
  function backBtn(to){
    return '<button class="back" data-go="' + to + '" aria-label="رجوع">' + svg(IC.back, 18) + '</button>';
  }
  function steps(n){
    return '<div class="steps ' + (V.stepStyle || 'bar') + '">' + [0,1,2].map(function(i){
      return '<i class="' + (i < n ? 'done' : (i === n ? 'on' : '')) + '"><b>' + (i + 1) + '</b></i>';
    }).join('') + '</div>';
  }
  function sideSteps(n){
    var L = ['بياناتك','نوع الحساب','مرحلتك'];
    return '<div class="side-head">' + brand() + '</div><ol class="ssteps">' + L.map(function(t,i){
      return '<li class="' + (i < n ? 'done' : (i === n ? 'on' : '')) + '"><span class="num">' + (i < n ? svg(IC.check,13) : (i+1)) + '</span><b>' + t + '</b></li>';
    }).join('') + '</ol><div class="side-foot">خطوتك الأولى للتفوق</div>';
  }
  function shell(inner, step){
    if(V.side){
      return '<div class="shell"><aside class="side">' + sideSteps(step||0) + '</aside><div class="screen">' + inner + '</div></div>';
    }
    return '<div class="screen">' + inner + '</div>';
  }

  VIEW.login = function(){
    return shell(
      '<div class="head">' + brand() + '</div>' +
      '<h2 class="title">تسجيل الدخول</h2>' +
      '<p class="sub">ادخل بحسابك وكمّل من حيث وقفت — كورساتك وتقدمك مستنيينك.</p>' +
      '<div class="socials">' +
        '<button class="btn social" data-act="social" data-v="جوجل">' + solid(IC.google, 18) + '<span>جوجل</span></button>' +
        '<button class="btn social" data-act="social" data-v="أبل">' + solid(IC.apple, 18) + '<span>أبل</span></button>' +
      '</div>' +
      '<div class="or"><i></i><span>أو بالرقم</span><i></i></div>' +
      '<div class="field">' +
        '<label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-phone"><span class="pre">+20</span>' + svg(IC.phone, 17) +
          '<input id="phone" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '">' +
        '</div><div class="hint" id="h-phone">اكتب رقم موبايل مصري صحيح (11 رقم)</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">كلمة السر</label>' +
        '<div class="inp" id="f-pass">' + svg(IC.lock, 17) +
          '<input id="pass" type="password" placeholder="كلمة السر" value="' + S.pass + '">' +
          '<button class="eye" data-act="togglePass" data-v="pass" aria-label="إظهار كلمة السر">' + svg(IC.eye, 16) + '</button>' +
        '</div><div class="hint" id="h-pass">كلمة السر مطلوبة</div>' +
      '</div>' +
      '<div class="row-end"><button class="link" data-act="forgot">نسيت كلمة السر؟</button></div>' +
      '<button class="btn primary" data-act="login">سجّل الدخول</button>' +
      '<p class="foot">معندكش حساب؟ <button class="link" data-go="signup">إنشاء حساب</button></p>' +
      '<p class="terms">بالدخول انت موافق على <a href="#/login" data-act="terms">الشروط والأحكام</a> و<a href="#/login" data-act="terms">سياسة الخصوصية</a>.</p>',
      0);
  };

  VIEW.signup = function(){
    return shell(
      backBtn('login') +
      '<h2 class="title">إنشاء حساب</h2>' +
      '<p class="sub">دقيقة واحدة وتكون جاهز تبدأ أول خطوة.</p>' +
      '<div class="field">' +
        '<label class="lbl">الاسم بالكامل</label>' +
        '<div class="inp" id="f-name">' + svg(IC.user, 17) + '<input id="name" type="text" placeholder="اسمك زي ما هو في المدرسة" value="' + S.name + '"></div>' +
        '<div class="hint" id="h-name">اكتب اسمك (٣ حروف على الأقل)</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-phone2"><span class="pre">+20</span>' + svg(IC.phone, 17) + '<input id="phone2" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '"></div>' +
        '<div class="hint" id="h-phone2">اكتب رقم موبايل مصري صحيح (11 رقم)</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">كلمة السر</label>' +
        '<div class="inp" id="f-pass2">' + svg(IC.lock, 17) + '<input id="pass2" type="password" placeholder="اختار كلمة سر قوية" value="' + S.pass + '">' +
          '<button class="eye" data-act="togglePass" data-v="pass2" aria-label="إظهار كلمة السر">' + svg(IC.eye, 16) + '</button></div>' +
        '<div class="rules">' +
          '<span class="rule" data-r="len"><i></i>٨ حروف على الأقل</span>' +
          '<span class="rule" data-r="up"><i></i>حرف كبير</span>' +
          '<span class="rule" data-r="num"><i></i>رقم</span>' +
          '<span class="rule" data-r="sym"><i></i>رمز</span>' +
        '</div>' +
      '</div>' +
      '<div class="field">' +
        '<label class="lbl">تأكيد كلمة السر</label>' +
        '<div class="inp" id="f-pass3">' + svg(IC.check, 17) + '<input id="pass3" type="password" placeholder="اكتبها تاني" value="' + S.pass2 + '">' +
          '<button class="eye" data-act="togglePass" data-v="pass3" aria-label="إظهار كلمة السر">' + svg(IC.eye, 16) + '</button></div>' +
        '<div class="hint" id="h-pass3">كلمتين السر مش متطابقين</div>' +
      '</div>' +
      '<div class="check" id="terms" data-act="toggleTerms"><span class="box">' + svg(IC.check, 12) + '</span><span>أوافق على <b>الشروط والأحكام</b> و<b>سياسة الخصوصية</b> وطريقة استرجاع الحساب.</span></div>' +
      '<button class="btn primary" data-act="signup">إنشاء الحساب</button>' +
      '<p class="foot">عندك حساب بالفعل؟ <button class="link" data-go="login">سجّل الدخول</button></p>',
      0);
  };

  VIEW.type = function(){
    var opts = [
      ['student','طالب','هتابع كورساتك وامتحاناتك وتقدمك', IC.user],
      ['teacher','مدرس','هترفع دروسك وتتابع طلبتك', IC.teacher],
      ['parent','ولي أمر','هتابع ابنك ومصروفاته وتعليمه', IC.parent]
    ];
    return shell(
      (V.side ? '' : backBtn('signup') + steps(0)) +
      '<h2 class="title">انت مين؟</h2>' +
      '<p class="sub">اختار نوع الحساب عشان نظبط تجربتك من أول لحظة.</p>' +
      '<div class="opts ' + (V.typeLayout || 'rows') + '">' + opts.map(function(o){
        return '<button class="opt' + (S.type === o[0] ? ' on' : '') + '" data-act="type" data-v="' + o[0] + '">' +
          '<span class="opt-ic">' + svg(o[3], 22) + '</span>' +
          '<span class="opt-t"><b>' + o[1] + '</b><small>' + o[2] + '</small></span>' +
          '<span class="tick">' + (S.type === o[0] ? svg(IC.check, 13) : '') + '</span>' +
        '</button>';
      }).join('') + '</div>' +
      '<button class="btn primary" data-act="typeNext">كمّل</button>',
      1);
  };

  VIEW.stage = function(){
    var ST = [
      ['معادلة','ثانوية عامة قديمة'], ['دبلوم معادلة','دبلوم + معادلة'],
      ['معهد','معاهد فنية وصحية'], ['طالب الأكاديمية','داخل الأكاديمية'],
      ['أزهري','الثانوية الأزهرية'], ['جامعي','كليات ومعاهد عليا'],
      ['ثانوي','١ / ٢ / ٣ ثانوي'], ['إعدادي','١ / ٢ / ٣ إعدادي'],
      ['ابتدائي','من ١ لـ ٦ ابتدائي'], ['خريج','بعد التخرج']
    ];
    return shell(
      (V.side ? '' : backBtn('type') + steps(1)) +
      '<h2 class="title">مرحلتك الدراسية</h2>' +
      '<p class="sub">على أساسها بنعرضلك الكورسات والمحاضرين المناسبين ليك.</p>' +
      '<div class="stages ' + (V.stageLayout || 'grid') + '">' + ST.map(function(s){
        return '<button class="stg' + (S.stage === s[0] ? ' on' : '') + '" data-act="stage" data-v="' + s[0] + '">' +
          '<b>' + s[0] + '</b><small>' + s[1] + '</small></button>';
      }).join('') + '</div>' +
      '<button class="btn primary" data-act="stageNext">يلا نبدأ</button>',
      2);
  };

  VIEW.done = function(){
    return shell(
      '<div class="done">' +
        '<div class="done-ic">' + svg(IC.check, 42) + '</div>' +
        '<h2 class="title">أهلاً بيك يا ' + (S.name || 'صاحبنا').split(' ')[0] + '</h2>' +
        '<p class="sub">حسابك جاهز' + (S.stage ? ' على ' + S.stage : '') + '. أول خطوة بتبدأ بدرس واحد.</p>' +
        '<button class="btn primary" data-act="finish">ادخل على المنصة</button>' +
        '<p class="foot">تقدر تعدّل بياناتك في أي وقت من «حسابي».</p>' +
      '</div>',
      2);
  };


  function otpBoxes(){
    return '<div class="otp" id="otp">' + [0,1,2,3].map(function(i){
      return '<input id="o' + i + '" type="tel" inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="رقم ' + (i+1) + '">';
    }).join('') + '</div>';
  }
  function maskedPhone(){
    var d = digits(S.phone || '');
    if(d.length < 11) return '+20 1XX XXX XXXX';
    return '+20 ' + d.slice(1,4) + ' ' + d.slice(4,7) + ' ' + d.slice(7,11);
  }
  var cdTimer = null;
  function startCountdown(){
    var left = 45;
    var el = document.getElementById('rt');
    if(!el) return;
    function tick(){
      if(!document.getElementById('rt')) return;
      el.textContent = '0:' + (left < 10 ? '0' + left : left);
      if(left <= 0){ el.textContent = 'دلوقتي'; return; }
      left--;
      cdTimer = setTimeout(tick, 1000); timers.push(cdTimer);
    }
    tick();
  }

  VIEW.otp = function(){
    return shell(
      backBtn(S.flow === 'reset' ? 'forgot' : 'signup') + steps(0) +
      '<h2 class="title">كود التحقق</h2>' +
      '<p class="sub">بعتنالك ٤ أرقام على <b>' + maskedPhone() + '</b>. اكتبهم عشان نتأكد إن الرقم بتاعك.</p>' +
      otpBoxes() +
      '<div class="row-end"><button class="link" data-act="resend">مبعتش؟ ابعت تاني <span id="rt" class="cd">0:45</span></button></div>' +
      '<button class="btn primary" data-act="verifyOtp">تأكيد الكود</button>' +
      '<p class="foot">الرقم غلط؟ <button class="link" data-go="' + (S.flow === 'reset' ? 'forgot' : 'signup') + '">عدّل رقمك</button></p>',
      0);
  };

  VIEW.forgot = function(){
    return shell(
      backBtn('login') +
      '<h2 class="title">نسيت كلمة السر؟</h2>' +
      '<p class="sub">اكتب رقم موبايلك وهنبعتلك كود ترجّع بيه حسابك — من غير ما تعمل حساب جديد.</p>' +
      '<div class="field">' +
        '<label class="lbl">رقم الموبايل</label>' +
        '<div class="inp" id="f-fp"><span class="pre">+20</span>' + svg(IC.phone, 17) +
          '<input id="fp" type="tel" inputmode="numeric" placeholder="1X XXXX XXXX" value="' + S.phone + '">' +
        '</div><div class="hint" id="h-fp">اكتب رقم موبايل مصري صحيح (11 رقم)</div>' +
      '</div>' +
      '<button class="btn primary" data-act="sendReset">ابعت الكود</button>' +
      '<p class="foot">فاكرها؟ <button class="link" data-go="login">سجّل الدخول</button></p>',
      0);
  };

  /* validation */
  function mark(id, bad){ var el = document.getElementById(id); if(el) el.classList.toggle('bad', !!bad); }
  function hint(id, show){ var el = document.getElementById(id); if(el) el.classList.toggle('show', !!show); }
  function digits(v){ return String(v||'').replace(/\D/g,''); }
  function validPhone(v){ var d = digits(v); return d.length === 11 && d.charAt(0) === '1'; }
  function passScore(p){ return { len:p.length>=8, up:/[A-Z]/.test(p), num:/[0-9]/.test(p), sym:/[^A-Za-z0-9]/.test(p) }; }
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
      if(code.length !== 4){ toast('اكتب الـ٤ أرقام'); return; }
      S.code = code;
      if(S.flow === 'reset'){ toast('الكود صح — تقدر تحط كلمة سر جديدة'); go('done'); return; }
      go('type');
    },
    sendCode: function(){
      var v = document.getElementById('fp');
      if(!v || !validPhone(v.value)){ toast('اكتب رقم موبايل صحيح الأول'); return; }
      closeSheet(); toast('بعتنالك كود على ' + v.value + ' (تجريبي)');
    },
    terms: function(){
      openSheet('<h3>الشروط والأحكام</h3><p>دي نسخة تجريبية للشكل — النص النهائي هييجي من الأكاديمية.</p>' +
        '<ul><li>الكورسات نهائية وغير قابلة للاسترجاع.</li><li>الاستبدال في المتجر داخل فرع الأكاديمية فقط.</li><li>النقاط بتتحسب على إكمال الفيديو والوقت على المنصة.</li></ul>' +
        '<button class="btn ghost" data-close>تمام</button>');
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
      S.flow = 'signup';
      go('otp');
    },
    type: function(v){ S.type = v; render(); },
    typeNext: function(){
      if(!S.type){ toast('اختار نوع الحساب الأول'); return; }
      if(S.type === 'student'){ go('stage'); return; }
      S.stage = ''; go('done');
    },
    stage: function(v){ S.stage = v; render(); },
    stageNext: function(){ if(!S.stage){ toast('اختار مرحلتك الدراسية'); return; } go('done'); },
    finish: function(){ toast('جاهز — هنا هيتم فتح المنصة'); }
  };

  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-act],[data-go]');
    if(!t) return;
    if(t.hasAttribute('data-close')){ closeSheet(); return; }
    if(t.hasAttribute('data-go')){ go(t.getAttribute('data-go')); return; }
    var act = t.getAttribute('data-act');
    if(ACT[act]){ e.preventDefault(); ACT[act](t.getAttribute('data-v')); }
  });
  document.addEventListener('keydown', function(e){
    var id = e.target.id || '';
    if(/^o[0-3]$/.test(id) && e.key === 'Backspace' && !e.target.value){
      var n = parseInt(id.slice(1), 10);
      if(n > 0){ var pv = document.getElementById('o' + (n - 1)); if(pv){ pv.focus(); pv.value = ''; e.preventDefault(); } }
    }
  });
  document.addEventListener('input', function(e){
    var id = e.target.id;
    if(id === 'pass2') paintRules(e.target.value);
    if(id === 'pass3'){
      var p1 = document.getElementById('pass2');
      var same = p1 && e.target.value && p1.value === e.target.value;
      mark('f-pass3', !!e.target.value && !same); hint('h-pass3', !!e.target.value && !same);
    }
    if(id === 'phone' || id === 'phone2' || id === 'fp'){ e.target.value = digits(e.target.value).slice(0,11); }
    if(/^o[0-3]$/.test(id || '')){
      e.target.value = digits(e.target.value).slice(0,1);
      var n = parseInt(id.slice(1), 10);
      if(e.target.value && n < 3){ var nx = document.getElementById('o' + (n + 1)); if(nx) nx.focus(); }
      if(!e.target.value && e.data === undefined && n > 0){}
    }
  });

  render();
})();
