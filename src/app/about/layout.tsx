import type { Metadata } from 'next'

const title = 'About | Jagdish Sah'
const description = 'From Siraha to Pokhara, explore my computer engineering studies at IOE WRC and interests in open data and the Nepal Stock Exchange.'
const url = 'https://jagdishsah.com.np/about/'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url,
    type: 'website',
    images: ['https://jagdishsah.com.np/og/about.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://jagdishsah.com.np/og/about.jpg'] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
