import SitemapClient from './SitemapClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Studio Sitemap & Platform Directory',
  description:
    'Browse all HYDRO CONCEPT pages including automotive services, 3D car configurator, transformation gallery, studio location, FAQs, and policies.',
  path: '/sitemap',
});

export default function SitemapPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'HYDRO CONCEPT Studio Sitemap',
          url: `${SITE_URL}/sitemap`,
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Sitemap', path: '/sitemap' },
        ])}
      />
      <SitemapClient />
    </>
  );
}
