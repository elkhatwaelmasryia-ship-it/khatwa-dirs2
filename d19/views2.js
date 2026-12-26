/* ============ remaining screens ============ */
(function(){
  var H = window.H, V = window.VIEWS = window.VIEWS || {};

  /* ---------------- packages ---------------- */
  V.packages = {
    title:['الباقات','Bundles'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'packages',
    render:function(){
      var h = '<div class="screen">'
        + '<div class="glass" style="padding:14px;margin-bottom:14px">'
        + '<div class="k">'+H.t('pkg_kicker')+'</div>'
        + '<div style="font-size:14.5px;font-weight:700;margin-top:3px">'+H.t('pkg_head')+'</div>'
        + '<div class="tiny" style="margin-top:4px">'+H.t('pkg_sub')+'</div></div>';
      window.D.packages.forEach(function(p){
        h += '<div class="pkg-wide '+(p.cls||'')+'">'
          + (p.ribbon.length ? '<span class="ribbon badge '+(p.cls?'accent':'line')+'">'+H.L(p.ribbon)+'</span>' : '')
          + '<div class="pkg-name" style="font-size:14px">'+H.L(p.n)+'</div>'
          + '<div class="pkg-desc">'+H.L(p.d)+'</div>'
          + '<div class="pkg-price num">'+p.price.toLocaleString('en-US')+'<small>ج.م</small>'
          + '<span class="price old" style="margin-inline-start:8px;color:'+(p.cls?'rgba(255,255,255,.5)':'var(--ink4)')+'">'+p.old.toLocaleString('en-US')+'</span></div>'
          + '<div class="pkg-feats">';
        p.items.forEach(function(it){ h += '<div class="pkg-feat">'+window.I('check',13)+' '+it+'</div>'; });
        h += '</div><div class="hair" style="margin:13px 0 11px"></div>'
          + '<div class="between"><span class="tiny">'+H.t('pkg_note')+'</span>'
          + '<button class="btn '+(p.cls?'btn-accent':'btn-ghost')+'" style="'+(p.cls?'background:rgba(255,255,255,.95);color:#12325C;box-shadow:0 10px 20px -14px rgba(0,0,0,.6)':'')+'" data-pkg="'+p.id+'">'+H.t('subscribe_pkg')+'</button></div>'
          + '</div>';
      });
      h += '<div class="glass" style="padding:14px;margin-top:6px">'
        + '<div class="row" style="gap:9px">'+window.I('shield',18)+'<div>'
        + '<b style="font-size:12px">'+H.t('pay_title')+'</b>'
        + '<div class="tiny" style="margin-top:2px">'+H.t('pay_methods')+'</div></div></div></div></div>';
      return h;
    }
  };

  /* ---------------- teachers ---------------- */
  V.teachers = {
    title:['المدرسين','Teachers'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'teachers',
    render:function(){
      var h = '<div class="screen">'
        + '<div class="between" style="margin-bottom:12px">'
        + '<span class="tiny">'+window.D.teachers.length+' '+H.t('teacher_word')+'</span>'
        + '<span class="seg" id="tView"><button class="on" data-v="grid">'+window.I('grid',14)+'</button>'
        + '<button data-v="list">'+window.I('filter',14)+'</button></span></div>'
        + '<div id="teacherWrap" class="tgrid">';
      window.D.teachers.forEach(function(t){
        h += '<a class="tcard glass" href="#/teacher/'+t.id+'">'
          + '<div class="avatar '+t.av+'">'+H.initials(H.L(t.n))+'</div>'
          + '<div class="tch-name">'+H.L(t.n)+'</div>'
          + '<div class="tch-spec">'+H.L(t.s)+' · '+t.c+' '+H.t('course_word')+'</div>'
          + '<div class="tch-rate">'+window.I('star',10)+' '+t.rate.toFixed(1)+' · '+t.st.toLocaleString('en-US')+'</div></a>';
      });
      h += '</div>'
        + '<a class="glass" href="#/support" style="display:flex;align-items:center;gap:12px;padding:14px;margin-top:2px">'
        + '<span class="pill-ico">'+window.I('users',18)+'</span>'
        + '<span style="flex:1"><b style="display:block;font-size:12px">'+H.t('teach_with_us')+'</b>'
        + '<span class="tiny">'+H.t('teach_with_us_sub')+'</span></span>'
        + '<span style="color:var(--ink4)">'+window.I('arrow',15)+'</span></a>'
        + '</div>';
      return h;
    }
  };

  /* ---------------- teacher page ---------------- */
  V.teacher = {
    title:['صفحة المدرس','Teacher'], kicker:['المدرسين','Teachers'], tab:'teachers', back:'#/teachers',
    render:function(arg){
      var d = window.D;
      var t = d.teachers.filter(function(x){return x.id===(arg||'t1');})[0] || d.teachers[0];
      var mine = d.courses.filter(function(c){return c.tch===t.id;});
      var h = '<div class="screen">'
        + '<div class="tp-head glass">'
        +   '<div class="avatar '+t.av+'">'+H.initials(H.L(t.n))+'</div>'
        +   '<div class="tp-name">'+H.L(t.n)+(t.v?'<span class="verify">'+window.I('verified',17)+'</span>':'')+'</div>'
        +   '<div class="tp-spec">'+H.L(t.s)+'</div>'
        +   '<div class="tp-stats">'
        +     '<div class="tp-stat"><b class="num">'+t.c+'</b><span>'+H.t('course_word')+'</span></div>'
        +     '<div class="tp-stat"><b class="num">'+t.st.toLocaleString('en-US')+'</b><span>'+H.t('students_word')+'</span></div>'
        +     '<div class="tp-stat"><b class="num">'+t.rate.toFixed(1)+'</b><span>'+H.t('rating_word')+'</span></div>'
        +   '</div>'
        +   '<div class="tp-bio">'+H.L(t.bio)+'</div>'
        +   '<div class="row" style="gap:8px;margin-top:12px">'
        +     '<button class="btn btn-accent" style="flex:1" data-follow="'+t.id+'">'+H.t('follow')+'</button>'
        +     '<button class="btn btn-ghost" data-msg="'+t.id+'">'+window.I('chat',16)+'</button></div>'
        + '</div>'
        + H.sectionHead(H.t('teacher_courses'));
      if(mine.length){
        mine.forEach(function(c){ h += H.courseCard(c); });
      } else {
        h += '<div class="empty glass"><div class="tiny">'+H.t('no_courses')+'</div></div>';
      }
      return h + '</div>';
    }
  };

  /* ---------------- account ---------------- */
  V.account = {
    title:['حسابي','Account'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'account',
    render:function(){
      var me = window.D.me;
      var rows = [
        ['play', H.t('my_courses'), H.t('my_courses_sub'), '#/progress', '4'],
        ['target', H.t('progress'), H.t('progress_sub'), '#/progress', me.overall+'%'],
        ['bell', H.t('notifs'), H.t('notifs_sub'), '#/notifs', '2'],
        ['wallet', H.t('wallet'), H.t('wallet_sub'), '#/wallet', me.balance+' ج.م'],
        ['gift', H.t('packages'), H.t('packages_sub'), '#/packages', ''],
        ['settings', H.t('settings'), H.t('settings_sub'), '#/settings', ''],
        ['support', H.t('support'), H.t('support_sub'), '#/support', ''],
        ['shield', H.t('admin'), H.t('admin_sub'), '#/admin', '']
      ];
      var h = '<div class="screen">'
        + '<div class="acc-head glass"><div class="acc-top">'
        +   '<div class="avatar g6">'+H.initials(H.L(me.name))+'</div>'
        +   '<div style="flex:1"><div class="acc-name">'+H.L(me.name)+'</div>'
        +   '<div class="acc-sub">'+H.L(me.grade)+' · '+me.phone+'</div></div>'
        +   '<button class="hdr-btn" data-edit="1">'+window.I('edit',16)+'</button></div>'
        +   '<div class="acc-chips">'
        +     '<span class="chip on">'+window.I('fire',13)+' '+me.streak+' '+H.t('streak')+'</span>'
        +     '<span class="chip">'+window.I('star',13)+' '+me.points+' '+H.t('points')+'</span>'
        +   '</div></div>'
        + '<div class="menu glass">';
      rows.forEach(function(r){
        h += '<a class="mrow" href="'+r[3]+'">'
          + '<span class="mi">'+window.I(r[0],17)+'</span>'
          + '<span class="mt"><b>'+r[1]+'</b><span>'+r[2]+'</span></span>'
          + (r[4] ? '<span class="mc num">'+r[4]+'</span>' : '')
          + '<span style="color:var(--ink4)">'+window.I('arrow',15)+'</span></a>';
      });
      h += '</div>'
        + '<button class="btn btn-ghost btn-block" style="margin-top:14px;color:var(--ink2)" data-logout="1">'
        + window.I('logout',16)+' '+H.t('logout')+'</button>'
        + '<div class="tiny" style="text-align:center;margin-top:12px">'+H.t('version_line')+'</div>'
        + '</div>';
      return h;
    }
  };

  /* ---------------- progress ---------------- */
  V.progress = {
    title:['تقدّمي','Progress'], kicker:['حسابي','Account'], tab:'account', back:'#/account',
    render:function(){
      var d = window.D, me = d.me;
      var max = Math.max.apply(null, d.weekly.map(function(w){return w.v;}));
      var h = '<div class="screen">'
        + '<div class="ring-card glass">'
        +   '<div class="ring" style="color:var(--accent)">'+H.ring(me.overall,104,8)
        +     '<div class="rv"><b class="num">'+me.overall+'%</b><span>'+H.t('completed')+'</span></div></div>'
        +   '<div style="flex:1">'
        +     '<div class="k">'+H.t('overall')+'</div>'
        +     '<div style="font-size:13px;font-weight:700;margin-top:2px">'+H.t('overall_line')+'</div>'
        +     '<div class="tiny" style="margin-top:6px">'+H.t('overall_hint')+'</div>'
        +   '</div></div>'
        + '<div class="grid2" style="margin-top:12px">'
        +   '<div class="kpi glass"><div class="kk">'+H.t('hour_word')+' '+H.t('watched')+'</div><div class="kv num">'+me.hours+'</div><div class="kd">+6 '+H.t('this_week')+'</div></div>'
        +   '<div class="kpi glass"><div class="kk">'+H.t('streak')+'</div><div class="kv num">'+me.streak+'</div><div class="kd">'+H.t('days')+'</div></div>'
        + '</div>'
        + '<div class="sec-head"><h2>'+H.t('weekly')+'</h2><span class="tiny">'+H.t('minutes')+'</span></div>'
        + '<div class="glass" style="padding:14px"><div class="chart">';
      d.weekly.forEach(function(w, i){
        var hh = Math.round(w.v/max*78);
        h += '<div class="cb"><div class="cbar '+(i===5?'dim':'')+'" style="height:'+Math.max(hh,6)+'px"></div>'
          + '<div class="cl">'+H.L(w.d)+'</div></div>';
      });
      h += '</div></div>'
        + '<div class="sec-head"><h2>'+H.t('by_subject')+'</h2></div>';
      d.subjects.forEach(function(s){
        h += '<div class="subject"><span class="avatar '+(s.cov==='flask'?'g2':s.cov==='dna'?'g3':s.cov==='code'?'g4':'g6')+'" style="width:34px;height:34px;font-size:12px;margin:0">'+window.I(s.cov==='code'?'code':s.cov==='dna'?'dna':s.cov==='flask'?'flask':'atom',15)+'</span>'
          + '<div style="flex:1"><div class="between"><span class="sn">'+H.L(s.n)+'</span><span class="sp num">'+s.p+'%</span></div>'
          + '<div class="bar"><i style="width:'+s.p+'%"></i></div></div></div>';
      });
      h += '<div class="glass" style="padding:14px;margin-top:6px;display:flex;align-items:center;gap:11px">'
        + '<span class="pill-ico">'+window.I('medal',18)+'</span>'
        + '<div style="flex:1"><b style="font-size:12px">'+H.t('cert_title')+'</b>'
        + '<div class="tiny">'+H.t('cert_sub')+'</div></div>'
        + '<button class="btn btn-ghost btn-sm" data-soon="'+H.t('cert_soon')+'">'+H.t('view')+'</button></div>'
        + '</div>';
      return h;
    }
  };

  /* ---------------- notifications ---------------- */
  V.notifs = {
    title:['الإشعارات','Notifications'], kicker:['حسابي','Account'], tab:'account', back:'#/account',
    render:function(){
      var h = '<div class="screen">'
        + '<div class="between" style="margin-bottom:12px"><span class="tiny">'+H.t('notif_line')+'</span>'
        + '<button class="sort-btn" data-readall="1">'+window.I('check',13)+' '+H.t('mark_read')+'</button></div>';
      window.D.notifs.forEach(function(n){
        h += '<div class="notif '+(n.unread?'unread':'')+'">'
          + '<span class="ni">'+window.I(n.ic,17)+'</span>'
          + '<div class="nt"><b>'+H.L(n.t)+'</b><p>'+H.L(n.p)+'</p><time>'+H.L(n.time)+'</time></div>'
          + (n.unread?'<span class="dot"></span>':'') + '</div>';
      });
      return h + '</div>';
    }
  };

  /* ---------------- wallet ---------------- */
  V.wallet = {
    title:['المحفظة','Wallet'], kicker:['حسابي','Account'], tab:'account', back:'#/account',
    render:function(){
      var me = window.D.me;
      var h = '<div class="screen">'
        + '<div class="wallet-card"><div class="w-label">'+H.t('balance')+'</div>'
        + '<div class="w-bal num">'+me.balance+'<small> ج.م</small></div>'
        + '<div class="w-actions"><button class="btn btn-ghost" data-topup="1">'+window.I('plus',15)+' '+H.t('topup')+'</button>'
        + '<button class="btn btn-ghost" data-soon="'+H.t('soon_pay')+'">'+window.I('wallet',15)+' '+H.t('pay_methods_short')+'</button></div></div>'
        + '<div class="sec-head"><h2>'+H.t('txns')+'</h2><span class="tiny">'+H.t('december')+'</span></div>';
      window.D.txns.forEach(function(t){
        h += '<div class="txn"><span class="ti">'+window.I(t.plus?'plus':'wallet',15)+'</span>'
          + '<span class="tt">'+H.L(t.t)+'<span>'+H.L(t.d)+'</span></span>'
          + '<span class="ta num '+(t.plus?'plus':'')+'"><span dir="ltr">'+t.a+'</span> ج.م</span></div>';
      });
      h += '<div class="glass" style="padding:13px;margin-top:8px"><div class="row" style="gap:9px">'
        + window.I('shield',17)+'<span class="tiny">'+H.t('secure_pay')+'</span></div></div></div>';
      return h;
    }
  };

  /* ---------------- support ---------------- */
  V.support = {
    title:['الدعم','Support'], kicker:['حسابي','Account'], tab:'account', back:'#/account',
    render:function(){
      var h = '<div class="screen">'
        + '<div class="help-card glass">'
        + '<div class="ic">'+window.I('support',24)+'</div>'
        + '<b style="font-size:14px">'+H.t('support_title')+'</b>'
        + '<div class="tiny" style="margin-top:4px">'+H.t('support_sub')+'</div>'
        + '<div class="row" style="gap:8px;margin-top:14px">'
        + '<button class="btn btn-accent" style="flex:1" data-chat="1">'+window.I('chat',16)+' '+H.t('chat_support')+'</button>'
        + '<button class="btn btn-ghost" data-call="1">'+window.I('phone',16)+'</button></div></div>'
        + '<div class="sec-head"><h2>'+H.t('faq')+'</h2></div>';
      window.D.faq.forEach(function(f){
        h += '<div class="faq glass-soft"><button data-faq>'+window.I('chat',15)+' '+H.L(f.q)
          + '<span class="fchev">'+window.I('chev',16)+'</span></button>'
          + '<div class="fa"><span>'+H.L(f.a)+'</span></div></div>';
      });
      return h + '</div>';
    }
  };

  /* ---------------- settings ---------------- */
  V.settings = {
    title:['الإعدادات','Settings'], kicker:['حسابي','Account'], tab:'account', back:'#/account',
    render:function(){
      var st = window.STATE;
      var sw = [['cobalt','#1F5AA8'],['azure','#22708F'],['violet','#5852AE'],['graphite','#3F4C66'],['teal','#14706B']];
      var h = '<div class="screen">'
        + '<div class="glass" style="padding:4px 14px">'
        + '<div class="field"><div class="fl"><b>'+H.t('dark_mode')+'</b><span>'+H.t('dark_sub')+'</span></div>'
        +   '<button class="switch '+(st.theme==='dark'?'on':'')+'" id="themeSw" aria-label="dark mode"></button></div>'
        + '<div class="field"><div class="fl"><b>'+H.t('accent')+'</b><span>'+H.t('accent_sub')+'</span></div>'
        +   '<div class="swatches">';
      sw.forEach(function(s){
        h += '<button class="sw '+(st.accent===s[0]?'on':'')+'" data-accent="'+s[0]+'" style="background:'+s[1]+'" aria-label="'+s[0]+'"></button>';
      });
      h += '</div></div>'
        + '<div class="field"><div class="fl"><b>'+H.t('radius')+'</b><span>'+H.t('radius_sub')+'</span></div>'
        +   '<div class="radios">'
        +     '<button data-radius="0.72" class="'+(st.radius==='0.72'?'on':'')+'">'+H.t('sharp')+'</button>'
        +     '<button data-radius="1" class="'+(st.radius==='1'?'on':'')+'">'+H.t('normal')+'</button>'
        +     '<button data-radius="1.35" class="'+(st.radius==='1.35'?'on':'')+'">'+H.t('round')+'</button>'
        +   '</div></div>'
        + '<div class="field"><div class="fl"><b>'+H.t('language')+'</b><span>'+H.t('language_sub')+'</span></div>'
        +   '<div class="radios">'
        +     '<button data-lang="ar" class="'+(st.lang==='ar'?'on':'')+'">العربية</button>'
        +     '<button data-lang="en" class="'+(st.lang==='en'?'on':'')+'">English</button>'
        +   '</div></div>'
        + '</div>'
        + '<div class="glass" style="padding:4px 14px;margin-top:12px">'
        + '<div class="field"><div class="fl"><b>'+H.t('notif_push')+'</b><span>'+H.t('notif_push_sub')+'</span></div>'
        +   '<button class="switch on" data-toggle="1"></button></div>'
        + '<div class="field"><div class="fl"><b>'+H.t('download_wifi')+'</b><span>'+H.t('download_wifi_sub')+'</span></div>'
        +   '<button class="switch on" data-toggle="1"></button></div>'
        + '<div class="field"><div class="fl"><b>'+H.t('autoplay')+'</b><span>'+H.t('autoplay_sub')+'</span></div>'
        +   '<button class="switch" data-toggle="1"></button></div>'
        + '</div>'
        + '<div class="glass" style="padding:4px 14px;margin-top:12px">'
        + '<a class="field" href="#/account"><div class="fl"><b>'+H.t('account_data')+'</b><span>'+H.t('account_data_sub')+'</span></div>'
        +   '<span style="color:var(--ink4)">'+window.I('arrow',15)+'</span></a>'
        + '<a class="field" href="#/support"><div class="fl"><b>'+H.t('support')+'</b><span>'+H.t('support_sub')+'</span></div>'
        +   '<span style="color:var(--ink4)">'+window.I('arrow',15)+'</span></a>'
        + '</div>'
        + '<div class="tiny" style="text-align:center;margin-top:14px">'+H.t('version_line')+'</div>'
        + '</div>';
      return h;
    }
  };

  /* ---------------- store ---------------- */
  V.store = {
    title:['المتجر','Store'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'home', back:'#/home',
    render:function(){
      var h = '<div class="screen">'
        + '<div class="glass" style="padding:14px;margin-bottom:14px">'
        + '<div class="k">'+H.t('store_kicker')+'</div>'
        + '<div style="font-size:14px;font-weight:700;margin-top:3px">'+H.t('store_head')+'</div>'
        + '<div class="tiny" style="margin-top:3px">'+H.t('store_sub')+'</div></div>'
        + '<div class="store-grid">';
      window.D.products.forEach(function(p){
        h += '<div class="prod glass"><div class="prod-art">'+H.cover(p.cov,26)+'</div>'
          + '<div class="prod-t">'+H.L(p.t)+'</div><div class="prod-m">'+H.L(p.m)+'</div>'
          + '<div class="prod-f"><span class="price">'+p.price+'<small>ج.م</small></span>'
          + '<button class="btn btn-ghost btn-sm" data-buy="'+p.id+'">'+H.t('buy')+'</button></div></div>';
      });
      return h + '</div></div>';
    }
  };

  /* ---------------- admin ---------------- */
  V.admin = {
    title:['لوحة الإدارة','Admin'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'account', back:'#/account',
    render:function(){
      var a = window.D.admin;
      var h = '<div class="screen">'
        + '<div class="kpis">';
      a.kpis.forEach(function(k){
        h += '<div class="kpi glass"><div class="kk">'+H.L(k.k)+'</div>'
          + '<div class="kv num">'+k.v+'</div><div class="kd">'+H.L(k.d)+'</div></div>';
      });
      h += '</div>'
        + '<div class="sec-head"><h2>'+H.t('weekly')+'</h2><span class="tiny">'+H.t('enrollments')+'</span></div>'
        + '<div class="glass" style="padding:14px"><div class="chart">';
      var max = Math.max.apply(null, window.D.weekly.map(function(w){return w.v;}));
      window.D.weekly.forEach(function(w,i){
        h += '<div class="cb"><div class="cbar '+(i===0?'dim':'')+'" style="height:'+Math.max(Math.round(w.v/max*78),6)+'px"></div>'
          + '<div class="cl">'+H.L(w.d)+'</div></div>';
      });
      h += '</div></div>'
        + '<div class="sec-head"><h2>'+H.t('top_students')+'</h2><span class="tiny">'+H.t('this_month')+'</span></div>';
      a.students.forEach(function(s){
        h += '<div class="adm-row"><span class="avatar g5" style="width:30px;height:30px;font-size:11px;margin:0">'+H.initials(H.L(s.n))+'</span>'
          + '<span class="nm">'+H.L(s.n)+'<span class="sub">'+H.L(s.s)+'</span></span>'
          + '<span class="mini-bar"><i style="width:'+s.p+'%"></i></span>'
          + '<span class="tiny num" style="width:30px;text-align:end">'+s.p+'%</span></div>';
      });
      return h + '</div>';
    }
  };

  /* ---------------- auth ---------------- */
  V.auth = {
    title:['تسجيل الدخول','Sign in'], kicker:['الخطوة أكاديمي','Khatwa Academy'], tab:'', hideHdr:true,
    render:function(){
      var roles = [['user',H.t('role_student')],['users',H.t('role_parent')],['briefcase',H.t('role_teacher')]];
      var h = '<div class="screen auth">'
        + '<div class="auth-plate"><img src="logo-mark.png" alt="الخطوة أكاديمي"></div>'
        + '<h2>'+H.t('auth_title')+'</h2>'
        + '<p class="sub">'+H.t('auth_sub')+'</p>'
        + '<div class="roles" id="roles">';
      roles.forEach(function(r, i){
        h += '<button class="role '+(i===0?'on':'')+'" data-role="'+i+'"><span class="ri">'+window.I(r[0],20)+'</span>'+r[1]+'</button>';
      });
      h += '</div>'
        + '<div class="inp">'+window.I('mail',17)+'<input type="email" placeholder="'+H.t('email_ph')+'" value="ahmed.mahmoud@gmail.com"></div>'
        + '<div class="inp">'+window.I('lock',17)+'<input type="password" placeholder="'+H.t('pass_ph')+'" value="khatwa2026"></div>'
        + '<div class="between" style="margin:4px 2px 12px">'
        +   '<span class="tiny">'+window.I('check',12)+' '+H.t('remember')+'</span>'
        +   '<span class="tiny" style="color:var(--accent);font-weight:600">'+H.t('forgot')+'</span></div>'
        + '<button class="btn btn-accent btn-block" data-enter="1">'+H.t('sign_in')+'</button>'
        + '<div class="or">'+H.t('or')+'</div>'
        + '<div class="socials">'
        +   '<button class="btn btn-ghost" data-soon="'+H.t('soon_auth')+'">'+window.I('google',16)+' '+H.t('google')+'</button>'
        +   '<button class="btn btn-ghost" data-soon="'+H.t('soon_auth')+'">'+window.I('apple',17)+' '+H.t('apple')+'</button></div>'
        + '<div class="auth-foot">'+H.t('auth_foot')+'</div></div>';
      return h;
    }
  };
})();
