export type StepUniversityRequirement = {
  entity: string;
  score: string;
  note: string;
  source: string;
};

export const stepExamInfo = {
  title: 'اختبار STEP 2026',
  fullName: 'Standardized Test of English Proficiency',
  officialRegistrationUrl: 'https://qiyas.sa/',
  officialInfo: 'https://qiyas.sa/',
  summary:
    'اختبار STEP هو اختبار محوسب لقياس كفايات اللغة الإنجليزية لغير الناطقين بها داخل المملكة، ويغطي القراءة والقواعد والاستماع والتحليل الكتابي، ويُستخدم في القبول الجامعي، البرامج التدريبية، وبعض المسارات الوظيفية.',
  sections: [
    { name: 'Reading', weight: '40%', description: 'فهم المقروء، الفكرة العامة، الاستدلال، المفردات في السياق.' },
    { name: 'Grammar', weight: '30%', description: 'القواعد، التراكيب، الأزمنة، بنية الجملة، واختيار الصياغة الصحيحة.' },
    { name: 'Listening', weight: '20%', description: 'فهم المسموع، التقاط الفكرة الأساسية، التفاصيل، وكلمات التحول.' },
    { name: 'Writing Analysis', weight: '10%', description: 'تحليل كتابي، الربط بين الجمل، البناء المنطقي، وفهم جودة الفقرة.' },
  ],
  facts: [
    'الاختبار محوسب ومتاح على مدار العام عبر قياس.',
    'الحضور قبل الموعد بـ 20 دقيقة.',
    'الأسئلة من نوع الاختيار من متعدد.',
    'النتيجة صالحة لمدة 3 سنوات.',
    'يمكن التقديم عدة مرات مع انتظار شهر كامل بين المحاولات.',
  ],
  logistics: [
    { label: 'الرسوم داخل المملكة', value: '150 ر.س' },
    { label: 'الرسوم خارج المملكة', value: '200 ر.س' },
    { label: 'المدة التقريبية', value: '2:45 ساعة' },
    { label: 'نمط الاختبار', value: 'محوسب / اختيار من متعدد' },
  ],
  bookingAlerts: [
    'التسجيل متاح طوال العام، لكن المقاعد القريبة من فترات القبول قد تُحجز سريعًا.',
    'احجز بدري لو عندك تقديم جامعة أو جهة تدريبية خلال مايو – يوليو.',
    'لا تعتمد على آخر أسبوع قبل احتياج الدرجة؛ خذ هامش للمحاولة الثانية عند الحاجة.',
    'راجع متطلبات الجهة المستهدفة لأن الحد الأدنى يختلف حسب البرنامج والكلية.',
  ],
};

export const officialRequirementRows: StepUniversityRequirement[] = [
  {
    entity: 'الجامعة السعودية الإلكترونية',
    score: '76+',
    note: 'شرط منشور لعدد من برامج الدراسات العليا.',
    source: 'https://seu.edu.sa/gs/en/admission-requirements/',
  },
  {
    entity: 'جامعة الملك سعود',
    score: '60+ / قد يكون أعلى',
    note: 'مذكور كحد أدنى ببعض البرامج، مع إمكانية طلب درجة أعلى من القسم.',
    source: 'http://graduatestudies.ksu.edu.sa/en/node/859',
  },
  {
    entity: 'جامعة الملك فهد للبترول والمعادن',
    score: '65+',
    note: 'مذكور في مسارات القبول الجديدة.',
    source: 'https://admissions.kfupm.edu.sa/en/new-admission/new-admission-detail/admissions-tracks',
  },
  {
    entity: 'جامعة الإمام عبدالرحمن بن فيصل',
    score: '80+',
    note: 'مذكور للإعفاء/التسكين في الإنجليزية العامة.',
    source: 'https://www.iau.edu.sa/en/administration/deanships/deanship-of-preparatory-year-and-supporting-studies/orientation-program/students-placement-and-exemption-from-general-english-1-and-2',
  },
  {
    entity: 'جامعة الملك عبدالعزيز',
    score: 'حسب البرنامج',
    note: 'تطلب TOEFL أو ما يعادله في IELTS أو STEP وفق متطلبات البرنامج.',
    source: 'https://kau.edu.sa/page/graduate-studies-admission-procedures',
  },
  {
    entity: 'أرامكو - برامج طلابية',
    score: 'شهادة لغة مطلوبة',
    note: 'تقبل شهادة IELTS أو TOEFL أو STEP دون درجة ظاهرة في الصفحة المرجعية.',
    source: 'https://www.aramco.com/en/careers/for-saudi-applicants/student-opportunities/high-school-students',
  },
];

export const academyTrustContent = {
  stats: [
    { label: 'متعلم عربي', value: '141,000+' },
    { label: 'شهادة تدريبية', value: '200,000+' },
    { label: 'نسبة نجاح مستهدفة', value: '95%' },
    { label: 'تقييمات قوية', value: '5★' },
  ],
  courseSignals: [
    'ستيب الأساسية – فبراير 2026',
    'ستيب المميزة – مارس 2026',
    'ستيب PREMIUM البرايفت – إبريل 2026',
    'اختبار تحديد المستوى المجاني (ستيب)',
    'دورة STEP المجانية',
  ],
  realReviews: [
    {
      name: 'سياف',
      course: 'إختبار تحديد المستوى المجاني (ستيب)',
      text: 'دوره ممتازه وقبل لا تشترك جرب المجانيه وشوف اذا مناسبتك',
    },
    {
      name: 'حنان عبدالله',
      course: 'دورة STEP المجانية',
      text: 'استفدت والله وتحمست اشترك',
    },
    {
      name: 'HAMDI ALGARNI',
      course: 'ستيب الأساسية – يناير 2026',
      text: 'محتوى شامل لكل اقسام اختبار ستيب ، فريق العمل متميز .',
    },
    {
      name: 'Sama',
      course: 'ستيب المميزة – فبراير 2026',
      text: 'من افضل دورات الي ممكن تدخلها للستيب لو أنت صفر إنجليزي (بس اهم شي تعرف الحروف) يطلعوك 100ستيب',
    },
  ],
};

export const countdownWindows = [
  { month: 'مايو 2026', date: '2026-05-01', label: 'نافذة مناسبة للحجز المبكر' },
  { month: 'يونيو 2026', date: '2026-06-01', label: 'فترة ضغط عالية للقبول والرفع' },
  { month: 'يوليو 2026', date: '2026-07-01', label: 'نافذة مهمة قبل بعض المواعيد الأكاديمية' },
];
