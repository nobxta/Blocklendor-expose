'use client'

import { ArrowUp, ChevronDown, ExternalLink, PenLine, Scale } from 'lucide-react'
import { useState } from 'react'
import {
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  cx,
} from '@/components/ui/Primitives'
import { SafeLink } from '@/components/ui/SafeLink'
import { site } from '@/lib/data/site'
import { corrections, correctionsPolicy, sources } from '@/lib/data/sources'

const KIND_LABEL: Record<string, string> = {
  security: 'THREAT INTEL',
  registry: 'REGISTRY',
  community: 'COMMUNITY',
  official: 'OFFICIAL',
  media: 'MEDIA',
  archive: 'ARCHIVE',
  platform: 'PLATFORM',
}

/** Section 18 — the close. */
export function FinalWarning() {
  return (
    <section className="relative overflow-hidden bg-black py-28 sm:py-36 lg:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[44rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,53,53,0.14),transparent)]" />
        <div className="bg-noise absolute inset-0 opacity-[0.14] mix-blend-overlay" />
      </div>

      <div className="shell relative text-center">
        <Reveal y={14}>
          <p className="mono text-[10px] tracking-[0.22em] text-danger sm:text-[11px]">
            ONE LAST THING
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-7">
          <h2 className="text-[clamp(40px,11vw,60px)] font-semibold leading-[0.94] tracking-[-0.045em] sm:text-[clamp(52px,8vw,72px)] lg:text-[clamp(68px,6.5vw,96px)]">
          <span className="text-gradient-ink block">DON&rsquo;T SEND</span>
          <span className="text-gradient-ink block">BLOCKLENDER</span>
            <span className="text-gradient-danger block">YOUR XRP.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.18} y={18}>
          <p className="mx-auto mt-8 max-w-2xl text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
            A polished website, a paid article, a verification badge and a large follower count can
            all be bought in an afternoon. None of them make a crypto platform legitimate, and none
            of them will get your XRP back.
          </p>
        </Reveal>

        <Reveal delay={0.26} y={18}>
          <p className="mt-10 text-[22px] font-semibold tracking-[-0.025em] text-ink sm:text-[28px]">
            VERIFY BEFORE YOU TRANSFER.
          </p>
        </Reveal>

        <Reveal delay={0.34} y={18} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#evidence"
            className="mono group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-danger/45 bg-danger/[0.12] px-6 py-3.5 text-[12px] font-medium tracking-[0.12em] text-danger transition-all duration-300 hover:-translate-y-[2px] hover:bg-danger/20 sm:w-auto"
          >
            REVIEW THE EVIDENCE
            <ArrowUp aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
          <SafeLink
            href="https://www.ic3.gov"
            showIcon={false}
            className="mono w-full justify-center rounded-xl border border-line-strong px-6 py-3.5 text-[12px] font-medium tracking-[0.12em] text-ink transition-all duration-300 hover:-translate-y-[2px] hover:bg-white/[0.04] sm:w-auto"
          >
            REPORT TO IC3
            <ExternalLink aria-hidden className="h-3.5 w-3.5" />
          </SafeLink>
        </Reveal>
      </div>
    </section>
  )
}

/** Section 19 — numbered references + published corrections. */
const SOURCE_PREVIEW = 8

