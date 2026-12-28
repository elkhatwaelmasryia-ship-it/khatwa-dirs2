/* روابط خارجية — تتغير من هنا بس */
const ACADEMY_URL = 'https://elkhatwaelmasryia-ship-it.github.io/Khatwaa/';
const SOCIAL = { fb: '', ig: '', tt: '', wa: '' };

/* بيانات المحتوى — الخطوة أكاديمي (البناء الكامل على d20) */
const DB = {
  user: {
    name: 'أحمد محمود',
    short: 'أحمد',
    grade: 'الصف الثالث الثانوي',
    track: 'علمي علوم · مدارس لغات',
    school: 'مدرسة النيل للغات',
    code: 'ST-2481',
    phone: '0106 138 6911',
    steps: 1240,
    hours: 12,
    percent: 68,
    streak: 9
  },

  /* خطوات إنشاء الحساب */
  signup: {
    stages: [
      { id: 'g1', t: 'الصف الأول الثانوي', s: 'تبدأ من أول المنهج', icon: 'book' },
      { id: 'g2', t: 'الصف الثاني الثانوي', s: 'شعبة علمي أو أدبي', icon: 'layers' },
      { id: 'g3', t: 'الصف الثالث الثانوي', s: 'سنة الثانوية العامة', icon: 'award' },
      { id: 'grad', t: 'خريج / دبلومة', s: 'شهادة معادلة أو دبلومة أجنبية', icon: 'target' }
    ],
    schools: [
      { id: 'gov', t: 'مدرسة حكومية', s: 'منهج الوزارة — مدارس عام', icon: 'book' },
      { id: 'lang', t: 'مدارس لغات', s: 'المنهج بالإنجليزي في المواد العلمية', icon: 'lang' },
      { id: 'priv', t: 'مدرسة خاصة', s: 'خاصة أو تجريبية', icon: 'shield' },
      { id: 'azhar', t: 'الأزهر الشريف', s: 'المنهج الأزهري والمواد الشرعية', icon: 'award' }
    ],
    tracks: [
      { id: 'sci', t: 'علمي علوم', s: 'أحياء + كيمياء + فيزياء', icon: 'award' },
      { id: 'math', t: 'علمي رياضة', s: 'رياضة + فيزياء + كيمياء', icon: 'chart' },
      { id: 'lit', t: 'أدبي', s: 'تاريخ + جغرافيا + فلسفة', icon: 'book' },
      { id: 'ig', t: 'IGCSE / American Diploma', s: 'مع شهادة معادلة من الأزهر أو الوزارة', icon: 'target' }
    ]
  },

  courses: [
    {
      id: 'nur1', subject: 'تمريض', title: 'أساسيات التمريض — دبلوم التمريض',
      teacher: 'أ. سارة منصور', tid: 'sara', stage: 'دبلوم / معهد',
      rating: 4.8, votes: 214, lessons: 18, hours: 9, level: 'مبتدئ',
      price: 1800, old: 2100, enrolled: false, progress: 0, art: 'coat',
      cov: 'assets/opt/covers/nursing-diploma.jpg',
      about: 'دبلوم التمريض من الأساسيات للمهارات العملية: المصطلحات الطبية، العلامات الحيوية، العناية بالمريض، والتعامل الآمن مع الأدوات — بشرح مبسط وتمارين على كل جزء.',
      chapters: [
        { title: 'الأساسيات', lessons: [
          { n: 1, title: 'المصطلحات الطبية الأساسية', dur: '19:20', done: false },
          { n: 2, title: 'جسم الإنسان ببساطة', dur: '22:10', done: false },
          { n: 3, title: 'العلامات الحيوية', dur: '24:35', done: false }
        ]},
        { title: 'العناية بالمريض', lessons: [
          { n: 4, title: 'النظافة والوقاية', dur: '18:50', done: false },
          { n: 5, title: 'الحركة والوضعيات الآمنة', dur: '21:15', done: false },
          { n: 6, title: 'تسجيل الملاحظات', dur: '16:40', done: false }
        ]},
        { title: 'الأدوات والأمان', lessons: [
          { n: 7, title: 'التعامل مع الأدوات المعقمة', dur: '20:05', done: false },
          { n: 8, title: 'الوقاية من العدوى', dur: '23:30', done: false }
        ]}
      ]
    },
    {
      id: 'surv1', subject: 'مساحة وخرائط', title: 'المساحة والخرائط — دبلوم المساحة',
      teacher: 'م. كريم فتحي', tid: 'karim', stage: 'دبلوم / معهد',
      rating: 4.7, votes: 168, lessons: 16, hours: 8, level: 'مبتدئ',
      price: 1600, old: 1900, enrolled: false, progress: 0, art: 'helmet',
      cov: 'assets/opt/covers/surveying-diploma.jpg',
      about: 'المساحة والخرائط من الصفر: وحدات القياس والزوايا، أجهزة المساحة، الرفع المساحي، وحساب المساحات ورسم الخريطة — بتمارين حسابية على كل جزء.',
      chapters: [
        { title: 'أساسيات المساحة', lessons: [
          { n: 1, title: 'وحدات القياس والزوايا', dur: '17:30', done: false },
          { n: 2, title: 'أجهزة المساحة', dur: '21:05', done: false }
        ]},
        { title: 'الرفع المساحي', lessons: [
          { n: 3, title: 'القياس بالشريط والتيودوليت', dur: '23:40', done: false },
          { n: 4, title: 'حساب المساحات', dur: '19:15', done: false }
        ]},
        { title: 'الخرائط', lessons: [
          { n: 5, title: 'قراءة الخريطة', dur: '18:20', done: false },
          { n: 6, title: 'الرسم المساحي', dur: '20:45', done: false }
        ]}
      ]
    },
    {
      id: 'comp1', subject: 'حاسبات', title: 'الحاسبات والمعلومات — من الأساسيات للتطبيق',
      teacher: 'م. نهى عادل', tid: 'noha', stage: 'دبلوم / معهد',
      rating: 4.7, votes: 241, lessons: 20, hours: 10, level: 'مبتدئ',
      price: 1500, old: 1750, enrolled: false, progress: 0, art: 'code',
      cov: 'assets/opt/covers/computer-diploma.jpg',
      about: 'كورس الحاسبات: مكونات الجهاز ونظم التشغيل، شغل عملي على وورد وإكسل، وأساسيات الشبكات وحماية الحساب — مناسب لدبلوم الحاسبات والمبتدئين.',
      chapters: [
        { title: 'أساسيات الحاسب', lessons: [
          { n: 1, title: 'مكونات الجهاز', dur: '16:10', done: false },
          { n: 2, title: 'نظم التشغيل', dur: '18:25', done: false }
        ]},
        { title: 'الأوفيس العملي', lessons: [
          { n: 3, title: 'وورد من الصفر', dur: '20:30', done: false },
          { n: 4, title: 'إكسل ومعادلاته', dur: '24:15', done: false }
        ]},
        { title: 'الشبكات والأمان', lessons: [
          { n: 5, title: 'أساسيات الشبكات', dur: '19:40', done: false },
          { n: 6, title: 'حماية حسابك', dur: '17:05', done: false }
        ]}
      ]
    },
    {
      id: 'biz1', subject: 'إدارة أعمال', title: 'إدارة الأعمال — دبلوم إدارة',
      teacher: 'أ. طارق حسين', tid: 'tarek', stage: 'دبلوم / معهد',
      rating: 4.6, votes: 152, lessons: 15, hours: 7, level: 'مبتدئ',
      price: 1400, old: 1650, enrolled: false, progress: 0, art: 'notes',
      cov: 'assets/opt/covers/business-diploma.jpg',
      about: 'مدخل عملي لإدارة الأعمال: وظائف الإدارة والتخطيط، أساسيات التسويق ودراسة السوق، والمحاسبة المبدئية بأمثلة من السوق المصري.',
      chapters: [
        { title: 'مدخل للإدارة', lessons: [
          { n: 1, title: 'وظائف الإدارة', dur: '18:30', done: false },
          { n: 2, title: 'التخطيط والتنظيم', dur: '20:10', done: false }
        ]},
        { title: 'التسويق', lessons: [
          { n: 3, title: 'دراسة السوق', dur: '19:55', done: false },
          { n: 4, title: 'المنتج والسعر', dur: '21:20', done: false }
        ]},
        { title: 'المحاسبة ببساطة', lessons: [
          { n: 5, title: 'قوائم مالية مبدئية', dur: '22:05', done: false }
        ]}
      ]
    },
    {
      id: 'eqd1', subject: 'معادلات', title: 'معادلات الدبلومات — شرح كامل',
      teacher: 'د. أحمد الشيخ', tid: 'elsheikh', stage: 'دبلوم / معهد',
      rating: 4.9, votes: 386, lessons: 22, hours: 11, level: 'متقدم',
      price: 1200, old: 1450, enrolled: false, progress: 0, art: 'orbit',
      cov: 'assets/opt/covers/equations-diploma.jpg',
      about: 'معادلات الدبلومات مع د. أحمد الشيخ: قواعد المعادلات، المعادلات التربيعية، ومعادلات الدوال، وحل مسائل على نمط الامتحان خطوة بخطوة.',
      chapters: [
        { title: 'الأساسيات', lessons: [
          { n: 1, title: 'قواعد المعادلات', dur: '20:15', done: false },
          { n: 2, title: 'المعادلات التربيعية', dur: '23:40', done: false }
        ]},
        { title: 'التطبيقات', lessons: [
          { n: 3, title: 'معادلات الدوال', dur: '21:05', done: false },
          { n: 4, title: 'مسائل على نمط الامتحان', dur: '25:30', done: false }
        ]}
      ]
    },
    {
      id: 'eqi1', subject: 'معادلات', title: 'معادلات المعهد — مراجعة وحل مسائل',
      teacher: 'د. أحمد الشيخ', tid: 'elsheikh', stage: 'دبلوم / معهد',
      rating: 4.9, votes: 297, lessons: 18, hours: 9, level: 'متقدم',
      price: 1200, old: 1400, enrolled: false, progress: 0, art: 'hex',
      cov: 'assets/opt/covers/equations-institute.jpg',
      about: 'مراجعة معادلات المعهد: قوانين مختصرة، حل نماذج امتحانات سابقة، وأسئلة متوقعة مع شرح طريقة الحل السريع.',
      chapters: [
        { title: 'المراجعة', lessons: [
          { n: 1, title: 'مراجعة سريعة للقوانين', dur: '18:40', done: false },
          { n: 2, title: 'حل نماذج سابقة', dur: '24:20', done: false }
        ]},
        { title: 'الامتحان', lessons: [
          { n: 3, title: 'أسئلة متوقعة', dur: '22:15', done: false }
        ]}
      ]
    },
    {
      id: 'sci3p', cov: 'assets/opt/covers/science-3prep.jpg', students: 1320, subject: 'علوم', title: 'العلوم — الصف الثالث الإعدادي',
      teacher: 'د. رامي العمري', tid: 'omary', stage: 'ثالثة إعدادي',
      rating: 4.7, votes: 189, lessons: 14, hours: 7, level: 'متوسط',
      price: 900, old: 1100, enrolled: false, progress: 0, art: 'cell',
      about: 'منهج العلوم للصف الثالث الإعدادي: الجهاز العصبي والتكاثر في الأحياء، والتفاعلات الكيميائية، بشرح مبسط وملخصات PDF.',
      chapters: [
        { title: 'الأحياء', lessons: [
          { n: 1, title: 'الجهاز العصبي', dur: '18:20', done: false },
          { n: 2, title: 'التكاثر', dur: '19:35', done: false }
        ]},
        { title: 'الكيمياء', lessons: [
          { n: 3, title: 'التفاعلات الكيميائية', dur: '20:10', done: false }
        ]}
      ]
    },
    {
      id: 'mat6', subject: 'رياضيات', title: 'الرياضيات — الصف السادس الابتدائي',
      teacher: 'أ. هبة كمال', tid: 'heba', stage: 'سادس ابتدائي',
      rating: 4.6, votes: 132, lessons: 12, hours: 6, level: 'مبتدئ',
      price: 700, old: 850, enrolled: false, progress: 0, art: 'orbit',
      cov: 'assets/opt/covers/math-6prim.jpg',
      about: 'رياضيات سادس ابتدائي: الكسور والأعداد العشرية والعمليات عليها، والمساحات والمحيط، بتدريبات على كل درس.',
      chapters: [
        { title: 'الأعداد', lessons: [
          { n: 1, title: 'الكسور والأعداد العشرية', dur: '16:40', done: false },
          { n: 2, title: 'العمليات على الكسور', dur: '18:10', done: false }
        ]},
        { title: 'الهندسة', lessons: [
          { n: 3, title: 'المساحات والمحيط', dur: '17:25', done: false }
        ]}
      ]
    },
    {
      id: 'ar3b', cov: 'assets/opt/covers/arabic-ayman.jpg', students: 1960, subject: 'لغة عربية', title: 'اللغة العربية — الثالث الثانوي (أيمن العربي)',
      teacher: 'أستاذ أيمن العربي', tid: 'aymarab', stage: 'ثالثة ثانوي',
      rating: 4.9, votes: 84, lessons: 40, hours: 9, level: 'متوسط',
      price: 950, old: 1200, free: true, enrolled: false, progress: 0, art: 'book',
      about: 'اللغة العربية للثالث الثانوي مع أستاذ أيمن العربي: نحو وبلاغة وقراءة وقصة، وتدريب على أسئلة الامتحان بنمط الوزارة.',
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
    },
    {
      id: 'bio3l', cov: 'assets/opt/covers/biology-3sec.jpg', students: 2410, progress: 18, subject: 'أحياء', title: 'بيولوجي — ٣ ثانوي لغات',
      teacher: 'د. شريف صبحي', tid: 'sherif', stage: 'ثالثة ثانوي',
      rating: 4.9, votes: 62, lessons: 36, hours: 14, level: 'متقدم',
      price: 1100, old: 1350, enrolled: true, progress: 12, art: 'cell',
      about: 'بيولوجي ٣ ثانوي لغات مع د. شريف صبحي: شرح المنهج كامل بالمصطلحات الإنجليزية ومراجعات على مواصفات الامتحان.',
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
      id: 'biz2', cov: 'assets/opt/covers/business-bac2.jpg', students: 860, subject: 'إدارة أعمال', title: 'إدارة أعمال ٢ — بكالوريا ٢٠٢٧',
      teacher: 'د. محمد أبو العينين', tid: 'aboelenein', stage: 'ثالثة ثانوي',
      rating: 4.9, votes: 51, lessons: 28, hours: 7, level: 'مبتدئ',
      price: 750, old: 950, enrolled: false, progress: 0, art: 'chart',
      about: 'إدارة أعمال ٢ بكالوريا ٢٠٢٧ مع د. محمد أبو العينين: المنهج كامل بشرح مبسّط وحل نماذج الامتحان.',
      chapters: [
        { title: 'مدخل للإدارة', lessons: [
          { n: 1, title: 'وظائف الإدارة', dur: '18:30', done: false },
          { n: 2, title: 'التخطيط والتنظيم', dur: '20:10', done: false }
        ]},
        { title: 'التسويق', lessons: [
          { n: 3, title: 'دراسة السوق', dur: '19:55', done: false },
          { n: 4, title: 'المنتج والسعر', dur: '21:20', done: false }
        ]},
        { title: 'المحاسبة ببساطة', lessons: [
          { n: 5, title: 'قوائم مالية مبدئية', dur: '22:05', done: false }
        ]}
      ]
    },
    {
      id: 'novel3', cov: 'assets/opt/covers/novel-3sec.jpg', students: 540, subject: 'إنجليزي', title: 'Novel — ٣ ثانوي',
      teacher: 'مس هدى عادل', tid: 'hodaadel', stage: 'ثالثة ثانوي',
      rating: 4.8, votes: 31, lessons: 12, hours: 10, level: 'متوسط',
      price: 700, old: 900, enrolled: false, progress: 0, art: 'book',
      about: 'Novel ٣ ثانوي مع مس هدى عادل: تحليل الرواية فصلاً فصلاً، الشخصيات، الأحداث، وأسئلة الامتحان.',
      chapters: [
        { title: 'Grammar', lessons: [
          { n: 1, title: 'Tenses', dur: '19:20', done: false },
          { n: 2, title: 'Reported speech', dur: '22:15', done: false }
        ]},
        { title: 'Reading', lessons: [
          { n: 3, title: 'Comprehension strategies', dur: '18:40', done: false },
          { n: 4, title: 'Vocabulary in context', dur: '20:05', done: false }
        ]}
      ]
    },

    {
      id: 'phys3', subject: 'فيزياء', title: 'الفيزياء — الصف الثالث الثانوي',
      teacher: 'د. أحمد الشريف', tid: 'ahmed', stage: 'ثالثة ثانوي',
      rating: 4.9, votes: 312, lessons: 24, hours: 12, level: 'متقدم',
      price: 850, old: 1000, enrolled: true, progress: 62, art: 'orbit',
      cov: 'assets/opt/covers/physics-3sec.jpg',
      about: 'منهج الفيزياء كامل للصف الثالث الثانوي على منهج الوزارة 2026 / 2027: الحركة الدورانية، الكهربية التيارية، الفيزياء الحديثة، مع مسائل محلولة على نمط الامتحان وحل أسئلة الأعوام السابقة.',
      chapters: [
        { title: 'الحركة الدورانية', lessons: [
          { n: 1, title: 'مقدمة في الحركة الدورانية', dur: '18:40', done: true },
          { n: 2, title: 'العزم وقانون العزم', dur: '22:05', done: true },
          { n: 3, title: 'عزم القصور الذاتي', dur: '25:12', done: true },
          { n: 4, title: 'مسائل على الحركة الدورانية', dur: '31:20', done: false, watched: 34 }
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
      id: 'chem3', cov: 'assets/opt/covers/chemistry-3sec.jpg', students: 2860, progress: 62, subject: 'كيمياء', title: 'الكيمياء — الصف الثالث الثانوي',
      teacher: 'د. ماجاء النشار', tid: 'nashar', stage: 'ثالثة ثانوي',
      rating: 4.8, votes: 268, lessons: 22, hours: 11, level: 'متقدم',
      price: 800, old: 950, enrolled: true, progress: 34, art: 'hex',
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
      id: 'bio3', cov: 'assets/opt/covers/biology-arabic-3sec.jpg', students: 3240, progress: 34, subject: 'أحياء', title: 'الأحياء — الصف الثالث الثانوي',
      teacher: 'د. محمد إبراهيم', tid: 'ibrahim', stage: 'ثالثة ثانوي',
      rating: 4.9, votes: 401, lessons: 26, hours: 14, level: 'متقدم',
      price: 900, old: 1100, enrolled: true, progress: 12, art: 'cell',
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
      id: 'ar3', cov: 'assets/opt/covers/arabic-3sec-damhogy.jpg', students: 2180, subject: 'لغة عربية', title: 'اللغة العربية — الصف الثالث الثانوي',
      teacher: 'أستاذ هشام الدمهوجي', tid: 'damhogy', stage: 'ثالثة ثانوي',
      rating: 4.6, votes: 143, lessons: 18, hours: 9, level: 'متوسط',
      price: 0, old: 750, free: true, enrolled: false, progress: 0, art: 'lang',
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
    },
    {
      id: 'py', subject: 'برمجة', title: 'Python — من الصفر للاحتراف',
      teacher: 'م. يوسف عبد الرحمن', tid: 'youssef', stage: 'كل المراحل',
      rating: 4.7, votes: 156, lessons: 30, hours: 16, level: 'مبتدئ',
      price: 1200, old: 1400, enrolled: false, progress: 0, art: 'code',
      cov: 'assets/opt/covers/python.jpg',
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
      teacher: 'د. أحمد الشريف', tid: 'ahmed', stage: 'ثانية ثانوي',
      rating: 4.8, votes: 197, lessons: 20, hours: 10, level: 'متوسط',
      price: 700, old: 850, enrolled: true, progress: 100, art: 'wave',
      cov: 'assets/opt/covers/physics-2sec.jpg',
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
      id: 'bio2', subject: 'أحياء', title: 'الأحياء — الصف الثاني الثانوي',
      teacher: 'د. شريف صبحي', tid: 'sherif', stage: 'ثانية ثانوي',
      rating: 4.7, votes: 121, lessons: 16, hours: 8, level: 'متوسط',
      price: 650, old: 800, enrolled: false, progress: 0, art: 'cell',
      cov: 'assets/opt/covers/biology-2sec.jpg',
      about: 'أساسيات الأحياء للصف الثاني الثانوي: الخلية، التكاثر، الهرمونات، مع رسومات مبسطة وأسئلة على كل درس.',
      chapters: [
        { title: 'الخلية والأنسجة', lessons: [
          { n: 1, title: 'تركيب الخلية', dur: '18:10', done: false },
          { n: 2, title: 'الانقسام الخلوي', dur: '21:25', done: false }
        ]}
      ]
    },
    {
      id: 'math3', subject: 'رياضيات', title: 'الرياضيات البحتة — الصف الثالث الثانوي',
      teacher: 'د. أحمد الشريف', tid: 'ahmed', stage: 'ثالثة ثانوي',
      rating: 4.8, votes: 198, lessons: 18, hours: 9, level: 'متقدم',
      price: 950, old: 1150, enrolled: false, progress: 0, art: 'orbit',
      cov: 'assets/opt/covers/pure-math-3sec.jpg',
      about: 'تفاضل وتكامل والهندسة الفراغية على منهج الوزارة، مع حل مسائل على نمط الامتحان.',
      chapters: [
        { title: 'التفاضل', lessons: [
          { n: 1, title: 'قواعد الاشتقاق', dur: '21:10', done: false },
          { n: 2, title: 'تطبيقات التفاضل', dur: '26:30', done: false }
        ]},
        { title: 'التكامل', lessons: [
          { n: 3, title: 'التكامل غير المحدود', dur: '24:05', done: false },
          { n: 4, title: 'المساحات والحجوم', dur: '28:40', done: false }
        ]}
      ]
    },
    {
      id: 'eng3', cov: 'assets/opt/covers/english-bac2.jpg', students: 1740, subject: 'إنجليزي', title: 'اللغة الإنجليزية — الصف الثالث الثانوي',
      teacher: 'مس منى عادل', tid: 'monaadel', stage: 'ثالثة ثانوي',
      rating: 4.7, votes: 221, lessons: 20, hours: 10, level: 'متوسط',
      price: 800, old: 980, enrolled: false, progress: 0, art: 'lang',
      about: 'قواعد وقطع فهم ومفردات وكتابة على نمط امتحان الثانوية العامة.',
      chapters: [
        { title: 'Grammar', lessons: [
          { n: 1, title: 'Tenses', dur: '19:20', done: false },
          { n: 2, title: 'Reported speech', dur: '22:15', done: false }
        ]},
        { title: 'Reading', lessons: [
          { n: 3, title: 'Comprehension strategies', dur: '18:40', done: false },
          { n: 4, title: 'Vocabulary in context', dur: '20:05', done: false }
        ]}
      ]
    },
    {
      id: 'chem2', subject: 'كيمياء', title: 'الكيمياء — الصف الثاني الثانوي',
      teacher: 'د. منى السيد', tid: 'mona', stage: 'ثانية ثانوي',
      rating: 4.6, votes: 143, lessons: 16, hours: 8, level: 'متوسط',
      price: 700, old: 900, enrolled: false, progress: 0, art: 'cell',
      cov: 'assets/opt/covers/chemistry-2sec.jpg',
      about: 'الكيمياء العضوية والتحليلية للصف الثاني الثانوي بشرح مبسط وتجارب على الفيديو.',
      chapters: [
        { title: 'الكيمياء العضوية', lessons: [
          { n: 1, title: 'الهيدروكربونات', dur: '23:10', done: false },
          { n: 2, title: 'الكحولات والأحماض', dur: '25:35', done: false }
        ]},
        { title: 'التحليلية', lessons: [
          { n: 3, title: 'الكشف عن الأنيونات', dur: '20:50', done: false },
          { n: 4, title: 'تجارب عملية', dur: '24:00', done: false }
        ]}
      ]
    }
  ],

  teachers: [
{ id: 'sherif', photo: 'assets/opt/teachers/sherif-sabry.jpg', name: 'د. شريف صبحي', subject: 'أحياء', courses: 2, students: '15,200', rating: 4.9, bio: 'دكتور أحياء ووراثة، صاحب أعلى نسبة تحسن في درجات الطلبة.', initials: 'شص' },
{ id: 'aboelenein', photo: 'assets/opt/teachers/mohamed-abo-elenein.jpg', name: 'د. محمد أبو العينين', subject: 'إدارة أعمال', courses: 1, students: '6,900', rating: 4.9, bio: 'إدارة أعمال ٢ بكالوريا ٢٠٢٧ — شرح المنهج وحل نماذج الامتحان خطوة بخطوة.', initials: 'مع' },
{ id: 'nashar', photo: 'assets/opt/teachers/magaa-el-nashar.jpg', name: 'د. نبع النشار', subject: 'كيمياء', courses: 1, students: '11,200', rating: 4.9, bio: 'كيمياء ٣ ثانوي لغات ٢٠٢٧ — شرح وتجارب معملية ومراجعات على مواصفات الامتحان.', initials: 'من' },
{ id: 'aymarab', photo: 'assets/opt/teachers/ayman-el-arabi.jpg', name: 'أستاذ أيمن العربي', subject: 'لغة عربية', courses: 1, students: '13,700', rating: 4.9, bio: 'اللغة العربية للثالث الثانوي — نحو وبلاغة وقراءة وتدريب على أسئلة الامتحان.', initials: 'أع' },
{ id: 'damhogy', photo: 'assets/opt/teachers/hisham-el-damhogy.jpg', name: 'أستاذ هشام الدمهوجي', subject: 'لغة عربية', courses: 1, students: '10,400', rating: 4.8, bio: 'اللغة العربية ٣ ثانوي — شرح مبسّط للنحو والبلاغة مع تدريبات على كل درس.', initials: 'هد' },
{ id: 'monaadel', photo: 'assets/opt/teachers/mona-adel.jpg', name: 'مس منى عادل', subject: 'English', courses: 1, students: '9,100', rating: 4.8, bio: 'English بكالوريا ٢ — قواعد وقطع ومفردات مع تدريب على أسئلة الامتحان.', initials: 'مع' },
{ id: 'omary', photo: 'assets/opt/teachers/ramy-el-omary.jpg', name: 'د. رامي العمري', subject: 'علوم', courses: 1, students: '8,300', rating: 4.8, bio: 'علوم ٣ إعدادي ٢٠٢٧ — شرح مبسّط بالمخططات والتجارب ومراجعة قبل الامتحان.', initials: 'رع' },
{ id: 'ibrahim', photo: 'assets/opt/teachers/mohamed-ibrahim.jpg', name: 'د. محمد إبراهيم', subject: 'أحياء', courses: 1, students: '12,900', rating: 4.9, bio: 'أحياء ٣ ثانوي ٢٠٢٧ — من الخلية للأنظمة البيئية، مع مراجعات على أسئلة الامتحان.', initials: 'مإ' },
{ id: 'ahmed', photo: 'teacher-ahmed.jpg', name: 'د. أحمد الشريف', subject: 'فيزياء', courses: 4, students: '12,400', rating: 4.9, bio: 'دكتور في الفيزياء، 12 سنة خبرة في تدريس الثانوية العامة، ومحاضر سابق بكلية العلوم.', initials: 'أش' },
{ id: 'mona', photo: 'teacher-mona.jpg', name: 'د. منى السيد', subject: 'كيمياء', courses: 2, students: '9,800', rating: 4.8, bio: 'ماجستير كيمياء عضوية، متخصصة في شرح التجارب المعملية على الفيديو.', initials: 'مس' },
{ id: 'youssef', photo: 'teacher-youssef.jpg', name: 'م. يوسف عبد الرحمن', subject: 'برمجة', courses: 1, students: '4,600', rating: 4.7, bio: 'مهندس برمجيات، بيعلّم Python عملي بمشاريع حقيقية من أول درس.', initials: 'يع' },
{ id: 'heba', photo: 'teacher-heba.jpg', name: 'أ. هبة كمال', subject: 'لغة عربية', courses: 1, students: '7,100', rating: 4.6, bio: 'معلمة لغة عربية للثانوية، متخصصة في النحو والبلاغة بأسلوب مبسط.', initials: 'هك' },
{ id: 'elsheikh', photo: '', name: 'د. أحمد الشيخ', subject: 'معادلات', courses: 2, students: '18,600', rating: 4.9, bio: 'مدرّس المعادلات على المنصة: معادلات الدبلومات ومعادلات المعهد، بشرح خطوة بخطوة وحل نماذج الامتحانات.', initials: 'أش' },
{ id: 'sara', photo: '', name: 'أ. سارة منصور', subject: 'تمريض', courses: 1, students: '5,300', rating: 4.8, bio: 'مدرّبة تمريض، بتبدأ من الأساسيات والمصطلحات لحد المهارات العملية والعناية بالمريض.', initials: 'سم' },
{ id: 'karim', photo: '', name: 'م. كريم فتحي', subject: 'مساحة وخرائط', courses: 1, students: '3,900', rating: 4.7, bio: 'مهندس مساحة، بيشرح أجهزة المساحة والرفع المساحي وقراءة الخرائط بالتطبيق العملي.', initials: 'كف' },
{ id: 'noha', photo: '', name: 'م. نهى عادل', subject: 'حاسبات', courses: 1, students: '6,100', rating: 4.7, bio: 'مدرّبة حاسبات ومعلومات، من مكونات الجهاز والأوفيس لحد أساسيات الشبكات وحماية الحساب.', initials: 'نع' },
{ id: 'tarek', photo: '', name: 'أ. طارق حسين', subject: 'إدارة أعمال', courses: 1, students: '4,200', rating: 4.6, bio: 'محاضر إدارة أعمال، بيشرح وظائف الإدارة والتسويق والمحاسبة المبدئية بأمثلة من السوق.', initials: 'طح' },
{ id: 'hodaadel', photo: '', name: 'مس هدى عادل', subject: 'Novel', courses: 1, students: '5,600', rating: 4.7, bio: 'Novel ٣ ثانوي — تحليل الرواية فصلاً فصلاً وشخصياتها وأسئلة الامتحان.', initials: 'هع' }
  ],

  live: [
    { id: 'lv1', tid: 'ahmed', live: true, title: 'مراجعة لايف — الحركة الدورانية', teacher: 'د. أحمد الشريف', subject: 'فيزياء', viewers: 240, at: 'بدأ من ١٢ دقيقة', course: 'phys3', art: 'orbit' },
    { id: 'lv2', tid: 'mona', live: true, title: 'حل امتحان شامل — الكيمياء العضوية', teacher: 'د. منى السيد', subject: 'كيمياء', viewers: 168, at: 'بدأ من ٤٠ دقيقة', course: 'chem3', art: 'hex' }
  ],

  packages: [
    { id: 'sci', title: 'باقة العلوم', sub: 'فيزياء + كيمياء + أحياء', cov: 'assets/opt/covers/pkg-science.jpg', price: 2100, old: 2550, save: 450, courses: 3, hours: 37, featured: true, rating: '4.8',
      items: ['الكورسات الثلاثة كاملة', 'بنك أسئلة على كل باب', 'مراجعات نهائية مباشرة', 'ملخصات PDF قابلة للتحميل'] },
    { id: 'all', title: 'الباقة الشاملة', sub: 'كل كورسات الثانوية العامة', cov: 'assets/opt/covers/pkg-all.jpg', price: 3400, old: 4200, save: 800, courses: 7, hours: 70, featured: false, rating: '4.7',
      items: ['كل الكورسات على المنصة', 'متجر المذكرات بخصم 30٪', 'متابعة أسبوعية من المدرسين', 'أولوية في الدعم'] },
    { id: 'py', title: 'باقة البرمجة', sub: 'Python من الصفر للاحتراف', cov: 'assets/opt/covers/pkg-python.jpg', price: 1200, old: 1400, save: 200, courses: 1, hours: 16, featured: false, rating: '4.9',
      items: ['الكورس كامل', 'مشروعين عمليين', 'شهادة إتمام', 'تحديثات مجانية'] },
    { id: 'math', title: 'باقة الرياضيات', sub: 'رياضة بحتة + تطبيقية', cov: 'assets/opt/covers/pkg-math.jpg', price: 1800, old: 2200, save: 400, courses: 2, hours: 28, featured: false, rating: '4.8',
      items: ['الكورسين كاملين', 'بنك مسائل محلولة', 'مراجعة ليلة الامتحان', 'ملخصات PDF'] },
    { id: 'ar', title: 'باقة اللغة العربية', sub: 'نحو + بلاغة + أدب', cov: 'assets/opt/covers/pkg-arabic.jpg', price: 950, old: 1200, save: 250, courses: 1, hours: 14, featured: false, rating: '4.6',
      items: ['الكورس كامل', 'تدريبات على نمط الامتحان', 'تصحيح تعبيرات', 'شهادة إتمام'] },
    { id: 'pro', title: 'باقة البرمجة المتقدمة', sub: 'Python + مشاريع عملية', cov: 'assets/opt/covers/pkg-pro.jpg', price: 1600, old: 1950, save: 350, courses: 2, hours: 24, featured: false, rating: '4.9',
      items: ['كورسين برمجة', 'ثلاث مشاريع عملية', 'مراجعة كود من مهندس', 'شهادة معتمدة'] },
    { id: 'rev', title: 'باقة المراجعة النهائية', sub: 'مراجعات كل المواد قبل الامتحان', cov: 'assets/opt/covers/pkg-revision.jpg', price: 750, old: 950, save: 200, courses: 5, hours: 20, featured: false, rating: '4.7',
      items: ['مراجعة كل مادة', 'امتحانات سابقة بالحل', 'بث مباشر للأسئلة', 'ملخص نهائي'] },
    { id: 'phy3', title: 'مادة الفيزياء 3', sub: 'مع م. محمد حمادي · الترم الأول', cov: 'assets/opt/covers/pkg-physics3-v2.jpg', price: 1000, old: 1500, save: 500, courses: 1, hours: 18, featured: false, rating: '4.8',
      bullets: ['شرح كامل + ملازم', 'مراجعات نهائية', 'متابعة أسبوعية'] },
    { id: 'statics', title: 'مادة الاستاتيكا', sub: 'مع م. محمود نجم · الترم الأول', cov: 'assets/opt/covers/pkg-statics-v2.jpg', price: 900, old: 1500, save: 600, courses: 1, hours: 16, featured: false, rating: '4.7',
      bullets: ['شرح كامل + ملازم', 'مراجعات نهائية', 'متابعة أسبوعية'] },
    { id: 'engchem', title: 'مادة الكيمياء الهندسية', sub: 'مع م. محمد سرور · الترم الأول', cov: 'assets/opt/covers/pkg-engchem-v2.jpg', price: 900, old: 1500, save: 600, courses: 1, hours: 16, featured: false, rating: '4.7',
      bullets: ['شرح كامل + ملازم', 'مراجعات نهائية', 'متابعة أسبوعية'] },
    { id: 'g1', title: 'باقة أولى ثانوي', sub: 'تأسيس لكل المواد', cov: 'assets/opt/covers/pkg-g1.jpg', price: 1400, old: 1750, save: 350, courses: 4, hours: 30, featured: false, rating: '4.5',
      items: ['أربع كورسات تأسيس', 'متابعة شهرية', 'واجبات مصححة', 'دعم فني'] }
  ],

  notifications: [
    { icon: 'play', title: 'درس جديد في الفيزياء', body: 'د. أحمد الشريف أضاف «مسائل على الحركة الدورانية» — 31 دقيقة.', when: 'من ساعة', unread: true },
    { icon: 'award', title: 'وصلت لـ 50٪ في الفيزياء', body: 'كمّل النص التاني وتبقى خلصت الفصل الأول بالكامل.', when: 'من 3 ساعات', unread: true },
    { icon: 'users', title: 'مراجعة مباشرة الأحد 8 م', body: 'مراجعة الكهربية التيارية مع د. أحمد الشريف على المنصة.', when: 'أمس', unread: false },
    { icon: 'cart', title: 'خصم على باقة العلوم', body: 'خصم 450 ج.م على الباقة لو اشتركت قبل نهاية الشهر.', when: 'من يومين', unread: false },
    { icon: 'bell', title: 'تم تجديد اشتراكك', body: 'اشتراكك في كورس الفيزياء ساري لحد 30 يونيو 2027.', when: 'من 4 أيام', unread: false }
  ],

  store: [
    { id: 'ms1', title: 'طقم مساحة', sub: 'سترة فسفورية + خوذة بيضاء', cov: 'assets/opt/store/space-vest.jpg',
      gallery: ['assets/opt/store/space-vest.jpg', 'assets/opt/store/space-helmet.jpg'],
      price: 640, kind: 'لبس', art: 'uniform', sizes: true },
    { id: 'ns1', title: 'بالطو تمريض', sub: 'كحلي أو أبيض · S/M/L', cov: 'assets/opt/store/coat-navy.jpg',
      gallery: ['assets/opt/store/coat-navy.jpg', 'assets/opt/store/coat-white.jpg'],
      price: 380, kind: 'لبس', art: 'coat', sizes: true,
      colors: [{ id: 'navy', label: 'كحلي', hex: '#1d2b4f', img: 'assets/opt/store/coat-navy.jpg' },
               { id: 'white', label: 'أبيض', hex: '#f4f6f8', img: 'assets/opt/store/coat-white.jpg' }] },
    { id: 's1', title: 'بالطو تمريض — أزرق', sub: 'قطن · مقاسات S/M/L', cov: 'assets/opt/store/s1.jpg', price: 320, kind: 'لبس', art: 'coat', sizes: true },
    { id: 's2', title: 'يونيفورم قسم العلوم', sub: 'مريلة معمل · S/M/L', cov: 'assets/opt/store/s2.jpg', price: 260, kind: 'لبس', art: 'uniform', sizes: true },
    { id: 's3', title: 'خوذة مساحة — بيضاء', sub: 'بلاستيك مقوى · مقاس واحد', cov: 'assets/opt/store/s3.jpg', price: 180, kind: 'أدوات', art: 'helmet' },
    { id: 's4', title: 'كتاب الفيزياء الشامل', sub: 'ورق ٤٨٠ صفحة · ٢٠٢٦', cov: 'assets/opt/store/s4.jpg', price: 210, kind: 'كتب', art: 'book' },
    { id: 's5', title: 'مذكرة الأحياء — الوراثة', sub: 'PDF · 38 صفحة', cov: 'assets/opt/store/s5.jpg', price: 55, kind: 'مذكرات', art: 'notes' },
    { id: 's6', title: 'بنك أسئلة الكيمياء العضوية', sub: 'PDF · 62 سؤال', cov: 'assets/opt/store/s6.jpg', price: 60, kind: 'أسئلة', art: 'notes' },
    { id: 's7', title: 'طقم أقلام هندسية — ٥ قطع', sub: 'مسطرة · فرجار · قلم رصاص', cov: 'assets/opt/store/s7.jpg', price: 95, kind: 'أدوات', art: 'pens' },
    { id: 's8', title: 'ملخص اللغة العربية النهائي', sub: 'PDF · 20 صفحة', cov: 'assets/opt/store/s8.jpg', price: 40, kind: 'مذكرات', art: 'notes' }
  ],

  saved: [
    { title: 'ملخص الفيزياء — الفصل الأول', meta: 'PDF · 24 صفحة · 2.4 ميجا', date: '12 ديسمبر', kind: 'ملخص' },
    { title: 'ورقة مسائل الحركة الدورانية', meta: 'PDF · 6 صفحات · 1.1 ميجا', date: '10 ديسمبر', kind: 'مسائل' },
    { title: 'بنك أسئلة الكيمياء العضوية', meta: 'PDF · 62 سؤال · 3.2 ميجا', date: '4 ديسمبر', kind: 'أسئلة' },
    { title: 'شهادة إتمام كويز الفيزياء', meta: 'PDF · صفحة واحدة', date: '28 نوفمبر', kind: 'شهادة' }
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
  },

  /* طرق الدفع المصرية */
  pays: [
    { id: 'fawry', label: 'فوري', hint: 'كود دفع من أقرب منفذ', mark: 'fawry' },
    { id: 'card', label: 'فيزا', hint: 'بطاقة تنتهي بـ 4821', mark: 'visa' },
    { id: 'apple', label: 'Apple Pay', hint: 'بصمة الوش', mark: 'applepay' },
    { id: 'instapay', label: 'إنستاباي', hint: 'تحويل فوري من تطبيق بنكك', mark: 'instapay' },
    { id: 'vodafone', label: 'فودافون كاش', hint: 'محفظة الموبايل', mark: 'vodafone' },
    { id: 'telda', label: 'تيلدا', hint: 'بطاقة تيلدا', mark: 'telda' },
    { id: 'khatwa', label: 'محفظة منصة الخطوة', hint: 'رصيدك 350 ج.م · دفع فوري', mark: 'khatwa' }
  ],

  /* محادثة مساعد خطوة */
  chat: [
    { from: 'ai', text: 'أهلاً يا أحمد، أنا <b>مساعد خطوة</b>. أقدر أشرحلك أي درس، ألخّصلك اللي فات، أو أرشحلك الكورس اللي يناسب مستواك.' },
    { from: 'me', text: 'اشرحلي عزم القصور الذاتي ببساطة' },
    { from: 'ai', text: 'عزم القصور الذاتي هو <b>مقاومة الجسم</b> إنه يغيّر حركته الدورانية — زي ما الكتلة بتقاوم الحركة المستقيمة. كل ما الكتلة بعيدة عن محور الدوران، المقاومة تكبر.', formula: 'I = Σ m r²', actions: [['افتح الدرس ٣', 'lesson/phys3/3'], ['امتحنّي عليه', 'quiz/phys3']] },
    { from: 'me', text: 'وإيه الفرق بينه وبين العزم؟' },
    { from: 'ai', text: 'العزم (τ) هو <b>اللي بيحاول يلف الجسم</b>، وعزم القصور الذاتي هو <b>اللي بيقاوم اللف</b>. العلاقة بينهم زي F = ma بالظبط:', formula: 'τ = I α', actions: [['وريني مسألة محلولة', 'lesson/phys3/4']] }
  ],

  chatReplies: {
    'فين وقفت؟': 'وقفت عند <b>الدرس ٧ — توصيل المقاومات على التوالي والتوازي</b> في كورس الفيزياء. فاضلك ٣ دروس وتخلص الفصل التاني.',
    'لخّصلي الدرس': 'الدرس بيشرح ازاي نحسب المقاومة المكافئة: التوالي بجمع مباشر، والتوازي بمقلوب مجموع المقلوبات.',
    'أرشحلي كورس': 'على مستواك في علمي علوم، <b>باقة العلوم</b> أوفر: الفيزياء + الكيمياء + الأحياء بـ 2,100 ج.م بدل 2,550 ج.م.',
    'امتحنّي ٣ أسئلة': 'جاهز. هبدأ بسؤال في الحركة الدورانية: إيه اللي بيحصل لعزم القصور الذاتي لو نصف القطر اتضاعف؟'
  }
};
