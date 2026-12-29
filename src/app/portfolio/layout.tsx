import type { Metadata } from 'next'

const title = 'Projects | Jagdish Sah'
const description = 'Explore my NEPSE data pipelines, campus tools and interactive web projects, with links to code and demos.'
const url = 'https://jagdishsah.com.np/projects/'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url,
    type: 'website',
    images: ['https://jagdishsah.com.np/og/projects.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://jagdishsah.com.np/og/projects.jpg'] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
