import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import '../styles/globals.css'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { ThemeProvider } from '../components/layout/ThemeProvider'
import RotationGuard from '../components/system/RotationGuard'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { EDUCATION, PERSONAL, SITE_URL, SOCIAL_LINKS } from '@/data/site'
import { githubProfiles } from '@/data/github-profiles'

const inter = localFont({src:'./fonts/inter.woff2',weight:'100 900',display:'swap'})

const OG_IMAGE = {
  url: '/images/og-legacy.jpg',
  width: 1200,
  height: 630,
  alt: 'Jagdish Sah — Computer Engineering Student and NEPSE Market Analyst',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Jagdish Sah | Computer Engineering Student & NEPSE Analyst',
  description:
    'Portfolio & CV of Jagdish Sah — Computer Engineering student at IOE WRC Pokhara, NEPSE market analyst and builder from Bishnupur, Siraha, Nepal. Projects, data pipelines and official CV.',
  authors: [{ name: PERSONAL.name, url: SITE_URL }],
  creator: PERSONAL.name,
  publisher: PERSONAL.name,
  keywords: [
    'Jagdish Sah',
    'Computer Engineering',
    'IOE WRC Pokhara',
    'NEPSE',
    'Nepal Stock Exchange',
    'Python',
    'Next.js',
    'Data Engineering',
  ],
  alternates: {
    canonical: 'https://jagdishsah.com.np/',
  },
  // This is an alternate design of the same portfolio. Indexing it would put a
  // duplicate of jagdishsah.com.np in the results, so it stays out of the index
  // while still passing link equity through.
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Jagdish Sah | Computer Engineering Student & NEPSE Analyst',
    description:
      'Portfolio & CV of Jagdish Sah — Computer Engineering student at IOE WRC Pokhara and NEPSE market analyst from Siraha, Nepal.',
    url: SITE_URL + '/',
    siteName: 'Jagdish Sah — Legacy Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jagdish Sah | Computer Engineering Student & NEPSE Analyst',
    description:
      'Portfolio & CV of Jagdish Sah — Computer Engineering student at IOE WRC Pokhara and NEPSE market analyst from Siraha, Nepal.',
    images: ['/images/og-legacy.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7faff' },
    { media: '(prefers-color-scheme: dark)', color: '#081222' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSONAL.website + '/#person',
      name: PERSONAL.name,
      alternateName: [PERSONAL.preferredName],
      gender: 'Male',
      nationality: 'Nepalese',
      birthPlace: {
        '@type': 'Place',
        name: PERSONAL.hometown,
      },
      homeLocation: {
        '@type': 'Place',
        name: PERSONAL.hometown,
      },
      workLocation: {
        '@type': 'Place',
        name: 'Pokhara, Nepal',
      },
      affiliation: {
        '@type': 'EducationalOrganization',
        name: EDUCATION[0].institution,
        location: EDUCATION[0].location,
      },
      alumniOf: EDUCATION.slice(1).map((edu) => ({
        '@type': 'EducationalOrganization',
        name: edu.institution,
        location: edu.location,
      })),
      jobTitle: 'Computer Engineering Student & NEPSE Market Analyst',
      knowsAbout: [
        'Computer Engineering',
        'Python',
        'Nepal Stock Exchange (NEPSE)',
        'Financial Market Analysis',
        'Autonomous Data Pipelines',
        'Full-Stack Web Development',
        'Agentic AI Development',
      ],
      url: PERSONAL.website,
      image: {
        '@type': 'ImageObject',
        url: SITE_URL + '/images/profile.webp',
        caption: PERSONAL.name,
      },
      sameAs: [
        ...githubProfiles.map((profile) => profile.url),
        SOCIAL_LINKS.linkedin,
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.facebook,
        SOCIAL_LINKS.linksHub,
      ],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_URL + '/#website',
      url: SITE_URL + '/',
      name: 'Jagdish Sah — Legacy Portfolio',
      description: 'Portfolio, projects and official CV of Jagdish Sah',
      publisher: {
        '@id': PERSONAL.website + '/#person',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <RotationGuard />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col transition-colors`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <Navbar />
          <div id="main-content" tabIndex={-1} className="flex-grow">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
