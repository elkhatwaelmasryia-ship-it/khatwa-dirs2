/* ============ helpers + first screens ============ */
(function(){
  var H = window.H = {};
  H.lang = function(){ return document.documentElement.getAttribute('lang')==='en' ? 1 : 0; };
  H.L = function(p){ return Array.isArray(p) ? (p[H.lang()] || p[0]) : p; };

  H.t = function(key){
    var s = (window.TXT||{})[key];
    return s ? (s[H.lang()] || s[0]) : key;
  };

  H.cover = function(key, glyphSize){
    var c = (window.D.covers[key] || window.D.covers.atom);
    return '<div class="cover" style="background:'+c[0]+'">'
      + '<span class="lines"></span>'
      + '<span class="orb" style="width:70px;height:70px;left:-14px;top:-10px;background:rgba(255,255,255,.35)"></span>'
      + '<span class="orb" style="width:60px;height:60px;right:-16px;bottom:-14px;background:rgba(140,210,255,.4)"></span>'
      + '<span class="glyph">'+window.I(c[1], glyphSize||30)+'</span>'
      + '</div>';
  };

  H.stars = function(){
    var out = '<span class="stars">';
    for(var i=0;i<5;i++){ out += '<svg viewBox="0 0 24 24"><path d="M12 3.8l2.5 5.1 5.6.8-4 3.9 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4-3.9 5.6-.8z"/></svg>'; }
    return out + '</span>';
  };

  H.teacher = function(id){
    var t = (window.D.teachers||[]).filter(function(x){return x.id===id;})[0];
    return t || window.D.teachers[0];
  };

  H.initials = function(name){
    var clean = String(name).replace(/^(أ\.|د\.|م\.)\s*/,'').trim();
    return clean.charAt(0);
  };

  H.money = function(n){
    return '<span class="num">'+Number(n).toLocaleString('en-US')+'</span>';
  };

  H.priceTag = function(c){
    return '<span class="price">'+H.money(c.price)+'<small>ج.م</small></span>'
      + (c.old ? ' <span class="price old">'+H.money(c.old)+'</span>' : '');
  };

  H.courseCard = function(c){
    var tch = H.teacher(c.tch);
    var state = c.enrolled
      ? '<span class="enrolled">'+window.I('play',11)+' '+H.t('continue')+'</span>'
      : H.priceTag(c);
    return '<a class="crs glass" href="#/course/'+c.id+'">'
      + '<div class="crs-cover">'+(c.enrolled?'':'<span class="crs-tag">'+H.L(c.tag)+'</span>')+H.cover(c.cov,28)+'</div>'
      + '<div class="crs-body">'
      +   '<div class="crs-title">'+H.L(c.t)+'</div>'
      +   '<div class="crs-sub">'+H.L(tch.n)+' · '+H.L(c.tag)+'</div>'
      +   '<div class="crs-meta"><span>'+window.I('book',11)+' '+c.lessons+' '+H.t('lesson_word')+'</span>'
      +     '<span>'+window.I('clock',11)+' '+c.hours+' '+H.t('hour_word')+'</span>'
      +     '<span>'+window.I('star',10)+' '+c.rate+'</span></div>'
      +   (c.enrolled ? '<div class="bar"><i style="width:'+c.progress+'%"></i></div>' : '')
      +   '<div class="crs-foot">'+state+'<span class="tiny">'+c.st.toLocaleString('en-US')+' '+H.t('students_word')+'</span></div>'
      + '</div></a>';
  };

  H.sectionHead = function(title, href, moreLabel){
    return '<div class="sec-head"><h2>'+title+'</h2>'
      + (href ? '<a class="more" href="'+href+'">'+(moreLabel||H.t('all'))+' '+window.I('arrow',13)+'</a>' : '')
      + '</div>';
  };

  H.ring = function(pct, size, stroke){
    var r = (size/2) - (stroke/2);
    var c = 2*Math.PI*r;
    var off = c - (c*pct/100);
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'">'
      + '<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="rgba(255,255,255,.26)" stroke-width="'+stroke+'"/>'
      + '<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="currentColor" stroke-width="'+stroke+'" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/>'
      + '</svg>';
  };

  var CATS = [['فيزياء','Physics'],['كيمياء','Chemistry'],['أحياء','Biology'],['برمجة','Programming'],['رياضيات','Maths'],['إنجليزي','English']];
  var V = window.VIEWS = window.VIEWS || {};

  /* ---------------- home ---------------- */
  V.home = {
    title:['الرئيسية','Home'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'home',
    render:function(){
      var d = window.D, me = d.me;
      var enrolled = d.courses.filter(function(c){return c.enrolled;});
      var resume = d.courses.filter(function(c){return c.enrolled && c.last;})[0] || enrolled[0];
      var h = '<div class="screen">';

      h += '<section class="hero">'
        + '<div class="hero-top"><div>'
        +   '<div class="hello">'+H.t('greeting')+'</div>'
        +   '<div class="hero-name">'+H.L(me.name)+'</div>'
        +   '<div class="hero-sub">'+H.L(me.grade)+'</div>'
        + '</div>'
        + '<div class="hero-ring">'+H.ring(me.overall,66,5)+'<span class="rv num">'+me.overall+'%</span></div>'
        + '</div>'
        + '<div class="hero-stats">'
        +   '<div class="hstat"><b class="num">'+me.hours+'</b><span>'+H.t('hour_word')+' '+H.t('watched')+'</span></div>'
        +   '<div class="hstat"><b class="num">'+me.points+'</b><span>'+H.t('points')+'</span></div>'
        +   '<div class="hstat"><b class="num">'+me.streak+'</b><span>'+H.t('streak')+'</span></div>'
        + '</div>'
        + '</section>';

      if(resume){
        h += '<a class="resume glass" href="#/lesson/'+resume.id+'">'
          + '<div class="resume-cover">'+H.cover(resume.cov,26)+'</div>'
          + '<div class="resume-body">'
          +   '<div class="resume-k">'+H.t('pickup')+'</div>'
          +   '<div class="resume-t">'+H.L(resume.last)+'</div>'
          +   '<div class="resume-m">'+H.L(resume.t)+' · '+resume.progress+'%</div>'
          +   '<div class="bar"><i style="width:'+resume.progress+'%"></i></div>'
          + '</div>'
          + '<span class="resume-play">'+window.I('play',15)+'</span></a>';
      }

      h += '<div class="chip-row" style="margin-top:16px">'
        + '<a class="chip on" href="#/courses">'+H.t('all')+'</a>';
      CATS.slice(0,5).forEach(function(c){
        h += '<a class="chip" href="#/courses">'+H.L(c)+'</a>';
      });
      h += '</div>';

      h += H.sectionHead(H.t('my_courses'), '#/courses');
      enrolled.forEach(function(c){ h += H.courseCard(c); });

      h += H.sectionHead(H.t('packages'), '#/packages');
      h += '<div class="pkg-scroll">';
      d.packages.forEach(function(p){
        h += '<a class="pkg-card '+(p.cls||'')+'" href="#/packages">'
          + '<div class="pkg-name">'+H.L(p.n)+'</div>'
          + '<div class="pkg-desc">'+H.L(p.d)+'</div>'
          + '<div class="pkg-price num">'+p.price.toLocaleString('en-US')+'<small>ج.م</small></div>'
          + '<ul class="pkg-list">';
        p.items.slice(0,3).forEach(function(it){ h += '<li>'+window.I('check',11)+' '+it+'</li>'; });
        h += '</ul><div class="pkg-btn">'+H.t('view_package')+'</div></a>';
      });
      h += '</div>';

      h += H.sectionHead(H.t('teachers'), '#/teachers');
      h += '<div class="tch-scroll">';
      d.teachers.slice(0,5).forEach(function(t){
        h += '<a class="tch-card glass" href="#/teacher/'+t.id+'">'
          + '<div class="avatar '+t.av+'">'+H.initials(H.L(t.n))+'</div>'
          + '<div class="tch-name">'+H.L(t.n)+'</div>'
          + '<div class="tch-spec">'+H.L(t.s)+'</div>'
          + '<div class="tch-rate">'+window.I('star',10)+' '+t.rate.toFixed(1)+'</div></a>';
      });
      h += '</div>';

      h += H.sectionHead(H.t('store'), '#/store');
      h += '<div class="store-grid">';
      d.products.forEach(function(p){
        h += '<div class="prod glass"><div class="prod-art">'+H.cover(p.cov,26)+'</div>'
          + '<div class="prod-t">'+H.L(p.t)+'</div><div class="prod-m">'+H.L(p.m)+'</div>'
          + '<div class="prod-f"><span class="price">'+p.price+'<small>ج.م</small></span>'
          + '<button class="btn btn-ghost btn-sm" data-buy="'+p.id+'">'+H.t('buy')+'</button></div></div>';
      });
      h += '</div>';

      h += '<div class="divider"></div>'
        + '<div style="text-align:center;padding:10px 0 4px">'
        + '<div style="width:76px;height:64px;margin:0 auto;background:#fff;border-radius:14px;padding:7px;box-shadow:0 14px 26px -18px rgba(11,32,64,.8)">'
        + '<img src="logo-mark.png" alt="الخطوة أكاديمي" style="width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply"></div>'
        + '<div class="tiny" style="margin-top:8px">'+H.t('footer_line')+'</div></div>';

      return h + '</div>';
    }
  };

  /* ---------------- courses ---------------- */
  V.courses = {
    title:['الكورسات','Courses'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'courses',
    render:function(){
      var d = window.D;
      var h = '<div class="screen">'
        + '<div class="search">'+window.I('search',17)
        + '<input id="courseSearch" type="search" placeholder="'+H.t('search_ph')+'" aria-label="'+H.t('search_ph')+'">'
        + '<span class="sbtn">'+window.I('filter',15)+'</span></div>'
        + '<div class="chip-row" id="courseFilters" style="margin-top:12px">'
        + '<button class="chip on" data-cat="all">'+H.t('all')+'</button>';
      CATS.forEach(function(c){
        h += '<button class="chip" data-cat="'+c[0]+'">'+H.L(c)+'</button>';
      });
      h += '</div>'
        + '<div class="filter-row"><span class="tiny" id="courseCount">'+d.courses.length+' '+H.t('course_word')+'</span>'
        + '<button class="sort-btn" id="sortBtn">'+window.I('filter',13)+' '+H.t('sort_recent')+'</button></div>'
        + '<div id="courseList">';
      d.courses.forEach(function(c){ h += H.courseCard(c); });
      h += '</div></div>';
      return h;
    }
  };

  /* ---------------- course detail ---------------- */
  V.course = {
    title:['تفاصيل الكورس','Course'], kicker:['الكورسات','Courses'], tab:'courses', back:'#/courses',
    render:function(arg){
      var d = window.D;
      var c = d.courses.filter(function(x){return x.id===(arg||'c1');})[0] || d.courses[0];
      var tch = H.teacher(c.tch);
      var h = '<div class="screen">'
        + '<div class="c-hero">'+H.cover(c.cov,64)+'<div class="c-hero-veil"></div>'
        + '<div class="c-hero-body"><div class="c-hero-tags">'
        +   '<span class="badge accent">'+H.L(c.tag)+'</span>'
        +   (c.enrolled ? '<span class="badge">'+H.t('subscribed')+'</span>' : '<span class="badge">'+H.t('locked_chapters')+'</span>')
        + '</div><h2>'+H.L(c.t)+'</h2><div class="sub">'+H.L(c.sub)+'</div></div></div>'
        + '<div class="c-metrics">'
        +   '<div class="c-metric"><b class="num">'+c.lessons+'</b><span>'+H.t('lesson_word')+'</span></div>'
        +   '<div class="c-metric"><b class="num">'+c.hours+'</b><span>'+H.t('hour_word')+'</span></div>'
        +   '<div class="c-metric"><b class="num">'+c.st.toLocaleString('en-US')+'</b><span>'+H.t('students_word')+'</span></div>'
        +   '<div class="c-metric"><b class="num">'+c.rate+'</b><span>'+H.t('rating_word')+'</span></div>'
        + '</div>'
        + '<a class="teacher-inline glass" href="#/teacher/'+tch.id+'">'
        +   '<span class="avatar '+tch.av+'">'+H.initials(H.L(tch.n))+'</span>'
        +   '<span style="flex:1"><span style="display:block;font-size:12.5px;font-weight:700">'+H.L(tch.n)+'</span>'
        +   '<span class="tiny">'+H.L(tch.s)+' · '+tch.c+' '+H.t('course_word')+'</span></span>'
        +   '<span class="verify">'+window.I('verified',20)+'</span></a>';

      h += '<div class="sec-head"><h2>'+H.t('chapters')+'</h2><span class="tiny">'+c.chapters.length+' '+H.t('chapter_word')+'</span></div>';
      c.chapters.forEach(function(ch, i){
        var open = (c.enrolled && i===1) || (i===0 && !c.enrolled);
        var mins = ch.lessons.reduce(function(a,l){return a+parseInt(l.d,10);},0);
        h += '<div class="chap glass-soft '+(open?'open':'')+'">'
          + '<button class="chap-head" data-chap>'
          +   '<span class="chap-idx num">'+(i+1)+'</span>'
          +   '<span class="chap-t">'+H.L(ch.t)+'<span class="chap-m">'+ch.lessons.length+' '+H.t('lesson_word')+' · '+mins+' '+H.t('min_word')+'</span></span>'
          +   (c.enrolled ? '' : '<span class="lockpill">'+window.I('lock',10)+'</span>')
          +   '<span class="chap-chev">'+window.I('chev',16)+'</span>'
          + '</button><div class="chap-body">';
        ch.lessons.forEach(function(l, j){
          var locked = !c.enrolled && i>0;
          var cls = l.done ? 'done' : (locked ? 'locked' : '');
          var st = l.done ? window.I('check',11) : (locked ? window.I('lock',10) : (j+1));
          h += '<a class="lesson-row '+cls+'" href="#/lesson/'+c.id+'">'
            + '<span class="st">'+st+'</span><span class="ln">'+H.L(l.t)+'</span><span class="ld num">'+l.d+'</span></a>';
        });
        h += '</div></div>';
      });

      h += '<div class="glass" style="padding:14px;margin-top:14px">'
        + '<div class="between"><div><div class="k">'+H.t('rating_word')+'</div>'
        + '<div style="display:flex;align-items:center;gap:7px;margin-top:3px">'
        + '<b style="font-size:19px;font-weight:800">'+c.rate+'</b>'+H.stars(c.rate)
        + '<span class="tiny">'+c.revs+' '+H.t('review_word')+'</span></div></div>'
        + '<span class="badge line">'+H.t('top_rated')+'</span></div>'
        + '<div class="divider"></div>'
        + '<div class="row" style="gap:8px;font-size:11px;color:var(--ink2)">'+window.I('shield',15)
        + '<span>'+H.t('refund_line')+'</span></div></div>';

      if(c.enrolled){
        h += '<div class="buybar"><div style="flex:1"><div class="k">'+H.t('your_progress')+'</div>'
          + '<div class="bar" style="margin-top:5px"><i style="width:'+c.progress+'%"></i></div></div>'
          + '<a class="btn btn-accent" href="#/lesson/'+c.id+'">'+H.t('continue')+'</a></div>';
      } else {
        h += '<div class="buybar"><div style="flex:1"><div class="k">'+H.t('price_word')+'</div>'
          + '<div>'+H.priceTag(c)+'</div></div>'
          + '<button class="btn btn-accent" data-sub="'+c.id+'">'+H.t('subscribe')+'</button></div>';
      }
      return h + '</div>';
    }
  };

  /* ---------------- lesson ---------------- */
  V.lesson = {
    title:['الدرس','Lesson'], kicker:['الكورسات','Courses'], tab:'courses', back:'#/course/c1',
    render:function(arg){
      var d = window.D;
      var c = d.courses.filter(function(x){return x.id===(arg||'c1');})[0] || d.courses[0];
      var ch = c.chapters[1] || c.chapters[0];
      var lesson = ch.lessons.filter(function(l){return !l.done;})[0] || ch.lessons[0];
      var nxt = ch.lessons[2] ? ch.lessons[2] : lesson;
      var h = '<div class="screen">'
        + '<div class="player">'+H.cover(c.cov,58)+'<div class="player-veil"></div>'
        +   '<button class="play-btn" id="playBtn" aria-label="'+H.t('play')+'">'+window.I('play',24)+'</button>'
        +   '<div class="pl-foot"><span class="pl-time num" id="plCur">12:40</span>'
        +   '<span class="pl-bar"><i id="plFill" style="width:48%"></i></span>'
        +   '<span class="pl-time num">'+lesson.d+'</span></div></div>'
        + '<div class="lesson-h"><h2>'+H.L(lesson.t)+'</h2>'
        +   '<span class="badge line">'+H.t('hd')+'</span></div>'
        + '<div class="tiny">'+H.L(c.t)+' · '+H.L(ch.t)+'</div>'
        + '<div class="row" style="gap:8px;margin-top:12px">'
        +   '<a class="btn btn-accent" style="flex:1" href="#/quiz">'+window.I('target',16)+' '+H.t('open_quiz')+'</a>'
        +   '<button class="btn btn-ghost" data-mark="1">'+window.I('book',16)+'</button>'
        +   '<button class="btn btn-ghost" data-share="1">'+window.I('share',16)+'</button></div>'
        + '<div class="sec-head" style="margin-top:18px"><h2>'+H.t('next_up')+'</h2></div>'
        + '<div class="crs glass"><div class="crs-cover">'+H.cover(c.cov,26)+'</div>'
        +   '<div class="crs-body"><div class="crs-title">'+H.L(nxt.t)+'</div>'
        +   '<div class="crs-sub">'+H.t('lesson_word')+' 4 · '+H.L(ch.t)+'</div>'
        +   '<div class="crs-foot"><span class="tiny">'+H.t('auto_next')+'</span>'
        +   '<a class="btn btn-ghost btn-sm" href="#/lesson/'+c.id+'">'+H.t('next')+'</a></div></div></div>'
        + '<div class="tabs" id="lessonTabs">'
        +   '<button class="on" data-tab="files">'+H.t('tab_files')+'</button>'
        +   '<button data-tab="quiz">'+H.t('tab_quiz')+'</button>'
        +   '<button data-tab="notes">'+H.t('tab_notes')+'</button>'
        +   '<button data-tab="rate">'+H.t('tab_rate')+'</button></div>'
        + '<div class="tab-panel" id="lessonPanel">';

      h += '<div data-panel="files">'
        + '<div class="attach"><span class="fi">'+window.I('file',16)+'</span>'
        + '<span class="an">'+H.t('att1')+'<span class="as">PDF · 2.4 MB</span></span>'
        + '<button class="btn btn-ghost btn-sm" data-dl="1">'+window.I('download',14)+'</button></div>'
        + '<div class="attach"><span class="fi">'+window.I('file',16)+'</span>'
        + '<span class="an">'+H.t('att2')+'<span class="as">PDF · 1.1 MB</span></span>'
        + '<button class="btn btn-ghost btn-sm" data-dl="2">'+window.I('download',14)+'</button></div></div>'
        + '<div data-panel="quiz" hidden>'
        + '<div class="glass" style="padding:14px"><div class="between">'
        + '<div><b style="font-size:12.5px">'+H.t('quiz_name')+'</b><div class="tiny">'+H.t('quiz_meta')+'</div></div>'
        + '<a class="btn btn-accent btn-sm" href="#/quiz">'+H.t('start')+'</a></div></div></div>'
        + '<div data-panel="notes" hidden>'
        + '<div class="note-box">'+H.t('note_seed')+'</div>'
        + '<button class="btn btn-ghost btn-block" style="margin-top:8px" data-save-note="1">'+H.t('save_note')+'</button></div>'
        + '<div data-panel="rate" hidden>'
        + '<div class="glass" style="padding:16px;text-align:center">'
        + '<div class="small" style="font-weight:600">'+H.t('rate_q')+'</div>'
        + '<div class="rate-row" id="rateRow">'
        + [1,2,3,4,5].map(function(i){return '<button data-star="'+i+'">'+window.I('star',26)+'</button>';}).join('')
        + '</div><div class="tiny">'+H.t('rate_hint')+'</div></div></div>';

      return h + '</div></div>';
    }
  };

  /* ---------------- quiz ---------------- */
  V.quiz = {
    title:['الكويز','Quiz'], kicker:['الفيزياء','Physics'], tab:'courses', back:'#/lesson/c1',
    render:function(){
      return '<div class="screen" id="quizScreen">'+window.quizMarkup()+'</div>';
    }
  };

  /* ---------------- assistant ---------------- */
  V.assistant = {
    title:['مساعد خطوة','Khatwa assistant'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'assistant',
    render:function(){
      var h = '<div class="screen" style="min-height:calc(100dvh - 200px);display:flex;flex-direction:column">'
        + '<div class="glass" style="padding:14px;display:flex;gap:11px;align-items:center">'
        + '<span class="pill-ico">'+window.I('sparkle',18)+'</span>'
        + '<div><b style="font-size:12.5px">'+H.t('assistant_name')+'</b>'
        + '<div class="tiny">'+H.t('assistant_sub')+'</div></div></div>'
        + '<div class="chat-wrap" style="margin-top:14px" id="chatWrap">'
        + '<div class="bub ai">'+H.t('chat_1')+'</div>'
        + '<div class="bub me">'+H.t('chat_2')+'</div>'
        + '<div class="bub ai">'+H.t('chat_3')+'</div>'
        + '</div>'
        + '<div class="chip-row" style="margin-top:10px">'
        + '<button class="chip" data-ask="1">'+H.t('sug_1')+'</button>'
        + '<button class="chip" data-ask="2">'+H.t('sug_2')+'</button>'
        + '<button class="chip" data-ask="3">'+H.t('sug_3')+'</button></div>'
        + '<div class="chat-in"><div class="inp" style="flex:1"><input id="chatIn" placeholder="'+H.t('chat_ph')+'"></div>'
        + '<button class="send" id="chatSend" aria-label="send">'+window.I('arrow',18)+'</button></div>'
        + '</div>';
      return h;
    }
  };
})();
