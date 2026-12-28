/* نص «كمّل من حيث وقفت» — متغير واحد */
var RESUME_LABEL = 'كمّل مذاكرتك';

/* الشاشات — جزء أ: الترحيب، الدخول، الدور، إنشاء الحساب، الرئيسية، كورساتي، الكورسات، صفحة الكورس */
const V = {};

/* ---------- مكوّنات الكروت ---------- */
function nextLessonOf(c){
  const all = flatLessons(c);
  return all.filter(l => !(l.done || isDone(c.id, l.n)))[0] || all[0];
}
function resumeChip(c){
  const n = nextLessonOf(c);
  if(S.resumeHidden) return '';
  return '<div class="resume">' +
    '<button class="resume-go" data-go="lesson/' + c.id + '/' + n.n + '">' + icon('play', 12) + '<span>' + RESUME_LABEL + '</span></button>' +
    '<button class="resume-arrow" data-act="toggleResume" aria-label="إخفاء">' + icon('chevDown', 13) + '</button>' +
  '</div>';
}
function resumeTick(c){
  if(!S.resumeHidden) return '';
  return '<button class="resume-tick" data-act="toggleResume" aria-label="' + RESUME_LABEL + '">' + icon('chev', 12) + '</button>';
}
/* ---------- خانة «كمّل خطوتك» ---------- */
function durLeft(dur, pct){
  const p = String(dur || '0:00').split(':');
  const total = (+p[0] || 0) * 60 + (+p[1] || 0);
  const s = Math.max(0, Math.round(total * (1 - pct / 100)));
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
}
function resumeInfo(){
  const c = DB.courses.filter(x => isEnrolled(x))[0];
  if(!c) return null;
  const l = nextLessonOf(c);
  if(!l) return null;
  let ch = '';
  c.chapters.forEach(x => { if(x.lessons.some(y => y.n === l.n)) ch = x.title; });
  const pct = Math.max(0, Math.min(97, l.watched || 0));
  return { c: c, l: l, pct: pct, total: flatLessons(c).length, chapter: ch };
}
function secWrap(key, title, action, body, chev, pre){
  if(chev === false){
    return '<div class="sec">' +
      '<div class="sec-head"><div class="sec-lead">' + (pre || '') + '<h2>' + title + '</h2></div>' + (action || '') + '</div>' +
      body +
    '</div>';
  }
  const closed = !!(S.secClosed && S.secClosed[key]);
  return '<div class="sec has-chev' + (closed ? ' closed' : '') + '">' +
    '<div class="sec-head"><h2>' + title + '</h2>' +
      '<div class="sec-acts">' + (action || '') +
        '<button class="sec-chev" data-act="toggleSec" data-v="' + key + '" aria-expanded="' + (closed ? 'false' : 'true') + '" aria-label="' + (closed ? 'افتح القسم' : 'اقفل القسم') + '">' + icon('chevDown', 15) + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="sec-body"><div class="sec-in">' + body + '</div></div>' +
  '</div>';
}
function resumeSection(){
  const r = resumeInfo();
  if(!r) return '';
  const open = !S.resumeHidden;
  const go = 'lesson/' + r.c.id + '/' + r.l.n;
  const meta = 'الدرس ' + r.l.n + ' من ' + r.total + ' · ' + r.chapter;
  const bar = function(cls){ return '<span class="' + cls + '"><i style="width:' + r.pct + '%"></i></span>'; };
  const img = '<img src="' + (r.c.cov || 'assets/opt/lesson-16x9.jpg?v=20261227j') + '" alt="" width="1042" height="585">';
  const card = '<button class="rcard" data-go="' + go + '">' +
      '<span class="rcard-frame">' + img + '</span>' +
      '<span class="rcard-row">' +
        '<span class="rcard-txt">' +
          '<span class="rcard-meta">' + meta + '</span>' +
          '<b class="rcard-title">' + r.l.title + '</b>' +
        '</span>' +
        '<span class="rcard-play">' + solid('play', 12) + '</span>' +
      '</span>' +
      '<span class="rcard-prog">' + bar('rcard-bar') + '<span class="rcard-pct">' + arNum(r.pct) + '٪</span></span>' +
    '</button>';
  return '<div class="sec resume-sec' + (open ? ' open' : ' closed') + '">' +
    '<div class="sec-head">' +
      '<h2><span class="emj">' + EMJ.play + '</span>' + ' ' + RESUME_LABEL + '</h2>' +
      '<button class="sec-chev" data-act="toggleResume" aria-expanded="' + (open ? 'true' : 'false') + '" aria-label="' + (open ? 'اقفل الخانة' : 'افتح الخانة') + '">' + icon('chevDown', 15) + '</button>' +
    '</div>' +
    '<div class="rcard-wrap">' + card + '</div>' +
  '</div>';
}
function isSaved(id){ return S.savedItems.indexOf(id) > -1; }
function pcard(o){
  const price =
    '<div class="pcard-price">' +
      (o.priceHtml || ('<b class="num">' + o.price + '</b>' +
        (o.unit === '' ? '' : '<span class="pcard-unit">' + (o.unit || 'ج.م') + '</span>'))) +
    '</div>';
  const link = o.link
    ? '<button class="pcard-link" data-' + (o.linkAct ? 'act' : 'go') + '="' + (o.linkAct || o.linkGo) + '"' + (o.linkAct ? ' data-v="' + o.linkV + '"' : '') + '>' + o.link + '</button>'
    : '';
  return '<div class="pcard' + (o.pkg ? ' pkg' : '') + (o.sm ? ' sm' : '') + '"' + (o.go ? ' data-go="' + o.go + '"' : '') + '>' +
    '<div class="pcard-img">' +
      '<div class="cover' + (o.cov ? ' has-cov' : '') + '" style="position:absolute;inset:0;border-radius:0">' + (o.cov ? '<img class="ccov-img" src="' + o.cov + '" alt="">' : art(o.art)) +
        '<div class="ct" style="padding:11px"><div class="top">' + (o.pill ? '<span class="pill">' + o.pill + '</span>' : '') + '</div><div class="btm"></div></div>' +
      '</div>' +
      (o.tag ? '<span class="pcard-tag">' + o.tag + '</span>' : '') +
      (o.badge ? '<span class="pcard-badge">' + o.badge + '</span>' : '') +
      (o.save ? '<div class="pcard-actions">' +
        (o.save ? '<button class="pcard-save' + (isSaved(o.save) ? ' on' : '') + '" data-act="toggleSave" data-v="' + o.save + '" aria-label="' + (isSaved(o.save) ? 'شيل الحفظ' : 'حفظ') + '">' + (isSaved(o.save) ? solid('bookmark', 12) : icon('bookmark', 13)) + '</button>' : '') +
      '</div>' : '') +
    '</div>' +
    '<div class="pcard-body">' +
      '<div class="pcard-head">' +
        '<div class="grow"><b class="pcard-title">' + o.title + '</b>' +
          (o.sub ? '<div class="pcard-sub">' + o.sub + (o.tick || '') + '</div>' : '') +
          ((o.under || o.rate) ? '<div class="pcard-under">' + (o.under || '') +
            (o.rate ? '<span class="pcard-rate-mini" dir="ltr">' + solid('star', 8) + '<b class="num">' + o.rate + '</b></span>' : '') + '</div>' : '') +
          (o.meta ? '<div class="pcard-meta">' + o.meta + '</div>' : '') + '</div>' +
        '<div class="pcard-side">' + price + (o.linkInline ? '' : link) + '</div>' +
      '</div>' +
      (o.resume || '') +
    '</div>' +
    '<button class="pcard-cta' + (o.ctaClass ? ' ' + o.ctaClass : '') + '" ' +
      (o.ctaDisabled ? 'disabled' : (o.ctaAct ? 'data-act="' + o.ctaAct + '" data-v="' + o.ctaV + '"' : 'data-go="' + o.ctaGo + '"')) + '>' + o.cta + '</button>' +
  '</div>';
}
function isFreeCourse(c){ return c.free === true || Number(c.price) === 0; }
function courseCard(c, opts){
  opts = opts || {};
  const en = isEnrolled(c);
  const free = isFreeCourse(c);
  const prog = courseProgress(c);
  const n = nextLessonOf(c);
  return pcard({
    art: c.art, cov: c.cov,
    pill: c.subject,
    tag: en ? 'كورسك' : 'كورس',
    title: c.title.split('—')[0].trim(),
    sub: c.teacher + ' · ' + c.lessons + ' درس',
    priceHtml: free
      ? '<b class="num is-free' + (en ? ' is-strike' : '') + '">مجاني</b>'
      : '<b class="num' + (en ? ' is-strike' : '') + '">' + c.price.toLocaleString('en-US') + '</b><span class="pcard-unit">ج.م</span>',
    link: 'تفاصيل', linkGo: 'course/' + c.id,
    resume: (opts.resume && en) ? resumeChip(c) : '',
    tick: (opts.resume && en) ? resumeTick(c) : '',
    cta: en ? 'مشترك' : (free ? 'مجاني' : 'اشترك في الكورس'),
    ctaClass: en ? 'is-sub' : (free ? 'is-free' : ''),
    ctaDisabled: en,
    ctaAct: (en || free) ? (free && !en ? 'enrollFree' : '') : 'pay',
    ctaV: c.id,
    ctaGo: 'lesson/' + c.id + '/' + n.n,
    go: 'course/' + c.id,
    save: 'course:' + c.id
  });
}
function vbadge(){
  return '<span class="vbadge"><svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="11"/>' +
    '<path d="m7.1 12.3 3.3 3.3 6.5-6.9" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
}
function pageHead(ic, title, sub, action, icFirst){
  return '<div class="phead' + (icFirst ? ' ic-first' : '') + '">' +
    '<span class="phead-txt"><b>' + title + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</span>' +
    '<span class="phead-ic"><img src="' + ic + '" alt=""></span>' +
    (action ? '<span class="phead-act">' + action + '</span>' : '') +
    '<i class="phead-rule"></i>' +
  '</div>';
}
function mineCard(c){
  return pcard({
    art: c.art, cov: c.cov,
    title: c.title.split('—')[0].trim(),
    sub: c.teacher + vbadge(9),
    priceHtml: '<button class="pcard-link" data-go="course/' + c.id + '">تفاصيل</button>',
    cta: 'الدخول إلى الكورس',
    ctaClass: 'is-sub',
    ctaGo: 'course/' + c.id,
    go: 'course/' + c.id,
    save: 'course:' + c.id
  });
}
function myCard(c){
  return pcard({
    pkg: true, sm: true,
    art: c.art, cov: c.cov,
    rate: c.rating || '4.8',
    title: c.title.split('—')[0].trim(),
    sub: '<span class="pcard-teacher">' + c.teacher + '</span>' + vbadge(9),
    priceHtml: isFreeCourse(c)
      ? '<b class="num is-free' + (isEnrolled(c) ? ' is-strike' : '') + '">مجاني</b>'
      : '<b class="num' + (isEnrolled(c) ? ' is-strike' : '') + '">' + c.price.toLocaleString('en-US') + '</b><span class="pcard-unit">ج.م</span>',
    link: 'تفاصيل', linkGo: 'course/' + c.id,
    cta: isEnrolled(c) ? 'مشترك' : (isFreeCourse(c) ? 'مجاني' : 'اشترك في الكورس'),
    ctaClass: isEnrolled(c) ? 'is-sub' : (isFreeCourse(c) ? 'is-free' : ''),
    ctaDisabled: isEnrolled(c),
    ctaAct: isEnrolled(c) ? '' : (isFreeCourse(c) ? 'enrollFree' : 'pay'), ctaV: c.id,
    go: 'course/' + c.id,
    save: 'course:' + c.id
  });
}
function pkgCard(p, opts){
  opts = opts || {};
  return pcard({
    pkg: true,
    art: 'hex',
    cov: p.cov,
    title: p.title,
    under: '<button class="pcard-link" data-act="pkgInfo" data-v="' + p.id + '">تفاصيل</button>',
    rate: p.rating || '4.8',
    price: p.price.toLocaleString('en-US'),
    cta: 'اشترك في الباقة',
    ctaAct: 'payPkg', ctaV: p.id,
    badge: p.featured ? 'الأكثر توفيراً' : '',
    save: 'pkg:' + p.id
  });
}
function storeCard(s){
  const key = 'item:' + s.id;
  return '<div class="scard">' +
    '<div class="scard-img">' +
      '<button class="scard-save' + (isSaved(key) ? ' on' : '') + '" data-act="toggleSave" data-v="' + key + '" aria-label="' + (isSaved(key) ? 'شيل الحفظ' : 'حفظ') + '">' +
        (isSaved(key) ? solid('bookmark', 12) : icon('bookmark', 13)) +
      '</button>' +
      '<span class="scard-art">' + (s.cov ? '<img class="scard-cov" src="' + s.cov + '" alt="">' : art(s.art || 'book')) + '</span>' +
    '</div>' +
    '<b class="scard-title">' + s.title + '</b>' +
    '<div class="scard-colors' + ((s.colors && s.colors.length) ? '' : ' is-empty') + '">' +
      ((s.colors && s.colors.length) ? s.colors.map(c => '<span class="sc-dot" style="background:' + (c.hex || '#ccc') + '" title="' + c.label + '"></span>').join('') + '<span class="sc-colors-t">' + s.colors.length + ' ألوان</span>' : '') +
    '</div>' +
    '<div class="scard-price"><b class="num">' + s.price + '</b><span>ج.م</span></div>' +
    '<div class="scard-btns">' +
      '<button class="btn buy" data-act="sizeCheck" data-v="' + s.id + '|cart">أضف إلى العربة</button>' +
      '<button class="btn reserve" data-act="sizeCheck" data-v="' + s.id + '|reserve">احجز</button>' +
    '</div>' +
  '</div>';
}

