import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FAQAccordion } from '@/components/faq-accordion';
import { SectionHeading } from '@/components/section-heading';
import { courses, getCourseBySlug } from '@/data/courses';
import { formatPrice } from '@/lib/utils';

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default function CourseDetailsPage({ params }: { params: { slug: string } }) {
  const course = getCourseBySlug(params.slug);
  if (!course) return notFound();

  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-[1fr_0.4fr] lg:px-6">
        <div className="space-y-8">
          <div className="relative h-[420px] overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-sm">
            <Image src={course.image} alt={course.title} fill className="object-cover" />
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">{course.level}</div>
            <h1 className="mt-4 text-4xl font-black text-slate-950">{course.title}</h1>
            <p className="mt-4 text-base leading-8 text-slate-600">{course.description}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <h3 className="font-black text-slate-950">ماذا ستحصل؟</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {course.includes.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <h3 className="font-black text-slate-950">ماذا ستتعلم؟</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {course.outcomes.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <SectionHeading title="محتوى الدورة" description="منهج واضح ومتدرج مع تطبيق على نماذج STEP 2026." />
            <div className="mt-8 space-y-4">
              {course.syllabus.map((block) => (
                <div key={block.title} className="rounded-3xl border border-slate-100 p-5">
                  <h3 className="text-lg font-black text-slate-950">{block.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {block.items.map((item) => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <SectionHeading title="المدرب والمراجعات" description="يقدمها د. عايد السطوحي مع متابعة ومراجعات ونماذج مستحدثة." />
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                <p className="font-black text-slate-950">عن المدرب</p>
                <p className="mt-2">مدرب متخصص في STEP مع تركيز على الاستراتيجيات، النماذج، وتقارير التقدم الأسبوعية.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                <p className="font-black text-slate-950">تقييمات</p>
                <p className="mt-2">⭐ {course.rating} / 5 — من خلال تقييمات طلاب الدورة وتفاعلهم داخل القنوات الخاصة.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <SectionHeading title="أسئلة شائعة عن الدورة" description="كل التفاصيل المتعلقة بالتفعيل والوصول والدفع." />
            <div className="mt-8">
              <FAQAccordion />
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">سعر الباقة</p>
            <div className="mt-2 text-4xl font-black text-slate-950">{formatPrice(course.price)}</div>
            {course.oldPrice ? <div className="mt-1 text-sm text-slate-400 line-through">{formatPrice(course.oldPrice)}</div> : null}
            <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-bold text-amber-700">متبقي {course.seatsLeft} مقاعد فقط — عرض لفترة محدودة</div>
            <Link href="/checkout" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-700">اشترك الآن</Link>
            <Link href="https://t.me/AyedAcademySTEP2026_bot" className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-blue-200 px-5 py-3 text-sm font-bold text-blue-700">افتح البوت</Link>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
            <p className="text-sm text-slate-300">مؤشر الندرة</p>
            <div className="mt-2 text-5xl font-black">{course.seatsLeft}</div>
            <p className="mt-2 text-sm leading-7 text-slate-300">كراسي متاحة فقط في الدفعة الحالية — الحجز المبكر يضمن المقعد والملفات والقناة الخاصة.</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
