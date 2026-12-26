/* ============================================================
   الخطوة أكاديمي — d26 · بيانات النموذج
   بيانات عرض واقعية. لا يوجد باك اند ولا دفع حقيقي.
   ============================================================ */
window.D26 = {
  academy: {
    name: "الخطوة أكاديمي",
    latin: "AL-KHOTWA ACADEMY",
    tagline: "كل خطوة بتبني مستقبلك",
    line: "منصة تعليمية",
    version: "2.4.1"
  },

  student: {
    name: "أحمد مصطفى",
    first: "أحمد",
    initial: "أ",
    stage: "الثالث الثانوي",
    track: "علمي علوم",
    phone: "0100 123 4567",
    email: "ahmed.mostafa@gmail.com",
    joined: "سبتمبر 2026"
  },

  overview: {
    progress: 68,
    hours: 42.5,
    lessonsDone: 112,
    lessonsTotal: 164,
    streak: 17,
    points: 1240,
    pointsThisWeek: 85,
    rank: 37,
    rankTotal: 2140,
    avgScore: 86,
    weekHours: 6.5,
    weekDelta: 18,
    subscriptionUntil: "30 يونيو 2027"
  },

  /* نشاط الأسبوع — نسب ارتفاع الأعمدة */
  week: [
    { d: "س", v: 42 },
    { d: "ح", v: 64 },
    { d: "ن", v: 28 },
    { d: "ث", v: 76 },
    { d: "ر", v: 54 },
    { d: "خ", v: 88 },
    { d: "ج", v: 36 }
  ],

  /* خط صغير للكروت الإحصائية */
  sparks: {
    score: [62, 66, 64, 71, 74, 79, 82, 86],
    hours: [3, 4.2, 3.6, 5.1, 4.8, 6.2, 5.6, 6.5]
  },

  teachers: [
    {
      id: "t1", name: "أ. كريم عبد الله", initial: "ك", subject: "الفيزياء",
      title: "مدرس فيزياء — المرحلة الثانوية", years: 14, rating: 4.9,
      students: 2360, courses: 1, verified: true, tint: "graphite",
      bio: "14 سنة في تدريس الفيزياء للثانوية العامة، وصاحب أعلى نسب تحسّن في نتائج الطلاب خلال آخر 3 سنوات. الشرح مبني على المسائل قبل القواعد."
    },
    {
      id: "t2", name: "د. هبة مصطفى", initial: "ه", subject: "الكيمياء",
      title: "مدرس كيمياء عضوية", years: 8, rating: 4.6,
      students: 940, courses: 1, verified: true, tint: "clay",
      bio: "ماجستير كيمياء عضوية، متخصصة في تبسيط المعادلات والتفاعلات بالرسوم الذهنية والمراجعات المكثفة."
    },
    {
      id: "t3", name: "د. ياسمين فؤاد", initial: "ي", subject: "الأحياء",
      title: "مدرس أحياء — الثالث الثانوي", years: 11, rating: 4.8,
      students: 1580, courses: 1, verified: true, tint: "steel",
      bio: "دكتوراه في علم الأحياء الخلوي، بتشرح المنهج على شكل أنظمة متصلة بدل حفظ منفصل، وبتعتمد على الرسوم والجداول المقارنة."
    },
    {
      id: "t4", name: "م. أحمد فتحي", initial: "أ", subject: "البرمجة",
      title: "مهندس برمجيات أول", years: 9, rating: 4.7,
      students: 1120, courses: 1, verified: true, tint: "ink",
      bio: "بكالوريوس حاسبات ومعلومات، خبرة 9 سنين في تطوير الويب. بدرّس البرمجة من الصفر بمشاريع عملية تُبنى خلال الكورس."
    },
    {
      id: "t5", name: "أ. محمود عز", initial: "م", subject: "الرياضيات",
      title: "مدرس تفاضل وتكامل", years: 12, rating: 4.7,
      students: 1740, courses: 2, verified: false, tint: "graphite",
      bio: "12 سنة في تدريس الرياضيات للثانوية العامة، متخصص في حل المسائل بخطوات ثابتة وتدريبات على امتحانات السنوات السابقة."
    }
  ],

  courses: [
    {
      id: "c1", title: "الفيزياء الحديثة", stage: "الثالث الثانوي", teacher: "t1",
      subject: "فيزياء", tag: "الأكثر مبيعًا", price: 240, oldPrice: 300,
      lessons: 28, hours: 16, rating: 4.9, ratings: 441, students: 2360,
      enrolled: true, progress: 62, nextLesson: "الدرس 14 · ظاهرة كومبتون",
      cover: "فيزياء", tint: "graphite",
      desc: "منهج الفيزياء الحديثة كامل بالشرح والمسائل المحلولة وأسئلة الامتحانات السابقة، مع مراجعة نهائية مركزة قبل الامتحان.",
      chapters: [
        { t: "الكهرباء التيارية", lessons: [
          { t: "التيار الكهربي وقانون أوم", d: "20:10", done: true },
          { t: "توصيل المقاومات", d: "18:25", done: true },
          { t: "مسائل محلولة على الدوائر", d: "24:00", done: true }
        ]},
        { t: "الفيزياء الحديثة", lessons: [
          { t: "الكوانتم والإشعاع", d: "21:15", done: true },
          { t: "ظاهرة كومبتون", d: "18:24", done: false, current: true },
          { t: "الموجات المادية", d: "16:50", done: false }
        ]},
        { t: "المراجعة النهائية", lessons: [
          { t: "مراجعة الفصل الأول", d: "26:30", done: false },
          { t: "امتحانات سابقة", d: "23:45", done: false }
        ]},
        { t: "الامتحان الشامل", lessons: [
          { t: "نموذج امتحان كامل", d: "31:20", done: false },
          { t: "حل النموذج خطوة بخطوة", d: "28:15", done: false }
        ]}
      ]
    },
    {
      id: "c2", title: "الكيمياء العضوية", stage: "الثالث الثانوي", teacher: "t2",
      subject: "كيمياء", tag: "", price: 240, oldPrice: 0,
      lessons: 22, hours: 12, rating: 4.6, ratings: 156, students: 940,
      enrolled: true, progress: 41, nextLesson: "الدرس 9 · الكحولات والإيثرات",
      cover: "كيمياء", tint: "clay",
      desc: "الكيمياء العضوية بالرسوم الذهنية: المركبات الهيدروكربونية، الكحولات، والأحماض — مع تدريبات على أسئلة الوزارة.",
      chapters: [
        { t: "المركبات الهيدروكربونية", lessons: [
          { t: "الألكانات", d: "16:20", done: true },
          { t: "الألكينات والألكاينات", d: "18:00", done: true }
        ]},
        { t: "الكحولات والإيثرات", lessons: [
          { t: "الخواص والتفاعلات", d: "19:10", done: false, current: true }
        ]},
        { t: "الأحماض والاسترات", lessons: [
          { t: "تفاعلات الأحماض", d: "17:25", done: false },
          { t: "مراجعة شاملة", d: "20:40", done: false }
        ]}
      ]
    },
    {
      id: "c3", title: "الأحياء — الخلية والوراثة", stage: "الثالث الثانوي", teacher: "t3",
      subject: "أحياء", tag: "جديد", price: 220, oldPrice: 0,
      lessons: 18, hours: 10, rating: 4.8, ratings: 312, students: 1580,
      enrolled: false, progress: 0, nextLesson: "",
      cover: "أحياء", tint: "steel",
      desc: "الخلية من الداخل، الانقسام الخلوي، وأساسيات الوراثة — بشرح بصري وجداول مقارنة تثبّت المعلومة قبل الامتحان.",
      chapters: [
        { t: "تركيب الخلية", lessons: [
          { t: "الغشاء البلازمي", d: "13:05", done: false },
          { t: "العضيات ووظائفها", d: "16:40", done: false }
        ]},
        { t: "الانقسام الخلوي", lessons: [
          { t: "الميتوزي", d: "18:15", done: false },
          { t: "الميوزي", d: "17:30", done: false }
        ]},
        { t: "أساسيات الوراثة", lessons: [
          { t: "قوانين مندل", d: "20:10", done: false },
          { t: "الوراثة الجزيئية", d: "19:45", done: false }
        ]}
      ]
    },
    {
      id: "c4", title: "البرمجة بلغة Python", stage: "مشروع كامل", teacher: "t4",
      subject: "برمجة", tag: "", price: 320, oldPrice: 0,
      lessons: 32, hours: 18, rating: 4.7, ratings: 198, students: 1120,
      enrolled: true, progress: 24, nextLesson: "الدرس 8 · الحلقات for و while",
      cover: "Python", tint: "ink",
      desc: "من أول سطر كود لمشروع كامل: المتغيرات، الشروط، الحلقات، الدوال، والتعامل مع الملفات — وينتهي بمشروع إدارة مهام.",
      chapters: [
        { t: "البداية مع Python", lessons: [
          { t: "تنصيب بيئة العمل", d: "12:00", done: true },
          { t: "المتغيرات وأنواع البيانات", d: "17:20", done: true },
          { t: "العمليات والمدخلات", d: "14:35", done: true }
        ]},
        { t: "التحكم في مسار البرنامج", lessons: [
          { t: "الشروط if / else", d: "15:10", done: false, current: true },
          { t: "الحلقات for و while", d: "19:40", done: false }
        ]},
        { t: "الدوال والهياكل", lessons: [
          { t: "الدوال والمعاملات", d: "16:25", done: false },
          { t: "القوائم والقواميس", d: "18:05", done: false }
        ]},
        { t: "مشروع تطبيقي", lessons: [
          { t: "برنامج إدارة مهام", d: "22:15", done: false }
        ]}
      ]
    },
    {
      id: "c5", title: "التفاضل والتكامل", stage: "الثالث الثانوي", teacher: "t5",
      subject: "رياضيات", tag: "", price: 260, oldPrice: 0,
      lessons: 24, hours: 14, rating: 4.7, ratings: 287, students: 1740,
      enrolled: false, progress: 0, nextLesson: "",
      cover: "رياضيات", tint: "graphite",
      desc: "التفاضل والتكامل بخطوات ثابتة: النهايات، الاشتقاق، التطبيقات الهندسية، والتكامل — مع تدريب على امتحانات السنوات السابقة.",
      chapters: [
        { t: "النهايات والاتصال", lessons: [
          { t: "مفهوم النهاية", d: "17:10", done: false },
          { t: "الاتصال عند نقطة", d: "15:35", done: false }
        ]},
        { t: "الاشتقاق", lessons: [
          { t: "قواعد الاشتقاق", d: "19:20", done: false },
          { t: "تطبيقات هندسية", d: "21:00", done: false }
        ]},
        { t: "التكامل", lessons: [
          { t: "التكامل غير المحدود", d: "18:45", done: false },
          { t: "المساحات والحجوم", d: "22:30", done: false }
        ]}
      ]
    },
    {
      id: "c6", title: "اللغة الإنجليزية — قواعد وقطع", stage: "الثالث الثانوي", teacher: "t5",
      subject: "إنجليزي", tag: "", price: 200, oldPrice: 240,
      lessons: 20, hours: 11, rating: 4.5, ratings: 163, students: 1240,
      enrolled: false, progress: 0, nextLesson: "",
      cover: "English", tint: "steel",
      desc: "قواعد اللغة الإنجليزية كاملة مع قطع Comprehension وتدريبات على نمط الامتحان، ومراجعة الكلمات المتكررة كل عام.",
      chapters: [
        { t: "الأزمنة", lessons: [
          { t: "المضارع البسيط والمستمر", d: "14:20", done: false },
          { t: "الماضي التام", d: "16:05", done: false }
        ]},
        { t: "القطع والترجمة", lessons: [
          { t: "قطع Comprehension", d: "18:30", done: false },
          { t: "تدريب ترجمة", d: "15:10", done: false }
        ]}
      ]
    }
  ],

  packages: [
    {
      id: "p1", name: "باقة علمي علوم", sub: "فيزياء + كيمياء + أحياء",
      price: 620, oldPrice: 700, save: 80, courses: 3, lessons: 68, hours: 38,
      featured: true, badge: "الأكثر اختيارًا",
      features: ["3 كورسات كاملة", "68 درس فيديو", "بنوك أسئلة واختبارات", "مراجعة نهائية مباشرة", "متابعة تقدم شهرية"]
    },
    {
      id: "p2", name: "باقة الترم الكامل", sub: "كل كورسات الثالث الثانوي",
      price: 1150, oldPrice: 1480, save: 330, courses: 6, lessons: 144, hours: 81,
      featured: false, badge: "",
      features: ["6 كورسات كاملة", "144 درس فيديو", "كل الملفات والمذكرات", "حصص مراجعة مباشرة", "أولوية في الدعم"]
    },
    {
      id: "p3", name: "باقة البرمجة", sub: "Python + مشروع كامل",
      price: 480, oldPrice: 620, save: 140, courses: 2, lessons: 44, hours: 26,
      featured: false, badge: "",
      features: ["كورس Python كامل", "مشروع تطبيقي مراجَع", "أكواد وملفات جاهزة", "شهادة إتمام", "دعم فني للبيئة"]
    }
  ],

  notifications: [
    { id: "n1", type: "live", title: "مراجعة مباشرة النهاردة 6 م", body: "أ. كريم عبد الله — الفيزياء الحديثة، الفصل الثالث. الحصة متاحة لمشتركي الباقة.", time: "قبل 20 دقيقة", unread: true },
    { id: "n2", type: "quiz", title: "نتيجة اختبار الكيمياء: 8 / 10", body: "أعلى من متوسطك بـ 6%. راجع السؤالين 4 و7 لتحسين الدرجة.", time: "قبل ساعتين", unread: true },
    { id: "n3", type: "points", title: "+5 نقاط خطوات", body: "أكملت اختبار الفيزياء بنسبة 90% أو أكثر. رصيدك الآن 1,240 نقطة.", time: "قبل 4 ساعات", unread: true },
    { id: "n4", type: "file", title: "ملف جديد: بنك أسئلة الأحياء", body: "د. ياسمين فؤاد أضافت 120 سؤالًا على الفصل الأول بصيغة PDF.", time: "أمس 9:15 م", unread: false },
    { id: "n5", type: "pay", title: "تم تجديد اشتراكك", body: "باقة علمي علوم نشطة حتى 30 يونيو 2027. الفاتورة متاحة في المكتبة.", time: "أمس 2:40 م", unread: false },
    { id: "n6", type: "system", title: "تحديث المنصة 2.4.1", body: "تحسين سرعة تشغيل الفيديو على الشبكات الضعيفة، وإصلاح مشكلة حفظ الملاحظات.", time: "الجمعة 11:00 ص", unread: false }
  ],

  files: [
    { id: "f1", name: "ملخص الفيزياء الحديثة — الفصل الثالث.pdf", type: "PDF", size: "4.2 MB", course: "الفيزياء الحديثة", date: "24 ديسمبر" },
    { id: "f2", name: "بنك أسئلة الكيمياء العضوية.pdf", type: "PDF", size: "2.8 MB", course: "الكيمياء العضوية", date: "22 ديسمبر" },
    { id: "f3", name: "خريطة ذهنية — تركيب الخلية.png", type: "PNG", size: "1.1 MB", course: "الأحياء", date: "20 ديسمبر" },
    { id: "f4", name: "أكواد الدرس 12 — الحلقات.py", type: "PY", size: "12 KB", course: "البرمجة بلغة Python", date: "18 ديسمبر" },
    { id: "f5", name: "ورقة مراجعة التفاضل.pdf", type: "PDF", size: "1.6 MB", course: "التفاضل والتكامل", date: "16 ديسمبر" },
    { id: "f6", name: "إجابات نموذج الامتحان الشامل.pdf", type: "PDF", size: "3.4 MB", course: "الفيزياء الحديثة", date: "14 ديسمبر" }
  ],

  sessions: [
    { id: "s1", day: "اليوم", time: "6:00 م", title: "مراجعة مباشرة — الفيزياء الحديثة", teacher: "أ. كريم عبد الله", live: true, duration: "90 دقيقة" },
    { id: "s2", day: "اليوم", time: "8:30 م", title: "حل مسائل — الكيمياء العضوية", teacher: "د. هبة مصطفى", live: false, duration: "60 دقيقة" },
    { id: "s3", day: "غدًا", time: "7:30 م", title: "ورشة Python — أول مشروع كامل", teacher: "م. أحمد فتحي", live: false, duration: "120 دقيقة" },
    { id: "s4", day: "الخميس", time: "5:00 م", title: "مراجعة الأحياء — الوراثة", teacher: "د. ياسمين فؤاد", live: false, duration: "90 دقيقة" }
  ],

  payments: [
    { id: "pm1", name: "فوري", note: "كود دفع في أي منفذ فوري", badge: "Fawry", active: false },
    { id: "pm2", name: "فودافون كاش", note: "خصم مباشر من محفظتك", badge: "Vodafone", active: true },
    { id: "pm3", name: "إنستاباي", note: "تحويل فوري من بنكك", badge: "InstaPay", active: false },
    { id: "pm4", name: "بطاقة بنكية", note: "فيزا أو ماستركارد", badge: "VISA", active: false },
    { id: "pm5", name: "محفظة الخطوة", note: "الرصيد: 0 ج.م", badge: "Khatwa", active: false }
  ],

  subjects: [
    { name: "الفيزياء", value: 86 },
    { name: "الكيمياء", value: 74 },
    { name: "الأحياء", value: 68 },
    { name: "البرمجة", value: 52 }
  ],

  quizScores: [
    { label: "فيزياء 1", v: 78 },
    { label: "فيزياء 2", v: 86 },
    { label: "كيمياء 1", v: 64 },
    { label: "كيمياء 2", v: 80 },
    { label: "أحياء 1", v: 72 },
    { label: "برمجة", v: 90 }
  ],

  quiz: {
    title: "اختبار — الفيزياء الحديثة",
    chapter: "الفصل الثاني · الكوانتم",
    index: 3, total: 10, timer: "04:12",
    question: "الطاقة اللازمة لتحرير إلكترون من سطح معدن مُشعّ تُسمّى…",
    options: ["طاقة الفوتون", "دالة الشغل", "طاقة الحركة العظمى", "جهد الإيقاف"],
    correct: 1, selected: 1,
    note: "الشرح الكامل للإجابة يظهر بعد تسليم الاختبار."
  },

  pointsHistory: [
    { t: "اختبار الفيزياء — الدرجة 90%", p: "+5", d: "النهاردة 3:10 م" },
    { t: "إكمال درس: ظاهرة كومبتون", p: "+2", d: "النهاردة 2:45 م" },
    { t: "استخدام نقاط في خصم كورس", p: "-100", d: "21 ديسمبر" },
    { t: "إكمال درس: الكوانتم والإشعاع", p: "+2", d: "20 ديسمبر" },
    { t: "سلسلة 7 أيام مذاكرة", p: "+15", d: "19 ديسمبر" }
  ]
};
