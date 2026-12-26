/* ================= views · part 2 (packages → admin) ================= */

/* ---------- 08 · packages ---------- */
SCREENS.packages = () => `
<section class="sec" style="padding-top:18px">
  <div class="kick">PLANS · 2026 / 2027</div>
  <h1 class="h-display" style="margin-top:9px">اشترك مرة،<br>وافتح الموسم كله<span class="red">.</span></h1>
  <p class="body" style="margin-top:12px">باقات سنوية تفتح كل الدروس والاختبارات والمرفقات، ومتابعة أسبوعية مع المدرّس حتى الامتحان.</p>
</section>

<section class="sec" style="margin-top:20px">
  ${PACKAGES.map((p,i)=>`
    <div style="border:1px solid ${i===0?'var(--ink)':'var(--line)'};margin-bottom:14px;${i===0?'box-shadow:0 14px 34px -30px #000':''}">
      ${i===0?`<div style="background:var(--ink);color:#fff;padding:7px var(--pad)"><span class="kick" style="color:#F2453A">الأكثر اختيارًا · BEST VALUE</span></div>`:''}
      <div style="padding:16px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div class="kick">PK${i+1} · ${p.months} MONTHS</div>
            <div class="h-2" style="margin-top:8px">${p.name}</div>
            <div class="body--sm" style="margin-top:5px">${p.sub}</div>
          </div>
          <div style="text-align:left">
            <div class="num-l lat">${p.price}</div>
            <div class="kick" style="margin-top:4px">ج.م / سنة</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:12px">
          <span class="kick" style="text-decoration:line-through;color:var(--mute-2)">${p.old} ج.م</span>
          <span class="state state--red">وفّر ${p.old - p.price} ج.م</span>
        </div>
        <div style="margin-top:14px;border-top:1px solid var(--line)">
          ${p.feats.map(f=>`<div style="display:flex;gap:9px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--line)">
            <span style="color:var(--red);flex:none;margin-top:2px">${ic('check','ic')}</span>
            <span style="font-size:12.5px;line-height:1.5;color:var(--ink-3)">${f}</span>
          </div>`).join('')}
        </div>
        <button class="btn ${i===0?'btn--red':'btn--ink'}" style="margin-top:14px" data-act="subscribe" data-id="${p.id}">اشترك في الباقة</button>
      </div>
    </div>`).join('')}
</section>

<section class="sec">
  <div class="sec-head" style="padding-top:6px"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">مقارنة سريعة</h2></div></div>
  <div style="border-top:1px solid var(--ink)">
    ${[['الدروس والاختبارات','✓','✓','✓'],['مذكّرات PDF','✓','✓','✓'],['متابعة أسبوعية','✓','✓','—'],['بنك أسئلة الوزارة','—','✓','—'],['شهادة إتمام','✓','✓','✓'],['مشروع مُقيَّم','—','—','✓']].map((r,i)=>`
      <div style="display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;border-bottom:1px solid var(--line);padding:11px 0;align-items:center">
        <span style="font-size:12px;color:var(--ink-3)">${r[0]}</span>
        ${r.slice(1).map(v=>`<span style="text-align:center;font-size:12px;color:${v==='✓'?'var(--ink)':'var(--mute-2)'}">${v}</span>`).join('')}
      </div>`).join('')}
    <div style="display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;padding:9px 0">
      <span class="kick">PLAN</span>
      ${['PK1','PK2','PK3'].map(x=>`<span class="kick" style="text-align:center">${x}</span>`).join('')}
    </div>
  </div>
</section>

<section class="sec" style="margin-top:18px">
  <div class="rule rule--ink"></div>
  <div style="padding:14px 0">
    <div class="h-3">طرق الدفع</div>
    <div class="body--sm" style="margin-top:6px">فودافون كاش · إنستاباي · فيزا / ماستركارد · محفظة الخطوة · فوري</div>
  </div>
  <div class="rule"></div>
  <div style="padding:14px 0">
    <div class="h-3">سياسة الاسترجاع</div>
    <div class="body--sm" style="margin-top:6px">استرجاع كامل خلال ٧ أيام من الاشتراك إذا لم تتجاوز ٣ دروس.</div>
  </div>
  <div class="rule"></div>
</section>
${footer()}`;

