/* d24 — الخطوة أكاديمي · تفاعل المعاينة */
(function () {
  'use strict';

  var frames = Array.prototype.slice.call(document.querySelectorAll('[data-frame]'));
  var screens = {};
  frames.forEach(function (f) { screens[f.getAttribute('data-frame')] = f; });

  var params = new URLSearchParams(location.search);
  var history_ = [];
  var current = null;

  function setView(mode, silent) {
    document.body.classList.toggle('single', mode === 'single');
    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === mode));
    });
    if (mode === 'single') {
      var target = current || params.get('screen') || 'home';
      show(target, true);
    } else {
      frames.forEach(function (f) { f.classList.remove('active'); });
      current = null;
    }
    if (!silent) {
      try { localStorage.setItem('d24-view', mode); } catch (e) {}
    }
  }

  function show(name, replace) {
    var f = screens[name];
    if (!f) { return; }
    if (current && !replace) { history_.push(current); }
    frames.forEach(function (x) { x.classList.remove('active'); });
    f.classList.add('active');
    current = name;
    var body = f.querySelector('.body');
    if (body) { body.scrollTop = 0; }
    var frame = f.closest('.frame-wrap');
    if (frame) { frame.classList.add('active'); }
    if (document.body.classList.contains('single') && window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    try { history.replaceState(null, '', '?view=single&screen=' + name); } catch (e) {}
  }

  function go(name) {
    if (name === 'back') {
      var prev = history_.pop() || 'home';
      show(prev, true);
      return;
    }
    if (!screens[name]) { return; }
    if (document.body.classList.contains('single')) {
      show(name, false);
      return;
    }
    /* gallery: highlight the target screen instead of hiding the rest */
    var f = screens[name];
    f.classList.add('active');
    f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(function () { f.classList.remove('active'); }, 1400);
  }

  document.addEventListener('click', function (e) {
    var viewBtn = e.target.closest('[data-view]');
    if (viewBtn) { setView(viewBtn.getAttribute('data-view')); return; }

    var chip = e.target.closest('.chip, .seg button');
    if (chip && !chip.closest('[data-go]')) {
      var group = chip.parentElement;
      Array.prototype.forEach.call(group.children, function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
      return;
    }

    var opt = e.target.closest('.qopt');
    if (opt) {
      Array.prototype.forEach.call(opt.parentElement.children, function (o) { o.classList.remove('on'); });
      opt.classList.add('on');
      return;
    }

    var pay = e.target.closest('.pay');
    if (pay) {
      Array.prototype.forEach.call(pay.parentElement.children, function (o) { o.classList.remove('on'); });
      pay.classList.add('on');
      return;
    }

    var el = e.target.closest('[data-go]');
    if (el) { e.preventDefault(); go(el.getAttribute('data-go')); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') { return; }
    var el = e.target.closest('[data-go][role="button"]');
    if (el) { e.preventDefault(); go(el.getAttribute('data-go')); }
  });

  if (params.get('bare') === '1') { document.body.classList.add('bare'); }

  var startView = params.get('view');
  if (!startView) { try { startView = localStorage.getItem('d24-view'); } catch (e) { startView = null; } }
  setView(startView === 'single' ? 'single' : 'gallery', true);
  if (params.get('screen') && screens[params.get('screen')]) { current = params.get('screen'); }

  /* ---- audit mode (?audit=1): overflow + console-error check ---- */
  var issues = [];
  var errors = [];
  window.addEventListener('error', function (ev) { errors.push(String(ev.message)); });
  window.addEventListener('unhandledrejection', function (ev) { errors.push('promise: ' + String(ev.reason)); });
  var origError = console.error;
  console.error = function () { errors.push(Array.prototype.join.call(arguments, ' ')); origError.apply(console, arguments); };

  function audit() {
    var de = document.documentElement;
    if (de.scrollWidth > window.innerWidth + 1) {
      issues.push('page: scrollWidth=' + de.scrollWidth + ' viewport=' + window.innerWidth);
    }
    frames.forEach(function (f) {
      var name = f.getAttribute('data-frame');
      var sc = f.querySelector('.screen');
      if (!sc) { return; }
      if (sc.scrollWidth > sc.clientWidth + 1) {
        issues.push(name + ': screen scrollWidth=' + sc.scrollWidth + ' / ' + sc.clientWidth);
      }
      Array.prototype.forEach.call(sc.querySelectorAll('.body'), function (b) {
        if (b.scrollWidth > b.clientWidth + 1) {
          issues.push(name + ': body scrollWidth=' + b.scrollWidth + ' / ' + b.clientWidth);
        }
      });
    });
    var broken = Array.prototype.filter.call(document.images, function (i) { return !i.complete || i.naturalWidth === 0; })
      .map(function (i) { return i.getAttribute('src'); });
    if (broken.length) { issues.push('broken images: ' + broken.join(',')); }
    var out = { screens: frames.length, overflow: issues, consoleErrors: errors, fonts: document.fonts ? document.fonts.size : -1 };
    var pre = document.createElement('pre');
    pre.id = 'audit';
    pre.style.display = 'none';
    pre.textContent = JSON.stringify(out);
    document.body.appendChild(pre);
    document.title = (issues.length || errors.length) ? 'AUDIT-FAIL' : 'AUDIT-OK';
  }

  if (params.get('audit') === '1') {
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { setTimeout(audit, 350); }); }
    else { window.addEventListener('load', function () { setTimeout(audit, 400); }); }
  }
})();
