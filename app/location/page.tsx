import LocationClient from './LocationClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dombivli Studio Location & Directions',
  description:
    'Visit HYDRO CONCEPT cleanroom automotive studio on Kalyan Shil Road, Katai Naka Rd, Dombivli, Maharashtra 421204. View hours, map & drop-off info.',
  path: '/location',
  keywords: [
    'Hydro Concept Dombivli location',
    'automotive detailing Kalyan Shil Road',
    'PPF studio Thane Navi Mumbai',
  ],
});

export default function LocationPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'HYDRO CONCEPT Studio Location & Directions',
          url: `${SITE_URL}/location`,
          about: {
            '@id': `${SITE_URL}/#organization`,
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.geo-answer-block'],
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Location', path: '/location' },
        ])}
      />
      <LocationClient />
    </>
  );
}
