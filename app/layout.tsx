import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Figtree, Newsreader } from 'next/font/google'
import { siteUrl } from '@/lib/site-url'
import './globals.css'

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' })
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Practice Growth Studio | Growth Consultancy for Therapists',
  description:
    'A specialised, founder-led growth consultancy for private practice therapists in the US and UK: website design, local SEO, and GEO.',
  alternates: { canonical: '/' },
  keywords: [
    'therapist website design',
    'private practice website',
    'local SEO for therapists',
    'GEO for therapists',
    'counselor branding',
  ],
  openGraph: {
    title: 'Practice Growth Studio',
    description:
      'Calm, credible websites for therapists, with local SEO and AI search visibility built in.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#fbf9f4',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${newsreader.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
