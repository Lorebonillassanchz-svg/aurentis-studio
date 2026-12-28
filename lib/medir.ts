// Analítica con permiso previo. Sin NEXT_PUBLIC_GA_ID no hay aviso, ni página de cookies, ni medición.
// Consent Mode v2 en modo básico: hasta que la persona acepta no se carga nada de Google.
export const GA = process.env.NEXT_PUBLIC_GA_ID ?? ''

declare global {
  interface Window { dataLayer?: unknown[] }
}

export type Eleccion = 'si' | 'no' | null
const CLAVE = 'cookies'
const ANO = 365 * 24 * 3600
const oyentes = new Set<() => void>()
let guardada: Eleccion | undefined
let abierto = false
let cargado = false

function leer(): Eleccion {
  try {
    const { v, t } = JSON.parse(localStorage.getItem(CLAVE) ?? '{}')
    // La elección caduca al año y se vuelve a preguntar
    if ((v === 'si' || v === 'no') && Date.now() - t < ANO * 1000) return v
  } catch {}
  return null
}

export const eleccion = (): Eleccion => (guardada === undefined ? (guardada = leer()) : guardada)
export const avisoVisible = () => !!GA && (abierto || eleccion() === null)
export const escuchar = (f: () => void) => {
  oyentes.add(f)
  return () => void oyentes.delete(f)
}
const avisar = () => oyentes.forEach((f) => f())

export function abrirAviso() {
  abierto = true
  avisar()
}

export function elegir(v: 'si' | 'no') {
  guardada = v
  abierto = false
  try { localStorage.setItem(CLAVE, JSON.stringify({ v, t: Date.now() })) } catch {}
  if (v === 'si') activar()
  else retirar()
  avisar()
}

// gtag necesita el objeto «arguments», no una lista
function gtag(..._: unknown[]) {
  void _
  // eslint-disable-next-line prefer-rest-params
  ;(window.dataLayer ??= []).push(arguments)
}
const apagar = (si: boolean) => { (window as unknown as Record<string, boolean>)[`ga-disable-${GA}`] = si }

export function activar() {
  if (!GA || eleccion() !== 'si') return
  apagar(false)
  if (cargado) return gtag('consent', 'update', { analytics_storage: 'granted' })
  cargado = true
  limpiarDireccion()
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
  gtag('consent', 'update', { analytics_storage: 'granted' })
  gtag('js', new Date())
  gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: ANO, debug_mode: true })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`
  document.head.append(s)
}

function retirar() {
  if (!GA) return
  apagar(true)
  if (cargado) gtag('consent', 'update', { analytics_storage: 'denied' })
  const dominio = location.hostname.split('.').slice(-2).join('.')
  for (const c of document.cookie.split('; ')) {
    const n = c.split('=')[0]
    if (!n.startsWith('_ga')) continue
    for (const d of ['', `;domain=${location.hostname}`, `;domain=.${dominio}`]) document.cookie = `${n}=;path=/;max-age=0${d}`
  }
}

/** Si el formulario se enviara antes de cargar la web, los datos acabarían en la dirección: se quitan antes de medir. */
function limpiarDireccion() {
  const u = new URL(location.href)
  const antes = u.search
  for (const c of ['nombre', 'email', 'negocio', 'mensaje', 'web2', 'privacidad']) u.searchParams.delete(c)
  if (u.search !== antes) history.replaceState(history.state, '', u)
}

/** Nunca se pasan datos escritos por la persona ni direcciones de enlaces: solo valores fijos de la web. */
export function medir(evento: 'generate_lead' | 'whatsapp_click' | 'email_click' | 'linkedin_click' | 'cta_click', datos: Record<string, string> = {}) {
  if (cargado && eleccion() === 'si') gtag('event', evento, { pagina: location.pathname, ...datos })
}
