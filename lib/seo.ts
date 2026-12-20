import type { Metadata } from 'next';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://hydroconceptindia.com'
).replace(/\/+$/, '');

export const SITE_NAME = 'HYDRO CONCEPT';

export const STUDIO_INFO = {
  name: 'HYDRO CONCEPT',
  legalName: 'HYDRO CONCEPT Automotive Studio',
  tagline: 'We Make It Shine',
  description:
    'Cleanroom automotive styling & protection studio in Dombivli, Maharashtra specializing in hydro dipping, 9H graphene ceramic coating, self-healing PPF, custom paint, and concours detailing.',
  email: 'hydroconceptindia@gmail.com',
  whatsappDisplay: '+91 99878 78093',
  whatsappUrl: 'https://wa.me/919987878093',
  instagramUrl: 'https://www.instagram.com/hydro_concept_/',
  streetAddress: 'Kalyan Shil Road, Katai Naka Rd, beside Vijay Sagar Hotel',
  locality: 'Dombivli',
  region: 'Maharashtra',
  postalCode: '421204',
  country: 'IN',
  areaServed: ['Dombivli', 'Kalyan', 'Thane', 'Navi Mumbai', 'Mumbai'],
  openingHoursText: 'Mon – Sat: 9:00 AM – 7:30 PM',
} as const;

export const CORE_SERVICES_CATALOG = [
  {
    name: 'Precision Hydro Dipping (Water Transfer Printing)',
    slug: 'hydro-dipping',
    description:
      'Immersion water transfer printing for automotive trims, engine covers, alloys, and helmets sealed beneath 2K automotive clearcoat.',
  },
  {
    name: '9H & Graphene Ceramic Coating',
    slug: 'ceramic-coating',
    description:
      'Covalent SiO2 and graphene nano-ceramic surface matrix delivering extreme hydrophobicity, UV resistance, and gloss with up to 5-year warranty.',
  },
  {
    name: 'Self-Healing Paint Protection Film (PPF)',
    slug: 'ppf',
    description:
      '8.5-mil aliphatic polyurethane armor in gloss or stealth matte with heat-activated self-healing and up to 10-year warranty.',
  },
  {
    name: 'Bespoke Custom Automotive & Bike Paint',
    slug: 'custom-paint',
    description:
      'Downdraft booth custom metallics, candy pearls, color-shift pigments, and spectrophotometer OEM paint matching.',
  },
  {
    name: 'Concours Car Detailing & Paint Correction',
    slug: 'detailing',
    description:
      'Ultrasonic clearcoat measurement, multi-stage rotary defect elimination, and interior steam sterilization.',
  },
  {
    name: 'Alloy Wheel & Caliper Refurbishment',
    slug: 'alloy-caliper',
    description:
      'Electrostatic powder coating, CNC diamond-cut wheel restoration, and 1200°F high-temp brake caliper ceramic refinishing.',
  },
] as const;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage,
  type = 'website',
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle = normalizedPath === '/' ? title : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                width: 1200,
                height: 630,
                alt: `${SITE_NAME} — ${title}`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title: fullTitle,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildAutoRepairJsonLd(media?: {
  brandLogoUrl?: string;
  workshopLandscapeUrl?: string;
  studioFacilityUrl?: string;
}) {
  const orgImage = media?.workshopLandscapeUrl || media?.studioFacilityUrl;
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': `${SITE_URL}/#organization`,
    name: STUDIO_INFO.name,
    legalName: STUDIO_INFO.legalName,
    url: SITE_URL,
    ...(media?.brandLogoUrl ? { logo: media.brandLogoUrl } : {}),
    ...(orgImage ? { image: orgImage } : {}),
    description: STUDIO_INFO.description,
    slogan: STUDIO_INFO.tagline,
    email: STUDIO_INFO.email,
    telephone: STUDIO_INFO.whatsappDisplay,
    priceRange: '₹₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: STUDIO_INFO.streetAddress,
      addressLocality: STUDIO_INFO.locality,
      addressRegion: STUDIO_INFO.region,
      postalCode: STUDIO_INFO.postalCode,
      addressCountry: STUDIO_INFO.country,
    },
    areaServed: STUDIO_INFO.areaServed.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '19:30',
      },
    ],
    sameAs: [STUDIO_INFO.instagramUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Automotive Styling & Surface Protection Services',
      itemListElement: CORE_SERVICES_CATALOG.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: `${SITE_URL}/services#${service.slug}`,
        },
      })),
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: STUDIO_INFO.description,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  };
}

export function buildServicesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Automotive Styling, Hydro Dipping, PPF & Ceramic Coating',
    provider: {
      '@type': 'AutoRepair',
      '@id': `${SITE_URL}/#organization`,
      name: STUDIO_INFO.name,
      url: SITE_URL,
    },
    areaServed: STUDIO_INFO.areaServed.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Hydro Concept Studio Services',
      itemListElement: CORE_SERVICES_CATALOG.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: `${SITE_URL}/services#${service.slug}`,
        },
      })),
    },
  };
}
