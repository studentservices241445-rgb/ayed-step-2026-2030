'use client';

import Link from 'next/link';
import { HelpCircle, MessageCircleMore, Send } from 'lucide-react';
import { useState } from 'react';

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Link
        href="https://wa.me/message/SS3EDZMFISGLE1"
        target="_blank"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-black text-white shadow-2xl transition hover:scale-[1.02] hover:bg-emerald-500"
      >
        <Send className="h-4 w-4" />
        واتساب المساعدة
      </Link>

      <div className="fixed bottom-5 left-5 z-50">
        {open ? (
          <div className="mb-3 w-[310px] rounded-[28px] border border-blue-100 bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-black text-slate-950">المساعد الفوري</div>
                <div className="text-xs text-slate-500">نرشدك للدورة، الاختبار، أو طريقة الدفع.</div>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">إغلاق</button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50 p-3">ابدأ باختبار المستوى لو مش متأكد من الباقة المناسبة.</div>
              <div className="rounded-2xl bg-slate-50 p-3">لو موعدك قريب، ادخل على محاكاة STEP الكاملة وراجع تقريرك.</div>
              <div className="rounded-2xl bg-slate-50 p-3">لو عايز تفعيل سريع، ارفع إيصال التحويل من صفحة الدفع أو افتح البوت.</div>
            </div>
            <div className="mt-4 grid gap-2">
              <Link href="/tests" className="rounded-2xl bg-blue-700 px-4 py-3 text-center text-sm font-bold text-white">اختبار المستوى</Link>
              <Link href="/step-2026" className="rounded-2xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-800">معلومات STEP 2026</Link>
              <Link href="https://t.me/AyedAcademySTEP2026_bot" target="_blank" className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-700">افتح البوت</Link>
            </div>
          </div>
        ) : null}
        <button
          onClick={() => setOpen((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-4 py-3 text-sm font-black text-white shadow-2xl transition hover:scale-[1.02] hover:bg-blue-600"
        >
          <MessageCircleMore className="h-4 w-4" />
          Live Chat
        </button>
      </div>

      <Link href="/faq" className="fixed right-5 top-28 z-50 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-3 text-sm font-black text-amber-700 shadow-xl">
        <HelpCircle className="h-4 w-4" />
        دليل سريع
      </Link>
    </>
  );
}
