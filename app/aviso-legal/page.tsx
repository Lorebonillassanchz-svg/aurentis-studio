import type { Metadata } from 'next'
import { DOMICILIO, NIF, TITULAR } from '@/lib/titular'
import { CORREO } from '@/lib/web'

// Sin indexar a propósito: el domicilio de la titular no tiene que salir en las búsquedas de Google
export const metadata: Metadata = { title: 'Aviso legal | Aurentis Studio', robots: { index: false } }

export default function AvisoLegal() {
  return (
    <article className="legal" data-ink="#1F4D3A" data-bg="#fff">
      <h1 className="m">Aviso legal</h1>
      <h2>Titular de la web</h2>
      <p>{TITULAR} {NIF} Domicilio: {DOMICILIO} Correo electrónico: {CORREO}.</p>
      <h2>Uso de la web</h2>
      <p>Esta web presenta los servicios de Aurentis Studio y permite pedir información. Quien la visita se compromete a usarla de forma lícita.</p>
      <h2>Contenidos</h2>
      <p>Los textos, el diseño y el logotipo de Aurentis Studio pertenecen a su titular. Los trabajos y marcas de los proyectos pertenecen a sus respectivos dueños.</p>
      <h2>Ley aplicable</h2>
      <p>Se aplica la legislación española.</p>
    </article>
  )
}
