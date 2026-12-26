import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const SITE_URL = 'https://unvrit.com';
const SITE_NAME = 'UNVR TECH';
const ORG_NAME = 'UNVR Technologies Pvt. Ltd.';
const SITE_DESCRIPTION =
  'UNVR TECH is a leading technology education center in Pokhara, Nepal. Learn web & mobile development, AI, Python, cybersecurity, data analytics, design, and digital marketing with hands-on, project-based training. 20+ years of experience, rated 5.0 by 5000+ students.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Future Technology Academy in Pokhara, Nepal`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'UNVR TECH',
    'UNVR Technologies',
    'tech education Pokhara',
    'computer training center Pokhara',
    'coding course Nepal',
    'web development course Pokhara',
    'AI course Nepal',
    'Python course Nepal',
    'digital marketing course Pokhara',
    'cybersecurity course Nepal',
    'data analytics course Nepal',
    'mobile app development course',
    'future technology academy',
    'IT training Pokhara',
    'learn to code Nepal',
    'technology institute Pokhara',
  ],
  authors: [{ name: ORG_NAME, url: SITE_URL }],
  creator: ORG_NAME,
  publisher: ORG_NAME,
  category: 'Education',
  classification: 'Technology Education & Training',
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_NP',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Future Technology Academy in Pokhara, Nepal`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/image/image.avif`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Future Technology Academy in Pokhara, Nepal`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Future Technology Academy in Pokhara, Nepal`,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/image/image.avif`],
    site: '@unvrtech',
    creator: '@unvrtech',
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
  icons: {
    icon: '/favicon-32x32.png',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  formatDetection: { telephone: true, address: true, email: true },
  verification: {},
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#00bf63',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link
          rel="manifest"
          href="/manifest.json"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: ORG_NAME,
              description: SITE_DESCRIPTION,
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/image/image.avif`,
              image: `${SITE_URL}/image/image.avif`,
              telephone: '+9779856075934',
              email: 'unvrit@gmail.com',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Quantum Leaf Automation, Gandaki Shree Bindhyabasini Temple',
                addressLocality: 'Pokhara',
                addressRegion: 'Gandaki Province',
                postalCode: '33700',
                addressCountry: 'NP',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 28.2096,
                longitude: 83.9856,
              },
              areaServed: [
                { '@type': 'City', name: 'Pokhara' },
                { '@type': 'AdministrativeArea', name: 'Gandaki Province' },
                { '@type': 'Country', name: 'Nepal' },
              ],
              sameAs: [
                'https://www.facebook.com/519021284799182',
                'https://www.instagram.com/unvrtech/',
                'https://tiktok.com/@unvr.tech',
                'https://www.linkedin.com/in/unvr-technologies-592141338',
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Technology Courses',
                itemListElement: [
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Applied AI & Automation Engineering' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'AI-Assisted Full-Stack Development' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Data Analytics & Business Intelligence' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Cybersecurity & Network Fundamentals' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'IoT, Robotics & Embedded Systems' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'AI Tools & Productivity Mastery' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'AI Business Automation & Smart Chatbots' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Digital Marketing & Social Media Growth' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Business Software, Accounting & Digital Management' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'E-commerce & Digital Business Setup' } },
                ],
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
