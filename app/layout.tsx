import type { Metadata } from 'next'
import { Outfit, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollRevealInit from './components/ScrollRevealInit'
import WhatsAppButton from './components/WhatsAppButton'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://aurentistudio.com'),
  title: 'Aurentis Studio — Presencia digital estratégica',
  description: 'Diseño web estratégico, landing pages y sistemas de captación para negocios que quieren verse profesionales y convertir mejor.',
  other: {
    'theme-color': '#0B0F1A',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${outfit.variable} ${dmSans.variable}`} style={{ backgroundColor: '#0B0F1A' }}>
      <body className="antialiased" style={{ backgroundColor: '#0B0F1A' }}>
        <ScrollRevealInit />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
