import type { Source } from '@/lib/types'

/**
 * Numbered reference list. Citation markers throughout the page point here by
 * number, so `n` must stay stable once published.
 */
export const sources: Source[] = [
  {
    n: 1,
    title: 'blocklender.io — threat assessment, 100/100, categorised as a crypto drainer',
    publisher: 'PhishDestroy',
    url: 'https://phishdestroy.io/domain/blocklender.io/',
    kind: 'security',
    note: 'Retrieved directly by this archive, 27 August 2026.',
  },
  {
    n: 2,
    title: 'blocklender.io — website trust review',
    publisher: 'ScamAdviser',
    url: 'https://www.scamadviser.com/check-website/blocklender.io',
    kind: 'security',
    note: 'Bot-protected. Reading preserved from the earlier investigation; verify live.',
  },
  {
    n: 3,
    title: 'blocklender.io — validator review across 53 risk factors',
    publisher: 'Scam Detector',
    url: 'https://www.scam-detector.com/validator/blocklender-io-review/',
    kind: 'security',
    note: 'Bot-protected. Reading preserved from the earlier investigation; verify live.',
  },
  {
    n: 4,
    title: 'blocklender.io — online URL scanner result',
    publisher: 'Gridinsoft',
    url: 'https://gridinsoft.com/online-virus-scanner/url/blocklender-io',
    kind: 'security',
    note: 'Bot-protected. Not independently confirmed by this archive.',
  },
  {
    n: 5,
    title: 'blocklender.io — domain registration record',
    publisher: 'WHOIS',
    url: 'https://www.whois.com/whois/blocklender.io',
    kind: 'registry',
  },
  {
    n: 6,
    title: 'blocklender.app — domain registration record',
    publisher: 'WHOIS',
    url: 'https://www.whois.com/whois/blocklender.app',
    kind: 'registry',
    note: 'Provided for the reader to run. Not reproduced here, because we have not verified it.',
  },
  {
    n: 7,
    title:
      'Scam alert: anyone claiming to be me on Instagram or Telegram is likely a scammer',
    publisher: 'David Schwartz (@JoelKatz) on X',
    url: 'https://x.com/JoelKatz/status/2054722017321173421',
    kind: 'official',
    note: 'A general impersonation warning. Not a Blocklender-specific statement.',
  },
  {
    n: 8,
    title: 'Ripple executive impersonation and AI-cloned executives — reporting on scam surge',
    publisher: 'CryptoNews',
    url: 'https://cryptonews.com/news/david-schwartz-xrp-phishing-attacks-warning/',
    kind: 'media',
  },
  {
    n: 9,
    title: 'r/XRPUnite — Blocklender XRP yield discussion and withdrawal reports',
    publisher: 'Reddit',
    url: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    kind: 'community',
    note: 'Not retrievable by this archive — the URL returns a bot-verification interstitial. Quotes preserved from the earlier investigation; check the link yourself.',
  },
  {
    n: 10,
    title: 'Blocklender solves the XRP yield problem — 12% APR now available to all XRP holders',
    publisher: 'TechBullion (sponsored placement)',
    url: 'https://techbullion.com/blocklender-solves-the-xrp-yield-problem-12-apr-now-available-to-all-xrp-holders/',
    kind: 'media',
    note: 'Paid promotional article. Cited as evidence of the campaign, not as reporting.',
  },
  {
    n: 11,
    title: 'Blocklender launches crypto lending platform on XRP Ledger',
    publisher: 'Bitcoin.com News (sponsored placement)',
    url: 'https://news.bitcoin.com/blocklender-launches-crypto-lending-platform-on-xrp-ledger/',
    kind: 'media',
    note: 'Paid promotional article. Cited as evidence of the campaign, not as reporting.',
  },
  {
    n: 12,
    title: 'XRP cannot be staked — Blocklender offers the next best thing with 12% APR lending',
    publisher: 'IPS News (sponsored placement)',
    url: 'https://ipsnews.net/business/2026/04/08/xrp-cannot-be-staked-blocklender-offers-the-next-best-thing-with-12-apr-lending/',
    kind: 'media',
    note: 'Paid promotional article, April 2026.',
  },
  {
    n: 13,
    title: 'RLUSD gains lending utility through the Blocklender XRP Ledger-based platform',
    publisher: 'Benzinga (press release distribution)',
    url: 'https://www.benzinga.com/pressreleases/26/05/52526396/rlusd-gains-lending-utility-through-blocklenders-xrp-ledger-based-platform',
    kind: 'media',
    note: 'Press-release distribution, May 2026. No editorial verification.',
  },
  {
    n: 14,
    title: 'blocklender.io — passive DNS, submitted scans and page captures',
    publisher: 'urlscan.io',
    url: 'https://urlscan.io/search/#blocklender.io',
    kind: 'archive',
  },
  {
    n: 15,
    title: 'blocklender.io — multi-engine domain reputation',
    publisher: 'VirusTotal',
    url: 'https://www.virustotal.com/gui/domain/blocklender.io',
    kind: 'security',
  },
  {
    n: 16,
    title: 'blocklender.io — archived page captures',
    publisher: 'Internet Archive Wayback Machine',
    url: 'https://web.archive.org/web/*/blocklender.io',
    kind: 'archive',
  },
  {
    n: 17,
    title: 'XRP Ledger — report a scam',
    publisher: 'XRPL.org',
    url: 'https://xrpl.org/report-a-scam.html',
    kind: 'official',
  },
  {
    n: 18,
    title: 'Previous investigation — blocklender.io evidence archive, version 1',
    publisher: 'Consumer Protection Archive',
    url: 'https://blocklender-io-s-cam.vercel.app/',
    kind: 'archive',
    note: 'Superseded by this page. Several of its claims are corrected here.',
  },
]

/**
 * Public, itemised corrections to version 1 of this investigation.
 * Publishing these is the point: an archive that never corrects itself is
 * asking for the same blind trust it warns against.
 */
export const corrections = [
  {
    was: 'Ripple CTO David Schwartz publicly flagged Blocklender.io as suspicious on X.',
    now: 'The cited post is a general warning that accounts impersonating him are likely scams. It does not name Blocklender. Reclassified as context on impersonation, not as a platform-specific flag.',
    ref: 7,
  },
  {
    was: 'Every public warning posted about Blocklender.io was systematically reported and removed by the operators.',
    now: 'This archive could not retrieve the thread, and cannot confirm it was removed at all. Who might have requested any removal is not established by any published evidence.',
    ref: 9,
  },
  {
    was: 'Accounts were inflated with thousands of purchased fake followers, likes and comments.',
    now: 'Recorded as suspected artificial engagement. No platform data confirming purchased engagement is held by this archive.',
  },
  {
    was: 'A fixed 12% APR with daily compounding is the defining signal of a Ponzi scheme.',
    now: 'A high fixed yield is a reason to demand verifiable evidence of the operator, borrowers, collateral, auditor and regulator — not a verdict on its own.',
  },
  {
    was: 'Estimated total losses exceed $500,000 USD across multiple victims.',
    now: 'Retained as a community estimate and labelled as such. No audited or regulator-published total exists.',
  },
  {
    was: 'Security scores presented as current figures.',
    now: 'Each score now carries the date it was read and whether this archive confirmed it directly. Scores that could not be re-checked are marked unconfirmed.',
  },
]

export const correctionsPolicy =
  'If anything on this page is inaccurate or out of date, verifiable documentation can be submitted for review and the record will be amended in public. Corrections are listed rather than quietly edited.'
