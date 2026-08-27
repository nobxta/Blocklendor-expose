import type { MetadataRoute } from 'next'
import { site } from '@/lib/data/site'

/**
 * Sitemap.
 *
 * One page, so the value here is not the URL list — it is telling crawlers how
 * fresh the evidence is and pointing them at the primary image. `images` is
 * emitted as an image sitemap extension, which is how the capture becomes
 * eligible for Google Images against queries like "blocklender.app".
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastEvidenceUpdateISO)

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${site.url}/evidence/blocklender-app/blocklender-app-home-2026-08-27.png`],
    },
  ]
}
