import FaqsClient from './FaqsClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Hydro Dipping, Ceramic & PPF FAQs',
  description:
    'Answers to common questions on hydro dipping heat tolerance, ceramic coating curing, self-healing PPF durability, and HYDRO CONCEPT studio timelines.',
  path: '/faqs',
  keywords: [
    'hydro dipping FAQ',
    'ceramic coating vs PPF',
    'self-healing PPF questions',
    'automotive detailing FAQ',
  ],
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Frequently Asked Questions — HYDRO CONCEPT',
          url: `${SITE_URL}/faqs`,
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.geo-answer-block'],
          },
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'FAQs', path: '/faqs' },
        ])}
      />
      <FaqsClient />
    </>
  );
}
