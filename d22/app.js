/* ============ المنطق: الراوتر + الهيدر + البار السفلي ============ */
(function(){
  window.__errs = [];
  window.addEventListener('error', e => window.__errs.push(String(e.message || e.error)));
  window.addEventListener('unhandledrejection', e => window.__errs.push('promise: ' + String(e.reason)));

  const app = document.getElementById('app');
  const main = document.getElementById('main');
  const topbar = document.getElementById('topbar');
  const tabbar = document.getElementById('tabbar');
  const toastEl = document.getElementById('toast');

  const TABS = [
    { k:'home',  t:'الرئيسية', href:'#/home',  ic:SV.home },
    { k:'courses', t:'الكورسات', href:'#/courses', ic:SV.grid },
    { k:'ai',    t:'', href:'#/home', ic:SV.spark, orb:true },
    { k:'progress', t:'تقدّمي', href:'#/progress', ic:SV.chart },
    { k:'account', t:'حسابي', href:'#/account', ic:SV.user }
  ];

  let lastY = 0, cur = null;

  function parseHash(){
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    const path = parts[0] || 'home';
    return { path, arg: parts[1] };
  }

  function buildTopbar(def){
    const bell = `<button class="tb-btn" data-go="#/notifications" aria-label="الإشعارات">${SV.bell}</button>`;
    if (def.home){
      topbar.innerHTML = `<div class="brandmark"><img src="logo.png" alt="الخطوة أكاديمي"></div>
        <div class="tb-title"><span class="tb-kicker">${def.kicker||''}</span><span class="tb-name">${def.title||''}</span></div>
        `;
    } else {
      topbar.innerHTML = `${def.back?`<button class="tb-btn" data-act="back" aria-label="رجوع">${SV.back}</button>`:''}
        <div class="tb-title"><span class="tb-kicker">${def.kicker||''}</span><span class="tb-name">${def.title||''}</span></div>
        ${bell}`;
    }
  }

  function buildTabbar(active){
    tabbar.innerHTML = TABS.map(t=>{
      if (t.orb) return `<a class="tab" data-act="ai" aria-label="مساعد خطوة"><span class="orb">${t.ic}</span></a>`;
      return `<a class="tab${t.k===active?' on':''}" data-go="${t.href}">${t.ic}<span>${t.t}</span></a>`;
    }).join('');
  }

  function render(){
    const { path, arg } = parseHash();
    const def = SCREENS[path] || SCREENS.home;
    cur = def;
    const chrome = def.chrome || 'full';
    app.dataset.chrome = chrome;

    if (chrome === 'none'){
      topbar.style.display = 'none';
      tabbar.style.display = 'none';
      main.style.padding = '0';
    } else {
      topbar.style.display = '';
      tabbar.style.display = '';
      main.style.padding = '';
      buildTopbar(def);
      buildTabbar(def.nav || path);
    }

    main.innerHTML = `<div class="screen">${def.render(arg)}</div>`;
    document.title = (def.title ? def.title + ' · ' : '') + 'الخطوة أكاديمي';
    if (def.chrome !== 'none') window.scrollTo(0,0);
    tabbar.classList.remove('hidden');
    lastY = 0;
    window.__rendered = path + (arg ? '/' + arg : '');
  }

  /* ---- scroll: header stuck + tabbar hide ---- */
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY || 0;
    if (topbar) topbar.classList.toggle('stuck', y > 8);
    if (document.getElementById('app').dataset.chrome === 'none') return;
    const dy = y - lastY;
    if (Math.abs(dy) > 6){
      if (dy > 0 && y > 140) tabbar.classList.add('hidden');
      else if (dy < 0) tabbar.classList.remove('hidden');
    }
    lastY = y;
  }, { passive:true });

  /* ---- toast ---- */
  let toastT;
  function toast(msg){
    toastEl.textContent = msg || 'تم';
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(()=>toastEl.classList.remove('show'), 1900);
  }

  /* ---- accents ---- */
  const ACCENTS = {
    violet:['#9B6BFF','#5B6CFF','#F45EC0'],
    rose:['#F45EC0','#B15CFF','#8B5CF6'],
    indigo:['#5B6CFF','#22D3EE','#7C9CFF'],
    amber:['#FBBF24','#F472B6','#F45EC0']
  };
  function setAccent(k){
    const a = ACCENTS[k] || ACCENTS.violet;
    const r = document.documentElement.style;
    r.setProperty('--violet', a[0]);
    r.setProperty('--indigo', a[1]);
    r.setProperty('--pink', a[2]);
    r.setProperty('--grad', `linear-gradient(135deg,${a[0]} 0%,${a[1]} 46%,${a[2]} 100%)`);
    r.setProperty('--grad-2', `linear-gradient(120deg,${a[0]} 0%,${a[1]} 52%,${a[2]} 100%)`);
    r.setProperty('--grad-soft', `linear-gradient(135deg,${hexA(a[0],.34)},${hexA(a[1],.20)} 52%,${hexA(a[2],.26)})`);
  }
  function hexA(hex, a){
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
  }

  /* ---- quiz state ---- */
  let picked = null;

  /* ---- delegated clicks ---- */
  document.addEventListener('click', (e)=>{
    const actEl = e.target.closest('[data-act]');
    if (actEl){
      const act = actEl.dataset.act;
      if (act === 'back'){ history.length > 1 ? history.back() : (location.hash = '#/home'); return; }
      if (act === 'ai'){ toast('مساعد خطوة — قريبًا'); return; }
      if (act === 'toast'){ toast(actEl.dataset.msg || 'تم'); return; }
      if (act === 'role'){
        actEl.parentElement.querySelectorAll('.role-card').forEach(c=>c.classList.remove('on'));
        actEl.classList.add('on'); return;
      }
      if (act === 'chip'){
        actEl.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
        actEl.classList.add('on'); return;
      }
      if (act === 'tview'){
        const v = actEl.dataset.v;
        actEl.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
        actEl.classList.add('on');
        document.getElementById('tv-list').hidden = v !== 'list';
        document.getElementById('tv-grid').hidden = v !== 'grid';
        return;
      }
      if (act === 'seg'){
        actEl.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
        actEl.classList.add('on');
        const wrap = actEl.closest('.screen');
        ['p-files','p-quiz','p-notes','p-rate'].forEach(id=>{
          const el = wrap.querySelector('#'+id);
          if (el) el.hidden = id !== actEl.dataset.panel;
        });
        return;
      }
      if (act === 'bm'){
        actEl.classList.toggle('on');
        const svg = actEl.querySelector('svg');
        if (svg) svg.style.fill = actEl.classList.contains('on') ? '#fff' : 'none';
        toast(actEl.classList.contains('on') ? 'تم الحفظ في المحفوظات' : 'اتشال من المحفوظات');
        return;
      }
      if (act === 'add'){ toast('اتضاف للسلة'); return; }
      if (act === 'rate'){ toast('شكرًا على تقييمك'); return; }
      if (act === 'theme'){
        document.documentElement.classList.toggle('light');
        actEl.classList.toggle('on');
        return;
      }
      if (act === 'sw'){ actEl.classList.toggle('on'); return; }
      if (act === 'accent'){
        actEl.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
        actEl.classList.add('on');
        setAccent(actEl.dataset.a);
        return;
      }
      if (act === 'opt'){
        picked = Number(actEl.dataset.i);
        actEl.parentElement.querySelectorAll('.opt').forEach(o=>{ o.classList.remove('on'); o.classList.remove('ok'); o.classList.remove('no'); });
        actEl.classList.add('on');
        return;
      }
      if (act === 'check'){
        const box = document.getElementById('qres');
        if (picked === null){ toast('اختار إجابة الأول'); return; }
        const opts = actEl.closest('.card').querySelectorAll('.opt');
        opts.forEach((o,i)=>{
          o.classList.remove('on');
          if (i === D.quiz.right) o.classList.add('ok');
          else if (i === picked) o.classList.add('no');
        });
        box.hidden = false;
        box.innerHTML = (picked === D.quiz.right ? 'إجابة صحيحة — ' : 'الإجابة الصح هي «' + D.quiz.opts[D.quiz.right] + '» — ') + D.quiz.explain;
        actEl.textContent = 'السؤال التالي';
        actEl.dataset.act = 'toast';
        actEl.dataset.msg = 'الكويز جاهز في النسخة الكاملة';
        return;
      }
      return;
    }

    const goEl = e.target.closest('[data-go]');
    if (goEl){
      const href = goEl.dataset.go;
      if (href === location.hash) render();
      else location.hash = href;
      return;
    }
  });

  window.addEventListener('hashchange', render);
  setAccent('violet');
  render();
})();
