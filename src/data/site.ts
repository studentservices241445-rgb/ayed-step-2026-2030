import { BellRing, BookOpen, BrainCircuit, ShieldCheck, Sparkles, Trophy, Users } from 'lucide-react';

export const siteConfig = {
  name: 'أكاديمية عايد STEP 2026',
  description:
    'منصة أكاديمية عايد STEP 2026: اختبارات تحديد مستوى، محاكاة STEP، بنك أسئلة، متجر دورات، معلومات التسجيل، فواتير، ودعم متكامل عبر الويب وTelegram.',
  url: 'https://ayed-academy-step.vercel.app',
  botUrl: 'https://t.me/AyedAcademySTEP2026_bot',
  whatsappUrl: 'https://wa.me/message/SS3EDZMFISGLE1',
  owner: '@Acadmey_Ayed',
};

export const stats = [
  { label: 'متعلم عربي', value: '141,000+', icon: Users },
  { label: 'شهادة تدريبية', value: '200,000+', icon: Sparkles },
  { label: 'طلاب مهتمون الآن', value: '12,000+', icon: BellRing },
  { label: 'نسبة نجاح مستهدفة', value: '95%', icon: Trophy },
];

export const trustBadges = [
  'اختبار تحديد مستوى مجاني قبل اتخاذ قرار الشراء',
  'محتوى مبني على أقسام STEP الحقيقية: قراءة، قواعد، استماع، تحليل كتابي',
  'صفحات دفع وفاتورة ورفع إيصال وتفعيل عبر البوت',
  'تحديثات مستمرة للنماذج، الملفات، والتنبيهات',
];

export const features = [
  {
    title: 'نظام اختبارات متكامل',
    description: 'اختبار تحديد مستوى 20 سؤالًا، محاكاة STEP كاملة، وبنك أسئلة 500+ مع تتبع التقدم.',
    icon: BrainCircuit,
  },
  {
    title: 'مسار بيع واضح',
    description: 'اختيار دورة مناسب، سلة مشتريات، كوبون خصم، وفاتورة قابلة للطباعة بواجهة حديثة.',
    icon: BookOpen,
  },
  {
    title: 'ثقة وأمان',
    description: 'PWA، صفحات قانونية، حماية أساسية، ورسائل اجتماعية حية تزيد الثقة وتوضّح القيمة.',
    icon: ShieldCheck,
  },
];

export const faq = [
  {
    question: 'هل STEP له موسم تسجيل محدد؟',
    answer: 'وفق صفحة قياس التعليمية، اختبار STEP محوسب ومتاح على مدار العام، ويُحجز عبر الموقع الرسمي حسب المواعيد المتاحة.',
  },
  {
    question: 'كيف أحدد الدورة المناسبة؟',
    answer: 'ابدأ باختبار المستوى، وبعد ظهور النتيجة سيظهر لك ترشيح فوري: الأساسية أو المكثفة أو المميزة حسب مستواك.',
  },
  {
    question: 'هل أقدر أطبع النتيجة أو الفاتورة؟',
    answer: 'نعم، المنصة تدعم طباعة الفواتير ونتائج الاختبارات بتنسيق مناسب للحفظ والطباعة أو التحويل إلى PDF.',
  },
  {
    question: 'هل فيه ربط مع البوت؟',
    answer: 'نعم، يوجد زر مباشر لفتح البوت من كل الصفحات، مع تصميم الرحلة لتنتقل بسهولة بين الموقع وTelegram.',
  },
  {
    question: 'إيه أهم شيء قبل الحجز؟',
    answer: 'تأكد من الجهة اللي هتقدم لها والدرجة المطلوبة، واحجز بدري لأن ضغط المواعيد يزيد مع فترات القبول.',
  },
];
