import AboutClient from './AboutClient';
import { JsonLd } from '@/components/JsonLd';
import { getTeamMembers } from '@/sanity/lib/fetchers';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Our Cleanroom Automotive Studio',
  description:
    'Meet the track-bred founders and surface engineering specialists behind HYDRO CONCEPT—500+ vehicles transformed in our cleanroom detailing studio.',
  path: '/about',
  keywords: [
    'about Hydro Concept',
    'cleanroom automotive studio',
    'detailing specialists Dombivli',
  ],
});

export default async function AboutPage() {
  const team = await getTeamMembers();
  const founder = team.find((m) => m.isFounder) || team[0];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About HYDRO CONCEPT Studio',
          url: `${SITE_URL}/about`,
          mainEntity: {
            '@id': `${SITE_URL}/#organization`,
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'h2'],
          },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: founder?.name || 'Rushab Gala',
          jobTitle: founder?.role || 'Founder & Pilot #77',
          description:
            'Founder of HYDRO CONCEPT and Royal Enfield Continental GT Cup racer specializing in cleanroom automotive surface protection and hydro dipping.',
          worksFor: {
            '@id': `${SITE_URL}/#organization`,
          },
          url: `${SITE_URL}/about`,
          ...(founder?.photoUrl ? { image: founder.photoUrl } : {}),
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <AboutClient />
    </>
  );
}
