/* الشاشات — جزء 3: تقدّمي، الإشعارات، المتجر، المحفظة، الإعدادات، الدعم */
S.prefs = { notif: true, wifi: false, live: true };

/* ---------- تقدّمي ---------- */
V.progress = function(){
  const u = DB.user;
  const mine = DB.courses.filter(c => isEnrolled(c));
  const max = Math.max.apply(null, DB.week.map(w => w.v));
  return '<div class="screen tight">' +
    '<div class="card" style="padding:18px">' +
      '<div class="inline" style="gap:16px">' +
        '<div style="position:relative;width:104px;height:104px;border-radius:50%;background:conic-gradient(#3f6a90 0 ' + u.percent + '%, #dbe2ec ' + u.percent + '% 100%);box-shadow:var(--in);flex:0 0 auto">' +
          '<div style="position:absolute;inset:10px;border-radius:50%;background:var(--grad);box-shadow:var(--out-sm);display:grid;place-items:center;text-align:center">' +
            '<div><b class="num" style="font-size:19px;letter-spacing:-.6px;display:block;line-height:1.1">' + u.percent + '%</b><span class="tiny">إنجاز</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="grow">' +
          '<b style="font-size:14px;display:block">مستواك الحالي</b>' +
          '<p class="small muted" style="margin:3px 0 9px">كمّلت ' + u.percent + '% من محتوى كورساتك. باقي 6 دروس وتخلص الفصل الأول.</p>' +
          '<div class="inline" style="gap:7px"><span class="badge ok">' + icon('fire', 12) + ' <span class="num">' + u.streak + '</span> يوم</span>' +
          '<span class="badge">' + icon('medal', 12) + ' المستوى 4</span></div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="stats">' +
        '<div class="stat"><div class="v num">' + u.hours + '</div><div class="k">ساعة مشاهدة</div></div>' +
        '<div class="stat"><div class="v num">14</div><div class="k">درس مكتمل</div></div>' +
        '<div class="stat"><div class="v num">' + u.steps.toLocaleString('en-US') + '</div><div class="k">خطوة</div></div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>تقدّمك في كل كورس</h2></div>' +
      mine.map(c => {
        const p = courseProgress(c);
        return '<div class="card" style="padding:13px;margin-bottom:10px">' +
          '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">' + c.title.split('—')[0].trim() + '</b><span class="tiny num">' + p + '%</span></div>' +
          '<div class="bar thin" style="margin-top:9px"><i style="width:' + p + '%"></i></div>' +
          '<div class="inline" style="justify-content:space-between;margin-top:8px"><span class="tiny">' + c.teacher + '</span><span class="tiny">' + c.lessons + ' درس</span></div>' +
        '</div>';
      }).join('') +
      DB.courses.filter(c => !isEnrolled(c)).slice(0, 2).map(c =>
        '<div class="card press" style="padding:13px;margin-bottom:10px">' +
          '<div class="inline" style="justify-content:space-between"><b style="font-size:12.5px">' + c.title.split('—')[0].trim() + '</b><span class="badge lock">' + icon('lock', 11) + ' مقفول</span></div>' +
          '<div class="inline" style="justify-content:space-between;margin-top:8px"><span class="tiny">' + c.lessons + ' درس · ' + c.hours + ' ساعة</span>' +
          '<button class="btn ghost sm" data-go="course/' + c.id + '">اشترك</button></div>' +
        '</div>'
      ).join('') +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>نشاطك الأسبوع ده</h2><span class="tiny">بالدقايق</span></div>' +
      '<div class="card" style="padding:14px">' +
        '<div class="chart">' +
          DB.week.map(w => '<div class="col' + (w.v < 25 ? ' off' : '') + '"><i style="height:' + Math.round((w.v / max) * 72) + 'px"></i><span>' + w.d.slice(0, 3) + '</span></div>').join('') +
        '</div>' +
        '<div class="inline" style="justify-content:space-between;margin-top:12px"><span class="tiny">إجمالي الأسبوع</span><b class="num" style="font-size:12.5px">328 دقيقة</b></div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>أوسمة</h2></div>' +
      '<div class="wrap">' +
        [['أول كورس', 'award'], ['7 أيام متواصلة', 'fire'], ['كويز كامل', 'medal'], ['أعلى درجة', 'star']].map((a, i) =>
          '<span class="badge' + (i < 3 ? ' acc' : '') + '">' + icon(a[1], 12) + ' ' + a[0] + '</span>'
        ).join('') +
      '</div>' +
    '</div>' +
  '</div>';
};

