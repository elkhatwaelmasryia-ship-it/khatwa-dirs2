/* ================= views · part 1 (splash → quiz) ================= */
window.SCREENS = {};

/* ---------- 01 · splash ---------- */
SCREENS.splash = () => `
<div class="splash">
  <div style="display:flex;align-items:center;justify-content:space-between">
    <span class="kick" style="color:rgba(255,255,255,.6)">AL-KHOTWA ACADEMY</span>
    <span class="kick" style="color:rgba(255,255,255,.6)">EST. 2019 · EG</span>
  </div>

  <div>
    <div class="splash__plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>
    <div class="kick" style="margin-top:13px;color:rgba(255,255,255,.45)">منصة تعليمية · موسم <span class="ltr">2026 / 2027</span></div>
    <h1 class="h-display" style="margin-top:28px;color:#fff">كل خطوة<br>بتبني مستقبلك<span class="red">.</span></h1>
    <p class="body" style="color:rgba(255,255,255,.62);margin-top:14px;max-width:282px">
      محاضرات، اختبارات، ومتابعة أسبوعية للمرحلة الثانوية والتدريب المهني.
    </p>
  </div>

  <div>
    <div class="subjects">
      <span>PHYSICS</span><span>CHEMISTRY</span><span>BIOLOGY</span><span>PYTHON</span><span>MATHEMATICS</span>
    </div>
    <div style="display:flex;margin-top:18px;border-bottom:1px solid rgba(255,255,255,.18);padding-bottom:16px">
      ${[['04','كورسات'],['170','درس'],['12','مدرّس']].map((x,i)=>`
        <div style="flex:1;${i?'border-right:1px solid rgba(255,255,255,.18);padding-right:14px':''}">
          <div class="num-m lat" style="color:#fff">${x[0]}</div>
          <div class="kick" style="margin-top:6px;color:rgba(255,255,255,.5)">${x[1]}</div>
        </div>`).join('')}
    </div>
    <button class="btn btn--red" style="margin-top:18px" data-go="#/auth">ابدأ الآن</button>
    <div style="display:flex;justify-content:space-between;margin-top:14px">
      <span class="kick" style="color:rgba(255,255,255,.4)">أكاديمية الخطوة المصرية للتدريب المهني</span>
      <span class="kick" style="color:rgba(255,255,255,.4)">V 2.1</span>
    </div>
  </div>
</div>`;

/* ---------- 02 · auth / role ---------- */
SCREENS.auth = () => {
  const roles = [['student','طالب','STUDENT','متابعة الكورسات والاختبارات'],
                 ['parent','ولي أمر','PARENT','متابعة تقدّم الأبناء والفواتير'],
                 ['teacher','مدرّس','TEACHER','إدارة المحاضرات والطلاب']];
  return `
  <div style="padding:24px var(--pad) 40px;min-height:100vh;display:flex;flex-direction:column">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <div class="tile-logo" style="width:62px;height:48px;padding:6px"><img src="logo.png" alt="الخطوة أكاديمي" style="width:50px;height:auto"></div>
      <span class="kick">SIGN IN · 01</span>
    </div>

    <h1 class="h-display" style="margin-top:30px">ادخل على<br>منصّتك<span class="red">.</span></h1>
    <div class="rule rule--ink" style="margin:18px 0 4px"></div>

    <div class="kick" style="margin:14px 0 0">اختر صفتك</div>
    <div style="margin-top:10px">
      ${roles.map((r,i)=>`
        <button class="row" data-act="role" data-id="${r[0]}" style="padding-right:0;padding-left:0;${store.role===r[0]?'background:#0B0B0B;color:#fff;border-color:#0B0B0B':''}">
          <span class="row__idx" style="${store.role===r[0]?'color:#F2453A':''}">0${i+1}</span>
          <span class="row__main">
            <span class="row__t" style="display:block;${store.role===r[0]?'color:#fff':''}">${r[1]}</span>
            <span class="row__m" style="display:block;${store.role===r[0]?'color:rgba(255,255,255,.55)':''}">${r[3]}</span>
          </span>
          <span class="kick" style="${store.role===r[0]?'color:rgba(255,255,255,.5)':''}">${r[2]}</span>
        </button>`).join('')}
    </div>

    <div style="margin-top:26px">
      <div class="field"><label>البريد الإلكتروني</label><input type="email" value="ahmed.mahmoud@khatwa.student" autocomplete="username"></div>
      <div class="field"><label>كلمة المرور</label><input type="password" value="••••••••••" autocomplete="current-password"></div>
    </div>

    <div style="display:flex;align-items:center;justify-content:space-between;margin-top:16px">
      <button class="btn btn--xs btn--ghost" data-act="toggle" style="border-color:var(--line-2);color:var(--mute)">تذكّرني</button>
      <span class="body--sm" style="border-bottom:1px solid var(--line-2)">نسيت كلمة المرور</span>
    </div>

    <div style="flex:1"></div>
    <button class="btn btn--red" style="margin-top:26px" data-act="login">دخول</button>
    <div style="display:flex;justify-content:space-between;margin-top:14px">
      <span class="body--sm">ليس لديك حساب؟ <span style="color:var(--ink);font-weight:600;border-bottom:1px solid var(--ink)">سجّل الآن</span></span>
      <span class="kick"><span class="ltr">02 / 03</span></span>
    </div>
  </div>`;
};

