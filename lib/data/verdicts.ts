import type { SecurityVerdict } from '@/lib/types'

/**
 * Third-party security verdicts on blocklender.io.
 *
 * `confirmed` records whether this archive was able to retrieve the reading
 * directly from the provider. ScamAdviser, Scam-Detector and Gridinsoft all
 * sit behind bot protection that we do not attempt to circumvent, so their
 * readings are reproduced from the previous investigation and flagged as
 * requiring the reader's own check. Scores move over time — that is exactly
 * why every card links to its own source.
 */
export const verdicts: SecurityVerdict[] = [
  {
    id: 'phishdestroy',
    provider: 'PhishDestroy',
    score: '100',
    scoreMax: '100',
    meter: 100,
    verdict: 'CRITICAL',
    tone: 'critical',
    summary:
      'Classifies blocklender.io as an active crypto drainer posing as a legitimate lending platform, describing it as an elevated-risk threat built to induce wallet connections.',
    signals: [
      'Category: crypto drainer',
      'Threat score 100 of 100',
      'Mimics credible financial services',
      'Domain creation recorded as 2026-03-06',
    ],
    sourceUrl: 'https://phishdestroy.io/domain/blocklender.io/',
    confirmed: true,
    asOf: 'Retrieved 27 August 2026',
  },
  {
    id: 'scamadviser',
    provider: 'ScamAdviser',
    score: '6',
    scoreMax: '100',
    meter: 94,
    verdict: 'LIKELY UNSAFE',
    tone: 'high',
    summary:
      'Returned an extremely low trust score for blocklender.io, driven by concealed registrant identity, the age of the domain and the high-return financial offer.',
    signals: [
      'Registrant identity hidden',
      'Very recently registered domain',
      'High-yield financial service',
      'Extremely low trust assessment',
    ],
    sourceUrl: 'https://www.scamadviser.com/check-website/blocklender.io',
    confirmed: false,
    asOf: 'Reading preserved from the earlier investigation',
    priorReading:
      'A reading of 0/100 has also been reported. Trust scores are recalculated over time — open the source and read the live figure yourself.',
  },
  {
    id: 'scam-detector',
    provider: 'Scam Detector',
    score: '11.3',
    scoreMax: '100',
    meter: 89,
    verdict: 'VERY HIGH RISK',
    tone: 'high',
    summary:
      'Scored blocklender.io in the very-high-risk band after evaluating its published set of 53 ranking factors.',
    signals: [
      'Very high risk classification',
      '53 factors evaluated',
      'Domain and ownership signals weighted negatively',
    ],
    sourceUrl: 'https://www.scam-detector.com/validator/blocklender-io-review/',
    confirmed: false,
    asOf: 'Reading preserved from the earlier investigation',
  },
  {
    id: 'gridinsoft',
    provider: 'Gridinsoft',
    score: '23',
    scoreMax: '100',
    meter: 77,
    verdict: 'LOW TRUST',
    tone: 'warning',
    summary:
      'Gridinsoft\u2019s online scanner has been reported returning a low-trust assessment for blocklender.io. This archive has not re-confirmed the figure directly.',
    signals: [
      'Low trust band',
      'Domain reputation weighted negatively',
    ],
    sourceUrl: 'https://gridinsoft.com/online-virus-scanner/url/blocklender-io',
    confirmed: false,
    asOf: 'Not independently re-confirmed \u2014 verify at source',
  },
]
