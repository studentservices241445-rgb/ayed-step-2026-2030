import type { MetadataRoute } from 'next';
import { courses } from '@/data/courses';
import { siteConfig } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/courses', '/checkout', '/dashboard', '/about', '/contact', '/faq', '/terms', '/privacy'];
  return [
    ...pages.map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: path === '' ? 1 : 0.8 })),
    ...courses.map((course) => ({ url: `${siteConfig.url}/courses/${course.slug}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 })),
  ];
}
