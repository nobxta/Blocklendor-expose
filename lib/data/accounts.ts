import type { ImpersonationAccount } from '@/lib/types'

/**
 * Reported impersonation accounts.
 *
 * Statuses are data, not decoration. Where the previous investigation recorded
 * a status months ago and this archive has not re-checked the account, the
 * status is set to STATUS REQUIRES RECHECK rather than being carried forward
 * as if it were current. A username looking suspicious is never on its own a
 * reason to mark an account as fake.
 */
export const accounts: ImpersonationAccount[] = [
  {
    handle: '@ripple.cto',
    platform: 'Instagram',
    displayedIdentity: 'Ripple / David Schwartz',
    claimedIdentity: 'David Schwartz — Ripple CTO',
    status: 'STATUS REQUIRES RECHECK',
    statusNote:
      'Recorded as active in June 2026. Not re-confirmed since. Check the platform directly before relying on this status.',
    promotedDomain: 'blocklender.io',
    capturedAt: '2026-06-01',
    explanation:
      'Reported running Stories with a "Start Lending Now" link to blocklender.io, using the Ripple brand, an executive photograph and the appearance of a verification badge. Daily crypto-news posting was used to build the profile up over time.',
    label: 'victim',
  },
  {
    handle: '@ripplecto_',
    platform: 'Instagram',
    displayedIdentity: 'Ripple CTO',
    claimedIdentity: 'David Schwartz — Ripple CTO',
    status: 'REMOVED',
    statusNote:
      'Recorded as deactivated or deleted in the earlier investigation.',
    promotedDomain: 'blocklender.io',
    capturedAt: '2026-06-01',
    explanation:
      'Reported as a duplicate impersonation profile used to widen reach after the primary account drew attention.',
    label: 'victim',
  },
  {
    handle: '@bradgarlinghouse_xrp',
    platform: 'Instagram',
    displayedIdentity: 'Brad Garlinghouse',
    claimedIdentity: 'Brad Garlinghouse — Ripple CEO',
    status: 'REMOVED',
    statusNote:
      'Recorded as deactivated or deleted in the earlier investigation.',
    promotedDomain: 'blocklender.io',
    capturedAt: '2026-06-01',
    explanation:
      'Reported impersonating the Ripple chief executive to layer a second figure of authority on top of the CTO impersonation.',
    label: 'victim',
  },
  {
    handle: '@joelkatz_',
    platform: 'Instagram',
    displayedIdentity: 'David Schwartz (JoelKatz)',
    claimedIdentity: 'David Schwartz — Ripple CTO',
    status: 'HISTORICAL',
    statusNote:
      'Recorded as banned or deleted. Retained here because it appears in the earliest reports.',
    promotedDomain: 'blocklender.io',
    capturedAt: '2026-06-01',
    explanation:
      'Used in the earliest phase of promotion, adopting the handle Schwartz is known by on X. One community member noted at the time that both this account and another appeared verified, and said they could not tell which was genuine — which is precisely the confusion the tactic depends on.',
    label: 'victim',
  },
]

/**
 * Trust-manufacturing techniques.
 * Anything not directly observable is labelled as suspicion, not as fact.
 */
export const trustTactics = [
  {
    title: 'Executive identity and branding',
    body: 'Real photographs of named Ripple figures, Ripple brand assets and a verification-badge appearance used to borrow an institution’s credibility.',
    label: 'victim' as const,
  },
  {
    title: 'Daily crypto-news posting',
    body: 'Genuine XRP and market news posted consistently, so the profile reads as an industry insider rather than a promotional account.',
    label: 'victim' as const,
  },
  {
    title: 'Story promotions',
    body: 'Instagram Stories carrying a direct "Start Lending Now" link, using a 24-hour expiry window to compress the decision.',
    label: 'victim' as const,
  },
  {
    title: 'Suspected artificial engagement',
    body: 'Follower counts and comment activity that reporters described as inflated. This archive has not obtained platform data, so it is recorded as suspicion — not as confirmed purchased engagement.',
    label: 'analysis' as const,
  },
  {
    title: 'Paid advertising',
    body: 'Reports describe paid placements pushing the lending offer to XRP holders who would never have found the domain organically.',
    label: 'victim' as const,
  },
  {
    title: 'Paid syndicated press',
    body: 'Sponsored articles on TechBullion, Bitcoin.com, IPS News and Benzinga press-release distribution. Verifiable, and frequently mistaken for editorial coverage.',
    label: 'verified' as const,
  },
]
