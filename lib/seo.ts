import { faq } from '@/lib/data/faq'
import { evidence } from '@/lib/data/evidence'
import { site, scamDomains } from '@/lib/data/site'
import { sources } from '@/lib/data/sources'

/**
 * Structured data.
 *
 * Emitted as a single @graph rather than several loose <script> blocks so the
 * entities can reference each other by @id — search engines resolve those
 * references and treat the page as one connected description instead of a pile
 * of unrelated snippets.
 *
 * Deliberately NOT included: ClaimReview. It is semantically the right vocab
 * for this page, but Google only surfaces it for publishers accepted into its
 * fact-check programme, and emitting unqualified ClaimReview risks a
 * structured-data flag for no benefit. Add it if the site is ever accepted.
 */

const ORG_ID = `${site.url}/#publisher`
const SITE_ID = `${site.url}/#website`
const PAGE_ID = `${site.url}/#webpage`
const ARTICLE_ID = `${site.url}/#article`
const IMAGE_ID = `${site.url}/#primaryimage`

export const seoTitle =
  'Blocklender Scam Warning — Is Blocklender.io & Blocklender.app Real or Fake?'

export const seoDescription =
  'Blocklender promises 12% APR on XRP. Security services classify it as a crypto drainer and users report withdrawals that never arrive. Evidence, victim reports, WHOIS records and sources — check every claim yourself.'

/**
 * Query-shaped keywords. Kept to terms the page genuinely answers: keyword
 * stuffing is a ranking risk, not a ranking tactic, and modern engines weight
 * on-page substance far above this tag.
 */
export const seoKeywords = [
  'Blocklender scam',
  'Blocklender review',
  'is Blocklender a scam',
  'is Blocklender legit',
  'blocklender.io scam',
  'blocklender.io real or fake',
  'blocklender.app scam',
  'blocklender.app legit',
  'Blocklender XRP',
  'Blocklender withdrawal problems',
  'Blocklender 12% APR',
  'XRP lending scam',
  'XRP scam warning',
  'crypto drainer',
  'Ripple impersonation scam',
  'David Schwartz fake account',
  'XRP Ledger lending scam',
  'crypto lending scam',
]

export function buildStructuredData() {
  const faqEntities = faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  }))

  /** Sources become citations so the page's evidence trail is machine-readable. */
  const citations = sources.slice(0, 12).map((s) => ({
    '@type': 'CreativeWork',
    name: s.title,
    url: s.url,
    publisher: { '@type': 'Organization', name: s.publisher },
  }))

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Consumer Protection Archive',
        description:
          'Independent public-interest archive documenting cryptocurrency fraud, published so that consumers can verify claims before transferring funds.',
        url: site.url,
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: site.url,
        name: 'Blocklender Evidence Archive',
        description: seoDescription,
        publisher: { '@id': ORG_ID },
        inLanguage: 'en',
      },
      {
        '@type': 'ImageObject',
        '@id': IMAGE_ID,
        url: `${site.url}/evidence/blocklender-app/blocklender-app-home-2026-08-27.png`,
        contentUrl: `${site.url}/evidence/blocklender-app/blocklender-app-home-2026-08-27.png`,
        width: 1896,
        height: 913,
        caption: `Screenshot of ${scamDomains.current.domain} advertising 12% APR XRP lending, captured 27 August 2026.`,
      },
      {
        '@type': 'WebPage',
        '@id': PAGE_ID,
        url: site.url,
        name: seoTitle,
        description: seoDescription,
        isPartOf: { '@id': SITE_ID },
        primaryImageOfPage: { '@id': IMAGE_ID },
        datePublished: site.publishedISO,
        dateModified: site.lastEvidenceUpdateISO,
        inLanguage: 'en',
        breadcrumb: { '@id': `${site.url}/#breadcrumb` },
        /* Lets assistants read the verdict aloud from the right elements. */
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.hero-kicker'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${site.url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Blocklender Scam Warning', item: site.url },
        ],
      },
      {
        '@type': 'Article',
        '@id': ARTICLE_ID,
        isPartOf: { '@id': PAGE_ID },
        mainEntityOfPage: { '@id': PAGE_ID },
        headline: 'Blocklender Is A Scam — Evidence, Victim Reports and Security Verdicts',
        description: seoDescription,
        image: { '@id': IMAGE_ID },
        datePublished: site.publishedISO,
        dateModified: site.lastEvidenceUpdateISO,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        inLanguage: 'en',
        isAccessibleForFree: true,
        articleSection: 'Consumer Protection',
        citation: citations,
        about: [
          { '@type': 'Thing', name: 'Blocklender' },
          { '@type': 'Thing', name: 'Cryptocurrency fraud' },
          { '@type': 'Thing', name: 'XRP lending scam' },
          { '@type': 'Thing', name: 'Crypto drainer' },
        ],
        mentions: [
          { '@type': 'Thing', name: scamDomains.original.domain },
          { '@type': 'Thing', name: scamDomains.current.domain },
          { '@type': 'Thing', name: 'XRP Ledger' },
          { '@type': 'Organization', name: 'Ripple' },
        ],
        keywords: seoKeywords.join(', '),
        /* Evidence count gives the article measurable substance. */
        numberOfItems: evidence.length,
      },
      {
        '@type': 'FAQPage',
        '@id': `${site.url}/#faq`,
        isPartOf: { '@id': PAGE_ID },
        mainEntity: faqEntities,
        inLanguage: 'en',
      },
    ],
  }
}
