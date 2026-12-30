import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Fira_Code, Caveat, Fraunces } from "next/font/google";
import "./globals.css";
import "./garden.css";
import "./pages.css";
import "./grove.css";
import "./forest.css";
import "./love.css";
import RotationGuard from "../components/system/RotationGuard";
import Masthead from "../components/postcards/Masthead";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const fira = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

import Link from "next/link";

const title = "With love, Jagdish Sah";
const description = "From Room 204 to the moon over Phewa, a little book of letters for the person I want to grow old with.";
export const metadata: Metadata = {
  title: { default: title, template: "%s · With love, Jagdish" },
  description,
  metadataBase: new URL(process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "http://localhost:3000"),
  icons: { icon: "/heart.svg", apple: "/heart.svg" },
  robots: { index: false, follow: false },
  openGraph: { title, description, images: ["/afterglow.webp"] },
};
export const viewport: Viewport = { themeColor: "#130d19" };
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={`${jakarta.variable} ${fira.variable} ${caveat.variable} ${fraunces.variable}`}>
    <head><RotationGuard /></head>
    <body>
      <a className="skip-link" href="#main-content">Skip to the letter</a>
      <Masthead />
      <main id="main-content">{children}</main>
      <footer className="sheet valediction no-print"><Link href="/">With love, Jagdish</Link><Link href="/cv/">My heart on one page →</Link></footer>
    </body>
  </html>
}
