export const bankDetails = {
  bankName: 'بنك الإنماء',
  accountNumber: '68206067557000',
  iban: 'SA4905000068206067557000',
  accountHolder: 'مؤسسة كريتيفا جلوبال لتقنية المعلومات',
};

export const paymentMethods = [
  {
    id: 'moyasar',
    title: 'Visa / Mada',
    description: 'تكامل جاهز للربط مع Moyasar أو PayTabs للدفع الفوري الآمن.',
    status: 'ready',
  },
  {
    id: 'bank_transfer',
    title: 'تحويل بنكي',
    description: 'رفع صورة الإيصال ثم مراجعة الإدارة وإضافة الطالب تلقائيًا بعد الموافقة.',
    status: 'active',
  },
];
