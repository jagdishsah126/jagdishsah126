import type { Metadata, Viewport } from "next";
import "./globals.css";
import RotationGuard from "../components/system/RotationGuard";
import "./nocturne.css";
import "./collection.css";
import { Frame } from "@/components/nocturne/Frame";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const SITE_URL = "https://jagdishsah.com.np";
const OG_IMAGE = {
  url: "/og/home.jpg",
  width: 1200,
  height: 630,
  alt: "Jagdish Sah — Computer Engineering Student and NEPSE Market Analyst",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Jagdish Sah — Computer Engineering Student & NEPSE Analyst",
  description:
    "Computer Engineering student at IOE WRC Pokhara and NEPSE market analyst from Siraha, Nepal. Projects, market research and official CV.",
  authors: [{ name: "Jagdish Sah", url: SITE_URL }],
  creator: "Jagdish Sah",
  publisher: "Jagdish Sah",
  alternates: {
    canonical: SITE_URL + "/",
  },
  openGraph: {
    title: "Jagdish Sah — Computer Engineering Student & NEPSE Analyst",
    description:
      "Projects, NEPSE market research and CV of Jagdish Sah, Computer Engineering student at IOE WRC Pokhara.",
    url: SITE_URL + "/",
    siteName: "Nocturne · Jagdish Sah",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    // Card type only. Title, description and image fall through to the page's
    // own og:* tags, so each route previews as itself instead of as the home card.
    card: "summary_large_image",
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060c16",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": SITE_URL + "/#person",
      name: "Jagdish Sah",
      alternateName: ["Jagdish"],
      gender: "Male",
      nationality: "Nepalese",
      birthPlace: {
        "@type": "Place",
        name: "Bishnupur, Siraha, Nepal",
      },
      homeLocation: {
        "@type": "Place",
        name: "Bishnupur, Siraha, Nepal",
      },
      workLocation: {
        "@type": "Place",
        name: "Pokhara, Nepal",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Sagarmatha Higher Secondary School",
          location: "Mirchaiya, Siraha, Nepal",
        },
        {
          "@type": "EducationalOrganization",
          name: "Prasadi Academy",
          location: "Lalitpur, Nepal",
        },
        {
          "@type": "EducationalOrganization",
          name: "Institute of Engineering (IOE), Western Regional Campus (WRC), Tribhuvan University",
          location: "Pokhara, Nepal",
        },
      ],
      jobTitle: "Computer Engineering Student & NEPSE Market Analyst",
      knowsAbout: [
        "Computer Engineering",
        "Python",
        "Nepal Stock Exchange (NEPSE)",
        "Financial Market Analysis",
        "Autonomous Data Pipelines",
        "Full-Stack Web Development",
        "Agentic AI Development",
      ],
      url: SITE_URL,
      image: {
        "@type": "ImageObject",
        url: SITE_URL + "/hero-portrait.webp",
        width: 760,
        height: 942,
        caption: "Jagdish Sah",
      },
      hasOccupation: {
        "@type": "Occupation",
        name: "Computer Engineering Student and NEPSE Market Analyst",
        occupationLocation: {
          "@type": "City",
          name: "Pokhara, Nepal",
        },
        skills:
          "Computer Engineering, Python, NEPSE market analysis, autonomous data pipelines, full-stack web development",
      },
      // Every profile that represents the same person. Search engines use this
      // to merge the entities into one; the root should list all of them, not
      // just the GitHub ones.
      sameAs: [
        "https://github.com/jagdishsah126",
        "https://github.com/DayaSah",
        "https://github.com/Jagdishsah",
        "https://github.com/YourZara",
        "https://www.linkedin.com/in/jagdishsah/",
        "https://www.instagram.com/jagdish___sah/",
        "https://www.facebook.com/jagdish.sah.king/",
        "https://url.jagdishsah.com.np/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "/#website",
      url: SITE_URL + "/",
      name: "Jagdish Sah — Personal Universe",
      description:
        "Personal Hub, Interactive Projects, and Official CV of Jagdish Sah",
      publisher: {
        "@id": SITE_URL + "/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <RotationGuard />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Frame>{children}</Frame>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
