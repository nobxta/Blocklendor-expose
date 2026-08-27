'use client'

import { AlertTriangle, ExternalLink, ShieldAlert } from 'lucide-react'
import { Eyebrow, Lede, Reveal, Section, SectionTitle } from '@/components/ui/Primitives'
import { SafeLink } from '@/components/ui/SafeLink'
import {
  alreadyDeposited,
  beforeYouDeposit,
  recoveryWarning,
  reportingResources,
  verifyLinks,
} from '@/lib/data/protect'

/**
 * The practical half: what to check before depositing, what to do if you
 * already did, and where to report it.
 *
 * Deliberately dense. Every item here is a full-width row in an earlier draft;
 * the content is unchanged but the layout is compact, because a warning nobody
 * scrolls to the end of is not a warning.
 */
export function Protect() {
  return (
    <Section id="stay-safe" tone="surface">
      <div className="shell">
        <Reveal>
          <Eyebrow>BEFORE YOU DEPOSIT</Eyebrow>
          <SectionTitle>STOP BEFORE YOU SEND XRP.</SectionTitle>
          <Lede className="mt-6">
            Any platform that cannot survive these checks does not deserve an irreversible transfer.
          </Lede>
        </Reveal>

        <ol className="mt-10 grid gap-x-4 gap-y-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 md:gap-x-px">
          {beforeYouDeposit.map((item, i) => (
            <li
              key={item.title}
              className="flex gap-3.5 bg-elevated px-5 py-4 transition-colors hover:bg-raised"
            >
              <span className="mono shrink-0 text-[12px] font-semibold leading-[1.5] tracking-[-0.01em] text-danger/40">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <h3 className="text-[14px] font-medium leading-snug tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-3">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Verify us too */}
        <Reveal delay={0.06} className="mt-6">
          <div className="rounded-2xl border border-line bg-elevated p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-[15px] font-medium tracking-[-0.01em]">
                Don&rsquo;t take our word for it either.
              </h3>
              <p className="mono text-[9.5px] tracking-[0.14em] text-ink-3">
                CHECK THE PRIMARY SOURCES
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {verifyLinks.map((l) => (
                <SafeLink
                  key={l.label}
                  href={l.url}
                  showIcon={false}
                  className="mono group justify-between rounded-lg border border-line bg-base/50 px-3 py-2.5 text-[10px] tracking-[0.1em] text-ink-2 transition-[transform,border-color,color] duration-300 hover:-translate-y-[2px] hover:border-line-strong hover:text-ink"
                >
                  <span className="truncate">{l.label}</span>
                  <ExternalLink
                    aria-hidden
                    className="h-3 w-3 shrink-0 opacity-40 transition-opacity group-hover:opacity-80"
                  />
                </SafeLink>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Already deposited */}
        <div className="mt-20">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-danger/35 bg-danger/[0.08]">
                <ShieldAlert aria-hidden className="h-4 w-4 text-danger" />
              </span>
              <Eyebrow>DAMAGE CONTROL</Eyebrow>
            </div>
            <SectionTitle>ALREADY SENT FUNDS?</SectionTitle>
            <Lede className="mt-6">
              Work through these in order. The first three matter most, and the last one matters
              more than people expect.
            </Lede>
          </Reveal>

          <ol className="mt-10 grid gap-x-4 gap-y-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 md:gap-x-px lg:grid-cols-3">
            {alreadyDeposited.map((item, i) => (
              <li key={item.title} className="flex gap-3.5 bg-elevated px-5 py-4 transition-colors hover:bg-raised">
                <span className="mono shrink-0 text-[12px] font-semibold leading-[1.5] tracking-[-0.01em] text-danger/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-medium leading-snug tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink-3">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <Reveal delay={0.06}>
            <div className="mt-5 flex gap-4 rounded-2xl border border-danger/30 bg-danger/[0.06] p-5 sm:p-6">
              <AlertTriangle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
              <div>
                <p className="mono mb-2 text-[10px] font-medium tracking-[0.14em] text-danger">
                  SECOND-STAGE FRAUD WARNING
                </p>
                <p className="text-[14px] leading-relaxed text-ink-2">{recoveryWarning}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Reporting */}
        <div className="mt-20">
          <Reveal>
            <Eyebrow tone="muted">OFFICIAL CHANNELS</Eyebrow>
            <SectionTitle as="h3">WHERE TO REPORT IT</SectionTitle>
            <Lede className="mt-5">
              Reports are how isolated incidents become a visible pattern. None of these
              organisations endorse this page.
            </Lede>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {reportingResources.map((r, i) => (
              <Reveal key={r.org} delay={Math.min(i * 0.04, 0.16)} className="h-full">
                <SafeLink
                  href={r.url}
                  showIcon={false}
                  className="group flex h-full flex-col rounded-xl border border-line bg-elevated p-5 transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-line-strong"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="mono text-[11px] font-medium tracking-[0.12em] text-ink">
                      {r.org}
                    </span>
                    <ExternalLink
                      aria-hidden
                      className="h-3.5 w-3.5 shrink-0 text-ink-3 transition-colors group-hover:text-ink-2"
                    />
                  </div>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-snug text-ink-2">{r.name}</p>
                  <p className="mono mt-3 text-[9px] tracking-[0.12em] text-ink-3">
                    {r.region.toUpperCase()}
                  </p>
                </SafeLink>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
