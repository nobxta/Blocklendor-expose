import type { EvidenceLabel } from '@/lib/types'

export interface MethodStep {
  n: string
  title: string
  body: string
  label: EvidenceLabel
}

/**
 * How the money actually moves.
 *
 * Five stages, drawn from public reports and the surviving record. Kept short
 * on purpose — the detail lives in the evidence file, and a reader deciding
 * whether to deposit needs the shape of it, not a dossier.
 */
export const methodSteps: MethodStep[] = [
  {
    n: '01',
    title: 'THEY BORROW SOMEONE ELSE’S CREDIBILITY',
    body: 'Instagram accounts posing as Ripple CTO David Schwartz and CEO Brad Garlinghouse pushed the platform, using real executive photos, Ripple branding and a verification badge. Schwartz has publicly warned that anyone claiming to be him on Instagram is likely a scammer.',
    label: 'victim',
  },
  {
    n: '02',
    title: 'THEY BUY THE LOOK OF LEGITIMACY',
    body: 'Sponsored articles ran on TechBullion, Bitcoin.com, IPS News and Benzinga press-release distribution. Paid placement is not journalism — nobody verified the business — but to a reader it looks like the platform was covered by the crypto press.',
    label: 'verified',
  },
  {
    n: '03',
    title: 'THEY ADVERTISE A RETURN NOBODY CAN EXPLAIN',
    body: 'A fixed 12% APR, compounded daily, withdrawable at any time. Real lending pays interest because a borrower pays it. No borrower, no collateral address, no auditor and no regulator is identifiable here — so nobody can tell you where the yield comes from.',
    label: 'analysis',
  },
  {
    n: '04',
    title: 'THEY TAKE THE DEPOSIT',
    body: 'Your XRP leaves your wallet and becomes a number on their webpage. On the XRP Ledger a completed payment is final: no chargeback, no reversal, no intermediary to appeal to.',
    label: 'analysis',
  },
  {
    n: '05',
    title: 'THE WITHDRAWAL NEVER ARRIVES',
    body: 'Users reported withdrawals denied outright, held “under review”, and in one account settled to a destination tag they never entered — leaving a ledger record that looks like they sent the funds away themselves.',
    label: 'victim',
  },
]

export const redFlags = [
  {
    n: '01',
    title: 'Nobody behind it is identifiable',
    body: 'Every registrant field was replaced by a privacy service. No operator, team member or company can be named.',
  },
  {
    n: '02',
    title: 'The domain was weeks old at launch',
    body: 'Registered 6 March 2026. Paid promotion for a financial product began the following month.',
  },
  {
    n: '03',
    title: 'A fixed double-digit yield, paid daily',
    body: '12% APR with no lock-up and withdrawal on demand — a combination requiring evidence nobody has supplied.',
  },
  {
    n: '04',
    title: 'Ripple executives were impersonated',
    body: 'Accounts posing as Ripple’s CTO and CEO drove traffic straight to the platform.',
  },
  {
    n: '05',
    title: 'Withdrawals stop working',
    body: 'Multiple unconnected users publicly reported being unable to withdraw, including small test amounts.',
  },
  {
    n: '06',
    title: 'Threat-intelligence services flag it',
    body: 'PhishDestroy categorises the domain as a crypto drainer at 100/100. Others return severe low-trust readings.',
  },
  {
    n: '07',
    title: 'Paid press dressed as coverage',
    body: 'Sponsored placements and press-release syndication presented as though the platform had been reported on and vetted.',
  },
  {
    n: '08',
    title: 'Not one number can be checked',
    body: '14,000+ lenders and 1.13B XRP lent, on a platform that claims full on-chain transparency and publishes no addresses.',
  },
]
