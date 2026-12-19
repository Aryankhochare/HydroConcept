import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

const ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/configurator', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/gallery', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/location', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/faqs', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/testimonials', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/warranty', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/careers', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/sitemap', changeFrequency: 'monthly', priority: 0.4 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path || '/'}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
