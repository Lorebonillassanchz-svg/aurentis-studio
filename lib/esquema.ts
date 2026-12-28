import { T, URL_WEB } from './web'

// Datos estructurados: solo lo que ya se lee en la web. Sin domicilio, teléfono, precios ni valoraciones.
const ORG = `${URL_WEB}/#organizacion`
const LORENA = `${URL_WEB}/sobre-mi#lorena`
const estudio = { '@type': 'Organization', '@id': ORG, name: 'Aurentis Studio', url: `${URL_WEB}/` }

const persona = {
  '@type': 'Person', '@id': LORENA, name: 'Lorena Bonilla', jobTitle: 'Fundadora de Aurentis Studio', url: `${URL_WEB}/sobre-mi`,
  image: `${URL_WEB}/img/lorena.jpg`, sameAs: ['https://www.linkedin.com/in/lorena-bonilla-6943b8352/'],
}
const zonas = [{ '@type': 'City', name: 'Córdoba' }, { '@type': 'City', name: 'Granada' }, { '@type': 'Country', name: 'España' }]

export const ESQUEMA_INICIO = [
  { ...estudio, logo: `${URL_WEB}/correo/logo-verde.png`, description: T['/'].desc, founder: persona, areaServed: zonas },
  { '@type': 'WebSite', '@id': `${URL_WEB}/#web`, name: 'Aurentis Studio', url: `${URL_WEB}/`, inLanguage: 'es-ES', publisher: { '@id': ORG } },
]
export const ESQUEMA_LORENA = [{ ...persona, worksFor: estudio }]

export const esquemaServicio = (slug: string, nombre: string) => {
  const ruta = `/servicios/${slug}`
  return [
    { '@type': 'Service', '@id': `${URL_WEB}${ruta}#servicio`, name: nombre, serviceType: nombre, description: T[ruta].desc, url: URL_WEB + ruta, provider: estudio, areaServed: zonas },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Servicios', item: `${URL_WEB}/servicios` },
      { '@type': 'ListItem', position: 2, name: nombre, item: URL_WEB + ruta },
    ] },
  ]
}