/* ---------- السلة والمحجوزات ---------- */
function lineRow(it, i, kind){
  const s = (DB.store || []).filter(x => x.id === it.id)[0] || {};
  const qty = it.qty || 1;
  return '<div class="line-row">' +
    '<span class="line-img">' + (s.cov ? '<img src="' + s.cov + '" alt="">' : art(s.art || 'book')) + '</span>' +
    '<span class="grow">' +
      '<b class="line-title">' + (s.title || '') + '</b>' +
      '<span class="line-meta">' + (it.size ? 'مقاس ' + it.size + ' · ' : '') + (kind === 'reserve' ? 'محجوز' : 'الكمية ' + qty) + '</span>' +
    '</span>' +
    '<span class="line-side">' +
      '<b class="num line-price">' + ((s.price || 0) * (kind === 'reserve' ? 1 : qty)).toLocaleString('en-US') + '</b>' +
      '<button class="line-drop" data-act="dropItem" data-v="' + kind + '|' + i + '" aria-label="شيل">' + icon('close', 12) + '</button>' +
    '</span>' +
  '</div>';
}
function cartRow(it, i, kind){
  kind = kind || 'cart';
  const s = (DB.store || []).filter(x => x.id === it.id)[0] || {};
  const qty = it.qty || 1;
  const tag = kind === 'reserve' ? 'محجوز' : (s.kind || 'منتج');
  return '<div class="citem">' +
    '<span class="citem-img">' + (s.cov ? '<img src="' + s.cov + '" alt="">' : art(s.art || 'book')) + '</span>' +
    '<div class="citem-body">' +
      '<b class="citem-t">' + (s.title || '') + '</b>' +
      '<span class="citem-meta">' + (it.size ? 'مقاس ' + it.size + ' · ' : '') + tag + '</span>' +
      (s.sizes ? '<button class="size-change" data-act="changeSize" data-v="' + kind + '|' + i + '">تغيير المقاس</button>' : '') +
      '<div class="citem-foot">' +
        '<div class="qty"><button data-act="cartQty" data-v="' + kind + '|' + i + '|1" aria-label="أكتر">+</button>' +
          '<span class="num">' + qty + '</span>' +
          '<button data-act="cartQty" data-v="' + kind + '|' + i + '|-1" aria-label="أقل">−</button></div>' +
        '<b class="num citem-price">' + ((s.price || 0) * qty).toLocaleString('en-US') + ' <span>ج.م</span></b>' +
      '</div>' +
    '</div>' +
    '<button class="citem-x" data-act="dropItem" data-v="' + kind + '|' + i + '" aria-label="شيل من القائمة">' + icon('trash', 14) + '</button>' +
  '</div>';
}
function shopHead(title, sub, ic){
  return '<div class="phead shop-head">' +
    '<span class="phead-act"><button class="phead-x" data-back aria-label="رجوع">' + icon('arrowR', 18) + '</button></span>' +
    '<span class="phead-ic shop-ic"><img src="' + (ic || 'ic-bag.png') + '" alt=""></span>' +
    '<span class="phead-txt"><b>' + title + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</span>' +
    '<i class="phead-rule"></i>' +
  '</div>';
}
V.cart = function(){
  const items = S.cartItems || [];
  if(!items.length){
    return '<div class="screen"><div class="empty"><span class="empty-ic">' + icon('cart', 26) + '</span>' +
      '<b>السلة فاضية</b><p class="small muted">اختار من المتجر وابدأ</p>' +
      '<button class="btn primary" data-go="store" style="margin-top:12px">روح المتجر</button></div></div>';
  }
  const sub = cartSubtotal(items), ship = cartShip(sub), total = sub + ship;
  const count = items.reduce((a, x) => a + (x.qty || 1), 0);
  return '<div class="screen">' +
    shopHead('العربة', count + ' منتج في العربة', 'ic-shop.png') +
    '<div class="cart-top"><b>' + count + ' منتج في العربة</b>' +
      (ship ? '<span class="tiny">فاضل <b class="num">' + (750 - sub).toLocaleString('en-US') + '</b> ج.م وتوصيلك مجاني</span>'
            : '<span class="tiny free-ship">' + icon('check', 12) + ' التوصيل مجاني</span>') +
    '</div>' +
    '<div class="stack">' + items.map((x, i) => cartRow(x, i)).join('') + '</div>' +
    '<div class="invoice">' +
      '<div class="inv-h"><b>ملخص الطلب</b><span class="tiny">' + count + ' قطعة</span></div>' +
      items.map(x => {
        const s = DB.store.filter(y => y.id === x.id)[0] || {};
        return '<div class="inv-row"><span class="grow">' + (s.title || '') + ' <span class="inv-x">× ' + (x.qty || 1) + '</span></span>' +
          '<b class="num">' + ((s.price || 0) * (x.qty || 1)).toLocaleString('en-US') + '</b></div>';
      }).join('') +
      '<div class="inv-sep"></div>' +
      '<div class="inv-row"><span class="grow">قيمة المنتجات</span><b class="num">' + sub.toLocaleString('en-US') + '</b></div>' +
      '<div class="inv-row"><span class="grow">التوصيل</span><b class="' + (ship ? 'num' : 'inv-free') + '">' + (ship ? ship.toLocaleString('en-US') : 'مجاني') + '</b></div>' +
      '<div class="inv-sep"></div>' +
      '<div class="inv-row inv-total"><span class="grow">الإجمالي النهائي</span><b class="num">' + total.toLocaleString('en-US') + ' <span>ج.م</span></b></div>' +
    '</div>' +
    '<button class="btn primary block" style="margin-top:14px" data-act="checkoutCart">إتمام الشراء · <span class="num">' + total.toLocaleString('en-US') + '</span> ج.م</button>' +
  '</div>';
};
V.reserved = function(){
  const items = S.reserved || [];
  if(!items.length){
    return '<div class="screen">' +
      shopHead('قائمة المحجوزات', 'مفيش حجوزات لسه', 'ic-ticket.png') +
      '<div class="empty"><span class="empty-ic">' + icon('bookmark', 26) + '</span>' +
      '<b>مفيش محجوزات</b><p class="small muted">أي حاجة تحجزها هتظهر هنا</p>' +
      '<button class="btn primary" data-go="store" style="margin-top:12px">روح المتجر</button></div></div>';
  }
  const count = items.reduce((a, x) => a + (x.qty || 1), 0);
  const total = items.reduce((a, x) => {
    const s = DB.store.filter(y => y.id === x.id)[0] || {};
    return a + (s.price || 0) * (x.qty || 1);
  }, 0);
  return '<div class="screen">' +
    shopHead('قائمة المحجوزات', count + ' منتج محجوز', 'ic-ticket.png') +
    (S.reservedPaid
      ? '<div class="card pickup-note"><span class="pickup-ic">' + icon('pin', 18) + '</span>' +
          '<span class="grow"><b>استلم حجوزاتك من الفرع</b><span class="tiny">يرجى التوجه لفرع الأكاديمية للاستلام، ومعاك رقم الحجز اللي في حسابك.</span></span></div>'
      : '') +
    '<div class="stack">' + items.map((x, i) => cartRow(x, i, 'reserve')).join('') + '</div>' +
    '<div class="invoice">' +
      '<div class="inv-h"><b>ملخص الحجز</b><span class="tiny">' + count + ' قطعة</span></div>' +
      items.map(x => {
        const s = DB.store.filter(y => y.id === x.id)[0] || {};
        return '<div class="inv-row"><span class="grow">' + (s.title || '') + ' <span class="inv-x">× ' + (x.qty || 1) + '</span></span>' +
          '<b class="num">' + ((s.price || 0) * (x.qty || 1)).toLocaleString('en-US') + '</b></div>';
      }).join('') +
      '<div class="inv-sep"></div>' +
      '<div class="inv-row inv-total"><span class="grow">الإجمالي</span><b class="num">' + total.toLocaleString('en-US') + ' <span>ج.م</span></b></div>' +
    '</div>' +
    '<p class="res-line tiny">' + icon('pin', 13) + ' الحجز بيتسلّم من فرع الأكاديمية — مفيش توصيل على الحجوزات.</p>' +
    '<button class="btn primary block" style="margin-top:12px" data-act="checkoutReserved">إتمام الحجز · <span class="num">' + total.toLocaleString('en-US') + '</span> ج.م</button>' +
  '</div>';
};
function arNum(n){ return String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]); }