/* ---------- 09 · store ---------- */
SCREENS.store = () => `
<section class="sec" style="padding-top:16px">
  <div class="kick">STORE · PDF</div>
  <h1 class="h-1" style="margin-top:9px">المتجر<span class="red">.</span></h1>
  <p class="body" style="margin-top:9px">مذكّرات وملخّصات وبنوك أسئلة جاهزة للتحميل بعد الشراء مباشرة.</p>
</section>

<section class="sec" style="margin-top:18px">
  <div class="ink" style="padding:15px 16px">
    <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
      <div>
        <div class="kick">WALLET BALANCE</div>
        <div class="num-m lat" style="color:#fff;margin-top:7px">1,240 ج.م</div>
      </div>
      <button class="btn btn--ghost btn--xs" style="background:#fff;border-color:#fff" data-go="#/wallet">شحن</button>
    </div>
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">كل الملفات</h2></div><span class="kick">${STORE.length} ITEMS</span></div>
  <div class="grid2" style="padding:0">
    ${STORE.map(s=>`
      <div style="border:1px solid var(--line)">
        <div class="art art--${s.art}" style="aspect-ratio:4/3"><span class="art__code">${s.code}</span><span class="art__glyph lat" style="font-size:40px;bottom:-8px">PDF</span></div>
        <div style="padding:10px">
          <div style="font-size:12.5px;font-weight:600;line-height:1.4;min-height:35px">${s.t}</div>
          <div class="kick" style="margin-top:6px">${s.m}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:8px;border-top:1px solid var(--line)">
            <span class="price" style="font-size:13.5px">${s.price}<small>ج.م</small></span>
            <button class="btn btn--xs btn--ink" style="height:26px;font-size:10px">شراء</button>
          </div>
        </div>
      </div>`).join('')}
  </div>
</section>

<section class="sec" style="margin-top:20px">
  <div class="rule rule--ink"></div>
  <div style="display:flex;justify-content:space-between;padding:13px 0"><span class="body--sm">تسليم فوري على البريد</span><span class="kick">INSTANT</span></div>
  <div class="rule"></div>
  <div style="display:flex;justify-content:space-between;padding:13px 0"><span class="body--sm">تحميل مدى الحياة</span><span class="kick">LIFETIME</span></div>
  <div class="rule"></div>
</section>
${footer()}`;

