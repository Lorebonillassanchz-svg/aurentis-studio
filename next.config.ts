import type { NextConfig } from 'next'

// Páginas de la web anterior que Google ya conoce y su equivalente nuevo
const mudanzas = [
  ['/servicios/community-manager', '/servicios/gestion-redes-sociales'],
  ['/servicios/marketing-digital', '/servicios/gestion-redes-sociales'],
  ['/servicios/diseno-web-corporativa', '/servicios/diseno-web'],
  ['/servicios/diseno-tiendas-online', '/servicios/diseno-web'],
  ['/servicios/posicionamiento-web', '/servicios/diseno-web'],
  ['/servicios/meta-ads', '/servicios'],
  ['/servicios/email-marketing', '/servicios'],
  ['/portafolio/glow-up-studio', '/portafolio#glow-up-studio'],
  ['/portafolio/horofincas', '/portafolio#horofincas'],
  ['/portafolio/verdaco', '/portafolio'],
  ['/portafolio/novalaw', '/portafolio'],
  ['/portafolio/formahub', '/portafolio'],
  ['/portafolio/pulsegym', '/portafolio'],
]

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...mudanzas.map(([source, destination]) => ({ source, destination, permanent: true })),
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.aurentistudio.com',
          },
        ],
        destination: 'https://aurentistudio.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: 'https://aurentistudio.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