/* قسم «محاضرين لايف دلوقتي»
   منطق الظهور: القسم كله ما يظهرش غير لما يكون فيه لايف شغال دلوقتي.
   LIVE_DEMO = true → بيانات الديمو في DB.live بتتحسب كأنها لايف شغال (عرض لزياد).
   لما يبقى false: بيظهر بس العناصر اللي عليها live: true من مصدر حقيقي، ولو مفيش → القسم يختفي. */
const LIVE_DEMO = true;
function liveNow(){
  const items = DB.live || [];
  if(LIVE_DEMO) return items;
  return items.filter(l => l.live === true);
}
function liveTile(l){
  const t = (DB.teachers || []).filter(x => x.id === l.tid || x.name === l.teacher)[0] || {};
  const c = (DB.courses || []).filter(x => x.id === l.course)[0] || {};
  const face = t.photo
    ? '<img src="' + t.photo + '" alt="' + l.teacher + '">'
    : '<span class="live-ini">' + (t.initials || '') + '</span>';
  return '<button class="live-tile" data-go="course/' + l.course + '">' +
    '<span class="live-ava">' + face + '</span>' +
    '<span class="live-badge">مباشر</span>' +
    '<b class="live-name">' + l.teacher + vbadge() + '</b>' +
    '<span class="live-sub"><b>' + l.subject + '</b>' + (c.stage ? '<span class="live-stage">(' + c.stage + ')</span>' : '') + '</span>' +
  '</button>';
}
function liveCard(l){
  return '<div class="livecard" data-go="course/' + l.course + '">' +
    '<div class="livecard-thumb">' + art(l.art) + '</div>' +
    '<div class="grow">' +
      '<div class="inline" style="gap:6px"><span class="live-dot"></span><span class="live-k">مباشر</span><span class="tiny">' + l.at + '</span></div>' +
      '<b style="font-size:12.5px;display:block;margin-top:4px;line-height:1.5">' + l.title + '</b>' +
      '<div class="tiny">' + l.teacher + ' · ' + l.subject + '</div>' +
    '</div>' +
    '<span class="live-go">' + icon('play', 14) + '</span>' +
  '</div>';
}