/* ---------- 10 · teachers ---------- */
SCREENS.teachers = (view) => {
  const grid = view === 'grid';
  const list = Object.values(TEACHERS);
  return `
<section class="sec" style="padding-top:16px">
  <div style="display:flex;justify-content:space-between;align-items:flex-end">
    <div>
      <div class="kick">FACULTY · ${list.length}</div>
      <h1 class="h-1" style="margin-top:8px">المدرّسون<span class="red">.</span></h1>
    </div>
    <div style="display:flex;border:1px solid var(--line-2)">
      <a href="#/teachers" style="padding:7px 10px;display:flex;${!grid?'background:var(--ink);color:#fff':''}">${ic('list','ic')}</a>
      <a href="#/teachers/grid" style="padding:7px 10px;display:flex;${grid?'background:var(--ink);color:#fff':''}">${ic('grid','ic')}</a>
    </div>
  </div>
</section>

${grid ? `
<section class="sec" style="margin-top:16px">
  <div class="grid2" style="padding:0">
    ${list.map(t=>`
      <a href="#/teacher/${t.id}" style="border:1px solid var(--line);padding:12px">
        <div class="tile-logo" style="width:44px;height:44px"><span class="num-m lat">${initials(t.name)}</span></div>
        <div style="font-size:12.5px;font-weight:600;margin-top:10px;line-height:1.4">${t.name} ${t.verified ? verified : ''}</div>
        <div class="kick" style="margin-top:5px">${t.subject}</div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;padding-top:8px;border-top:1px solid var(--line)">
          <span class="kick">${t.rating} ★</span><span class="kick">${t.courses} كورسات</span>
        </div>
      </a>`).join('')}
  </div>
</section>` : `
<section class="rows" style="margin-top:14px">
  ${list.map((t,i)=>`
    <a class="row" href="#/teacher/${t.id}" style="padding:15px var(--pad)">
      <span class="row__idx">0${i+1}</span>
      <span class="row__main">
        <span class="row__t" style="display:block">${t.name} ${t.verified ? verified : ''}</span>
        <span class="row__m" style="display:block">${t.subject} · ${t.years} سنة خبرة · ${num(t.students)} طالب</span>
      </span>
      <span class="row__end">${t.rating}</span>
    </a>`).join('')}
</section>`}

<section class="sec" style="margin-top:20px">
  <div class="rule rule--ink"></div>
  <div style="padding:14px 0">
    <div class="kick">JOIN THE FACULTY</div>
    <div class="h-3" style="margin-top:8px">هل أنت مدرّس؟ انشر كورساتك على المنصة</div>
    <button class="btn btn--ghost btn--sm" style="margin-top:12px" data-go="#/support">تقدّم للانضمام</button>
  </div>
</section>
${footer()}`;
};

/* ---------- 11 · teacher page ---------- */
SCREENS.teacher = (id) => {
  const t = TEACHERS[id] || TEACHERS.t1;
  const courses = COURSES.filter(c => c.teacher === t.id);
  return `
<section class="ink" style="padding:20px var(--pad) 22px">
  <div style="display:flex;justify-content:space-between;align-items:flex-start;position:relative;z-index:2">
    <div>
      <div class="kick">FACULTY · ${t.id.toUpperCase()}</div>
      <h1 class="h-1" style="color:#fff;margin-top:10px">${t.name}</h1>
      <div style="display:flex;align-items:center;gap:7px;margin-top:8px">
        <span class="kick" style="color:rgba(255,255,255,.6)">${t.role}</span>
        ${t.verified ? verified : ''}
      </div>
    </div>
    <div class="tile-logo" style="width:52px;height:52px"><span class="num-m lat" style="color:#0B0B0B">${initials(t.name)}</span></div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;border-top:1px solid rgba(255,255,255,.2);position:relative;z-index:2">
    ${[[t.rating,'التقييم'],[num(t.students),'طالب'],[t.years,'سنة خبرة']].map((x,i)=>`
      <div style="padding-top:12px;${i?'border-right:1px solid rgba(255,255,255,.2);padding-right:14px':''}">
        <div class="num-m lat" style="color:#fff">${x[0]}</div>
        <div class="kick" style="margin-top:6px;color:rgba(255,255,255,.5)">${x[1]}</div>
      </div>`).join('')}
  </div>
</section>

<section class="sec" style="padding-top:18px">
  <p class="body">${t.bio}</p>
  <div style="display:flex;gap:8px;margin-top:14px">
    <button class="btn btn--ghost btn--sm">متابعة</button>
    <button class="btn btn--ink btn--sm" data-go="#/support">سؤال</button>
  </div>
</section>

<section>
  <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">كورساته</h2></div><span class="kick">${courses.length} COURSES</span></div>
  <div class="sec">${courses.map(c=>courseCard(c)).join('')}</div>
</section>

<section class="sec">
  <div class="sec-head" style="padding-top:0"><div class="sec-head__t"><span class="sec-head__idx">02</span><h2 class="h-2">تقييمات الطلاب</h2></div></div>
  ${[['ياسمين ح.','شرح منظم جدًا، والأسئلة بعد كل درس بتثبّت المعلومة.'],
     ['عمر ط.','أفضل حاجة إنه بيشرح المسألة من أصلها مش بيحفظ قانون.']].map(r=>`
    <div style="padding:12px 0;border-bottom:1px solid var(--line)">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="h-3">${r[0]}</span><span class="kick" style="color:var(--red)">★★★★★</span>
      </div>
      <p class="body--sm" style="margin-top:6px">${r[1]}</p>
    </div>`).join('')}
</section>
${footer()}`;
};

