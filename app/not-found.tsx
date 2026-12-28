import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Página no encontrada | Aurentis Studio' }

export default function NoEncontrada() {
  return (
    <section className="con nada" data-ink="#1F4D3A" data-bg="#FFC83D">
      <div className="ancho">
        <h1 className="m">Esta página no existe.</h1>
        <p>Puede que la dirección haya cambiado o que el enlace esté mal escrito. Desde aquí puedes volver al inicio o ver los servicios.</p>
        <div className="botones"><Link className="boton" href="/">Volver al inicio</Link><Link className="boton linea" href="/servicios">Ver servicios</Link></div>
      </div>
    </section>
  )
}
