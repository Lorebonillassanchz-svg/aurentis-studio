import { CORREO, T } from '@/lib/web'

// Dirección del dominio autenticado en Brevo. Solo envía: las respuestas van al correo de quien escribe (replyTo).
const REMITENTE = 'hola@aurentistudio.com'

const limpio = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const html = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/**
 * Recibe el formulario y avisa a Lorena por correo a través de Brevo.
 * La clave va en BREVO_API_KEY, sin NEXT_PUBLIC_, para que no llegue nunca al navegador.
 */
export async function POST(peticion: Request) {
  let d: Record<string, unknown>
  try {
    d = await peticion.json()
  } catch {
    return Response.json({ error: 'datos' }, { status: 400 })
  }
  if (!d || typeof d !== 'object') return Response.json({ error: 'datos' }, { status: 400 })
  if (d.web2) return Response.json({ error: 'datos' }, { status: 400 })

  const nombre = limpio(d.nombre, 100).replace(/[\r\n]+/g, ' ')
  const email = limpio(d.email, 200)
  const negocio = limpio(d.negocio, 150)
  const mensaje = limpio(d.mensaje, 3000)
  const servicio = limpio(d.servicio, 100)
  const valido = nombre && mensaje && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && T['/contacto'].opciones!.includes(servicio) && d.privacidad === 'si'
  if (!valido) return Response.json({ error: 'datos' }, { status: 400 })

  const clave = process.env.BREVO_API_KEY
  if (!clave) {
    console.error('Falta BREVO_API_KEY: no se ha enviado la consulta')
    return Response.json({ error: 'envio' }, { status: 503 })
  }

  const filas = [['Nombre', nombre], ['Correo', email], ['Negocio', negocio || 'No indicado'], ['Servicio', servicio], ['Mensaje', mensaje]]
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': clave },
      body: JSON.stringify({
        sender: { name: 'Web de Aurentis Studio', email: REMITENTE },
        to: [{ email: CORREO, name: 'Aurentis Studio' }],
        replyTo: { email, name: nombre },
        subject: `Consulta de ${nombre}`,
        htmlContent: filas.map(([k, v]) => `<p><b>${k}:</b> ${html(v).replace(/\n/g, '<br>')}</p>`).join(''),
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!r.ok) {
      // Se anota el código y la causa probable, nunca la clave ni el mensaje, que podría llevar datos personales
      const { code = '', message = '' } = (await r.json().catch(() => null)) ?? {}
      const tipo = clave.startsWith('xkeysib-') ? 'de API' : clave.startsWith('xsmtpsib-') ? 'SMTP, no sirve aquí' : 'con formato desconocido'
      const causa = r.status !== 401 ? '' : /\bip\b/i.test(message) ? 'IP bloqueada en Brevo' : `clave ${tipo}`
      console.error('Brevo ha respondido', r.status, code, causa)
      return Response.json({ error: 'envio' }, { status: 502 })
    }
  } catch (e) {
    console.error('No se ha podido contactar con Brevo', e instanceof Error ? e.name : '')
    return Response.json({ error: 'envio' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