/* ---------- 12 · account ---------- */
SCREENS.account = () => `
<section class="sec" style="padding-top:18px">
  <div style="display:flex;align-items:center;gap:13px">
    <div class="tile-logo" style="width:56px;height:56px"><span class="h-2 lat">أ</span></div>
    <div style="flex:1">
      <div class="h-2">${STUDENT.name}</div>
      <div class="row__m" style="margin-top:4px">${STUDENT.grade}</div>
    </div>
    <a href="#/settings" class="icon-btn">${ic('gear')}</a>
  </div>
  <div class="stats" style="margin-top:18px">
    <div class="stats__c" style="padding-right:0"><div class="stats__v lat">68%</div><div class="stats__k">تقدّم عام</div></div>
    <div class="stats__c" style="padding-right:12px"><div class="stats__v lat">2</div><div class="stats__k">كورسات مشترك</div></div>
    <div class="stats__c" style="padding-right:12px"><div class="stats__v lat">1,280</div><div class="stats__k">نقطة</div></div>
  </div>
</section>

<section class="sec" style="margin-top:18px">
  <div class="ink" style="padding:15px 16px">
    <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
      <div>
        <div class="kick">ACTIVE PLAN</div>
        <div class="h-3" style="color:#fff;margin-top:7px">باقة العلوم كاملة</div>
        <div class="body--sm" style="color:rgba(255,255,255,.5);margin-top:4px">تتجدد في سبتمبر 2027</div>
      </div>
      <span class="kick" style="color:#fff;border:1px solid rgba(255,255,255,.3);padding:5px 8px">نشِط</span>
    </div>
  </div>
</section>

<section class="rows" style="margin-top:18px">
  ${[['chart','تقدّمي','68% مكتمل · 24 درسًا','#/progress'],
     ['book','كورساتي','2 كورسات مشترك','#/courses'],
     ['star','المحفوظات','3 دروس محفوظة','#/courses'],
     ['card','المحفظة','1,240 ج.م','#/wallet'],
     ['bell','الإشعارات','3 جديدة','#/notifications'],
     ['doc','طلباتي وفواتيري','4 فواتير','#/wallet'],
     ['chat','الدعم','متاح 9ص – 11م','#/support'],
     ['gear','الإعدادات','الحساب والأمان','#/settings'],
     ['grid','لوحة التحكم','للمدرّس والإدارة','#/admin']].map((r,i)=>`
    <a class="row" href="${r[3]}" style="padding:13px var(--pad)">
      <span class="row__idx" style="width:24px">${ic(r[0],'row__chev')}</span>
      <span class="row__main"><span class="row__t" style="display:block;font-size:13.5px">${r[1]}</span><span class="row__m" style="display:block">${r[2]}</span></span>
      <span class="row__end">${ic('chev','row__chev')}</span>
    </a>`).join('')}
</section>

<section class="sec" style="margin-top:18px">
  <div class="rule"></div>
  <button class="row" style="padding:14px 0;border-bottom:1px solid var(--line)" data-go="#/auth">
    <span class="row__main"><span class="row__t" style="display:block;color:var(--red)">تسجيل الخروج</span></span>
  </button>
  <div class="body--sm" style="margin-top:14px">الخطوة أكاديمي · نسخة 2.1 · ${STUDENT.school}</div>
</section>
${footer()}`;

