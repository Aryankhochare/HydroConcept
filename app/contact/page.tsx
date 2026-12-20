import ContactClient from './ContactClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact & Book Studio Consultation',
  description:
    'Book hydro dipping, ceramic coating, or PPF at HYDRO CONCEPT Studio in Dombivli, Maharashtra. Message +91 99878 78093 on WhatsApp or schedule online.',
  path: '/contact',
  keywords: [
    'contact Hydro Concept',
    'book PPF Dombivli',
    'ceramic coating quote Maharashtra',
    'hydro dipping consultation',
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact HYDRO CONCEPT Studio',
          url: `${SITE_URL}/contact`,
          mainEntity: {
            '@id': `${SITE_URL}/#organization`,
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <ContactClient />
    </>
  );
}
