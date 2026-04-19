'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Copy, CreditCard, FileText, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { InvoiceButton } from '@/components/invoice-button';
import { courses } from '@/data/courses';
import { bankDetails, paymentMethods } from '@/lib/payment';
import { formatPrice } from '@/lib/utils';

type CartItem = {
  slug: string;
  quantity: number;
};

type AddOn = {
  id: string;
  label: string;
  price: number;
};

const discountCodes: Record<string, { type: 'percent' | 'fixed'; value: number; min?: number }> = {
  STEP10: { type: 'percent', value: 10 },
  VIP100: { type: 'fixed', value: 100, min: 500 },
};

const addOns: AddOn[] = [
  { id: 'files', label: 'ملفات PDF ونماذج مراجعة سريعة', price: 49 },
  { id: 'bank', label: 'إضافة بنك الأسئلة الكامل لمدة 90 يومًا', price: 99 },
];

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([
    { slug: courses[1].slug, quantity: 1 },
    { slug: courses[3].slug, quantity: 1 },
  ]);
  const [coupon, setCoupon] = useState('');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['files']);

  const courseMap = useMemo(() => new Map(courses.map((course) => [course.slug, course])), []);
  const cartItems = cart.map((item) => ({ ...item, course: courseMap.get(item.slug)! })).filter((item) => item.course);

  const subtotal = cartItems.reduce((sum, item) => sum + item.course.price * item.quantity, 0);
  const addOnsTotal = addOns.filter((item) => selectedAddOns.includes(item.id)).reduce((sum, item) => sum + item.price, 0);
  const normalizedCoupon = coupon.trim().toUpperCase();
  const currentDiscountRule = discountCodes[normalizedCoupon];
  const discountValue = currentDiscountRule
    ? currentDiscountRule.type === 'percent'
      ? Math.round((subtotal + addOnsTotal) * (currentDiscountRule.value / 100))
      : (currentDiscountRule.min && subtotal + addOnsTotal < currentDiscountRule.min ? 0 : currentDiscountRule.value)
    : 0;
  const taxableAmount = Math.max(subtotal + addOnsTotal - discountValue, 0);
  const vat = Math.round(taxableAmount * 0.15);
  const total = taxableAmount + vat;

  function updateQuantity(slug: string, delta: number) {
    setCart((current) =>
      current
        .map((item) => item.slug === slug ? { ...item, quantity: Math.max(item.quantity + delta, 1) } : item)
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(slug: string) {
    setCart((current) => current.filter((item) => item.slug !== slug));
  }

  function toggleAddOn(id: string) {
    setSelectedAddOns((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.42fr]">
        <div className="space-y-8">
          <section className="glass-card rounded-[32px] p-8">
            <h1 className="text-3xl font-black text-slate-950">سلة المشتريات والدفع</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">واجهة شراء أوضح للطالب: صورة المنتج، الكمية، الإضافات، كود الخصم، وملخص نهائي يشمل الضريبة.</p>
            <div className="mt-6 space-y-4">
              {cartItems.map(({ course, quantity }) => (
                <div key={course.slug} className="grid gap-4 rounded-[28px] border border-slate-100 p-4 md:grid-cols-[120px_1fr_auto] md:items-center">
                  <div className="relative h-28 overflow-hidden rounded-2xl bg-slate-100">
                    <Image src={course.image} alt={course.title} fill className="object-cover" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-black text-slate-950">{course.title}</h3>
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">{course.level}</span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{course.shortDescription}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                      <span className="rounded-full bg-slate-100 px-3 py-1">{course.durationHours} ساعة</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1">{course.students.toLocaleString('ar-SA')} طالب</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-left text-lg font-black text-slate-950">{formatPrice(course.price * quantity)}</div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(course.slug, -1)} className="rounded-full border border-slate-200 p-2 text-slate-700"><Minus className="h-4 w-4" /></button>
                      <span className="min-w-10 text-center text-sm font-black text-slate-950">{quantity}</span>
                      <button onClick={() => updateQuantity(course.slug, 1)} className="rounded-full border border-slate-200 p-2 text-slate-700"><Plus className="h-4 w-4" /></button>
                    </div>
                    <button onClick={() => removeItem(course.slug)} className="inline-flex items-center gap-2 text-xs font-bold text-rose-600">
                      <Trash2 className="h-4 w-4" />
                      حذف من السلة
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {addOns.map((addOn) => {
                const active = selectedAddOns.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    type="button"
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`rounded-[24px] border p-5 text-right transition ${active ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-white'}`}
                  >
                    <div className="text-sm font-black text-slate-950">{addOn.label}</div>
                    <div className="mt-2 text-sm text-slate-600">إضافة اختيارية لرفع قيمة السلة وزيادة الاستفادة.</div>
                    <div className="mt-3 font-black text-emerald-700">{formatPrice(addOn.price)}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto]">
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="كود الخصم — جرّب STEP10 أو VIP100" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
              <div className="rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-slate-950">{discountValue > 0 ? `تم تطبيق خصم ${formatPrice(discountValue)}` : 'سيتم تطبيق الخصم فور إدخال كود صحيح'}</div>
            </div>
          </section>

          <section className="glass-card rounded-[32px] p-8">
            <h2 className="text-2xl font-black text-slate-950">بيانات الطالب</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <input placeholder="الاسم الكامل" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
              <input placeholder="البريد الإلكتروني" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
              <input placeholder="رقم الجوال / واتساب" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
              <input placeholder="معرف Telegram (اختياري)" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
            </div>
          </section>

          <section className="glass-card rounded-[32px] p-8">
            <h2 className="text-2xl font-black text-slate-950">خيارات الدفع</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {paymentMethods.map((method) => (
                <div key={method.id} className="rounded-3xl border border-slate-200 p-5">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-blue-700" />
                    <div className="font-black text-slate-950">{method.title}</div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{method.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[28px] border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700"><ShieldCheck className="h-4 w-4" /> بيانات التحويل البنكي</div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white p-4 text-sm shadow-sm"><div className="text-slate-500">اسم البنك</div><div className="mt-1 font-black text-slate-950">{bankDetails.bankName}</div></div>
                <div className="rounded-2xl bg-white p-4 text-sm shadow-sm"><div className="text-slate-500">رقم الحساب</div><div className="mt-1 flex items-center justify-between gap-3 font-black text-slate-950"><span>{bankDetails.accountNumber}</span><Copy className="h-4 w-4 text-slate-500" /></div></div>
                <div className="rounded-2xl bg-white p-4 text-sm shadow-sm md:col-span-2"><div className="text-slate-500">الآيبان</div><div className="mt-1 flex items-center justify-between gap-3 font-black text-slate-950"><span>{bankDetails.iban}</span><Copy className="h-4 w-4 text-slate-500" /></div></div>
                <div className="rounded-2xl bg-white p-4 text-sm shadow-sm md:col-span-2"><div className="text-slate-500">اسم المستفيد</div><div className="mt-1 font-black text-slate-950">{bankDetails.accountHolder}</div></div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-700">بعد التحويل ارفع صورة الإيصال، وبمجرد المراجعة يتم تفعيل المنتج وإصدار الفاتورة. في بيئة الإنتاج يُفضَّل ربط الرفع بواجهة محمية مع Rate limiting على مستوى الخادم.</p>
              <input type="file" className="mt-4 block w-full rounded-2xl border border-dashed border-emerald-300 bg-white px-4 py-6 text-sm" />
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
          <section className="rounded-[32px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
            <h2 className="text-xl font-black">ملخص الطلب</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between"><span>الإجمالي الفرعي</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex items-center justify-between"><span>الإضافات</span><span>{formatPrice(addOnsTotal)}</span></div>
              <div className="flex items-center justify-between"><span>الخصم</span><span>- {formatPrice(discountValue)}</span></div>
              <div className="flex items-center justify-between"><span>الضريبة 15%</span><span>{formatPrice(vat)}</span></div>
              <div className="h-px bg-white/10" />
              <div className="flex items-center justify-between text-base font-black text-white"><span>الإجمالي النهائي</span><span>{formatPrice(total)}</span></div>
            </div>
            <button className="mt-6 w-full rounded-full bg-amber-400 px-5 py-3 text-sm font-black text-slate-950">إتمام الطلب</button>
            <div className="mt-3"><InvoiceButton amount={total} productName="طلب متجر أكاديمية عايد STEP 2026" /></div>
          </section>
          <section className="glass-card rounded-[32px] p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-blue-700"><FileText className="h-4 w-4" /> الفاتورة والضمان</div>
            <p className="mt-3 text-sm leading-7 text-slate-600">بعد الدفع يقدر الطالب يطبع الفاتورة، يشوف طريقة السداد، ورمز QR للتحقق. التنسيق مناسب للطباعة أو الحفظ PDF.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
