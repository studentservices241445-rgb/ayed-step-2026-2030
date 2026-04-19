import Link from 'next/link';
import { CheckCircle2, FileText, Sparkles, Target } from 'lucide-react';
import { LevelTest } from '@/components/level-test';
import { MockSimulator } from '@/components/mock-simulator';
import { QuestionBank } from '@/components/question-bank';
import { SectionHeading } from '@/components/section-heading';

const recommendationRules = [
  'أقل من 50%: ننصحك بدورة STEP الأساسية مع خطة تأسيس قصيرة.',
  'من 50% إلى 70%: دورة STEP المكثفة هي الأنسب لرفع السرعة وتقليل الأخطاء.',
  'أعلى من 70%: دورة STEP المميزة أو البرايفت تساعدك تستهدف 85+ بثقة.',
];

const testingFeatures = [
  'اختبار تحديد مستوى 20 سؤالًا مع مؤقت وتقرير فوري وشرح الإجابات.',
  'محاكاة STEP كاملة 100+ سؤال مع تايمر 3 ساعات وتحليل نقاط القوة والضعف.',
  'بنك أسئلة 500+ مع فلترة حسب القسم والصعوبة ووضع تدريب ووضع امتحان.',
  'إمكانية طباعة النتائج وحفظها PDF من المتصفح مباشرة.',
];

export default function TestsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 lg:px-6">
      <section className="glass-card overflow-hidden rounded-[36px] p-8 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
              <Target className="h-4 w-4" />
              مركز الاختبارات المتقدم
            </p>
            <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
              اختبارات STEP 2026 من التشخيص لغاية المحاكاة الكاملة.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              الصفحة دي مبنية علشان الطالب يقدر يبدأ باختبار تحديد المستوى، ثم يدخل على محاكاة كاملة، وبعدها يكمل رحلته داخل بنك الأسئلة مع طباعة النتيجة والتوصية المناسبة.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {testingFeatures.map((feature) => (
                <div key={feature} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <div className="flex items-start gap-3 text-sm leading-7 text-slate-700">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feature}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] bg-slate-950 p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <Sparkles className="h-4 w-4" />
              منطق التوصيات الذكي
            </div>
            <div className="mt-5 space-y-3">
              {recommendationRules.map((rule) => (
                <div key={rule} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-200">
                  {rule}
                </div>
              ))}
            </div>
            <Link href="/courses" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300">
              شوف الدورات الأنسب لمستواك
            </Link>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <FileText className="h-4 w-4" />
              كل التقارير قابلة للطباعة والحفظ PDF مباشرة من المتصفح.
            </p>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Placement Test" title="اختبار تحديد المستوى" description="20 سؤالًا موزعة على القراءة والقواعد والاستماع والتحليل الكتابي مع مؤقت ونتيجة فورية." />
        <div className="mt-8">
          <LevelTest />
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="STEP Mock" title="محاكاة STEP كاملة" description="محاكاة ممتدة مع مؤقت 3 ساعات، تنقّل بين الصفحات، وتقرير تقديري يساعدك تعرف جاهزيتك الحالية." />
        <div className="mt-8">
          <MockSimulator />
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Question Bank" title="بنك الأسئلة المكثف" description="تدريب يومي مرن مع تتبع للتقدم وفلترة حسب القسم والصعوبة ووضع امتحان سريع." />
        <div className="mt-8">
          <QuestionBank />
        </div>
      </section>
    </div>
  );
}
