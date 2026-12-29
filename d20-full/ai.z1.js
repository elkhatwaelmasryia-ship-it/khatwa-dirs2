/* الخطوة أكاديمي — المساعد الذكي في نص البار (إضافة خارجية، مش بتلمس ملفات المنصة) */
(function(){
  'use strict';
  var TABS = ['home','mycourses','teachers','account'];
  var LAST = 'home';
  var SPARK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6l1.85 4.5 4.5 1.85-4.5 1.85L12 16.3l-1.85-4.5L5.65 9.95l4.5-1.85z"/><path d="M17.9 15.3l.85 2.05 2.05.85-2.05.85-.85 2.05-.85-2.05-2.05-.85 2.05-.85z"/></svg>';
  var BACK = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function rn(){
    var h = (location.hash || '').replace(/^#\/?/, '');
    return h.split('/').filter(Boolean)[0] || 'home';
  }
  function go(r){ location.hash = '#/' + r; }

  function paintTab(){
    var bar = document.getElementById('tabbar');
    if(!bar) return;
    var btn = bar.querySelector('.tab-ai');
    var hidden = bar.style.display === 'none' || !bar.children.length;
    if(hidden){ if(btn) btn.remove(); return; }
    if(btn){ btn.classList.toggle('on', rn() === 'assistant'); return; }
    btn = document.createElement('button');
    btn.className = 'tab tab-ai';
    btn.setAttribute('aria-label', 'مساعد خطوة');
    btn.innerHTML = '<span class="ai-orb">' + SPARK + '</span>';
    btn.addEventListener('click', function(){
      var r = rn();
      if(TABS.indexOf(r) >= 0) LAST = r;
      go('assistant');
    });
    var kids = [].slice.call(bar.children);
    var at = kids[Math.floor(kids.length / 2)] || null;
    bar.insertBefore(btn, at);
  }

  function paintHead(){
    var main = document.getElementById('main');
    if(!main) return;
    var old = document.getElementById('aiHead');
    if(rn() !== 'assistant'){ if(old) old.remove(); return; }
    if(old) return;
    var sn = main.querySelector('.soft-note'); if(sn) sn.remove();
    var head = document.createElement('div');
    head.id = 'aiHead';
    head.className = 'ai-head';
    head.innerHTML =
      '<button class="ai-back" aria-label="رجوع">' + BACK + '</button>' +
      '<span class="ai-av"><img src="assets/opt/logo-circle.png" alt=""></span>' +
      '<div class="ai-id"><b>مساعد خطوة<span class="ai-live"><i></i>متصل الآن</span></b>' +
      '<small>مساعدك الذكي — بيفهم مصري</small></div>';
    head.querySelector('.ai-back').addEventListener('click', function(){ go(LAST); });
    main.insertBefore(head, main.firstChild);
  }

  var t = 0;
  function paint(){
    clearTimeout(t);
    t = setTimeout(function(){ paintTab(); paintHead(); }, 40);
  }

  function boot(){
    paint();
    window.addEventListener('hashchange', paint);
    var app = document.getElementById('app') || document.body;
    new MutationObserver(paint).observe(app, { childList: true, subtree: true });
    document.addEventListener('click', function(e){
      var t2 = e.target.closest && e.target.closest('[data-go]');
      if(!t2) return;
      var r = t2.getAttribute('data-go');
      if(TABS.indexOf(r) >= 0) LAST = r;
    }, true);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