/* ---------- شاشة الترحيب ---------- */
V.splash = function(){
  return '<div class="splash">' +
    '<img class="logo-hero" src="assets/opt/logo.png" alt="الخطوة أكاديمي">' +
    '<h1>كل خطوة بتبني مستقبلك</h1>' +
    '<p>منصة الخطوة أكاديمي — كورسات الثانوية العامة مع نخبة المدرسين، ومتابعة حقيقية لتقدّمك.</p>' +
    '<div class="load"><i></i></div>' +
    '<button class="btn primary" style="margin-top:8px;min-width:186px" data-go="login">يلا نبدأ</button>' +
    '<p class="tiny" style="margin-top:14px">الإصدار 2.0 · الخطوة أكاديمي</p>' +
  '</div>';
};

/* ---------- تسجيل الدخول ---------- */
V.login = function(){
  return '<div class="screen tight">' +
    '<div class="auth-head">' +
      '<img class="logo-head" src="assets/opt/logo.png" alt="الخطوة أكاديمي">' +
      '<h2 style="margin:0 0 4px;font-size:17px">أهلاً بيك تاني</h2>' +
      '<p class="small muted" style="margin:0">ادخل رقمك وكلمة السر وابدأ من حيث ما سبت</p>' +
    '</div>' +
    '<div class="sec" style="margin-top:6px">' +
      '<div class="field"><label>رقم الموبايل</label>' +
        '<input class="input num" type="tel" dir="ltr" value="0106 138 6911" aria-label="رقم الموبايل"></div>' +
      '<div class="field"><label>كلمة السر</label>' +
        '<input class="input" type="password" value="khatwa2026" aria-label="كلمة السر"></div>' +
      '<div class="inline" style="justify-content:flex-end;margin:-4px 0 12px">' +
        '<button class="btn ghost sm" data-act="soon">نسيت كلمة السر؟</button>' +
      '</div>' +
      '<button class="btn primary block" data-go="home">دخول</button>' +
      '<div class="sso">' +
        '<button class="btn" data-act="soon">' + solid('google', 17) + ' Google</button>' +
        '<button class="btn" data-act="soon">' + solid('apple', 17) + ' Apple</button>' +
      '</div>' +
      '<div class="inline" style="justify-content:center;gap:6px;margin-top:16px">' +
        '<span class="tiny">معندكش حساب؟</span>' +
        '<button class="btn ghost sm" data-go="role">اعمل حساب جديد</button>' +
      '</div>' +
      '<div class="inline" style="justify-content:center;margin-top:6px">' +
        '<button class="btn ghost sm" data-go="role">الدخول كولي أمر أو محاضر</button>' +
      '</div>' +
    '</div>' +
    '<p class="tiny center" style="margin-top:20px">بالدخول أنت موافق على شروط الاستخدام وسياسة الخصوصية</p>' +
  '</div>';
};

/* ---------- اختيار الدور ---------- */
V.role = function(){
  const roles = [
    { id: 'student', t: 'طالب', s: 'كورساتك، درجاتك وتقدّمك', i: 'user' },
    { id: 'parent', t: 'ولي أمر', s: 'متابعة تقدّم ابنك ومدفوعاته', i: 'users' },
    { id: 'teacher', t: 'محاضر', s: 'كورساتك وطلابك وحصصك', i: 'award' }
  ];
  return '<div class="screen tight">' +
    '<h2 class="headline" style="margin-top:8px">هتدخل المنصة إزاي؟</h2>' +
    '<p class="sub-line" style="margin-bottom:18px">اختار نوع الحساب، وكل نوع ليه شاشاته وصلاحياته.</p>' +
    roles.map(r =>
      '<button class="pick' + (S.role === r.id ? ' on' : '') + '" data-act="role" data-v="' + r.id + '">' +
        '<span class="ico">' + icon(r.i, 19) + '</span>' +
        '<span class="grow"><b>' + r.t + '</b><span class="tiny">' + r.s + '</span></span>' +
        '<span class="tick">' + icon('check', 13) + '</span>' +
      '</button>'
    ).join('') +
    '<div class="soft-note" style="margin-top:8px">' + icon('shield', 15) +
      '<span>بياناتك محفوظة على حساب المنصة بس، ومش بتظهر لأي طالب تاني.</span></div>' +
    '<button class="btn primary block" style="margin-top:18px" data-go="signup">كمّل</button>' +
    '<div class="center" style="margin-top:12px">' +
      '<button class="btn ghost sm" data-go="login">عندي حساب — سجّل الدخول</button>' +
    '</div>' +
  '</div>';
};

