/* ============================================================
   الألعاب الدراسية — دفعة ٢
   ١) مساحة وخرائط: خريطة الموقع (مقياس + منسوب + مسار) مع مجسّم 3D
   ٢) حاسبات ومعلومات: شبكة الأكاديمية (توصيل أجهزة + تشخيص عطل) بمشهد 3D
   بتحتاج games.js (الوحدة الأساسية) قبلها.
   ============================================================ */
(function(){
  var K = window.KGAMES;
  if(!K || !K.api) return;
  var A = K.api, icon = A.icon, ar = A.ar, paint = A.paint, shell = A.shell, finish = A.finish;

  /* ستايل الدفعة */
  if(!document.getElementById('k2-css')){
    var lk = document.createElement('link');
    lk.id = 'k2-css'; lk.rel = 'stylesheet'; lk.href = 'games2.css?v=4';
    document.head.appendChild(lk);
  }

  /* ============================================================
     ١) خريطة الموقع — مساحة وخرائط
     ============================================================ */
  var SMAP = {
    id:'map', track:'surv', n:'خريطة الموقع', s:'مقياس · منسوب · مسار',
    goal:'تقرأ خريطة بخطوط الكنترور: تقيس مسافة بالمقياس، تحدّد المنسوب من الخطوط، وترسم مسار آمن بين نقطتين.',
    ch:'مساحة وخرائط · قراءة الخرائط', mins:'٤ دقايق', lvl:'أساسي', art:'map'
  };
  var SM = { step:0, measured:false, selA:false, pick:'', elevPick:'', picked:[], checked:false, score:0 };
  var MAPW = 320, MAPH = 300;
  var CMPERU = 1 / 40;                 /* 1 سم = 40 وحدة على الخريطة */
  var A_PT = [95, 235], B_PT = [215, 235];
  var ELEV_PTS = [
    { k:'n1', x:105, y:112, t:'ن١' },
    { k:'n2', x:138, y:120, t:'ن٢' },
    { k:'n3', x:195, y:120, t:'ن٣' }
  ];
  var ROUTE_PTS = [
    { k:'camp',  x:78,  y:266, t:'المخيم' },
    { k:'peak',  x:105, y:120, t:'القمة' },
    { k:'bridge',x:246, y:150, t:'الكوبري' },
    { k:'st',    x:284, y:62,  t:'المحطة' }
  ];

  function dist(a, b){ return Math.sqrt((a[0]-b[0])*(a[0]-b[0]) + (a[1]-b[1])*(a[1]-b[1])); }

  function mapSVG(){
    var line = '';
    if(SM.measured && SM.step === 0) line = '<line x1="' + A_PT[0] + '" y1="' + A_PT[1] + '" x2="' + B_PT[0] + '" y2="' + B_PT[1] + '" stroke="#c0392b" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round"/>';
    else if(SM.selA && SM.step === 0) line = '<line x1="' + A_PT[0] + '" y1="' + A_PT[1] + '" x2="' + A_PT[0] + '" y2="' + A_PT[1] + '" stroke="#c0392b" stroke-width="2" opacity=".4"/>';

    var elev = '', route = '';
    if(SM.step === 1){
      elev = ELEV_PTS.map(function(p){
        var on = SM.pick === p.k;
        var ok = SM.checked && p.k === 'n2';
        var bad = SM.checked && on && p.k !== 'n2';
        var col = ok ? '#2f7a5a' : (bad ? '#a63c46' : (on ? '#1f4f8a' : '#243447'));
        return '<g class="k2-hot" data-k2="elev" data-v="' + p.k + '">' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="9" fill="#fff" stroke="' + col + '" stroke-width="2.2"/>' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.4" fill="' + col + '"/>' +
          '<text x="' + p.x + '" y="' + (p.y - 19) + '" text-anchor="middle" font-size="9" font-weight="700" fill="' + col + '">' + p.t + '</text>' +
        '</g>';
      }).join('');
    }
    if(SM.step === 2){
      route = ROUTE_PTS.map(function(p){
        var idx = SM.picked.indexOf(p.k);
        var on = idx > -1;
        var col = on ? '#1f4f8a' : '#243447';
        return '<g class="k2-hot" data-k2="route" data-v="' + p.k + '">' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="10" fill="' + (on ? '#1f4f8a' : '#fff') + '" fill-opacity="' + (on ? '.14' : '1') + '" stroke="' + col + '" stroke-width="2.2"/>' +
          (on ? '<text x="' + p.x + '" y="' + (p.y + 3.6) + '" text-anchor="middle" font-size="9" font-weight="700" fill="' + col + '">' + (idx+1) + '</text>' : '') +
          '<text x="' + p.x + '" y="' + (p.y - 20) + '" text-anchor="middle" font-size="9" font-weight="700" fill="' + col + '">' + p.t + '</text>' +
        '</g>';
      }).join('');
      var pl = SM.picked.map(function(k){
        var p = ROUTE_PTS.filter(function(x){ return x.k === k; })[0];
        return [p.x, p.y];
      });
      var d = '';
      if(pl.length > 1){
        d = 'M' + pl[0][0] + ',' + pl[0][1];
        for(var i=1;i<pl.length;i++) d += ' L' + pl[i][0] + ',' + pl[i][1];
      }
      if(d) route = '<path d="' + d + '" fill="none" stroke="#1f4f8a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 5"/>' + route;
    }

    return '<svg class="k2-map" viewBox="0 0 ' + MAPW + ' ' + MAPH + '" aria-label="خريطة الموقع">' +
      '<defs>' +
        '<linearGradient id="k2land" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="#f2f6ec"/><stop offset="100%" stop-color="#e6eede"/>' +
        '</linearGradient>' +
        '<linearGradient id="k2water" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#cfe6f5"/><stop offset="100%" stop-color="#b6d8ee"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<rect x="0" y="0" width="' + MAPW + '" height="' + MAPH + '" fill="url(#k2land)"/>' +
      /* كنترور */
      '<path d="M105,45 C150,45 180,82 180,120 C180,158 150,195 105,195 C60,195 30,158 30,120 C30,82 60,45 105,45 Z" fill="#e9f1de" stroke="#a9bf95" stroke-width="1.3" stroke-dasharray="5 4"/>' +
      '<path d="M105,62 C139,62 163,88 163,120 C163,152 139,178 105,178 C71,178 47,152 47,120 C47,88 71,62 105,62 Z" fill="#e0ebd2" stroke="#9db98a" stroke-width="1.3" stroke-dasharray="5 4"/>' +
      '<path d="M105,78 C130,78 147,97 147,120 C147,143 130,162 105,162 C80,162 63,143 63,120 C63,97 80,78 105,78 Z" fill="#d6e4c5" stroke="#94b07f" stroke-width="1.3" stroke-dasharray="5 4"/>' +
      '<path d="M105,94 C120,94 131,105 131,120 C131,135 120,146 105,146 C90,146 79,135 79,120 C79,105 90,94 105,94 Z" fill="#c9dbb4" stroke="#8aa974" stroke-width="1.3" stroke-dasharray="5 4"/>' +
      '<text x="105" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#6f8a5d">40</text>' +
      '<text x="105" y="59" text-anchor="middle" font-size="8" font-weight="700" fill="#6f8a5d">50</text>' +
      '<text x="105" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#6f8a5d">60</text>' +
      '<text x="105" y="91" text-anchor="middle" font-size="8" font-weight="700" fill="#6f8a5d">70</text>' +
      /* النهر والكوبري */
      '<path d="M236,-6 C224,74 268,138 250,214 C242,262 254,286 250,306" fill="none" stroke="url(#k2water)" stroke-width="26" stroke-linecap="round"/>' +
      '<path d="M236,-6 C224,74 268,138 250,214 C242,262 254,286 250,306" fill="none" stroke="#a8cde6" stroke-width="2" stroke-dasharray="3 6" opacity=".8"/>' +
      '<rect x="236" y="143" width="24" height="15" rx="3" fill="#e0d3b8" stroke="#b09a72" stroke-width="1.6"/>' +
      (SM.step === 2 ? '' : '<text x="248" y="134" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8a6f45">كوبري</text>') +
      /* المحطة */
      '<rect x="272" y="50" width="24" height="22" rx="4" fill="#dfe6f2" stroke="#8fa2bd" stroke-width="1.6"/>' +
      '<path d="M272 56h24" stroke="#8fa2bd" stroke-width="1.2"/>' +
      /* المخيم */
      '<path d="M34 246 l12 20 h-24 z" fill="#f0e2c8" stroke="#b09a72" stroke-width="1.6"/>' +
      /* مقياس الرسم */
      '<g transform="translate(16,276)">' +
        '<rect x="0" y="0" width="80" height="7" fill="#243447" rx="2"/>' +
        '<rect x="40" y="0" width="40" height="7" fill="#fff" rx="2" stroke="#243447" stroke-width="1"/>' +
        '<text x="0" y="20" font-size="8" font-weight="700" fill="#243447">0</text>' +
        '<text x="34" y="20" font-size="8" font-weight="700" fill="#243447">250</text>' +
        '<text x="66" y="20" font-size="8" font-weight="700" fill="#243447">500 م</text>' +
      '</g>' +
      line + elev + route +
      /* نقط القياس */
      (SM.step === 0 ? '<g class="k2-hot" data-k2="pt-a"><circle cx="' + A_PT[0] + '" cy="' + A_PT[1] + '" r="9" fill="#fff" stroke="#c0392b" stroke-width="2.4"/><circle cx="' + A_PT[0] + '" cy="' + A_PT[1] + '" r="3" fill="#c0392b"/><text x="' + A_PT[0] + '" y="' + (A_PT[1]-15) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#c0392b">أ</text></g>' +
        '<g class="k2-hot" data-k2="pt-b"><circle cx="' + B_PT[0] + '" cy="' + B_PT[1] + '" r="9" fill="#fff" stroke="#c0392b" stroke-width="2.4"/><circle cx="' + B_PT[0] + '" cy="' + B_PT[1] + '" r="3" fill="#c0392b"/><text x="' + B_PT[0] + '" y="' + (B_PT[1]-15) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#c0392b">ب</text></g>' : '') +
      '</svg>';
  }

  function terrain3D(){
    return '<div class="k2-terr">' +
      '<div class="k2-t3d" id="k2t3d">' +
        '<i class="k2-l k2-l4"></i><i class="k2-l k2-l3"></i><i class="k2-l k2-l2"></i><i class="k2-l k2-l1"></i>' +
      '</div>' +
      '<span class="k2-tcap">مجسّم التضاريس — اسحب لتدويره</span>' +
    '</div>';
  }

  function smView(){
    var st = SM.step, inner = '', foot = '';
    inner += '<div class="k2-mapwrap">' + mapSVG() + '</div>';
    if(st === 0) inner += terrain3D();

    if(st === 0){
      if(!SM.measured){
        inner = '<div class="k2-hint">' + icon('target', 12) + ' امسك النقطة «أ» واسحب للـ«ب» — أو المس أ وبعدين ب — عشان تقيس المسافة على الخريطة</div>' + inner;
        foot = '<div class="kg-foot"><button class="btn primary" disabled>قيس المسافة الأول</button></div>';
        return shell(SMAP, inner, foot, [0, 3]);
      }
      inner = '<div class="k2-read"><span>طول المسافة على الخريطة</span><b><span class="num">3.0</span> سم</b>' +
        '<em>المقياس ١ إلى ٢٥٠٠٠</em></div>' + inner +
        '<div class="k2-q">المسافة الحقيقية بين «أ» و«ب» كام؟</div>' +
        '<div class="kg-steps">' + [
          ['750 متر', true, '3 سم × 25,000 = 75,000 سم = 750 متر.'],
          ['1.5 كم', false, 'ده معناه 6 سم على الخريطة. القياس طلع 3 سم بس.'],
          ['250 متر', false, 'ده معناه 1 سم على الخريطة. راجع القياس: 3 سم × 25,000.']
        ].map(function(o, i){
          return '<button class="kg-step' + (SM.pick === String(i) ? ' sel' : '') + '" data-k2="opt" data-v="' + i + '">' +
            '<span class="kg-n">' + ar(i+1) + '</span><span>' + o[0] + '</span></button>';
        }).join('') + '</div>';
      foot = '<div class="kg-foot"><button class="btn primary' + (SM.pick === '' ? ' disabled' : '') + '" ' + (SM.pick === '' ? 'disabled' : '') + ' data-k2="next">الخطوة اللي بعدها</button></div>';
      return shell(SMAP, inner, foot, [0, 3]);
    }

    if(st === 1){
      inner = '<div class="k2-hint">' + icon('target', 12) + ' أنهي نقطة منسوبها بين ٦٠ و٧٠ متر؟ المس النقطة على الخريطة</div>' + inner;
      if(SM.checked){
        var ok = SM.pick === 'n2';
        inner += '<div class="kg-res" style="box-shadow:var(--out-sm);text-align:start">' +
          '<div class="kg-res-t" style="color:' + (ok ? '#1f6a4c' : '#8f2f3a') + '">' + (ok ? 'صح ✓' : 'مش دي') + '</div>' +
          '<p class="kg-res-note">' + (ok
            ? 'ن٢ واقعة بين خط ٦٠ وخط ٧٠، يعني منسوبها بين ٦٠ و٧٠ متر. ن١ جوّه خط ٧٠ (أعلى من ٧٠)، ون٣ برّه خط ٤٠ (أقل من ٤٠).'
            : 'ن٢ هي اللي بين خط ٦٠ وخط ٧٠. ن١ جوّه خط ٧٠ (أعلى من ٧٠)، ون٣ برّه خط ٤٠ (أقل من ٤٠).') + '</p></div>';
      }
      foot = '<div class="kg-foot"><button class="btn primary' + (SM.pick === '' ? ' disabled' : '') + '" ' + (SM.pick === '' ? 'disabled' : '') + ' data-k2="next">' +
        (SM.checked ? 'المسار اللي بعده' : 'تأكيد') + '</button></div>';
      return shell(SMAP, inner, foot, [1, 3]);
    }

    inner = '<div class="k2-hint">' + icon('route', 12) + ' ارسم مسار من المخيم للمحطة: يعدّي على الكوبري ومايطلعش على القمة — المس النقط بالترتيب</div>' + inner +
      '<div class="k2-seq">' + (SM.picked.length ? SM.picked.map(function(k){
        var p = ROUTE_PTS.filter(function(x){ return x.k === k; })[0];
        return '<span class="k2-chip">' + p.t + '</span>';
      }).join('<i>←</i>') : '<span class="k2-empty">لسه مفيش نقط مختارة</span>') + '</div>';
    if(SM.checked){
      var good = SM.picked.join('>') === 'camp>bridge>st';
      inner += '<div class="kg-res" style="box-shadow:var(--out-sm);text-align:start">' +
        '<div class="kg-res-t" style="color:' + (good ? '#1f6a4c' : '#8f2f3a') + '">' + (good ? 'مسار صح ✓' : 'المسار مش مظبوط') + '</div>' +
        '<p class="kg-res-note">المسار الصح: المخيم ← الكوبري ← المحطة. كده بتعدّي النهر من الكوبري وبتلف حوالين القمة بدل ما تطلع المنحدر الجامد — أقصر وأأمن مسار.</p></div>';
    }
    foot = '<div class="kg-foot">' + (SM.picked.length >= 2
      ? '<button class="btn primary" data-k2="' + (SM.checked ? 'finish' : 'checkroute') + '">' + (SM.checked ? 'شوف النتيجة' : 'تأكيد المسار') + '</button>'
      : '<button class="btn primary" disabled>اختار نقطتين على الأقل</button>') + '</div>';
    return shell(SMAP, inner, foot, [2, 3]);
  }

  function smStart(){
    A.startGame();
    SM = { step:0, measured:false, selA:false, pick:'', elevPick:'', picked:[], checked:false };
    paint(smView());
  }

  function smFinish(){
    var score = 0;
    if(SM.measured) score += 30;
    if(SM.elevPick === 'n2') score += 30;
    if(SM.picked.join('>') === 'camp>bridge>st') score += 40;
    var rows =
      '<div class="kg-rv"><span class="kg-rv-i ' + (SM.measured ? 'g' : 'b') + '">' + (SM.measured ? '✓' : '✕') + '</span>' +
        '<span class="kg-rv-b"><b>قياس المسافة بالمقياس</b><span>3 سم على الخريطة × مقياس 1 إلى 25,000 = 750 متر. المقياس معناه إن كل 1 سم على الورق = 250 متر على الأرض.</span></span></div>' +
      '<div class="kg-rv"><span class="kg-rv-i ' + (SM.elevPick === 'n2' ? 'g' : 'b') + '">' + (SM.elevPick === 'n2' ? '✓' : '✕') + '</span>' +
        '<span class="kg-rv-b"><b>قراءة المنسوب من الكنترور</b><span>كل خط كنترور بيمثل منسوب ثابت. النقطة اللي بين خط ٦٠ وخط ٧٠ منسوبها بينهم.</span></span></div>' +
      '<div class="kg-rv"><span class="kg-rv-i ' + (SM.picked.join('>') === 'camp>bridge>st' ? 'g' : 'b') + '">' + (SM.picked.join('>') === 'camp>bridge>st' ? '✓' : '✕') + '</span>' +
        '<span class="kg-rv-b"><b>رسم المسار</b><span>المسار الصح يعدّي الكوبري ويتفادى المنحدر الجامد — التخطيط على الخريطة قبل النزول للأرض هو أساس شغل المساحة.</span></span></div>';
    paint(finish('map', score, rows));
    A.refreshRing();
  }

  /* ============================================================
     ٢) شبكة الأكاديمية — حاسبات ومعلومات
     ============================================================ */
  var SNET = {
    id:'net', track:'cs', n:'شبكة الأكاديمية', s:'وصّل الأجهزة واعرف العطل',
    goal:'تبني شبكة محلية صح: كل جهاز متوصل بالسويتش، والسويتش بالراوتر، والراوتر بالإنترنت — وتشخّص العطل من المؤشرات.',
    ch:'حاسبات ومعلومات · الشبكات', mins:'٣ دقايق', lvl:'متوسط', art:'net'
  };
  var NETDEV = {
    internet: { n:'الإنترنت', x:250, y:62,  net:1 },
    router:   { n:'الراوتر',  x:250, y:132 },
    switch:   { n:'السويتش',  x:152, y:196 },
    pc1:      { n:'كمبيوتر ١', x:58,  y:120 },
    pc2:      { n:'كمبيوتر ٢', x:58,  y:214 },
    printer:  { n:'الطابعة',  x:214, y:252 }
  };
  var NEED = [['pc1','switch'], ['pc2','switch'], ['printer','switch'], ['switch','router'], ['router','internet']];
  var NS = { step:0, links:[], sel:'', checked:false, pick:'' };

  function portOf(k){ var d = NETDEV[k]; return [d.x, d.y - (d.net ? 46 : 40)]; }

  function isoBox(cx, cy, w, h, d, tone){
    var top = (cx) + ',' + (cy - d - h) + ' ' + (cx + w) + ',' + (cy - d - h/2) + ' ' + cx + ',' + (cy - d) + ' ' + (cx - w) + ',' + (cy - d - h/2);
    var left = (cx - w) + ',' + (cy - d - h/2) + ' ' + cx + ',' + (cy - d) + ' ' + cx + ',' + cy + ' ' + (cx - w) + ',' + (cy - h/2);
    var right = (cx + w) + ',' + (cy - d - h/2) + ' ' + cx + ',' + (cy - d) + ' ' + cx + ',' + cy + ' ' + (cx + w) + ',' + (cy - h/2);
    return '<polygon points="' + top + '" fill="' + tone[0] + '"/>' +
           '<polygon points="' + left + '" fill="' + tone[1] + '"/>' +
           '<polygon points="' + right + '" fill="' + tone[2] + '"/>';
  }

  function netSVG(){
    var cables = NS.links.map(function(l){
      var a = portOf(l[0]), b = portOf(l[1]);
      var mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 22;
      return '<path d="M' + a[0] + ',' + a[1] + ' Q' + mx + ',' + my + ' ' + b[0] + ',' + b[1] + '" fill="none" stroke="#3f5f86" stroke-width="2.8" stroke-linecap="round"/>';
    }).join('');

    var dev = '';
    dev += '<ellipse cx="250" cy="60" rx="34" ry="18" fill="#e3edfa" stroke="#8aa2c0" stroke-width="1.8"/>' +
      '<ellipse cx="238" cy="54" rx="15" ry="12" fill="#eff5fc" stroke="#8aa2c0" stroke-width="1.4"/>' +
      '<text x="252" y="64" text-anchor="middle" font-size="8.6" font-weight="700" fill="#33506f">الإنترنت</text>';
    dev += isoBox(250, 132, 30, 18, 15, ['#d6e3f6', '#aec5e2', '#8fa9cc']) +
      '<text x="250" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#2f4763">الراوتر</text>';
    dev += isoBox(152, 196, 34, 17, 15, ['#d5ecdf', '#a9cfba', '#87b39c']) +
      '<text x="152" y="220" text-anchor="middle" font-size="9" font-weight="700" fill="#2b5040">السويتش</text>';
    dev += isoBox(58, 120, 24, 16, 13, ['#dfe3f3', '#b7bede', '#97a0c4']) +
      '<text x="58" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#363e5c">كمبيوتر ١</text>';
    dev += isoBox(58, 214, 24, 16, 13, ['#dfe3f3', '#b7bede', '#97a0c4']) +
      '<text x="58" y="238" text-anchor="middle" font-size="9" font-weight="700" fill="#363e5c">كمبيوتر ٢</text>';
    dev += isoBox(214, 252, 27, 15, 13, ['#f1e7d6', '#d5c5a9', '#b8a68a']) +
      '<text x="214" y="276" text-anchor="middle" font-size="9" font-weight="700" fill="#5a4a30">الطابعة</text>';

    var stubs = Object.keys(NETDEV).map(function(k){
      var d = NETDEV[k], p = portOf(k);
      return '<line x1="' + d.x + '" y1="' + (d.y - (d.net ? 30 : 26)) + '" x2="' + p[0] + '" y2="' + (p[1] + 7) + '" stroke="#9fb0c6" stroke-width="1.6"/>';
    }).join('');

    var ports = Object.keys(NETDEV).map(function(k){
      var p = portOf(k), on = NS.sel === k;
      return '<g class="k2-hot" data-k2="port" data-v="' + k + '">' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="' + (on ? '#1f4f8a' : '#fff') + '" stroke="#1f4f8a" stroke-width="2.2"/>' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="' + (on ? '#fff' : '#1f4f8a') + '"/>' +
      '</g>';
    }).join('');

    return '<svg class="k2-net" viewBox="0 0 320 300" aria-label="شبكة الأكاديمية">' +
      '<defs><linearGradient id="k2floor" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#f5f8fc"/><stop offset="100%" stop-color="#e9eff7"/></linearGradient></defs>' +
      '<rect x="0" y="0" width="320" height="300" fill="url(#k2floor)"/>' +
      '<g stroke="#e2e9f2" stroke-width="1">' +
        '<path d="M0 100 L320 100 M0 200 L320 200"/><path d="M110 0 L110 300 M220 0 L220 300"/>' +
      '</g>' +
      '<ellipse cx="155" cy="286" rx="130" ry="12" fill="rgba(30,50,80,.05)"/>' +
      stubs + cables + dev + ports +
    '</svg>';
  }

  function netView(){
    var inner = '', foot = '';
    if(NS.step === 0){
      inner += '<div class="k2-hint">' + icon('target', 12) + ' المس نقطة الجهاز الأول وبعدين التاني عشان توصلهم بكابل</div>' +
        '<div class="k2-mapwrap">' + netSVG() + '</div>' +
        '<div class="k2-seq">' + NEED.map(function(pr){
          var done = NS.links.some(function(l){ return (l[0] === pr[0] && l[1] === pr[1]) || (l[0] === pr[1] && l[1] === pr[0]); });
          return '<span class="k2-chip' + (done ? ' on' : '') + '">' + (done ? '✓ ' : '') + NETDEV[pr[0]].n + ' — ' + NETDEV[pr[1]].n + '</span>';
        }).join('') + '</div>';
      var all = NEED.every(function(pr){
        return NS.links.some(function(l){ return (l[0] === pr[0] && l[1] === pr[1]) || (l[0] === pr[1] && l[1] === pr[0]); });
      });
      foot = '<div class="kg-foot"><button class="btn primary' + (all ? '' : ' disabled') + '" ' + (all ? '' : 'disabled') + ' data-k2="netcheck">اختبر الشبكة</button></div>';
      return shell(SNET, inner, foot, [0, 2]);
    }
    /* تشخيص العطل */
    inner += '<div class="k2-fault">' +
      '<b>' + icon('question', 13) + ' العطل</b>' +
      '<p>الأجهزة كلها متوصلة صح، بس محدش شايف الإنترنت. لمبة السويتش مطفية خالص، والراوتر شغال ولمبته خضراء.</p></div>' +
      '<div class="kg-steps">' + [
        ['السويتش مش واصل بالكهرباء', true, 'لمبة السويتش مطفية = مفيش كهرباء أو الباور تالف. مش مشكلة كابل ولا إعدادات.'],
        ['كابل الراوتر بالإنترنت تالف', false, 'لمبة الراوتر خضراء ومعناها إنه شغال ومتصل — المشكلة مش في الراوتر.'],
        ['محتاجين نعمل ريستارت لكل الأجهزة', false, 'الريستارت مش تشخيص. الأول نتأكد من الكهرباء والمؤشرات.']
      ].map(function(o, i){
        return '<button class="kg-step' + (NS.pick === String(i) ? ' sel' : '') + '" data-k2="netopt" data-v="' + i + '">' +
          '<span class="kg-n">' + ar(i+1) + '</span><span>' + o[0] + '</span></button>';
      }).join('') + '</div>';
    foot = '<div class="kg-foot"><button class="btn primary' + (NS.pick === '' ? ' disabled' : '') + '" ' + (NS.pick === '' ? 'disabled' : '') + ' data-k2="netfinish">شوف النتيجة</button></div>';
    return shell(SNET, inner, foot, [1, 2]);
  }

  function netStart(){
    A.startGame();
    NS = { step:0, links:[], sel:'', checked:false, pick:'' };
    paint(netView());
  }

  function netFinish(){
    var made = 0;
    NEED.forEach(function(pr){
      if(NS.links.some(function(l){ return (l[0] === pr[0] && l[1] === pr[1]) || (l[0] === pr[1] && l[1] === pr[0]); })) made++;
    });
    var score = Math.round(made / NEED.length * 75) + (NS.pick === '0' ? 25 : 0);
    var rows = '<div class="kg-rv"><span class="kg-rv-i ' + (made === NEED.length ? 'g' : 'b') + '">' + (made === NEED.length ? '✓' : '✕') + '</span>' +
      '<span class="kg-rv-b"><b>توصيل الشبكة</b><span>وصلت ' + ar(made) + ' من ' + ar(NEED.length) + ' كابلات صح. القاعدة: كل الأجهزة على السويتش، والسويتش على الراوتر، والراوتر على الإنترنت — كده كل الأجهزة تشوف بعض وتشوف النت.</span></span></div>' +
      '<div class="kg-rv"><span class="kg-rv-i ' + (NS.pick === '0' ? 'g' : 'b') + '">' + (NS.pick === '0' ? '✓' : '✕') + '</span>' +
      '<span class="kg-rv-b"><b>تشخيص العطل</b><span>لمبة السويتش المطفية = مفيش كهرباء. في التشخيص بتبدأ من المؤشرات (لمبات الباور واللينك) قبل أي حاجة تانية.</span></span></div>';
    paint(finish('net', score, rows));
    A.refreshRing();
  }

  /* ---------- أحداث الدفعة ---------- */
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-k2]');
    if(!t) return;
    var act = t.getAttribute('data-k2'), v = t.getAttribute('data-v');

    /* خريطة */
    if(act === 'pt-a'){ SM.selA = !SM.selA; paint(smView()); return; }
    if(act === 'pt-b'){ if(SM.selA){ SM.measured = true; SM.selA = false; paint(smView()); } return; }
    if(act === 'opt'){ SM.pick = v; paint(smView()); return; }
    if(act === 'elev'){ if(SM.checked) return; SM.pick = v; paint(smView()); return; }
    if(act === 'route'){
      if(SM.checked) return;
      var i = SM.picked.indexOf(v);
      if(i > -1) SM.picked.splice(i, 1); else SM.picked.push(v);
      paint(smView()); return;
    }
    if(act === 'next'){
      if(SM.step === 0){
        if(SM.pick === '') return;
        SM.step = 1; SM.pick = ''; SM.checked = false; paint(smView()); return;
      }
      if(SM.step === 1){
        if(!SM.checked){ if(SM.pick === '') return; SM.elevPick = SM.pick; SM.checked = true; paint(smView()); return; }
        SM.step = 2; SM.picked = []; SM.pick = ''; SM.checked = false; paint(smView()); return;
      }
    }
    if(act === 'checkroute'){ SM.checked = true; paint(smView()); return; }
    if(act === 'finish'){ smFinish(); return; }

    /* شبكة */
    if(act === 'port'){
      if(!NS.sel){ NS.sel = v; paint(netView()); return; }
      if(NS.sel === v){ NS.sel = ''; paint(netView()); return; }
      var pair = [NS.sel, v];
      var exists = NS.links.findIndex(function(l){ return (l[0] === pair[0] && l[1] === pair[1]) || (l[0] === pair[1] && l[1] === pair[0]); });
      if(exists > -1) NS.links.splice(exists, 1); else NS.links.push(pair);
      NS.sel = ''; paint(netView()); return;
    }
    if(act === 'netcheck'){ NS.step = 1; NS.sel = ''; paint(netView()); return; }
    if(act === 'netopt'){ NS.pick = v; paint(netView()); return; }
    if(act === 'netfinish'){ if(NS.pick === '') return; netFinish(); return; }
  });

  /* سحب مجسّم التضاريس */
  var TD = null, RZ = 0;
  document.addEventListener('pointerdown', function(e){
    var t = e.target.closest('.k2-terr');
    if(!t) return;
    TD = { x: e.clientX, rz: RZ };
  });
  document.addEventListener('pointermove', function(e){
    if(!TD) return;
    RZ = TD.rz + (e.clientX - TD.x) * 0.6;
    var el = document.getElementById('k2t3d');
    if(el) el.style.setProperty('--rz', RZ + 'deg');
  });
  document.addEventListener('pointerup', function(){ TD = null; });
  document.addEventListener('pointercancel', function(){ TD = null; });

  /* ---------- التسجيل ---------- */
  K.register({ meta: SMAP, start: smStart });
  K.register({ meta: SNET, start: netStart });
})();
