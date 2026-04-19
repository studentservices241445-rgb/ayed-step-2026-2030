import Link from 'next/link';
import Image from 'next/image';

const footerLinks = {
  platform: [
    ['الدورات', '/courses'],
    ['الاختبارات', '/tests'],
    ['STEP 2026', '/step-2026'],
    ['الدفع والاشتراك', '/checkout'],
  ],
  company: [
    ['عن الأكاديمية', '/about'],
    ['تواصل معنا', '/contact'],
    ['الأسئلة الشائعة', '/faq'],
  ],
  legal: [
    ['الشروط والأحكام', '/terms'],
    ['سياسة الخصوصية', '/privacy'],
    ['سياسة الاسترجاع', '/refund'],
    ['سياسة الكوكيز', '/cookie-policy'],
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image src="/official/logo-social.jpg" alt="Aayed Logo" width={48} height={48} className="rounded-2xl object-cover" />
            <div>
              <div className="font-black text-white">أكاديمية عايد STEP 2026</div>
              <div className="text-sm text-slate-400">منصة حديثة للتحويل، الدراسة، والمتابعة</div>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            كل ما يحتاجه طالب STEP في مكان واحد: معلومات رسمية، اختبار تحديد مستوى، محاكاة، بنك أسئلة، متجر، فواتير، ودعم مباشر.
          </p>
        </div>

        {Object.entries(footerLinks).map(([section, items]) => (
          <div key={section}>
            <h3 className="mb-4 text-sm font-black text-white">
              {section === 'platform' ? 'المنصة' : section === 'company' ? 'الأكاديمية' : 'القانونية'}
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              {items.map(([label, href]) => (
                <Link key={href} href={href} className="block transition hover:text-white">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 أكاديمية عايد STEP 2026 — جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
