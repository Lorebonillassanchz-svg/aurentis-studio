import type { MetadataRoute } from 'next'
import { URL_WEB } from '@/lib/web'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${URL_WEB}/sitemap.xml` }
}
