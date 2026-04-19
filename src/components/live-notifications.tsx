'use client';

import { useEffect, useMemo, useState } from 'react';
import { academyTrustContent } from '@/data/step';

const simulatedActivities = [
  'محمد من الرياض اشترك للتو في دورة STEP المميزة.',
  'تبقى 3 مقاعد فقط في باقة البرايفت الحالية.',
  'التسجيل للشهر القادم متاح الآن مع متابعة مباشرة.',
  'العرض الحالي ينتهي خلال 48 ساعة على بعض المنتجات الرقمية.',
  'طلاب بنفس مستواك اختاروا بنك الأسئلة + الدورة الأساسية كبداية.',
];

export function LiveNotifications() {
  const items = useMemo(
    () => [
      ...simulatedActivities,
      ...academyTrustContent.realReviews.map((review) => `${review.name}: ${review.text}`),
    ],
    [],
  );

  const [index, setIndex] = useState(0);
  const [studentCount, setStudentCount] = useState(12000);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
      setStudentCount((current) => current + 1);
    }, 30000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="sticky top-[73px] z-40 border-b border-blue-100 bg-gradient-to-l from-blue-50 via-white to-amber-50">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-2 text-xs font-semibold text-slate-700 lg:px-6">
        <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
        <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-black text-blue-700">نشاط حي مُحاكى</span>
        <span className="line-clamp-1 grow">{items[index]}</span>
        <span className="rounded-full bg-slate-950 px-3 py-1 text-[11px] font-black text-white">{studentCount.toLocaleString('ar-SA')}+ مهتم الآن</span>
      </div>
    </div>
  );
}
