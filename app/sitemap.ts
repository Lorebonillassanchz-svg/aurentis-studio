import type { MetadataRoute } from 'next'
import { T, URL_WEB } from '@/lib/web'

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(T).map((ruta) => ({ url: URL_WEB + (ruta === '/' ? '' : ruta) }))
}