/* ---------- الإشعارات ---------- */
V.notifications = function(){
  return '<div class="screen tight">' +
    '<div class="inline" style="justify-content:space-between;margin-bottom:12px">' +
      '<span class="tiny">' + DB.notifications.filter(n => n.unread).length + ' إشعار غير مقروء</span>' +
      '<button class="btn ghost sm" data-act="readAll">تعليم الكل كمقروء</button>' +
    '</div>' +
    DB.notifications.map(n =>
      '<div class="note' + (n.unread ? ' unread' : '') + '">' +
        '<span class="ico">' + icon(n.icon, 16) + '</span>' +
        '<div class="grow"><b>' + n.title + '</b><p>' + n.body + '</p><div class="when">' + n.when + '</div></div>' +
      '</div>'
    ).join('') +
    '<div class="card press" style="padding:14px;margin-top:6px">' +
      '<div class="inline" style="gap:10px">' + icon('bell', 17) + '<span class="small muted">هتوصلك إشعارات الدروس الجديدة والمراجعات المباشرة أول ما تنزل.</span></div>' +
    '</div>' +
  '</div>';
};

/* ---------- المتجر ---------- */
V.store = function(){
  return '<div class="screen tight">' +
    '<div class="card" style="padding:14px">' +
      '<div class="inline" style="justify-content:space-between">' +
        '<div><b style="font-size:13px">سلة المشتريات</b><div class="tiny">' + S.cart + ' عنصر في السلة</div></div>' +
        '<button class="btn sm" data-act="soon">' + icon('cart', 15) + ' السلة</button>' +
      '</div>' +
    '</div>' +
    '<div class="sec">' +
      '<div class="sec-head"><h2>ملخصات ومذكرات</h2><span class="tiny">PDF جاهز للتحميل</span></div>' +
      '<div class="grid2">' +
        DB.store.map(s =>
          '<div class="card" style="padding:11px">' +
            '<div class="cover" style="height:82px;border-radius:12px">' + art('book') +
              '<div class="ct" style="padding:8px"><div class="top"><span class="pill" style="font-size:9px;padding:2px 6px">' + s.kind + '</span></div><div class="btm"></div></div>' +
            '</div>' +
            '<b style="font-size:11.5px;display:block;margin-top:9px;line-height:1.5">' + s.title + '</b>' +
            '<div class="tiny" style="margin-top:2px">' + s.sub + '</div>' +
            '<div class="inline" style="justify-content:space-between;margin-top:9px">' +
              '<b style="font-size:12px">' + money(s.price) + '</b>' +
              '<button class="icon-btn" style="width:32px;height:32px;border-radius:10px" data-act="addCart" data-v="' + s.id + '" aria-label="أضف للسلة">' + icon('plus', 15) + '</button>' +
            '</div>' +
          '</div>'
        ).join('') +
      '</div>' +
    '</div>' +
    '<div class="card press" style="padding:14px;margin-top:8px">' +
      '<div class="inline" style="gap:10px">' + icon('download', 17) + '<span class="small muted">كل المشتريات بتفضل متاحة في «المحفوظات» على حسابك للأبد.</span></div>' +
    '</div>' +
  '</div>';
};

/* ---------- المحفظة ---------- */
V.wallet = function(){
  return '<div class="screen tight">' +
    '<div class="card gloss" style="padding:18px">' +
      '<div class="inline" style="justify-content:space-between"><span class="badge" style="background:rgba(255,255,255,.18);box-shadow:none;color:#eef5fb">رصيد المحفظة</span>' + icon('wallet', 18) + '</div>' +
      '<div style="font-size:28px;font-weight:700;letter-spacing:-1px;margin-top:14px">' + money(DB.wallet.balance) + '</div>' +
      '<p class="tiny" style="margin:4px 0 14px">تقدر تشحن وتدفع كورساتك من المحفظة مباشرة</p>' +
      '<div class="inline" style="gap:9px">' +
        '<button class="btn sm block" style="background:rgba(255,255,255,.94);color:#25405a;box-shadow:0 8px 18px -10px rgba(0,0,0,.55)" data-act="soon">شحن الرصيد</button>' +
        '<button class="btn sm block" style="background:rgba(255,255,255,.16);color:#eef5fb;box-shadow:none;border:1px solid rgba(255,255,255,.24)" data-act="soon">كود شحن</button>' +
      '</div>' +
    '</div>' +
    '<div class="sec">' +
      '<div class="sec-head"><h2>آخر العمليات</h2></div>' +
      DB.wallet.tx.map(t =>
        '<div class="card" style="padding:12px;margin-bottom:9px">' +
          '<div class="inline" style="justify-content:space-between">' +
            '<div><b style="font-size:12px">' + t.t + '</b><div class="tiny">' + t.d + '</div></div>' +
            '<b style="font-size:12.5px;color:' + (t.v > 0 ? 'var(--good)' : 'var(--ink)') + '"><span class="num" dir="ltr">' + (t.v > 0 ? '+' : '−') + Math.abs(t.v) + '</span> ج.م</b>' +
          '</div>' +
        '</div>'
      ).join('') +
    '</div>' +
  '</div>';
};

