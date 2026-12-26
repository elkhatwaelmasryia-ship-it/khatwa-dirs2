/* ============ Khatwa d19 — content (demo data) ============ */
window.D = {
  brand:['الخطوة أكاديمي','Khatwa Academy'],
  me:{
    name:['أحمد محمود','Ahmed Mahmoud'],
    phone:'0101 234 5678',
    grade:['الثالث الثانوي — علمي علوم','Grade 12 — Science'],
    points:365, hours:42, streak:9, courses:4, overall:68, balance:250
  },

  covers:{
    atom:['linear-gradient(150deg,#3C7DD2,#1B4E96 55%,#0A2F63)','atom'],
    flask:['linear-gradient(150deg,#5A56B8,#33307F 55%,#1A1856)','flask'],
    dna:['linear-gradient(150deg,#2E93AC,#14647C 55%,#083A49)','dna'],
    code:['linear-gradient(150deg,#4E86C9,#255F9E 55%,#0E3560)','code'],
    math:['linear-gradient(150deg,#6E7FC4,#3B4A96 55%,#1B2359)','target'],
    globe:['linear-gradient(150deg,#5A6B8C,#33415C 55%,#18202E)','globe'],
    book:['linear-gradient(150deg,#3F7BA8,#1E5580 55%,#0A2E4C)','book2']
  },

  teachers:[
    {id:'t1',n:['أ. كريم عبد الله','K. Abdallah'],s:['فيزياء','Physics'],av:'g6',rate:4.9,st:2480,c:4,v:true,
     bio:['ماجستير في الفيزياء التطبيقية، 14 سنة في تدريس الثانوية العامة. بيشرح بالرسم والتحليل قبل الحفظ، ومعدّل تحسّن طلابه في الامتحان النهائي 3.4 درجة.','MSc in applied physics, 14 years teaching Grade 12. Explains through diagrams and reasoning before memorising.']},
    {id:'t2',n:['د. منى السيد','M. El-Sayed'],s:['كيمياء','Chemistry'],av:'g2',rate:4.8,st:1940,c:3,v:true,
     bio:['دكتوراه في الكيمياء العضوية. بتربط كل تفاعل بتجربة عملية وبمسائل من امتحانات السنين، ومحاضراتها مسجّلة بجودة استوديو.','PhD in organic chemistry. Links every reaction to a lab and to past-exam problems.']},
    {id:'t3',n:['أ. هدى فتحي','H. Fathy'],s:['أحياء','Biology'],av:'g3',rate:4.9,st:1620,c:3,v:true,
     bio:['ماجستير في علم الأحياء الدقيقة، 11 سنة تدريس. منهجها مبني على الرسوم التوضيحية والخرائط الذهنية بدل الحفظ.','MSc in microbiology, 11 years. Builds her method on diagrams and mind maps instead of memorising.']},
    {id:'t4',n:['م. يوسف عادل','Y. Adel'],s:['برمجة','Programming'],av:'g4',rate:4.7,st:3120,c:5,v:true,
     bio:['مهندس برمجيات وخرّيج هندسة حاسبات. بيدرّس Python من الصفر بمشاريع حقيقية، وآخر كل فصل مشروع بيتقيّم بالكود.','Software engineer. Teaches Python from scratch with real projects and code review.']},
    {id:'t5',n:['أ. طارق زكي','T. Zaki'],s:['رياضيات','Mathematics'],av:'g5',rate:4.8,st:2050,c:4,v:false,
     bio:['مدرس رياضيات بحتة، 9 سنوات. بيركّز على أسلوب الحل خطوة بخطوة وأخطاء الطلبة المتكررة في الامتحان.','Pure mathematics, 9 years. Focuses on step-by-step solutions and recurring exam mistakes.']},
    {id:'t6',n:['أ. سارة منصور','S. Mansour'],s:['إنجليزي','English'],av:'g2',rate:4.6,st:1180,c:2,v:false,
     bio:['مدرّسة لغة إنجليزية، 7 سنوات مع مناهج المدارس اللغات. تركيز على القواعد والتعبير وسؤال القطعة.','English teacher, 7 years with language-school curricula.']}
  ],

  courses:[
    {id:'c1',t:['فيزياء — الثالث الثانوي','Physics — Grade 12'],sub:['المنهج كامل + حلّ امتحانات 2020–2026','Full curriculum + 2020–2026 exams'],
     tag:['فيزياء','Physics'],cov:'atom',tch:'t1',rate:4.9,revs:214,st:2480,lessons:24,hours:13,price:650,old:900,
     enrolled:true,progress:62,last:['الحركة الدائرية — المسائل المركّبة','Circular motion — combined problems'],
     chapters:[
       {t:['الكهرباء التيارية','Current electricity'],lessons:[
         {t:['التيار الكهربي وقانون أوم','Current and Ohm\u2019s law'],d:'18:40',done:true},
         {t:['المقاومات على التوالي والتوازي','Series and parallel resistors'],d:'22:10',done:true},
         {t:['الدوائر المركّبة وحل المسائل','Combined circuits'],d:'26:05',done:true}
       ]},
       {t:['الحركة الدائرية','Circular motion'],lessons:[
         {t:['السرعة الزاوية والخطية','Angular and linear velocity'],d:'19:20',done:true},
         {t:['العجلة المركزية','Centripetal acceleration'],d:'21:35',done:true},
         {t:['الحركة الدائرية — المسائل المركّبة','Circular motion — combined problems'],d:'24:50',done:false},
         {t:['مراجعة الفصل','Chapter review'],d:'15:15',done:false}
       ]},
       {t:['المجال المغناطيسي','Magnetic field'],lessons:[
         {t:['المجال حول سلك مستقيم','Field around a straight wire'],d:'20:00',done:false},
         {t:['ملف لولبي وقانون أمبير','Solenoid and Ampère\u2019s law'],d:'23:30',done:false},
         {t:['مسائل الامتحان','Exam problems'],d:'27:40',done:false}
       ]}
     ]},
    {id:'c2',t:['كيمياء — الثالث الثانوي','Chemistry — Grade 12'],sub:['الكيمياء العضوية + الاتزان','Organic chemistry + equilibrium'],
     tag:['كيمياء','Chemistry'],cov:'flask',tch:'t2',rate:4.8,revs:186,st:1940,lessons:28,hours:16,price:700,old:950,
     enrolled:true,progress:41,last:['الاتزان الكيميائي — قاعدة لوشاتيليه','Chemical equilibrium — Le Chatelier'],
     chapters:[
       {t:['الاتزان الكيميائي','Chemical equilibrium'],lessons:[
         {t:['مفهوم الاتزان','The idea of equilibrium'],d:'17:50',done:true},
         {t:['قاعدة لوشاتيليه','Le Chatelier\u2019s principle'],d:'21:15',done:true},
         {t:['ثابت الاتزان Kc','The equilibrium constant Kc'],d:'24:00',done:false}
       ]},
       {t:['الكيمياء العضوية','Organic chemistry'],lessons:[
         {t:['الألكانات والألكينات','Alkanes and alkenes'],d:'22:35',done:false},
         {t:['الكحولات والأحماض','Alcohols and acids'],d:'25:10',done:false}
       ]}
     ]},
    {id:'c3',t:['أحياء — الثالث الثانوي','Biology — Grade 12'],sub:['الجهاز العصبي والمناعة','Nervous system and immunity'],
     tag:['أحياء','Biology'],cov:'dna',tch:'t3',rate:4.9,revs:143,st:1620,lessons:22,hours:12,price:600,old:800,
     enrolled:false,progress:0,
     chapters:[
       {t:['الجهاز العصبي','Nervous system'],lessons:[
         {t:['الخلية العصبية','The neuron'],d:'16:40',done:false},
         {t:['الجهد الكهربي الغشائي','Membrane potential'],d:'19:25',done:false},
         {t:['السيالة العصبية','Nerve impulses'],d:'21:00',done:false}
       ]},
       {t:['المناعة','Immunity'],lessons:[
         {t:['خطوط الدفاع الأولى','First lines of defence'],d:'18:15',done:false},
         {t:['الاستجابة المناعية','Immune response'],d:'22:40',done:false}
       ]}
     ]},
    {id:'c4',t:['برمجة Python من الصفر','Python from scratch'],sub:['مشاريع عملية + مراجعة كود','Hands-on projects + code review'],
     tag:['برمجة','Programming'],cov:'code',tch:'t4',rate:4.7,revs:352,st:3120,lessons:30,hours:18,price:850,old:1200,
     enrolled:true,progress:85,last:['الدوال والمكتبات','Functions and modules'],
     chapters:[
       {t:['الأساسيات','Fundamentals'],lessons:[
         {t:['المتغيّرات وأنواع البيانات','Variables and data types'],d:'14:20',done:true},
         {t:['الشروط والحلقات','Conditions and loops'],d:'18:10',done:true},
         {t:['القوائم والقواميس','Lists and dictionaries'],d:'20:35',done:true}
       ]},
       {t:['الدوال والوحدات','Functions and modules'],lessons:[
         {t:['الدوال والمكتبات','Functions and modules'],d:'22:00',done:true},
         {t:['الأخطاء والاستثناءات','Errors and exceptions'],d:'17:45',done:true},
         {t:['مشروع: برنامج درجات','Project: a grading tool'],d:'28:30',done:false}
       ]}
     ]},
    {id:'c5',t:['رياضيات بحتة — تفاضل وتكامل','Pure maths — calculus'],sub:['النهايات والتفاضل والتكامل','Limits, differentiation, integration'],
     tag:['رياضيات','Maths'],cov:'math',tch:'t5',rate:4.8,revs:129,st:2050,lessons:26,hours:14,price:680,old:900,
     enrolled:false,progress:0,
     chapters:[
       {t:['النهايات والاتصال','Limits and continuity'],lessons:[
         {t:['حساب النهايات','Evaluating limits'],d:'19:00',done:false},
         {t:['الاتصال','Continuity'],d:'17:20',done:false}
       ]},
       {t:['التفاضل','Differentiation'],lessons:[
         {t:['قواعد الاشتقاق','Derivative rules'],d:'23:15',done:false},
         {t:['تطبيقات التفاضل','Applications'],d:'25:40',done:false}
       ]}
     ]},
    {id:'c6',t:['إنجليزي — الثالث الثانوي','English — Grade 12'],sub:['قواعد + قطعة + تعبير','Grammar, comprehension, writing'],
     tag:['إنجليزي','English'],cov:'globe',tch:'t6',rate:4.6,revs:88,st:1180,lessons:18,hours:9,price:520,old:700,
     enrolled:false,progress:0,
     chapters:[
       {t:['Grammar','Grammar'],lessons:[
         {t:['Tenses in context','Tenses in context'],d:'16:10',done:false},
         {t:['Conditionals','Conditionals'],d:'18:30',done:false}
       ]},
       {t:['Reading & writing','Reading & writing'],lessons:[
         {t:['Comprehension strategy','Comprehension strategy'],d:'20:05',done:false},
         {t:['Writing a paragraph','Writing a paragraph'],d:'19:15',done:false}
       ]}
     ]}
  ],

  packages:[
    {id:'p1',n:['باقة العلوم','Science bundle'],d:['فيزياء + كيمياء + أحياء','Physics + Chemistry + Biology'],
     price:1450,old:1900,items:['3 كورسات كاملة','24/7 دعم فني','ملفات ومذكرات PDF','متابعة أسبوعية'],cls:'hot',ribbon:['الأكثر طلبًا','Most chosen']},
    {id:'p2',n:['باقة الثانوية الكاملة','Full Grade 12 bundle'],d:['كل المواد العلمية + الرياضيات','All science subjects + maths'],
     price:1950,old:2800,items:['5 كورسات كاملة','حلّ امتحانات 7 سنين','جروب مراجعة مباشر','تقارير لولي الأمر'],cls:'',ribbon:['أفضل قيمة','Best value']},
    {id:'p3',n:['باقة البرمجة','Programming bundle'],d:['Python + مشاريع عملية','Python + hands-on projects'],
     price:890,old:1200,items:['كورس Python كامل','3 مشاريع بمراجعة كود','شهادة إتمام','دعم في الجروب'],cls:'alt2',ribbon:[]}
  ],

  products:[
    {id:'s1',t:['مذكرة الفيزياء — ملخّص الفصول','Physics booklet — chapter summaries'],m:['72 صفحة · طبعة 2026','72 pages · 2026 edition'],price:120,cov:'atom'},
    {id:'s2',t:['بنك أسئلة الكيمياء','Chemistry question bank'],m:['480 سؤال بالإجابات','480 questions with answers'],price:150,cov:'flask'},
    {id:'s3',t:['أطلس الأحياء المصوّر','Illustrated biology atlas'],m:['رسوم كاملة الملوّن','Full-colour diagrams'],price:95,cov:'dna'},
    {id:'s4',t:['كورس Python — ملزمة المشاريع','Python projects workbook'],m:['12 مشروع خطوة بخطوة','12 guided projects'],price:80,cov:'code'}
  ],

  notifs:[
    {id:'n1',ic:'play',t:['درس جديد في الفيزياء','New lesson in Physics'],p:['تم رفع «الحركة الدائرية — المسائل المركّبة» جاهز للمشاهدة.','Circular motion — combined problems is now available.'],time:['قبل ساعتين','2 hours ago'],unread:true},
    {id:'n2',ic:'medal',t:['نتيجة الكويز: 8 من 10','Quiz result: 8 of 10'],p:['ممتاز. راجع سؤال المجال المغناطيسي تاني.','Well done. Review the magnetic-field question.'],time:['أمس','Yesterday'],unread:true},
    {id:'n3',ic:'gift',t:['خصم 20% على باقة العلوم','20% off the Science bundle'],p:['العرض ساري لحد 31 ديسمبر.','Offer ends 31 December.'],time:['أمس','Yesterday'],unread:false},
    {id:'n4',ic:'calendar',t:['امتحان الشهر يوم 4 يناير','Monthly exam on 4 January'],p:['الكويز مفتوح من 6 مساءً لحد 10 مساءً.','The quiz opens 6 PM until 10 PM.'],time:['قبل 3 أيام','3 days ago'],unread:false},
    {id:'n5',ic:'support',t:['رد فريق الدعم','Support replied'],p:['تم حل مشكلة تشغيل الفيديو على الآيفون.','The iPhone playback issue is resolved.'],time:['قبل 5 أيام','5 days ago'],unread:false}
  ],

  txns:[
    {t:['اشتراك باقة العلوم','Science bundle'],d:['24 ديسمبر','24 Dec'],a:'-1450',plus:false},
    {t:['شحن محفظة — فودافون كاش','Wallet top-up — Vodafone Cash'],d:['20 ديسمبر','20 Dec'],a:'+500',plus:true},
    {t:['شراء مذكرة الفيزياء','Physics booklet'],d:['12 ديسمبر','12 Dec'],a:'-120',plus:false},
    {t:['نقاط الخطوة — 365 نقطة','Khatwa points — 365'],d:['8 ديسمبر','8 Dec'],a:'+250',plus:true}
  ],

  quiz:{
    title:['كويز الفيزياء — الحركة الدائرية','Physics quiz — circular motion'],
    qs:[
      {q:['جسم بيتحرك في مسار دائري نصف قطره 2 متر بسرعة ثابتة 4 م/ث. العجلة المركزية تساوي:','A body moves on a circle of radius 2 m at a constant 4 m/s. Its centripetal acceleration is:'],
       o:['4 م/ث²','8 م/ث²','16 م/ث²','2 م/ث²'],a:1},
      {q:['السرعة الزاوية لجسم بيكمّل دورة كاملة في 4 ثوانٍ تساوي:','The angular velocity of a body completing one revolution in 4 s is:'],
       o:['π/2 راد/ث','π راد/ث','2π راد/ث','4π راد/ث'],a:0},
      {q:['لو السرعة ثابتة في المقدار والمسار دائري، فالاتجاه:','If speed is constant on a circular path, the direction of velocity:'],
       o:['ثابت','بيتغيّر باستمرار','بيزيد','بيقل'],a:1},
      {q:['العجلة المركزية بتتجه دائمًا:','Centripetal acceleration always points:'],
       o:['بعيدًا عن المركز','في اتجاه الحركة','نحو مركز الدائرة','لأعلى'],a:2},
      {q:['لو نصف القطر اتضاعف والسرعة ثابتة، العجلة المركزية:','If the radius doubles at constant speed, centripetal acceleration:'],
       o:['بتتضاعف','بتقل للنص','بتفضل زي ما هي','بتبقى صفر'],a:1}
    ]
  },

  weekly:[
    {d:['س','S'],v:35},{d:['ح','M'],v:62},{d:['ن','T'],v:48},{d:['ث','W'],v:80},
    {d:['ر','T'],v:55},{d:['خ','F'],v:22},{d:['ج','S'],v:68}
  ],

  subjects:[
    {n:['فيزياء','Physics'],p:62,cov:'atom'},
    {n:['كيمياء','Chemistry'],p:41,cov:'flask'},
    {n:['أحياء','Biology'],p:18,cov:'dna'},
    {n:['برمجة','Programming'],p:85,cov:'code'}
  ],

  admin:{kpis:[
      {k:['الطلاب النشطين','Active students'],v:'12,480',d:['+8.4% هذا الشهر','+8.4% this month']},
      {k:['الإيراد (ديسمبر)','Revenue (Dec)'],v:'184,300',d:['+12.1% عن نوفمبر','+12.1% vs Nov']},
      {k:['نسبة إكمال الدروس','Lesson completion'],v:'73%',d:['+3.2 نقطة','+3.2 pts']},
      {k:['متوسط التقييم','Average rating'],v:'4.8',d:['من 2,140 تقييم','from 2,140 reviews']}
    ],
    students:[
      {n:['أحمد محمود','Ahmed Mahmoud'],s:['الثالث الثانوي','Grade 12'],p:68},
      {n:['ملك سامي','Malak Samy'],s:['الثالث الثانوي','Grade 12'],p:91},
      {n:['يوسف إبراهيم','Youssef Ibrahim'],s:['الثاني الثانوي','Grade 11'],p:54},
      {n:['نور الدين حسن','Nour Hassan'],s:['الثالث الثانوي','Grade 12'],p:37}
    ]
  },

  faq:[
    {q:['إزاي أشترك في كورس؟','How do I subscribe to a course?'],a:['افتح صفحة الكورس واضغط «اشترك في الكورس»، وبعدها اختار طريقة الدفع: فودافون كاش، إنستا باي، فيزا أو المحفظة. الكورس بيفتح فورًا بعد الدفع.','Open the course page, tap Subscribe, then pick a payment method: Vodafone Cash, InstaPay, Visa or your wallet. Access opens right after payment.']},
    {q:['الفيديو مش بيفتح عندي','A video will not play'],a:['جرّب تقفل التطبيقات التانية وتعيد فتح الدرس. لو المشكلة كمّلت، كلّم الدعم من نفس الشاشة وهنرد في أقل من ساعة.','Close other apps and reopen the lesson. If it continues, contact support from the same screen; we reply within an hour.']},
    {q:['أقدر أسترجع فلوسي؟','Can I get a refund?'],a:['الاسترجاع متاح خلال 7 أيام من الاشتراك لو اتفرّجت على أقل من 20% من الكورس.','Refunds are available within 7 days of subscribing if you have watched less than 20% of the course.']},
    {q:['الشهادة بتطلع إمتى؟','When do I get a certificate?'],a:['بعد إكمال 100% من دروس الكورس ونجاح الكويز النهائي، الشهادة بتظهر في «تقدّمي» جاهزة للتحميل.','After completing 100% of the lessons and passing the final quiz, the certificate appears in Progress, ready to download.']}
  ]
};