/* ---------- إنشاء حساب (٣ خطوات) ---------- */
V.signup = function(args){
  if(args && args[0]) S.signup.step = Math.min(3, Math.max(1, Number(args[0])));
  const sg = S.signup;
  const steps = [['المرحلة', 1], ['نوع المدرسة', 2], ['المسار', 3]];
  const step = sg.step;

  const stepper = '<div class="steps">' + steps.map(s =>
    '<div class="step' + (step === s[1] ? ' on' : (step > s[1] ? ' done' : '')) + '">' +
      '<i>' + (step > s[1] ? '✓' : s[1]) + '</i><span>' + s[0] + '</span></div>'
  ).join('') + '</div>';

  let body = '';
  if(step === 1){
    body = '<h2 class="headline">أنت في أنهي مرحلة؟</h2>' +
      '<p class="sub-line" style="margin-bottom:16px">هنعرضلك الكورسات والمنهج المناسب لمرحلتك.</p>' +
      DB.signup.stages.map(s =>
        '<button class="pick' + (sg.stage === s.id ? ' on' : '') + '" data-act="pickStage" data-v="' + s.id + '">' +
          '<span class="ico">' + icon(s.icon, 19) + '</span>' +
          '<span class="grow"><b>' + s.t + '</b><span class="tiny">' + s.s + '</span></span>' +
          '<span class="tick">' + icon('check', 13) + '</span>' +
        '</button>'
      ).join('');
  } else if(step === 2){
    body = '<h2 class="headline">نوع مدرستك إيه؟</h2>' +
      '<p class="sub-line" style="margin-bottom:16px">عشان نظبط لغة الشرح والمنهج اللي بيتدرّس.</p>' +
      DB.signup.schools.map(s =>
        '<button class="pick' + (sg.school === s.id ? ' on' : '') + '" data-act="pickSchool" data-v="' + s.id + '">' +
          '<span class="ico">' + icon(s.icon, 19) + '</span>' +
          '<span class="grow"><b>' + s.t + '</b><span class="tiny">' + s.s + '</span></span>' +
          '<span class="tick">' + icon('check', 13) + '</span>' +
        '</button>'
      ).join('');
  } else {
    const stage = DB.signup.stages.filter(x => x.id === sg.stage)[0] || DB.signup.stages[2];
    const school = DB.signup.schools.filter(x => x.id === sg.school)[0] || DB.signup.schools[0];
    body = '<h2 class="headline">شعبتك أو شهادتك؟</h2>' +
      '<p class="sub-line" style="margin-bottom:16px">آخر خطوة، وبعدها الكورسات تفتح على طول.</p>' +
      DB.signup.tracks.map(t =>
        '<button class="pick' + (sg.track === t.id ? ' on' : '') + '" data-act="pickTrack" data-v="' + t.id + '">' +
          '<span class="ico">' + icon(t.icon, 19) + '</span>' +
          '<span class="grow"><b>' + t.t + '</b><span class="tiny">' + t.s + '</span></span>' +
          '<span class="tick">' + icon('check', 13) + '</span>' +
        '</button>'
      ).join('') +
      '<div class="card press" style="padding:13px;margin-top:6px">' +
        '<div class="kv"><span>المرحلة</span><b>' + stage.t + '</b></div>' +
        '<div class="kv"><span>نوع المدرسة</span><b>' + school.t + '</b></div>' +
        '<div class="kv"><span>المسار</span><b>' + (DB.signup.tracks.filter(x => x.id === sg.track)[0] || { t: 'لسه مختارش' }).t + '</b></div>' +
      '</div>' +
      '<div class="soft-note" style="margin-top:10px">' + icon('target', 15) +
        '<span>لو شهادتك أجنبية (IGCSE / American)، المنصة بتجهّزلك مسار المعادلة مع المواد المطلوبة من الوزارة.</span></div>';
  }

  const cta = step === 3
    ? '<button class="btn primary block" style="margin-top:16px" data-act="finishSignup">إنشاء الحساب</button>'
    : '<button class="btn block" style="margin-top:16px" data-act="signupBack">رجوع</button>';

  return '<div class="screen tight">' +
    stepper + body + cta +
    '<p class="tiny center" style="margin-top:14px">خطوة <span class="num">' + step + '</span> من <span class="num">3</span> · تقدر تعدّل أي وقت</p>' +
  '</div>';
};

/* ---------- الرئيسية ---------- */
/* سلايدر أفقي للمنتجات: منتجين ظاهرين + سوايب + نقط تحت */
function storeSlider(list){
  const pages = Math.ceil(list.length / 2);
  let dots = '';
  for(let k = 0; k < pages; k++){
    dots += '<i class="' + (k === 0 ? 'on' : '') + '" data-sdot="' + k + '"></i>';
  }
  return '<div class="hscroll duo srow">' + list.map(storeCard).join('') + '</div>' +
         '<div class="sdots">' + dots + '</div>';
}

/* شبكة المنتجات: عمودين والصفحة بتسكرول رأسي (لصفحة المتجر) */
function storeGrid(list){
  return '<div class="sgrid">' + list.map(storeCard).join('') + '</div>';
}

/* أيقونات السوشيال في الفوتر — بتتفعّل أول ما اللينكات تتحط في SOCIAL */
function socRow(){
  const items = [['fb','facebook','فيسبوك'],['ig','instagram','إنستجرام'],['tt','tiktok','تيك توك'],['wa','whatsapp','واتساب']];
  return items.map(([k,ic,label]) => {
    const url = (typeof SOCIAL !== 'undefined' && SOCIAL[k]) ? SOCIAL[k] : '';
    const inner = socIcon(ic, 17);
    return url
      ? '<a href="' + url + '" target="_blank" rel="noopener" aria-label="' + label + '">' + inner + '</a>'
      : '<span class="off" role="img" aria-label="' + label + '">' + inner + '</span>';
  }).join('');
}


function tface(t){
  if(t && t.photo) return '<img src="' + t.photo + '" alt="">';
  return '<span class="face-ini">' + ((t && t.initials) || '') + '</span>';
}
const DEPTS = [
  ['تمريض', 'تمريض', 'shield'],
  ['مساحة وخرائط', 'مساحة وخرائط', 'pin'],
  ['حاسبات', 'حاسبات', 'grid'],
  ['إدارة أعمال', 'إدارة أعمال', 'card'],
  ['معادلات', 'معادلات', 'chart'],
  ['ثانوي', 'ثانوي', 'book'],
  ['إعدادي', 'إعدادي', 'layers'],
  ['ابتدائي', 'ابتدائي', 'star']
];
function deptCount(f){
  return DB.courses.filter(c => matchFilter(c, f)).length;
}
function deptSection(){
  return secWrap('depts', 'أقسام المنصة', '<button data-go="courses">كل الأقسام</button>',
    '<div class="dept-row">' +
      DEPTS.map(d =>
        '<button class="dept" data-act="goFilter" data-v="' + d[0] + '">' +
          '<span class="dept-ic">' + icon(d[2], 17) + '</span>' +
          '<b>' + d[1] + '</b>' +
          '<span class="tiny num">' + deptCount(d[0]) + ' كورس</span>' +
        '</button>').join('') +
    '</div>');
}

