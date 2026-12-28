/* ============================================================
   الألعاب الدراسية — دفعة ٣
   ١) فيزياء: دائرة الكهرباء (توصيل + قانون أوم)
   ٢) كيمياء: معايرة حمض وقاعدة (نقطة النهاية + حساب التركيز)
   ٣) أحياء: الخلية والدورة الدموية (ترتيب + عضيّات)
   ٤) حاسبات: ترتيب العمليات الحسابية (أولوية + أقواس)
   ٥) حاسبات: منطق البوابات (جدول الصدق)
   بتحتاج games.js (الوحدة الأساسية) قبلها.
   ============================================================ */
(function(){
  var K = window.KGAMES;
  if(!K || !K.api) return;
  var A = K.api, icon = A.icon, ar = A.ar, paint = A.paint, shell = A.shell, finish = A.finish;

  if(!document.getElementById('k3-css')){
    var lk = document.createElement('link');
    lk.id = 'k3-css'; lk.rel = 'stylesheet'; lk.href = 'games3.css?v=9';
    document.head.appendChild(lk);
  }

  /* ---------- أدوات ---------- */
  function rev(ok, t, x){
    return '<div class="kg-rv"><span class="kg-rv-i ' + (ok ? 'g' : 'b') + '">' + (ok ? '✓' : '✕') + '</span>' +
      '<span class="kg-rv-b"><b>' + t + '</b><span>' + x + '</span></span></div>';
  }
  function hint(txt){ return '<div class="k3-hint">' + icon('target', 12) + '<span>' + txt + '</span></div>'; }
  function n2(x){ return (Math.round(x * 10) / 10).toString(); }
  function eq(t){ return '<bdi dir="ltr" style="display:inline-block">' + t + '</bdi>'; }

  /* ============================================================
     ١) دائرة الكهرباء — فيزياء
     ============================================================ */
  var PHY = { id:'phys', track:'sec', n:'دائرة الكهرباء', s:'توصيل · قانون أوم',
    goal:'توصّل دائرة كهربية بسيطة على التوالي (بطارية + مفتاح + لمبة) وتقفل الدايرة، وتستخدم قانون أوم: التيار = الجهد ÷ المقاومة، تظبط المقاومة على تيار مطلوب.',
    ch:'فيزياء · الكهرباء', mins:'٤ دقايق', lvl:'أساسي', art:'bulb' };
  var PS = { step:0, slots:['','',''], sel:'', closed:false, checked:false, R:6, fixed:false };

  var COMP = {
    bat:  { n:'بطارية', svg:'<svg width="24" height="16" viewBox="0 0 24 16"><rect x="1" y="4" width="17" height="8" rx="2" fill="#e6edf7" stroke="#9fb3cd"/><rect x="19" y="6" width="3" height="4" rx="1" fill="#9fb3cd"/><path d="M6 6v4M11 5v6" stroke="#4a6b91" stroke-width="1.6" stroke-linecap="round"/></svg>' },
    sw:   { n:'مفتاح', svg:'<svg width="24" height="16" viewBox="0 0 24 16"><circle cx="5" cy="11" r="2.2" fill="#e6edf7" stroke="#9fb3cd"/><circle cx="19" cy="11" r="2.2" fill="#e6edf7" stroke="#9fb3cd"/><path d="M5 11 L18 4" stroke="#4a6b91" stroke-width="2" stroke-linecap="round"/></svg>' },
    bulb: { n:'لمبة', svg:'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="10" r="6.4" fill="#fff6d8" stroke="#c9a23a" stroke-width="1.6"/><path d="M10 10h4M12 8v4" stroke="#c9a23a" stroke-width="1.4"/><path d="M9.5 17h5M10 20h4" stroke="#9fb3cd" stroke-width="1.8" stroke-linecap="round"/></svg>' }
  };
  var SLOT_OK = ['bat', 'sw', 'bulb'];

  function physSVG(live){
    var lit = live || (PS.checked && PS.slots.join(',') === SLOT_OK.join(',') && PS.closed);
    var I = 6 / PS.R;
    var br = lit ? Math.max(.18, Math.min(1, I / 4)) : 0;   /* السطوع بيتناسب مع التيار */
    var s = '<svg class="k3-circ" viewBox="0 0 320 190" aria-hidden="true">';
    s += '<rect x="34" y="52" width="252" height="104" rx="12" fill="none" stroke="' + (lit ? '#d9a521' : '#8fa6c0') + '" stroke-width="' + (lit ? (2 + br * 2.6).toFixed(1) : '3') + '" opacity="' + (lit ? (0.55 + br * 0.45).toFixed(2) : '1') + '"/>';
    if(lit) s += '<circle cx="160" cy="152" r="' + (18 + br * 30).toFixed(0) + '" fill="#f7d774" opacity="' + (0.10 + br * 0.35).toFixed(2) + '"/>';
    var pos = [[62, 34], [190, 34], [128, 138]];
    pos.forEach(function(p, i){
      var k = PS.slots[i];
      var bad = PS.checked && k && k !== SLOT_OK[i];
      s += '<g class="k3-slot' + (PS.sel && !k ? ' hot' : '') + (bad ? ' bad' : '') + '" data-k3="p-slot" data-v="' + i + '">' +
        '<rect x="' + p[0] + '" y="' + p[1] + '" width="68" height="34" rx="9" fill="' + (k ? '#fff' : 'rgba(255,255,255,.35)') + '" stroke="' + (bad ? '#a63c46' : (k ? '#7f9ec0' : '#b9c8d8')) + '" stroke-dasharray="' + (k ? '0' : '5 4') + '" stroke-width="1.8"/>' +
        (k ? '<g transform="translate(' + (p[0] + 22) + ',' + (p[1] + 9) + ') scale(1)">' + COMP[k].svg + '</g>' : '<text x="' + (p[0] + 34) + '" y="' + (p[1] + 22) + '" text-anchor="middle" font-size="12" fill="#93a7bd">مكان فاضي</text>') +
      '</g>';
    });
    if(lit) s += '<text x="160" y="182" text-anchor="middle" font-size="10" fill="#a8821c">' + (I < 0.8 ? 'اللمبة باهتة — التيار ضعيف' : (I < 1.6 ? 'اللمبة نورها متوسط' : 'اللمبة نوّرت جامد — التيار قوي')) + '</text>';
    return s + '</svg>';
  }

  function physView(){
    if(PS.step === 0){
      var inner = hint('المس القطعة من تحت، وبعدين المس مكانها في الدايرة. لازم الدايرة تبقى مقفولة عشان التيار يمشي.') +
        '<div class="k3-stage">' + physSVG() + '</div>' +
        '<div class="k3-tray">' + ['bat','sw','bulb'].map(function(k){
          return '<button class="k3-comp' + (PS.sel === k ? ' sel' : '') + '" data-k3="p-pick" data-v="' + k + '">' + COMP[k].svg + '<span>' + COMP[k].n + '</span></button>';
        }).join('') + '</div>';
      var full = PS.slots.every(function(x){ return x; });
      var foot;
      if(!PS.checked){
        foot = '<button class="btn primary' + (full ? '' : ' disabled') + '" ' + (full ? '' : 'disabled') + ' data-k3="p-check">تحقّق من التوصيل</button>';
      } else if(PS.slots.join(',') === SLOT_OK.join(',')){
        foot = PS.closed
          ? '<button class="btn primary" data-k3="p-next">التالي: قانون أوم</button>'
          : '<button class="btn primary" data-k3="p-close">اقفل المفتاح</button>';
      } else {
        foot = '<button class="btn primary" data-k3="p-retry">صلّح التوصيل</button>';
      }
      return shell(PHY, inner, '<div class="kg-foot">' + foot + '</div>', [0, 2]);
    }
    /* قانون أوم */
    var I = 6 / PS.R;
    var target = Math.abs(PS.R - 3) < 0.001;
    var inner2 = hint('الجهد ٦ فولت. عايزين التيار يطلع ٢ أمبير. استخدم قانون أوم: التيار = الجهد ÷ المقاومة.') +
      '<div class="k3-stage">' + physSVG(true) + '</div>' +
      '<div class="k3-ohm">' +
        '<div class="k3-ohm-row"><span>الجهد (ج)</span><b class="num">6</b><span>فولت</span></div>' +
        '<div class="k3-ohm-row"><span>المقاومة (م)</span>' +
          '<button class="k3-step" data-k3="p-minus" aria-label="أقل">−</button>' +
          '<b class="num">' + PS.R + '</b>' +
          '<button class="k3-step" data-k3="p-plus" aria-label="أكتر">+</button>' +
          '<span>أوم</span></div>' +
        '<div class="k3-amp"><span>الأميتر</span><b class="num">' + I.toFixed(2) + '</b><span>أمبير</span></div>' +
      '</div>' +
      '<div class="k3-hint2">' + icon('question', 12) + ' التيار = 6 ÷ ' + PS.R + ' = ' + I.toFixed(2) + ' أمبير' + (target ? ' — ده المطلوب' : '') + '</div>';
    var foot2 = target ? '<button class="btn primary" data-k3="p-fix">ثبّت المقاومة</button>'
      : '<button class="btn primary disabled" disabled>لسه مش ٢ أمبير</button>';
    return shell(PHY, inner2, '<div class="kg-foot">' + foot2 + '</div>', [1, 2]);
  }

  function physStart(){
    A.startGame();
    PS = { step:0, slots:['','',''], sel:'', closed:false, checked:false, R:6, fixed:false };
    paint(physView());
  }
  function physFinish(){
    var placed = PS.slots.join(',') === SLOT_OK.join(',');
    var ohm = Math.abs(PS.R - 3) < 0.001;
    var score = (placed ? 35 : 10) + (PS.closed ? 15 : 0) + (ohm ? 50 : 0);
    var rows = rev(placed, 'توصيل الدايرة', placed
      ? 'الترتيب الصح: بطارية ← مفتاح ← لمبة ← رجوع للبطارية. كلهم على التوالي، فالمفتاح بيقطع التيار كله.'
      : 'الترتيب الصح: بطارية ← مفتاح ← لمبة ← رجوع للبطارية. البطارية مصدر الجهد، والمفتاح بيتحكم في مرور التيار، واللمبة هي الحمل.');
    rows += rev(PS.closed, 'قفل الدايرة', PS.closed
      ? 'الدايرة المقفولة بس هي اللي التيار بيمشي فيها. مفتاح مفتوح = تيار صفر واللمبة مطفية.'
      : 'سِبت المفتاح مفتوح، فمفيش تيار واللمبة ما نوّرتش. لازم الدايرة تبقى مقفولة.');
    rows += rev(ohm, 'قانون أوم', eq('التيار = 6 ÷ 3 = 2 A') + ' — لو زوّدت المقاومة التيار بيقل، ولو قلّلتها التيار بيزيد.');
    paint(finish('phys', score, rows));
    A.refreshRing();
  }

  /* ============================================================
     ٢) معايرة حمض وقاعدة — كيمياء
     ============================================================ */
  var CHE = { id:'chem', track:'sec', n:'معايرة حمض وقاعدة', s:'تجهيز · نقطة النهاية · تركيز',
    goal:'تجهّز أدوات المعايرة، تضيف القاعدة نقطة بنقطة لحد نقطة النهاية، تقرأ الحجم من أسفل تقوّس السحّاحة، وتحسب تركيز الحمض من c₁V₁ = c₂V₂.',
    ch:'كيمياء · المعايرة', mins:'٥ دقايق', lvl:'متوسط', art:'flask' };
  var CH = { step:0, setup:0, u:0, stopped:false, read:'', calc:'' };
  var END_U = 40;   /* 40 × 0.5 مل = 20 مل */
  var SETUP = [
    { t:'اسحب ٢٥ مل من الحمض بالبِبيت وحطهم في الفلاسكة', d:'البِبيت المِعياري بيدّي حجم ثابت ومضبوط — وده اللي بيخلّي الحساب في الآخر صح.' },
    { t:'أضف ٢–٣ نقط من دليل الفينولفثالين', d:'الدليل عديم اللون في الوسط الحمضي، وبيبقى وردي في القاعدي — فبيقولك إمتى التفاعل خلص.' },
    { t:'املأ السحّاحة بقاعدة تركيزها ٠٫١ مولر وصقّها', d:'السحّاحة بتتقرأ من أعلى لتحت (الصفر فوق)، والحجم اللي بتاخده = القراءة النهائية − الابتدائية.' }
  ];

  function flaskSVG(){
    var ml = CH.u / 2;
    var col = CH.u === 0 ? 'rgba(180,205,230,.35)'
      : (CH.u < END_U - 1 ? 'rgba(190,215,240,.45)'
      : (CH.u === END_U - 1 ? 'rgba(232,120,160,.28)'
      : (CH.u === END_U ? 'rgba(232,120,160,.55)' : 'rgba(200,40,110,.72)')));
    var flash = CH.u === END_U - 1 ? ' k3-flash' : '';
    var fill = Math.min(1, 0.18 + ml / 60);
    return '<svg class="k3-flask" viewBox="0 0 240 200" aria-hidden="true">' +
      '<rect x="104" y="10" width="18" height="70" rx="4" fill="rgba(255,255,255,.6)" stroke="#9fb3cd"/>' +
      '<rect x="106" y="' + (12 + (CH.u / 60) * 60) + '" width="14" height="' + Math.max(2, 68 - (CH.u / 60) * 60) + '" rx="3" fill="#8fb6d8"/>' +
      '<path d="M113 80 v16" stroke="#8fb6d8" stroke-width="2"/>' +
      '<circle class="k3-drop' + (CH.u % 2 ? '' : ' alt') + '" cx="113" cy="98" r="3" fill="#8fb6d8"/>' +
      '<path d="M90 106 h46 l20 50 a9 9 0 0 1 -8 12 h-70 a9 9 0 0 1 -8 -12 z" fill="' + col + '" stroke="#9fb3cd" stroke-width="1.6" class="' + flash + '"/>' +
      '<text x="196" y="26" font-size="9" fill="#8b9db2">سحّاحة</text>' +
      '<text x="120" y="182" text-anchor="middle" font-size="9" fill="#8b9db2">25 مل حمض + دليل</text>' +
    '</svg>';
  }

  function buretteSVG(){
    var s2 = '<svg class="k3-flask" viewBox="0 0 240 200" aria-hidden="true">';
    s2 += '<rect x="104" y="14" width="22" height="150" rx="5" fill="rgba(255,255,255,.65)" stroke="#9fb3cd" stroke-width="1.6"/>';
    /* سائل من فوق لحد 20 */
    s2 += '<rect x="107" y="17" width="16" height="33" rx="3" fill="#8fb6d8"/>';
    /* التقوّس */
    s2 += '<path d="M107 50 q8 7 16 0" fill="#6fa3cc" stroke="#4f86b3" stroke-width="1.2"/>';
    /* تدريجات */
    for(var i=0;i<=8;i++){
      var y = 17 + i * 16.5;
      var lab = 18 + i;
      s2 += '<path d="M126 ' + y + ' h' + (i % 2 === 0 ? 12 : 7) + '" stroke="#9fb3cd" stroke-width="1"/>';
      if(i % 2 === 0) s2 += '<text x="142" y="' + (y + 3) + '" font-size="8" fill="#8b9db2">' + lab + '</text>';
    }
    s2 += '<path d="M113 164 v14" stroke="#8fb6d8" stroke-width="2"/>';
    s2 += '<text x="60" y="196" font-size="8.5" fill="#8b9db2">اقرأ من أسفل التقوّس</text>';
    s2 += '</svg>';
    return s2;
  }

  function phOf(u){
    var v = u / 2;                       /* مل */
    if(u >= END_U + 1) return 11.6 + Math.min(0.8, (u - END_U - 1) * 0.02);
    if(u === END_U) return 7;
    if(u === END_U - 1) return 4.6;
    return 1.3 + Math.min(0.9, v * 0.02);
  }
  function phBar(u){
    var ph = phOf(u);
    var pct = Math.max(2, Math.min(98, ph / 14 * 100));
    var col = ph < 5 ? '#d9694a' : (ph < 8 ? '#5aa06f' : '#3f7fbf');
    return '<div class="k3-ph"><span>pH</span><b class="num" style="color:' + col + '">' + ph.toFixed(1) + '</b>' +
      '<span class="k3-phbar"><i style="width:' + pct.toFixed(0) + '%;background:' + col + '"></i></span>' +
      '<em>' + (ph < 5 ? 'حمضي' : (ph < 8 ? 'متعادل' : 'قاعدي')) + '</em></div>';
  }
  function chemView(){
    /* ١ — تجهيز */
    if(CH.step === 0){
      var inner = hint('قبل أي معايرة لازم تجهّز الأدوات بالترتيب. المس الخطوة اللي بعدها.') +
        '<div class="kg-steps">' + SETUP.map(function(x, i){
          var done = CH.setup > i, now = CH.setup === i;
          return '<button class="kg-step' + (done ? ' ok' : (now ? ' sel' : '')) + '" data-k3="c-setup" data-v="' + i + '">' +
            '<span class="kg-n">' + (done ? '✓' : ar(i + 1)) + '</span><span><b>' + x.t + '</b><br><span class="k3-sub">' + x.d + '</span></span></button>';
        }).join('') + '</div>';
      var foot = CH.setup >= SETUP.length ? '<button class="btn primary" data-k3="c-next">ابدأ المعايرة</button>'
        : '<button class="btn primary disabled" disabled>كمّل التجهيز الأول</button>';
      return shell(CHE, inner, '<div class="kg-foot">' + foot + '</div>', [0, 4]);
    }
    /* ٢ — إضافة القاعدة */
    if(CH.step === 1){
      var ml = CH.u / 2;
      var inner2 = hint('أضف القاعدة نص مل كل مرة، واقف أول ما اللون الوردي الباهت يثبت — ده نقطة النهاية.') +
        '<div class="k3-stage">' + flaskSVG() + '</div>' +
        '<div class="k3-read"><span>الحجم المضاف من القاعدة</span><b class="num">' + n2(ml) + '</b><span>مل</span></div>' + phBar(CH.u);
      var foot2;
      if(!CH.stopped){
        foot2 = '<div class="k3-two"><button class="btn" data-k3="c-drop">أضف ٠٫٥ مل</button>' +
          '<button class="btn primary" data-k3="c-stop">قف — نقطة النهاية</button></div>';
      } else {
        foot2 = '<button class="btn primary" data-k3="c-next">التالي: اقرأ السحّاحة</button>';
      }
      return shell(CHE, inner2, '<div class="kg-foot">' + foot2 + '</div>', [1, 4]);
    }
    /* ٣ — قراءة السحّاحة */
    if(CH.step === 2){
      var inner3 = hint('بص على السحّاحة: السائل واقف عند ٢٠ مل. اقرأ من أسفل التقوّس — إيه القراءة الصح؟') +
        '<div class="k3-stage">' + buretteSVG() + '</div>' +
        '<div class="kg-steps">' + [['20.00', true], ['20.50', false], ['19.50', false], ['2.00', false]].map(function(o, i){
          return '<button class="kg-step' + (CH.read === String(i) ? ' sel' : '') + '" data-k3="c-read" data-v="' + i + '">' +
            '<span class="kg-n">' + ar(i + 1) + '</span><span>القراءة <b class="num" dir="ltr">' + o[0] + '</b> مل</span></button>';
        }).join('') + '</div>';
      var foot3 = CH.read === '' ? '<button class="btn primary disabled" disabled>اختار القراءة</button>'
        : '<button class="btn primary" data-k3="c-next">التالي: احسب التركيز</button>';
      return shell(CHE, inner3, '<div class="kg-foot">' + foot3 + '</div>', [2, 4]);
    }
    /* ٤ — الحساب */
    var opts = [['0.08', true], ['0.125', false], ['0.05', false]];
    var inner4 = hint('القاعدة تركيزها ٠٫١ مولر وحجمها ٢٠ مل، والحمض حجمه ٢٥ مل. احسب تركيز الحمض.') +
      '<div class="k3-eq">c₁ × V₁ = c₂ × V₂</div>' +
      '<div class="kg-steps">' + opts.map(function(o, i){
        return '<button class="kg-step' + (CH.calc === String(i) ? ' sel' : '') + '" data-k3="c-calc" data-v="' + i + '">' +
          '<span class="kg-n">' + ar(i + 1) + '</span><span>تركيز الحمض = <b class="num">' + o[0] + '</b> مولر</span></button>';
      }).join('') + '</div>';
    var foot4 = CH.calc === '' ? '<button class="btn primary disabled" disabled>اختار إجابة</button>'
      : '<button class="btn primary" data-k3="c-fin">شوف النتيجة</button>';
    return shell(CHE, inner4, '<div class="kg-foot">' + foot4 + '</div>', [3, 4]);
  }

  function chemStart(){
    A.startGame();
    CH = { step:0, setup:0, u:0, stopped:false, read:'', calc:'' };
    paint(chemView());
  }
  function chemFinish(){
    var d = Math.abs(CH.u - END_U);
    var ptScore = d === 0 ? 40 : (d <= 1 ? 26 : (d <= 3 ? 14 : 4));
    var readOk = CH.read === '0';
    var calcOk = CH.calc === '0';
    var score = ptScore + (readOk ? 15 : 0) + (calcOk ? 45 : 0);
    var ptTxt = d === 0 ? 'وقفت عند ٢٠ مل بالظبط — أول تغيّر لون باهت ثابت هو نقطة النهاية، وأي زيادة بعد كده تجاوز بيغلط الحساب.'
      : (CH.u < END_U ? 'وقفت قبل نقطة النهاية عند ' + n2(CH.u / 2) + ' مل — اللون لسه ما اتغيّرش، فالتفاعل ما كملش.'
        : 'كمّلت بعد نقطة النهاية لحد ' + n2(CH.u / 2) + ' مل — الزيادة دي بتخلّي الحجم المقروء أكبر من الحقيقي.');
    var rows = rev(true, 'تجهيز الأدوات', 'البِبيت بياخد ٢٥ مل بالظبط، والدليل بيتحدد لونه بالفينولفثالين، والسحّاحة بتتملي بقاعدة معلومة التركيز — كده المجهول واحد بس.') +
      rev(d === 0, 'نقطة النهاية', ptTxt) +
      rev(readOk, 'قراءة السحّاحة', 'القراءة من أسفل التقوّس = 20.00 مل. الحجم المستهلك = القراءة النهائية − الابتدائية، ولازم تقرأ بعينك مش من الرقم اللي على الشاشة.') +
      rev(calcOk, 'حساب التركيز', eq('c₁V₁ = c₂V₂') + ' ⟶ ' + eq('0.1 × 20 = c × 25') + ' ⟶ ' + eq('c = 0.08 M') + ' — عدد مولات القاعدة عند نقطة النهاية بيساوي عدد مولات الحمض (تفاعل ١ إلى ١).');
    paint(finish('chem', score, rows));
    A.refreshRing();
  }

  /* ============================================================
     ٣) الخلية والدورة الدموية — أحياء
     ============================================================ */
  var BIO = { id:'bio', track:'sec', n:'الخلية والدورة الدموية', s:'ترتيب المسار · عضيّات',
    goal:'ترتّب مسار الدم في الدورة الدموية الصغرى والكبرى من الجسم للرئتين ويرجع، وتعرف وظيفة كل عضيّة في الخلية (ميتوكوندريا، نواة، ريبوسومات، كلوروبلاست).',
    ch:'أحياء · الخلية والجهاز الدوري', mins:'٤ دقايق', lvl:'أساسي', art:'cell' };
  var BLOOD = [
    { k:'ra', n:'الأذين الأيمن' }, { k:'rv', n:'البطين الأيمن' }, { k:'lu', n:'الرئتين' },
    { k:'la', n:'الأذين الأيسر' }, { k:'lv', n:'البطين الأيسر' }, { k:'bd', n:'باقي الجسم' }
  ];
  var ORGANELLES = [
    { k:'mito', n:'الميتوكوندريا', q:'إيه العضيّة اللي بتطلع طاقة الخلية (ATP) من الجلوكوز؟', why:'الميتوكوندريا هي بيت الطاقة: بتعمل التنفس الخلوي وتطلع ATP.' },
    { k:'nuc', n:'النواة', q:'إيه العضيّة اللي بتحفظ المادة الوراثية (DNA) وبتتحكم في الخلية؟', why:'النواة فيها الكروموسومات والـDNA، ومنها بتتصدر أوامر الخلية.' },
    { k:'rib', n:'الريبوسومات', q:'إيه العضيّة اللي بتبني البروتين؟', why:'الريبوسومات هي مصنع البروتين، وبتقرأ الشفرة الجاية من النواة.' }
  ];
  var BS = { step:0, order:[], checked:false, i:0, hits:{} };

  function cellSVG(){
    var pos = { mito:[72, 96], nuc:[150, 84], rib:[206, 128], chl:[104, 150] };
    var s = '<svg class="k3-cell" viewBox="0 0 260 210" aria-hidden="true">' +
      '<ellipse cx="130" cy="108" rx="116" ry="92" fill="rgba(126,240,189,.10)" stroke="#8fc9ae" stroke-width="2.4"/>';
    s += '<ellipse cx="' + pos.nuc[0] + '" cy="' + pos.nuc[1] + '" rx="30" ry="26" fill="rgba(160,190,255,.35)" stroke="#7f9ec0" stroke-width="1.8"/>';
    s += '<ellipse cx="' + pos.mito[0] + '" cy="' + pos.mito[1] + '" rx="26" ry="15" fill="rgba(240,180,120,.35)" stroke="#c9954a" stroke-width="1.8"/>';
    s += '<ellipse cx="' + pos.chl[0] + '" cy="' + pos.chl[1] + '" rx="22" ry="14" fill="rgba(126,220,150,.35)" stroke="#5aa06f" stroke-width="1.8"/>';
    [0, 1, 2].forEach(function(i){
      s += '<circle cx="' + (pos.rib[0] + i * 12) + '" cy="' + (pos.rib[1] + (i % 2) * 9) + '" r="5.5" fill="rgba(220,140,200,.5)" stroke="#b06a9c" stroke-width="1.4"/>';
    });
    s += '</svg>';
    return s;
  }
  function cellHot(){
    var pos = { mito:[72, 96], nuc:[150, 84], rib:[206, 128], chl:[104, 150] };
    var names = { mito:'الميتوكوندريا', nuc:'النواة', rib:'الريبوسومات', chl:'الكلوروبلاست' };
    return '<div class="k3-hots">' + Object.keys(pos).map(function(k){
      var st = BS.hits[k];
      return '<button class="k3-hot' + (st === 'g' ? ' g' : (st === 'b' ? ' b' : '')) + '" data-k3="b-org" data-v="' + k + '">' + names[k] + '</button>';
    }).join('') + '</div>';
  }

  function bioView(){
    if(BS.step === 0){
      var inner = hint('المس الأجزاء بالترتيب اللي الدم بيمشي بيه: من الجسم للرئتين ويرجع للجسم.') +
        '<div class="kg-steps">' + BLOOD.map(function(b){
          var i = BS.order.indexOf(b.k);
          return '<button class="kg-step' + (i > -1 ? ' sel' : '') + '" data-k3="b-blood" data-v="' + b.k + '">' +
            '<span class="kg-n">' + (i > -1 ? ar(i + 1) : '·') + '</span><span>' + b.n + '</span></button>';
        }).join('') + '</div>';
      var full = BS.order.length === BLOOD.length;
      var foot = BS.checked ? '<button class="btn primary" data-k3="b-next">التالي: عضيّات الخلية</button>'
        : '<button class="btn primary' + (full ? '' : ' disabled') + '" ' + (full ? '' : 'disabled') + ' data-k3="b-check">تحقّق من الترتيب</button>';
      return shell(BIO, inner, '<div class="kg-foot">' + foot + '</div>', [0, 2]);
    }
    var q = ORGANELLES[Math.min(BS.i, ORGANELLES.length - 1)];
    var inner2 = hint(q.q) + '<div class="k3-stage">' + cellSVG() + '</div>' + cellHot();
    var foot2 = BS.i >= ORGANELLES.length ? '<button class="btn primary" data-k3="b-fin">شوف النتيجة</button>' : '';
    return shell(BIO, inner2, '<div class="kg-foot">' + foot2 + '</div>', [1, 2]);
  }

  function bioStart(){
    A.startGame();
    BS = { step:0, order:[], checked:false, i:0, hits:{} };
    paint(bioView());
  }
  function bioFinish(){
    var right = BS.order.join(',') === BLOOD.map(function(b){ return b.k; }).join(',');
    var inPlace = 0;
    BLOOD.forEach(function(b, i){ if(BS.order[i] === b.k) inPlace++; });
    var oks = 0;
    ORGANELLES.forEach(function(o){ if(BS.hits[o.k] === 'g') oks++; });
    var score = (right ? 50 : Math.round(inPlace / BLOOD.length * 40)) + Math.round(oks / ORGANELLES.length * 50);
    var rows = rev(right, 'ترتيب الدورة الدموية',
      'الصح: الجسم ← الأذين الأيمن ← البطين الأيمن ← الرئتين (دورة صغرى) ← الأذين الأيسر ← البطين الأيسر ← الجسم (دورة كبرى). القلب بيضخ الدم في اتجاه واحد بسبب الصمامات.') +
      ORGANELLES.map(function(o){
        return rev(BS.hits[o.k] === 'g', o.n, o.why);
      }).join('');
    paint(finish('bio', score, rows));
    A.refreshRing();
  }

  /* ============================================================
     ٤) ترتيب العمليات الحسابية — حاسبات
     ============================================================ */
  var OPS = { id:'ops', track:'cs', n:'ترتيب العمليات', s:'أولوية العمليات · أقواس',
    goal:'يطبّق ترتيب أولوية العمليات الحسابية (الأقواس، الأس، الضرب والقسمة من الشمال لليمين، ثم الجمع والطرح)، ويعرف أثر الأقواس على الناتج.',
    ch:'حاسبات ومعلومات · أساسيات حسابية', mins:'٣ دقايق', lvl:'أساسي', art:'calc' };
  var OS = { step:0, seq:[], checked:false, br:[], pick:'' };
  var OPSEQ = ['mul', 'div', 'add', 'sub'];
  var OPN = { mul:'×', div:'÷', add:'+', sub:'−' };

  function opsView(){
    if(OS.step === 0){
      var inner = hint('المس العمليات بالترتيب اللي المفروض تتحسب بيه، مش بالترتيب المكتوب.') +
        '<div class="k3-expr">8 + 4 × 3 − 6 ÷ 2</div>' +
        '<div class="k3-ops">' + OPSEQ.map(function(k){
          var i = OS.seq.indexOf(k);
          return '<button class="k3-op' + (i > -1 ? ' on' : '') + '" data-k3="o-op" data-v="' + k + '">' + OPN[k] +
            (i > -1 ? '<i>' + ar(i + 1) + '</i>' : '') + '</button>';
        }).join('') + '</div>';
      var full = OS.seq.length === 4;
      var foot = OS.checked ? '<button class="btn primary" data-k3="o-next">التالي: الأقواس</button>'
        : '<button class="btn primary' + (full ? '' : ' disabled') + '" ' + (full ? '' : 'disabled') + ' data-k3="o-check">تحقّق من الترتيب</button>';
      return shell(OPS, inner, '<div class="kg-foot">' + foot + '</div>', [0, 2]);
    }
    var nums = ['8', '4', '3', '6', '2'];
    var expr = nums.map(function(n, i){
      var on = OS.br.indexOf(String(i)) > -1;
      return '<button class="k3-num' + (on ? ' on' : '') + '" data-k3="o-num" data-v="' + i + '">' + n + '</button>' +
        (i === 0 ? ' + ' : i === 1 ? ' ) × ' : i === 2 ? ' − ' : i === 3 ? ' ÷ ' : '');
    }).join('');
    if(OS.br.length === 2){
      var a = Math.min(+OS.br[0], +OS.br[1]), b = Math.max(+OS.br[0], +OS.br[1]);
      expr = nums.map(function(n, i){
        var pre = (i === a ? '( ' : ''), post = (i === b ? ' )' : '');
        return pre + '<button class="k3-num on" data-k3="o-num" data-v="' + i + '">' + n + '</button>' + post +
          (i === 0 ? ' + ' : i === 1 ? ' × ' : i === 2 ? ' − ' : i === 3 ? ' ÷ ' : '');
      }).join('');
    }
    var opts = [['33', true], ['30', false], ['21', false], ['12', false]];
    var inner2 = hint('حطّ أقواس حوالين العملية اللي عايزها تتحسب الأول (المس رقمين)، وبعدين اختار الناتج.') +
      '<div class="k3-expr sm">' + expr + '</div>' +
      '<div class="kg-steps">' + opts.map(function(o, i){
        return '<button class="kg-step' + (OS.pick === String(i) ? ' sel' : '') + '" data-k3="o-ans" data-v="' + i + '">' +
          '<span class="kg-n">' + ar(i + 1) + '</span><span>الناتج = <b class="num">' + o[0] + '</b></span></button>';
      }).join('') + '</div>';
    var foot2 = (OS.br.length === 2 && OS.pick !== '') ? '<button class="btn primary" data-k3="o-fin">شوف النتيجة</button>'
      : '<button class="btn primary disabled" disabled>كمّل الأقواس والإجابة</button>';
    return shell(OPS, inner2, '<div class="kg-foot">' + foot2 + '</div>', [1, 2]);
  }

  function opsStart(){
    A.startGame();
    OS = { step:0, seq:[], checked:false, br:[], pick:'' };
    paint(opsView());
  }
  function opsFinish(){
    var seqOk = OS.seq.join(',') === OPSEQ.join(',');
    var brOk = OS.br.length === 2 && Math.min(+OS.br[0], +OS.br[1]) === 0 && Math.max(+OS.br[0], +OS.br[1]) === 1;
    var ansOk = OS.pick === '0';
    var score = (seqOk ? 50 : 15) + (brOk ? 25 : 0) + (ansOk ? 25 : 0);
    var rows = rev(seqOk, 'أولوية العمليات',
      'الترتيب الصح: الضرب والقسمة الأول (من الشمال لليمين) ← بعدين الجمع والطرح. يعني ' + eq('4×3=12') + ' و ' + eq('6÷2=3') + '، وبعدها ' + eq('8+12−3=17') + '.') +
      rev(brOk, 'مكان الأقواس', brOk ? 'الأقواس حوالين (8 + 4) بتخلي الجمع يتحسب الأول، فالناتج بيتغيّر.' : 'الأقواس مكانها الصح حوالين 8 + 4 — أول عمليتين في التعبير.') +
      rev(ansOk, 'الناتج النهائي', eq('(8+4) × 3 − 6 ÷ 2 = 12 × 3 − 3 = 33') + ' — لاحظ إن نفس الأرقام بناتج مختلف لما الأقواس مكانها يتغيّر.');
    paint(finish('ops', score, rows));
    A.refreshRing();
  }

  /* ============================================================
     ٥) منطق البوابات — حاسبات
     ============================================================ */
  var GAT = { id:'gates', track:'cs', n:'منطق البوابات', s:'جدول الصدق · AND / OR',
    goal:'يقرأ جدول الصدق ويختار البوابة المنطقية المناسبة (AND / OR / NOT / NAND) عشان مخرجات الدايرة تطابق الجدول.',
    ch:'حاسبات ومعلومات · منطق رقمي', mins:'٣ دقايق', lvl:'متوسط', art:'gate' };
  var ROWS = [[0, 0], [0, 1], [1, 0], [1, 1]];
  var ROUNDS = [
    { t:'الدور الأول', want:'and', out:[0, 0, 0, 1], why:'البوابة AND مخرجها ١ بس لما المدخلين الاتنين ١. أي صفر في أي مدخل بيخلّي المخرج صفر.' },
    { t:'الدور التاني', want:'or', out:[0, 1, 1, 1], why:'البوابة OR مخرجها ١ لو أي مدخل ١. المخرج بيبقى صفر بس لما الاتنين صفر.' }
  ];
  var GS = { step:0, gate:'', checked:false };

  function gateOut(g, a, b){
    if(g === 'and') return a && b ? 1 : 0;
    if(g === 'or') return a || b ? 1 : 0;
    if(g === 'not') return a ? 0 : 1;
    if(g === 'nand') return a && b ? 0 : 1;
    return null;
  }
  function gateView(){
    var R = ROUNDS[GS.step];
    var outs = ROWS.map(function(r){ return GS.gate ? gateOut(GS.gate, r[0], r[1]) : null; });
    var match = GS.gate && outs.every(function(o, i){ return o === R.out[i]; });
    var inner = hint('دي مخرجات مطلوبة من الدايرة (عمود «المطلوب»). اختار البوابة اللي مخرجها يطابقها في الأربع حالات.') +
      '<div class="k3-tt"><div class="k3-tt-h"><span>A</span><span>B</span><span>المطلوب</span><span>مخرج البوابة</span></div>' +
      ROWS.map(function(r, i){
        var o = outs[i];
        var cls = o === null ? '' : (o === R.out[i] ? ' g' : ' b');
        return '<div class="k3-tt-r"><span class="num">' + r[0] + '</span><span class="num">' + r[1] + '</span>' +
          '<span class="num k3-req">' + R.out[i] + '</span>' +
          '<span class="num k3-y' + cls + '">' + (o === null ? '?' : o) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="k3-gates">' + ['and', 'or', 'not', 'nand'].map(function(g){
        return '<button class="k3-gate' + (GS.gate === g ? ' on' : '') + '" data-k3="g-gate" data-v="' + g + '">' + g.toUpperCase() + '</button>';
      }).join('') + '</div>' +
      '<div class="k3-note2">' + (GS.gate ? (match ? '✓ كل المخرجات طابقت المطلوب' : 'لسه مخرج أو أكتر مش مطابق') : 'اختار بوابة عشان تشوف مخرجها') + '</div>';
    var foot = match ? '<button class="btn primary" data-k3="g-ok">' + (GS.step === 0 ? 'كمّل للدور التاني' : 'شوف النتيجة') + '</button>'
      : '<button class="btn primary disabled" disabled>لسه مفيش تطابق</button>';
    return shell(GAT, inner, '<div class="kg-foot">' + foot + '</div>', [GS.step, 2]);
  }
  function gateStart(){
    A.startGame();
    GS = { step:0, gate:'', checked:false };
    paint(gateView());
  }
  function gateFinish(){
    var rows = ROUNDS.map(function(R){
      return rev(true, R.t + ' — ' + R.want.toUpperCase(), R.why);
    }).join('');
    paint(finish('gates', 100, rows));
    A.refreshRing();
  }

  /* ---------- تسجيل الألعاب ---------- */
  K.register({ meta:PHY, start:physStart });
  K.register({ meta:CHE, start:chemStart });
  K.register({ meta:BIO, start:bioStart });
  K.register({ meta:OPS, start:opsStart });
  K.register({ meta:GAT, start:gateStart });

  /* ---------- أحداث الدفعة ---------- */
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-k3]');
    if(!t) return;
    var act = t.getAttribute('data-k3'), v = t.getAttribute('data-v'), g = act.split('-')[0], a = act.slice(2);

    /* فيزياء */
    if(g === 'p'){
      if(a === 'pick'){ PS.sel = (PS.sel === v ? '' : v); paint(physView()); return; }
      if(a === 'slot'){ if(PS.checked) return; if(PS.sel){ PS.slots[+v] = PS.sel; PS.sel = ''; paint(physView()); } return; }
      if(a === 'check'){ PS.checked = true; paint(physView()); return; }
      if(a === 'retry'){ PS.checked = false; PS.slots = ['', '', '']; PS.closed = false; paint(physView()); return; }
      if(a === 'close'){ PS.closed = true; paint(physView()); return; }
      if(a === 'next'){ PS.step = 1; paint(physView()); return; }
      if(a === 'plus'){ PS.R = Math.min(10, PS.R + 1); paint(physView()); return; }
      if(a === 'minus'){ PS.R = Math.max(1, PS.R - 1); paint(physView()); return; }
      if(a === 'fix'){ PS.fixed = true; physFinish(); return; }
    }
    /* كيمياء */
    if(g === 'c'){
      if(a === 'setup'){ if(+v === CH.setup && CH.setup < SETUP.length) CH.setup++; paint(chemView()); return; }
      if(a === 'drop'){ if(CH.u < 60) CH.u++; paint(chemView()); return; }
      if(a === 'stop'){ CH.stopped = true; paint(chemView()); return; }
      if(a === 'next'){ if(CH.step < 3){ CH.step++; paint(chemView()); } return; }
      if(a === 'read'){ CH.read = v; paint(chemView()); return; }
      if(a === 'calc'){ CH.calc = v; paint(chemView()); return; }
      if(a === 'fin'){ chemFinish(); return; }
    }
    /* أحياء */
    if(g === 'b'){
      if(a === 'blood'){
        if(BS.checked) return;
        var i = BS.order.indexOf(v);
        if(i > -1) BS.order.splice(i, 1); else BS.order.push(v);
        paint(bioView()); return;
      }
      if(a === 'check'){ BS.checked = true; paint(bioView()); return; }
      if(a === 'next'){ BS.step = 1; paint(bioView()); return; }
      if(a === 'org'){
        if(BS.i >= ORGANELLES.length) return;
        var q = ORGANELLES[BS.i];
        if(v === q.k) BS.hits[q.k] = 'g'; else BS.hits[v] = 'b';
        BS.i++;
        paint(bioView()); return;
      }
      if(a === 'fin'){ bioFinish(); return; }
    }
    /* عمليات */
    if(g === 'o'){
      if(a === 'op'){
        if(OS.checked) return;
        var j = OS.seq.indexOf(v);
        if(j > -1) OS.seq.splice(j, 1); else OS.seq.push(v);
        paint(opsView()); return;
      }
      if(a === 'check'){ OS.checked = true; paint(opsView()); return; }
      if(a === 'next'){ OS.step = 1; paint(opsView()); return; }
      if(a === 'num'){
        var k = OS.br.indexOf(v);
        if(k > -1) OS.br.splice(k, 1);
        else { if(OS.br.length >= 2) OS.br.shift(); OS.br.push(v); }
        paint(opsView()); return;
      }
      if(a === 'ans'){ OS.pick = v; paint(opsView()); return; }
      if(a === 'fin'){ opsFinish(); return; }
    }
    /* بوابات */
    if(g === 'g'){
      if(a === 'gate'){ GS.gate = v; paint(gateView()); return; }
      if(a === 'ok'){
        if(GS.step === 0){ GS.step = 1; GS.gate = ''; paint(gateView()); }
        else gateFinish();
        return;
      }
    }
  });
})();
