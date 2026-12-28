/* ============================================================
   الألعاب الدراسية — الخطوة أكاديمي
   وحدة مستقلة: بتحل محل شاشة «ألعاب دراسية» (V.games) وبتشتغل
   على نفس متغيرات الثيم/الأكسنت بتاعة المنصة.
   الألعاب الحالية: تمريض (٣ ألعاب). باقي المسارات جاهزة للتوسّع.
   ============================================================ */
(function(){
  if(typeof V === 'undefined' || typeof icon !== 'function') return;

  /* ---------- ستايل الوحدة ---------- */
  if(!document.getElementById('kg-css')){
    var lk = document.createElement('link');
    lk.id = 'kg-css'; lk.rel = 'stylesheet'; lk.href = 'games.css?v=10';
    document.head.appendChild(lk);
  }

  /* ---------- الحفظ ---------- */
  var LS = 'khatwa_games_v1';
  var KG = { scr:'hub', track:'nurse', id:null, st:null, sel:null, best:{}, plays:{} };
  try{
    var raw = JSON.parse(localStorage.getItem(LS) || '{}');
    KG.best = raw.best || {}; KG.plays = raw.plays || {};
  }catch(e){}
  function ksave(){
    try{ localStorage.setItem(LS, JSON.stringify({ best:KG.best, plays:KG.plays })); }catch(e){}
  }
  function today(){
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
  }
  function award(id){
    if(KG.plays[id] === today()) return;
    KG.plays[id] = today(); ksave();
    if(typeof addSteps === 'function') addSteps(2, 'لعبة دراسية');
  }

  /* ---------- الألعاب ---------- */
  var GAMES = [
    { id:'vitals', track:'nurse', n:'غرفة الطوارئ', s:'اقرأ العلامات الحيوية وقرّر',
      goal:'تفرّق بين القراءة الطبيعية وغير الطبيعية في النبض والحرارة والضغط والتنفس والأكسجين، وتحدد أول تصرف صح مع المريض.',
      ch:'العلامات الحيوية', mins:'٤ دقايق', lvl:'أساسي', art:'mon' },
    { id:'sterile', track:'nurse', n:'غرفة التعقيم', s:'رتّب خطوات الغيار المعقّم',
      goal:'ترتّب إجراء تغيير الغيار المعقّم بالترتيب الصح، من نظافة اليدين لحد تغطية الجرح وكتابة البيانات.',
      ch:'مكافحة العدوى والعناية بالجروح', mins:'٣ دقايق', lvl:'متوسط', art:'glove' },
    { id:'inject', track:'nurse', n:'خريطة الحقن', s:'حدّد مكان الحقن الصح',
      goal:'تختار مكان الحقن العضلي وتحت الجلد حسب السن وكتلة العضل، وتعرف الزاوية وحجم الإبرة لكل حالة.',
      ch:'إعطاء الأدوية', mins:'٣ دقايق', lvl:'متقدم', art:'syr' }
  ];
  function gmeta(id){ for(var i=0;i<GAMES.length;i++) if(GAMES[i].id===id) return GAMES[i]; return null; }
  var START = {};

  var TRACKS = [
    { id:'nurse', n:'التمريض', live:true },
    { id:'sec', n:'ثانوية عامة', live:true },
    { id:'cs', n:'حاسبات ومعلومات', live:true },
    { id:'surv', n:'مساحة وخرائط', live:true }
  ];
  var SOON = {
    sec:{ i:'layers', t:'ثانوية عامة — فيزياء وكيمياء وأحياء', s:'معامل افتراضية: توصيل دائرة، معايرة، وتفاعل كيميائي بنتيجة واقعية.' },
    cs:{ i:'screenplay', t:'حاسبات ومعلومات', s:'تتبّع كود، ترتيب خوارزمية، وشبكة بتوصلها بنفسك.' },
    surv:{ i:'route', t:'مساحة وخرائط', s:'قراءة خريطة، حساب منسوب، ورسم مسار على أرض حقيقية.' }
  };

  /* ---------- محتوى اللعبة ١: العلامات الحيوية ---------- */
  var BIN = { ok:'في الطبيعي', hi:'أعلى من الطبيعي', lo:'أقل من الطبيعي' };
  var CASES = [
    { t:'حالة ١ — بعد عملية المرارة', m:'ست ٤٢ سنة · بعد العملية بساعتين · بتشتكي وجع بسيط ونايمة مرتاحة',
      v:[
        { k:'pulse', n:'النبض', v:'78', u:'/دقيقة', a:'ok', r:'من 60 لـ 100' },
        { k:'temp', n:'الحرارة', v:'37.0', u:'°م', a:'ok', r:'من 36 لـ 37.5' },
        { k:'bp', n:'ضغط الدم', v:'118/76', u:'ملم زئبق', a:'ok', r:'انقباضي من 90 لـ 120' },
        { k:'rr', n:'التنفس', v:'16', u:'/دقيقة', a:'ok', r:'من 12 لـ 20' },
        { k:'spo2', n:'تشبّع الأكسجين', v:'98', u:'%', a:'ok', r:'من 95 لـ 100' }
      ],
      q:'إيه تصرفك الصح مع الحالة دي؟',
      o:[
        { t:'أسجّل القراءات وأكمل المتابعة كل ٤ ساعات', ok:true, why:'كل القراءات في الطبيعي، فالمتابعة الدورية هي الصح — مش كل مريض محتاج تدخل.' },
        { t:'أنادي الطبيب فورًا وأبدأ أكسجين', ok:false, why:'مفيش أي علامة خطر هنا. نداء الطبيب من غير داعي بيشوّش الفريق وبيقلل ثقة المريض.' },
        { t:'أديها خافض حرارة على طول', ok:false, why:'الحرارة ٣٧ طبيعية. الخافض من غير سبب بيضر الكبد والكلى ومش علاج لأي حاجة.' }
      ] },
    { t:'حالة ٢ — دخل الطوارئ بضيق نفس', m:'راجل ٥٥ سنة · عنده سكر · جايب عرق وسرعة نفس من ساعة',
      v:[
        { k:'pulse', n:'النبض', v:'118', u:'/دقيقة', a:'hi', r:'من 60 لـ 100' },
        { k:'temp', n:'الحرارة', v:'38.6', u:'°م', a:'hi', r:'من 36 لـ 37.5' },
        { k:'bp', n:'ضغط الدم', v:'88/54', u:'ملم زئبق', a:'lo', r:'انقباضي من 90 لـ 120' },
        { k:'rr', n:'التنفس', v:'26', u:'/دقيقة', a:'hi', r:'من 12 لـ 20' },
        { k:'spo2', n:'تشبّع الأكسجين', v:'91', u:'%', a:'lo', r:'من 95 لـ 100' }
      ],
      q:'أول تصرف صح إيه؟',
      o:[
        { t:'أسجّل القراءات في الملف وأستنى الدكتور يعدي', ok:false, why:'ده تدهور واضح: ضغط واطي + أكسجين واطي + نفس سريع. الاستنى هنا خطر على حياة المريض.' },
        { t:'أبدأ أكسجين ٢ لتر، أسند المريض نصف جالس، وأنادي الطبيب فورًا', ok:true, why:'ده الترتيب الصح: أكسجين ووضعية تريّح التنفس، والطبيب في نفس اللحظة — مش واحدة بعد التانية.' },
        { t:'أديله خافض حرارة وأكمّل باقي المرضى', ok:false, why:'الحرارة مش المشكلة الأساسية. ضغط ٨٨/٥٤ مع أكسجين ٩١ حالة طارئة مش حرارة.' }
      ] }
  ];

  /* ---------- محتوى اللعبة ٢: خطوات الغيار المعقّم ---------- */
  var STERILE = [
    { s:'أغسل إيديّ بالصابون ٤٠–٦٠ ثانية وألبس جوانتي نضيف (مش معقّم)', why:'نظافة اليدين أول خطوة في أي إجراء، والجوانتي النضيف بيحمي الممرض وهو بيشيل الغيار القديم الملوّث.' },
    { s:'أشيل الغيار القديم وأرميه في كيس النفايات المعدية من غير ما ألمس وش الجرح', why:'الغيار القديم ملوّث. لمس وش الجرح بإيد ملوثة بينقل العدوى، والرمي في كيس النفايات المعدية شرط في مكافحة العدوى.' },
    { s:'أقلع الجوانتي وأغسل إيديّ تاني قبل ما أفتح الطقم المعقّم', why:'مينفعش تلمس حاجة معقّمة وجوانتي اللي شالت الغيار القديم لسه على إيدك.' },
    { s:'أفتح طقم الغيار المعقّم على ترولي نضيف وأجهّز المحلول المطهر', why:'الطقم يتفتح قبل لبس الجوانتي المعقّم، عشان تلمسه من برّه بس ومتحتاجش تلمس حاجة غير معقّمة بعد كده.' },
    { s:'ألبس الجوانتي المعقّم من غير ما ألمس غير الجزء المعقّم', why:'لبس الجوانتي المعقّم هو اللي بيحمي الجرح. أي لمسة لحاجة غير معقّمة بعد كده معناها إن الإجراء فشل.' },
    { s:'أنظّف الجرح من الأقل تلوثًا للأكثر تلوثًا — مسحة واحدة لكل مسحة، من الداخل للخارج', why:'لو بدأت من برّه لجوّه بتنقل الميكروبات على الجرح. مسحة واحدة لكل شاشة تمنع إعادة تلويث المكان اللي نضّفته.' },
    { s:'أغطّي الجرح بالشاش المعقّم، أثبّته بلاصق طبي، وأكتب التاريخ والوقت', why:'التغطية بتحمي الجرح، والكتابة بتورّي الفريق كله امتى اتعمل الغيار — ده بيقلل تغييرات الغيار من غير داعي.' }
  ];

  /* ---------- محتوى اللعبة ٣: أماكن الحقن ---------- */
  var SITES = {
    shoulder:'العضلة الدالية (Deltoid)',
    arm:'الذراع العلوي — تحت الجلد',
    abdomen:'البطن — تحت الجلد',
    hip:'الألوية البطنية (Ventrogluteal)',
    thigh:'الفخذ الأمامي الوحشي (Vastus lateralis)'
  };
  var INJ = [
    { t:'طلب ١ — تطعيم عضلي لطفل', m:'طفل ٦ شهور · وزن ٧ كجم · الجرعة ٠.٥ مل',
      a:'thigh',
      why:'في الرضّع الفخذ الأمامي الوحشي هو المكان الآمن للعضل: أكبر عضلة عند الطفل وبعيدة عن الأعصاب والأوعية، وتستحمل حجم الجرعة. زاوية ٩٠° وإبرة ٢٥ مم.' },
    { t:'طلب ٢ — مسكّن عضلي لبالغ', m:'راجل ٣٠ سنة · ٢ مل عضل · بياخد مسيل دم',
      a:'hip',
      why:'العضلة الألوية البطنية هي الاختيار الآمن للبالغ: مفيش أعصاب أو أوعية كبيرة تحتها وبتستحمل لحد ٣ مل. العضلة الدالية بتستحمل ١ مل بس، ولو الإبرة غلطت بتضرر عصب.' },
    { t:'طلب ٣ — أنسولين قبل الأكل', m:'ست ٨٠ سنة · نحيفة · جرعة ٨ وحدات تحت الجلد',
      a:'abdomen',
      why:'الأنسولين تحت الجلد في البطن: امتصاصه أسرع وأثبت من الفخذ والذراع، وبنتجنب العضل خالص عند مريض نحيف. زاوية ٤٥–٩٠° حسب سماكة الجلد، وإبرة قصيرة ٤–٦ مم.' }
  ];

  /* ---------- أدوات ---------- */
  function kgClean(){
    document.querySelectorAll('.kg-ghost').forEach(function(g){ g.remove(); });
    document.querySelectorAll('.kg-dragging').forEach(function(g){ g.classList.remove('kg-dragging'); });
    document.querySelectorAll('.kg-bin.over, .kg-zone.over').forEach(function(g){ g.classList.remove('over'); });
    DG = null;
  }
  function paint(html){
    var m = document.getElementById('main');
    if(!m) return;
    kgClean();
    m.innerHTML = html;
    window.scrollTo(0, 0);
  }
  function art(kind){
    if(kind === 'mon') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect x="18" y="14" width="284" height="76" rx="14" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.22)"/>' +
      '<path d="M34 60 h22 l7-18 9 34 8-24 6 12 h16 l8-14 8 26 7-18 6 10 h18 l9-22 8 32 7-20 6 10 h74" fill="none" stroke="#7ef0bd" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>' +
      '<circle cx="272" cy="34" r="4" fill="#7ef0bd" opacity=".9"/></svg>';
    if(kind === 'glove') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<circle cx="92" cy="52" r="34" fill="rgba(255,255,255,.05)"/>' +
      '<circle cx="232" cy="46" r="40" fill="rgba(255,255,255,.05)"/>' +
      '<rect x="104" y="34" width="66" height="44" rx="8" fill="rgba(255,255,255,.13)" stroke="rgba(255,255,255,.72)" stroke-width="2"/>' +
      '<path d="M104 49h66M104 63h66M126 34v44M148 34v44" stroke="rgba(255,255,255,.32)" stroke-width="1.5"/>' +
      '<rect x="188" y="46" width="26" height="34" rx="6" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.6)" stroke-width="2"/>' +
      '<rect x="196" y="34" width="10" height="13" rx="3" fill="rgba(255,255,255,.5)"/>' +
      '<circle cx="201" cy="88" r="3.2" fill="rgba(126,240,189,.95)"/>' +
      '<circle cx="201" cy="97" r="2.2" fill="rgba(126,240,189,.6)"/>' +
      '<path d="M232 30l12 0M238 24l0 12" stroke="rgba(126,240,189,.85)" stroke-width="2.6" stroke-linecap="round"/></svg>';
    if(kind === 'map') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M96,26 C132,26 158,46 158,70 C158,92 132,104 96,104 C60,104 34,92 34,70 C34,46 60,26 96,26 Z" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.45)" stroke-dasharray="5 4" stroke-width="1.6"/>' +
      '<path d="M96,40 C122,40 140,54 140,70 C140,86 122,96 96,96 C70,96 52,86 52,70 C52,54 70,40 96,40 Z" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.5)" stroke-dasharray="5 4" stroke-width="1.6"/>' +
      '<path d="M96,54 C112,54 122,61 122,70 C122,79 112,86 96,86 C80,86 70,79 70,70 C70,61 80,54 96,54 Z" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" stroke-dasharray="5 4" stroke-width="1.6"/>' +
      '<path d="M206,8 C196,40 226,62 214,96" fill="none" stroke="rgba(140,205,240,.55)" stroke-width="16" stroke-linecap="round"/>' +
      '<circle cx="252" cy="34" r="5" fill="rgba(126,240,189,.95)"/>' +
      '<circle cx="272" cy="76" r="5" fill="rgba(255,255,255,.75)"/>' +
      '<path d="M246,34 L268,76" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-dasharray="4 4"/></svg>';
    if(kind === 'pend') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M40 22 h240" stroke="rgba(255,255,255,.45)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M160 22 v46" stroke="rgba(255,255,255,.55)" stroke-width="1.8"/>' +
      '<circle cx="160" cy="76" r="15" fill="rgba(126,240,189,.85)"/>' +
      '<path d="M160 22 v-8" stroke="rgba(255,255,255,.3)" stroke-width="1.4"/>' +
      '<path d="M112 22 v46" stroke="rgba(255,255,255,.16)" stroke-width="1.4"/>' +
      '<circle cx="112" cy="76" r="10" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.6" stroke-dasharray="3 3"/>' +
      '<path d="M208 22 v34" stroke="rgba(255,255,255,.16)" stroke-width="1.4"/>' +
      '<circle cx="208" cy="64" r="8" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.6" stroke-dasharray="3 3"/>' +
      '<path d="M92 96 q68 -22 136 0" fill="none" stroke="rgba(140,205,240,.5)" stroke-width="2" stroke-dasharray="4 5"/>' +
      '<text x="160" y="14" text-anchor="middle" font-size="9" fill="rgba(255,255,255,.55)">3D</text></svg>';
    if(kind === 'bulb') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect x="34" y="20" width="252" height="66" rx="12" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2.6"/>' +
      '<circle cx="160" cy="53" r="19" fill="rgba(255,214,110,.22)" stroke="rgba(255,214,110,.9)" stroke-width="2.4"/>' +
      '<path d="M154 53h12M160 47v12" stroke="rgba(255,214,110,.95)" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="72" y="42" width="30" height="22" rx="4" fill="rgba(255,255,255,.85)"/>' +
      '<path d="M84 44v18M92 42v22" stroke="rgba(30,50,80,.55)" stroke-width="2"/>' +
      '<path d="M214 42 L238 42" stroke="rgba(255,255,255,.8)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="214" cy="53" r="3" fill="rgba(255,255,255,.85)"/><circle cx="238" cy="53" r="3" fill="rgba(255,255,255,.85)"/>' +
      '<path d="M214 42 L238 34" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3"/></svg>';
    if(kind === 'flask') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect x="150" y="10" width="14" height="46" rx="4" fill="rgba(255,255,255,.35)" stroke="rgba(255,255,255,.6)"/>' +
      '<rect x="152" y="22" width="10" height="34" rx="3" fill="rgba(140,200,240,.85)"/>' +
      '<path d="M142 60 h30 l20 26 a9 9 0 0 1 -8 12 h-54 a9 9 0 0 1 -8 -12 z" fill="rgba(226,110,160,.55)" stroke="rgba(255,255,255,.65)" stroke-width="2"/>' +
      '<circle cx="157" cy="46" r="2.4" fill="rgba(255,255,255,.9)"/>' +
      '<circle cx="157" cy="56" r="2.2" fill="rgba(255,255,255,.75)"/>' +
      '<path d="M232 34h34M232 46h34M232 58h34" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M214 34v24" stroke="rgba(126,240,189,.9)" stroke-width="2.4" stroke-linecap="round"/></svg>';
    if(kind === 'cell') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<ellipse cx="160" cy="52" rx="118" ry="42" fill="rgba(126,240,189,.12)" stroke="rgba(126,240,189,.75)" stroke-width="2.4"/>' +
      '<ellipse cx="138" cy="48" rx="26" ry="20" fill="rgba(150,190,255,.35)" stroke="rgba(190,215,255,.8)" stroke-width="1.8"/>' +
      '<ellipse cx="86" cy="62" rx="20" ry="11" fill="rgba(240,180,120,.4)" stroke="rgba(240,190,130,.9)" stroke-width="1.6"/>' +
      '<ellipse cx="214" cy="44" rx="18" ry="10" fill="rgba(126,220,150,.4)" stroke="rgba(150,235,175,.9)" stroke-width="1.6"/>' +
      '<circle cx="252" cy="70" r="4.4" fill="rgba(226,150,210,.9)"/><circle cx="264" cy="62" r="4" fill="rgba(226,150,210,.7)"/>' +
      '<circle cx="196" cy="78" r="4" fill="rgba(226,150,210,.6)"/></svg>';
    if(kind === 'calc') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect x="92" y="12" width="136" height="82" rx="12" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.45)" stroke-width="2"/>' +
      '<rect x="106" y="24" width="108" height="20" rx="5" fill="rgba(255,255,255,.75)"/>' +
      '<text x="160" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#1d3350" direction="ltr">8+4x3-6/2</text>' +
      '<g fill="rgba(255,255,255,.55)"><rect x="106" y="54" width="22" height="14" rx="4"/><rect x="136" y="54" width="22" height="14" rx="4"/><rect x="166" y="54" width="22" height="14" rx="4"/><rect x="196" y="54" width="18" height="14" rx="4"/>' +
      '<rect x="106" y="74" width="22" height="14" rx="4"/><rect x="136" y="74" width="22" height="14" rx="4"/><rect x="166" y="74" width="22" height="14" rx="4"/></g>' +
      '<rect x="196" y="74" width="18" height="14" rx="4" fill="rgba(126,240,189,.9)"/></svg>';
    if(kind === 'gate') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M40 30h44M40 74h44" stroke="rgba(255,255,255,.7)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M84 22 h40 a30 30 0 0 1 0 60 h-40 z" fill="rgba(126,240,189,.22)" stroke="rgba(126,240,189,.9)" stroke-width="2.4"/>' +
      '<path d="M124 52h44" stroke="rgba(255,255,255,.7)" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="178" cy="52" r="6" fill="rgba(255,255,255,.85)"/>' +
      '<g fill="rgba(255,255,255,.5)"><circle cx="40" cy="30" r="3"/><circle cx="40" cy="74" r="3"/></g>' +
      '<text x="96" y="58" font-size="11" font-weight="700" fill="rgba(255,255,255,.9)" direction="ltr">AND</text></svg>';
    if(kind === 'net') return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<g stroke="rgba(255,255,255,.5)" stroke-width="2" fill="none">' +
        '<path d="M70,72 C110,52 150,52 190,66"/><path d="M70,40 C112,34 150,42 190,58"/><path d="M190,62 C214,48 236,40 262,34"/></g>' +
      '<g fill="rgba(255,255,255,.85)">' +
        '<rect x="52" y="58" width="22" height="16" rx="3"/><rect x="52" y="26" width="22" height="16" rx="3"/></g>' +
      '<rect x="182" y="50" width="26" height="18" rx="4" fill="rgba(126,240,189,.9)"/>' +
      '<rect x="250" y="22" width="26" height="18" rx="4" fill="rgba(255,255,255,.7)"/>' +
      '<circle cx="205" cy="59" r="3" fill="#0b2a52"/><circle cx="63" cy="66" r="3" fill="#0b2a52"/><circle cx="263" cy="31" r="3" fill="#0b2a52"/></svg>';
    return '<svg viewBox="0 0 320 104" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect x="96" y="42" width="104" height="26" rx="6" fill="rgba(255,255,255,.13)" stroke="rgba(255,255,255,.8)" stroke-width="2"/>' +
      '<path d="M110 42v26 M126 42v26 M142 42v26 M158 42v26 M174 42v26" stroke="rgba(255,255,255,.45)" stroke-width="1.6"/>' +
      '<rect x="86" y="36" width="9" height="38" rx="4" fill="rgba(255,255,255,.85)"/>' +
      '<path d="M86 55h-22" stroke="rgba(255,255,255,.85)" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="52" y="45" width="7" height="20" rx="3" fill="rgba(255,255,255,.55)"/>' +
      '<path d="M200 55h34" stroke="rgba(255,255,255,.9)" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="242" cy="55" r="5" fill="rgba(126,240,189,.95)"/>' +
      '<circle cx="274" cy="30" r="11" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.5)" stroke-dasharray="3 3"/>' +
      '<circle cx="286" cy="72" r="9" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.5)" stroke-dasharray="3 3"/></svg>';
  }
  function syrSVG(sz){
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14.5 3.5l6 6"/><path d="M18 6L8.6 15.4 5 16.4l1-3.6L15.4 3.4"/><path d="M11 10.4l2.6 2.6"/><path d="M4.4 19.6L7 17"/></svg>';
  }
  function stars(p){
    var n = p >= 90 ? 3 : p >= 70 ? 2 : p >= 50 ? 1 : 0, s = '';
    for(var i=0;i<3;i++) s += '<span style="opacity:' + (i<n?1:.22) + '">★</span>';
    return s;
  }
  function ar(n){
    return String(n).replace(/[0-9]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function ecgD(){
    var d = 'M0 22';
    for(var i=0;i<12;i++) d += ' h6 l2-8 2 14 2-11 2 5 h6';
    return d;
  }

  /* ---------- مركز الألعاب ---------- */
  function hub(){
    document.body.classList.remove('kg-playing');
    var t = KG.track;
    var head = '<div class="screen tight kg-scr">' +
      pageHead('ic-medal.png', 'ألعاب دراسية', 'تعلّم وانت بتلعب') +
      '<div class="kg-tracks">' + TRACKS.map(function(x){
        var cn = GAMES.filter(function(g){ return (g.track || 'nurse') === x.id; }).length;
        return '<button class="kg-track' + (x.id===t?' on':'') + '" data-kg="track" data-v="' + x.id + '">' + x.n +
          (cn ? ' <i class="num">' + ar(cn) + (cn === 1 ? ' لعبة' : ' ألعاب') + '</i>' : ' <i>قريبًا</i>') + '</button>';
      }).join('') + '</div>';

    var list = GAMES.filter(function(g){ return (g.track || 'nurse') === t; });
    if(!list.length){
      var s2 = SOON[t] || { i:'clock', t:'المسار ده', s:'المحتوى بيتجهّز على منهج الأكاديمية.' };
      return head +
        '<div class="kg-lead">' + icon('spark', 15) +
          '<span><b>' + s2.t + '</b><br>' + s2.s + '</span></div>' +
        '<div class="kg-soon"><span class="kg-soonic">' + icon('clock', 17) + '</span>' +
          '<span><b>المرحلة الجاية</b><span>المحتوى العلمي بيتجهّز على منهج الأكاديمية، وأول ما يخلص بينزل هنا بنفس الشكل اللي شايفه في التمريض.</span></span></div>' +
        '</div>';
    }

    return head +
      '<div class="kg-lead">' + icon('question', 15) +
        '<span><b>إزاي تلعب؟</b> اسحب البطاقة وحطها في مكانها — أو المس البطاقة الأول وبعدين المس المكان. كل لعبة بتديك نتيجة وتقييم لكل إجابة، و<b>+2 خطوة</b> على حسابك أول مرة تلعبها في اليوم.</span></div>' +
      '<div class="kg-sec-t">' + TRACKS.filter(function(x){ return x.id===t; })[0].n + ' · ' + ar(list.length) + ' ' + (list.length===1?'لعبة':'ألعاب') + '</div>' +
      list.map(function(g){
        var b = KG.best[g.id] || 0;
        return '<button class="kg-gcard" data-kg="open" data-v="' + g.id + '">' +
          '<span class="kg-gart">' + art(g.art) +
            '<span class="kg-gtag">' + g.lvl + '</span>' +
            (b ? '<span class="kg-gbest">' + icon('medal', 11) + '<span class="num">' + b + '٪</span></span>' : '') +
          '</span>' +
          '<span class="kg-gbody">' +
            '<span class="kg-gmeta">' + g.ch + '</span>' +
            '<span class="kg-gtitle">' + icon('game', 15) + g.n + '</span>' +
            '<span class="kg-ggoal">' + g.goal + '</span>' +
            '<span class="kg-gfoot">' +
              '<span class="kg-pill">' + icon('clock', 10) + g.mins + '</span>' +
              '<span class="kg-spacer"></span>' +
              '<span class="kg-pill acc">ابدأ ' + icon('arrowR', 11) + '</span>' +
            '</span>' +
          '</span>' +
        '</button>';
      }).join('') +
      '<div class="kg-note">كل لعبة مبنية على فصل من منهج الأكاديمية. النتيجة بتتحفظ على جهازك، وأعلى نتيجة بتظهر على الكارت.</div>' +
      '</div>';
  }

  /* ---------- غلاف اللعبة ---------- */
  function shell(g, inner, foot, prog){
    var dots = '';
    if(prog){
      for(var i=0;i<prog[1];i++) dots += '<i class="' + (i<prog[0]?'on':'') + '"></i>';
    }
    return '<div class="screen tight kg-scr">' +
      '<div class="kg-top">' +
        '<button class="kg-back" data-kg="hub" aria-label="رجوع">' + icon('arrowR', 17) + '</button>' +
        '<span class="kg-topt"><b>' + g.n + '</b><span>' + g.s + '</span></span>' +
        '<span class="kg-prog">' + dots + '</span>' +
      '</div>' +
      '<div class="kg-goalcard"><b>' + icon('target', 12) + ' الهدف التعليمي</b><p>' + g.goal + '</p></div>' +
      inner + foot + '</div>';
  }

  /* ---------- اللعبة ١ ---------- */
  function startVitals(){
    KG.id = 'vitals';
    document.body.classList.add('kg-playing');
    KG.st = { i:0, phase:'class', ans:{}, pick:null, reviewMap:{}, reviewDec:{} };
    KG.sel = null;
    paint(vitalsView());
  }
  function vitalsView(){
    var g = gmeta('vitals'), st = KG.st, c = CASES[st.i];
    var inner = '<div class="kg-case">' +
      '<div class="kg-case-t">' + icon('user', 14) + c.t + '</div>' +
      '<span class="kg-case-m">' + c.m + '</span>' +
      '<div class="kg-mon">' +
        '<div class="kg-mon-h"><span class="kg-mon-dot"></span> MONITOR · LEAD II</div>' +
        '<svg class="kg-ecg" viewBox="0 0 120 34" preserveAspectRatio="none" aria-hidden="true">' +
          '<g class="kg-ecg-track"><path d="' + ecgD() + '"/></g>' +
        '</svg>' +
      '</div>' +
    '</div>';

    if(st.phase === 'class'){
      var assigned = Object.keys(st.ans).length;
      inner += '<div class="kg-hint">' + icon('list', 12) + ' صنّف كل قراءة: في الطبيعي / أعلى / أقل</div>' +
        '<div class="kg-vitals">' + c.v.map(function(v){
          var a = st.ans[v.k];
          return '<button class="kg-vital' + (a?' assigned '+a:'') + (KG.sel===v.k?' sel':'') + '" data-kg="pick" data-v="' + v.k + '">' +
            '<span class="kg-vtag">' + (a ? BIN[a] : '') + '</span>' +
            '<span class="kg-vn">' + v.n + '</span>' +
            '<span class="kg-vv"><bdi>' + v.v + '</bdi><em>' + v.u + '</em></span>' +
          '</button>';
        }).join('') + '</div>' +
        '<div class="kg-bins' + (KG.sel ? ' await' : '') + '">' + ['ok','hi','lo'].map(function(k){
          return '<button class="kg-bin" data-kg="bin" data-v="' + k + '">' + BIN[k] + '</button>';
        }).join('') + '</div>';
      var done = assigned === c.v.length;
      var foot = '<div class="kg-foot"><button class="btn primary' + (done?'':' disabled') + '" ' + (done?'':'disabled') + ' data-kg="todecide">' +
        (done ? 'يلا نشوف القرار' : 'لسه فيه ' + ar(c.v.length - assigned) + ' قراءة') + '</button></div>';
      return shell(g, inner, foot, [st.i, CASES.length]);
    }

    inner += '<div class="kg-case" style="box-shadow:var(--in-sm);background:var(--grad-soft)">' +
      '<div class="kg-case-t">' + icon('question', 14) + c.q + '</div></div>' +
      '<div class="kg-steps">' + c.o.map(function(o, k){
        return '<button class="kg-step' + (st.pick===k?' sel':'') + '" data-kg="decide" data-v="' + k + '">' +
          '<span class="kg-n">' + ar(k+1) + '</span><span>' + o.t + '</span></button>';
      }).join('') + '</div>';
    var foot2 = '<div class="kg-foot"><button class="btn primary' + (st.pick===null?' disabled':'') + '" ' + (st.pick===null?'disabled':'') + ' data-kg="decideGo">' +
      (st.i === CASES.length-1 ? 'شوف النتيجة' : 'الحالة اللي بعدها') + '</button></div>';
    return shell(g, inner, foot2, [st.i, CASES.length]);
  }
  function vitalsFinish(){
    var st = KG.st, pts = 0;
    CASES.forEach(function(cc, ci){
      cc.v.forEach(function(x){ if(st.reviewMap[ci+':'+x.k] === x.a) pts += 8; });
      var corr = cc.o.map(function(o){ return o.ok?1:0; }).indexOf(1);
      if(st.reviewDec[ci] === corr) pts += 10;
    });
    var pct = Math.round(pts);
    var rows = '';
    CASES.forEach(function(c, ci){
      c.v.forEach(function(v){
        var got = st.reviewMap[ci+':'+v.k], ok = got === v.a;
        rows += '<div class="kg-rv"><span class="kg-rv-i ' + (ok?'g':'b') + '">' + (ok?'✓':'✕') + '</span>' +
          '<span class="kg-rv-b"><b>' + c.t.split('—')[1].trim() + ' · ' + v.n + ' ' + v.v + ' ' + v.u + '</b>' +
          '<span>' + (ok ? 'صح — ' + BIN[v.a] + ' · المعدل ' + v.r : 'الصح: <em>' + BIN[v.a] + '</em> · المعدل ' + v.r) + '</span></span></div>';
      });
      var corr = c.o.map(function(o){ return o.ok?1:0; }).indexOf(1);
      var d = st.reviewDec[ci], dok = d === corr;
      rows += '<div class="kg-rv"><span class="kg-rv-i ' + (dok?'g':'b') + '">' + (dok?'✓':'✕') + '</span>' +
        '<span class="kg-rv-b"><b>القرار — ' + c.t.split('—')[1].trim() + '</b>' +
        '<span>' + (dok ? c.o[corr].why : 'الصح: <em>' + c.o[corr].t + '</em> — ' + c.o[corr].why) + '</span></span></div>';
    });
    paint(finish('vitals', pct, rows));
    refreshRing();
  }

  /* ---------- اللعبة ٢ ---------- */
  function startSterile(){
    var idx = STERILE.map(function(_, i){ return i; });
    for(var i=idx.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    var sorted = true;
    for(var k=0;k<idx.length;k++) if(idx[k] !== k) sorted = false;
    if(sorted){ idx.push(idx.shift()); }
    KG.id = 'sterile';
    document.body.classList.add('kg-playing');
    KG.st = { order:idx, checked:false };
    KG.sel = null;
    paint(sterileView());
  }
  function sterileView(){
    var g = gmeta('sterile'), st = KG.st;
    var inner = '';
    if(!st.checked){
      inner += '<div class="kg-hint">' + icon('list', 12) + ' المس خطوة، وبعدين المس المكان اللي عايزها فيه</div>';
    }
    inner += '<div class="kg-steps">';
    st.order.forEach(function(v, pos){
      var cls = '';
      if(st.checked) cls = (v === pos) ? ' ok' : ' bad';
      inner += '<button class="kg-step' + cls + (KG.sel===pos?' sel':'') + '" data-kg="step" data-v="' + pos + '">' +
        '<span class="kg-n">' + ar(pos+1) + '</span><span>' + STERILE[v].s + '</span></button>';
    });
    inner += '</div>';
    if(!st.checked){
      return shell(g, inner, '<div class="kg-foot"><button class="btn primary" data-kg="checkSterile">صحّح الترتيب</button></div>', [0,1]);
    }
    var right = 0;
    st.order.forEach(function(v, pos){ if(v === pos) right++; });
    var pct = Math.round(right / STERILE.length * 100);
    var rows = STERILE.map(function(s, i){
      return '<div class="kg-rv"><span class="kg-rv-i g">' + ar(i+1) + '</span><span class="kg-rv-b"><b>' + s.s + '</b><span>' + s.why + '</span></span></div>';
    }).join('');
    paint(finish('sterile', pct, rows, 'الترتيب الصح والسبب'));
    refreshRing();
  }

  /* ---------- اللعبة ٣ ---------- */
  function startInject(){
    KG.id = 'inject';
    document.body.classList.add('kg-playing');
    KG.st = { i:0, picks:{}, checked:false };
    KG.sel = null;
    paint(injectView());
  }
  function bodySVG(zoneCls){
    function z(site){
      var c = (zoneCls && zoneCls[site]) ? ' ' + zoneCls[site] : '';
      return c;
    }
    function ring(cx, cy, r, site){
      return '<g class="kg-zone' + z(site) + '" data-kg="zone" data-v="' + site + '"><circle class="kg-zring" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></g>';
    }
    return '<svg class="kg-body" viewBox="0 0 200 340" aria-label="رسم جسم">' +
      '<defs>' +
        '<linearGradient id="kgskin" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="#d3dce8"/><stop offset="55%" stop-color="#bcc8d8"/><stop offset="100%" stop-color="#9fadc2"/>' +
        '</linearGradient>' +
        '<linearGradient id="kgskin2" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#c9d3e1"/><stop offset="100%" stop-color="#a8b5c8"/>' +
        '</linearGradient>' +
        '<radialGradient id="kgglow" cx="42%" cy="30%" r="62%">' +
          '<stop offset="0" stop-color="#ffffff" stop-opacity=".6"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<ellipse cx="100" cy="330" rx="54" ry="8" fill="rgba(20,30,45,.14)"/>' +
      '<g stroke="url(#kgskin)" fill="none" stroke-linecap="round">' +
        '<path d="M88 168 C86 210 84 252 84 300" stroke-width="24"/>' +
        '<path d="M112 168 C114 210 116 252 116 300" stroke-width="24"/>' +
        '<path d="M74 78 C64 88 58 112 56 136 C55 156 56 172 58 184" stroke-width="19"/>' +
        '<path d="M126 78 C136 88 142 112 144 136 C145 156 144 172 142 184" stroke-width="19"/>' +
      '</g>' +
      '<path d="M74 74 C74 74 88 64 100 64 C112 64 126 74 126 74 L121 130 C120 150 124 166 124 174 L76 174 C76 166 80 150 79 130 Z" fill="url(#kgskin2)"/>' +
      '<path d="M74 74 C74 74 88 64 100 64 C112 64 126 74 126 74 L121 130 C120 150 124 166 124 174 L76 174 C76 166 80 150 79 130 Z" fill="url(#kgglow)"/>' +
      '<circle cx="100" cy="40" r="21" fill="url(#kgskin2)"/>' +
      '<circle cx="100" cy="40" r="21" fill="url(#kgglow)"/>' +
      '<rect x="93" y="56" width="14" height="12" rx="6" fill="#b3c0d1"/>' +
      '<path d="M100 62 v104" stroke="rgba(30,45,70,.10)" stroke-width="1.4" stroke-dasharray="3 4"/>' +
      ring(74,86,13,'shoulder') + ring(126,86,13,'shoulder') +
      ring(58,120,13,'arm') + ring(142,120,13,'arm') +
      ring(100,134,14,'abdomen') +
      ring(80,160,13,'hip') + ring(120,160,13,'hip') +
      ring(87,216,14,'thigh') + ring(113,216,14,'thigh') +
    '</svg>';
  }
  function injectView(){
    var g = gmeta('inject'), st = KG.st, r = INJ[st.i];
    var zc = {};
    if(st.checked){
      var picked = st.picks[st.i];
      if(picked) zc[picked] = (picked === r.a) ? 'good' : 'bad';
      if(picked !== r.a) zc[r.a] = 'good';
    }
    var inner = '<div class="kg-case">' +
      '<div class="kg-case-t">' + icon('user', 14) + r.t + '</div>' +
      '<span class="kg-case-m">' + r.m + '</span></div>';
    if(!st.checked){
      inner += '<div class="kg-hint">' + icon('target', 12) + ' اسحب السرنجة على المكان الصح في الرسم — أو المس المكان</div>';
    }
    inner += '<div class="kg-bodywrap">' + bodySVG(zc) + '</div>';
    if(!st.checked){
      inner += '<div class="kg-syr' + (KG.sel==='syr'?' sel':'') + '" data-kg="syr">' + syrSVG(16) + ' السرنجة — امسكها وحطها على المكان</div>';
    }
    var picked = st.picks[st.i];
    if(st.checked && picked){
      var ok = picked === r.a;
      inner += '<div class="kg-res" style="margin-top:2px;box-shadow:var(--out-sm);text-align:start">' +
        '<div class="kg-res-t" style="color:' + (ok?'#1f6a4c':'#8f2f3a') + '">' + (ok ? 'إجابة صح ✓' : 'مش المكان الصح') + '</div>' +
        '<span class="kg-res-s">الصح: ' + SITES[r.a] + '</span>' +
        '<p class="kg-res-note">' + r.why + '</p></div>';
    }
    var foot;
    if(!st.checked){
      foot = '<div class="kg-foot"><button class="btn primary' + (picked?'':' disabled') + '" ' + (picked?'':'disabled') + ' data-kg="checkInject">تأكيد المكان</button></div>';
    }else{
      foot = '<div class="kg-foot"><button class="btn primary" data-kg="nextInject">' + (st.i===INJ.length-1 ? 'شوف النتيجة' : 'الطلب اللي بعده') + '</button></div>';
    }
    return shell(g, inner, foot, [st.i, INJ.length]);
  }
  function injectFinish(){
    var right = 0;
    INJ.forEach(function(r, i){ if(KG.st.picks[i] === r.a) right++; });
    var pct = Math.round(right / INJ.length * 100);
    var rows = INJ.map(function(r, i){
      var got = KG.st.picks[i], ok = got === r.a;
      return '<div class="kg-rv"><span class="kg-rv-i ' + (ok?'g':'b') + '">' + (ok?'✓':'✕') + '</span>' +
        '<span class="kg-rv-b"><b>' + r.t.split('—')[1].trim() + '</b><span>' +
        (ok ? 'صح — <em>' + SITES[r.a] + '</em>. ' + r.why
            : 'اخترت ' + (SITES[got]||'—') + '، والصح <em>' + SITES[r.a] + '</em>. ' + r.why) +
        '</span></span></div>';
    }).join('');
    paint(finish('inject', pct, rows));
    refreshRing();
  }

  /* ---------- شاشة النتيجة ---------- */
  function finish(id, pct, rows, secTitle){
    var g = gmeta(id);
    var best = KG.best[id] || 0;
    if(pct > best){ KG.best[id] = pct; ksave(); }
    award(id);
    var C = 2 * Math.PI * 52, off = C * (1 - pct/100);
    var msg = pct >= 90 ? 'ممتاز — إنت ماسك الفصل ده كويس' : pct >= 70 ? 'كويس — راجع النقط اللي تحت' : pct >= 50 ? 'محتاج مراجعة سريعة قبل ما تعيد' : 'خد الفصل تاني وارجع — دي ألعاب تدريب';
    var card = '<div class="kg-res">' +
      '<div class="kg-res-t">نتيجتك في ' + g.n + '</div>' +
      '<span class="kg-res-s">' + msg + '</span>' +
      '<div class="kg-ring"><svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/>' +
        '<circle class="fgc" cx="60" cy="60" r="52" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-kg-ring="' + off.toFixed(1) + '"/></svg>' +
        '<b>' + pct + '<span>من ١٠٠</span></b></div>' +
      '<div style="font-size:calc(15px * var(--fs));letter-spacing:3px;color:#d9a521;margin-top:2px">' + stars(pct) + '</div>' +
      '<p class="kg-res-note">أعلى نتيجة ليك: <b class="num">' + (KG.best[id]||pct) + '٪</b> · النتيجة بتتحفظ على جهازك</p>' +
    '</div>';
    var body = card + (rows ? '<div class="kg-sec-t">' + (secTitle || 'التقييم — إجابة بإجابة') + '</div><div class="kg-rev">' + rows + '</div>' : '');
    var foot = '<div class="kg-foot"><div class="kg-res-acts">' +
      '<button class="btn" data-kg="hub">كل الألعاب</button>' +
      '<button class="btn primary" data-kg="again" data-v="' + id + '">العب تاني</button>' +
    '</div></div>';
    return shell(g, body, foot, [1,1]);
  }
  function refreshRing(){
    var el = document.querySelector('[data-kg-ring]');
    if(!el) return;
    var off = el.getAttribute('data-kg-ring');
    setTimeout(function(){ el.style.strokeDashoffset = off; }, 80);
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-kg]');
    if(!t) return;
    var act = t.getAttribute('data-kg'), v = t.getAttribute('data-v');

    if(act === 'track'){ KG.track = v; paint(hub()); return; }
    if(act === 'open'){
      if(START[v]) START[v]();
      else if(v==='vitals') startVitals(); else if(v==='sterile') startSterile(); else startInject();
      return;
    }
    if(act === 'hub'){ KG.sel=null; KG.st=null; paint(hub()); return; }
    if(act === 'again'){ if(START[v]) START[v](); else if(v==='vitals') startVitals(); else if(v==='sterile') startSterile(); else startInject(); return; }

    if(act === 'pick'){ KG.sel = (KG.sel === v) ? null : v; paint(vitalsView()); return; }
    if(act === 'bin'){
      if(!KG.sel) return;
      KG.st.ans[KG.sel] = v; KG.sel = null; paint(vitalsView()); return;
    }
    if(act === 'todecide'){ KG.st.phase = 'decide'; KG.st.pick = null; paint(vitalsView()); return; }
    if(act === 'decide'){ KG.st.pick = Number(v); paint(vitalsView()); return; }
    if(act === 'decideGo'){
      var st = KG.st, c = CASES[st.i];
      c.v.forEach(function(x){ st.reviewMap[st.i + ':' + x.k] = st.ans[x.k]; });
      st.reviewDec[st.i] = st.pick;
      if(st.i < CASES.length - 1){ st.i++; st.phase='class'; st.ans={}; st.pick=null; paint(vitalsView()); }
      else vitalsFinish();
      return;
    }

    if(act === 'step'){
      var pos = Number(v);
      if(KG.sel === null){ KG.sel = pos; paint(sterileView()); return; }
      if(KG.sel === pos){ KG.sel = null; paint(sterileView()); return; }
      var arr = KG.st.order.slice();
      var item = arr.splice(KG.sel, 1)[0];
      arr.splice(pos, 0, item);
      KG.st.order = arr; KG.sel = null; paint(sterileView()); return;
    }
    if(act === 'checkSterile'){ KG.st.checked = true; KG.sel = null; sterileView(); return; }

    if(act === 'syr'){ KG.sel = (KG.sel==='syr' ? null : 'syr'); paint(injectView()); return; }
    if(act === 'zone'){
      if(KG.st.checked) return;
      KG.st.picks[KG.st.i] = v; KG.sel = null; paint(injectView()); return;
    }
    if(act === 'checkInject'){ KG.st.checked = true; paint(injectView()); return; }
    if(act === 'nextInject'){
      if(KG.st.i < INJ.length - 1){ KG.st.i++; KG.st.checked = false; paint(injectView()); }
      else injectFinish();
      return;
    }
  });

  /* ---------- السحب ---------- */
  var DG = null;
  document.addEventListener('pointerdown', function(e){
    var t = e.target.closest('.kg-vital, .kg-syr');
    if(!t || t.classList.contains('kg-ghost')) return;
    if(KG.st && KG.st.checked) return;
    DG = { el:t, x0:e.clientX, y0:e.clientY, ghost:null, moved:false };
    try{ t.setPointerCapture(e.pointerId); }catch(err){}
  });
  document.addEventListener('pointercancel', kgClean);
  window.addEventListener('hashchange', kgClean);
  window.addEventListener('pagehide', kgClean);
  window.addEventListener('beforeunload', kgClean);
  document.addEventListener('click', function(e){
    if(e.target.closest && e.target.closest('[data-go],[data-back],[data-kg="hub"]')) kgClean();
  }, true);
  window.addEventListener('blur', kgClean);
  document.addEventListener('visibilitychange', function(){ if(document.hidden) kgClean(); });
  document.addEventListener('pointermove', function(e){
    if(!DG) return;
    var dx = e.clientX - DG.x0, dy = e.clientY - DG.y0;
    if(!DG.moved && Math.abs(dx) + Math.abs(dy) < 7) return;
    DG.moved = true;
    if(!DG.ghost){
      var r = DG.el.getBoundingClientRect();
      var gh = DG.el.cloneNode(true);
      gh.classList.add('kg-ghost'); gh.removeAttribute('data-kg');
      gh.style.width = r.width + 'px';
      document.body.appendChild(gh);
      DG.ghost = gh; DG.base = r;
      DG.el.classList.add('kg-dragging');
    }
    DG.ghost.style.transform = 'translate(' + (DG.base.left + dx) + 'px,' + (DG.base.top + dy) + 'px)';
    DG.ghost.style.visibility = 'hidden';
    var over = document.elementFromPoint(e.clientX, e.clientY);
    DG.ghost.style.visibility = '';
    var tgt = over && over.closest ? over.closest('.kg-bin, .kg-zone') : null;
    document.querySelectorAll('.kg-bin.over, .kg-zone.over').forEach(function(x){ if(x !== tgt) x.classList.remove('over'); });
    if(tgt) tgt.classList.add('over');
  }, { passive:false });
  document.addEventListener('pointerup', function(e){
    if(!DG) return;
    var d = DG; DG = null;
    document.querySelectorAll('.kg-bin.over, .kg-zone.over').forEach(function(x){ x.classList.remove('over'); });
    if(d.ghost){ d.ghost.remove(); d.el.classList.remove('kg-dragging'); }
    if(!d.moved || !d.ghost) return; /* الضغط العادي بيتصرف في الكليك */
    var over = document.elementFromPoint(e.clientX, e.clientY);
    var tgt = over && over.closest ? over.closest('.kg-bin, .kg-zone') : null;
    if(!tgt) return;
    if(tgt.classList.contains('kg-bin')){
      var key = d.el.getAttribute('data-v');
      if(KG.st && KG.st.ans){ KG.st.ans[key] = tgt.getAttribute('data-v'); KG.sel = null; paint(vitalsView()); }
    } else {
      if(KG.st && KG.st.picks){ KG.st.picks[KG.st.i] = tgt.getAttribute('data-v'); KG.sel = null; paint(injectView()); }
    }
  });

  /* ---------- الهوك في المنصة ---------- */
  V.games = function(){ return hub(); };
  window.KGAMES = {
    hub: hub, GAMES: GAMES, state: KG,
    register: function(def){ if(!def || !def.meta || !def.start) return; GAMES.push(def.meta); START[def.meta.id] = def.start; },
    api: { paint:paint, shell:shell, finish:finish, ar:ar, icon:icon, refreshRing:refreshRing,
           startGame:function(){ document.body.classList.add('kg-playing'); },
           clearGame:function(){ document.body.classList.remove('kg-playing'); } }
  };
})();