/* ---------- كارت المدرس (صورة الغلاف + بياناته) ---------- */
function tcourse(t){
  const cs = DB.courses.filter(c => c.tid === t.id);
  return cs.filter(c => c.cov)[0] || cs[0] || null;
}
function teacherCard(t){
  const c = tcourse(t) || {};
  const en = c.id ? isEnrolled(c) : false;
  const free = c.id ? isFreeCourse(c) : false;
  return '<button class="tcard2" data-go="teacher/' + t.id + '">' +
    '<span class="tcard2-img">' + (c.cov ? '<img src="' + c.cov + '" alt="">' : art(c.art || 'book')) + '</span>' +
    '<span class="tcard2-body">' +
      '<b class="tcard2-name">' + t.name.replace('د. ', '').replace('م. ', '').replace('أ. ', '') + vbadge(9) + '</b>' +
      '<span class="tcard2-sub">' + t.subject + (c.stage ? ' · ' + c.stage : '') + '</span>' +
      '<span class="tcard2-meta">' + solid('star', 9) + '<b class="num">' + t.rating + '</b>' +
        '<span class="tcard2-sep"></span>' + icon('users', 11) + '<span class="num">' + t.students + '</span><span>طالب</span></span>' +
      '<span class="tcard2-foot">' +
        (en ? '<span class="tcard2-on">' + icon('check', 10) + ' أنت مشترك</span>'
            : '<span class="tcard2-buy">اشترك</span>') +
      '</span>' +
    '</span>' +
  '</button>';
}

V.home = function(){
  const u = DB.user;
  const mine = DB.courses.filter(c => isEnrolled(c));
  const cur = mine[0] || DB.courses[0];
  const locked = DB.courses.filter(c => !isEnrolled(c));
  const max = Math.max.apply(null, DB.week.map(w => w.v));
  const feat = DB.packages.filter(p => p.featured)[0];
  const others = DB.packages.filter(p => !p.featured);
  const HOME_PHOTO = ['phy3', 'statics', 'engchem'];
  const homePkgs = function(){
    const ph = HOME_PHOTO.map(function(id){ return DB.packages.filter(function(p){ return p.id === id; })[0]; }).filter(Boolean);
    return ph.slice(0, 2).concat([feat]).filter(Boolean);
  };

  return '<div class="screen">' +
    '<div class="home-head">' +
      '<span class="ava logo brand-logo"><img src="assets/opt/logo-circle.png" alt="الخطوة أكاديمي"></span>' +
      '<div class="brand-txt">' +
        '<div class="brand-name">الخطوة أكاديمي<span class="brand-vf">' + solid('verified', 15) + '</span></div>' +
        '<div class="brand-sub">منصة تعليمية معتمدة</div>' +
      '</div>' +
      '<button class="icon-btn cart-btn" data-act="openCart" aria-label="العربة">' + icon('cart', 18) +
        (((S.cartItems || []).length + (S.reserved || []).length) ? '<i class="cart-badge">' + ((S.cartItems || []).length + (S.reserved || []).length) + '</i>' : '') +
      '</button>' +
      '<button class="icon-btn" data-go="notifications" aria-label="الإشعارات">' + icon('bell', 18) + '<i class="dot"></i></button>' +
      '<button class="icon-btn" data-go="courses" aria-label="بحث">' + icon('search', 18) + '</button>' +
    '</div>' +
    '<h1 class="hello">أهلاً يا ' + u.short + '<span class="emj emj-xl">' + EMJ.smile + '</span></h1>' +
    '<p class="pitch">كمّل خطوتك <span class="grad-word">النهاردة</span><span class="pitch-dot">.</span></p>' +

    resumeSection() +

    secWrap('packages', 'العروض والباقات<span class="emj-slot"></span>', '<button data-go="packages">كل الباقات</button>',
      '<div class="hscroll">' + homePkgs().map(p => pkgCard(p)).join('') + '</div>', false
    ) +

    secWrap('mycourses', 'كورساتي<span class="emj-slot"></span>', '<button data-mine="1" data-go="mycourses">كل الكورسات</button>',
      '<div class="hscroll">' + mine.concat(DB.courses.filter(c => isFreeCourse(c) && !isEnrolled(c))).concat(locked.filter(c => !isFreeCourse(c)).slice(0, 1)).map(myCard).join('') + '</div>', false
    ) +

    deptSection() +

    (liveNow().length
      ? secWrap('live', 'محاضرين لايف دلوقتي<img class="sic" src="ic-live.png" alt=""><span class="emj-slot"></span>', '<button data-go="courses">كل البثوث</button>',
          '<div class="live-row">' + liveNow().map(liveTile).join('') + '</div>')
      : '') +

    secWrap('teachers', 'المحاضرين<img class="sic" src="ic-medal.png" alt=""><span class="emj-slot"></span>', '<button data-go="teachers">كل المحاضرين</button>',
      '<div class="hscroll">' + DB.teachers.map(teacherCard).join('') + '</div>'
    ) +

    secWrap('store', 'المتجر<span class="emj-slot"></span>', '<button data-go="store">الكل</button>',
      storeSlider(DB.store.slice(0, 4)), false
    ) +

    /* --- قسم «نشاطك الأسبوع ده» متشال من الرئيسية مؤقتًا (الكود محفوظ للرجوع له) ---
    '<div class="sec">' +
      '<div class="sec-head"><h2>' + '<span class="emj">' + EMJ.chart + '</span>' + ' نشاطك الأسبوع ده</h2><span class="tiny">بالدقايق</span></div>' +
      '<div class="card" style="padding:14px">' +
        '<div class="chart">' +
          DB.week.map(w => '<div class="col' + (w.v < 25 ? ' off' : '') + '"><i style="height:' + Math.round((w.v / max) * 66) + 'px"></i><span>' + w.d.slice(0, 3) + '</span></div>').join('') +
        '</div>' +
      '</div>' +
    '</div>' +
    --- نهاية القسم المتشال --- */

    '<div class="foot">' +
      '<a class="foot-brand" href="' + ACADEMY_URL + '" target="_blank" rel="noopener">' +
        '<img class="logo-foot lg-light" src="assets/opt/logo.png" alt="أكاديمية الخطوة المصرية">' +
        '<img class="logo-foot lg-dark" src="assets/opt/logo-dark.png" alt="أكاديمية الخطوة المصرية">' +
        '<span>المنصة تابعة لأكاديمية الخطوة المصرية للتدريب</span>' +
      '</a>' +
      '<div class="foot-soc">' + socRow() + '</div>' +
      '<div class="foot-legal">© 2026 الخطوة أكاديمي · جميع الحقوق محفوظة</div>' +
    '</div>' +
  '</div>';
};

