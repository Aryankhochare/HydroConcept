import type { MetadataRoute } from 'next';
import { getSiteSettings } from '@/sanity/lib/fetchers';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSiteSettings();
  const icons: MetadataRoute.Manifest['icons'] = [
    ...(settings?.brandLogoUrl
      ? [{ src: settings.brandLogoUrl, sizes: '512x512', type: 'image/png' }]
      : []),
    ...(settings?.brandLogoSvgUrl
      ? [{ src: settings.brandLogoSvgUrl, sizes: 'any', type: 'image/svg+xml' }]
      : []),
  ];

  return {
    name: 'HYDRO CONCEPT — Automotive Styling & Protection Studio',
    short_name: 'HYDRO CONCEPT',
    description:
      'Cleanroom automotive styling, hydro dipping, 9H ceramic coating, self-healing PPF, custom paint, and 3D configurator studio in Dombivli, Maharashtra.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#C8FF2E',
    ...(icons.length > 0 ? { icons } : {}),
  };
}
