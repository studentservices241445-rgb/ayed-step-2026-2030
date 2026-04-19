import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, BellRing, Bot, CalendarClock, CheckCircle2, Clock3, ShieldCheck, Sparkles, Star, Target, Trophy } from 'lucide-react';
import { CountdownCard } from '@/components/countdown-card';
import { CourseCard } from '@/components/course-card';
import { FAQAccordion } from '@/components/faq-accordion';
import { SectionHeading } from '@/components/section-heading';
import { countdownWindows } from '@/data/step';
import { courses } from '@/data/courses';
import { features, stats, trustBadges } from '@/data/site';
import { testimonials } from '@/data/testimonials';

export default function HomePage() {
  const featuredCourses = courses.filter((course) => course.featured).slice(0, 4);

  return (
    <div>
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-6 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              <BadgeCheck className="h-4 w-4" />
              منظومة STEP 2026 للبيع، التعلم، والاختبارات الذكية
            </div>
            <h1 className="mt-6 text-4xl font-black leading-tight text-slate-950 md:text-6xl">
              الموقع اللي يخلّي طالب STEP يدخل، <span className="text-blue-700">يفهم، يختار، ويشتري</span> في نفس الرحلة.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600">
              دورات حديثة، اختبار تحديد مستوى، محاكاة 100+ سؤال، بنك أسئلة، معلومات STEP 2026، سلة مشتريات مطورة، وفواتير قابلة للطباعة في تجربة موحدة وسريعة.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/tests" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-black text-white transition hover:bg-blue-700">
                ابدأ اختبار المستوى المجاني
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link href="/step-2026" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-blue-200 hover:bg-white">
                صفحة معلومات STEP 2026
              </Link>
              <Link href="https://t.me/AyedAcademySTEP2026_bot" target="_blank" className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-6 py-4 text-sm font-bold text-emerald-700 transition hover:bg-emerald-100">
                <Bot className="h-4 w-4" />
                افتح البوت
              </Link>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {trustBadges.map((badge) => (
                <div key={badge} className="glass-card flex items-start gap-3 rounded-2xl p-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" />
                  <span className="text-sm font-medium text-slate-700">{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-blue-600/20 via-transparent to-amber-400/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-white p-3 shadow-2xl">
              <div className="relative h-[520px] overflow-hidden rounded-[28px]">
                <Image src="/official/banner-official.jpg" alt="Aayed STEP 2026 banner" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="flex flex-wrap gap-3">
                    <span className="rounded-full bg-white/15 px-3 py-2 text-xs font-bold backdrop-blur">⭐ 4.9/5 من تقييمات قوية</span>
                    <span className="rounded-full bg-white/15 px-3 py-2 text-xs font-bold backdrop-blur">🏆 95% نسبة نجاح مستهدفة</span>
                    <span className="rounded-full bg-white/15 px-3 py-2 text-xs font-bold backdrop-blur">✨ +12,000 اهتمام مباشر</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-black">من التشخيص إلى الشراء إلى الطباعة</h2>
                  <p className="mt-2 text-sm leading-7 text-white/85">تصميم حديث مع Glassmorphism، عناصر ندرة، إشعارات حية، وروابط واضحة للمعلومات الرسمية والدورات.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card rounded-[28px] p-6">
                <Icon className="h-8 w-8 text-blue-700" />
                <div className="mt-4 text-4xl font-black text-slate-950">{stat.value}</div>
                <div className="mt-2 text-sm text-slate-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <SectionHeading eyebrow="STEP 2026" title="معلومة رسمية + تحويل ذكي في نفس الواجهة" description="المنصة مبنية علشان الطالب ما يضيعش بين مصادر مختلفة: هنا يعرف معلومات STEP، ويختبر نفسه، وبعدها يشتري الباقة المناسبة." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Link href="/step-2026" className="glass-card rounded-[28px] p-6 transition hover:-translate-y-1">
            <CalendarClock className="h-10 w-10 text-blue-700" />
            <h3 className="mt-5 text-xl font-black text-slate-950">مواعيد ونوافذ 2026</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">صفحة كاملة للنبذة، الأقسام، المتطلبات، العد التنازلي، ورابط التسجيل الرسمي.</p>
          </Link>
          <Link href="/tests" className="glass-card rounded-[28px] p-6 transition hover:-translate-y-1">
            <Target className="h-10 w-10 text-emerald-600" />
            <h3 className="mt-5 text-xl font-black text-slate-950">اختبارات وتشخيص</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">اختبار تحديد مستوى + محاكاة كاملة + بنك أسئلة 500+ مع تتبع وطباعة.</p>
          </Link>
          <Link href="/checkout" className="glass-card rounded-[28px] p-6 transition hover:-translate-y-1">
            <BellRing className="h-10 w-10 text-amber-500" />
            <h3 className="mt-5 text-xl font-black text-slate-950">سلة وتحويل أعلى</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">كمية، إضافات، كوبونات، ضريبة، وفاتورة PDF مع QR للتحقق.</p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <SectionHeading eyebrow="Countdown" title="نوافذ الحجز المهمة" description="عدادات مرئية لثلاث فترات رئيسية تساعد على خلق الإلحاح المنطقي مع تنبيه الطالب للحجز المبكر." />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {countdownWindows.map((window) => (
            <CountdownCard key={window.month} title={window.month} targetDate={window.date} description={window.label} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <SectionHeading eyebrow="Social Proof" title="ليه المنصة دي ترفع الثقة والتحويل؟" description="لأنها بتجمع بين المحتوى، الدليل الاجتماعي، الندرة، ووضوح المسار الشرائي من أول زيارة." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="glass-card rounded-[28px] p-6">
                <Icon className="h-10 w-10 text-emerald-600" />
                <h3 className="mt-5 text-xl font-black text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading eyebrow="Featured" title="الدورات المميزة" description="أسماء الدورات المعروضة مبنية على محتوى الأكاديمية الفعلي، مع تصميم بطاقات أوضح وتأكيد على القيمة والمقاعد المتبقية." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {featuredCourses.map((course) => <CourseCard key={course.slug} course={course} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <SectionHeading eyebrow="نتائج وتجارب" title="شهادات طلاب حقيقية" description="آراء حقيقية مرتبطة بدورات STEP والمحتوى المجاني، مع إبراز عامل الثقة قبل قرار الشراء." />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.slice(0, 6).map((testimonial) => (
            <div key={`${testimonial.name}-${testimonial.course}`} className="glass-card rounded-[28px] p-6">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: testimonial.rating }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-8 text-slate-700">“{testimonial.text}”</p>
              <div className="mt-5">
                <div className="font-bold text-slate-950">{testimonial.name}</div>
                <div className="text-xs text-slate-500">{testimonial.course}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="rounded-[36px] bg-gradient-to-r from-blue-700 to-slate-950 p-8 text-white md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <p className="text-sm font-bold text-amber-300">عرض تحفيزي</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">العرض الحالي ينتهي خلال 48 ساعة — والطلب على الدفعة الجديدة مرتفع.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-8 text-white/80">استغل صفحة الدفع المطورة مع كود خصم، إضافات ذكية، وفاتورة فورية. وبعد الشراء انتقل مباشرة لاختباراتك أو القنوات الخاصة.</p>
            </div>
            <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
              <div className="flex items-center gap-2 text-sm text-white/80"><Clock3 className="h-4 w-4" /> انتهاء العرض قريبًا</div>
              <div className="mt-4 text-5xl font-black">03</div>
              <p className="mt-2 text-sm text-white/80">مقاعد فقط في مسار البرايفت الحالي</p>
              <Link href="/checkout" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300">
                احجز مكانك الآن
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-14 lg:px-6">
        <SectionHeading eyebrow="FAQ" title="أسئلة شائعة قبل الاشتراك" description="إجابات واضحة عن الحجز، الطباعة، الاختبارات، وربط الموقع بالبوت." />
        <div className="mt-10">
          <FAQAccordion />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="grid gap-6 rounded-[36px] border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-3">
          <div className="space-y-2">
            <ShieldCheck className="h-10 w-10 text-emerald-600" />
            <h3 className="text-xl font-black">أمان وفواتير</h3>
            <p className="text-sm leading-7 text-slate-600">روابط آمنة، سياسات واضحة، وفاتورة قابلة للطباعة مع QR للتحقق.</p>
          </div>
          <div className="space-y-2">
            <Trophy className="h-10 w-10 text-amber-500" />
            <h3 className="text-xl font-black">دليل اجتماعي قوي</h3>
            <p className="text-sm leading-7 text-slate-600">إحصاءات، تقييمات، عناصر ندرة، وإشعارات حية تحفّز القرار بسرعة.</p>
          </div>
          <div className="space-y-2">
            <Sparkles className="h-10 w-10 text-blue-700" />
            <h3 className="text-xl font-black">تصميم عصري</h3>
            <p className="text-sm leading-7 text-slate-600">Glassmorphism، أزرار متدرجة، Micro-interactions، ودعم RTL كامل.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