/* ---------- الإعدادات ---------- */
V.settings = function(){
  const dark = S.theme === 'dark';
  return '<div class="screen tight">' +
    '<div class="sec" style="margin-top:2px">' +
      '<div class="sec-head"><h2>المظهر</h2></div>' +
      '<div class="card" style="padding:14px">' +
        '<div class="inline" style="justify-content:space-between">' +
          '<div class="inline" style="gap:10px"><span class="ico menu-row" style="padding:8px;box-shadow:var(--in-sm);background:var(--grad-soft)">' + icon('moon', 16) + '</span>' +
            '<div><b style="font-size:12.5px">الوضع الليلي</b><div class="tiny">أسطح غامقة مريحة للعين</div></div></div>' +
          '<button class="switch' + (dark ? ' on' : '') + '" data-act="setTheme" data-v="' + (dark ? 'light' : 'dark') + '" aria-label="الوضع الليلي"><i></i></button>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>الإشعارات</h2></div>' +
      [['notif', 'إشعارات الدروس الجديدة'], ['live', 'المراجعات المباشرة'], ['wifi', 'تحميل الفيديوهات على Wi-Fi فقط']].map(p =>
        '<div class="card" style="padding:13px;margin-bottom:9px">' +
          '<div class="inline" style="justify-content:space-between">' +
            '<b style="font-size:12.5px">' + p[1] + '</b>' +
            '<button class="switch' + (S.prefs[p[0]] ? ' on' : '') + '" data-act="togglePref" data-v="' + p[0] + '"><i></i></button>' +
          '</div>' +
        '</div>'
      ).join('') +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>الحساب</h2></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('user', 16) + '</span><span class="grow"><b>بياناتي الشخصية</b></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('card', 16) + '</span><span class="grow"><b>طرق الدفع</b><span class="tiny">فودافون كاش · فيزا</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('lock', 16) + '</span><span class="grow"><b>كلمة السر والأمان</b></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-go="splash"><span class="ico">' + icon('share', 16) + '</span><span class="grow"><b>عن المنصة</b><span class="tiny">الإصدار 2.0</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
    '</div>' +
    '<p class="tiny center" style="margin-top:20px">الخطوة أكاديمي · منصة تعليمية معتمدة</p>' +
  '</div>';
};

/* ---------- الدعم ---------- */
V.support = function(){
  return '<div class="screen tight">' +
    '<div class="card" style="padding:16px">' +
      '<div class="inline" style="gap:11px">' +
        '<span class="ava md acc">' + icon('headset', 20) + '</span>' +
        '<div class="grow"><b style="font-size:13.5px">فريق دعم الخطوة</b><div class="tiny">متاح من 9 صباحاً لـ 11 مساءً</div></div>' +
        '<span class="badge ok">متصل</span>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="field"><label>اكتب مشكلتك</label><textarea class="input" data-support-input placeholder="مثال: فيديو الدرس 3 واقف عند الدقيقة 12…"></textarea></div>' +
      '<button class="btn primary block" data-act="supportSend">ابعت الرسالة</button>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>مواضيع سريعة</h2></div>' +
      '<div class="wrap">' +
        ['مشكلة في الفيديو', 'الدفع والاشتراك', 'نسيت كلمة السر', 'شهادة إتمام', 'مشكلة في الكويز'].map(t =>
          '<button class="chip" data-act="soon">' + t + '</button>'
        ).join('') +
      '</div>' +
    '</div>' +

    '<div class="sec">' +
      '<div class="sec-head"><h2>تواصل معنا</h2></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('pin', 16) + '</span><span class="grow"><b>واتساب الدعم</b><span class="tiny">رد خلال 15 دقيقة</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('users', 16) + '</span><span class="grow"><b>مكالمة مع الدعم</b><span class="tiny">من 10ص لـ 6م</span></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
      '<div class="menu-row" data-act="soon"><span class="ico">' + icon('question', 16) + '</span><span class="grow"><b>الأسئلة الشائعة</b></span><span class="chev">' + icon('chev', 16) + '</span></div>' +
    '</div>' +
  '</div>';
};
