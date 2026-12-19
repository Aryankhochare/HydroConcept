import CareersClient from './CareersClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Careers & Cleanroom Technician Roles',
  description:
    'Join HYDRO CONCEPT in Dombivli. Open roles for certified PPF installers, concours paint correction specialists, and hydro dipping spray technicians.',
  path: '/careers',
  keywords: [
    'PPF installer jobs Maharashtra',
    'automotive detailer careers',
    'hydro dipping technician jobs',
  ],
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Careers at HYDRO CONCEPT',
          url: `${SITE_URL}/careers`,
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ])}
      />
      <CareersClient />
    </>
  );
}
