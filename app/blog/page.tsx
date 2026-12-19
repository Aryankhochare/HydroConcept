import BlogClient from './BlogClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'The Hydro Journal — Surface Science Blog',
  description:
    'Technical automotive detailing guides, ceramic coating chemistry, hydro dipping engineering, and paint preservation insights from HYDRO CONCEPT.',
  path: '/blog',
  keywords: [
    'automotive detailing blog',
    'ceramic coating science',
    'hydro dipping guide',
    'PPF maintenance tips',
  ],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'The Hydro Journal',
          url: `${SITE_URL}/blog`,
          publisher: {
            '@id': `${SITE_URL}/#organization`,
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <BlogClient />
    </>
  );
}
