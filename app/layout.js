import { Cairo, Inter, Playfair_Display, Poppins } from 'next/font/google';
import Navbar from '@/components/Navbar';
import FloatingActions from '@/components/FloatingActions';
import Footer from '@/components/Footer';
import LanguageProvider from '@/components/LanguageProvider';
import SmoothScroll from '@/components/SmoothScroll';
import { products } from '@/data/products';
import { company } from '@/data/site';
import { dirFor } from '@/lib/i18n';
import { getLang, getT } from '@/lib/i18n-server';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});
// Arabic typeface, used only when Arabic is selected (see html[lang='ar'] in globals.css).
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-arabic',
  display: 'swap',
  preload: false,
});

const description =
  'AL RAEES Metal Utensils Manufacturing LLC is a Dubai based stainless steel and metal fabrication company: commercial kitchen equipment, exhaust hoods, chillers, wall cladding, hand railing and ducting work. Industrial Area No.1, Ras Al Khor, Dubai.';

const baseMetadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} | Stainless Steel Kitchen Equipment, Dubai`,
    template: `%s | ${company.shortName} Metal`,
  },
  description,
  keywords: [
    'stainless steel fabrication Dubai',
    'commercial kitchen equipment UAE',
    'kitchen exhaust hood',
    'stainless steel sinks and tables',
    'bain marie',
    'work top chiller',
    'wall cladding',
    'hand railing',
    'ducting work',
    'Ras Al Khor',
    'AL RAEES Metal',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: company.url,
    siteName: company.name,
    title: `${company.name} | ${company.tagline}`,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.name} | ${company.tagline}`,
    description,
  },
  robots: { index: true, follow: true },
  // Social preview images come from app/opengraph-image.jpg and app/twitter-image.jpg.
  // Optional: paste the Google Search Console verification token into GOOGLE_SITE_VERIFICATION.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: true, email: true, address: true },
  category: 'business',
};

// Social and search metadata stay in English; the browser tab title follows the visitor's language.
export function generateMetadata() {
  const t = getT();
  return {
    ...baseMetadata,
    title: { ...baseMetadata.title, default: t(baseMetadata.title.default) },
    description: t(description),
  };
}

export const viewport = {
  themeColor: '#050D1F',
  width: 'device-width',
  initialScale: 1,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${company.url}/#business`,
  name: company.name,
  slogan: company.tagline,
  description,
  url: company.url,
  logo: `${company.url}${company.logo}`,
  image: `${company.url}/images/extracted/hero-kitchen.jpg`,
  telephone: company.phones,
  email: company.emails,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Industrial Area No.1, Ras Al Khor',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    addressCountry: 'AE',
  },
  geo: { '@type': 'GeoCoordinates', latitude: company.geo.latitude, longitude: company.geo.longitude },
  hasMap: company.mapUrl,
  areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  knowsAbout: products.map((product) => product.name),
};

export default function RootLayout({ children }) {
  const lang = getLang();
  const t = getT();
  return (
    <html
      lang={lang}
      dir={dirFor(lang)}
      className={`${inter.variable} ${poppins.variable} ${playfair.variable} ${cairo.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded focus:bg-gold focus:text-navy focus:px-4 focus:py-2"
        >
          {t('Skip to content')}
        </a>
        <LanguageProvider lang={lang}>
          <SmoothScroll />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </LanguageProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
