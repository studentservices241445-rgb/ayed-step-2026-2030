import Link from 'next/link';
import { ArrowLeft, BookOpen, ChartColumn, FileBadge2, Receipt, Settings2, Sparkles, Target } from 'lucide-react';
import { LevelTest } from '@/components/level-test';
import { Progress } from '@/components/progress';
import { QuestionBank } from '@/components/question-bank';
import { InvoiceButton } from '@/components/invoice-button';
import { courses } from '@/data/courses';

export default function DashboardPage() {
  const enrolled = [courses[1], courses[2]];

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-14 lg:px-6">
      <section className="glass-card rounded-[36px] p-8 md:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-black text-blue-700">لوحة الطالب</p>
            <h1 className="mt-3 text-4xl font-black text-slate-950">كل تقدمك في مكان واحد</h1>
            <p className="mt-4 text-sm leading-8 text-slate-600">تابع الدورات، نسب الإنجاز، الفواتير، واختبارات STEP من مكان واحد. الواجهة مناسبة للطالب اللي عايز يتحرك بسرعة بين الشراء والمذاكرة والطباعة.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/tests" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700">
                ابدأ المحاكاة الآن
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link href="/step-2026" className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-black text-blue-700 transition hover:bg-blue-50">
                معلومات STEP 2026
              </Link>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ['دوراتي', '2 دورات نشطة', BookOpen],
              ['التقدم', '74% متوسط الإنجاز', ChartColumn],
              ['الفواتير', '3 فواتير محفوظة', Receipt],
              ['الإعدادات', 'الحساب وTelegram', Settings2],
            ].map(([title, text, Icon]) => {
              const Component = Icon as typeof BookOpen;
              return (
                <div key={title} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                  <Component className="h-8 w-8 text-blue-700" />
                  <div className="mt-3 font-black text-slate-950">{title}</div>
                  <div className="mt-1 text-sm text-slate-600">{text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-slate-950">دوراتي</h2>
          {enrolled.map((course, idx) => (
            <div key={course.slug} className="rounded-3xl border border-slate-100 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-black text-slate-950">{course.title}</div>
                  <div className="mt-1 text-sm text-slate-500">وصول نشط + قناة خاصة + خطة متابعة</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">نشط</span>
              </div>
              <div className="mt-4"><Progress value={idx === 0 ? 82 : 67} /></div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-slate-100 px-3 py-1">متبقّي {course.seatsLeft} مقاعد في نفس الدفعة</span>
                <span className="rounded-full bg-slate-100 px-3 py-1">التقييم {course.rating}/5</span>
              </div>
            </div>
          ))}
          <div className="rounded-3xl border border-slate-100 p-5">
            <div className="flex items-center gap-2"><FileBadge2 className="h-5 w-5 text-amber-500" /> <span className="font-black text-slate-950">الفواتير القابلة للطباعة</span></div>
            <p className="mt-3 text-sm leading-7 text-slate-600">حمّل الفاتورة الرسمية للطباعة أو الأرشفة مع QR للتحقق.</p>
            <div className="mt-4"><InvoiceButton /></div>
          </div>
          <div className="rounded-3xl bg-slate-950 p-5 text-white">
            <div className="flex items-center gap-2 text-sm font-black text-amber-300"><Target className="h-4 w-4" /> توصية اليوم</div>
            <p className="mt-3 text-sm leading-7 text-slate-200">لو درجتك الحالية أقل من 70%، ادخل على اختبار المستوى ثم كمّل بجلسة مركزة على القراءة والقواعد قبل المحاكاة الكاملة.</p>
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-2 text-sm font-black text-blue-700"><Sparkles className="h-4 w-4" /> اختبار تحديد المستوى المجاني</div>
          <LevelTest />
        </div>
      </section>

      <QuestionBank />
    </div>
  );
}
