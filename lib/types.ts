/**
 * Shared types for the Blocklender evidence archive.
 *
 * Every factual assertion rendered on the page is expected to carry an
 * `EvidenceLabel`. This is the mechanism that keeps platform marketing,
 * third-party security verdicts, victim allegations and our own analysis
 * visually and semantically distinct from one another.
 */

export type EvidenceLabel =
  | 'verified'   // Independently checkable primary record (WHOIS, on-chain, official statement)
  | 'security'   // A verdict issued by a third-party threat-intelligence provider
  | 'claim'      // An unverified marketing statement made by Blocklender itself
  | 'victim'     // A first-person allegation from a named or pseudonymous reporter
  | 'analysis'   // Our own reasoning over the above. Not a primary fact.
  | 'unverified' // Asserted somewhere, but we could not confirm it
  | 'archived'   // Preserved from a source that may no longer be reachable

export type EvidenceCategory =
  | 'security'
  | 'domain'
  | 'social'
  | 'victim'
  | 'blockchain'
  | 'archive'
  | 'media'

export type Severity = 'critical' | 'high' | 'documented' | 'community'

export interface Evidence {
  id: string
  title: string
  category: EvidenceCategory
  severity: Severity
  label: EvidenceLabel
  summary: string
  source: string
  sourceUrl?: string
  archiveUrl?: string
  screenshot?: string
  capturedAt?: string
  /** Set when we could not personally re-confirm the record. Rendered as a caveat. */
  caveat?: string
}

export type AccountStatus =
  | 'ACTIVE'
  | 'REMOVED'
  | 'SUSPENDED'
  | 'USERNAME CHANGED'
  | 'HISTORICAL'
  | 'STATUS UNKNOWN'
  | 'STATUS REQUIRES RECHECK'

export interface ImpersonationAccount {
  handle: string
  platform: string
  displayedIdentity: string
  claimedIdentity: string
  status: AccountStatus
  statusNote: string
  promotedDomain?: string
  capturedAt?: string
  screenshot?: string
  profileUrl?: string
  explanation: string
  label: EvidenceLabel
}

export interface VictimReport {
  id: string
  handle: string
  initials: string
  platform: string
  date: string
  quote: string
  /** Optional continuation revealed by "read full testimony". */
  quoteFull?: string
  reportedLoss?: string
  sourceUrl?: string
  label: EvidenceLabel
}

export interface SecurityVerdict {
  id: string
  provider: string
  score: string
  scoreMax: string
  /** 0-100 normalised risk used only to drive the meter width. */
  meter: number
  verdict: string
  tone: 'critical' | 'high' | 'warning'
  summary: string
  signals: string[]
  sourceUrl: string
  /** Reading we were able to confirm ourselves, and when. */
  confirmed: boolean
  asOf: string
  /** Earlier reading preserved from the previous investigation, if it differed. */
  priorReading?: string
}

export interface TimelineEvent {
  period: string
  title: string
  detail: string
  tone: 'neutral' | 'warning' | 'critical'
  label: EvidenceLabel
}

export interface PlatformClaim {
  value: string
  label: string
  note?: string
}

export interface ClaimCheck {
  claim: string
  verification: string
  status: 'unverified' | 'contradicted' | 'context'
}

export interface Source {
  n: number
  title: string
  publisher: string
  url: string
  kind: 'security' | 'registry' | 'community' | 'official' | 'media' | 'archive' | 'platform'
  note?: string
}
