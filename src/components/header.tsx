'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, ShoppingCart, Bot } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

const links = [
  ['الرئيسية', '/'],
  ['STEP 2026', '/step-2026'],
  ['الاختبارات', '/tests'],
  ['الدورات', '/courses'],
  ['الدفع', '/checkout'],
  ['الأسئلة الشائعة', '/faq'],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/official/logo-social.jpg" alt="Aayed STEP Academy" width={46} height={46} className="rounded-2xl object-cover shadow-sm" />
          <div>
            <p className="text-sm font-black text-slate-900">أكاديمية عايد STEP 2026</p>
            <p className="text-xs text-slate-500">موقع بيع + تعلم + اختبارات + متابعة</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-semibold text-slate-700 transition hover:text-blue-700">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href={siteConfig.botUrl} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition hover:bg-blue-100">
            <Bot className="h-4 w-4" />
            افتح البوت
          </Link>
          <Link href="/checkout" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700">
            <ShoppingCart className="h-4 w-4" />
            ابدأ الشراء
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="inline-flex rounded-full border border-slate-200 p-2 text-slate-700 lg:hidden" aria-label="فتح القائمة">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <div className={cn('border-t border-slate-200 bg-white lg:hidden', open ? 'block' : 'hidden')}>
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              {label}
            </Link>
          ))}
          <Link href={siteConfig.botUrl} target="_blank" className="rounded-xl border border-blue-200 px-4 py-3 text-sm font-bold text-blue-700">افتح البوت</Link>
          <Link href="/checkout" className="rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white">ابدأ الشراء</Link>
        </div>
      </div>
    </header>
  );
}