/* ---------- 13 · progress ---------- */
SCREENS.progress = () => {
  const subs = COURSES.filter(c => isSub(c.id));
  return `
<section class="sec" style="padding-top:18px">
  <div class="kick">PROGRESS · 2026 / 2027</div>
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:8px">
    <h1 class="h-display">68<span style="font-size:20px;color:var(--mute)">%</span></h1>
    <div style="text-align:left">
      <div class="kick">TOTAL WATCHED</div>
      <div class="num-m lat" style="margin-top:5px">12 س 22 د</div>
    </div>
  </div>
  <div class="bar" style="margin-top:14px"><span class="bar__f" style="width:68%"></span></div>
</section>

<section class="sec">
  <div class="stats" style="margin-top:18px;grid-template-columns:repeat(4,1fr)">
    <div class="stats__c" style="padding-right:0"><div class="stats__v lat" style="font-size:20px">24</div><div class="stats__k">دروس</div></div>
    <div class="stats__c" style="padding-right:10px"><div class="stats__v lat" style="font-size:20px">12</div><div class="stats__k">اختبارات</div></div>
    <div class="stats__c" style="padding-right:10px"><div class="stats__v lat" style="font-size:20px">86%</div><div class="stats__k">متوسط الدرجات</div></div>
    <div class="stats__c" style="padding-right:10px"><div class="stats__v lat" style="font-size:20px">6</div><div class="stats__k">أيام متتالية</div></div>
  </div>
</section>

<section>
  <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">تقدّمك في كل كورس</h2></div></div>
  <div class="sec">
    ${subs.map(c=>`
      <a href="#/course/${c.id}" style="display:block;padding:14px 0;border-bottom:1px solid var(--line)">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <span class="h-3">${c.short}</span>
          <span class="num-m lat">${c.progress}%</span>
        </div>
        <div class="bar" style="margin-top:9px"><span class="bar__f" style="width:${c.progress}%"></span></div>
        <div style="display:flex;justify-content:space-between;margin-top:7px">
          <span class="kick"><span class="ltr">${Math.round(c.lessons*c.progress/100)} / ${c.lessons}</span> دروس</span>
          <span class="kick">${c.code}</span>
        </div>
      </a>`).join('')}
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div class="sec-head__t"><span class="sec-head__idx">02</span><h2 class="h-2">دقائق المشاهدة</h2></div><span class="kick">742 MIN</span></div>
  <div style="display:flex;align-items:flex-end;gap:9px;height:110px;border-bottom:1px solid var(--ink)">
    ${WEEK.map(d=>`<div style="flex:1;background:${d[1]>150?'linear-gradient(180deg,#F2453A,#A80B06)':'linear-gradient(180deg,#2A2A2C,#0B0B0B)'};height:${Math.round(d[1]/180*100)}%"></div>`).join('')}
  </div>
  <div style="display:flex;gap:9px;margin-top:7px">
    ${WEEK.map(d=>`<div style="flex:1;text-align:center" class="kick">${d[0]}</div>`).join('')}
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div class="sec-head__t"><span class="sec-head__idx">03</span><h2 class="h-2">آخر الاختبارات</h2></div></div>
  <div class="rows">
    ${[['قانون أوم','الفيزياء','18 / 20','90%'],['الهيدروكربونات','الكيمياء','16 / 20','80%'],['الانقسام الخلوي','الأحياء','14 / 20','70%']].map((r,i)=>`
      <div class="row" style="padding-right:0;padding-left:0">
        <span class="row__idx">0${i+1}</span>
        <span class="row__main"><span class="row__t" style="display:block">${r[0]}</span><span class="row__m" style="display:block">${r[1]}</span></span>
        <span class="row__end"><span class="ltr">${r[2]}</span> <span class="muted" style="font-size:10px">${r[3]}</span></span>
      </div>`).join('')}
  </div>
</section>

<section class="sec" style="margin-top:18px">
  <div class="rule rule--ink"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0">
    <div>
      <div class="kick">CERTIFICATE</div>
      <div class="h-3" style="margin-top:7px">شهادة إتمام الفيزياء</div>
      <div class="body--sm" style="margin-top:4px">تُصدر عند 100% من الدروس</div>
    </div>
    <span class="kick" style="border:1px solid var(--line-2);padding:6px 9px">مقفولة</span>
  </div>
</section>
${footer()}`;
};

