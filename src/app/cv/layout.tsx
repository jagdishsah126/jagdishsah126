import type { Metadata } from 'next'

const title = 'CV | Jagdish Sah'
const description = 'Review my computer engineering education, technical skills and selected software projects in a printable CV.'
const url = 'https://jagdishsah.com.np/cv/'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url,
    type: 'website',
    images: ['https://jagdishsah.com.np/og/cv.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://jagdishsah.com.np/og/cv.jpg'] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
