import type { VictimReport } from '@/lib/types'

/**
 * Public first-person reports, quoted as written.
 *
 * These are allegations. They are consistent with one another and with the
 * third-party security verdicts, but this archive has not matched any of them
 * to on-chain records, and says so wherever they appear.
 */
export const victims: VictimReport[] = [
  {
    id: 'VR-01',
    handle: 'u/md0tk',
    initials: 'MD',
    platform: 'Reddit',
    date: 'June 2026',
    quote:
      'They literally sent my XRP to another destination tag, not my destination tag that I entered when I withdrew. Each attempt was denied while I was communicating with their support.',
    quoteFull:
      'My XRP is gone. It now looks like I sent my XRP somewhere I didn’t — their hands are clean. They are literally impersonating David Schwartz on Instagram with a verified checkmark. Anyone reading this, beware of blocklender and any other scam sites like this.',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    label: 'victim',
  },
  {
    id: 'VR-02',
    handle: 'u/Sneakyone369',
    initials: 'SN',
    platform: 'Reddit',
    date: 'June 2026',
    quote: 'its a scam i lost 24k. pull what you can but small amounts its a scam',
    reportedLoss: '$24,000 reported in XRP',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    label: 'victim',
  },
  {
    id: 'VR-03',
    handle: 'u/North-Decision-1882',
    initials: 'ND',
    platform: 'Reddit',
    date: 'March 2026',
    quote: 'Ive been trying to take the small amount out and so far being denied.',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    label: 'victim',
  },
  {
    id: 'VR-04',
    handle: 'u/HEATHENSCENT',
    initials: 'HC',
    platform: 'Reddit',
    date: 'March 2026',
    quote:
      'site only registered less than a week ago, abnormally high APR... sounds a little sus to me.',
    quoteFull:
      'Also David Schwartz has an IG account under username joelkatz_ — I couldn’t tell you if both accounts are real as both are verified.',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    label: 'victim',
  },
  {
    id: 'VR-05',
    handle: 'u/OtherwiseLand6110',
    initials: 'OL',
    platform: 'Reddit',
    date: 'April 2026',
    quote:
      'The site is a scam. Don’t use it. If you can’t withdraw your money it’s obviously a scam.',
    sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
    label: 'victim',
  },
]

export const reportedLossTotal = {
  display: '$500K+',
  label: 'COMMUNITY-ESTIMATED REPORTED LOSSES',
  tooltip:
    'This figure is based on available community reports and does not represent an independently audited total. No regulator, exchange or forensics firm has published a confirmed loss figure for Blocklender.',
}

/**
 * The featured case. Reconstructed strictly from what the reporter stated
 * publicly — no wallet addresses, no transaction hashes, no personal details,
 * because none were published.
 */
export const featuredCase = {
  id: 'CASE 001',
  title: 'WITHDRAWAL DESTINATION DISPUTE',
  reporter: 'u/md0tk',
  platform: 'Reddit — r/XRPUnite',
  sourceUrl: 'https://www.reddit.com/r/XRPUnite/comments/1rpyxmd/',
  summary:
    'The most technically specific allegation in the record. It matters because of what it would mean if accurate: a withdrawal that settles on-chain to a destination the user never entered leaves a ledger entry that looks, to any later observer, like a transfer the user chose to make.',
  steps: [
    { step: 'Deposit', detail: 'XRP is deposited into the platform balance.', tone: 'neutral' },
    {
      step: 'Withdrawal requested',
      detail: 'A withdrawal is submitted with the reporter’s own destination tag.',
      tone: 'neutral',
    },
    {
      step: 'Withdrawal denied',
      detail: 'Repeated attempts are refused while support is actively in contact.',
      tone: 'warning',
    },
    {
      step: 'Support engaged',
      detail: 'The reporter stays in communication throughout the denials.',
      tone: 'warning',
    },
    {
      step: 'Funds settle elsewhere',
      detail:
        'The reporter states the XRP left to a destination tag other than the one entered, leaving a transaction record that appears voluntary.',
      tone: 'critical',
    },
  ],
  onChain: {
    available: false,
    note:
      'No transaction hash or destination address was published with this report, so there is nothing for this archive to link to an explorer. If you were affected and hold your own transaction hashes, they are the strongest evidence available to you — preserve them.',
  },
  caveat:
    'First-person allegation, reproduced as reported. Not independently confirmed against XRPL records by this archive.',
}
