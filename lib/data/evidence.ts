import type { Evidence } from '@/lib/types'

export const evidence: Evidence[] = [
  {
    id: 'EV-001',
    title: 'PhishDestroy classified blocklender.io as a critical crypto threat',
    category: 'security',
    severity: 'critical',
    label: 'security',
    summary:
      'Threat score 100/100. Categorised as a crypto drainer posing as a legitimate lending platform, built to induce victims into connecting wallets.',
    source: 'PhishDestroy',
    sourceUrl: 'https://phishdestroy.io/domain/blocklender.io/',
    capturedAt: '2026-08-27',
  },
  {
    id: 'EV-002',
    title: 'ScamAdviser returned an extremely low trust assessment for blocklender.io',
    category: 'security',
    severity: 'critical',
    label: 'security',
    summary:
      'Trust score recorded at 6/100, citing concealed registrant identity, a very young domain and a high-return financial offer.',
    source: 'ScamAdviser',
    sourceUrl: 'https://www.scamadviser.com/check-website/blocklender.io',
    caveat:
      'Score preserved from the earlier investigation. A 0/100 reading has also been reported. Not re-confirmed by this archive — check the live figure at source.',
  },
  {
    id: 'EV-003',
    title: 'Scam Detector rated blocklender.io very high risk across 53 factors',
    category: 'security',
    severity: 'critical',
    label: 'security',
    summary:
      'Independent risk validator returned 11.3/100, placing the domain in its very-high-risk band.',
    source: 'Scam Detector',
    sourceUrl: 'https://www.scam-detector.com/validator/blocklender-io-review/',
    caveat:
      'Reading preserved from the earlier investigation. Verify the current score at source.',
  },
  {
    id: 'EV-004',
    title: 'Gridinsoft security assessment of blocklender.io',
    category: 'security',
    severity: 'high',
    label: 'unverified',
    summary:
      'A low-trust assessment has been reported from the Gridinsoft online URL scanner. This archive was unable to re-confirm the figure directly.',
    source: 'Gridinsoft',
    sourceUrl: 'https://gridinsoft.com/online-virus-scanner/url/blocklender-io',
    caveat:
      'Score not independently confirmed. Treat as a pointer to the source, not as a finding.',
  },
  {
    id: 'EV-005',
    title: 'blocklender.io was registered anonymously on 6 March 2026',
    category: 'domain',
    severity: 'documented',
    label: 'verified',
    summary:
      'Registered through Namecheap with registrant name, organisation, address and email replaced by Withheld for Privacy ehf, Reykjavik. Nameservers delegated to Cloudflare. DNSSEC unsigned.',
    source: 'WHOIS',
    sourceUrl: 'https://www.whois.com/whois/blocklender.io',
    capturedAt: '2026-06-01',
  },
  {
    id: 'EV-006',
    title: 'The lending offer was promoted through paid syndicated articles',
    category: 'media',
    severity: 'high',
    label: 'verified',
    summary:
      'Sponsored placements announcing 12% APR XRP lending ran across TechBullion, Bitcoin.com, IPS News, Benzinga press releases and further syndication, beginning weeks after the domain was created. Paid distribution is not editorial vetting.',
    source: 'TechBullion / Bitcoin.com / IPS News / Benzinga',
    sourceUrl:
      'https://techbullion.com/blocklender-solves-the-xrp-yield-problem-12-apr-now-available-to-all-xrp-holders/',
    capturedAt: '2026-08-27',
  },
  {
    id: 'EV-007',
    title: 'Ripple figure David Schwartz warned that accounts impersonating him are likely scams',
    category: 'social',
    severity: 'high',
    label: 'verified',
    summary:
      'Public post on X: anyone claiming to be him on Instagram, Telegram or almost anywhere else is likely a scammer, issued amid an escalation in XRPL-targeted scams. This is a general warning about impersonation, not a statement about Blocklender specifically.',
    source: 'David Schwartz on X',
    sourceUrl: 'https://x.com/JoelKatz/status/2054722017321173421',
    caveat:
      'Correction to the earlier version of this archive, which presented this post as a Blocklender-specific flag. It is not. It is a general impersonation warning.',
  },
  {
    id: 'EV-008',
    title: 'Instagram accounts impersonating Ripple executives promoted the platform',
    category: 'social',
    severity: 'critical',
    label: 'victim',
    summary:
      'Accounts using the identities of Ripple CTO David Schwartz and CEO Brad Garlinghouse were reported posting Stories and advertising that linked to blocklender.io.',
    source: 'Community reports and preserved captures',
    capturedAt: '2026-06-01',
  },
  {
    id: 'EV-009',
    title: 'Victim reported XRP settled to a destination tag they did not enter',
    category: 'victim',
    severity: 'critical',
    label: 'victim',
    summary:
      'Reddit user u/md0tk described repeated withdrawal denials while in contact with support, and stated the XRP left to a destination tag other than the one supplied on the withdrawal form.',
    source: 'Reddit — r/XRPUnite',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    caveat:
      'First-person allegation. Not independently confirmed against on-chain records by this archive.',
  },
  {
    id: 'EV-010',
    title: 'Victim reported a loss of approximately $24,000 in XRP',
    category: 'victim',
    severity: 'critical',
    label: 'victim',
    summary:
      'Reddit user u/Sneakyone369 stated a loss of 24k and advised others to withdraw whatever they could while they still could.',
    source: 'Reddit — r/XRPUnite',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    caveat: 'Self-reported figure. No transaction hash was published alongside it.',
  },
  {
    id: 'EV-011',
    title: 'Community thread documenting the platform could not be retrieved',
    category: 'archive',
    severity: 'documented',
    label: 'archived',
    summary:
      'The r/XRPUnite discussion collecting the original withdrawal complaints could not be retrieved by this archive — the URL returns a bot-verification interstitial rather than the thread. Whether the thread still exists is therefore unresolved. The quotes below are preserved from the earlier investigation.',
    source: 'Reddit — r/XRPUnite',
    sourceUrl:
      'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/blocklender_io_xrp_yield_12/',
    caveat:
      'Correction to the earlier version of this archive, which stated the operators had it removed. That is not established. Open the link yourself — a signed-in browser may reach what this archive could not.',
  },
  {
    id: 'EV-012',
    title: 'blocklender.io stopped serving and returned HTTP 403',
    category: 'domain',
    severity: 'documented',
    label: 'archived',
    summary:
      'The domain that collected the original scam reports stopped serving and returned 403 Forbidden. The operation reappeared at blocklender.app.',
    source: 'Direct observation, earlier investigation',
    capturedAt: '2026-06-01',
  },
  {
    id: 'EV-013',
    title: 'Blocklender is live right now at blocklender.app',
    category: 'domain',
    severity: 'critical',
    label: 'verified',
    summary:
      'Captured 27 August 2026: the same Blocklender name, the same XRP and RLUSD lending pitch, the same fixed 12% APR with daily compounding, the same 14,000+ lenders and 1.13B XRP figures, and the same withdraw-anytime promise.',
    source: 'Direct capture',
    screenshot: '/evidence/blocklender-app/blocklender-app-home-2026-08-27.png',
    capturedAt: '2026-08-27',
  },
  {
    id: 'EV-014',
    title: 'Ripple has reported large-scale executive impersonation on social platforms',
    category: 'social',
    severity: 'high',
    label: 'verified',
    summary:
      'Reporting on Ripple Q1 2026 disclosures describes more than fifty accounts impersonating Schwartz and Garlinghouse across Instagram and Telegram — the environment the Blocklender promotion operated in.',
    source: 'Published reporting on Ripple disclosures',
    sourceUrl: 'https://cryptonews.com/news/david-schwartz-xrp-phishing-attacks-warning/',
    capturedAt: '2026-08-27',
  },
  {
    id: 'EV-015',
    title: 'Community loss estimate exceeding $500,000',
    category: 'victim',
    severity: 'community',
    label: 'unverified',
    summary:
      'An aggregate above $500,000 has circulated in community discussion, on the reasoning that most affected users never reported publicly. No audited total exists.',
    source: 'Community discussion',
    caveat:
      'This is an estimate, not an accounting. It should not be cited as a confirmed figure, and this archive does not present it as one.',
  },
]

export const evidenceFilters = [
  { id: 'all', label: 'ALL' },
  { id: 'critical', label: 'CRITICAL' },
  { id: 'security', label: 'SECURITY' },
  { id: 'victim', label: 'VICTIMS' },
  { id: 'domain', label: 'DOMAIN' },
  { id: 'social', label: 'SOCIAL' },
  { id: 'media', label: 'MEDIA' },
  { id: 'archive', label: 'ARCHIVE' },
] as const