/* ---------- كورساتي ---------- */
V.mycourses = function(){
  const all = DB.courses;
  const free = all.filter(c => isFreeCourse(c) && !isEnrolled(c));
  const paid = all.filter(c => !isFreeCourse(c) && !isEnrolled(c));
  const mine = all.filter(c => isEnrolled(c));
  const group = (title, sub, list) => list.length
    ? '<div class="hub-sec">' +
        '<div class="sec-head"><h2>' + title + '</h2><span class="tiny">' + list.length + ' كورس · ' + sub + '</span></div>' +
        '<div class="grid2 hub-grid">' + list.map(myCard).join('') + '</div>' +
      '</div>'
    : '';
  const head = mineFromHome
    ? pageHead('ic-doc.png', 'كورساتي', all.length + ' كورس على المنصة', '<button class="phead-x" data-act="mineBack" aria-label="رجوع">' + icon('arrowR', 18) + '</button>', true)
    : pageHead('ic-doc.png', 'كورساتي', all.length + ' كورس على المنصة', '<button data-go="teachers">كل المحاضرين</button>', true);
  return '<div class="screen tight">' + head +
    group('كورسات تقدر تشترك فيها', 'اشترك وابدأ', paid) +
    group('مجاني', 'ابدأ بيه', free) +
    group('أنت مشترك', RESUME_LABEL, mine) +
    '<div class="soft-note">' + icon('clock', 15) +
      '<span>تقدّمك بيتحفظ تلقائي في كل درس، وتقدر تكمّل من أي جهاز بنفس الحساب.</span></div>' +
  '</div>';
};

/* ---------- كل الكورسات ---------- */
const FILTERS = ['الكل', 'تمريض', 'مساحة وخرائط', 'حاسبات', 'إدارة أعمال', 'معادلات', 'ثانوي', 'إعدادي', 'ابتدائي', 'فيزياء', 'كيمياء', 'أحياء', 'رياضيات', 'برمجة'];
function matchFilter(c, f){
  f = f || 'الكل';
  if(f === 'الكل') return true;
  const st = c.stage || '';
  if(f === 'ثانوي') return st.indexOf('ثانوي') >= 0;
  if(f === 'إعدادي') return st.indexOf('إعدادي') >= 0;
  if(f === 'ابتدائي') return st.indexOf('ابتدائي') >= 0;
  return c.subject === f;
}

V.courseList = function(){
  let list = DB.courses.filter(c => matchFilter(c, S.filter || 'الكل'));
  if(S.search.trim()){
    const q = S.search.trim();
    list = list.filter(c => (c.title + ' ' + c.teacher + ' ' + c.subject).indexOf(q) >= 0);
  }
  if(S.sort === 'price') list = list.slice().sort((a, b) => a.price - b.price);
  else if(S.sort === 'lessons') list = list.slice().sort((a, b) => b.lessons - a.lessons);
  else list = list.slice().sort((a, b) => b.rating - a.rating);

  if(!list.length) return '<div class="card press center" style="padding:26px"><p class="small muted" style="margin:0">مفيش كورس بالاسم ده. جرّب كلمة تانية.</p></div>';

  return list.map(c => courseCard(c)).join('');
};

V.courses = function(){
  return '<div class="screen tight">' +
    pageHead('ic-doc.png', 'الكورسات', DB.courses.length + ' كورس متاح دلوقتي') +
    '<div class="search">' + icon('search', 18) +
      '<input type="search" placeholder="ابحث عن كورس أو محاضر" data-search value="' + (S.search || '') + '" aria-label="بحث">' +
    '</div>' +
    '<div class="chips" style="margin-top:12px">' +
      FILTERS.map(s =>
        '<button class="chip' + (S.filter === s ? ' on' : '') + '" data-act="filter" data-v="' + s + '">' + s + '</button>'
      ).join('') +
    '</div>' +
    '<div class="inline" style="justify-content:space-between;margin:4px 0 10px">' +
      '<span class="tiny">' + DB.courses.length + ' كورس متاح</span>' +
      '<span class="inline" style="gap:6px;color:var(--ink-3)">' + icon('filter', 14) +
        '<button class="chip' + (S.sort === 'rating' ? ' on' : '') + '" style="height:28px;font-size:10.5px" data-act="sort" data-v="rating">الأعلى تقييماً</button>' +
        '<button class="chip' + (S.sort === 'price' ? ' on' : '') + '" style="height:28px;font-size:10.5px" data-act="sort" data-v="price">الأقل سعراً</button>' +
      '</span>' +
    '</div>' +
    '<div id="course-list">' + V.courseList() + '</div>' +
  '</div>';
};

