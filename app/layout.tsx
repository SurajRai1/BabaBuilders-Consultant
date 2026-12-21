import './globals.css';
import type { Metadata } from 'next';
import { Inter, Mukta, Playfair_Display } from 'next/font/google';
import { SITE_CONFIG } from '@/lib/constants';
import { SITE_GEO, SITE_URL } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const mukta = Mukta({
  subsets: ['devanagari', 'latin'],
  variable: '--font-mukta',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const DEFAULT_TITLE =
  'BABA Builders & Consultant | House Design, Naksha Pass & Construction in Itahari, Sunsari';
const DEFAULT_DESCRIPTION =
  'Trusted house construction, municipal naksha pass, 3D elevation design, structural engineering, and cost estimation in Itahari-5, Pachrukhi, Sunsari & Koshi Province, Nepal.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_CONFIG.name,
  keywords: [
    'BABA Builders and Consultant',
    'house construction Itahari',
    'builders in Itahari',
    'naksha pass Itahari',
    'house design Sunsari',
    '3D house elevation Nepal',
    'building contractor Itahari',
    'engineering consultancy Itahari',
    'structural design Sunsari',
    'house plan Koshi Province',
    'home renovation Itahari',
    'construction supervision Nepal',
    'Dharan Biratnagar builders',
    'घर निर्माण इटहरी',
    'नक्सा पास इटहरी',
    'घर डिजाइन सुनसरी',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ne_NP'],
    url: `${SITE_URL}/`,
    siteName: SITE_CONFIG.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Modern residential house design and construction by BABA Builders & Consultant in Itahari, Sunsari',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/images/og-image.jpg'],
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
  other: {
    'geo.region': SITE_GEO.region,
    'geo.placename': SITE_GEO.placename,
    'geo.position': `${SITE_GEO.latitude};${SITE_GEO.longitude}`,
    ICBM: `${SITE_GEO.latitude}, ${SITE_GEO.longitude}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${mukta.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
