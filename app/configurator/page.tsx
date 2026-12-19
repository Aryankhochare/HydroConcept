import ConfiguratorClient from './ConfiguratorClient';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '3D Car Configurator & Paint Studio',
  description:
    'Customize supercar and SUV paint finishes, alloy rims, and brake calipers in real-time 3D WebGL before booking your build at HYDRO CONCEPT Studio.',
  path: '/configurator',
  keywords: [
    '3D car configurator',
    'custom car paint visualizer',
    'alloy rim visualizer',
    'automotive styling studio',
  ],
});

export default function ConfiguratorPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'HYDRO CONCEPT 3D Automotive Configurator',
          url: `${SITE_URL}/configurator`,
          applicationCategory: 'DesignApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires WebGL',
        }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: '3D Configurator', path: '/configurator' },
        ])}
      />
      <ConfiguratorClient />
    </>
  );
}
