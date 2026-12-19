import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SanitySiteProvider } from '@/components/SanitySiteProvider';
import { JsonLd } from '@/components/JsonLd';
import { getSiteSettings } from '@/sanity/lib/fetchers';
import {
  SITE_NAME,
  SITE_URL,
  buildAutoRepairJsonLd,
  buildWebSiteJsonLd,
} from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const ogImage = settings?.workshopLandscapeUrl || settings?.studioFacilityUrl;
  const iconEntries = [
    ...(settings?.brandLogoUrl ? [{ url: settings.brandLogoUrl, type: 'image/png' }] : []),
    ...(settings?.brandLogoSvgUrl ? [{ url: settings.brandLogoSvgUrl, type: 'image/svg+xml' }] : []),
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: 'HYDRO CONCEPT | Hydro Dipping, PPF & Ceramic Studio',
      template: `%s | ${SITE_NAME}`,
    },
    description:
      'Cleanroom automotive styling & protection studio in Dombivli, Maharashtra. Hydro dipping, 9H graphene ceramic coating, self-healing PPF, custom paint & 3D studio.',
    keywords: [
      'Hydro Concept',
      'hydro dipping Dombivli',
      'ceramic coating Mumbai',
      'paint protection film PPF Thane',
      'automotive styling studio Maharashtra',
      'custom car painting',
      'alloy wheel restoration',
      '3D car configurator',
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: {
      canonical: '/',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: SITE_URL,
      siteName: SITE_NAME,
      title: 'HYDRO CONCEPT | Hydro Dipping, PPF & Ceramic Studio',
      description:
        'Cleanroom automotive styling & protection studio in Dombivli, Maharashtra. Precision hydro dipping, 9H ceramic coating, self-healing PPF & custom paint.',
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
    ...(iconEntries.length > 0
      ? {
          icons: {
            icon: iconEntries,
            ...(settings?.brandLogoUrl
              ? { apple: [{ url: settings.brandLogoUrl, type: 'image/png' }] }
              : {}),
          },
        }
      : {}),
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased bg-void text-clinical">
        <JsonLd data={buildAutoRepairJsonLd(settings)} />
        <JsonLd data={buildWebSiteJsonLd()} />
        <SanitySiteProvider>{children}</SanitySiteProvider>
      </body>
    </html>
  );
}
