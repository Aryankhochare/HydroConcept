import TestimonialsClient from './TestimonialsClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Client Reviews & Supercar Testimonials',
  description:
    'Read 5-star client reviews from Porsche, Lamborghini, Mercedes-AMG, and SUV owners who trust HYDRO CONCEPT for PPF, hydro dipping & paint correction.',
  path: '/testimonials',
  keywords: [
    'Hydro Concept reviews',
    'PPF client testimonials',
    'supercar detailing reviews India',
  ],
});

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Client Testimonials — HYDRO CONCEPT',
          url: `${SITE_URL}/testimonials`,
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Testimonials', path: '/testimonials' },
        ])}
      />
      <TestimonialsClient />
    </>
  );
}
