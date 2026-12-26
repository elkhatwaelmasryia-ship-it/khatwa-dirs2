/* بيانات المحتوى — الخطوة أكاديمي */
const DB = {
  user: {
    name: 'أحمد محمود',
    short: 'أحمد',
    grade: 'الصف الثالث الثانوي',
    track: 'علمي علوم · مدارس لغات',
    code: 'ST-2481',
    phone: '0106 138 6911',
    steps: 1240,
    hours: 12,
    percent: 68,
    streak: 9
  },

  courses: [
    {
      id: 'phys3', subject: 'فيزياء', title: 'الفيزياء — الصف الثالث الثانوي',
      teacher: 'د. أحمد الشريف', tid: 'ahmed',
      rating: 4.9, votes: 312, lessons: 24, hours: 12, level: 'متقدم',
      price: 850, old: 1000, enrolled: true, progress: 62, art: 'orbit',
      about: 'منهج الفيزياء كامل للصف الثالث الثانوي على منهج الوزارة 2026 / 2027: الحركة الدورانية، الكهربية التيارية، الفيزياء الحديثة، مع مسائل محلولة على نمط الامتحان وحل أسئلة الأعوام السابقة.',
      chapters: [
        { title: 'الحركة الدورانية', lessons: [
          { n: 1, title: 'مقدمة في الحركة الدورانية', dur: '18:40', done: true },
          { n: 2, title: 'العزم وقانون العزم', dur: '22:05', done: true },
          { n: 3, title: 'عزم القصور الذاتي', dur: '25:12', done: true },
          { n: 4, title: 'مسائل على الحركة الدورانية', dur: '31:20', done: false }
        ]},
        { title: 'الكهربية التيارية', lessons: [
          { n: 5, title: 'التيار الكهربي وقانون أوم', dur: '19:48', done: true },
          { n: 6, title: 'المقاومة النوعية والتوصيلية', dur: '24:10', done: true },
          { n: 7, title: 'توصيل المقاومات على التوالي والتوازي', dur: '27:35', done: false },
          { n: 8, title: 'قانون كيرشوف وحل الدوائر', dur: '33:02', done: false }
        ]},
        { title: 'الفيزياء الحديثة', lessons: [
          { n: 9, title: 'الكوانتم وطبيعة الضوء', dur: '21:15', done: false },
          { n: 10, title: 'الظاهرة الكهروضوئية', dur: '26:44', done: false }
        ]}
      ]
    },
    {
      id: 'chem3', subject: 'كيمياء', title: 'الكيمياء — الصف الثالث الثانوي',
      teacher: 'د. منى السيد', tid: 'mona',
      rating: 4.8, votes: 268, lessons: 22, hours: 11, level: 'متقدم',
      price: 800, old: 950, enrolled: false, progress: 0, art: 'hex',
      about: 'الكيمياء العضوية وغير العضوية على منهج الوزارة، مع تجارب مشروحة بالفيديو ومراجعات نهائية وبنك أسئلة على كل باب.',
      chapters: [
        { title: 'الكيمياء العضوية', lessons: [
          { n: 1, title: 'الهيدروكربونات الأليفاتية', dur: '20:30', done: false },
          { n: 2, title: 'الكحولات والإيثرات', dur: '23:18', done: false },
          { n: 3, title: 'الألدهيدات والكيتونات', dur: '24:52', done: false }
        ]},
        { title: 'الاتزان الكيميائي', lessons: [
          { n: 4, title: 'قانون فعل الكتلة', dur: '18:55', done: false },
          { n: 5, title: 'قاعدة لوشاتيليه', dur: '21:40', done: false }
        ]}
      ]
    },
    {
      id: 'bio3', subject: 'أحياء', title: 'الأحياء — الصف الثالث الثانوي',
      teacher: 'د. شريف صبحي', tid: 'sherif',
      rating: 4.9, votes: 401, lessons: 26, hours: 14, level: 'متقدم',
      price: 900, old: 1100, enrolled: false, progress: 0, art: 'cell',
      about: 'منهج الأحياء كامل: التغذية، النقل، الإخراج، التكاثر، الوراثة، مع رسومات توضيحية ومراجعات على كل فصل وأسئلة النظام الجديد.',
      chapters: [
        { title: 'التغذية والنقل', lessons: [
          { n: 1, title: 'التغذية في النبات', dur: '19:22', done: false },
          { n: 2, title: 'النقل في النبات', dur: '22:47', done: false },
          { n: 3, title: 'النقل في الإنسان', dur: '25:10', done: false }
        ]},
        { title: 'الوراثة', lessons: [
          { n: 4, title: 'قوانين مندل', dur: '23:05', done: false },
          { n: 5, title: 'الوراثة الجزيئية', dur: '28:33', done: false }
        ]}
      ]
    },
    {
      id: 'py', subject: 'برمجة', title: 'Python — من الصفر للاحتراف',
      teacher: 'م. يوسف عبد الرحمن', tid: 'youssef',
      rating: 4.7, votes: 156, lessons: 30, hours: 16, level: 'مبتدئ',
      price: 1200, old: 1400, enrolled: false, progress: 0, art: 'code',
      about: 'مسار عملي لتعلم Python بالعربي: الأساسيات، الدوال، الكائنات، التعامل مع الملفات، ومشروعين كاملين في النهاية.',
      chapters: [
        { title: 'الأساسيات', lessons: [
          { n: 1, title: 'تثبيت Python وتشغيل أول برنامج', dur: '14:12', done: false },
          { n: 2, title: 'المتغيرات وأنواع البيانات', dur: '18:30', done: false },
          { n: 3, title: 'الشروط والحلقات', dur: '21:08', done: false }
        ]},
        { title: 'الدوال والكائنات', lessons: [
          { n: 4, title: 'الدوال والباراميترز', dur: '19:44', done: false },
          { n: 5, title: 'الكائنات والفئات', dur: '24:16', done: false }
        ]}
      ]
    },
    {
      id: 'phys2', subject: 'فيزياء', title: 'الفيزياء — الصف الثاني الثانوي',
      teacher: 'د. أحمد الشريف', tid: 'ahmed',
      rating: 4.8, votes: 197, lessons: 20, hours: 10, level: 'متوسط',
      price: 700, old: 850, enrolled: false, progress: 0, art: 'wave',
      about: 'أساسيات الفيزياء للصف الثاني الثانوي: الحركة في خط مستقيم، قوانين نيوتن، الشغل والطاقة، والموجات.',
      chapters: [
        { title: 'الحركة في خط مستقيم', lessons: [
          { n: 1, title: 'السرعة والعجلة', dur: '17:20', done: false },
          { n: 2, title: 'معادلات الحركة', dur: '20:05', done: false }
        ]},
        { title: 'الشغل والطاقة', lessons: [
          { n: 3, title: 'الشغل والقدرة', dur: '18:44', done: false },
          { n: 4, title: 'حفظ الطاقة', dur: '22:31', done: false }
        ]}
      ]
    },
    {
      id: 'ar3', subject: 'لغة عربية', title: 'اللغة العربية — الصف الثالث الثانوي',
      teacher: 'أ. هبة كمال', tid: 'heba',
      rating: 4.6, votes: 143, lessons: 18, hours: 9, level: 'متوسط',
      price: 600, old: 750, enrolled: false, progress: 0, art: 'book',
      about: 'النحو والبلاغة والأدب والنصوص على منهج الوزارة، مع تدريبات على نمط الامتحان وتصحيح تلقائي.',
      chapters: [
        { title: 'النحو', lessons: [
          { n: 1, title: 'الممنوع من الصرف', dur: '16:40', done: false },
          { n: 2, title: 'الأساليب النحوية', dur: '19:12', done: false }
        ]},
        { title: 'البلاغة', lessons: [
          { n: 3, title: 'الصور البيانية', dur: '17:55', done: false },
          { n: 4, title: 'المحسنات البديعية', dur: '18:20', done: false }
        ]}
      ]
    }
  ],

  teachers: [
    { id: 'ahmed', name: 'د. أحمد الشريف', subject: 'فيزياء', courses: 4, students: '12,400', rating: 4.9, bio: 'دكتور في الفيزياء، 12 سنة خبرة في تدريس الثانوية العامة، ومحاضر سابق بكلية العلوم.', initials: 'أش' },
    { id: 'mona', name: 'د. منى السيد', subject: 'كيمياء', courses: 3, students: '9,800', rating: 4.8, bio: 'ماجستير كيمياء عضوية، متخصصة في شرح التجارب المعملية على الفيديو.', initials: 'مس' },
    { id: 'sherif', name: 'د. شريف صبحي', subject: 'أحياء', courses: 5, students: '15,200', rating: 4.9, bio: 'دكتور أحياء ووراثة، صاحب أعلى نسبة تحسن في درجات الطلبة.', initials: 'شص' },
    { id: 'youssef', name: 'م. يوسف عبد الرحمن', subject: 'برمجة', courses: 2, students: '4,600', rating: 4.7, bio: 'مهندس برمجيات، بيعلّم Python عملي بمشاريع حقيقية من أول درس.', initials: 'يع' },
    { id: 'heba', name: 'أ. هبة كمال', subject: 'لغة عربية', courses: 3, students: '7,100', rating: 4.6, bio: 'معلمة لغة عربية للثانوية، متخصصة في النحو والبلاغة بأسلوب مبسط.', initials: 'هك' }
  ],

  packages: [
    { id: 'sci', title: 'باقة العلوم', sub: 'فيزياء + كيمياء + أحياء', price: 2100, old: 2550, save: 450, courses: 3, hours: 37, featured: true,
      items: ['الكورسات الثلاثة كاملة', 'بنك أسئلة على كل باب', 'مراجعات نهائية مباشرة', 'ملخصات PDF قابلة للتحميل'] },
    { id: 'all', title: 'الباقة الشاملة', sub: 'كل كورسات الثانوية العامة', price: 3400, old: 4200, save: 800, courses: 6, hours: 62, featured: false,
      items: ['كل الكورسات على المنصة', 'متجر المذكرات بخصم 30٪', 'متابعة أسبوعية من المدرسين', 'أولوية في الدعم'] },
    { id: 'py', title: 'باقة البرمجة', sub: 'Python من الصفر للاحتراف', price: 1200, old: 1400, save: 200, courses: 1, hours: 16, featured: false,
      items: ['الكورس كامل', 'مشروعين عمليين', 'شهادة إتمام', 'تحديثات مجانية'] }
  ],

  notifications: [
    { icon: 'play', title: 'درس جديد في الفيزياء', body: 'د. أحمد الشريف أضاف «مسائل على الحركة الدورانية» — 31 دقيقة.', when: 'من ساعة', unread: true },
    { icon: 'award', title: 'وصلت لـ 50٪ في الفيزياء', body: 'كمّل النص التاني وتبقى خلصت الفصل الأول بالكامل.', when: 'من 3 ساعات', unread: true },
    { icon: 'users', title: 'مراجعة مباشرة الأحد 8 م', body: 'مراجعة الكهربية التيارية مع د. أحمد الشريف على المنصة.', when: 'أمس', unread: false },
    { icon: 'cart', title: 'خصم على باقة العلوم', body: 'خصم 450 ج.م على الباقة لو اشتركت قبل نهاية الشهر.', when: 'من يومين', unread: false },
    { icon: 'bell', title: 'تم تجديد اشتراكك', body: 'اشتراكك في كورس الفيزياء ساري لحد 30 يونيو 2027.', when: 'من 4 أيام', unread: false }
  ],

  store: [
    { id: 's1', title: 'ملخص الفيزياء — الفصل الأول', sub: 'PDF · 24 صفحة', price: 45, kind: 'ملخص' },
    { id: 's2', title: 'بنك أسئلة الكيمياء العضوية', sub: 'PDF · 62 سؤال', price: 60, kind: 'أسئلة' },
    { id: 's3', title: 'مذكرة الأحياء — الوراثة', sub: 'PDF · 38 صفحة', price: 55, kind: 'مذكرة' },
    { id: 's4', title: 'مراجعة اللغة العربية النهائية', sub: 'PDF · 20 صفحة', price: 40, kind: 'مراجعة' }
  ],

  wallet: {
    balance: 350,
    tx: [
      { t: 'شراء كورس الفيزياء', d: '12 ديسمبر', v: -850 },
      { t: 'شحن من فودافون كاش', d: '10 ديسمبر', v: 500 },
      { t: 'شراء ملخص الفيزياء', d: '4 ديسمبر', v: -45 },
      { t: 'مكافأة الإحالة', d: '1 ديسمبر', v: 100 },
      { t: 'شحن من إنستاباي', d: '28 نوفمبر', v: 700 }
    ]
  },

  week: [
    { d: 'السبت', v: 45 }, { d: 'الأحد', v: 78 }, { d: 'الاتنين', v: 30 },
    { d: 'الثلاثاء', v: 92 }, { d: 'الأربعاء', v: 55 }, { d: 'الخميس', v: 20 }, { d: 'الجمعة', v: 8 }
  ],

  quiz: {
    course: 'phys3',
    title: 'كويز — الحركة الدورانية',
    q: 'جسم يتحرك حركة دورانية منتظمة، فأي العبارات التالية صحيحة؟',
    opts: [
      'عزم القصور الذاتي يزيد بزيادة نصف قطر المسار',
      'السرعة الزاوية تتناسب عكسيًا مع نصف القطر',
      'العجلة الزاوية تساوي صفرًا دائمًا',
      'قوة الطرد المركزي قوة حقيقية مؤثرة على الجسم'
    ],
    correct: 0,
    note: 'عزم القصور الذاتي I = Σmr²، فكل ما نصف القطر يزيد يزيد عزم القصور الذاتي بمربع النسبة.'
  }
};
