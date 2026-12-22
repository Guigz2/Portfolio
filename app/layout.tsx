import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Footer } from '@/components/HBF/Footer'
import BottomNav from '@/components/HBF/BottomNav'
import Header from '@/components/HBF/Header'
import { introScript } from '@/lib/intro'

const description =
  'Portfolio de Guillaume EGU, consultant Data & IA : expériences, projets de data science et formations.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.eguguillaume.com'),
  title: {
    default : 'Guillaume EGU',
    template : '%s | Guillaume EGU',
  },
  description,
  applicationName: 'Guillaume EGU',
  authors: [{ name: 'Guillaume EGU', url: 'https://www.eguguillaume.com' }],
  generator: 'Next.js',
  keywords: [
    'Guillaume EGU', 
    'Portfolio', 
    'Data Scientist', 
    'Machine Learning', 
    'Python', 
    'SQL',  
    'Git', 
    'GitHub',
  ],
  creator: 'Guillaume EGU',
  publisher: 'Guillaume EGU',
  // « ./ » : chaque page déclare sa propre adresse, et non celle de l'accueil
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    url: 'https://www.eguguillaume.com',
    title: 'Guillaume EGU',
    siteName: "Guillaume EGU",
    description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Guillaume EGU, consultant Data & IA',
      },
    ],
    locale: 'fr_FR',
  },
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

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light', viewportFit: 'cover' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="bg-white text-black">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Header />
        <main className="overflow-x-clip">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  )
}
