import type { Metadata, Viewport } from 'next';
import { Forum, Questrial } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

const displayFont = Forum({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const bodyFont = Questrial({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://shanti-north-bali-redesign.vercel.app'),
  title: 'Shanti North Bali | Natural Panorama View Hotel',
  description: 'A peaceful hotel, restaurant and spa in Sambangan, North Bali, with carved Joglo rooms, mountain views and guided local experiences.',
  keywords: ['Shanti North Bali', 'Sambangan hotel', 'North Bali villas', 'Aling Aling waterfall hotel'],
  openGraph: {
    title: 'Shanti Natural Panorama View',
    description: 'Carved Joglo rooms, natural views and warm Balinese hospitality in North Bali.',
    images: ['/images/hero-joglo-1440.webp'],
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#173f35',
};

const hotelSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Shanti Natural Panorama View Hotel Bar and Restaurant',
  telephone: '+62 812 382 4800',
  email: 'info@shantinorthbali.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Raya Desa Sambangan',
    addressLocality: 'Sambangan, Sukasada',
    addressRegion: 'Bali',
    postalCode: '81161',
    addressCountry: 'ID',
  },
  amenityFeature: ['Restaurant', 'Swimming pool', 'Spa', 'Yoga pavilion'].map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }} />
      </body>
    </html>
  );
}
