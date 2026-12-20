import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'HYDRO CONCEPT — Automotive Styling & Protection Studio',
    short_name: 'HYDRO CONCEPT',
    description:
      'Cleanroom automotive styling, hydro dipping, 9H ceramic coating, self-healing PPF, custom paint, and 3D configurator studio in Dombivli, Maharashtra.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#C8FF2E',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
