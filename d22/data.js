/* بيانات المنصة — محتوى تجريبي واقعي (تصميم فقط) */
window.D = {
  student: {
    name: "أحمد مصطفى",
    short: "أحمد",
    grade: "الثالث الثانوي — علمي علوم",
    code: "طالب رقم 2026-1184",
    progress: 68,
    hours: 42.5,
    lessons: 118,
    points: 640,
    streak: 12,
    wallet: 1250
  },

  courses: [
    {
      id: "phy",
      title: "الفيزياء — الصف الثالث الثانوي",
      short: "الفيزياء",
      teacher: "أ. محمود الشافعي",
      teacherId: "t1",
      tag: "ثانوي",
      glyph: "ف",
      price: 480,
      was: 560,
      lessons: 46,
      hours: 32,
      rating: 4.9,
      students: 3120,
      progress: 62,
      enrolled: true,
      mesh: "radial-gradient(90% 120% at 18% 0%,rgba(155,107,255,.95),transparent 62%),radial-gradient(80% 120% at 92% 40%,rgba(91,108,255,.75),transparent 60%),linear-gradient(160deg,#241a52,#0d0a2a)",
      chapters: [
        { t: "الحركة الدورانية", n: 9, done: true },
        { t: "الكهربية التيارية", n: 11, done: true, play: true },
        { t: "الفيزياء الحديثة", n: 8, locked: true },
        { t: "الموجات الكهرومغناطيسية", n: 7, locked: true },
        { t: "الفيزياء النووية", n: 6, locked: true }
      ]
    },
    {
      id: "chem",
      title: "الكيمياء — الصف الثالث الثانوي",
      short: "الكيمياء",
      teacher: "د. منى السيد",
      teacherId: "t2",
      tag: "ثانوي",
      glyph: "ك",
      price: 420,
      was: 500,
      lessons: 38,
      hours: 27,
      rating: 4.8,
      students: 2870,
      progress: 41,
      enrolled: true,
      mesh: "radial-gradient(90% 120% at 80% 0%,rgba(244,94,192,.85),transparent 60%),radial-gradient(80% 120% at 10% 60%,rgba(155,107,255,.8),transparent 62%),linear-gradient(160deg,#2b1547,#0e0a26)",
      chapters: [
        { t: "الكيمياء العضوية", n: 12, done: true },
        { t: "الاتزان الكيميائي", n: 9, done: true, play: true },
        { t: "الكيمياء الكهربية", n: 8, locked: true },
        { t: "العناصر الانتقالية", n: 6, locked: true },
        { t: "الكيمياء التحليلية", n: 5, locked: true }
      ]
    },
    {
      id: "bio",
      title: "الأحياء — الصف الثالث الثانوي",
      short: "الأحياء",
      teacher: "د. سارة عبد الرحمن",
      teacherId: "t3",
      tag: "ثانوي",
      glyph: "أ",
      price: 390,
      was: 460,
      lessons: 34,
      hours: 24,
      rating: 4.8,
      students: 2410,
      progress: 0,
      enrolled: false,
      mesh: "radial-gradient(90% 120% at 30% 0%,rgba(244,94,192,.8),transparent 58%),radial-gradient(80% 120% at 95% 70%,rgba(91,108,255,.7),transparent 62%),linear-gradient(160deg,#2a1440,#0c0926)",
      chapters: [
        { t: "الجهاز العصبي", n: 10, locked: true },
        { t: "التكاثر", n: 8, locked: true },
        { t: "الوراثة", n: 9, locked: true },
        { t: "المناعة", n: 7, locked: true }
      ]
    },
    {
      id: "py",
      title: "برمجة Python من الصفر",
      short: "Python",
      teacher: "م. يوسف عادل",
      teacherId: "t4",
      tag: "برمجة",
      glyph: "P",
      price: 650,
      was: 780,
      lessons: 52,
      hours: 40,
      rating: 4.9,
      students: 1980,
      progress: 15,
      enrolled: true,
      mesh: "radial-gradient(90% 120% at 20% 10%,rgba(91,108,255,.9),transparent 60%),radial-gradient(80% 120% at 90% 60%,rgba(155,107,255,.75),transparent 62%),linear-gradient(160deg,#141a4e,#090a24)",
      chapters: [
        { t: "الأساسيات والمتغيرات", n: 10, done: true },
        { t: "الدوال والوحدات", n: 9, play: true },
        { t: "المصفوفات والقوائم", n: 11, locked: true },
        { t: "البرمجة الكائنية OOP", n: 12, locked: true },
        { t: "المشروع النهائي", n: 10, locked: true }
      ]
    }
  ],

  teachers: [
    { id: "t1", name: "أ. محمود الشافعي", subject: "الفيزياء", grade: "الثالث الثانوي", rating: 4.9, students: 3120, courses: 4, initials: "م.ش", mesh: "linear-gradient(150deg,#8B5CF6,#4F46E5)", bio: "مدرس فيزياء بخبرة 14 سنة، صاحب طريقة «الرسم قبل المعادلة» في شرح الحركة الدورانية." },
    { id: "t2", name: "د. منى السيد", subject: "الكيمياء", grade: "الثالث الثانوي", rating: 4.8, students: 2870, courses: 3, initials: "م.س", mesh: "linear-gradient(150deg,#F45EC0,#8B5CF6)", bio: "دكتوراه في الكيمياء العضوية، تشرح التفاعلات بالمعمل المصوّر خطوة بخطوة." },
    { id: "t3", name: "د. سارة عبد الرحمن", subject: "الأحياء", grade: "الثالث الثانوي", rating: 4.8, students: 2410, courses: 2, initials: "س.ع", mesh: "linear-gradient(150deg,#FF8AD4,#5B6CFF)", bio: "أستاذ مساعد بكلية العلوم، متخصصة في الوراثة والمناعة." },
    { id: "t4", name: "م. يوسف عادل", subject: "برمجة Python", grade: "كل الصفوف", rating: 4.9, students: 1980, courses: 5, initials: "ي.ع", mesh: "linear-gradient(150deg,#5B6CFF,#9B6BFF)", bio: "مهندس برمجيات، يبني مع الطلاب مشروعًا حقيقيًا من أول أسبوع." },
    { id: "t5", name: "أ. كريم فؤاد", subject: "الرياضيات", grade: "الثالث الثانوي", rating: 4.7, students: 1740, courses: 3, initials: "ك.ف", mesh: "linear-gradient(150deg,#B18CFF,#F45EC0)", bio: "التفاضل والتكامل بمنطق واحد بدل عشر قواعد محفوظة." }
  ],

  packages: [
    {
      id: "p-term",
      title: "باقة الثانوية الشاملة",
      sub: "فيزياء + كيمياء + أحياء — الترم الثاني",
      price: 950, was: 1290,
      best: true,
      badge: "الأكثر توفيرًا",
      items: ["3 كورسات كاملة (128 درس)", "بنك أسئلة إلكتروني + حلول مصوّرة", "متابعة أسبوعية مع مساعد خطوة", "شهادة إتمام معتمدة"]
    },
    {
      id: "p-code",
      title: "باقة البرمجة",
      sub: "Python + مشروع تطبيقي",
      price: 720, was: 900,
      items: ["كورس Python كامل", "مشروع نهائي بمراجعة فردية", "ملفات الأكواد والمذكرات", "شهادة معتمدة"]
    },
    {
      id: "p-year",
      title: "الباقة السنوية",
      sub: "كل الكورسات — سنة كاملة",
      price: 1890, was: 2600,
      items: ["كل كورسات المنصة", "مدرسين جدد كل شهر", "المتجر بخصم 25%", "دعم فني وأكاديمي مباشر"]
    }
  ],

  store: [
    { id: "s1", name: "مذكرة الفيزياء — الخلاصة المصوّرة", price: 120, glyph: "ف", mesh: "linear-gradient(150deg,rgba(155,107,255,.6),rgba(91,108,255,.35))" },
    { id: "s2", name: "كتاب الكيمياء العضوية", price: 180, glyph: "ك", mesh: "linear-gradient(150deg,rgba(244,94,192,.6),rgba(155,107,255,.35))" },
    { id: "s3", name: "بنك أسئلة الأحياء — 1200 سؤال", price: 95, glyph: "أ", mesh: "linear-gradient(150deg,rgba(255,138,212,.55),rgba(91,108,255,.4))" },
    { id: "s4", name: "ملخص Python في 40 صفحة", price: 140, glyph: "P", mesh: "linear-gradient(150deg,rgba(91,108,255,.6),rgba(155,107,255,.4))" }
  ],

  notifications: [
    { id: "n1", title: "الدرس الجديد نزل", body: "«العزم والقصور الذاتي» — الفصل الثاني من الفيزياء، متاح الآن.", time: "قبل 20 دقيقة", unread: true, kind: "video" },
    { id: "n2", title: "تذكير بالواجب", body: "كويز الكيمياء العضوية مستني حلّك، آخر ميعاد الأحد 11 مساءً.", time: "قبل 3 ساعات", unread: true, kind: "quiz" },
    { id: "n3", title: "خصم على باقة الترم", body: "باقة الثانوية الشاملة بـ 950 ج.م بدل 1290 — العرض ينتهي الخميس.", time: "أمس", unread: false, kind: "offer" },
    { id: "n4", title: "شهادة جاهزة", body: "مبروك، خلصت 62% من الفيزياء. شهادة التقدم متاحة في حسابك.", time: "قبل يومين", unread: false, kind: "cert" },
    { id: "n5", title: "رد الدعم الفني", body: "تم حل مشكلة تشغيل الفيديو على iOS، جرب تاني وطمّنا.", time: "قبل 3 أيام", unread: false, kind: "support" }
  ],

  week: [
    { d: "س", v: 40 }, { d: "ح", v: 72 }, { d: "ن", v: 28 }, { d: "ث", v: 88 },
    { d: "ر", v: 54 }, { d: "خ", v: 96, on: true }, { d: "ج", v: 34 }
  ],

  lesson: {
    course: "الفيزياء",
    title: "العزم والقصور الذاتي",
    chapter: "الفصل 2 · الحركة الدورانية",
    index: "الدرس 7 من 11",
    next: "اتزان الأجسام الجاسئة",
    notes: [
      { t: "04:12", p: "العزم = القوة × ذراع القوة، لازم المسافة عمودية على القوة." },
      { t: "12:38", p: "القصور الذاتي بيعتمد على توزيع الكتلة مش الكتلة بس — مثال الأسطوانة المجوّفة." },
      { t: "21:05", p: "مسألة السلم: خد نقطة التلامس مع الأرض هي محور العزم عشان تلغي قوة الاحتكاك." }
    ],
    files: [
      { n: "مذكرة الدرس — PDF", s: "2.4 ميجا · 8 صفحات" },
      { n: "مسائل العزم محلولة", s: "1.1 ميجا · 12 مسألة" }
    ]
  },

  quiz: {
    q: "جسم يدور حول محور ثابت، لو ضاعفنا ذراع القوة مع تثبيت القوة، العزم هيبقى:",
    opts: ["نفس القيمة", "الضعف", "الربع", "أقل شوية"],
    right: 1,
    explain: "العزم = القوة × ذراع القوة، فلو الذراع اتضاعف والقوة ثابتة، العزم يتضاعف."
  },

  admin: {
    kpis: [
      { l: "طلاب نشطين", v: "4,812", d: "+12%", w: "هذا الشهر" },
      { l: "إيرادات ديسمبر", v: "386,400", d: "+8.4%", w: "عن نوفمبر" },
      { l: "معدل إكمال الدروس", v: "74%", d: "+3%", w: "هذا الشهر" },
      { l: "اشتراكات جديدة", v: "1,204", d: "+156", w: "هذا الشهر" }
    ],
    chart: [
      { d: "1", v: 46 }, { d: "5", v: 62 }, { d: "10", v: 55 }, { d: "15", v: 78 },
      { d: "20", v: 91 }, { d: "25", v: 84 }, { d: "30", v: 100 }
    ],
    rows: [
      { n: "مريم حسانين", c: "الفيزياء", p: "92%", s: "نشط" },
      { n: "عمر الجندي", c: "Python", p: "78%", s: "نشط" },
      { n: "نور الشريف", c: "الكيمياء", p: "64%", s: "متأخر" },
      { n: "يوسف رمضان", c: "الأحياء", p: "41%", s: "جديد" }
    ]
  }
};
