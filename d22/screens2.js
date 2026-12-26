/* ============ الشاشات (2) ============ */

/* ---------- 8 · الباقات ---------- */
SCREENS.packages = {
  title:'الباقات', kicker:'وفّر حتى 26%', nav:'courses', chrome:'full', back:true,
  render(){
    return `<div class="screen">
      <div style="padding:2px 2px 16px">
        <div style="font-size:22px;font-weight:600;line-height:1.5">اختار الباقة<br>اللي على مقاس سنتك</div>
        <p style="font-size:12px;color:var(--ink-3);margin:8px 0 0;line-height:1.8">الباقات بتفتح كل الكورسات مرة واحدة، وبتقفل السعر طول الترم.</p>
      </div>
      ${D.packages.map(p=>`<div class="pkg${p.best?' best':''}">
        <div class="glow"></div>
        ${p.badge?`<span class="badge">${p.badge}</span>`:''}
        <h3>${p.title}</h3>
        <p class="sub">${p.sub}</p>
        <ul>${p.items.map(i=>`<li>${SV.check}${i}</li>`).join('')}</ul>
        <div class="buy">
          <div class="price">${p.price}<span class="cur">ج.م</span><span class="was">${p.was}</span></div>
          <button class="btn ${p.best?'btn-primary':'btn-ghost'} btn-sm" data-act="toast">اشترك في الباقة</button>
        </div>
      </div>`).join('')}
      <div class="card" style="padding:16px;display:flex;gap:12px;align-items:center">
        <div style="width:36px;height:36px;border-radius:12px;background:var(--grad-soft);display:grid;place-items:center">${SV.wallet}</div>
        <div style="flex:1;font-size:11px;color:var(--ink-2);line-height:1.7">بتدفع بفودافون كاش، إنستاباي، فيزا، أو محفظة خطوة — من غير أي رسوم إضافية.</div>
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 9 · المحاضرين ---------- */
SCREENS.teachers = {
  title:'المحاضرين', kicker:'5 محاضرين معتمدين', nav:'courses', chrome:'full',
  render(){
    return `<div class="screen">
      <div style="display:flex;align-items:center;justify-content:space-between;margin:4px 0 14px">
        <div class="seg" style="margin:0;flex:1;max-width:170px" data-group="tv">
          <button class="on" data-act="tview" data-v="list">قائمة</button>
          <button data-act="tview" data-v="grid">شبكة</button>
        </div>
        <span style="font-size:10.5px;color:var(--ink-3)">مرتّب بالأعلى تقييمًا</span>
      </div>
      <div id="tv-list">${D.teachers.map(teacherRow).join('')}</div>
      <div id="tv-grid" hidden class="tgrid">
        ${D.teachers.map(t=>`<button class="tg" data-go="#/teacher/${t.id}">
          <div class="av" style="background:${t.mesh}">${t.initials}</div>
          <b>${t.name}</b><span>${t.subject}</span>
          <div style="display:flex;align-items:center;justify-content:center;gap:4px;margin-top:6px;font-size:10px;color:var(--ink-2)">${star}${t.rating}</div>
        </button>`).join('')}
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 10 · صفحة محاضر ---------- */
SCREENS.teacher = {
  title:'المحاضر', kicker:'الفيزياء', chrome:'full', back:true, nav:'courses',
  render(id){
    const t = D.teachers.find(x=>x.id===id) || D.teachers[0];
    const mine = D.courses.filter(c=>c.teacherId===t.id);
    return `<div class="screen">
      <div class="card" style="padding:20px 18px;background:linear-gradient(150deg,rgba(155,107,255,.30),rgba(91,108,255,.14) 55%,rgba(244,94,192,.20))">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:64px;height:64px;border-radius:20px;background:${t.mesh};display:grid;place-items:center;font-weight:600;font-size:18px;color:#fff;box-shadow:0 16px 30px -14px rgba(4,2,18,.8)">${t.initials}</div>
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <b style="font-size:16px;font-weight:600">${t.name}</b>
              <span style="width:16px;height:16px;border-radius:50%;background:linear-gradient(140deg,#6E7BFF,#B18CFF);display:grid;place-items:center">${SV.check.replace('<svg','<svg style="width:8px;height:8px;stroke:#fff;stroke-width:3;fill:none"')}</span>
            </div>
            <div style="font-size:11px;color:var(--ink-2)">${t.subject} · ${t.grade}</div>
            <div style="display:flex;align-items:center;gap:4px;font-size:10.5px;color:var(--ink-2);margin-top:3px">${star}${t.rating} · ${t.students.toLocaleString('en')} طالب</div>
          </div>
        </div>
        <p style="margin:14px 0 0;font-size:11.5px;color:var(--ink-2);line-height:1.8">${t.bio}</p>
      </div>
      <div class="stats" style="margin-top:12px">
        <div class="stat"><b>${t.courses}</b><span>كورس</span></div>
        <div class="stat"><b>${t.students.toLocaleString('en')}</b><span>طالب</span></div>
        <div class="stat"><b>${t.rating}</b><span>تقييم</span></div>
      </div>

      <div class="h-sec"><h2>كورساته</h2><span style="font-size:10.5px;color:var(--ink-3)">مجمّعة بالصف</span></div>
      ${mine.length?mine.map(c=>`<div class="crow" data-go="#/course/${c.id}">
        <div class="cv" style="background:${c.mesh}"><span class="glyph">${c.glyph}</span></div>
        <div class="tx"><h4>${c.title}</h4><div class="m">${c.lessons} درس · ${c.hours} ساعة</div>
          <div class="foot"><div class="price">${c.price}<span class="cur">ج.م</span></div><div class="rate">${star}${c.rating}</div></div></div>
      </div>`).join(''):`<div class="card" style="padding:18px;font-size:11.5px;color:var(--ink-3)">كورسات ${t.subject} هتنزل قريب.</div>`}
      ${foot()}
    </div>`;
  }
};

/* ---------- 11 · الحساب ---------- */
SCREENS.account = {
  title:'حسابي', kicker:'الخطوة أكاديمي', nav:'account', chrome:'full',
  render(){
    const s = D.student;
    const rows = [
      { t:'كورساتي', s:'3 كورسات مفتوحة', ic:SV.book, go:'#/progress' },
      { t:'المحفوظات', s:'7 دروس محفوظة', ic:SV.bm, go:'#/courses' },
      { t:'الإشعارات', s:'2 غير مقروءة', ic:SV.bell, go:'#/notifications', badge:'2' },
      { t:'المحفظة', s:`رصيد المحفظة ${s.wallet} ج.م`, ic:SV.wallet, go:'#/packages' },
      { t:'المتجر', s:'مذكرات وكتب', ic:SV.grid, go:'#/store' },
      { t:'الدعم الفني', s:'متاح 10 ص – 10 م', ic:SV.head, go:'#/support' },
      { t:'الإعدادات', s:'المظهر واللغة والخصوصية', ic:SV.set, go:'#/settings' }
    ];
    return `<div class="screen">
      <div class="profile">
        <div class="pat"></div>
        <div class="who">
          <div class="av">أ</div>
          <div style="flex:1">
            <h2>${s.name}</h2>
            <span>${s.grade}</span>
          </div>
          <button class="tb-btn" style="width:34px;height:34px;flex:0 0 34px;background:rgba(9,6,26,.3)" data-go="#/settings">${SV.set}</button>
        </div>
        <div class="pstats">
          <div><b>${s.progress}%</b><span>إنجاز كلي</span></div>
          <div><b>${s.streak}</b><span>يوم متواصل</span></div>
          <div><b>${s.points}</b><span>نقطة</span></div>
        </div>
      </div>

      <div class="card" style="margin-top:14px;padding:6px 16px">
        ${rows.map(r=>`<button class="mi" data-go="${r.go}">
          <span class="ic">${r.ic}</span>
          <span class="tx"><b>${r.t}</b><span>${r.s}</span></span>
          ${r.badge?`<span class="badge2">${r.badge}</span>`:''}
          <svg class="arw" viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg>
        </button>`).join('')}
      </div>
      <button class="btn btn-ghost btn-block" style="margin-top:14px;color:#FFA6C9" data-act="toast">تسجيل الخروج</button>
      ${foot()}
    </div>`;
  }
};

/* ---------- 12 · تقدّمي ---------- */
SCREENS.progress = {
  title:'تقدّمي', kicker:'الفصل الدراسي الثاني', nav:'progress', chrome:'full',
  render(){
    const s = D.student;
    const mine = D.courses.filter(c=>c.enrolled);
    return `<div class="screen">
      <div class="card">
        <div class="ring-wrap">
          <div class="ring" style="--p:${s.progress}"><div class="val"><b>${s.progress}%</b><span>إنجاز كلي</span></div></div>
          <div class="tx"><b>أحمد، إنت متقدم كويس</b>
            <p>خلصت ${s.lessons} درس في ${s.hours} ساعة. محتاج 8 دروس عشان تخلص الفصل التاني من الفيزياء.</p></div>
        </div>
      </div>

      <div class="h-sec"><h2>الكورسات الجارية</h2><span style="font-size:10.5px;color:var(--ink-3)">${mine.length} كورسات</span></div>
      <div class="card" style="padding:16px 16px 6px">
        ${mine.map(c=>`<div class="pbar">
          <div class="top"><b style="font-weight:500;font-size:12px">${c.short}</b><span>${c.progress}% · ${Math.round(c.lessons*c.progress/100)} من ${c.lessons}</span></div>
          <div class="t"><i style="width:${c.progress}%"></i></div>
        </div>`).join('')}
      </div>

      <div class="h-sec"><h2>سلسلة الأيام</h2><span style="font-size:10.5px;color:var(--ink-3)">${s.streak} يوم متواصل</span></div>
      <div class="card" style="padding:16px">
        <div class="streak">
          ${Array.from({length:14}).map((_,i)=>`<i class="${i<11?'on':''}"></i>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--ink-3);margin-top:8px">
          <span>من 14 يوم</span><span>النهاردة</span>
        </div>
      </div>

      <div class="h-sec"><h2>الشهادات</h2><span style="font-size:10.5px;color:var(--ink-3)">1 جاهزة</span></div>
      <div class="card" style="padding:16px;display:flex;align-items:center;gap:12px">
        <div style="width:44px;height:44px;border-radius:14px;background:var(--grad);display:grid;place-items:center">${SV.cert.replace('<svg','<svg style="stroke:#fff;stroke-width:1.7;fill:none;width:20px;height:20px"')}</div>
        <div style="flex:1"><div style="font-size:12.5px;font-weight:600">شهادة إتمام — الفصل الأول</div>
          <div style="font-size:10.5px;color:var(--ink-3)">الفيزياء · ديسمبر 2026</div></div>
        <button class="btn btn-ghost btn-sm" data-act="toast">تحميل</button>
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 13 · الإشعارات ---------- */
SCREENS.notifications = {
  title:'الإشعارات', kicker:'2 غير مقروءة', chrome:'full', back:true, nav:'home',
  render(){
    const ic = { video:SV.video, quiz:SV.cert, offer:SV.offer, cert:SV.cert, support:SV.head };
    return `<div class="screen">
      <div class="chips" data-group="nf" style="margin-bottom:14px">
        <button class="chip on" data-act="chip">الكل</button>
        <button class="chip" data-act="chip">دروس</button>
        <button class="chip" data-act="chip">عروض</button>
        <button class="chip" data-act="chip">الدعم</button>
      </div>
      ${D.notifications.map(n=>`<div class="notif${n.unread?' unread':''}">
        <div class="ic">${ic[n.kind]||SV.bell}</div>
        <div class="tx"><b>${n.title}</b><p>${n.body}</p></div>
        <span class="tm">${n.time}</span>
      </div>`).join('')}
      <button class="btn btn-ghost btn-block btn-sm" style="margin-top:6px" data-act="toast">تعليم الكل كمقروء</button>
      ${foot()}
    </div>`;
  }
};

/* ---------- 14 · المتجر ---------- */
SCREENS.store = {
  title:'المتجر', kicker:'مذكرات وكتب', nav:'home', chrome:'full', back:true,
  render(){
    return `<div class="screen">
      <div class="chips" data-group="st" style="margin-bottom:14px">
        <button class="chip on" data-act="chip">الكل</button>
        <button class="chip" data-act="chip">مذكرات</button>
        <button class="chip" data-act="chip">كتب</button>
        <button class="chip" data-act="chip">بنوك أسئلة</button>
      </div>
      <div class="store-grid">
        ${D.store.map(p=>`<div class="prod">
          <div class="cv" style="background:${p.mesh}"><span class="glyph">${p.glyph}</span></div>
          <div class="in"><b>${p.name}</b>
            <div class="foot"><div class="price">${p.price}<span class="cur">ج.م</span></div>
              <button class="add" data-act="add" aria-label="أضف">${SV.plus}</button></div>
          </div></div>`).join('')}
      </div>
      <div class="card" style="margin-top:14px;padding:16px;display:flex;align-items:center;gap:12px">
        <div style="width:36px;height:36px;border-radius:12px;background:var(--grad-soft);display:grid;place-items:center">${SV.wallet}</div>
        <div style="flex:1;font-size:11px;color:var(--ink-2);line-height:1.7">خصم 25% لأصحاب الباقة السنوية، وخصم 10% على أول طلب.</div>
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 15 · الدعم ---------- */
SCREENS.support = {
  title:'الدعم الفني', kicker:'متاح 10 ص – 10 م', nav:'account', chrome:'full', back:true,
  render(){
    return `<div class="screen">
      <div style="padding:2px 2px 16px">
        <div style="font-size:20px;font-weight:600;line-height:1.5">محتاج مساعدة؟<br>إحنا معاك</div>
        <p style="font-size:11.5px;color:var(--ink-3);margin:8px 0 0">متوسط الرد 4 دقايق في مواعيد العمل.</p>
      </div>
      <div class="contact">
        <a href="https://wa.me/201000000000" target="_blank" rel="noopener">
          <span class="ic">${SV.wa}</span><b>واتساب</b><span>أسرع طريقة</span></a>
        <a href="tel:+201000000000">
          <span class="ic">${SV.phone}</span><b>اتصال</b><span>من 10 ص لـ 10 م</span></a>
      </div>
      <div class="card" style="padding:16px">
        <div style="font-size:12px;font-weight:600;margin-bottom:10px">ابعت رسالة</div>
        <textarea class="ta" placeholder="اكتب مشكلتك بالتفصيل… مثلًا: الفيديو بيقف عند الدقيقة 12 على الآيفون"></textarea>
        <button class="btn btn-primary btn-block btn-sm" style="margin-top:12px" data-act="toast">إرسال للتذكرة</button>
      </div>
      <div class="h-sec"><h2>تذاكرك</h2><span style="font-size:10.5px;color:var(--ink-3)">آخر تحديث أمس</span></div>
      <div class="card" style="padding:14px 16px;display:flex;align-items:center;gap:12px">
        <span class="pill g">تم الحل</span>
        <div style="flex:1;font-size:11.5px">مشكلة تشغيل الفيديو على iOS</div>
        <span style="font-size:9.5px;color:var(--ink-3)">#1184</span>
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 16 · الإعدادات ---------- */
SCREENS.settings = {
  title:'الإعدادات', kicker:'المظهر والتنبيهات', nav:'account', chrome:'full', back:true,
  render(){
    return `<div class="screen">
      <div class="card" style="padding:4px 16px">
        <div class="set-row">
          <div class="tx"><b>الوضع الليلي</b><span>خلفية غامقة أريح للعين</span></div>
          <button class="switch on" data-act="theme"><i></i></button>
        </div>
        <div class="set-row" style="flex-direction:column;align-items:stretch;gap:10px">
          <div class="tx"><b>لون المنصة</b><span>بيتغير في كل الشاشات</span></div>
          <div class="swatches">
            <button class="on" data-act="accent" data-a="violet" style="background:linear-gradient(140deg,#9B6BFF,#5B6CFF)"></button>
            <button data-act="accent" data-a="rose" style="background:linear-gradient(140deg,#F45EC0,#8B5CF6)"></button>
            <button data-act="accent" data-a="indigo" style="background:linear-gradient(140deg,#5B6CFF,#22D3EE)"></button>
            <button data-act="accent" data-a="amber" style="background:linear-gradient(140deg,#FBBF24,#F45EC0)"></button>
          </div>
        </div>
        <div class="set-row">
          <div class="tx"><b>تنبيهات الدروس</b><span>إشعار أول ما ينزل درس</span></div>
          <button class="switch on" data-act="sw"><i></i></button>
        </div>
        <div class="set-row">
          <div class="tx"><b>تنبيهات العروض</b><span>مرة واحدة في الأسبوع</span></div>
          <button class="switch" data-act="sw"><i></i></button>
        </div>
        <div class="set-row">
          <div class="tx"><b>جودة الفيديو</b><span>تلقائي حسب الشبكة</span></div>
          <span style="font-size:11px;color:var(--ink-2)">تلقائي</span>
        </div>
        <div class="set-row">
          <div class="tx"><b>اللغة</b><span>لغة الواجهة</span></div>
          <span style="font-size:11px;color:var(--ink-2)">العربية</span>
        </div>
      </div>
      <div class="h-sec"><h2>عن المنصة</h2></div>
      <div class="card" style="padding:16px;font-size:11.5px;color:var(--ink-2);line-height:1.9">
        الخطوة أكاديمي — منصة تابعة لأكاديمية الخطوة المصرية للتدريب المهني.<br>
        <span style="color:var(--ink-3);font-size:10.5px">الإصدار 2.4.0 · تصميم تجريبي</span>
      </div>
      ${foot()}
    </div>`;
  }
};

/* ---------- 17 · لوحة الأدمن ---------- */
SCREENS.admin = {
  title:'لوحة التحكم', kicker:'نظرة سريعة على المنصة', nav:'account', chrome:'full',
  render(){
    const a = D.admin;
    return `<div class="screen">
      <div class="kpis">
        ${a.kpis.map(k=>`<div class="kpi"><span>${k.l}</span><b>${k.v}</b><div class="d"><b>▲ <span dir="ltr">${k.d}</span></b><span class="w">${k.w||""}</span></div></div>`).join('')}
      </div>
      <div class="h-sec"><h2>الاشتراكات — ديسمبر</h2><span style="font-size:10.5px;color:var(--ink-3)">ج.م</span></div>
      <div class="card" style="padding:16px">
        <div class="chart">
          ${a.chart.map(c=>`<div class="c"><i style="height:${Math.round(c.v*0.78)}px"></i><span>${c.d}</span></div>`).join('')}
        </div>
      </div>
      <div class="h-sec"><h2>آخر الطلاب</h2><a class="more" data-act="toast">الكل ${SV.chev}</a></div>
      <div class="card" style="padding:14px 16px">
        <table class="tbl">
          <thead><tr><th>الطالب</th><th>الكورس</th><th>التقدم</th><th>الحالة</th></tr></thead>
          <tbody>
            ${a.rows.map(r=>`<tr><td><b>${r.n}</b></td><td>${r.c}</td><td>${r.p}</td>
              <td><span class="pill ${r.s==='نشط'?'g':r.s==='جديد'?'v':'p'}">${r.s}</span></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      ${foot()}
    </div>`;
  }
};
