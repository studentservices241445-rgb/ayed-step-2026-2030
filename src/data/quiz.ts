export type QuizQuestion = {
  id: number;
  section: 'reading' | 'grammar' | 'listening' | 'writing';
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

const placementQuestions: QuizQuestion[] = [
  { id: 1, section: 'reading', question: 'Choose the best title for a passage about managing study time.', options: ['Time management for students', 'How to play sports', 'Cooking tips', 'Travel in Europe'], answer: 'Time management for students', explanation: 'العنوان الصحيح يعكس الفكرة العامة للمقطع.' },
  { id: 2, section: 'reading', question: 'A synonym of “essential” is…', options: ['optional', 'necessary', 'random', 'empty'], answer: 'necessary', explanation: 'Essential = necessary.' },
  { id: 3, section: 'reading', question: 'The writer mentions mock exams mainly to…', options: ['save money', 'build confidence', 'avoid study', 'change colleges'], answer: 'build confidence', explanation: 'المغزى هو اكتساب الثقة قبل الاختبار الحقيقي.' },
  { id: 4, section: 'reading', question: 'If a paragraph describes causes and effects, the best strategy is…', options: ['memorize every word', 'identify connectors', 'skip the passage', 'translate the title only'], answer: 'identify connectors', explanation: 'الربط بين السبب والنتيجة يعتمد على الكلمات الدالة.' },
  { id: 5, section: 'reading', question: 'The word “achieve” is closest to…', options: ['reach', 'hide', 'cancel', 'borrow'], answer: 'reach', explanation: 'Achieve تعني يحقق أو يصل إلى.' },
  { id: 6, section: 'reading', question: 'What is the purpose of skimming?', options: ['learn grammar deeply', 'get the main idea quickly', 'memorize vocabulary', 'check punctuation'], answer: 'get the main idea quickly', explanation: 'Skimming لالتقاط الفكرة العامة بسرعة.' },
  { id: 7, section: 'reading', question: 'The pronoun “they” refers to…', options: ['students', 'books', 'teachers', 'rooms'], answer: 'students', explanation: 'يتم تحديد المرجع من أقرب اسم مناسب في السياق.' },
  { id: 8, section: 'reading', question: 'Choose the strongest concluding sentence.', options: ['That is a chair.', 'Therefore, consistent practice is the key to success in STEP.', 'Blue is nice.', 'Many things happen.'], answer: 'Therefore, consistent practice is the key to success in STEP.', explanation: 'الخاتمة الجيدة تربط الفكرة الرئيسية بالنتيجة.' },
  { id: 9, section: 'grammar', question: 'She ___ to class every day.', options: ['go', 'goes', 'going', 'gone'], answer: 'goes', explanation: 'فاعل مفرد في المضارع البسيط يأخذ s.' },
  { id: 10, section: 'grammar', question: 'If I ___ more time, I would study listening.', options: ['have', 'had', 'has', 'having'], answer: 'had', explanation: 'Second conditional: If + past simple.' },
  { id: 11, section: 'grammar', question: 'They have lived here ___ 2020.', options: ['for', 'since', 'at', 'from'], answer: 'since', explanation: 'Since تستخدم مع نقطة بداية زمنية.' },
  { id: 12, section: 'grammar', question: 'Choose the correct sentence.', options: ['He don’t like tea.', 'He doesn’t likes tea.', 'He doesn’t like tea.', 'He not like tea.'], answer: 'He doesn’t like tea.', explanation: 'بعد does not يأتي الفعل بصيغته الأساسية.' },
  { id: 13, section: 'grammar', question: 'The book ___ on the table yesterday.', options: ['is', 'was', 'were', 'be'], answer: 'was', explanation: 'الماضي المفرد مع book هو was.' },
  { id: 14, section: 'grammar', question: 'By next week, we ___ the course.', options: ['finish', 'finished', 'will have finished', 'finishing'], answer: 'will have finished', explanation: 'هذا مستقبل تام.' },
  { id: 15, section: 'listening', question: 'In listening tasks, the first step is to…', options: ['panic', 'read the options quickly', 'close your eyes', 'translate everything'], answer: 'read the options quickly', explanation: 'قراءة الخيارات بسرعة تساعدك في توقع الإجابة.' },
  { id: 16, section: 'listening', question: 'When speakers change opinion, you should focus on…', options: ['contrast words', 'the music', 'the title only', 'nothing'], answer: 'contrast words', explanation: 'كلمات مثل but, however تغيّر المعنى.' },
  { id: 17, section: 'listening', question: 'A speaker says the class was “worth it.” This means it was…', options: ['expensive', 'valuable', 'boring', 'late'], answer: 'valuable', explanation: 'worth it تعني يستحق.' },
  { id: 18, section: 'listening', question: 'To improve listening, it is best to…', options: ['repeat with transcript', 'avoid audio', 'study only writing', 'guess always'], answer: 'repeat with transcript', explanation: 'إعادة الاستماع مع النص ترفع الفهم تدريجيًا.' },
  { id: 19, section: 'writing', question: 'The best topic sentence should…', options: ['be unrelated', 'introduce the main idea', 'end the paragraph', 'be one word'], answer: 'introduce the main idea', explanation: 'الجملة الافتتاحية تعرّف الفكرة الأساسية.' },
  { id: 20, section: 'writing', question: 'A strong supporting sentence usually includes…', options: ['evidence or example', 'a random emoji', 'only one article', 'no meaning'], answer: 'evidence or example', explanation: 'الجمل الداعمة تحتاج مثالًا أو دليلًا.' },
];

export const levelTestQuestions = placementQuestions;

const sections = ['reading', 'grammar', 'listening', 'writing'] as const;
const stems = {
  reading: ['حدد الفكرة الرئيسية للنص القصير', 'اختر المعنى الأقرب للكلمة المميزة', 'ما الغرض من هذه الفقرة؟', 'أي عنوان هو الأنسب للمقطع؟'],
  grammar: ['اختر الجملة الصحيحة نحويًا', 'أكمل الفراغ بالزمن المناسب', 'ما الخيار الصحيح بعد الأداة؟', 'حدّد الخطأ النحوي في الجملة'],
  listening: ['ما الفكرة الأساسية من المقطع الصوتي؟', 'أي كلمة مفتاحية تغيّر المعنى؟', 'ما المقصود بعبارة المتحدث؟', 'ما أفضل استراتيجية قبل تشغيل المقطع؟'],
  writing: ['اختر الجملة الافتتاحية الأفضل', 'ما المثال الداعم الأنسب؟', 'كيف تنهي الفقرة بشكل قوي؟', 'ما الرابط الأنسب بين الجمل؟'],
};

export const questionBank: QuizQuestion[] = Array.from({ length: 520 }).map((_, index) => {
  const section = sections[index % sections.length];
  const prompt = stems[section][index % stems[section].length];
  const number = index + 1;
  return {
    id: number,
    section,
    question: `${prompt} — سؤال تدريبي رقم ${number} على نماذج STEP 2026`,
    options: ['الخيار الأول', 'الخيار الثاني', 'الخيار الثالث', 'الخيار الرابع'],
    answer: 'الخيار الثاني',
    explanation: `شرح مختصر للسؤال ${number}: ركّز على الكلمات المفتاحية واستبعد الخيارات غير المنطقية.`
  };
});
