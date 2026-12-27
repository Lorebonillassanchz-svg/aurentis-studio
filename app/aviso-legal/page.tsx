import type { Metadata } from 'next'
import { CORREO } from '@/lib/web'

// Borrador: completar los datos marcados y quitar "robots" antes de publicar.
export const metadata: Metadata = { title: 'Aviso legal | Aurentis Studio', robots: { index: false } }

export default function AvisoLegal() {
  return (
    <article className="legal" data-ink="#1F4D3A" data-bg="#fff">
      <h1 className="m">Aviso legal</h1>
      <h2>Titular de la web</h2>
      <p>Lorena Bonilla <span className="falta">segundo apellido</span>, NIF <span className="falta">pendiente</span>, con domicilio en <span className="falta">dirección</span>, Córdoba, España. Correo electrónico: {CORREO}.</p>
      <h2>Uso de la web</h2>
      <p>Esta web presenta los servicios de Aurentis Studio y permite pedir información. Quien la visita se compromete a usarla de forma lícita.</p>
      <h2>Contenidos</h2>
      <p>Los textos, el diseño y el logotipo de Aurentis Studio pertenecen a su titular. Los trabajos y marcas de los proyectos pertenecen a sus respectivos dueños.</p>
      <h2>Ley aplicable</h2>
      <p>Se aplica la legislación española.</p>
    </article>
  )
}
