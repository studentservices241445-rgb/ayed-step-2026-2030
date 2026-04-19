# SETUP.md

## متطلبات التشغيل
- Node.js 20+
- npm 10+
- حساب Supabase
- حساب Vercel
- مفاتيح Moyasar أو PayTabs

## التشغيل المحلي
1. انسخ `.env.example` إلى `.env.local`
2. ثبّت الحزم:
   `npm install`
3. شغّل المشروع:
   `npm run dev`
4. افتح `http://localhost:3000`

## إعداد Supabase
1. أنشئ مشروع جديد.
2. نفّذ محتوى `supabase/schema.sql` في SQL Editor.
3. فعّل البريد السحري Magic Link من Auth.
4. أنشئ Buckets للملفات والإيصالات والفواتير.

## الدفع
- **Moyasar / PayTabs**: ضع المفاتيح في متغيرات البيئة.
- **تحويل بنكي**: البيانات مضمنة في الواجهة ويمكن ربط رفع الإيصال بـ Supabase Storage.

## النشر على Vercel
1. ارفع المشروع إلى GitHub.
2. من Vercel اختر Import Project.
3. أضف متغيرات البيئة من `.env.example`.
4. نفّذ `Deploy`.
5. اربط الدومين المطلوب أو استخدم رابط Vercel الناتج.

## ملاحظات
- تأكد من تحديث `NEXT_PUBLIC_SITE_URL` بعد النشر.
- يفضّل تفعيل سياسات RLS في Supabase قبل التشغيل الإنتاجي.
