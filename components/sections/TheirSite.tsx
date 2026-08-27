'use client'

import { Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { EvidenceViewer, type ViewerItem } from '@/components/ui/EvidenceViewer'
import {
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  StatusDot,
} from '@/components/ui/Primitives'
import { CAPTURE, SiteCapture } from '@/components/ui/SiteCapture'

/** Claims lifted directly off the capture, each with what it is actually worth. */
const CLAIMS = [
  {
    shown: '12% APR, daily compounding',
    means:
      'No borrower, no collateral address and no auditor is named anywhere. Nobody can tell you where a fixed 12% return is supposed to come from.',
  },
  {
    shown: '14,000+ Active Lenders',
    means:
      'A number the platform publishes about itself. There is no way to check it, and no reason to believe it.',
  },
  {
    shown: '1.13B XRP Total XRP Lent',
    means:
      'That would be one of the largest XRP lending books in existence. Not a single wallet address is published for any of it.',
  },
  {
    shown: 'A live account dashboard with balances and earnings',
    means:
      'It is a picture. Nothing on it is your money, your account or real data — it is a graphic on a marketing page.',
  },
  {
    shown: 'Built on XRP Ledger, with XRP branding',
    means:
      'Anyone can build on a public ledger. It implies no endorsement from Ripple or the XRP Ledger Foundation, and proves nothing about solvency.',
  },
  {
    shown: 'Coming soon to the App Store & Google Play',
    means:
      'An announcement, not a listing. It costs nothing to write and gives you nothing to verify.',
  },
]

/** The point the reader needs: the address moved, the operation did not. */
const SAME = [
  { k: 'SAME NAME', v: 'Blocklender' },
  { k: 'SAME PITCH', v: 'XRP lending, 12% APR, daily compounding' },
  { k: 'SAME NUMBERS', v: '14,000+ lenders · 1.13B XRP lent' },
  { k: 'SAME PROMISE', v: 'Withdraw anytime, no lock-up' },
]

const VIEWER: ViewerItem[] = [
  {
    id: 'EV-013',
    title: 'blocklender.app home page',
    capturedAt: '2026-08-27',
    source: 'Direct capture',
    note: CAPTURE.alt,
    image: CAPTURE.src,
  },
]

export function TheirSite() {
  const [index, setIndex] = useState<number | null>(null)

  return (
    <Section id="their-site" tone="surface">
      <div className="shell">
        <Reveal>
          <Eyebrow>THE LIVE SITE</Eyebrow>
          <SectionTitle>
            THIS IS WHAT THEY
            <br />
            <span className="text-danger">SHOW YOU RIGHT NOW.</span>
          </SectionTitle>
          <Lede className="mt-6">
            Captured on 27 August 2026. It is polished, confident and completely unverifiable — and
            that combination is the whole trick.
          </Lede>
        </Reveal>

        {/* The capture */}
        <Reveal delay={0.08} className="mt-10">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIndex(0)}
              className="group block w-full text-left"
              aria-label="Enlarge the blocklender.app capture"
            >
              <SiteCapture
                live
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="transition-transform duration-300 group-hover:-translate-y-[3px]"
              />
            </button>
            <span className="mono pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-line bg-base/90 px-2.5 py-1.5 text-[9px] tracking-[0.12em] text-ink-2">
              <Maximize2 aria-hidden className="h-3 w-3" />
              ENLARGE
            </span>
          </div>
          <div className="mono mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9.5px] tracking-[0.12em] text-ink-3">
            <span className="flex items-center gap-1.5 text-danger">
              <StatusDot />
              ONLINE AT CAPTURE
            </span>
            <span>SOURCE · DIRECT CAPTURE</span>
            <span>CAPTURED · {CAPTURE.captured}</span>
            <span>EV-013</span>
          </div>
        </Reveal>

        {/* Claim → reality */}
        <div className="mt-14">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">
                Every number on that page
              </h3>
              <LabelBadge label="claim" compact />
            </div>
          </Reveal>

          <div className="grid gap-3 md:grid-cols-2">
            {CLAIMS.map((c, i) => (
              <Reveal key={c.shown} delay={Math.min(i * 0.05, 0.2)} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-line bg-elevated p-5 transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-danger/30">
                  <p className="mono text-[9px] tracking-[0.14em] text-ink-3">THEY SHOW</p>
                  <p className="mt-1.5 text-[14.5px] font-medium leading-snug text-ink">
                    {c.shown}
                  </p>
                  <p className="mono mt-4 text-[9px] tracking-[0.14em] text-danger">WHAT IT IS WORTH</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">{c.means}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Same operation, new address */}
        <Reveal delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-danger/25 bg-danger/[0.04]">
            <div className="border-b border-danger/15 px-5 py-4 sm:px-7">
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] sm:text-[21px]">
                The address changed. Nothing else did.
              </h3>
              <p className="mt-1.5 max-w-3xl text-[13.5px] leading-relaxed text-ink-2">
                This is the same Blocklender that collected the scam reports, the same lending
                pitch and the same figures — served from a new domain after the old one went dark.
              </p>
            </div>
            <dl className="grid divide-y divide-danger/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
              {SAME.map((s) => (
                <div key={s.k} className="px-5 py-4 sm:px-7 sm:py-5">
                  <dt className="mono text-[9px] tracking-[0.14em] text-danger">{s.k}</dt>
                  <dd className="mt-2 text-[13.5px] leading-snug text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <EvidenceViewer items={VIEWER} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </Section>
  )
}
