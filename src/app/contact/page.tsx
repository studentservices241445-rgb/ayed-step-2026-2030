export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 lg:px-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-black text-slate-950">تواصل معنا</h1>
          <p className="mt-4 text-sm leading-8 text-slate-600">للاستفسار عن الدورات أو الدفع أو التفعيل، استخدم النموذج أو افتح البوت مباشرة.</p>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <p>Telegram: @AyedAcademySTEP2026_bot</p>
            <p>Owner: @Acadmey_Ayed</p>
            <p>قناة الإدارة: -1003880008474</p>
          </div>
        </div>
        <form className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid gap-4">
            <input placeholder="الاسم" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
            <input placeholder="البريد الإلكتروني" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
            <textarea placeholder="كيف نقدر نساعدك؟" rows={6} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-700" />
            <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white">إرسال الرسالة</button>
          </div>
        </form>
      </div>
    </div>
  );
}
