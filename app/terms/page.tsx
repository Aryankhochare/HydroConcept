import TermsClient from './TermsClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms of Service & Studio Agreement',
  description:
    'Review HYDRO CONCEPT standard vehicle intake inspections, quotation validity, booking deposits, substrate policies, and studio service terms.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Terms of Service — HYDRO CONCEPT',
          url: `${SITE_URL}/terms`,
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ])}
      />
      <TermsClient />
    </>
  );
}
