'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Printer, Sparkles } from 'lucide-react';
import { levelTestQuestions } from '@/data/quiz';
import { Progress } from './progress';

const TOTAL_SECONDS = 25 * 60;
const sectionLabels: Record<string, string> = {
  reading: 'القراءة',
  grammar: 'القواعد',
  listening: 'الاستماع',
  writing: 'التحليل الكتابي',
};

export function LevelTest() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

  useEffect(() => {
    if (submitted || secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((value) => value - 1), 1000);
    return () => clearInterval(id);
  }, [secondsLeft, submitted]);

  useEffect(() => {
    if (secondsLeft <= 0 && !submitted) setSubmitted(true);
  }, [secondsLeft, submitted]);

  const answeredCount = Object.keys(answers).length;

  const sectionStats = useMemo(() => {
    const sections = ['reading', 'grammar', 'listening', 'writing'] as const;
    return sections.map((section) => {
      const items = levelTestQuestions.filter((q) => q.section === section);
      const correct = items.filter((q) => answers[q.id] === q.answer).length;
      const raw = Math.round((correct / items.length) * 100) || 0;
      return {
        section,
        label: sectionLabels[section],
        correct,
        total: items.length,
        value: raw,
      };
    });
  }, [answers]);

  const score = useMemo(() => {
    const sectionMap = Object.fromEntries(sectionStats.map((item) => [item.section, item.value]));
    return Math.round(sectionMap.reading * 0.4 + sectionMap.grammar * 0.3 + sectionMap.listening * 0.2 + sectionMap.writing * 0.1);
  }, [sectionStats]);

  const recommendation = score < 50
    ? {
        title: 'ننصحك بدورة STEP الأساسية',
        subtitle: 'ابنِ الأساس الأول في المفردات والقواعد وفهم بنية الأسئلة.',
        href: '/courses/step-basic-feb-2026',
      }
    : score <= 70
      ? {
          title: 'دورة STEP المكثفة مناسبة لك',
          subtitle: 'أنت محتاج ترفع السرعة والثبات على الأنماط المتكررة.',
          href: '/courses/step-premium-march-2026',
        }
      : {
          title: 'دورة STEP المميزة لتحقيق 85+ هي الأنسب لك',
          subtitle: 'مستواك جيد، والمطلوب الآن محاكاة أكثر وخطة هجومية على الفجوات.',
          href: '/courses/step-premium-private-april-2026',
        };

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;

  return (
    <div id="placement-report" className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr] print:grid-cols-1">
      <div className="space-y-4 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm print:border-none print:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-slate-50 p-4 print:bg-white">
          <div>
            <h3 className="text-lg font-black text-slate-950">اختبار تحديد المستوى</h3>
            <p className="text-sm text-slate-600">20 سؤالًا: قراءة 40%، قواعد 30%، استماع 20%، تحليل كتابي 10%.</p>
          </div>
          <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white print:border print:border-slate-300 print:bg-white print:text-slate-950">
            {formattedTime}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-50 p-4 print:bg-white">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
            <span>تقدم الإجابة</span>
            <span>{answeredCount} / {levelTestQuestions.length}</span>
          </div>
          <Progress value={Math.round((answeredCount / levelTestQuestions.length) * 100)} />
        </div>

        {levelTestQuestions.map((question, index) => (
          <div key={question.id} className="rounded-3xl border border-slate-100 p-5 break-inside-avoid">
            <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold text-blue-700">
              <span>سؤال {index + 1}</span>
              <span>{sectionLabels[question.section]}</span>
            </div>
            <h3 className="font-black text-slate-950">{question.question}</h3>
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {question.options.map((option) => {
                const active = answers[question.id] === option;
                const correct = submitted && option === question.answer;
                const wrong = submitted && active && option !== question.answer;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option }))}
                    className={`rounded-2xl border px-4 py-3 text-right text-sm transition ${correct ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : wrong ? 'border-rose-500 bg-rose-50 text-rose-700' : active ? 'border-blue-700 bg-blue-50 text-blue-700' : 'border-slate-200 hover:border-blue-200'}`}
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

      <div className="space-y-4 print:space-y-3">
        <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm print:bg-white print:text-slate-950">
          <p className="text-sm text-slate-300 print:text-slate-500">النتيجة التقديرية</p>
          <div className="mt-3 text-5xl font-black">{score}%</div>
          <div className="mt-5"><Progress value={score} /></div>
          <p className="mt-4 text-sm leading-7 text-slate-300 print:text-slate-600">بمجرد إنهاء الاختبار يظهر لك تقرير مباشر مع توزيع الأداء على كل قسم وتوصية مناسبة لمستواك الحالي.</p>
          <div className="mt-6 grid gap-3 print:hidden">
            <button onClick={() => setSubmitted(true)} className="w-full rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300">
              إنهاء الاختبار وإظهار التقرير
            </button>
            <button onClick={() => window.print()} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-black text-white print:hidden">
              <Printer className="h-4 w-4" />
              طباعة النتيجة
            </button>
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm break-inside-avoid">
          <div className="flex items-center gap-2 text-sm font-black text-blue-700">
            <Sparkles className="h-4 w-4" />
            التوصية الذكية
          </div>
          <h3 className="mt-3 text-xl font-black text-slate-950">{recommendation.title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{recommendation.subtitle}</p>
          <Link href={recommendation.href} className="mt-4 inline-flex rounded-full bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:bg-blue-700 print:hidden">
            افتح الدورة المقترحة
          </Link>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm break-inside-avoid">
          <h3 className="text-lg font-black text-slate-950">تفصيل الأداء حسب القسم</h3>
          <div className="mt-4 space-y-4">
            {sectionStats.map((item) => (
              <div key={item.section}>
                <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-700">
                  <span>{item.label}</span>
                  <span>{item.correct} / {item.total} — {item.value}%</span>
                </div>
                <Progress value={item.value} />
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> ركّز على القسم الأقل أولًا في خطة المذاكرة.</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> ادخل على المحاكاة الكاملة بعد مراجعة الشروحات الأساسية.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
