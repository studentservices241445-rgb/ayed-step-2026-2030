'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Printer, TimerReset } from 'lucide-react';
import { questionBank } from '@/data/quiz';
import { Progress } from './progress';

const TOTAL_SECONDS = 3 * 60 * 60;
const PAGE_SIZE = 12;

const sectionLabels: Record<string, string> = {
  reading: 'القراءة',
  grammar: 'القواعد',
  listening: 'الاستماع',
  writing: 'التحليل الكتابي',
};

export function MockSimulator() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [page, setPage] = useState(0);

  const examQuestions = useMemo(() => {
    const reading = questionBank.filter((q) => q.section === 'reading').slice(0, 48);
    const grammar = questionBank.filter((q) => q.section === 'grammar').slice(0, 36);
    const listening = questionBank.filter((q) => q.section === 'listening').slice(0, 24);
    const writing = questionBank.filter((q) => q.section === 'writing').slice(0, 12);
    return [...reading, ...grammar, ...listening, ...writing].slice(0, 120);
  }, []);

  useEffect(() => {
    if (submitted || secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((value) => value - 1), 1000);
    return () => clearInterval(id);
  }, [secondsLeft, submitted]);

  useEffect(() => {
    if (secondsLeft <= 0 && !submitted) setSubmitted(true);
  }, [secondsLeft, submitted]);

  const totalPages = Math.ceil(examQuestions.length / PAGE_SIZE);
  const pageQuestions = examQuestions.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const answered = Object.keys(answers).length;

  const score = useMemo(() => {
    const correct = examQuestions.filter((q) => answers[q.id] === q.answer).length;
    return Math.round((correct / examQuestions.length) * 100);
  }, [answers, examQuestions]);

  const sectionStats = useMemo(() => {
    const sections = ['reading', 'grammar', 'listening', 'writing'] as const;
    return sections.map((section) => {
      const items = examQuestions.filter((q) => q.section === section);
      const correct = items.filter((q) => answers[q.id] === q.answer).length;
      return {
        section,
        label: sectionLabels[section],
        value: Math.round((correct / items.length) * 100) || 0,
      };
    });
  }, [answers, examQuestions]);

  const recommendationText = score >= 85
    ? 'جاهز جدًا لدرجة مرتفعة. استمر على المراجعة النهائية ومحاكاة الوقت.'
    : score >= 70
      ? 'أداؤك جيد، لكنك تحتاج رفع السرعة وتثبيت الأخطاء المتكررة قبل موعدك.'
      : score >= 50
        ? 'أنت في المنتصف: راجع القواعد والقراءة بتركيز ثم أعد المحاكاة.'
        : 'الأنسب لك الآن العودة للتأسيس ثم إعادة المحاكاة بعد تدريب أقوى.';

  const strongest = [...sectionStats].sort((a, b) => b.value - a.value)[0];
  const weakest = [...sectionStats].sort((a, b) => a.value - b.value)[0];

  const formattedTime = `${String(Math.floor(secondsLeft / 3600)).padStart(2, '0')}:${String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;

  return (
    <div id="mock-report" className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr] print:grid-cols-1">
      <div className="space-y-4 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm print:border-none print:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-slate-50 p-4 print:bg-white">
          <div>
            <h3 className="text-lg font-black text-slate-950">محاكاة STEP الكاملة</h3>
            <p className="text-sm text-slate-600">120 سؤالًا بواجهة مجزأة على صفحات علشان تديك تجربة أقرب للاختبار الحقيقي بدون تحميل بصري كبير.</p>
          </div>
          <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white print:border print:border-slate-300 print:bg-white print:text-slate-950">{formattedTime}</div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-slate-50 p-4 print:hidden">
          <div className="text-sm font-bold text-slate-600">الصفحة {page + 1} من {totalPages}</div>
          <div className="flex gap-2">
            <button onClick={() => setPage((current) => Math.max(current - 1, 0))} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-50" disabled={page === 0}>
              <ChevronRight className="h-4 w-4" />
              السابق
            </button>
            <button onClick={() => setPage((current) => Math.min(current + 1, totalPages - 1))} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-50" disabled={page === totalPages - 1}>
              التالي
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-3">
          {pageQuestions.map((question, index) => (
            <div key={`${question.id}-${index}`} className="rounded-2xl border border-slate-100 p-4 break-inside-avoid">
              <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold text-blue-700">
                <span>#{page * PAGE_SIZE + index + 1}</span>
                <span>{sectionLabels[question.section]}</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{question.question}</p>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {question.options.map((option) => {
                  const selected = answers[question.id] === option;
                  const correct = submitted && option === question.answer;
                  const wrong = submitted && selected && option !== question.answer;
                  return (
                    <button
                      key={option}
                      onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option }))}
                      className={`rounded-xl border px-3 py-2 text-right text-xs transition ${correct ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : wrong ? 'border-rose-500 bg-rose-50 text-rose-700' : selected ? 'border-blue-700 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-700'}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {submitted ? <p className="mt-3 text-xs leading-6 text-slate-500">الشرح: {question.explanation}</p> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm print:bg-white print:text-slate-950">
          <div className="text-sm text-slate-300 print:text-slate-500">التقدم في المحاكاة</div>
          <div className="mt-3 text-5xl font-black">{score}%</div>
          <div className="mt-4"><Progress value={Math.round((answered / examQuestions.length) * 100)} /></div>
          <div className="mt-4 text-sm text-slate-300 print:text-slate-600">تمت الإجابة على {answered} من {examQuestions.length} سؤال</div>
          <div className="mt-6 grid gap-3 print:hidden">
            <button onClick={() => setSubmitted(true)} className="rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-slate-950">إنهاء المحاكاة</button>
            <button onClick={() => { setAnswers({}); setSubmitted(false); setSecondsLeft(TOTAL_SECONDS); setPage(0); }} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-black text-white">
              <TimerReset className="h-4 w-4" />
              إعادة التهيئة
            </button>
            <button onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-black text-white">
              <Printer className="h-4 w-4" />
              طباعة التقرير
            </button>
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-black text-slate-950">تقرير فوري</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{recommendationText}</p>
          <div className="mt-4 space-y-4">
            {sectionStats.map((item) => (
              <div key={item.section}>
                <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-700">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <Progress value={item.value} />
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
            <div><strong>أقوى قسم:</strong> {strongest?.label ?? '—'}</div>
            <div><strong>أضعف قسم:</strong> {weakest?.label ?? '—'}</div>
            <div><strong>النتيجة التقديرية:</strong> {score >= 85 ? 'مستهدف 85+' : score >= 70 ? 'منطقة 70+' : 'تحتاج تأسيس ورفع مستوى'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
