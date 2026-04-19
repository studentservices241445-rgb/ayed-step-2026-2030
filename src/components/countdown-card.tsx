'use client';

import { useEffect, useMemo, useState } from 'react';

type CountdownCardProps = {
  title: string;
  targetDate: string;
  description: string;
};

function getTimeLeft(targetDate: string) {
  const difference = new Date(targetDate).getTime() - Date.now();
  const safe = Math.max(difference, 0);

  return {
    total: safe,
    days: Math.floor(safe / (1000 * 60 * 60 * 24)),
    hours: Math.floor((safe / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((safe / (1000 * 60)) % 60),
  };
}

export function CountdownCard({ title, targetDate, description }: CountdownCardProps) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 60000);

    return () => clearInterval(id);
  }, [targetDate]);

  const status = useMemo(() => {
    if (timeLeft.total <= 0) return 'النافذة بدأت بالفعل';
    if (timeLeft.days <= 7) return 'نافذة قريبة';
    return 'استعد مبكرًا';
  }, [timeLeft]);

  return (
    <div className="glass-card rounded-[28px] p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-blue-700">{title}</p>
          <h3 className="mt-2 text-2xl font-black text-slate-950">{status}</h3>
        </div>
        <div className="rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-blue-700">{new Date(targetDate).toLocaleDateString('ar-SA')}</div>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-slate-950 px-3 py-4 text-white">
          <div className="text-3xl font-black">{timeLeft.days}</div>
          <div className="mt-1 text-xs text-white/70">يوم</div>
        </div>
        <div className="rounded-2xl bg-white px-3 py-4 shadow-sm ring-1 ring-slate-200">
          <div className="text-3xl font-black text-slate-950">{timeLeft.hours}</div>
          <div className="mt-1 text-xs text-slate-500">ساعة</div>
        </div>
        <div className="rounded-2xl bg-white px-3 py-4 shadow-sm ring-1 ring-slate-200">
          <div className="text-3xl font-black text-slate-950">{timeLeft.minutes}</div>
          <div className="mt-1 text-xs text-slate-500">دقيقة</div>
        </div>
      </div>
    </div>
  );
}
