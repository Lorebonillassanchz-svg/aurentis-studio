import textos from '@/contenido/textos.json'

export type Bloque = { t: string; p: string[]; cta?: string; cat?: string; l?: string[] }
export type Seccion = { h: string; p: string[]; b?: Bloque[]; l?: string[]; cta?: string; cta2?: string; cierre?: string }
export type Pagina = {
  titulo: string; desc: string; h1: string; intro: string[]; secs: Seccion[]; faq: string[][]
  etiqueta?: string; cta?: string; cta2?: string; ok?: string; opciones?: string[]
}

// Todos los textos aprobados viven en contenido/textos.json
export const T = textos as unknown as Record<string, Pagina>

export const URL_WEB = 'https://aurentistudio.com'
export const WHATSAPP = 'https://wa.me/34642040364'
export const CORREO = 'aurentistudio@outlook.com'

export const SERVICIOS = [
  { slug: 'gestion-redes-sociales', nombre: 'Gestión de redes sociales', opcion: 0, fondo: '#A51D3F', tinta: '#fff' },
  { slug: 'diseno-logos-identidad-visual', nombre: 'Logos e identidad visual', opcion: 1, fondo: '#330508', tinta: '#fff' },
  { slug: 'catalogos-digitales', nombre: 'Catálogos digitales', opcion: 2, fondo: '#FFC83D', tinta: '#1F4D3A' },
  { slug: 'diseno-web', nombre: 'Diseño web', opcion: 3, fondo: '#1F4D3A', tinta: '#fff' },
  { slug: 'digitalizacion-negocios', nombre: 'Digitalización de negocios', opcion: 4, fondo: '#1D4E89', tinta: '#fff' },
] as const

/** Imagen que enseñan LinkedIn, WhatsApp o Facebook al compartir cualquier página. */
const COMPARTIR = { url: '/compartir.png', width: 1200, height: 630, alt: 'Aurentis Studio. Tu negocio merece algo más que estar en Internet.' }

export function metadatos(ruta: string) {
  const { titulo, desc } = T[ruta]
  return {
    title: titulo,
    description: desc,
    alternates: { canonical: ruta },
    openGraph: { title: titulo, description: desc, url: ruta, siteName: 'Aurentis Studio', locale: 'es_ES', type: 'website' as const, images: [COMPARTIR] },
    twitter: { card: 'summary_large_image' as const },
  }
}

/** Imágenes de Glow Up Studio con su tamaño real, para que ninguna galería tenga que recortarlas. */
const GLOW = { 'logo-glow': [1500, 1001], tarjetas: [1500, 595], letrero: [1114, 1084], monograma: [780, 720], rotulo: [1500, 996], fachada: [1400, 960] } as const
export function fotoGlow(f: keyof typeof GLOW) {
  const [width, height] = GLOW[f]
  return { src: `/img/${f}.jpg`, width, height, style: { '--r': width / height } as Record<string, number> }
}
