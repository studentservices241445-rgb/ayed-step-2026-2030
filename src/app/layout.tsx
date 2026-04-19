import type { Metadata } from 'next';
import { Cairo, Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Analytics } from '@/components/analytics';
import { siteConfig } from '@/data/site';
import { LiveNotifications } from '@/components/live-notifications';
import { FloatingActions } from '@/components/floating-actions';
import { PwaRegister } from '@/components/pwa-register';
import { OfflineStatus } from '@/components/offline-status';

const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: ['/official/banner-official.jpg'],
    locale: 'ar_SA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: ['/official/banner-official.jpg'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-[var(--font-cairo)] text-slate-950 antialiased">
        <Analytics />
        <PwaRegister />
        <Header />
        <LiveNotifications />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        <OfflineStatus />
      </body>
    </html>
  );
}
