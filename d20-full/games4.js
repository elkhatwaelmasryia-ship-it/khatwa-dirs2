/* ============================================================
   الألعاب الدراسية — دفعة ٤ (مختبر ٣D)
   لعبة: البندول — مختبر ٣D (فيزياء، ثانوية عامة)
   three.js بيتحمّل lazy وقت فتح اللعبة بس، من الـCDN.
   بتحتاج games.js (الوحدة الأساسية) قبلها.
   ============================================================ */
(function(){
  var K = window.KGAMES;
  if(!K || !K.api) return;
  var A = K.api, icon = A.icon, ar = A.ar, paint = A.paint, shell = A.shell, finish = A.finish;

  if(!document.getElementById('k4-css')){
    var lk = document.createElement('link');
    lk.id = 'k4-css'; lk.rel = 'stylesheet'; lk.href = 'games4.css?v=10';
    document.head.appendChild(lk);
  }

  var META = { id:'pend', track:'sec', n:'البندول — مختبر ٣D', s:'طول · جاذبية · زمن الذبذبة',
    goal:'تغيّر طول البندول وعجلة الجاذبية بإيدك، وتشوف بنفسك إن زمن الذبذبة بيعتمد عليهم بس — وتحسبه من T = 2π√(L/g).',
    ch:'فيزياء · الحركة الدورية', mins:'٥ دقايق', lvl:'متوسط', art:'pend' };

  var ST = { step:0, L:1.00, g:9.80, pass:[false,false], pick:'', measured:0 };
  var TASKS = [
    { g:9.80, want:2.00, hint:'على الأرض (g = ٩٫٨): وصّل الزمن لـ ٢٫٠ ثانية', fix:null },
    { g:1.60, want:4.00, hint:'على القمر (g = ١٫٦): وصّل الزمن لـ ٤٫٠ ثانية', fix:1.60 }
  ];
  function period(L, g){ return 2 * Math.PI * Math.sqrt(L / g); }
  function f2(x){ return (Math.round(x * 100) / 100).toFixed(2); }

  /* ---------- تحميل three.js (lazy) ---------- */
  var threeP = null;
  function loadThree(){
    if(threeP) return threeP;
    threeP = import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')
      .catch(function(){ return import('https://unpkg.com/three@0.160.0/build/three.module.min.js'); });
    return threeP;
  }

  var R = null;   /* مشهد البندول الحالي */
  function teardown(){
    if(!R) return;
    try{ cancelAnimationFrame(R.raf); }catch(e){}
    try{ R.renderer.dispose(); }catch(e){}
    R = null;
  }

  function build(T, host){
    teardown();
    var W = host.clientWidth || 340, H = host.clientHeight || 300;
    var renderer = new T.WebGLRenderer({ antialias:true, alpha:true, powerPreference:'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(42, W / H, 0.1, 60);

    scene.add(new T.HemisphereLight(0xffffff, 0x9fb3cd, 1.15));
    var dl = new T.DirectionalLight(0xffffff, 1.5); dl.position.set(2.4, 4, 3); scene.add(dl);

    var grid = new T.GridHelper(8, 16, 0x9fb3cd, 0xcbd8e6);
    grid.material.opacity = .55; grid.material.transparent = true; scene.add(grid);

    var PIVOT_Y = 2.30;
    var beam = new T.Mesh(new T.BoxGeometry(0.7, 0.05, 0.14), new T.MeshStandardMaterial({ color:0x8fa6c0, roughness:.6 }));
    beam.position.set(0, PIVOT_Y + 0.04, 0); scene.add(beam);

    var rod = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 1, 8), new T.MeshStandardMaterial({ color:0x6f8bab, roughness:.5 }));
    scene.add(rod);
    var bob = new T.Mesh(new T.SphereGeometry(0.12, 24, 16), new T.MeshStandardMaterial({ color:0x2f6fb0, roughness:.32, metalness:.15 }));
    scene.add(bob);

    var yaw = 0.42, pitch = 0.16, dist = 4.6;
    function place(){
      var ty = 1.15;
      cam.position.set(
        dist * Math.cos(pitch) * Math.sin(yaw),
        ty + dist * Math.sin(pitch),
        dist * Math.cos(pitch) * Math.cos(yaw)
      );
      cam.lookAt(0, ty, 0);
    }
    place();

    var dragging = false, lx = 0, ly = 0, moved = 0;
    var el = renderer.domElement;
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', function(e){ dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; el.setPointerCapture && el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', function(e){
      if(!dragging) return;
      var dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      yaw -= dx * 0.01;
      pitch = Math.max(-0.25, Math.min(1.1, pitch + dy * 0.006));
      place();
    });
    ['pointerup','pointercancel','pointerleave'].forEach(function(ev){
      el.addEventListener(ev, function(){ dragging = false; });
    });

    var clock = new T.Clock(), t = 0, lastSign = 1, cross = 0, lastCrossT = null;
    var ro = document.getElementById('k4-tv'), mo = document.getElementById('k4-mv');
    var acc = 0;

    function frame(){
      if(!host.isConnected){ teardown(); return; }
      var dt = Math.min(clock.getDelta(), 0.05);
      t += dt;
      var L = ST.L, g = ST.g, P = period(L, g);
      var th = 0.30 * Math.cos(2 * Math.PI * t / P);
      var s = Math.sin(th), c = Math.cos(th);
      bob.position.set(L * s, PIVOT_Y - L * c, 0);
      rod.position.set(L * s / 2, PIVOT_Y - L * c / 2, 0);
      rod.rotation.z = th;
      rod.scale.y = L;

      var sign = th >= 0 ? 1 : -1;
      if(sign !== lastSign){
        lastSign = sign; cross++;
        if(lastCrossT !== null && cross > 2){ ST.measured = 2 * (t - lastCrossT); }
        lastCrossT = t;
      }

      acc += dt;
      if(acc > 0.1){
        acc = 0;
        if(ro) ro.textContent = f2(P);
        if(mo) mo.textContent = cross > 2 ? f2(ST.measured) : '—';
      }
      renderer.render(scene, cam);
      R.raf = requestAnimationFrame(frame);
    }
    R = { renderer:renderer, raf:null };
    frame();
  }

  function mount(){
    var host = document.getElementById('k4-cv');
    if(!host) return;
    if(!host.querySelector('.k4-load')) host.innerHTML = '<div class="k4-load">بحمّل مختبر ٣D…</div>';
    loadThree().then(function(T){
      var h = document.getElementById('k4-cv');
      if(!h) return;
      build(T, h);
    }).catch(function(err){
      var h = document.getElementById('k4-cv');
      if(h){ h.setAttribute('data-err', (err && (err.message || String(err))) || 'x'); h.innerHTML = '<div class="k4-load">مش قادر أحمّل المجسم دلوقتي — اتأكد من النت وجرّب تاني.</div>'; }
    });
  }

  /* ---------- واجهة ---------- */
  function labBody(){
    var task = TASKS[ST.step];
    var T0 = period(ST.L, ST.g);
    var body =
      '<div class="k4-hint">' + icon('target', 12) + '<span>اسحب بإصبعك على المجسم تلفّه ٣٦٠° — وغيّر الطول أو الجاذبية وشوف الزمن بيتغيّر.</span></div>' +
      '<div class="k4-stage"><div class="k4-cv" id="k4-cv"></div></div>' +
      '<div class="k4-read">' +
        '<div><span>زمن الذبذبة</span><b class="num" id="k4-tv">' + f2(T0) + '</b><span>ث</span></div>' +
        '<div><span>المقاس من الحركة</span><b class="num" id="k4-mv">—</b><span>ث</span></div>' +
      '</div>' +
      '<div class="k4-ctl">' +
        '<div class="k4-row"><span>الطول L</span><b class="num" id="k4-lv">' + f2(ST.L) + '</b><span>م</span></div>' +
        '<input class="k4-range" dir="ltr" type="range" data-k4="L" min="20" max="200" step="1" value="' + Math.round(ST.L * 100) + '">' +
        '<div class="k4-row"><span>الجاذبية g</span><b class="num" id="k4-gv">' + f2(ST.g) + '</b><span>م/ث²</span></div>' +
        '<input class="k4-range" dir="ltr" type="range" data-k4="g" min="160" max="980" step="10" value="' + Math.round(ST.g * 100) + '">' +
      '</div>' +
      '<div class="k4-task">' + icon('bulb', 12) + '<span>' + task.hint + '</span></div>';
    return body;
  }
  function labFoot(){
    return '<div class="kg-foot"><button class="btn primary" data-k4="measure">قيس الزمن</button></div>';
  }
  function labView(){ return shell(META, labBody(), labFoot(), [ST.step, 3]); }

  function readView(){
    var opts = [
      { k:'x14', t:'يزيد × ١٫٤ تقريبًا', ok:true },
      { k:'x2', t:'يتضاعف × ٢', ok:false },
      { k:'same', t:'مش بيتغير خالص', ok:false }
    ];
    var body =
      '<div class="k4-hint">' + icon('target', 12) + '<span>سؤال أخير من غير مجسم — من المعادلة اللي شفتها بعينك.</span></div>' +
      '<div class="k4-q">لو ضاعفنا طول البندول والجاذبية ثابتة، زمن الذبذبة بيتغير إزاي؟</div>' +
      '<div class="kg-steps">' + opts.map(function(o, i){
        return '<button class="kg-step' + (ST.pick === o.k ? ' sel' : '') + '" data-k4="pick" data-v="' + o.k + '">' +
          '<span class="kg-n">' + ar(i + 1) + '</span><span>' + o.t + '</span></button>';
      }).join('') + '</div>' +
      '<div class="k4-note">T = 2π√(L/g) — الطول تحت الجذر، فمضاعفته بتضرب الزمن في √٢ ≈ ١٫٤١٤.</div>';
    var foot = '<div class="kg-foot"><button class="btn primary' + (ST.pick ? '' : ' disabled') + '"' + (ST.pick ? '' : ' disabled') + ' data-k4="fin">شوف النتيجة</button></div>';
    return shell(META, body, foot, [2, 3]);
  }

  function render(){
    if(ST.step === 1 && TASKS[1].fix && ST.g !== TASKS[1].fix){ ST.g = TASKS[1].fix; }
    paint(ST.step === 2 ? readView() : labView());
    if(ST.step !== 2) mount();
  }

  function start(){
    A.startGame();
    teardown();
    ST = { step:0, L:1.00, g:9.80, pass:[false,false], pick:'', measured:0 };
    render();
  }

  function measure(){
    var task = TASKS[ST.step];
    var T0 = period(ST.L, ST.g);
    var ok = Math.abs(T0 - task.want) <= 0.08;
    ST.pass[ST.step] = ok;
    var msg = ok
      ? 'تمام — الزمن ' + f2(T0) + ' ث والمطلوب ' + f2(task.want) + ' ث. من T = 2π√(L/g) الطول المطلوب كان ' + f2(task.want * task.want * ST.g / (4 * Math.PI * Math.PI)) + ' م.'
      : 'لسه: الزمن دلوقتي ' + f2(T0) + ' ث والمطلوب ' + f2(task.want) + ' ث. ' + (T0 > task.want ? 'الزمن كبير — قلّل الطول.' : 'الزمن صغير — زوّد الطول.');
    var card = '<div class="k4-res ' + (ok ? 'ok' : 'bad') + '">' + icon(ok ? 'check' : 'target', 14) + '<span>' + msg + '</span></div>';
    var foot = '<div class="kg-foot">' +
      (ok ? '<button class="btn primary" data-k4="next">' + (ST.step === 0 ? 'المهمة اللي بعدها' : 'سؤال أخير') + '</button>'
          : '<button class="btn primary" data-k4="measure">قيس تاني</button>') + '</div>';
    paint(shell(META, labBody() + card, foot, [ST.step, 3]));
    mount();
  }

  function finishAll(){
    var rows = '';
    rows += '<div class="kg-rv"><span class="kg-rv-i ' + (ST.pass[0] ? 'g' : 'b') + '">' + (ST.pass[0] ? '✓' : '✕') + '</span>' +
      '<span class="kg-rv-b"><b>المهمة ١ — الأرض: زمن ٢٫٠ ث</b><span>الحل الصح: الطول ≈ ٠٫٩٩ م. الطول اللي إنت وصلته: ' + f2(ST.pass[0] ? 0.99 : ST.L) + ' م.</span></span></div>';
    rows += '<div class="kg-rv"><span class="kg-rv-i ' + (ST.pass[1] ? 'g' : 'b') + '">' + (ST.pass[1] ? '✓' : '✕') + '</span>' +
      '<span class="kg-rv-b"><b>المهمة ٢ — القمر: زمن ٤٫٠ ث</b><span>الحل الصح: الطول ≈ ٠٫٦٥ م. الجاذبية الأقل بتطوّل الزمن، فالطول المطلوب بيقل.</span></span></div>';
    var okRead = ST.pick === 'x14';
    rows += '<div class="kg-rv"><span class="kg-rv-i ' + (okRead ? 'g' : 'b') + '">' + (okRead ? '✓' : '✕') + '</span>' +
      '<span class="kg-rv-b"><b>سؤال الطول × ٢</b><span>الزمن بيزيد × √٢ ≈ ١٫٤١٤، مش × ٢ — لأن الطول تحت الجذر في T = 2π√(L/g).</span></span></div>';
    var score = (ST.pass[0] ? 34 : 0) + (ST.pass[1] ? 33 : 0) + (okRead ? 33 : 0);
    teardown();
    paint(finish(META.id, score, rows));
    A.refreshRing();
  }

  K.register({ meta: META, start: start });

  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-k4]');
    if(!t) return;
    var act = t.getAttribute('data-k4'), v = t.getAttribute('data-v');
    if(act === 'measure'){ measure(); return; }
    if(act === 'next'){ ST.step = Math.min(2, ST.step + 1); render(); return; }
    if(act === 'pick'){ ST.pick = v; render(); return; }
    if(act === 'fin'){ if(ST.pick) finishAll(); return; }
  });

  document.addEventListener('input', function(e){
    var t = e.target.closest ? e.target.closest('[data-k4]') : null;
    if(!t || t.tagName !== 'INPUT') return;
    var k = t.getAttribute('data-k4');
    if(k === 'L'){
      ST.L = (+t.value) / 100;
      var lv = document.getElementById('k4-lv'); if(lv) lv.textContent = f2(ST.L);
    } else if(k === 'g'){
      ST.g = (+t.value) / 100;
      var gv = document.getElementById('k4-gv'); if(gv) gv.textContent = f2(ST.g);
    }
    var tv = document.getElementById('k4-tv');
    if(tv) tv.textContent = f2(period(ST.L, ST.g));
  });

  /* تنظيف عند الخروج */
  window.addEventListener('hashchange', teardown);
  window.addEventListener('pagehide', teardown);
})();
