import type { Metadata } from 'next'

const title = 'GitHub profiles | Jagdish Sah'
const description = 'Find my GitHub accounts for market data, engineering coursework, portfolio projects and creative experiments.'
const url = 'https://jagdishsah.com.np/spaces/'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url,
    type: 'website',
    images: ['https://jagdishsah.com.np/og/spaces.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://jagdishsah.com.np/og/spaces.jpg'] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
