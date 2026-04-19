import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock3, Star } from 'lucide-react';
import { Course } from '@/data/courses';
import { formatPrice } from '@/lib/utils';

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-60 overflow-hidden">
        <Image src={course.image} alt={course.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full bg-blue-700/90 px-3 py-1 text-xs font-bold text-white">{course.level}</span>
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900">متبقي {course.seatsLeft} مقاعد</span>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {course.rating}</span>
          <span className="inline-flex items-center gap-1"><Clock3 className="h-4 w-4" /> {course.durationHours} ساعة</span>
          <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" /> {course.startsAt}</span>
        </div>
        <div>
          <h3 className="text-xl font-black text-slate-950">{course.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-7 text-slate-600">{course.shortDescription}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-2xl font-black text-slate-950">{formatPrice(course.price)}</div>
            {course.oldPrice ? <div className="text-sm text-slate-400 line-through">{formatPrice(course.oldPrice)}</div> : null}
          </div>
          <Link href={`/courses/${course.slug}`} className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
            عرض التفاصيل
          </Link>
        </div>
      </div>
    </article>
  );
}
