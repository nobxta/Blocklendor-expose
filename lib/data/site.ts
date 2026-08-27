function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/$/, '')

  const vercel =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return `https://${vercel.replace(/\/$/, '')}`

  return 'https://blocklender-exposed.vercel.app'
}

/**
 * Global, single-point-of-edit configuration.
 * Update the dates here when the archive is refreshed.
 */
export const site = {
  name: 'EXPOSED.',
  subject: 'BLOCKLENDER',
  /*
   * Canonical origin, used for metadataBase, the canonical tag, Open Graph and
   * the sitemap. A wrong canonical is actively harmful — it can point search
   * engines at a domain that does not serve this page — so it resolves in
   * priority order and only falls back to the placeholder as a last resort:
   *
   *   1. NEXT_PUBLIC_SITE_URL   — set this to the real production origin
   *   2. Vercel's own production URL, so a deploy is correct without config
   *   3. placeholder            — development only
   */
  url: resolveSiteUrl(),
  lastEvidenceUpdate: 'August 27, 2026',
  lastEvidenceUpdateISO: '2026-08-27',
  publishedISO: '2026-06-01',
  observationWindow: 'August 2026',
} as const

/**
 * Blocklender's addresses. `current` is what the page warns about; `original`
 * is retained because the security verdicts and the WHOIS record were issued
 * against it. Status is editable in exactly one place.
 */
export const scamDomains = {
  original: {
    domain: 'blocklender.io',
    status: 'offline' as const,
    statusLabel: 'OFFLINE',
    registered: '2026-03-06',
    note: 'Returned HTTP 403 and stopped serving the lending site.',
  },
  current: {
    domain: 'blocklender.app',
    status: 'online' as const,
    statusLabel: 'ONLINE',
    registered: null,
    note: 'Live and serving the same Blocklender lending pitch as of August 2026.',
  },
} as const
