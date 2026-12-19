import GalleryClient from './GalleryClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Transformation Gallery & Build Reels',
  description:
    'View completed hydro dipping, self-healing PPF, custom paint, and ceramic coating transformations for supercars, bikes, and SUVs at HYDRO CONCEPT.',
  path: '/gallery',
  keywords: [
    'hydro dipping gallery',
    'PPF transformation portfolio',
    'custom car paint gallery',
    'supercar detailing Mumbai',
  ],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'HYDRO CONCEPT Transformation Gallery',
          url: `${SITE_URL}/gallery`,
          description:
            'Portfolio of automotive hydro dipping, PPF wraps, custom paint, and ceramic coating builds.',
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />
      <GalleryClient />
    </>
  );
}
