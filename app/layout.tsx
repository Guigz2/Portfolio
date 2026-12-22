import './globals.css'
import type { Metadata } from 'next'
import { pixel, text } from './fonts'
import Footer from '@/components/site/Footer'
import BottomNav from '@/components/site/BottomNav'
import Header from '@/components/site/Header'

const description =
  'Guillaume EGU, consultant Data & IA chez CGI Business Consulting : gouvernance des données, projets de machine learning et parcours.'

export const metadata: Metadata = {
  metadataBase: new URL('https://eguguillaume.com'),
  title: {
    default : 'Guillaume EGU, consultant Data & IA',
    template : '%s | Guillaume EGU',
  },
  description,
  applicationName: 'Guillaume EGU',
  authors: [{ name: 'Guillaume EGU', url: 'https://eguguillaume.com' }],
  generator: 'Next.js',
  keywords: [
    'Guillaume EGU', 
    'Portfolio', 
    'Consultant Data', 
    'Gouvernance des données', 
    'Data Scientist', 
    'Machine Learning', 
    'Python', 
    'SQL',  
    'Git', 
    'GitHub',
  ],
  creator: 'Guillaume EGU',
  publisher: 'Guillaume EGU',
  alternates: {
    canonical: "https://www.eguguillaume.com/",
    languages: {
      'fr-FR': '/',
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://eguguillaume.com',
    title: 'Guillaume EGU, consultant Data & IA',
    siteName: "Guillaume EGU",
    description,
    images: [
      {
        url: '/og-portfolio.jpg',
        width: 1200,
        height: 630,
        alt: 'Portrait de Guillaume EGU qui se forme à partir de pixels, avec le titre Consultant Data & IA',
      },
    ],
    locale: 'fr_FR',
  },
  twitter: { card: 'summary_large_image', images: ['/og-portfolio.jpg'] },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview':  'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification: google0de347b8cf9d05b1.html',
  },
  category: 'portfolio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${text.variable} ${pixel.variable}`}>
      <body className="font-sans">
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  )
}