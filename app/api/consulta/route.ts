import { createHash } from 'node:crypto'
import { after } from 'next/server'
import { RESPUESTA } from '@/lib/respuesta'
import { CORREO, T } from '@/lib/web'

// Dirección del dominio autenticado en Brevo. Solo envía: las respuestas van al correo de quien escribe (replyTo).
const REMITENTE = 'hola@aurentistudio.com'

const limpio = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const html = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

// Una sola dirección, sin separadores ni signos con los que añadir otro destinatario
const EMAIL = /^[^\s@,;:<>()"\\[\]]+@[^\s@,;:<>()"\\[\]]+\.[^\s@,;:<>()"\\[\]]+$/

const MEDIA_HORA = 30 * 60 * 1000
const respondidos = new Map<string, number>()

// Límite de envíos por conexión: cinco consultas cada diez minutos.
// La memoria es de cada servidor de Vercel: frena la insistencia, pero no es un tope exacto.
const DIEZ_MINUTOS = 10 * 60 * 1000
const MAXIMO = 5
const envios = new Map<string, number[]>()

function demasiados(ip: string) {
  const ahora = Date.now()
  for (const [k, t] of envios) if (ahora - t[t.length - 1] > DIEZ_MINUTOS) envios.delete(k)
  const recientes = (envios.get(ip) ?? []).filter((t) => ahora - t < DIEZ_MINUTOS)
  if (recientes.length >= MAXIMO) return true
  envios.set(ip, [...recientes, ahora])
  return false
}

// Correos del día que se guardan para que las consultas lleguen siempre a Lorena (el plan gratuito da 300).
const RESERVA = 150

/** Con el plan gratuito, deja de responder cuando queda solo la reserva. Si Brevo no informa, se responde. */
async function quedaCupo(clave: string) {
  try {
    const r = await fetch('https://api.brevo.com/v3/account', { headers: { 'api-key': clave }, signal: AbortSignal.timeout(5000) })
    const { plan } = (await r.json()) as { plan?: { type: string; creditsType: string; credits: number }[] }
    const gratis = plan?.find((p) => p.type === 'free' && p.creditsType === 'sendLimit')
    return !gratis || gratis.credits > RESERVA
  } catch {
    return true
  }
}

/**
 * Respuesta automática a quien escribe: una por dirección cada media hora.
 * Lo garantiza Brevo con idempotencyKey (dura 30 minutos); la memoria del servidor es un refuerzo.
 * Si falla no afecta a la consulta, que ya ha llegado.
 */
async function responder(email: string, clave: string) {
  const id = createHash('sha256').update(`respuesta:${email.toLowerCase()}`).digest('hex')
  const ahora = Date.now()
  for (const [k, t] of respondidos) if (ahora - t > MEDIA_HORA) respondidos.delete(k)
  if (respondidos.has(id)) return
  respondidos.set(id, ahora)
  if (!(await quedaCupo(clave))) {
    respondidos.delete(id)
    return console.error('Respuesta automática en pausa: quedan pocos correos hoy en Brevo')
  }
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-key': clave },
      body: JSON.stringify({
        sender: { name: 'Aurentis Studio', email: REMITENTE },
        to: [{ email }],
        // El dominio no tiene buzón: si el cliente contesta, le llega a Lorena
        replyTo: { email: CORREO, name: 'Aurentis Studio' },
        ...RESPUESTA,
        headers: { idempotencyKey: `${id.slice(0, 8)}-${id.slice(8, 12)}-4${id.slice(13, 16)}-8${id.slice(17, 20)}-${id.slice(20, 32)}` },
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (r.ok) return
    const { code = '' } = (await r.json().catch(() => null)) ?? {}
    if (code === 'duplicate_parameter') return console.info('Respuesta automática ya enviada, no se repite')
    respondidos.delete(id)
    console.error('Brevo no ha aceptado la respuesta automática', r.status, code)
  } catch (e) {
    // Sin respuesta de Brevo no se sabe si ha salido: no se borra el registro, para no repetirla
    console.error('Respuesta automática sin confirmar', e instanceof Error ? e.name : '')
  }
}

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
  const valido = nombre && mensaje && EMAIL.test(email) && T['/contacto'].opciones!.includes(servicio) && d.privacidad === 'si'
  if (!valido) return Response.json({ error: 'datos' }, { status: 400 })

  const clave = process.env.BREVO_API_KEY
  if (!clave) {
    console.error('Falta BREVO_API_KEY: no se ha enviado la consulta')
    return Response.json({ error: 'envio' }, { status: 503 })
  }

  // Sin dirección no se limita: si no, todos los visitantes compartirían el mismo tope
  const ip = peticion.headers.get('x-real-ip')
  if (ip && demasiados(ip)) {
    console.error('Demasiadas consultas seguidas desde la misma conexión')
    return Response.json({ error: 'limite' }, { status: 429 })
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
  // Solo se llega aquí si Brevo ha aceptado la consulta. Se envía después de contestar para no hacer esperar.
  after(() => responder(email, clave))
  return Response.json({ ok: true })
}