/* ---------- صفحة الكورس ---------- */
function starSvg(){
  return '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.7l5.4-.8z"/></svg>';
}
function starsHtml(r){
  const pct = Math.max(0, Math.min(100, (r / 5) * 100));
  let row = '';
  for(let i = 0; i < 5; i++) row += starSvg();
  return '<span class="stars"><span class="stars-bg">' + row + '</span>' +
    '<span class="stars-fg" style="width:' + pct.toFixed(1) + '%">' + row + '</span></span>';
}
function chapName(i){
  const N = ['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
  return 'الفصل ' + (N[i] || (i + 1));
}
V.course = function(args){
  const c = courseById(args[0]) || DB.courses[0];
  const en = isEnrolled(c);
  const prog = courseProgress(c);
  const tab = Math.min(2, Math.max(0, S.ctab || 0));
  const myRate = (S.crate || {})[c.id] || 0;
  const REVIEWS = [
    ['منى ع.', 5, 'شرح مرتب جدًا والمسائل اللي في المرفقات هي اللي جابتلي الدرجة في الامتحان.'],
    ['محمود س.', 5, 'أحسن حاجة إن كل فصل ليه ملخص PDF — راجعته قبل الامتحان في يوم.'],
    ['سارة ح.', 4, 'المحتوى ممتاز، بس كنت عايزة فيديوهات أقصر شوية في الفصل التاني.']
  ];
  const ratePane =
    '<div class="crate">' +
      '<div class="crate-top">' +
        '<b class="crate-n num" dir="ltr">' + c.rating + '</b>' +
        '<div class="crate-starsview">' + starsHtml(c.rating) + '</div>' +
        '<span class="tiny crate-votes"><span class="num">' + c.votes + '</span> تقييم</span>' +
      '</div>' +
      '<div class="crate-mine">' +
        '<b class="crate-mine-t">قيّم الكورس</b>' +
        '<div class="crate-stars">' + [1,2,3,4,5].map(i =>
          '<button class="cstar' + (myRate >= i ? ' on' : '') + '" data-act="courseRate" data-v="' + c.id + ':' + i + '" aria-label="' + i + ' نجوم">' + starSvg() + '</button>').join('') + '</div>' +
        '<span class="crate-note tiny" id="crate-note">' + (myRate ? 'شكراً — سجّلنا تقييمك ' + myRate + ' من ٥' : 'اضغط على النجوم') + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="rv-list">' + REVIEWS.map(r =>
      '<div class="rv">' +
        '<div class="rv-h"><b>' + r[0] + '</b>' +
          '<span class="rv-stars">' + [1,2,3,4,5].map(i => '<span class="' + (i <= r[1] ? 'on' : '') + '">' + starSvg() + '</span>').join('') + '</span>' +
        '</div>' +
        '<p>' + r[2] + '</p>' +
      '</div>').join('') + '</div>';

  const totalDone = c.chapters.reduce((a, ch) => a + ch.lessons.filter(l => l.done || isDone(c.id, l.n)).length, 0);

  /* تاب المحتوى: فصول تفتح وتقفل */
  const contentPane = c.chapters.map((ch, ci) => {
    const chDone = ch.lessons.filter(l => l.done || isDone(c.id, l.n)).length;
    return '<div class="chap" data-chap="' + c.id + ':' + ci + '">' +
      '<button class="chap-head" data-act="chapTog" data-v="' + c.id + ':' + ci + '">' +
        '<span class="chap-n">' + (ci + 1) + '</span>' +
        '<span class="grow"><b>' + chapName(ci) + '</b>' +
          '<span class="tiny">' + ch.title + ' · ' + ch.lessons.length + ' دروس</span></span>' +
        '<span class="chap-chev">' + icon('chevDown', 15) + '</span>' +
      '</button>' +
      '<div class="chap-body"><div class="chap-inner">' +
        ch.lessons.map(l => {
          const dn = l.done || isDone(c.id, l.n);
          const locked = !en;
          const wp = (!dn && !locked && l.watched) ? Math.max(3, Math.min(96, l.watched)) : 0;
          return '<div class="lesson' + (dn ? ' done' : '') + (locked ? ' locked' : '') + (wp ? ' has-prog' : '') + '" ' +
            (locked ? 'data-act="pay" data-v="' + c.id + '"' : 'data-go="lesson/' + c.id + '/' + l.n + '"') + '>' +
            '<span class="n">' + (dn ? icon('check', 13) : locked ? icon('lock', 12) : l.n) + '</span>' +
            '<span class="grow"><b>' + l.title + '</b><span class="tiny">' + l.dur + (dn ? ' · مكتمل' : wp ? ' · شفت <span class="num">' + wp + '%</span>' : '') + '</span></span>' +
            '<span style="color:var(--ink-3)">' + (locked ? '' : icon('play', 15)) + '</span>' +
            (wp ? '<span class="lprog"><i style="width:' + wp + '%"></i></span>' : '') +
          '</div>';
        }).join('') +
        (chDone === ch.lessons.length ? '<div class="chap-done">' + icon('check', 12) + ' خلصت الفصل ده</div>' : '') +
      '</div></div>' +
    '</div>';
  }).join('') +
  (!en ? '<div class="locked-note">' + icon('lock', 14) + ' الفصول مقفولة لحد ما تشترك في الكورس</div>' : '');

  /* تاب عن الكورس */
  const aboutPane =
    '<div class="about-card"><p class="small" style="margin:0;line-height:1.9">' + c.about + '</p></div>' +
    '<div class="info-list">' +
      [['play', 'عدد الدروس', c.lessons + ' درس'],
       ['clock', 'مدة الكورس', c.hours + ' ساعة'],
       ['layers', 'المستوى', c.level],
       ['award', 'شهادة إتمام', 'معتمدة'],
       ['doc', 'مذكرات', 'PDF مع كل فصل'],
       ['user', 'المدرّس', c.teacher]].map(r =>
        '<div class="info-row"><span class="info-ic">' + icon(r[0], 15) + '</span>' +
          '<span class="grow">' + r[1] + '</span><b>' + r[2] + '</b></div>').join('') +
    '</div>';

  const enrollCard = en
    ? '<div class="card sub-block">' +
        '<div class="inline" style="justify-content:space-between;align-items:center">' +
          '<span class="badge ok">' + icon('check', 12) + ' أنت مشترك</span>' +
          '<span class="sub-prog"><span class="num" dir="ltr">' + prog + '%</span><span class="tiny">تقدّمك</span></span>' +
        '</div>' +
        '<div class="bar thin" style="margin-top:11px"><i style="width:' + prog + '%"></i></div>' +
        '<div class="sub-foot"><span class="tiny">' + totalDone + ' من ' + c.lessons + ' درس مكتمل</span></div>' +
      '</div>'
    : (isFreeCourse(c)
      ? '<div class="card gloss" style="padding:14px"><div class="inline" style="justify-content:space-between;align-items:flex-end">' +
          '<div><span class="tiny">سعر الكورس كامل</span><div class="price-line" style="margin-top:2px"><span style="font-size:20px;font-weight:700;letter-spacing:-.5px">مجاني</span></div></div>' +
          '<button class="btn is-free" data-act="enrollFree" data-v="' + c.id + '">مجاني</button></div></div>'
      : '<div class="card gloss" style="padding:14px"><div class="inline" style="justify-content:space-between;align-items:flex-end">' +
          '<div><span class="tiny">سعر الكورس كامل</span><div class="price-line" style="margin-top:2px"><span style="font-size:20px;font-weight:700;letter-spacing:-.5px">' + money(c.price) + '</span>' +
          '<span class="old">' + c.old + ' ج.م</span></div></div>' +
          '<button class="btn" style="background:rgba(255,255,255,.94);color:#0a3f7d;box-shadow:0 8px 18px -10px rgba(0,0,0,.55)" data-act="pay" data-v="' + c.id + '">اشترك في الكورس</button></div></div>');

  return '<div class="screen tight">' +
    '<div class="cover ccover' + (c.cov ? ' has-cov' : '') + '">' + (c.cov ? '<img class="ccov-img" src="' + c.cov + '" alt="">' : art(c.art)) + '</div>' +

    '<div class="card cinfo">' +
      '<div class="cinfo-h"><h1 class="cinfo-t">' + c.subject + '</h1>' +
        '<span class="cinfo-lvl">' + c.stage + '</span></div>' +
      '<div class="cteach"><span class="ava xs photo cteach-ava">' + tface((DB.teachers || []).filter(x => x.id === c.tid)[0] || {}) + '</span><span>' + c.teacher + '</span>' + vbadge() + '</div>' +
      '<div class="rate-row">' + starsHtml(c.rating) +
        '<span class="rate-n num" dir="ltr">' + c.rating + '</span>' +
        '<span class="rate-more"><span class="num">' + c.votes + '</span>' + icon('chev', 13) + '</span>' +
      '</div>' +
    '</div>' +

    '<div class="ctabs three" role="tablist">' +
      '<span class="ctab-ink' + (tab === 1 ? ' i1' : tab === 2 ? ' i2' : '') + '"></span>' +
      '<button class="ctab' + (tab === 0 ? ' on' : '') + '" role="tab" data-act="courseTab" data-v="0">المحتوى</button>' +
      '<button class="ctab' + (tab === 1 ? ' on' : '') + '" role="tab" data-act="courseTab" data-v="1">عن الكورس</button>' +
      '<button class="ctab' + (tab === 2 ? ' on' : '') + '" role="tab" data-act="courseTab" data-v="2">تقييم</button>' +
    '</div>' +

    '<div class="cpanes" id="cpanes"><div class="ctrack' + (tab === 1 ? ' p1' : tab === 2 ? ' p2' : '') + '" id="ctrack">' +
      '<div class="cpane" id="cpane-0">' +
        '<div class="ctab-head"><span class="tiny">' + c.chapters.length + ' فصول · ' + c.lessons + ' درس</span>' +
          (en ? '<span class="tiny"><span class="num" dir="ltr">' + totalDone + ' / ' + c.lessons + '</span> مكتمل</span>' : '') +
        '</div>' + contentPane +
        '<div class="course-end">' + enrollCard + '</div>' +
      '</div>' +
      '<div class="cpane" id="cpane-1">' + aboutPane + '</div>' +
      '<div class="cpane" id="cpane-2">' + ratePane + '</div>' +
    '</div></div>' +

  '</div>';
};
