import ServicesClient from './ServicesClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata, buildServicesJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Automotive Styling, Hydro Dipping & PPF',
  description:
    'Explore HYDRO CONCEPT cleanroom services: precision hydro dipping, 9H graphene ceramic coating, self-healing PPF, custom paint & alloy restoration.',
  path: '/services',
  keywords: [
    'hydro dipping service',
    '9H ceramic coating Dombivli',
    'self-healing PPF wrap',
    'custom car painting Maharashtra',
    'alloy wheel refurbishment',
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildServicesJsonLd()} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'HYDRO CONCEPT Studio Services',
          url: `${SITE_URL}/services`,
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.geo-answer-block'],
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <ServicesClient />
    </>
  );
}
