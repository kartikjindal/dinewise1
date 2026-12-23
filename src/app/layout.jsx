import { Inter, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import SmoothScrollProvider from '@/components/SmoothScrollProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://dinevibes.in'),
  title: 'DineVibe Studio | Restaurant technology and marketing',
  description:
    'Billing, ordering apps, AI phone answering, ads and social media for restaurants, from one team. Trusted by 15+ restaurant partners across India.',
  keywords: [
    'restaurant marketing agency',
    'restaurant pos system',
    'restaurant ordering app',
    'restaurant digital marketing',
    'zomato optimisation',
    'swiggy marketing',
    'restaurant ads management',
    'food marketing india',
  ],
  authors: [{ name: 'DineVibe Studio' }],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://dinevibes.in',
    title: 'DineVibe Studio | Restaurant technology and marketing',
    description:
    'Billing, ordering apps, AI phone answering, ads and social media for restaurants, from one team. Trusted by 15+ restaurant partners across India.',
    siteName: 'DineVibe Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DineVibe Studio | Restaurant technology and marketing',
    description:
    'Billing, ordering apps, AI phone answering, ads and social media for restaurants, from one team. Trusted by 15+ restaurant partners across India.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://dinevibes.in',
  name: 'DineVibe Studio',
  description:
    'Billing, ordering apps, AI phone answering, ads and social media for restaurants, from one team. Trusted by 15+ restaurant partners across India.',
  url: 'https://dinevibes.in',
  telephone: '+91 9258494901',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/dinevibe.studio',
    'https://www.linkedin.com/company/dinewise-studio',
  ],
  knowsAbout: [
    'Restaurant Marketing',
    'Restaurant POS',
    'Online Ordering',
    'Digital Advertising',
    'Zomato Optimisation',
    'Swiggy Marketing',
    'Influencer Marketing',
    'WhatsApp CRM',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${bricolage.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  )
}
