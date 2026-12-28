import Link from 'next/link'
import { GA } from '@/lib/medir'
import { CORREO, T } from '@/lib/web'
import { ConfigurarCookies } from './Cookies'
import Logo from './Logo'

const enlaces = [['/', 'Inicio'], ['/servicios', 'Servicios'], ['/proceso', 'Proceso'], ['/portafolio', 'Proyectos'], ['/sobre-mi', 'Sobre mí'], ['/contacto', 'Contacto'], ['/aviso-legal', 'Aviso legal'], ['/privacidad', 'Política de privacidad']]

export default function Pie() {
  const texto = T['/'].secs.find((s) => s.h === 'PIE')!.p[0]
  return (
    <footer className="fin" data-ink="#fff" data-bg="#1F4D3A" style={{ paddingTop: 70 }}>
      <div className="ancho">
        <p className="parr" style={{ maxWidth: '22em' }}>{texto}</p>
        <div className="vias">
          <a href={`mailto:${CORREO}`}>{CORREO}</a>
          <a href="https://www.linkedin.com/in/lorena-bonilla-6943b8352/">LinkedIn</a>
        </div>
        <Logo className="gran" id="gran" etiqueta="Aurentis Studio" />
        <div className="pie">
          <span>Córdoba, España.</span>
          <span style={{ flexWrap: 'wrap', gap: '8px 24px' }}>{enlaces.map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}{GA && <><Link href="/cookies">Política de cookies</Link><ConfigurarCookies /></>}</span>
        </div>
      </div>
    </footer>
  )
}