/* ---------- 14 · notifications ---------- */
SCREENS.notifications = () => `
<section class="sec" style="padding-top:16px">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <h1 class="h-1">الإشعارات<span class="red">.</span></h1>
    <span class="kick">3 غير مقروء</span>
  </div>
</section>

${NOTIFS.map(g=>`
<section style="margin-top:20px">
  <div class="sec" style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid var(--ink)">
    <span class="kick kick--ink">${g.d}</span><span class="kick">${g.items.length}</span>
  </div>
  ${g.items.map(n=>`
    <div class="row" style="padding:14px var(--pad);align-items:flex-start">
      <span class="row__idx" style="width:26px;color:${n.unread?'var(--red)':'var(--mute-2)'}">${ic(n.ic,'ic')}</span>
      <span class="row__main">
        <span class="row__t" style="display:block;font-size:13px;${n.unread?'font-weight:600':''}">${n.t}</span>
        <span class="row__m" style="display:block;margin-top:4px">${n.m}</span>
      </span>
      ${n.unread?'<span style="width:5px;height:5px;background:var(--red);border-radius:50%;margin-top:6px"></span>':''}
    </div>`).join('')}
</section>`).join('')}

<section class="sec" style="margin-top:22px">
  <button class="btn btn--ghost btn--sm">تعليم الكل كمقروء</button>
</section>
${footer()}`;

/* ---------- 15 · wallet ---------- */
SCREENS.wallet = () => `
<section class="ink" style="padding:22px var(--pad)">
  <div class="kick" style="position:relative;z-index:2">WALLET BALANCE</div>
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:12px;position:relative;z-index:2">
    <div class="num-xl lat" style="color:#fff">1,240<span style="font-size:16px;font-weight:500;margin-right:6px">ج.م</span></div>
    <span class="kick" style="color:rgba(255,255,255,.55)">LAST UPDATE 26 DEC</span>
  </div>
  <div style="display:flex;gap:9px;margin-top:20px;position:relative;z-index:2">
    <button class="btn btn--red btn--sm" style="flex:1">شحن الرصيد</button>
    <button class="btn btn--ghost btn--sm" style="flex:1;background:transparent;color:#fff;border-color:rgba(255,255,255,.35)">تحويل</button>
  </div>
</section>

<section class="sec" style="margin-top:18px">
  <div style="display:flex;gap:8px;flex-wrap:wrap">
    ${['فودافون كاش','إنستاباي','فيزا / ماستركارد','فوري','محفظة الخطوة'].map(p=>`<span class="chip" style="height:26px;font-size:10.5px">${p}</span>`).join('')}
  </div>
</section>

<section>
  <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">آخر الحركات</h2></div><span class="kick">DEC 2026</span></div>
  <div class="rows">
    ${WALLET.map((w,i)=>`
      <div class="row" style="padding-right:var(--pad);padding-left:var(--pad)">
        <span class="row__idx">0${i+1}</span>
        <span class="row__main"><span class="row__t" style="display:block;font-size:13px">${w.t}</span><span class="row__m" style="display:block">${w.d} · ${w.m}</span></span>
        <span class="row__end" style="color:${w.v.startsWith('+')?'var(--ink)':'var(--red)'}"><span class="ltr">${w.v.replace(' ج.م','')}</span> ج.م</span>
      </div>`).join('')}
  </div>
</section>
${footer()}`;

