/* ============ Khatwa d19 — shell, router, interactions ============ */
(function(){
  var TXT = window.TXT = {
    nav_home:['الرئيسية','Home'], nav_courses:['الكورسات','Courses'], nav_packages:['الباقات','Bundles'], nav_account:['حسابي','Account'],
    greeting:['مساء الخير','Good evening'], hour_word:['ساعة','hours'], watched:['مشاهدة','watched'],
    points:['نقاط خطوة','Khatwa points'], streak:['يوم متواصل','day streak'],
    pickup:['كمّل من حيث وقفت','Pick up where you left off'], all:['الكل','All'],
    my_courses:['كورساتي','My courses'], packages:['الباقات','Bundles'], teachers:['المدرسين','Teachers'],
    store:['المتجر','Store'], buy:['اشتري','Buy'], view_package:['تفاصيل الباقة','Bundle details'],
    footer_line:['الخطوة أكاديمي · منصة تعليمية','Khatwa Academy · Learning platform'],
    search_ph:['دوّر على كورس أو مدرّس','Search a course or teacher'],
    course_word:['كورس','courses'], sort_recent:['الأحدث','Newest'],
    lesson_word:['درس','lessons'], min_word:['دقيقة','min'], chapter_word:['فصل','chapters'],
    students_word:['طالب','students'], rating_word:['التقييم','Rating'], review_word:['تقييم','reviews'],
    top_rated:['الأعلى تقييمًا','Top rated'], refund_line:['استرجاع خلال 7 أيام لو اتفرّجت على أقل من 20%','Refund within 7 days if you watched under 20%'],
    your_progress:['تقدّمك في الكورس','Your progress'], price_word:['السعر','Price'],
    subscribe:['اشترك في الكورس','Subscribe'], subscribed:['أنت مشترك','Subscribed'],
    locked_chapters:['الفصول مقفولة','Chapters locked'], chapters:['الفصول','Chapters'],
    continue:['كمّل','Continue'], next:['التالي','Next'], next_up:['اللي بعده','Up next'],
    auto_next:['بيشتغل تلقائي بعد الدرس','Plays automatically'], play:['تشغيل','Play'], hd:['HD','HD'],
    open_quiz:['افتح الكويز','Open quiz'],
    tab_files:['المرفقات','Files'], tab_quiz:['كويز','Quiz'], tab_notes:['ملاحظات','Notes'], tab_rate:['تقييم','Rate'],
    att1:['ملخّص الدرس','Lesson summary'], att2:['مسائل محلولة','Solved problems'],
    quiz_name:['كويز الحركة الدائرية','Circular motion quiz'], quiz_meta:['10 أسئلة · 8 دقائق','10 questions · 8 minutes'],
    start:['ابدأ','Start'], note_seed:['اكتب ملاحظتك هنا… بتتحفظ تلقائي على الجهاز.','Write your note here — saved automatically on this device.'],
    save_note:['حفظ الملاحظة','Save note'], rate_q:['الدرس ده فادك؟','Was this lesson useful?'],
    rate_hint:['تقييمك بيساعدنا نحسّن الشرح','Your rating helps us improve'],
    pkg_kicker:['الباقات','Bundles'], pkg_head:['اختار الباقة اللي تناسبك','Pick the bundle that fits you'],
    pkg_sub:['كل باقة بتفتح كورسات كاملة + دعم ومذكرات','Every bundle unlocks full courses, support and booklets'],
    pkg_note:['دفعة واحدة للترم','One payment per term'], subscribe_pkg:['اشترك في الباقة','Subscribe'],
    pay_title:['الدفع آمن','Secure payment'], pay_methods:['فودافون كاش · إنستا باي · فيزا · محفظة خطوة','Vodafone Cash · InstaPay · Visa · Khatwa wallet'],
    teacher_word:['مدرّس','teachers'], teacher_courses:['كورسات المدرّس','Courses by this teacher'],
    no_courses:['مفيش كورسات متاحة حاليًا','No courses available yet'], follow:['متابعة','Follow'],
    my_courses_sub:['4 كورسات مشترك فيها','4 enrolled courses'], progress:['تقدّمي','Progress'],
    progress_sub:['نسبة الإنجاز والساعات','Completion and hours'], notifs:['الإشعارات','Notifications'],
    notifs_sub:['2 إشعارات جديدة','2 new notifications'], wallet:['المحفظة','Wallet'],
    wallet_sub:['الرصيد والعمليات','Balance and activity'], settings:['الإعدادات','Settings'],
    settings_sub:['المظهر واللغة والإشعارات','Appearance, language, alerts'],
    packages_sub:['3 باقات متاحة','3 bundles available'], support:['الدعم','Support'],
    support_sub:['كلّمنا في أي وقت','Talk to us anytime'], admin:['لوحة الإدارة','Admin dashboard'],
    admin_sub:['نظرة سريعة على المنصة','A quick view of the platform'], logout:['تسجيل الخروج','Sign out'],
    version_line:['الخطوة أكاديمي · نسخة تصميم 19 · ديسمبر 2026','Khatwa Academy · design build 19 · Dec 2026'],
    completed:['مكتمل','complete'], overall:['التقدّم الكلي','Overall progress'],
    overall_line:['أحسن من 78% من دفعتك','Better than 78% of your class'],
    overall_hint:['كمّل كويز الفيزياء عشان توصل 75%','Finish the physics quiz to reach 75%'],
    this_week:['هذا الأسبوع','this week'], days:['أيام','days'], weekly:['مشاهدة الأسبوع','This week'],
    minutes:['دقائق','minutes'], by_subject:['التقدّم بالمادة','Progress by subject'],
    cert_title:['شهادة إتمام','Certificate'], cert_sub:['بتظهر بعد إكمال 100% من الكورس','Appears after completing 100%'],
    cert_soon:['الشهادة بتفتح بعد إكمال الكورس','The certificate unlocks after you finish'], view:['عرض','View'],
    notif_line:['2 إشعارات جديدة','2 new notifications'], mark_read:['اقرأ الكل','Mark all read'],
    balance:['الرصيد المتاح','Available balance'], topup:['شحن','Top up'],
    soon_pay:['طرق الدفع بتتظبط قريبًا','Payment methods coming soon'], pay_methods_short:['طرق الدفع','Payments'],
    txns:['العمليات','Activity'], december:['ديسمبر 2026','December 2026'],
    secure_pay:['كل العمليات مؤمّنة ومشفّرة','Every transaction is secured and encrypted'],
    support_title:['إحنا معاك','We are with you'], support_sub:['متوسط الرد 12 دقيقة · من 9 ص لـ 11 م','Average reply 12 min · 9 AM to 11 PM'],
    chat_support:['ابدأ محادثة','Start a chat'], faq:['أسئلة متكررة','Common questions'],
    dark_mode:['الوضع الليلي','Dark mode'], dark_sub:['خلفية غامقة مريحة للعين','A calm dark background'],
    accent:['اللون الأساسي','Accent colour'], accent_sub:['بيتغيّر في كل الشاشات','Applies across the app'],
    radius:['استدارة الحواف','Corner radius'], radius_sub:['شكل الكروت والأزرار','Cards and buttons'],
    sharp:['حاد','Sharp'], normal:['عادي','Normal'], round:['دائري','Round'],
    language:['اللغة','Language'], language_sub:['واجهة المنصة','Interface language'],
    notif_push:['إشعارات الموبايل','Push notifications'], notif_push_sub:['دروس جديدة ونتايج الكويز','New lessons and quiz results'],
    download_wifi:['تحميل على الواي فاي بس','Download on Wi-Fi only'], download_wifi_sub:['توفير باقة النت','Saves mobile data'],
    autoplay:['التشغيل التلقائي','Autoplay'], autoplay_sub:['الدرس اللي بعده يشتغل لوحده','Play the next lesson automatically'],
    account_data:['بيانات الحساب','Account details'], account_data_sub:['الاسم، المدرسة، ولي الأمر','Name, school, guardian'],
    store_kicker:['المتجر','Store'], store_head:['مذكرات وملازم الطبعة الجديدة','Booklets and the new edition'],
    store_sub:['توصيل للباب خلال 3 أيام','Delivered within 3 days'],
    enrollments:['الاشتراكات اليومية','Daily sign-ups'], top_students:['الطلاب الأعلى','Top students'], this_month:['ديسمبر','December'],
    role_student:['طالب','Student'], role_parent:['ولي أمر','Parent'], role_teacher:['محاضر','Teacher'],
    auth_title:['أهلًا بيك في الخطوة','Welcome to Khatwa'],
    auth_sub:['سجّل دخولك وابدأ من حيث ما وقفت','Sign in and pick up where you left off'],
    email_ph:['البريد الإلكتروني','Email'], pass_ph:['كلمة المرور','Password'],
    remember:['افتكرني','Remember me'], forgot:['نسيت كلمة المرور؟','Forgot password?'],
    sign_in:['تسجيل الدخول','Sign in'], or:['أو','or'], google:['Google','Google'], apple:['Apple','Apple'],
    auth_foot:['الدخول معناه موافقتك على شروط الاستخدام وسياسة الخصوصية','Signing in means you accept the terms and privacy policy'],
    soon_auth:['الدخول الاجتماعي بيتظبط قريبًا','Social sign-in is coming soon'],
    assistant_name:['مساعد خطوة','Khatwa assistant'], assistant_sub:['بيسألك في أي درس · متاح دايمًا','Ask about any lesson, anytime'],
    chat_1:['أهلًا أحمد، خلّصت 62% من الفيزياء. تحب نراجع الحركة الدائرية قبل الكويز؟','Hi Ahmed, you are 62% through Physics. Shall we review circular motion before the quiz?'],
    chat_2:['أيوه، عايز أفهم العجلة المركزية بالرسم.','Yes, I want centripetal acceleration explained with a diagram.'],
    chat_3:['العجلة المركزية بتتجه دايمًا ناحية المركز، ومقدارها v²/r. لو السرعة 4 م/ث ونصف القطر 2 م، تبقى 8 م/ث². جربت المسألة دي في الكويز؟','Centripetal acceleration always points to the centre, with magnitude v²/r. At 4 m/s and a 2 m radius that is 8 m/s². Tried it in the quiz yet?'],
    sug_1:['اشرحلي مسألة صعبة','Explain a hard problem'], sug_2:['لخّص الفصل','Summarise the chapter'], sug_3:['اعمللي خطة مراجعة','Build a revision plan'],
    chat_ph:['اكتب سؤالك…','Type your question…'],
    locked:['مقفول','Locked'],
    quiz_done:['خلّصت الكويز','Quiz finished'], quiz_done_sub:['نتيجتك % — راجع الأسئلة الغلط','Your score % — review the ones you missed'],
    see_progress:['شوف تقدّمي','See my progress'], try_again:['جرّب تاني','Try again'],
    q_word:['سؤال','Question'], ans_right:['إجابة صح. العجلة المركزية = v²/r دايمًا ناحية المركز.','Correct. Centripetal acceleration is v²/r toward the centre.'],
    ans_wrong:['مش صح. راجع القانون: العجلة المركزية = v²/r ناحية المركز.','Not quite. Check the rule: centripetal acceleration is v²/r toward the centre.'],
    next_q:['السؤال اللي بعده','Next question'], see_result:['شوف النتيجة','See result'],
    thanks_rate:['شكرًا على تقييمك','Thanks for rating'], accent_applied:['تم تغيير اللون','Accent updated'],
    welcome_back:['أهلًا بيك تاني','Welcome back'], pay_sheet_sub:['اختار طريقة الدفع المناسبة','Pick a payment method'],
    topup_title:['شحن المحفظة','Top up the wallet'], topup_sub:['الحد الأدنى 50 ج.م','Minimum 50 EGP'],
    bal_line:['الرصيد الحالي 250 ج.م','Current balance 250 EGP'], inst_line:['تحويل فوري','Instant transfer'],
    confirm_pay:['تأكيد الدفع','Confirm payment'], demo_note:['نسخة تجريبية — مفيش دفع حقيقي','Demo build — no real payment'],
    subscribed_toast:['تم الاشتراك، الكورس اتفتح','Subscribed — the course is unlocked'],
    download_started:['التحميل بدأ','Download started'], bookmarked:['اتحفظ في المحفوظات','Saved to bookmarks'],
    share_toast:['لينك الدرس اتنسخ','Lesson link copied'], note_saved:['الملاحظة اتحفظت','Note saved'],
    following:['بتتابع','Following'], edit_soon:['تعديل البيانات بيتظبط قريبًا','Profile editing is coming soon'],
    logged_out:['تم تسجيل الخروج','Signed out'], all_read:['كل الإشعارات اتقرأت','All notifications read'],
    playing:['جاري التشغيل','Playing'], chat_reply:['تمام، خلّينا نراجع الفصل ده خطوة بخطوة — هبعتلك رسم توضيحي ومسألتين محلولين.','Sure — let us go through this chapter step by step. I will send a diagram and two solved problems.'],
    sort_rating:['الأعلى تقييمًا','Top rated'],
    one_answer:['اختار إجابة واحدة','Choose one answer'], time_left:['الوقت المتبقي','Time left'],
    teach_with_us:['انضم كمدرّس','Teach with us'], teach_with_us_sub:['ابعت طلبك ونتواصل معاك','Apply and we will get back to you'], no_results:['مفيش نتايج مطابقة — جرّب كلمة تانية','No matches — try another word']
  };

  var STATE = window.STATE = {theme:'light', accent:'cobalt', radius:'1', lang:'ar'};
  try{ Object.assign(STATE, JSON.parse(localStorage.getItem('khatwa_d19')||'{}')); }catch(e){}
  try{
    var qp = new URLSearchParams(location.search);
    ['theme','accent','lang','radius'].forEach(function(k){ var v = qp.get(k); if(v) STATE[k] = v; });
  }catch(e){}
  function save(){ try{ localStorage.setItem('khatwa_d19', JSON.stringify(STATE)); }catch(e){} }

  function applyTheme(){
    var r = document.documentElement;
    r.setAttribute('data-theme', STATE.theme);
    r.setAttribute('data-accent', STATE.accent);
    r.setAttribute('data-radius', STATE.radius);
    r.setAttribute('lang', STATE.lang);
    r.setAttribute('dir', STATE.lang==='en' ? 'ltr' : 'rtl');
    var m = document.querySelector('meta[name=theme-color]');
    if(m) m.setAttribute('content', STATE.theme==='dark' ? '#070C15' : '#E9EEF7');
  }

  var toastEl = document.getElementById('toast'), toastT;
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function(){ toastEl.classList.remove('show'); }, 2200);
  }
  var sheetWrap = document.getElementById('sheetWrap'), sheetEl = document.getElementById('sheet');
  function openSheet(html){
    sheetEl.innerHTML = '<div class="sheet-grab"></div>' + html;
    sheetWrap.hidden = false;
  }
  function closeSheet(){ sheetWrap.hidden = true; }
  document.getElementById('sheetScrim').addEventListener('click', closeSheet);

  var QUIZ = window.QUIZ = {i:0, ans:[], done:false};
  window.quizMarkup = function(){
    var q = window.D.quiz.qs, H = window.H;
    if(QUIZ.done){
      var right = QUIZ.ans.filter(function(a,i){return a===q[i].a;}).length;
      var pct = Math.round(right/q.length*100);
      return '<div class="glass q-result">'
        + '<div class="q-score num">'+right+'<span style="font-size:16px;color:var(--ink3)">/'+q.length+'</span></div>'
        + '<div style="font-size:13px;font-weight:700;margin-top:4px">'+H.t('quiz_done')+'</div>'
        + '<div class="tiny" style="margin-top:6px">'+H.t('quiz_done_sub').replace('%', pct)+'</div>'
        + '<div class="divider"></div>'
        + '<a class="btn btn-accent btn-block" href="#/progress">'+H.t('see_progress')+'</a>'
        + '<button class="btn btn-ghost btn-block" style="margin-top:8px" id="quizAgain">'+H.t('try_again')+'</button>'
        + '</div>';
    }
    var cur = q[QUIZ.i], picked = QUIZ.ans[QUIZ.i];
    var h = '<div class="q-top"><span class="q-count num">'+H.t('q_word')+' '+(QUIZ.i+1)+' / '+q.length+'</span>'
      + '<span class="tiny">'+H.t('quiz_name')+'</span></div>'
      + '<div class="q-prog"><i style="width:'+Math.round((QUIZ.i+1)/q.length*100)+'%"></i></div>'
      + '<div class="q-card glass"><div class="q-text">'+H.L(cur.q)+'</div><div class="opts">';
    cur.o.forEach(function(o, i){
      var cls = '';
      if(picked!==undefined){
        if(i===cur.a) cls='right';
        else if(i===picked) cls='wrong';
      }
      h += '<button class="opt '+cls+'" data-opt="'+i+'"><span class="k">'+['أ','ب','ج','د'][i]+'</span><span>'+o+'</span></button>';
    });
    h += '</div></div>'
      + '<div class="between" style="padding:0 4px"><span class="tiny">'+H.t('one_answer')+'</span>'
      + '<span class="tiny num">'+H.t('time_left')+' 7:20</span></div>';
    if(picked!==undefined){
      var ok = picked===cur.a;
      h += '<div class="glass" style="padding:12px;display:flex;gap:9px;align-items:flex-start">'
        + '<span style="color:var(--accent)">'+window.I(ok?'check':'target',17)+'</span>'
        + '<div class="tiny">'+(ok?H.t('ans_right'):H.t('ans_wrong'))+'</div></div>'
        + '<button class="btn btn-accent btn-block" style="margin-top:10px" id="qNext">'
        + (QUIZ.i===q.length-1 ? H.t('see_result') : H.t('next_q')) + '</button>';
    }
    return h;
  };

  var main = document.getElementById('main');
  var hdrTitle = document.getElementById('hdrTitle'), hdrKicker = document.getElementById('hdrKicker'),
      hdrBack = document.getElementById('hdrBack'), hdr = document.getElementById('hdr'),
      tabbar = document.getElementById('tabbar');
  var V = window.VIEWS;

  function parse(){
    var raw = (location.hash || '#/home').replace(/^#\/?/, '');
    var parts = raw.split('/');
    return {name: parts[0] || 'home', arg: parts[1]};
  }

  function render(){
    var r = parse();
    var v = V[r.name] || V.home;
    main.innerHTML = v.render(r.arg);
    var H = window.H;
    hdrTitle.textContent = H.L(v.title);
    hdrKicker.textContent = H.L(v.kicker || window.D.brand);
    hdrBack.hidden = !v.back;
    hdrBack.onclick = function(){ location.hash = v.back || '#/home'; };
    hdr.hidden = !!v.hideHdr;
    tabbar.style.display = v.hideHdr ? 'none' : '';
    document.title = H.L(v.title) + ' · الخطوة أكاديمي';
    Array.prototype.forEach.call(tabbar.querySelectorAll('.tab'), function(a){
      a.classList.toggle('on', a.getAttribute('data-tab') === v.tab);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function(el){
      var k = el.getAttribute('data-i18n');
      if(window.TXT[k]) el.textContent = H.t(k);
    });
    window.scrollTo(0, 0);
    hdr.classList.remove('up'); tabbar.classList.remove('down');
  }

  window.addEventListener('hashchange', render);

  var lastY = 0;
  window.addEventListener('scroll', function(){
    var y = window.scrollY;
    if(y > lastY + 8 && y > 90){ tabbar.classList.add('down'); hdr.classList.add('up'); }
    else if(y < lastY - 6){ tabbar.classList.remove('down'); hdr.classList.remove('up'); }
    lastY = y;
  }, {passive:true});

  document.addEventListener('click', function(e){
    var el = e.target.closest('[data-chap],[data-tab],[data-star],[data-sub],[data-pkg],[data-buy],[data-dl],[data-mark],[data-share],[data-save-note],[data-soon],[data-topup],[data-follow],[data-msg],[data-edit],[data-logout],[data-readall],[data-faq],[data-toggle],[data-accent],[data-radius],[data-lang],[data-role],[data-enter],[data-ask],[data-v],[data-opt],[data-confirm],#qNext,#quizAgain,#playBtn,#chatSend,#sortBtn,#themeSw');
    if(!el) return;
    var H = window.H;

    if(el.hasAttribute('data-chap')){
      var chap = el.closest('.chap'); chap.classList.toggle('open');
      var chev = el.querySelector('.chap-chev');
      if(chev) chev.style.transform = chap.classList.contains('open') ? 'rotate(180deg)' : '';
      return;
    }
    if(el.hasAttribute('data-tab')){
      Array.prototype.forEach.call(el.parentNode.children, function(b){ b.classList.remove('on'); });
      el.classList.add('on');
      var key = el.getAttribute('data-tab');
      Array.prototype.forEach.call(document.querySelectorAll('#lessonPanel [data-panel]'), function(p){
        p.hidden = p.getAttribute('data-panel') !== key;
      });
      return;
    }
    if(el.hasAttribute('data-star')){
      var n = +el.getAttribute('data-star');
      Array.prototype.forEach.call(document.querySelectorAll('#rateRow [data-star]'), function(b, i){
        b.querySelector('svg').classList.toggle('on', i < n);
      });
      toast(H.t('thanks_rate'));
      return;
    }
    if(el.hasAttribute('data-accent')){
      STATE.accent = el.getAttribute('data-accent'); save(); applyTheme(); render(); toast(H.t('accent_applied'));
      return;
    }
    if(el.hasAttribute('data-radius')){
      STATE.radius = el.getAttribute('data-radius'); save(); applyTheme(); render(); return;
    }
    if(el.hasAttribute('data-lang')){
      STATE.lang = el.getAttribute('data-lang'); save(); applyTheme(); render(); return;
    }
    if(el.id === 'themeSw'){
      STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); render(); return;
    }
    if(el.hasAttribute('data-toggle')){ el.classList.toggle('on'); return; }
    if(el.hasAttribute('data-role')){
      Array.prototype.forEach.call(document.querySelectorAll('#roles .role'), function(b){ b.classList.remove('on'); });
      el.classList.add('on'); return;
    }
    if(el.hasAttribute('data-enter')){
      toast(H.t('welcome_back'));
      setTimeout(function(){ location.hash = '#/home'; }, 500);
      return;
    }
    if(el.hasAttribute('data-sub') || el.hasAttribute('data-pkg') || el.hasAttribute('data-buy') || el.hasAttribute('data-topup')){
      var isTop = el.hasAttribute('data-topup');
      var id = el.getAttribute('data-sub') || el.getAttribute('data-pkg') || el.getAttribute('data-buy');
      var methods = ['فودافون كاش','إنستا باي','فيزا / ماستركارد','محفظة خطوة'];
      openSheet('<h3>'+(isTop?H.t('topup_title'):H.t('pay_title'))+'</h3>'
        + '<div class="tiny">'+(isTop?H.t('topup_sub'):H.t('pay_sheet_sub'))+'</div>'
        + '<div style="margin-top:14px">'
        + methods.map(function(m, i){
            return '<button class="mrow" style="border:1px solid var(--glass-line);border-radius:12px;margin-bottom:8px;background:rgba(255,255,255,.5)" data-pay="'+i+'">'
              + '<span class="mi">'+window.I('wallet',16)+'</span>'
              + '<span class="mt"><b>'+m+'</b><span>'+(i===3?H.t('bal_line'):H.t('inst_line'))+'</span></span>'
              + '<span style="color:var(--ink4)">'+window.I('arrow',15)+'</span></button>';
          }).join('')
        + '</div>'
        + '<button class="btn btn-accent btn-block" style="margin-top:6px" data-confirm="'+(id||'')+'">'+H.t('confirm_pay')+'</button>'
        + '<div class="tiny" style="text-align:center;margin-top:8px">'+H.t('demo_note')+'</div>');
      return;
    }
    if(el.hasAttribute('data-confirm')){
      var cid = el.getAttribute('data-confirm');
      var c = window.D.courses.filter(function(x){return x.id===cid;})[0];
      if(c){ c.enrolled = true; if(!c.progress) c.progress = 1; }
      closeSheet(); toast(H.t('subscribed_toast')); render(); return;
    }
    if(el.hasAttribute('data-dl')){ toast(H.t('download_started')); return; }
    if(el.hasAttribute('data-mark')){ toast(H.t('bookmarked')); return; }
    if(el.hasAttribute('data-share')){ toast(H.t('share_toast')); return; }
    if(el.hasAttribute('data-save-note')){ toast(H.t('note_saved')); return; }
    if(el.hasAttribute('data-soon')){ toast(el.getAttribute('data-soon')); return; }
    if(el.hasAttribute('data-follow')){
      el.textContent = H.t('following'); el.classList.remove('btn-accent'); el.classList.add('btn-ghost'); return;
    }
    if(el.hasAttribute('data-msg')){ location.hash = '#/assistant'; return; }
    if(el.hasAttribute('data-edit')){ toast(H.t('edit_soon')); return; }
    if(el.hasAttribute('data-logout')){ toast(H.t('logged_out')); setTimeout(function(){ location.hash='#/auth'; }, 500); return; }
    if(el.hasAttribute('data-readall')){ toast(H.t('all_read')); return; }
    if(el.hasAttribute('data-faq')){ el.closest('.faq').classList.toggle('open'); return; }
    if(el.hasAttribute('data-v')){
      Array.prototype.forEach.call(document.querySelectorAll('#tView button'), function(b){ b.classList.remove('on'); });
      el.classList.add('on');
      var wrap = document.getElementById('teacherWrap');
      wrap.className = el.getAttribute('data-v') === 'grid' ? 'tgrid' : 'tlist';
      if(el.getAttribute('data-v') === 'list'){
        wrap.innerHTML = window.D.teachers.map(function(t){
          return '<a class="trow glass" href="#/teacher/'+t.id+'"><span class="avatar '+t.av+'">'+H.initials(H.L(t.n))+'</span>'
            + '<span style="flex:1"><b style="display:block;font-size:12px">'+H.L(t.n)+'</b>'
            + '<span class="tiny">'+H.L(t.s)+' · '+t.st.toLocaleString('en-US')+' '+H.t('students_word')+'</span></span>'
            + '<span class="tch-rate">'+window.I('star',11)+' '+t.rate.toFixed(1)+'</span></a>';
        }).join('');
      } else { render(); }
      return;
    }
    if(el.hasAttribute('data-ask')){
      var wrap2 = document.getElementById('chatWrap');
      var qs = {1:H.t('sug_1'),2:H.t('sug_2'),3:H.t('sug_3')};
      wrap2.insertAdjacentHTML('beforeend','<div class="bub me">'+qs[el.getAttribute('data-ask')]+'</div>');
      setTimeout(function(){
        wrap2.insertAdjacentHTML('beforeend','<div class="bub ai">'+H.t('chat_reply')+'</div>');
      }, 600);
      return;
    }
    if(el.id === 'playBtn'){
      var fill = document.getElementById('plFill'), cur = document.getElementById('plCur');
      if(fill.getAttribute('data-playing') !== '1'){
        fill.setAttribute('data-playing','1');
        fill.style.transition = 'width 6s linear'; fill.style.width = '100%';
        el.innerHTML = window.I('pause',24); toast(H.t('playing'));
        setTimeout(function(){ if(cur) cur.textContent = '21:35'; }, 5800);
      } else {
        fill.setAttribute('data-playing','0');
        fill.style.transition = 'width .4s'; fill.style.width = '48%';
        el.innerHTML = window.I('play',24);
      }
      return;
    }
    if(el.id === 'qNext'){
      QUIZ.i++;
      if(QUIZ.i >= window.D.quiz.qs.length) QUIZ.done = true;
      document.getElementById('quizScreen').innerHTML = window.quizMarkup();
      return;
    }
    if(el.id === 'quizAgain'){
      QUIZ.i = 0; QUIZ.ans = []; QUIZ.done = false;
      document.getElementById('quizScreen').innerHTML = window.quizMarkup(); return;
    }
    if(el.hasAttribute('data-opt')){
      if(QUIZ.ans[QUIZ.i] !== undefined) return;
      QUIZ.ans[QUIZ.i] = +el.getAttribute('data-opt');
      document.getElementById('quizScreen').innerHTML = window.quizMarkup();
      return;
    }
    if(el.id === 'chatSend'){
      var inp = document.getElementById('chatIn');
      if(!inp || !inp.value.trim()) return;
      var w3 = document.getElementById('chatWrap');
      w3.insertAdjacentHTML('beforeend','<div class="bub me">'+inp.value.replace(/[<>&]/g,'')+'</div>');
      inp.value = '';
      setTimeout(function(){ w3.insertAdjacentHTML('beforeend','<div class="bub ai">'+H.t('chat_reply')+'</div>'); }, 600);
      return;
    }
    if(el.id === 'sortBtn'){
      var on = el.getAttribute('data-on') === '1';
      el.innerHTML = window.I('filter',13)+' '+(on ? H.t('sort_recent') : H.t('sort_rating'));
      el.setAttribute('data-on', on ? '0' : '1');
      var list = document.getElementById('courseList');
      var sorted = window.D.courses.slice().sort(function(a,b){ return on ? a.rate-b.rate : b.rate-a.rate; });
      list.innerHTML = sorted.map(H.courseCard).join('');
      return;
    }
  });

  document.addEventListener('input', function(e){
    if(e.target.id !== 'courseSearch') return;
    var onChip = document.querySelector('#courseFilters .chip.on');
    filterCourses(e.target.value.trim(), onChip ? onChip.getAttribute('data-cat') : 'all');
  });
  document.addEventListener('click', function(e){
    var chip = e.target.closest('#courseFilters .chip');
    if(!chip) return;
    Array.prototype.forEach.call(document.querySelectorAll('#courseFilters .chip'), function(c){ c.classList.remove('on'); });
    chip.classList.add('on');
    var inp = document.getElementById('courseSearch');
    filterCourses(inp ? inp.value.trim() : '', chip.getAttribute('data-cat'));
  });
  function filterCourses(q, cat){
    var list = document.getElementById('courseList'); if(!list) return;
    var H = window.H;
    var out = window.D.courses.filter(function(c){
      var tch = H.teacher(c.tch);
      var hay = (c.t.join(' ')+' '+c.tag.join(' ')+' '+tch.n.join(' ')).toLowerCase();
      return (cat==='all' || c.tag[0]===cat) && (!q || hay.indexOf(q.toLowerCase())>-1);
    });
    list.innerHTML = out.length ? out.map(H.courseCard).join('')
      : '<div class="empty glass"><div class="tiny">'+H.t('no_results')+'</div></div>';
    var cnt = document.getElementById('courseCount');
    if(cnt) cnt.textContent = out.length + ' ' + H.t('course_word');
  }

  applyTheme();
  var splash = document.getElementById('splash');
  render();
  setTimeout(function(){ splash.classList.add('out'); }, 1500);
  setTimeout(function(){ splash.style.display = 'none'; }, 2300);
})();
