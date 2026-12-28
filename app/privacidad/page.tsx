import type { Metadata } from 'next'
import Link from 'next/link'
import { GA } from '@/lib/medir'
import { TITULAR } from '@/lib/titular'
import { CORREO } from '@/lib/web'

// Sin indexar, como el resto de textos legales
export const metadata: Metadata = { title: 'Política de privacidad | Aurentis Studio', robots: { index: false } }

export default function Privacidad() {
  return (
    <article className="legal" data-ink="#1F4D3A" data-bg="#fff">
      <h1 className="m">Política de privacidad</h1>
      <h2>Quién trata tus datos</h2>
      <p>{TITULAR} Puedes escribir a {CORREO}. Mi domicilio está en el <Link href="/aviso-legal">aviso legal</Link>.</p>
      <h2>Qué datos y para qué</h2>
      <p>El nombre, el correo, el nombre de tu negocio si lo pones y lo que cuentes en el formulario. Se usan para responder a tu consulta y preparar un presupuesto si lo pides.</p>
      <h2>Por qué se pueden usar</h2>
      <p>Porque das tu consentimiento al enviar el formulario. Puedes retirarlo cuando quieras.</p>
      <h2>Quién más interviene</h2>
      <p>Brevo, que envía el correo con tu consulta, y Vercel, donde está alojada la web. Si escribes por WhatsApp se aplican también las condiciones de WhatsApp.</p>
      {GA && <p>Si aceptas las cookies, Google Analytics recoge datos de uso de la web para saber qué páginas se visitan. No recibe lo que escribes en el formulario. Lo explico en la <Link href="/cookies">política de cookies</Link>.</p>}
      <h2>Cuánto tiempo se guardan</h2>
      <p>El necesario para atender tu consulta y, si contratas, el que marque la ley.</p>
      <h2>Tus derechos</h2>
      <p>Puedes pedir ver, corregir, borrar o limitar tus datos, oponerte a su uso o llevártelos, escribiendo a {CORREO}. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
    </article>
  )
}