/* ---------- 16 · settings ---------- */
SCREENS.settings = () => `
<section class="sec" style="padding-top:18px">
  <h1 class="h-1">الإعدادات<span class="red">.</span></h1>
</section>

<section class="sec" style="margin-top:16px">
  <div class="kick" style="margin-bottom:6px">الحساب</div>
  <div class="field"><label>الاسم</label><input value="${STUDENT.name}"></div>
  <div class="field"><label>البريد الإلكتروني</label><input value="ahmed.mahmoud@khatwa.student"></div>
  <div class="field"><label>رقم الموبايل</label><input value="010 2345 6789"></div>
  <div class="field"><label>الصف الدراسي</label><input value="${STUDENT.grade}"></div>
</section>

<section class="sec" style="margin-top:22px">
  <div class="kick" style="margin-bottom:4px">التفضيلات</div>
  <div style="border-top:1px solid var(--ink)">
    ${[['إشعارات الدروس الجديدة',true],['تذكير الاختبارات',true],['رسائل المدرّسين',true],['عروض وباقات',false]].map(r=>`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)">
        <span style="font-size:13px">${r[0]}</span>
        <button class="toggle ${r[1]?'on':''}" data-act="toggle"></button>
      </div>`).join('')}
  </div>
</section>

<section class="sec" style="margin-top:22px">
  <div class="kick" style="margin-bottom:4px">المنصة</div>
  <div style="border-top:1px solid var(--ink)">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)">
      <span style="font-size:13px">اللغة</span><span class="kick">العربية / EN</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)">
      <span style="font-size:13px">جودة الفيديو</span><span class="kick">تلقائي · HD</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)">
      <span style="font-size:13px">تنزيل الدروس للعرض دون اتصال</span><button class="toggle on" data-act="toggle"></button>
    </div>
  </div>
  <button class="btn btn--ink" style="margin-top:18px">حفظ التغييرات</button>
</section>
${footer()}`;

/* ---------- 17 · support ---------- */
SCREENS.support = () => `
<section class="sec" style="padding-top:18px">
  <div class="kick">SUPPORT · 9AM – 11PM</div>
  <h1 class="h-1" style="margin-top:9px">الدعم<span class="red">.</span></h1>
  <p class="body" style="margin-top:9px">فريق المنصة متاح كل يوم من ٩ صباحًا حتى ١١ مساءً، ومدرّس المادة يردّ على أسئلة الكورس خلال ٢٤ ساعة.</p>
</section>

<section class="sec" style="margin-top:18px">
  <div class="field"><label>الموضوع</label><input value="سؤال في درس المكثفات"></div>
  <div class="field"><label>الكورس</label><input value="الفيزياء · الكهربية الحديثة"></div>
  <div style="margin-top:16px">
    <label class="kick">الرسالة</label>
    <textarea rows="5" style="width:100%;margin-top:8px;border:1px solid var(--line);padding:12px;font-size:13px;line-height:1.7;background:#FCFCFA">مش فاهم الفرق بين توصيل المكثفات على التوالي والتوازي في مسألة 4 من ورقة المسائل.</textarea>
  </div>
  <button class="btn btn--red" style="margin-top:14px">إرسال للمدرّس</button>
</section>

<section class="sec" style="margin-top:22px">
  <div class="kick" style="margin-bottom:4px">قنوات مباشرة</div>
  <div style="border-top:1px solid var(--ink)">
    ${[['واتساب الدعم','<span class="ltr">010 0000 1234</span>'],['اتصال','<span class="ltr">19 234</span>'],['بريد','<span class="ltr">support@khatwa.academy</span>']].map(r=>`
      <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)">
        <span style="font-size:13px">${r[0]}</span><span class="kick">${r[1]}</span>
      </div>`).join('')}
  </div>
</section>

<section class="sec" style="margin-top:20px">
  <div class="sec-head" style="padding-top:0"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">أسئلة متكررة</h2></div></div>
  ${[['إزاي أسترجع فلوسي؟','خلال ٧ أيام من الاشتراك وبشرط عدم تجاوز ٣ دروس.'],
     ['الاشتراك بيفتح كل الفصول؟','أيوه، كل الفصول والاختبارات والمرفقات للموسم الدراسي كامل.'],
     ['ينفع أتفرّج أوفلاين؟','الدروس المتاحة للتحميل بتشتغل أوفلاين من تطبيق الموبايل.']].map(q=>`
    <div style="padding:13px 0;border-bottom:1px solid var(--line)">
      <div class="h-3">${q[0]}</div>
      <p class="body--sm" style="margin-top:5px">${q[1]}</p>
    </div>`).join('')}
</section>
${footer()}`;

