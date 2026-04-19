export type Course = {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  oldPrice?: number;
  durationHours: number;
  level: string;
  image: string;
  featured?: boolean;
  startsAt: string;
  rating: number;
  students: number;
  seatsLeft: number;
  includes: string[];
  outcomes: string[];
  syllabus: { title: string; items: string[] }[];
};

export const courses: Course[] = [
  {
    id: 1,
    slug: 'step-basic-feb-2026',
    title: 'ستيب الأساسية – فبراير 2026',
    shortDescription: '50 نموذجًا، 14 محاضرة، 1300 كلمة متكررة، وخطة مذاكرة شخصية.',
    description:
      'مسار تأسيسي منظم لطلاب STEP يشمل القراءة والقواعد والاستماع وإدارة الوقت، مع وصول 90 يومًا ودعم مباشر وتقارير تقدم.',
    price: 399,
    oldPrice: 499,
    durationHours: 32,
    level: 'مبتدئ',
    image: '/official/course-general.jpg',
    featured: true,
    startsAt: '2026-05-01',
    rating: 4.8,
    students: 2100,
    seatsLeft: 12,
    includes: ['14 محاضرة تعليمية', '50 نموذجًا تدريبيًا', 'ملف 1300 كلمة متكررة', 'تقارير أسبوعية', 'وصول 90 يومًا'],
    outcomes: ['تأسيس قوي', 'وضوح في الأقسام الأربعة', 'تقليل الأخطاء', 'تنظيم وقت الحل'],
    syllabus: [
      { title: 'الأساسيات', items: ['قراءة', 'قواعد', 'استماع', 'إدارة الوقت'] },
      { title: 'التطبيق', items: ['نماذج متكررة', 'تحليل الأخطاء', 'خطة أسبوعية'] },
    ],
  },
  {
    id: 2,
    slug: 'step-premium-march-2026',
    title: 'ستيب المميزة – مارس 2026',
    shortDescription: '12 محاضرة مباشرة، 50 نموذجًا محاكيًا، مستشار تدريبي شخصي، ومراجعات إضافية.',
    description:
      'باقة مميزة مكثفة لرفع الأداء بثقة من خلال مجموعات صغيرة، متابعة أسبوعية، مذكرات شرح، واختبارات تجريبية مجانية عبر الموقع.',
    price: 599,
    oldPrice: 749,
    durationHours: 40,
    level: 'متوسط إلى متقدم',
    image: '/official/course-premium.jpg',
    featured: true,
    startsAt: '2026-05-15',
    rating: 4.9,
    students: 1280,
    seatsLeft: 7,
    includes: ['12 محاضرة مباشرة', '50 نموذجًا محاكيًا', 'مذكرات ونماذج متكررة', 'جلسات مراجعة', 'خطة مذاكرة شخصية'],
    outcomes: ['جاهزية يوم الاختبار', 'سرعة أعلى في الحل', 'ثقة أكبر', 'تقييم أسبوعي واضح'],
    syllabus: [
      { title: 'الاستراتيجية', items: ['تشخيص المستوى', 'خطة مذاكرة', 'توزيع الجهد'] },
      { title: 'رفع الأداء', items: ['نماذج حديثة', 'تحليل أخطاء', 'مراجعات مركزة'] },
    ],
  },
  {
    id: 3,
    slug: 'step-premium-private-april-2026',
    title: 'ستيب PREMIUM البرايفت – إبريل 2026',
    shortDescription: 'مسار برايفت عالي القيمة بمتابعة فردية ونماذج حديثة للوصول لدرجات مرتفعة.',
    description:
      'برنامج متخصص للطالب الذي يريد متابعة أقرب، تحليل أسبوعي، خطة يومية، وتوجيه مباشر للوصول إلى أعلى درجة ممكنة.',
    price: 1499,
    oldPrice: 1799,
    durationHours: 52,
    level: 'طموح 85+',
    image: '/official/course-banner.jpg',
    featured: true,
    startsAt: '2026-05-20',
    rating: 5,
    students: 320,
    seatsLeft: 3,
    includes: ['جلسات خاصة', 'متابعة فردية', 'نماذج حديثة جدًا', 'تقارير أداء', 'خطة يومية'],
    outcomes: ['تركيز على الفجوات', 'تحسين مستمر', 'إغلاق نقاط الضعف', 'جاهزية قصوى'],
    syllabus: [
      { title: 'تشخيص عالي الدقة', items: ['تحديد الهدف', 'قياس الفجوات', 'تخطيط أسبوعي'] },
      { title: 'تدريب هجومي', items: ['محاكاة كاملة', 'جلسات مراجعة', 'قياس تحسن'] },
    ],
  },
  {
    id: 4,
    slug: 'question-bank-2026',
    title: 'بنك أسئلة STEP 2026',
    shortDescription: 'وصول إلى بنك أسئلة مكثف مع شرح وتتبع تقدم ووضع تدريب وامتحان.',
    description:
      'منتج رقمي سريع للطلاب الذين يريدون التدريب العملي على أسئلة كثيرة مع فلترة حسب القسم والصعوبة.',
    price: 149,
    oldPrice: 199,
    durationHours: 12,
    level: 'كل المستويات',
    image: '/official/course-jan.jpg',
    startsAt: '2026-05-01',
    rating: 4.7,
    students: 1640,
    seatsLeft: 99,
    includes: ['500+ سؤال', 'وضع تدريب', 'وضع امتحان', 'تتبع تقدم', 'شروحات مختصرة'],
    outcomes: ['سرعة أعلى', 'تكرار أكثر', 'قياس الأداء', 'جاهزية أقوى'],
    syllabus: [
      { title: 'التدريب الذكي', items: ['فلترة بحسب القسم', 'الصعوبة', 'الإجابات المشروحة'] },
      { title: 'التحليل', items: ['تقارير تقدم', 'توصيات', 'طباعة النتائج'] },
    ],
  },
  {
    id: 5,
    slug: 'free-step-course',
    title: 'دورة STEP المجانية',
    shortDescription: 'مدخل مجاني قبل الاشتراك يساعدك تعرف الأسلوب والمستوى المناسب.',
    description:
      'محتوى مجاني لبناء الثقة قبل الشراء، مناسب لتجربة أسلوب أكاديمية عايد وفهم أساسيات الاختبار.',
    price: 0,
    durationHours: 4,
    level: 'بداية الرحلة',
    image: '/official/course-banner.jpg',
    startsAt: '2026-04-20',
    rating: 4.8,
    students: 3000,
    seatsLeft: 999,
    includes: ['مدخل مجاني', 'شرح تمهيدي', 'توجيه للدورة الأنسب'],
    outcomes: ['اختيار أفضل', 'فهم الرحلة', 'رفع الثقة'],
    syllabus: [{ title: 'ابدأ صح', items: ['فهم الاختبار', 'نصائح البداية', 'ترشيح الدورة'] }],
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}