/* ---------- 03 · home ---------- */
SCREENS.home = () => {
  const cur = COURSES[0];
  const subs = COURSES.filter(c => isSub(c.id));
  return `
  <section class="sec" style="padding-top:18px">
    <div style="display:flex;align-items:flex-end;justify-content:space-between">
      <div>
        <div class="kick">الأحد ٢٦ ديسمبر</div>
        <h1 class="h-1" style="margin-top:8px">أهلًا، أحمد<span class="red">.</span></h1>
      </div>
      <div style="text-align:left">
        <div class="num-m lat">${num(STUDENT.points)}</div>
        <div class="kick" style="margin-top:5px">POINTS</div>
      </div>
    </div>
  </section>

  <section class="sec" style="margin-top:18px">
    <div class="ink" style="padding:18px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;position:relative;z-index:2">
        <div style="flex:1;min-width:0">
          <div class="kick">CONTINUE · ${cur.code}</div>
          <div class="h-2" style="color:#fff;margin-top:9px;max-width:210px">${cur.title}</div>
          <div class="body--sm" style="color:rgba(255,255,255,.55);margin-top:6px">التالي: المكثفات على التوالي والتوازي</div>
        </div>
        <div style="text-align:left;flex:none">
          <div class="num-xl lat" style="color:#fff">${cur.progress}<span style="font-size:17px;vertical-align:top">%</span></div>
        </div>
      </div>
      <div class="bar bar--light" style="margin-top:16px;position:relative;z-index:2"><span class="bar__f" style="width:${cur.progress}%"></span></div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:15px;position:relative;z-index:2">
        <button class="btn btn--red btn--sm" style="width:auto;padding:0 18px" data-go="#/lesson/${cur.id}/12">${ic('play')} أكمل الدرس</button>
        <span class="kick" style="color:rgba(255,255,255,.5)"><span class="ltr">12 / 36</span> LESSON</span>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="stats" style="margin-top:20px">
      <div class="stats__c"><div class="stats__v lat">24</div><div class="stats__k">درسًا مكتملًا</div></div>
      <div class="stats__c" style="padding-right:14px"><div class="stats__v lat">12</div><div class="stats__k">اختبارًا محلولًا</div></div>
      <div class="stats__c" style="padding-right:14px"><div class="stats__v lat">6</div><div class="stats__k">أيام متتالية</div></div>
    </div>
  </section>

  <section>
    <div class="sec sec-head">
      <div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">كورساتك</h2></div>
      <a class="sec-head__link" href="#/courses">كل الكورسات</a>
    </div>
    <div class="sec">
      ${subs.map(c => courseCard(c)).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head">
      <div class="sec-head__t"><span class="sec-head__idx">02</span><h2 class="h-2">باقة مقترحة</h2></div>
      <a class="sec-head__link" href="#/packages">كل الباقات</a>
    </div>
    <a href="#/packages" class="ink" style="display:block;padding:18px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;position:relative;z-index:2">
        <div>
          <div class="kick">PLAN · PK1</div>
          <div class="h-2" style="color:#fff;margin-top:9px">باقة العلوم كاملة</div>
          <div class="body--sm" style="color:rgba(255,255,255,.55);margin-top:6px">فيزياء · كيمياء · أحياء · ٩٦ درسًا</div>
        </div>
        <div style="text-align:left">
          <div class="num-l lat" style="color:#fff">850</div>
          <div class="kick" style="margin-top:4px">EGP / YEAR</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.18);position:relative;z-index:2">
        <span class="kick" style="color:rgba(255,255,255,.5)">بدلًا من 1160 ج.م</span>
        <span class="kick" style="color:#fff">اشترك ←</span>
      </div>
    </a>
  </section>

  <section>
    <div class="sec sec-head">
      <div class="sec-head__t"><span class="sec-head__idx">03</span><h2 class="h-2">المدرّسون</h2></div>
      <a class="sec-head__link" href="#/teachers">الكل</a>
    </div>
    <div class="rows">
      ${Object.values(TEACHERS).slice(0,3).map((t,i)=>`
        <a class="row" href="#/teacher/${t.id}" style="padding-right:var(--pad);padding-left:var(--pad)">
          <span class="row__idx">0${i+1}</span>
          <span class="row__main">
            <span class="row__t" style="display:block">${t.name} ${t.verified ? verified : ''}</span>
            <span class="row__m" style="display:block">${t.subject} · ${t.courses} كورسات</span>
          </span>
          <span class="row__end lat">${t.rating}</span>
        </a>`).join('')}
    </div>
  </section>

  <section>
    <div class="sec sec-head">
      <div class="sec-head__t"><span class="sec-head__idx">04</span><h2 class="h-2">المتجر</h2></div>
      <a class="sec-head__link" href="#/store">المزيد</a>
    </div>
    <div class="scroll-x">
      ${STORE.slice(0,3).map(s=>`
        <a href="#/store" style="border:1px solid var(--line)">
          <div class="art art--${s.art}" style="aspect-ratio:16/10"><span class="art__code">${s.code}</span><span class="art__glyph lat">PDF</span></div>
          <div style="padding:11px">
            <div class="h-3">${s.t}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:9px;border-top:1px solid var(--line)">
              <span class="price">${s.price}<small>ج.م</small></span>
              <span class="kick">PDF</span>
            </div>
          </div>
        </a>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><div class="sec-head__t"><span class="sec-head__idx">05</span><h2 class="h-2">نشاطك هذا الأسبوع</h2></div><span class="kick">MIN</span></div>
    <div style="display:flex;align-items:flex-end;gap:9px;height:88px;border-bottom:1px solid var(--ink);padding-bottom:1px">
      ${WEEK.map(d=>`<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%">
        <div style="background:${d[1]>150?'linear-gradient(180deg,#F2453A,#A80B06)':'linear-gradient(180deg,#2A2A2C,#0B0B0B)'};height:${Math.round(d[1]/180*100)}%"></div>
      </div>`).join('')}
    </div>
    <div style="display:flex;gap:9px;margin-top:7px">
      ${WEEK.map(d=>`<div style="flex:1;text-align:center" class="kick">${d[0]}</div>`).join('')}
    </div>
  </section>

  ${footer()}`;
};

function courseCard(c, opts){
  opts = opts || {};
  const sub = isSub(c.id);
  const t = TEACHERS[c.teacher];
  return `<a class="ccard" href="#/course/${c.id}">
    <div class="art art--${c.art}">
      <span class="art__tag">${c.tag}</span>
      <span class="art__glyph lat">${c.code.split(' ')[1]}</span>
      <span class="art__code">${c.code} · ${c.grade}</span>
    </div>
    <div class="ccard__b">
      <div class="ccard__top">
        <div>
          <div class="ccard__t">${c.title}</div>
          <div class="ccard__m" style="margin-top:5px">${t.name} · ${c.lessons} درسًا · ${c.hours} ساعة</div>
        </div>
        <span class="state ${sub ? 'state--sub' : (c.price === 0 ? 'state--free' : 'state--red')}">${sub ? 'مشترك' : (c.price === 0 ? 'مجاني' : 'اشترك')}</span>
      </div>
      ${sub ? `<div class="bar" style="margin-top:12px"><span class="bar__f" style="width:${c.progress}%"></span></div>
        <div style="display:flex;justify-content:space-between;margin-top:8px">
          <span class="kick">${c.progress}% COMPLETE</span>
          <span class="kick"><span class="ltr">${Math.round(c.lessons * c.progress / 100)} / ${c.lessons}</span> دروس</span>
        </div>` : `
        <div class="ccard__foot">
          <span class="price">${money(c.price)}${c.old ? `<small style="text-decoration:line-through;margin-right:7px">${c.old}</small>` : ''}</span>
          <span class="kick">${c.rating} ★ · ${c.reviews} تقييم</span>
        </div>`}
    </div>
  </a>`;
}

/* ---------- 04 · courses ---------- */
SCREENS.courses = (filter) => {
  const tags = [['all','الكل'],['ثانوي','ثانوي'],['مهارات','مهارات'],['مجاني','مجاني']];
  const active = filter || 'all';
  let list = COURSES.slice();
  if (active === 'ثانوي') list = list.filter(c => c.tag === 'ثانوي');
  if (active === 'مهارات') list = list.filter(c => c.tag === 'مهارات');
  if (active === 'مجاني') list = list.filter(c => c.price === 0);

  return `
  <section class="sec" style="padding-top:16px">
    <div class="search">${ic('search')}<input placeholder="ابحث عن كورس أو مدرّس" data-filter-input></div>
    <div class="chips" style="padding:14px 0 0;margin:0 calc(-1 * var(--pad));padding-right:var(--pad);padding-left:var(--pad)">
      ${tags.map(t=>`<a class="chip ${active===t[0]?'on':''}" href="#/courses${t[0]==='all'?'':'/'+t[0]}">${t[1]}</a>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:12px;border-top:1px solid var(--ink)">
      <span class="kick">${list.length} COURSES</span>
      <span class="kick">ترتيب: الأحدث ↓</span>
    </div>
  </section>

  <section class="rows" style="margin-top:2px" data-filter-list>
    ${list.map((c,i)=>`
      <a class="row" href="#/course/${c.id}" style="padding-right:var(--pad);padding-left:var(--pad)">
        <span class="row__idx">0${i+1}</span>
        <span class="row__main">
          <span class="row__t" style="display:block">${c.title}</span>
          <span class="row__m" style="display:block">${TEACHERS[c.teacher].name} · ${c.lessons} درسًا · ${c.rating} ★</span>
        </span>
        <span class="row__end">${isSub(c.id) ? 'مشترك' : money(c.price)}</span>
      </a>`).join('')}
  </section>

  <section class="sec" style="margin-top:22px">
    <div class="ink" style="padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        <div>
          <div class="kick" dir="ltr" style="text-align:right">NOT SURE YET?</div>
          <div class="h-3" style="color:#fff;margin-top:7px">جرّب درسًا مجانيًا من كل كورس</div>
        </div>
        <button class="btn btn--ghost btn--xs" style="background:#fff;border-color:#fff" data-go="#/course/${COURSES[0].id}">ابدأ</button>
      </div>
    </div>
  </section>
  ${footer()}`;
};

/* ---------- 05 · course detail ---------- */
SCREENS.course = (id) => {
  const c = courseById(id || 'phy301');
  const t = TEACHERS[c.teacher];
  const sub = isSub(c.id);
  const open = c.chapters.filter(ch => sub || ch.free).length;

  return `
  <section>
    <div class="art art--${c.art}" style="aspect-ratio:16/11">
      <span class="art__tag">${c.tag}</span>
      <span class="art__glyph lat" style="font-size:96px">${c.code.split(' ')[1]}</span>
      <span class="art__code">${c.code}</span>
      <div style="position:absolute;top:10px;left:10px;z-index:3;display:flex;align-items:center;gap:6px">
        <span class="kick" style="color:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.3);padding:4px 6px">${c.rating} ★</span>
      </div>
    </div>
    <div class="sec" style="padding-top:16px">
      <div class="kick">${c.grade} · ${c.lessons} دروس · ${c.hours} ساعة</div>
      <h1 class="h-1" style="margin-top:9px">${c.title}</h1>
      <div style="display:flex;align-items:center;gap:9px;margin-top:14px;padding-top:13px;border-top:1px solid var(--line)">
        <div class="tile-logo" style="width:34px;height:34px;border-radius:0"><span class="num-m lat">${t.name.split(' ')[1][0]}</span></div>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:600">${t.name} ${t.verified ? verified : ''}</div>
          <div class="row__m">${t.role}</div>
        </div>
        <a href="#/teacher/${t.id}" class="kick" style="border-bottom:1px solid var(--line-2);padding-bottom:2px">الملف</a>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="stats" style="margin-top:18px;grid-template-columns:repeat(4,1fr)">
      <div class="stats__c" style="padding-right:0"><div class="stats__v lat" style="font-size:19px">${c.lessons}</div><div class="stats__k">درس</div></div>
      <div class="stats__c" style="padding-right:12px"><div class="stats__v lat" style="font-size:19px">${c.hours}</div><div class="stats__k">ساعة</div></div>
      <div class="stats__c" style="padding-right:12px"><div class="stats__v lat" style="font-size:19px">${c.chapters.length}</div><div class="stats__k">فصول</div></div>
      <div class="stats__c" style="padding-right:12px"><div class="stats__v lat" style="font-size:19px">${c.reviews}</div><div class="stats__k">تقييم</div></div>
    </div>
  </section>

  <section class="sec" style="margin-top:22px">
    <p class="body">${c.title} للصف ${c.grade}، بمنهج مبني على فهم المسألة قبل الحل. كل فصل ينتهي باختبار قصير ومراجعة مركزة، ومرفقات الفصل متاحة للتحميل بصيغة PDF.</p>
    <div class="chips" style="padding:14px 0 0;margin:0 calc(-1 * var(--pad));padding-right:var(--pad);padding-left:var(--pad)">
      ${['مرفقات PDF','اختبارات تفاعلية','متابعة أسبوعية','شهادة إتمام'].map(x=>`<span class="chip" style="height:26px;font-size:10.5px">${x}</span>`).join('')}
    </div>
  </section>

  <section>
    <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">الفصول</h2></div>
      <span class="kick"><span class="ltr">${open} / ${c.chapters.length}</span> مفتوح</span></div>
    <div class="rows">
      ${c.chapters.map((ch,i)=>{
        const locked = !sub && !ch.free;
        return `<div class="row ${locked?'row--lock':''}" ${locked?'':`data-go="#/lesson/${c.id}/${i+1}"`} style="padding-right:var(--pad);padding-left:var(--pad)">
          <span class="row__idx">${ch.n}</span>
          <span class="row__main">
            <span class="row__t" style="display:block">${ch.t}</span>
            <span class="row__m" style="display:block">${ch.c} دروس ${ch.free && !sub ? '· معاينة مجانية' : ''}</span>
          </span>
          <span class="row__end">${locked ? ic('lock') : ic('chev','row__chev')}</span>
        </div>`;
      }).join('')}
    </div>
  </section>

  <section class="sec" style="margin-top:22px">
    <div class="sec-head" style="padding-top:0"><div class="sec-head__t"><span class="sec-head__idx">02</span><h2 class="h-2">التقييمات</h2></div><span class="kick">${c.rating} / 5</span></div>
    <div style="display:flex;gap:20px;align-items:center;padding:14px 0;border-top:1px solid var(--ink);border-bottom:1px solid var(--line)">
      <div style="text-align:center">
        <div class="num-xl lat">${c.rating}</div>
        <div class="kick" style="margin-top:6px">${c.reviews} تقييم</div>
      </div>
      <div style="flex:1">
        ${[[5,78],[4,15],[3,5],[2,1],[1,1]].map(r=>`
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">
            <span class="kick" style="width:8px">${r[0]}</span>
            <div class="bar" style="flex:1"><span class="bar__f" style="width:${r[1]}%"></span></div>
            <span class="kick" style="width:26px;text-align:left">${r[1]}%</span>
          </div>`).join('')}
      </div>
    </div>
    <div style="padding-top:14px">
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:7px">
        <span class="h-3">سارة ع.</span><span class="kick">★★★★★</span><span class="kick" style="margin-right:auto">قبل 3 أيام</span>
      </div>
      <p class="body--sm">أول مرة أفهم الكهربية من غير حفظ. ترتيب الفصول واختبار آخر كل فصل بيفرّقوا كتير.</p>
    </div>
  </section>

  ${footer()}
  <div class="sticky-cta">
    <div class="sticky-cta__p">
      <div class="kick">${sub ? 'SUBSCRIBED' : 'FULL COURSE'}</div>
      <div class="num-m lat" style="margin-top:5px">${sub ? 'أنت مشترك' : money(c.price)}</div>
    </div>
    ${sub
      ? `<button class="btn btn--ink" data-go="#/lesson/${c.id}/12">متابعة التعلم</button>`
      : `<button class="btn btn--red" data-act="subscribe" data-id="${c.id}">اشترك في الكورس</button>`}
  </div>`;
};

/* ---------- 06 · lesson player ---------- */
SCREENS.lesson = (id) => {
  const c = courseById(id || 'phy301');
  const sub = isSub(c.id);
  return `
  <section>
    <div class="vid">
      <button class="vid__play">${ic('play')}</button>
      <span class="kick" style="position:absolute;bottom:10px;left:12px;color:rgba(255,255,255,.7);z-index:4"><span class="ltr">12:04 / 18:36</span></span>
      <div class="vid__bar"><i style="width:64%"></i></div>
    </div>
    <div class="sec" style="padding-top:15px">
      <div class="kick">${c.code} · الفصل الثاني · الدرس 12 من 36</div>
      <h1 class="h-2" style="margin-top:8px">المكثفات على التوالي والتوازي</h1>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="chip" style="height:28px" data-act="save" data-id="${c.id}">${store.saved[c.id] ? 'محفوظ ★' : 'حفظ الدرس ☆'}</button>
        <button class="chip" style="height:28px">تحميل المرفقات</button>
        <button class="chip" style="height:28px" data-go="#/support">سؤال للمدرّس</button>
      </div>
    </div>
  </section>

  <section class="sec" style="margin-top:18px">
    <div class="rule rule--ink"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0">
      <div>
        <div class="kick">NEXT LESSON</div>
        <div class="h-3" style="margin-top:6px">مسائل على توصيل المكثفات</div>
      </div>
      <span class="kick"><span class="ltr">13 / 36</span></span>
    </div>
    <div class="bar"><span class="bar__f" style="width:${Math.round(12/36*100)}%"></span></div>
  </section>

  <section>
    <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">مرفقات الدرس</h2></div><span class="kick">3 FILES</span></div>
    <div class="rows">
      ${[['مذكّرة الدرس · المكثفات','PDF · 12 صفحة · 2.4 ميجا'],['ورقة مسائل إضافية','PDF · 6 صفحات · 1.1 ميجا'],['ملخّص القوانين','PDF · صفحتان · 480 كيلو']].map((f,i)=>`
        <div class="row" style="padding-right:var(--pad);padding-left:var(--pad)">
          <span class="row__idx">0${i+1}</span>
          <span class="row__main"><span class="row__t" style="display:block">${f[0]}</span><span class="row__m" style="display:block">${f[1]}</span></span>
          <span class="row__end">${ic('doc','row__chev')}</span>
        </div>`).join('')}
    </div>
  </section>

  <section class="sec" style="margin-top:20px">
    <div class="ink" style="padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        <div>
          <div class="kick">QUIZ · 5 QUESTIONS</div>
          <div class="h-3" style="color:#fff;margin-top:8px">اختبار سريع على الدرس</div>
          <div class="body--sm" style="color:rgba(255,255,255,.5);margin-top:5px">٥ أسئلة · ٦ دقائق · يُحسب في تقدّمك</div>
        </div>
        <button class="btn btn--red btn--xs" data-go="#/quiz/${c.id}">ابدأ</button>
      </div>
    </div>
  </section>

  <section class="sec" style="margin-top:20px">
    <div class="sec-head" style="padding-top:0"><div class="sec-head__t"><span class="sec-head__idx">02</span><h2 class="h-2">ملاحظاتي</h2></div><span class="kick">AUTO-SAVED</span></div>
    <textarea rows="4" placeholder="اكتب ملاحظة على الدرس…" style="width:100%;border:1px solid var(--line);padding:12px;font-size:13px;line-height:1.7;background:#FCFCFA">قانون المكثفات على التوالي: 1/C = 1/C1 + 1/C2 … لازم أراجع مسألة 4 تاني.</textarea>
  </section>

  <section class="sec" style="margin-top:18px">
    <div class="rule"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0">
      <span class="body--sm">قيّم الدرس</span>
      <span class="h-3" style="color:var(--red);letter-spacing:2px">★★★★★</span>
    </div>
    <div class="rule"></div>
  </section>
  ${footer()}
  <div class="sticky-cta">
    <div class="sticky-cta__p">
      <div class="kick">NEXT · <span class="ltr">13 / 36</span></div>
      <div style="font-size:12px;font-weight:600;margin-top:5px">مسائل على التوصيل</div>
    </div>
    <button class="btn btn--red">الدرس التالي</button>
  </div>`;
};

/* ---------- 07 · quiz ---------- */
SCREENS.quiz = (id) => {
  const c = courseById(id || 'phy301');
  const q = store.quiz || {};
  const done = !!q.done;
  const opts = ['C/2','2C','C','C/4'];

  if (done) {
    return `
    <section class="sec" style="padding-top:20px">
      <div class="kick">RESULT · ${c.code}</div>
      <h1 class="h-display" style="margin-top:10px">18<span style="font-size:20px;color:var(--mute)">/20</span></h1>
      <div class="body--sm" style="margin-top:6px">اختبار «قانون أوم» · ٥ أسئلة · ٦ دقائق</div>
      <div class="bar" style="margin-top:16px"><span class="bar__f" style="width:90%"></span></div>
      <div style="display:flex;justify-content:space-between;margin-top:8px">
        <span class="kick">90% SCORE</span><span class="kick">+40 POINTS</span>
      </div>
    </section>
    <section class="sec">
      <div class="stats" style="margin-top:18px">
        <div class="stats__c" style="padding-right:0"><div class="stats__v lat">4</div><div class="stats__k">إجابات صحيحة</div></div>
        <div class="stats__c" style="padding-right:12px"><div class="stats__v lat">1</div><div class="stats__k">خطأ</div></div>
        <div class="stats__c" style="padding-right:12px"><div class="stats__v lat">4:12</div><div class="stats__k">الوقت</div></div>
      </div>
    </section>
    <section>
      <div class="sec sec-head"><div class="sec-head__t"><span class="sec-head__idx">01</span><h2 class="h-2">المراجعة</h2></div></div>
      <div class="rows">
        ${[[1,'المقاومة المكافئة لمقاومتين 4 و6 أوم على التوالي','10 أوم',true],
           [2,'التيار المار في دائرة 12 فولت ومقاومة 3 أوم','4 أمبير',true],
           [3,'وحدة قياس السعة الكهربية','الفاراد',true],
           [4,'توصيل المكثفات على التوالي يقلّل السعة','صواب',false],
           [5,'قدرة مصباح 220 فولت و0.5 أمبير','110 واط',true]].map(r=>`
          <div class="row" style="padding-right:var(--pad);padding-left:var(--pad)">
            <span class="row__idx">0${r[0]}</span>
            <span class="row__main"><span class="row__t" style="display:block">${r[1]}</span><span class="row__m" style="display:block">إجابتك: ${r[2]}</span></span>
            <span class="row__end" style="color:${r[3]?'var(--ink)':'var(--red)'}">${r[3]?'✓':'✕'}</span>
          </div>`).join('')}
      </div>
    </section>
    <section class="sec" style="margin-top:20px">
      <div style="display:flex;gap:10px">
        <button class="btn btn--ghost" data-act="quiz-reset">إعادة المحاولة</button>
        <button class="btn btn--red" data-go="#/lesson/${c.id}/12">الدرس التالي</button>
      </div>
    </section>
    ${footer()}`;
  }

  return `
  <section class="sec" style="padding-top:16px">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="kick">QUESTION 03 / 05</span>
      <span class="kick">04:12 LEFT</span>
    </div>
    <div class="bar" style="margin-top:10px"><span class="bar__f" style="width:60%"></span></div>
  </section>

  <section class="sec" style="margin-top:20px">
    <div class="ink" style="padding:20px 18px">
      <div class="kick" style="position:relative;z-index:2">${c.code} · الكهربية</div>
      <div class="h-2" style="color:#fff;margin-top:12px;position:relative;z-index:2;line-height:1.6">
        مكثّفان متساويان في السعة C وصلا على التوالي. ما السعة المكافئة للمجموعة؟
      </div>
      <div class="num-xl lat" style="color:rgba(255,255,255,.08);position:absolute;left:12px;bottom:2px">C</div>
    </div>
  </section>

  <section class="sec" style="margin-top:6px">
    ${opts.map((o,i)=>`
      <button class="opt ${q.pick===String(i)?'on':''}" data-act="quiz-opt" data-id="${i}">
        <span class="kick" style="width:10px">${'ABCD'[i]}</span>
        <span class="opt__t">${o}</span>
        <span class="opt__box"></span>
      </button>`).join('')}
  </section>

  <section class="sec" style="margin-top:20px">
    <div style="display:flex;gap:10px">
      <button class="btn btn--red" data-act="quiz-next">إنهاء الاختبار</button>
      <button class="btn btn--ghost" style="flex:none;width:auto;padding:0 20px">السابق</button>
    </div>
    <div class="body--sm" style="margin-top:12px;text-align:center">يمكنك الرجوع للسؤال لاحقًا قبل التسليم</div>
  </section>
  ${footer()}`;
};
