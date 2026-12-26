/* ===== views part 2 ===== */
window.VIEWS = window.VIEWS || {};

/* ---------- packages ---------- */
VIEWS.packages = function () {
  return {
    html: `
    ${TOP.back('الباقات', 'وفّر لحد ٢٦٪')}
    <div class="pad">
      <p class="sub">الباقة بتفتح كل كورسات المجموعة مرة واحدة، وبتشمل الامتحانات والمرفقات ومتابعة المدرس.</p>
      <div class="clist" style="margin-top:14px">
        ${DATA.packages.map(p => `
        <div class="pkg" style="width:auto">
          <div class="cover ${CV[p.cover]}">${ART[p.cover]}<span class="gl"></span>
            <span class="tag chip solid tiny">${p.tag}</span>
            <span class="lb">${AR(p.courses)} كورسات</span>
          </div>
          <div class="pbody">
            <h4>${p.title}</h4>
            <div class="sub" style="font-size:11.5px">${p.sub}</div>
            <div class="pmeta">
              <span class="price">${AR(p.price)}<small>ج.م</small><span class="old">${AR(p.oldPrice)}</span></span>
              <span class="chip tiny ok">خصم ${AR(p.off)}٪</span>
            </div>
            <button class="btn acc wide" style="margin-top:11px;height:42px;font-size:13px" data-act="buy" data-id="${p.id}">اشترك في الباقة</button>
          </div>
        </div>`).join('')}
      </div>
      <p class="dim" style="font-size:11px;text-align:center;margin-top:16px">الأسعار بالجنيه المصري · تقدر تقسّم على ٣ شهور</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- teachers ---------- */
VIEWS.teachers = function () {
  return {
    html: `
    ${TOP.back('المدرسين', '٥ مدرسين معتمدين')}
    <div class="pad">
      <div class="tgrid">
        ${DATA.teachers.map(t => `
          <a class="tcard" href="#/teacher/${t.id}">
            <div class="av">${t.short.charAt(0)}</div>
            <b>${t.name}</b>
            <span>${t.subject} · ${AR(t.years)} سنة</span>
            <div class="rate">${IC.star} ${AR(t.rating)} <span class="dim" style="font-size:10.5px">· ${AR(t.students)}</span></div>
            ${t.verified ? `<div class="vf">${IC.check} موثّق</div>` : `<div class="vf dim" style="color:var(--txt-3)">قيد التوثيق</div>`}
          </a>`).join('')}
      </div>
    </div>
    ${FOOT()}`
  };
};

/* ---------- teacher page ---------- */
VIEWS.teacher = function (id) {
  const t = DATA.teachers.find(x => x.id === (id || 't1')) || DATA.teachers[0];
  const cs = DATA.courses.filter(c => c.teacher === t.id);
  return {
    html: `
    ${TOP.back('ملف المدرس', t.subject)}
    <div class="pad">
      <div class="prof">
        <div class="row">
          <div class="av">${t.short.charAt(0)}</div>
          <div style="min-width:0">
            <b>${t.name}</b>
            <span>${t.title}</span>
            <div style="display:flex;gap:6px;margin-top:8px">
              ${t.verified ? `<span class="chip tiny ok">${IC.check} موثّق</span>` : ''}
              <span class="chip tiny">${AR(t.students)} طالب</span>
              <span class="chip tiny">${AR(t.rating)} ${IC.star}</span>
            </div>
          </div>
        </div>
      </div>
      <p class="sub" style="margin-top:14px">${t.bio}</p>
      <div style="display:flex;gap:7px;margin-top:12px;flex-wrap:wrap">${t.tags.map(x => `<span class="chip">${x}</span>`).join('')}</div>

      <div class="sec"><h2>كورساته</h2><span class="dim" style="font-size:11px">${AR(cs.length)} كورس</span></div>
      <div class="clist">${cs.map(c => COURSE_CARD(c, c.subscribed)).join('') || '<div class="empty">مفيش كورسات منشورة لسه</div>'}</div>

      <div class="sec"><h2>مواعيد مباشرة</h2></div>
      <div class="live-card">
        <div class="cover cv-physics">${ART.physics}</div>
        <div style="flex:1;min-width:0">
          <b style="font-size:13px">مراجعة باب الحركة</b>
          <div class="sub" style="font-size:11px">بكرة ٨:٠٠ م · ٩٠ دقيقة</div>
          <span class="chip tiny acc" style="margin-top:7px">ذكّرني</span>
        </div>
      </div>
    </div>
    ${FOOT()}`
  };
};

/* ---------- account ---------- */
VIEWS.account = function () {
  const s = DATA.student;
  return {
    html: `
    ${TOP.back('الحساب')}
    <div class="pad">
      <div class="prof">
        <div class="row">
          <div class="av">${s.initials}</div>
          <div style="flex:1;min-width:0">
            <b>${s.name}</b>
            <span>${s.grade}</span>
          </div>
          <button class="ibtn" data-act="toast" data-v="تعديل البيانات">${IC.edit}</button>
        </div>
        <div class="pill">
          <span class="chip">${IC.steps} ${AR(s.points)} خطوة</span>
          <span class="chip">${IC.fire} ${AR(s.streak)} يوم</span>
          <span class="chip">${IC.award} ${AR(s.certificates)} شهادة</span>
        </div>
      </div>

      <div class="sec"><h2>التعلّم</h2></div>
      <div class="menu">
        <a class="mrow" href="#/progress"><span class="ic">${IC.chart}</span><span class="tx"><b>تقدّمي</b><span>٦٢٪ في الفيزياء · ٣٤٪ كيمياء</span></span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/courses"><span class="ic">${IC.book}</span><span class="tx"><b>كورساتي</b><span>٢ كورس مشترك</span></span><span class="v">٢</span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/saved"><span class="ic">${IC.bookmark}</span><span class="tx"><b>المحفوظات</b><span>دروس وملفات</span></span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/wallet"><span class="ic">${IC.wallet}</span><span class="tx"><b>المحفظة والنقاط</b><span>كورس مجاني جاهز</span></span><span class="v num">${AR(365)}</span><span class="cv">${IC.chev}</span></a>
      </div>

      <div class="sec"><h2>المنصة</h2></div>
      <div class="menu">
        <a class="mrow" href="#/notifications"><span class="ic">${IC.bell}</span><span class="tx"><b>الإشعارات</b><span>٣ غير مقروءة</span></span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/store"><span class="ic">${IC.bag}</span><span class="tx"><b>المتجر</b><span>ملخصات وكتب</span></span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/live"><span class="ic">${IC.live}</span><span class="tx"><b>الحصص المباشرة</b><span>٣ حصص قادمة</span></span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/support"><span class="ic">${IC.head}</span><span class="tx"><b>الدعم الفني</b><span>${DATA.academy.hours}</span></span><span class="cv">${IC.chev}</span></a>
        <a class="mrow" href="#/settings"><span class="ic">${IC.gear}</span><span class="tx"><b>الإعدادات</b><span>المظهر واللغة</span></span><span class="cv">${IC.chev}</span></a>
        <button class="mrow danger" data-act="toast" data-v="تسجيل الخروج"><span class="ic">${IC.out}</span><span class="tx"><b>تسجيل الخروج</b></span><span class="cv">${IC.chev}</span></button>
      </div>
      <p class="dim" style="font-size:10.5px;text-align:center;margin-top:16px">عضو من ${s.joined} · ${s.school}</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- progress ---------- */
VIEWS.progress = function () {
  const P = DATA.progress, s = DATA.student;
  const max = Math.max.apply(null, P.week);
  return {
    html: `
    ${TOP.back('تقدّمي', 'آخر ٧ أيام')}
    <div class="pad">
      <div class="kpi">
        <div class="k"><b class="num">٦٢٪</b><span>إنجاز الفيزياء</span></div>
        <div class="k"><b class="num">٣٤٪</b><span>إنجاز الكيمياء</span></div>
        <div class="k"><b class="num">٨٨٪</b><span>أعلى نتيجة امتحان</span></div>
        <div class="k"><b class="num">${AR(s.minutes)}</b><span>دقيقة مشاهدة</span></div>
      </div>

      <div class="sec"><h2>مشاهدة الأسبوع</h2><span class="dim" style="font-size:11px">دقيقة</span></div>
      <div class="card pad">
        <div class="chart">
          ${P.week.map((v, i) => `<div class="col"><i class="${v < 40 ? 'dim' : ''}" style="height:${Math.round((v / max) * 82)}%"></i><span>${P.days[i]}</span></div>`).join('')}
        </div>
      </div>

      <div class="sec"><h2>تقدّم الكورسات</h2></div>
      <div class="card pad">
        ${P.perCourse.map(c => `
          <div class="brow">
            <div class="t"><b>${c.t}</b><span class="num">${AR(c.done)} من ${AR(c.total)} درس</span></div>
            <div class="prog"><i style="width:${c.p}%"></i></div>
          </div>`).join('')}
      </div>

      <div class="sec"><h2>آخر الامتحانات</h2></div>
      <div class="card pad">
        ${P.exams.map(e => `
          <div class="brow" style="display:flex;align-items:center;gap:10px">
            <div style="flex:1;min-width:0"><b style="font-size:12.5px;font-weight:500;display:block">${e.t}</b><span class="dim" style="font-size:10.5px">${e.d}</span></div>
            <span class="chip ${e.s >= 80 ? 'ok' : ''} num">${AR(e.s)}٪</span>
          </div>`).join('')}
      </div>
    </div>
    ${FOOT()}`
  };
};

/* ---------- notifications ---------- */
VIEWS.notifications = function () {
  const I = { lesson: IC.play, exam: IC.table, live: IC.live, pay: IC.wallet, points: IC.steps, rate: IC.star };
  return {
    html: `
    ${TOP.back('الإشعارات', '٣ غير مقروءة')}
    <div class="pad" style="margin-top:6px">
      ${DATA.notifications.map(n => `
        <div class="nrow ${n.unread ? 'unread' : ''}">
          <span class="ic">${I[n.type] || IC.bell}</span>
          <div style="flex:1;min-width:0;padding-inline-end:8px">
            <b>${n.t}</b>
            <p>${n.b}</p>
            <span class="tm">${n.time}</span>
          </div>
        </div>`).join('')}
      <button class="btn ghost wide" style="margin-top:6px" data-act="toast" data-v="كل الإشعارات اتقرأت">علّم الكل كمقروء</button>
    </div>
    ${FOOT()}`
  };
};

/* ---------- wallet ---------- */
VIEWS.wallet = function () {
  const w = DATA.wallet;
  return {
    html: `
    ${TOP.back('المحفظة والنقاط', 'نظام الخطوات')}
    <div class="pad">
      <div class="wallet">
        <div class="lbl">رصيدك من الخطوات</div>
        <div class="big num">${AR(w.points)}</div>
        <div class="track"><i style="width:100%"></i></div>
        <div class="goal"><span>٠</span><span>٣٦٥ = كورس مجاني</span></div>
        <button class="btn acc wide" style="margin-top:16px" data-act="toast" data-v="اختار الكورس المجاني">فعّل كورس مجاني</button>
      </div>
      <p class="sub" style="margin-top:12px">بتكسب خطوتين على كل درس بتخلصه بنسبة ٩٠٪ أو أكتر، وخطوة على كل ١٥ دقيقة مشاهدة.</p>

      <div class="sec"><h2>آخر الحركات</h2></div>
      <div class="card pad">
        ${w.history.map(h => `
          <div class="brow" style="display:flex;align-items:center;gap:10px">
            <div style="flex:1;min-width:0"><b style="font-size:12.5px;font-weight:500;display:block">${h.t}</b><span class="dim" style="font-size:10.5px">${h.d}</span></div>
            <span class="num" style="font-size:12.5px;color:${h.p.charAt(0) === '−' ? '#F09A9A' : '#8BF0C8'}">${h.p}</span>
          </div>`).join('')}
      </div>
    </div>
    ${FOOT()}`
  };
};

/* ---------- store ---------- */
VIEWS.store = function () {
  return {
    html: `
    ${TOP.back('المتجر', 'ملخصات وكتب')}
    <div class="pad">
      <div class="sgrid">
        ${DATA.store.map(s => `
          <div class="sitem">
            <div class="cover ${CV[s.cover]}">${ART[s.cover]}</div>
            <div class="sb">
              <b>${s.t}</b>
              <span>${s.k}</span>
              <div class="sf">
                <span class="price" style="font-size:13.5px">${AR(s.price)}<small>ج.م</small></span>
                <button class="btn ghost" data-act="toast" data-v="اتضاف للسلة">اشتري</button>
              </div>
            </div>
          </div>`).join('')}
      </div>
      <p class="dim" style="font-size:11px;text-align:center;margin-top:16px">الملفات بتوصلك على حسابك فورًا بعد الدفع</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- settings ---------- */
VIEWS.settings = function () {
  const acc = STATE.accent || '#7C5CFF';
  const accents = ['#7C5CFF', '#5B6CFF', '#A855F7', '#E05C9A', '#22C7B8', '#F0B44B'];
  return {
    html: `
    ${TOP.back('الإعدادات', 'المظهر واللغة')}
    <div class="pad">
      <div class="sec" style="margin-top:4px"><h2>لون المنصة</h2><span class="dim" style="font-size:11px">بيتغير فورًا</span></div>
      <div class="set-card">
        <div class="swatches">
          ${accents.map(a => `<button class="sw-dot" style="background:${a}" data-act="accent" data-v="${a}" aria-pressed="${a.toLowerCase() === acc.toLowerCase()}" aria-label="لون"></button>`).join('')}
        </div>
      </div>

      <div class="sec"><h2>العرض</h2></div>
      <div class="set-card">
        <div class="srow"><div class="tx"><b>الوضع الليلي</b><span>أوبسيديان — مفعّل دايمًا</span></div><button class="sw on" data-act="toast" data-v="الوضع الليلي أساس المنصة"><i></i></button></div>
        <div class="srow"><div class="tx"><b>تقليل الحركة</b><span>أنيميشن أقل وانتقالات أهدى</span></div><button class="sw" data-act="sw"><i></i></button></div>
        <div class="srow"><div class="tx"><b>لغة الواجهة</b><span>العربية هي الافتراضية</span></div><span class="chip tiny">عربي</span></div>
        <div class="srow"><div class="tx"><b>حجم الخط</b><span>افتراضي</span></div><span class="chip tiny">١٠٠٪</span></div>
      </div>

      <div class="sec"><h2>الحساب</h2></div>
      <div class="set-card">
        <div class="srow"><div class="tx"><b>الإشعارات</b><span>دروس جديدة وامتحانات</span></div><button class="sw on" data-act="sw"><i></i></button></div>
        <div class="srow"><div class="tx"><b>تنزيل على الواي فاي بس</b><span>توفير للبيانات</span></div><button class="sw" data-act="sw"><i></i></button></div>
        <div class="srow"><div class="tx"><b>الخصوصية</b><span>مين يشوف تقدّمك</span></div><span class="cv">${IC.chev}</span></div>
      </div>
      <p class="dim" style="font-size:10.5px;text-align:center;margin-top:16px">الخطوة أكاديمي · نسخة العرض ٢.٣</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- support ---------- */
VIEWS.support = function () {
  return {
    html: `
    ${TOP.back('الدعم الفني', 'بنرد في أقل من ساعة')}
    <div class="pad">
      <div class="sup-hero">
        <div class="ic">${IC.head}</div>
        <h2 class="h2">احنا معاك يا ${DATA.student.first}</h2>
        <p class="sub" style="margin-top:6px">مشكلة في درس، دفع، أو حساب؟ ابعتلنا وهنرد على حسابك.</p>
        <a class="btn acc" style="margin-top:14px" href="tel:+201007654321">اتصل بالدعم</a>
      </div>

      <div class="sec"><h2>المشاكل الشائعة</h2></div>
      <div class="set-card">
        <div class="srow"><div class="tx"><b>الدرس مش بيفتح</b><span>تأكد من الاشتراك وسرعة النت</span></div><span class="cv">${IC.chev}</span></div>
        <div class="srow"><div class="tx"><b>الدفع اتخصم والكورس مش مفتوح</b><span>بنراجع العملية في نفس اليوم</span></div><span class="cv">${IC.chev}</span></div>
        <div class="srow"><div class="tx"><b>محتاج أغير رقم الموبايل</b><span>تأكيد من ولي الأمر</span></div><span class="cv">${IC.chev}</span></div>
        <div class="srow"><div class="tx"><b>شهادة إتمام</b><span>بتطلع بعد آخر امتحان</span></div><span class="cv">${IC.chev}</span></div>
      </div>

      <div class="card pad" style="margin-top:16px">
        <div style="font-size:12.5px;font-weight:600;margin-bottom:8px">ابعت رسالة</div>
        <textarea class="note-box" style="min-height:80px" placeholder="اكتب مشكلتك بالتفصيل…"></textarea>
        <button class="btn acc wide" style="margin-top:10px" data-act="toast" data-v="وصلتنا رسالتك">إرسال</button>
      </div>
      <p class="dim" style="font-size:11px;text-align:center;margin-top:14px">${DATA.academy.hours} · ${DATA.academy.support}</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- saved ---------- */
VIEWS.saved = function () {
  const items = [
    { t: "معادلات الحركة الثلاث", s: "الفيزياء · الدرس ٤", k: "lesson" },
    { t: "جدول القوانين — الترم الأول", s: "ملف PDF · ٣ صفحات", k: "file" },
    { t: "السقوط الحر", s: "الفيزياء · الدرس ٥", k: "lesson" },
    { t: "حل أسئلة الباب الأول", s: "الفيزياء · الدرس ٦", k: "lesson" }
  ];
  return {
    html: `
    ${TOP.back('المحفوظات', '٤ عناصر')}
    <div class="pad" style="margin-top:6px">
      ${items.map(i => `
        <div class="attach">
          <span class="ic">${i.k === 'file' ? IC.file : IC.play}</span>
          <div style="flex:1;min-width:0"><b>${i.t}</b><span>${i.s}</span></div>
          <span class="lk" style="color:var(--acc-2)">${IC.bookmark}</span>
        </div>`).join('')}
    </div>
    ${FOOT()}`
  };
};

/* ---------- live ---------- */
VIEWS.live = function () {
  return {
    html: `
    ${TOP.back('الحصص المباشرة', '٣ حصص قادمة')}
    <div class="pad" style="margin-top:6px">
      ${DATA.live.map(l => `
        <div class="live-card">
          <div class="cover ${CV[l.cover]}">${ART[l.cover]}</div>
          <div style="flex:1;min-width:0">
            <b style="font-size:13px">${l.t}</b>
            <div class="sub" style="font-size:11px">${l.teacher}</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:7px">
              <span class="chip tiny acc">${IC.live} ${l.when}</span>
              <span class="dim" style="font-size:10.5px">${l.state}</span>
            </div>
          </div>
        </div>`).join('')}
      <p class="sub" style="margin-top:8px">لينك الحصة بيتفتح قبلها بربع ساعة، وبيتبعتلك إشعار.</p>
    </div>
    ${FOOT()}`
  };
};

/* ---------- welcome ---------- */
VIEWS.welcome = function () {
  return {
    html: `
    <div class="welcome">
      <div class="logo-plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>
      <h1>كل خطوة بتبني مستقبلك</h1>
      <p>اختار حسابك وابدأ من حيث ما وقفت</p>
      <div class="divider" style="margin:22px 0 0"></div>
      <p class="dim" style="font-size:11px;margin-top:10px">الخطوة أكاديمي · منصة تعليمية · الجيزة</p>
      <div class="roles">
        <button class="role on" data-act="toast" data-v="طالب — اختيار"><span class="ic">${IC.user}</span><span style="flex:1"><b>طالب</b><span>كورساتك وتقدّمك</span></span><span class="cv">${IC.chev}</span></button>
        <button class="role" data-act="toast" data-v="ولي أمر"><span class="ic">${IC.family}</span><span style="flex:1"><b>ولي أمر</b><span>متابعة تقدّم ابنك</span></span><span class="cv">${IC.chev}</span></button>
        <button class="role" data-act="toast" data-v="مدرس"><span class="ic">${IC.board}</span><span style="flex:1"><b>مدرس</b><span>كورساتك وطلابك</span></span><span class="cv">${IC.chev}</span></button>
        <a class="btn acc wide" style="margin-top:6px" href="#/home">دخول</a>
        <p class="dim" style="font-size:10.5px;text-align:center">بالدخول أنت موافق على شروط الاستخدام</p>
      </div>
    </div>`
  };
};
