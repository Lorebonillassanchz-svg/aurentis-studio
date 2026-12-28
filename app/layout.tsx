import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import Cabecera from './componentes/Cabecera'
import Cookies from './componentes/Cookies'
import Motor from './componentes/Motor'
import Pie from './componentes/Pie'
import { GA } from '@/lib/medir'
import { URL_WEB, WHATSAPP } from '@/lib/web'

const archivo = localFont({
  src: './fuentes/archivo.woff2',
  variable: '--letra',
  weight: '100 900',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
})

export const metadata: Metadata = { metadataBase: new URL(URL_WEB) }
export const viewport: Viewport = { themeColor: '#FFC83D' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={archivo.variable}>
      <body>
        <Cabecera />
        <main>{children}</main>
        <Pie />
        <a className="wsp" href={WHATSAPP} aria-label="Hablar por WhatsApp">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true"><path d="M4 24l1.6-5A10.5 10.5 0 1 1 9.4 22.700z" /><path d="M9.500 12h9M9.500 16h6" strokeLinecap="round" /></svg>
        </a>
        <Motor />
        {GA && <Cookies />}
      </body>
    </html>
  )
}
