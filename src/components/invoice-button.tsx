'use client';

type InvoiceButtonProps = {
  studentName?: string;
  productName?: string;
  amount?: number;
  invoiceId?: string;
};

export function InvoiceButton({
  studentName = 'طالب STEP',
  productName = 'طلب أكاديمية عايد STEP 2026',
  amount = 599,
  invoiceId = 'AYED-2026-001',
}: InvoiceButtonProps) {
  function openPrintableInvoice() {
    const verifyUrl = `https://ayed-academy-step.vercel.app/invoices/${invoiceId}`;
    const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(verifyUrl)}&size=180`;
    const printWindow = window.open('', '_blank', 'width=980,height=900');
    if (!printWindow) return;

    printWindow.document.write(`
      <html lang="ar" dir="rtl">
        <head>
          <title>فاتورة ${invoiceId}</title>
          <style>
            body{font-family:Tahoma,Arial,sans-serif;background:#f8fafc;padding:24px;color:#0f172a}
            .sheet{max-width:860px;margin:auto;background:#fff;border:1px solid #e2e8f0;border-radius:24px;padding:32px}
            .brand{display:flex;justify-content:space-between;gap:16px;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:20px}
            .logo{font-size:28px;font-weight:800;color:#1e40af}
            .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:24px}
            .card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:18px;padding:16px}
            .label{font-size:12px;color:#64748b;margin-bottom:6px}
            .value{font-size:18px;font-weight:800}
            .summary{margin-top:24px;border:1px solid #e2e8f0;border-radius:18px;padding:20px}
            .row{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid #e2e8f0}
            .row:last-child{border-bottom:none}
            .footer{margin-top:24px;display:flex;justify-content:space-between;gap:20px;align-items:flex-end}
            img{border-radius:16px;border:1px solid #e2e8f0}
            @media print{body{background:#fff;padding:0}.sheet{border:none}}
          </style>
        </head>
        <body>
          <div class="sheet">
            <div class="brand">
              <div>
                <div class="logo">أكاديمية عايد STEP 2026</div>
                <div style="margin-top:8px;color:#475569">فاتورة قابلة للطباعة والتحقق</div>
              </div>
              <div style="text-align:left">
                <div style="font-size:12px;color:#64748b">رقم الفاتورة</div>
                <div style="font-size:22px;font-weight:800">${invoiceId}</div>
              </div>
            </div>
            <div class="grid">
              <div class="card"><div class="label">اسم الطالب</div><div class="value">${studentName}</div></div>
              <div class="card"><div class="label">المنتج</div><div class="value">${productName}</div></div>
              <div class="card"><div class="label">الإجمالي</div><div class="value">${amount.toLocaleString('ar-SA')} ر.س</div></div>
              <div class="card"><div class="label">الحالة</div><div class="value">مدفوع / جاهز للطباعة</div></div>
            </div>
            <div class="summary">
              <div class="row"><strong>البنك</strong><span>بنك الإنماء</span></div>
              <div class="row"><strong>رقم الحساب</strong><span>68206067557000</span></div>
              <div class="row"><strong>الآيبان</strong><span>SA4905000068206067557000</span></div>
              <div class="row"><strong>المستفيد</strong><span>مؤسسة كريتيفا جلوبال لتقنية المعلومات</span></div>
            </div>
            <div class="footer">
              <div style="max-width:420px;line-height:1.9;color:#475569">
                استخدم رمز QR للتحقق من الفاتورة أو مشاركتها مع الطالب. يمكن حفظ الصفحة PDF من نافذة الطباعة مباشرة.
              </div>
              <div style="text-align:center">
                <img src="${qrUrl}" width="160" height="160" alt="QR Code" />
                <div style="margin-top:8px;font-size:12px;color:#64748b">رابط التحقق: ${verifyUrl}</div>
              </div>
            </div>
          </div>
          <script>window.onload = () => window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  }

  return (
    <button onClick={openPrintableInvoice} className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
      طباعة / حفظ PDF
    </button>
  );
}
