import type { MetadataRoute } from 'next'
import { indexable, siteUrl } from './site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return indexable && siteUrl ? ['/', '/privacy/', '/terms/'].map((path) => ({ url: new URL(path, siteUrl).href })) : []
}
