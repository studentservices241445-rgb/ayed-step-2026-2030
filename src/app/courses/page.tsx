'use client';

import { useMemo, useState } from 'react';
import { CourseCard } from '@/components/course-card';
import { SectionHeading } from '@/components/section-heading';
import { courses } from '@/data/courses';

const levels = ['الكل', 'مبتدئ', 'متوسط', 'متوسط إلى متقدم', 'متقدم', 'كل المستويات'];

export default function CoursesPage() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('الكل');
  const [price, setPrice] = useState('all');

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchQuery = !query || course.title.includes(query) || course.shortDescription.includes(query);
      const matchLevel = level === 'الكل' || course.level === level;
      const matchPrice = price === 'all' || (price === 'low' ? course.price <= 300 : price === 'mid' ? course.price > 300 && course.price <= 600 : course.price > 600);
      return matchQuery && matchLevel && matchPrice;
    });
  }, [query, level, price]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <SectionHeading eyebrow="المتجر" title="جميع دورات STEP 2026" description="ابحث وفلتر حسب المستوى والسعر، واختر المسار اللي يناسب هدفك وموعد اختبارك." />
      <div className="mt-10 grid gap-4 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث عن دورة أو وصف" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
        <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700">
          {levels.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value)} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700">
          <option value="all">كل الأسعار</option>
          <option value="low">حتى 300 ريال</option>
          <option value="mid">301 - 600 ريال</option>
          <option value="high">أكثر من 600 ريال</option>
        </select>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredCourses.map((course) => <CourseCard key={course.slug} course={course} />)}
      </div>
    </div>
  );
}
