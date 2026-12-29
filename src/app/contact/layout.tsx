import type { Metadata } from 'next'

const title = 'Contact | Jagdish Sah'
const description = 'Get in touch with Jagdish Sah in Pokhara, Nepal about software projects, NEPSE research and open source collaboration.'
const url = 'https://jagdishsah.com.np/contact/'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url,
    type: 'website',
    images: ['https://jagdishsah.com.np/og/contact.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://jagdishsah.com.np/og/contact.jpg'] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
