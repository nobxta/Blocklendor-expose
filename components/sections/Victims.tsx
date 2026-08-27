'use client'

import { ChevronDown, HelpCircle } from 'lucide-react'
import { useState } from 'react'
import {
  Cite,
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  cx,
} from '@/components/ui/Primitives'
import { SafeLink } from '@/components/ui/SafeLink'
import { reportedLossTotal, victims } from '@/lib/data/victims'

function TestimonyCard({ v, i }: { v: (typeof victims)[number]; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal delay={Math.min(i * 0.06, 0.24)} className="h-full">
      <article className="flex h-full flex-col rounded-xl border border-line bg-elevated p-5 transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-danger/25 sm:p-6">
        <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
          <span
            aria-hidden
            className="mono flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.04] text-[10px] text-ink-2"
          >
            {v.initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="mono truncate text-[12.5px] text-ink">{v.handle}</p>
            <p className="mono mt-0.5 text-[9.5px] tracking-[0.1em] text-ink-3">
              {v.platform.toUpperCase()} · {v.date.toUpperCase()}
            </p>
          </div>
          <LabelBadge label={v.label} compact />
        </div>

        <blockquote className="mt-4 flex-1 border-l-2 border-danger/30 pl-4 text-[14px] leading-relaxed text-ink-2">
          &ldquo;{v.quote}
          {!v.quoteFull && '"'}
          {v.quoteFull && !open && '…'}
          {v.quoteFull && open && ` ${v.quoteFull}"`}
        </blockquote>

        {v.quoteFull && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mono mt-3 inline-flex items-center gap-1.5 self-start text-[10px] tracking-[0.12em] text-ink-3 transition-colors hover:text-ink"
          >
            {open ? 'COLLAPSE' : 'READ FULL TESTIMONY'}
            <ChevronDown
              aria-hidden
              className={cx('h-3 w-3 transition-transform duration-300', open && 'rotate-180')}
            />
          </button>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
          {v.reportedLoss && (
            <span className="mono rounded border border-danger/30 bg-danger/[0.07] px-2 py-[3px] text-[9.5px] tracking-[0.1em] text-danger">
              {v.reportedLoss.toUpperCase()}
            </span>
          )}
          {v.sourceUrl && (
            <SafeLink
              href={v.sourceUrl}
              className="mono ml-auto text-[10px] tracking-[0.12em] text-ink-3 transition-colors hover:text-ink"
            >
              SOURCE
            </SafeLink>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export function Victims() {
  return (
    <Section id="victims">
      <div className="shell">
        <Reveal>
          <Eyebrow>VICTIM ACCOUNTS</Eyebrow>
          <SectionTitle>REAL PEOPLE REPORTED REAL LOSSES</SectionTitle>
          <Lede className="mt-6">
            Quoted as written, from public posts. These are allegations — consistent with each other
            and with the security verdicts, but not matched to on-chain records by this archive.
            <Cite n={9} />
          </Lede>
        </Reveal>

        {/* Reported loss */}
        <Reveal delay={0.06} className="mt-10">
          <div className="grid gap-5 rounded-2xl border border-line bg-elevated p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-8 sm:p-7">
            <div>
              <p className="mono text-[38px] font-semibold leading-none tracking-[-0.03em] text-danger sm:text-[46px]">
                {reportedLossTotal.display}
              </p>
              <p className="mono mt-2.5 text-[9.5px] tracking-[0.14em] text-ink-3">
                {reportedLossTotal.label}
              </p>
            </div>
            <div className="min-w-0 flex-1 border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <div className="mb-2 flex items-center gap-2">
                <LabelBadge label="unverified" compact />
              </div>
              <p className="flex gap-2 text-[13px] leading-relaxed text-ink-3">
                <HelpCircle aria-hidden className="mt-[3px] h-3.5 w-3.5 shrink-0" />
                {reportedLossTotal.tooltip}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {victims.map((v, i) => (
            <TestimonyCard key={v.id} v={v} i={i} />
          ))}
        </div>

      </div>
    </Section>
  )
}
