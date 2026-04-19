import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'أكاديمية عايد STEP 2026',
    short_name: 'Ayed STEP',
    description: 'منصة STEP 2026 الحديثة للاختبارات والدورات والمتابعة',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1E40AF',
    orientation: 'portrait',
    icons: [
      {
        src: '/official/logo.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
      },
      {
        src: '/official/logo.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
      {
        src: '/official/logo-social.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'اختبار المستوى',
        short_name: 'الاختبار',
        url: '/tests',
      },
      {
        name: 'معلومات STEP 2026',
        short_name: 'STEP 2026',
        url: '/step-2026',
      },
    ],
  };
}
