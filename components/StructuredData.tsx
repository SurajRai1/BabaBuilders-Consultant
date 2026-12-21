import { SITE_CONFIG } from '@/lib/constants';
import { SERVICE_AREAS, SERVICE_PAGES, SITE_GEO, SITE_URL } from '@/lib/seo';
import { translations } from '@/lib/translations';

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function HomeStructuredData() {
  const sameAs = [
    SITE_CONFIG.socials.facebook,
    SITE_CONFIG.socials.instagram,
    SITE_CONFIG.socials.tiktok,
  ].filter((url) => url && !/^https?:\/\/(www\.)?(facebook|instagram|tiktok)\.com\/?$/i.test(url));

  const businessSchema = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: 'बाबा बिल्डर्स एण्ड कन्सल्टेन्ट',
    description:
      'Architectural planning, municipal naksha pass, 3D house design, structural engineering, cost estimation, and turnkey house construction consultancy in Itahari, Sunsari, Koshi Province, Nepal.',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/images/og-image.jpg`,
    telephone: [SITE_CONFIG.contact.phoneTel, SITE_CONFIG.contact.secondaryPhoneTel],
    email: SITE_CONFIG.contact.email,
    foundingDate: SITE_CONFIG.location.since,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_GEO.streetAddress,
      addressLocality: SITE_GEO.locality,
      addressRegion: SITE_GEO.administrativeArea,
      postalCode: SITE_GEO.postalCode,
      addressCountry: SITE_GEO.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_GEO.latitude,
      longitude: SITE_GEO.longitude,
    },
    hasMap: SITE_CONFIG.location.mapUrl,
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
        closes: '16:00',
      },
    ],
    areaServed: SERVICE_AREAS.map((name) => ({
      '@type': 'Place',
      name: `${name}, Nepal`,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'House Design, Naksha Pass & Construction Services',
      itemListElement: SERVICE_PAGES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.h1,
          description: service.metaDescription,
          url: `${SITE_URL}/services/${service.slug}`,
          areaServed: 'Sunsari, Koshi Province, Nepal',
        },
      })),
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    inLanguage: ['en', 'ne'],
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: translations.en.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />
    </>
  );
}

export function ServiceStructuredData({
  slug,
  name,
  description,
  image,
  faqs,
}: {
  slug: string;
  name: string;
  description: string;
  image: string;
  faqs: { question: string; answer: string }[];
}) {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE_URL}/services/${slug}`,
    image: `${SITE_URL}${image}`,
    provider: {
      '@type': 'GeneralContractor',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_CONFIG.name,
      telephone: SITE_CONFIG.contact.phoneTel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_GEO.streetAddress,
        addressLocality: SITE_GEO.locality,
        addressRegion: SITE_GEO.administrativeArea,
        postalCode: SITE_GEO.postalCode,
        addressCountry: SITE_GEO.countryCode,
      },
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      '@type': 'Place',
      name: `${area}, Nepal`,
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: `${SITE_URL}/services/${slug}`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />
    </>
  );
}
