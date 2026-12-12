import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/negocio'
import { PAGINAS } from '@/lib/paginas'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    ...PAGINAS.map(p => ({ url: `${SITE_URL}/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: `${SITE_URL}/privacidade`, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
