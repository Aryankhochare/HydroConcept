import WarrantyClient from './WarrantyClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Coating, PPF & Hydro Dipping Warranty',
  description:
    'Review official HYDRO CONCEPT warranty coverage: up to 10 years on self-healing PPF, 5 years on ceramic coating, and 2 years on hydro dipping work.',
  path: '/warranty',
  keywords: [
    'PPF 10 year warranty',
    'ceramic coating 5 year warranty',
    'hydro dipping warranty',
  ],
});

export default function WarrantyPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Warranty & Service Guarantee — HYDRO CONCEPT',
          url: `${SITE_URL}/warranty`,
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Warranty', path: '/warranty' },
        ])}
      />
      <WarrantyClient />
    </>
  );
}
