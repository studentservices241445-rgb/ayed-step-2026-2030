import { FAQAccordion } from '@/components/faq-accordion';
import { SectionHeading } from '@/components/section-heading';

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 lg:px-6">
      <SectionHeading title="الأسئلة الشائعة" description="إجابات مختصرة وواضحة لأكثر ما يسأل عنه الطلاب قبل الشراء وبعد التفعيل." />
      <div className="mt-10">
        <FAQAccordion />
      </div>
    </div>
  );
}
