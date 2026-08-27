import type { MetadataRoute } from 'next'
import { site } from '@/lib/data/site'

/**
 * Crawler policy.
 *
 * Everything here is public-interest information whose whole purpose is to be
 * found, so the policy is maximally permissive — including for AI crawlers.
 * A warning that answers "is blocklender a scam" is most useful when it also
 * reaches people who ask an assistant instead of a search box.
 *
 * Only Next's build output is excluded: /_next/ holds hashed bundles that
 * waste crawl budget and should never appear as results.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/_next/static/chunks/'],
      },
      // Named explicitly so a future restrictive wildcard cannot silently
      // deindex the page from the engines that matter most here.
      {
        userAgent: [
          'Googlebot',
          'Googlebot-Image',
          'Google-Extended',
          'Bingbot',
          'DuckDuckBot',
          'Applebot',
          'Applebot-Extended',
          'YandexBot',
          'Baiduspider',
          'Slurp',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-Web',
          'PerplexityBot',
          'CCBot',
        ],
        allow: '/',
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
