import PrivacyClient from './PrivacyClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy & Data Governance',
  description:
    'Read how HYDRO CONCEPT collects, secures, and protects client booking details, 3D configurator specs, and vehicle photography records.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy — HYDRO CONCEPT',
          url: `${SITE_URL}/privacy`,
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <PrivacyClient />
    </>
  );
}