/* ---------- 18 · admin ---------- */
SCREENS.admin = () => `
<section class="sec" style="padding-top:16px">
  <div style="display:flex;justify-content:space-between;align-items:flex-start">
    <div>
      <div class="kick">ADMIN · 26 DEC 2026</div>
      <h1 class="h-1" style="margin-top:8px">لوحة التحكم<span class="red">.</span></h1>
    </div>
    <span class="state state--sub">مباشر</span>
  </div>
</section>

<section class="sec" style="margin-top:16px">
  <div class="grid2" style="padding:0">
    ${[['الطلاب النشطون','2,418','زيادة 124 هذا الأسبوع'],
       ['إيراد الشهر','186,400','ج.م · زيادة 18%'],
       ['نسبة إكمال الدروس','71%','متوسط المنصة'],
       ['اشتراكات جديدة','312','هذا الشهر']].map((k,i)=>`
      <div style="border:1px solid ${i===0?'var(--ink)':'var(--line)'};padding:12px">
        <div class="kick">${k[0]}</div>
        <div class="num-l lat" style="margin-top:9px;font-size:24px">${k[1]}</div>
        <div class="kick" style="margin-top:7px;color:var(--mute-2)">${k[2]}</div>
      </div>`).join('')}
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">الإيراد · 6 أشهر</h2></div><span class="kick">EGP</span></div>
  <div style="display:flex;align-items:flex-end;gap:8px;height:120px;border-bottom:1px solid var(--ink)">
    ${[62,74,68,88,96,100].map((v,i)=>`
      <div style="flex:1;background:${i===5?'linear-gradient(180deg,#F2453A,#A80B06)':'linear-gradient(180deg,#2A2A2C,#0B0B0B)'};height:${v}%"></div>`).join('')}
  </div>
  <div style="display:flex;gap:8px;margin-top:7px">
    ${['يول','أغس','سبت','أكت','نوف','ديس'].map(l=>`<div style="flex:1;text-align:center" class="kick">${l}</div>`).join('')}
  </div>
</section>

<section>
  <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">02</span><h2 class="h-2">أحدث الطلاب</h2></div><span class="kick">TODAY</span></div>
  <div class="rows">
    ${[['مريم شعبان','الثالث الثانوي','باقة العلوم'],['زياد فؤاد','الثاني الثانوي','كورس الفيزياء'],['نور الدين حسن','الثالث الثانوي','باقة الثانوية'],['حبيبة مصطفى','برمجة Python','باقة المهارات']].map((s,i)=>`
      <div class="row" style="padding-right:var(--pad);padding-left:var(--pad)">
        <span class="row__idx">0${i+1}</span>
        <span class="row__main"><span class="row__t" style="display:block;font-size:13px">${s[0]}</span><span class="row__m" style="display:block">${s[1]}</span></span>
        <span class="kick">${s[2]}</span>
      </div>`).join('')}
  </div>
</section>

<section class="sec" style="margin-top:20px">
  <div class="sec-head" style="padding-top:0"><div class="sec-head__t"><span class="sec-head__idx">03</span><h2 class="h-2">أفضل الكورسات</h2></div></div>
  ${[['الفيزياء · الكهربية',92,'1,140 طالب'],['الكيمياء · العضوية',84,'965 طالب'],['الأحياء · الوراثة',71,'620 طالب']].map(c=>`
    <div style="padding:11px 0;border-bottom:1px solid var(--line)">
      <div style="display:flex;justify-content:space-between;margin-bottom:7px">
        <span style="font-size:12.5px">${c[0]}</span><span class="kick">${c[2]}</span>
      </div>
      <div class="bar"><span class="bar__f" style="width:${c[1]}%"></span></div>
    </div>`).join('')}
</section>
${footer()}`;