export function Sources() {
  const [openCorrections, setOpenCorrections] = useState(false)
  const [allSources, setAllSources] = useState(false)

  const visibleSources = allSources ? sources : sources.slice(0, SOURCE_PREVIEW)

  return (
    <Section tone="surface">
      <div className="shell">
        <Reveal>
          <Eyebrow tone="muted">SOURCES &amp; REFERENCES</Eyebrow>
          <SectionTitle as="h3">CHECK OUR WORKING</SectionTitle>
          <Lede className="mt-5">
            Every citation marker on this page points to a numbered entry below.
          </Lede>
        </Reveal>

        <ol className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-elevated">
          {visibleSources.map((s) => (
            <li
              key={s.n}
              id={`source-${s.n}`}
              className="scroll-anchor grid gap-1.5 px-5 py-3 transition-colors target:bg-danger/[0.05] hover:bg-white/[0.015] sm:grid-cols-[32px_1fr_auto] sm:items-start sm:gap-4 sm:px-6"
            >
              <span className="mono text-[10px] tracking-[0.1em] text-danger/70 sm:pt-1">
                {String(s.n).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <SafeLink
                  href={s.url}
                  showIcon={false}
                  className="link-underline text-[13.5px] leading-snug text-ink transition-colors hover:text-danger"
                >
                  {s.title}
                </SafeLink>
                <p className="mono mt-1 text-[9px] tracking-[0.1em] text-ink-3">
                  {s.publisher.toUpperCase()}
                </p>
                {s.note && (
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-3">{s.note}</p>
                )}
              </div>
              <span className="mono h-fit w-fit shrink-0 rounded border border-line px-2 py-[3px] text-[9px] tracking-[0.1em] text-ink-3">
                {KIND_LABEL[s.kind]}
              </span>
            </li>
          ))}
        </ol>

        {!allSources && sources.length > SOURCE_PREVIEW && (
          <button
            type="button"
            onClick={() => setAllSources(true)}
            className="mono mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-elevated px-5 py-4 text-[11px] font-medium tracking-[0.12em] text-ink-2 transition-[transform,border-color,color] duration-300 hover:-translate-y-[2px] hover:border-line-strong hover:text-ink"
          >
            SHOW ALL {sources.length} SOURCES
            <ChevronDown aria-hidden className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Corrections */}
        <Reveal delay={0.06} className="mt-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-elevated">
            <button
              type="button"
              onClick={() => setOpenCorrections((o) => !o)}
              aria-expanded={openCorrections}
              className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.015] sm:px-6"
            >
              <PenLine aria-hidden className="h-4 w-4 shrink-0 text-ink-3" />
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-medium tracking-[-0.01em]">
                  Corrections to version 1 of this investigation
                </h3>
                <p className="mt-1 text-[13px] text-ink-3">
                  {corrections.length} claims revised, narrowed or reclassified.
                </p>
              </div>
              <ChevronDown
                aria-hidden
                className={cx(
                  'h-4 w-4 shrink-0 text-ink-3 transition-transform duration-300',
                  openCorrections && 'rotate-180',
                )}
              />
            </button>

            {openCorrections && (
              <div className="border-t border-line px-5 py-5 sm:px-6">
                <ul className="space-y-5">
                  {corrections.map((c) => (
                    <li key={c.was} className="grid gap-2.5 sm:grid-cols-2 sm:gap-5">
                      <div>
                        <p className="mono mb-1.5 text-[9px] tracking-[0.12em] text-ink-3">
                          PREVIOUSLY STATED
                        </p>
                        <p className="text-[13.5px] leading-relaxed text-ink-3 line-through decoration-danger/40">
                          {c.was}
                        </p>
                      </div>
                      <div className="border-t border-line pt-2.5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                        <p className="mono mb-1.5 text-[9px] tracking-[0.12em] text-verified-dim">
                          NOW RECORDED AS
                        </p>
                        <p className="text-[13.5px] leading-relaxed text-ink-2">{c.now}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-5 text-[13px] leading-relaxed text-ink-3">
                  {correctionsPolicy}
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Editorial transparency */}
        <Reveal delay={0.08}>
          <div className="mono mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.12em] text-ink-3">
            <span className="text-ink-2">LAST EVIDENCE UPDATE · {site.lastEvidenceUpdate.toUpperCase()}</span>
            <span>{sources.length} SOURCES</span>
            <span>{corrections.length} PUBLISHED CORRECTIONS</span>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/** Sections 20–21 — legal note and footer. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-base">
      <div className="shell py-14 sm:py-16">
        <Reveal>
          <div className="flex gap-4 rounded-2xl border border-line bg-elevated p-5 sm:p-6">
            <Scale aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ink-3" />
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="mono text-[9.5px] tracking-[0.14em] text-ink-3">
                  EDITORIAL &amp; LEGAL NOTICE
                </span>
                <LabelBadge label="analysis" compact />
              </div>
              <p className="max-w-4xl text-[13px] leading-relaxed text-ink-3">
                This website is an independent consumer-protection publication and is not affiliated
                with Ripple, Ripple Labs, the XRP Ledger Foundation, Blocklender or any person shown
                in the evidence. Company names, trademarks and screenshots are used for
                identification, commentary, documentation and public-interest reporting. Statements
                attributed to third parties are reproduced as reported and labelled by evidence
                type. Material described as a platform claim, victim report, analysis or unverified
                is not presented as established fact.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-[16px] font-semibold tracking-[-0.02em]">
              EXPOSED<span className="text-danger">.</span>
            </p>
            <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-ink-3">
              Public-interest crypto scam awareness archive.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {[
              { label: 'Evidence', href: '#evidence' },
              { label: 'Victims', href: '#victims' },
              { label: 'Stay Safe', href: '#stay-safe' },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="link-underline text-[13px] text-ink-2 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            {[
              { label: 'FTC', href: 'https://reportfraud.ftc.gov' },
              { label: 'IC3', href: 'https://www.ic3.gov' },
              { label: 'Cybercrime India', href: 'https://cybercrime.gov.in' },
            ].map((l) => (
              <SafeLink
                key={l.label}
                href={l.href}
                showIcon={false}
                className="link-underline text-[13px] text-ink-2 transition-colors hover:text-ink"
              >
                {l.label}
              </SafeLink>
            ))}
          </nav>
        </div>

        <div className="mono mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[10px] tracking-[0.12em] text-ink-3">
          <span>© 2026 · CONSUMER PROTECTION ARCHIVE</span>
          <span>UPDATED {site.lastEvidenceUpdate.toUpperCase()}</span>
        </div>
      </div>
    </footer>
  )
}
