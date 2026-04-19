import Link from 'next/link';
import { BellRing, BookOpen, CalendarClock, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { CountdownCard } from '@/components/countdown-card';
import { SectionHeading } from '@/components/section-heading';
import { academyTrustContent, countdownWindows, officialRequirementRows, stepExamInfo } from '@/data/step';

export default function StepInfoPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 lg:px-6">
      <section className="glass-card overflow-hidden rounded-[36px] p-8 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
              <ShieldCheck className="h-4 w-4" />
              معلومات STEP 2026 المحدثة
            </p>
            <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
              كل اللي محتاج تعرفه عن اختبار STEP 2026 في صفحة واحدة.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">{stepExamInfo.summary}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={stepExamInfo.officialRegistrationUrl} target="_blank" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-black text-white transition hover:bg-blue-700">
                التسجيل الرسمي عبر قياس
                <ExternalLink className="h-4 w-4" />
              </Link>
              <Link href="/tests" className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-4 text-sm font-black text-blue-700 transition hover:bg-blue-50">
                ابدأ اختبار المستوى
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stepExamInfo.logistics.map((item) => (
              <div key={item.label} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="text-sm font-bold text-slate-500">{item.label}</div>
                <div className="mt-3 text-3xl font-black text-slate-950">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Exam Sections" title="أقسام الاختبار الأربعة" description="التقسيم الأساسي اللي يعتمد عليه اختبار STEP، وهو نفس الأساس المستخدم في صفحة اختبار المستوى والمحاكاة داخل المنصة." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stepExamInfo.sections.map((section) => (
            <div key={section.name} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-blue-700">{section.weight}</div>
              <h3 className="mt-4 text-2xl font-black text-slate-950">{section.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-blue-700">
            <BellRing className="h-4 w-4" />
            تنبيهات مهمة قبل الحجز
          </div>
          <div className="mt-5 space-y-3">
            {stepExamInfo.bookingAlerts.map((alert) => (
              <div key={alert} className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
                {alert}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[28px] bg-slate-950 p-6 text-white">
            <div className="text-sm text-slate-300">حقائق سريعة</div>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-200">
              {stepExamInfo.facts.map((fact) => (
                <li key={fact}>• {fact}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-emerald-700">
            <BookOpen className="h-4 w-4" />
            متطلبات درجات STEP لجهات وجامعات مختارة
          </div>
          <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200">
            <table className="w-full border-collapse text-right text-sm">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-4 py-4">الجامعة / القطاع</th>
                  <th className="px-4 py-4">الدرجة المطلوبة</th>
                  <th className="px-4 py-4">ملاحظة</th>
                </tr>
              </thead>
              <tbody>
                {officialRequirementRows.map((row, index) => (
                  <tr key={row.entity} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="px-4 py-4 font-bold text-slate-950">
                      <a href={row.source} target="_blank" className="transition hover:text-blue-700 hover:underline">
                        {row.entity}
                      </a>
                    </td>
                    <td className="px-4 py-4 font-black text-blue-700">{row.score}</td>
                    <td className="px-4 py-4 leading-7 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-500">مهم: الدرجة تختلف حسب البرنامج والكلية، لذلك لازم ترجع دائمًا للصفحة الرسمية للجهة المستهدفة قبل الاعتماد النهائي على أي حد أدنى.</p>
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Countdown" title="نوافذ مايو – يوليو 2026" description="عدّادات سريعة تساعد الطالب يجهز للحجز أو الإعادة قبل فترات ضغط القبول والتقديم." />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {countdownWindows.map((window) => (
            <CountdownCard key={window.month} title={window.month} targetDate={window.date} description={window.label} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[32px] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-amber-300">
            <GraduationCap className="h-4 w-4" />
            مؤشرات الثقة من الأكاديمية
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {academyTrustContent.stats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-3xl font-black">{item.value}</div>
                <div className="mt-1 text-sm text-slate-300">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-blue-700">
            <CalendarClock className="h-4 w-4" />
            تعليقات وتجارب مرتبطة بمحتوى STEP
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {academyTrustContent.realReviews.map((review) => (
              <div key={`${review.name}-${review.course}`} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-sm font-black text-slate-950">{review.name}</div>
                <div className="mt-1 text-xs text-slate-500">{review.course}</div>
                <p className="mt-3 text-sm leading-7 text-slate-700">“{review.text}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
