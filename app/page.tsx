import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { JsonLd } from '@/components/JsonLd';
import { getSiteSettings } from '@/sanity/lib/fetchers';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const ogImage = settings?.workshopLandscapeUrl || settings?.studioFacilityUrl;

  return {
    title: {
      absolute: 'HYDRO CONCEPT | Hydro Dipping, PPF & Ceramic Studio',
    },
    description:
      'Cleanroom automotive styling & protection studio in Dombivli, Maharashtra. Hydro dipping, 9H ceramic coating, self-healing PPF, custom paint & 3D studio.',
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: SITE_URL,
      siteName: SITE_NAME,
      title: 'HYDRO CONCEPT | Hydro Dipping, PPF & Ceramic Studio',
      description:
        'Cleanroom automotive styling & protection studio in Dombivli, Maharashtra. Hydro dipping, 9H ceramic coating, self-healing PPF, custom paint & 3D studio.',
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: 'HYDRO CONCEPT Automotive Styling & Protection Studio',
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: 'HYDRO CONCEPT | Hydro Dipping, PPF & Ceramic Studio',
      description:
        'Cleanroom automotive styling & protection studio in Dombivli, Maharashtra. Hydro dipping, 9H ceramic coating, self-healing PPF & custom paint.',
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'HYDRO CONCEPT | Automotive Styling, Hydro Dipping, PPF & Ceramic Studio',
          url: SITE_URL,
          about: {
            '@id': `${SITE_URL}/#organization`,
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '#services', '#contact'],
          },
        }}
      />
      <HomeClient />
    </>
  );
}
