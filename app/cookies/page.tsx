import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GA } from '@/lib/medir'
import { CORREO } from '@/lib/web'
import { ConfigurarCookies } from '../componentes/Cookies'

export const metadata: Metadata = { title: 'Política de cookies | Aurentis Studio', robots: { index: false } }

export default function PoliticaCookies() {
  if (!GA) notFound()
  return (
    <article className="legal" data-ink="#1F4D3A" data-bg="#fff">
      <h1 className="m">Política de cookies</h1>
      <h2>Qué son</h2>
      <p>Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información sobre tu visita.</p>
      <h2>Cuáles usa esta web</h2>
      <p><b>Necesarias:</b> la web solo guarda en tu navegador tu elección sobre las cookies, durante un año, para no volver a preguntarte.</p>
      <p style={{ marginTop: 14 }}><b>De medición, solo si las aceptas:</b> son de Google Analytics. Sirven para saber cuántas personas visitan la web, qué páginas miran, desde qué tipo de dispositivo y de dónde llegan. No se usan para publicidad.</p>
      <ul>
        <li><b>_ga</b>: distingue a un visitante de otro. Dura un año desde tu última visita.</li>
        <li><b>_ga_{GA.replace('G-', '')}</b>: mantiene los datos de tu visita. Dura un año desde tu última visita.</li>
      </ul>
      <p>Si eliges «Solo necesarias», las rechazas y no se carga nada de Google.</p>
      <h2>Quién trata los datos</h2>
      <p>Google, que presta el servicio de Google Analytics y puede tratar datos fuera del Espacio Económico Europeo. Puedes leer <a href="https://policies.google.com/technologies/partner-sites?hl=es">cómo usa Google estos datos</a>. No le envío tu nombre, tu correo, tu teléfono ni lo que escribas en el formulario.</p>
      <h2>Cómo cambiar de idea</h2>
      <p>Puedes aceptarlas o rechazarlas cuando quieras desde aquí o desde el final de cualquier página. Si las rechazas después de aceptarlas, se borran. También puedes eliminarlas desde tu navegador.</p>
      <p style={{ marginTop: 14 }}><ConfigurarCookies /></p>
      <h2>Contacto</h2>
      <p>Si tienes dudas, escríbeme a {CORREO}.</p>
    </article>
  )
}
