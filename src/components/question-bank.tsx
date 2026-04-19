'use client';

import { useMemo, useState } from 'react';
import { questionBank } from '@/data/quiz';
import { Progress } from './progress';

const filters = ['الكل', 'reading', 'grammar', 'listening', 'writing'] as const;
const difficulties = ['الكل', 'سهل', 'متوسط', 'صعب'] as const;

export function QuestionBank() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('الكل');
  const [difficulty, setDifficulty] = useState<(typeof difficulties)[number]>('الكل');
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [completed, setCompleted] = useState<number[]>([]);

  const results = useMemo(() => {
    return questionBank
      .filter((item, index) => {
        const matchesFilter = filter === 'الكل' || item.section === filter;
        const matchesQuery = !query || item.question.includes(query);
        const currentDifficulty = index % 3 === 0 ? 'سهل' : index % 3 === 1 ? 'متوسط' : 'صعب';
        const matchesDifficulty = difficulty === 'الكل' || currentDifficulty === difficulty;
        return matchesFilter && matchesQuery && matchesDifficulty;
      })
      .slice(0, mode === 'practice' ? 24 : 40);
  }, [filter, query, difficulty, mode]);

  const progress = Math.round((completed.length / 40) * 100);

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-xl font-black text-slate-950">بنك الأسئلة — 520 سؤالًا</h3>
          <p className="mt-2 text-sm text-slate-600">فلترة حسب القسم والصعوبة مع وضع تدريب ووضع امتحان وتتبع بسيط للتقدم.</p>
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث في الأسئلة" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === item ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {difficulties.map((item) => (
          <button key={item} onClick={() => setDifficulty(item)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${difficulty === item ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'}`}>
            {item}
          </button>
        ))}
        <button onClick={() => setMode('practice')} className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === 'practice' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}>وضع التدريب</button>
        <button onClick={() => setMode('exam')} className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === 'exam' ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-700'}`}>وضع الامتحان</button>
      </div>

      <div className="mt-5 rounded-3xl bg-slate-50 p-4">
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
          <span>التقدم</span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} />
      </div>

      <div className="mt-6 grid gap-3">
        {results.map((item, index) => (
          <div key={item.id} className="rounded-2xl border border-slate-100 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-slate-950">{item.question}</p>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">🆕 2026</span>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-500">{mode === 'practice' ? item.explanation : 'حل السؤال أولًا ثم راجع الشرح بعد الانتهاء من وضع الامتحان.'}</p>
            <button
              onClick={() => setCompleted((prev) => (prev.includes(item.id) ? prev : [...prev, item.id].slice(-40)))}
              className="mt-3 rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700"
            >
              تعليم كمُنجز #{index + 1}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
