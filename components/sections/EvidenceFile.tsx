'use client'

import { ChevronDown, FileWarning, Filter } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Caveat,
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  SeverityBadge,
  cx,
} from '@/components/ui/Primitives'
import { SafeLink } from '@/components/ui/SafeLink'
import { evidence, evidenceFilters } from '@/lib/data/evidence'

const CATEGORY_LABEL: Record<string, string> = {
  security: 'THREAT INTELLIGENCE',
  domain: 'DOMAIN',
  social: 'SOCIAL',
  victim: 'VICTIM TESTIMONY',
  blockchain: 'BLOCKCHAIN',
  archive: 'ARCHIVE',
  media: 'MEDIA / PROMOTION',
}

/**
 * How many records show before the reader asks for more.
 * Nothing is removed — the full file is one click away, and any active filter
 * always shows its complete set.
 */
const PREVIEW_COUNT = 6

export function EvidenceFile() {
  const [filter, setFilter] = useState<string>('all')
  const [expanded, setExpanded] = useState(false)

  const rows = useMemo(() => {
    if (filter === 'all') return evidence
    if (filter === 'critical') return evidence.filter((e) => e.severity === 'critical')
    return evidence.filter((e) => e.category === filter)
  }, [filter])

  const collapsed = filter === 'all' && !expanded
  const visible = collapsed ? rows.slice(0, PREVIEW_COUNT) : rows
  const hiddenCount = rows.length - visible.length

  return (
    <Section id="evidence">
      <div className="shell">
        <Reveal>
          <Eyebrow>DOCUMENTED PROOF</Eyebrow>
          <SectionTitle>THE EVIDENCE FILE</SectionTitle>
          <Lede className="mt-6">
            Every record carries an evidence ID, a category, the kind of evidence it is, and a link
            to its source where one exists. Where this archive could not confirm something itself,
            the record says so on its face.
          </Lede>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.06} className="mt-10">
          <div className="flex items-center gap-3">
            <Filter aria-hidden className="hidden h-3.5 w-3.5 shrink-0 text-ink-3 sm:block" />
            <div
              role="group"
              aria-label="Filter evidence by category"
              className="hide-scrollbar bleed flex gap-2 overflow-x-auto sm:flex-wrap"
            >
              {evidenceFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id)
                    setExpanded(false)
                  }}
                  aria-pressed={filter === f.id}
                  className={cx(
                    'mono shrink-0 rounded-full border px-3.5 py-1.5 text-[10px] font-medium tracking-[0.12em] transition-colors',
                    filter === f.id
                      ? 'border-danger/45 bg-danger/[0.12] text-danger'
                      : 'border-line bg-elevated text-ink-3 hover:border-line-strong hover:text-ink-2',
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <p className="mono mt-4 text-[10px] tracking-[0.12em] text-ink-3" role="status">
            SHOWING {visible.length} OF {evidence.length} RECORDS
          </p>
        </Reveal>

        {/*
          Keyed on the active filter so the whole list remounts and the DOM
          always matches the data. An exit-animated list left filtered-out
          records mounted, which meant assistive tech still announced them.
        */}
        <div key={filter} className="anim-overlay-in mt-6 space-y-2">
          {visible.map((e) => (
              <article
                key={e.id}
                className={cx(
                  'group rounded-xl border bg-elevated p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-[3px] sm:p-6',
                  e.severity === 'critical'
                    ? 'border-danger/20 hover:border-danger/40 hover:shadow-[0_18px_50px_-30px_rgba(255,53,53,0.6)]'
                    : 'border-line hover:border-line-strong',
                )}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="mono text-[10px] tracking-[0.14em] text-danger/80">{e.id}</span>
                  <SeverityBadge severity={e.severity} />
                  <LabelBadge label={e.label} compact />
                  <span className="mono ml-auto text-[9px] tracking-[0.12em] text-ink-3">
                    {CATEGORY_LABEL[e.category]}
                  </span>
                </div>

                <h3 className="mt-3 text-[15px] font-medium leading-snug tracking-[-0.015em] sm:text-[16px]">
                  {e.title}
                </h3>
                <p className="mt-2 max-w-4xl text-[13.5px] leading-relaxed text-ink-2">
                  {e.summary}
                </p>

                {e.caveat && <Caveat>{e.caveat}</Caveat>}

                <div className="mono mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[9.5px] tracking-[0.1em] text-ink-3">
                  <span>SOURCE · {e.source.toUpperCase()}</span>
                  {e.capturedAt && <span>CAPTURED · {e.capturedAt}</span>}
                  {e.sourceUrl && (
                    <SafeLink
                      href={e.sourceUrl}
                      className="ml-auto text-[10px] tracking-[0.12em] text-ink-2 transition-colors hover:text-danger"
                    >
                      VIEW SOURCE
                    </SafeLink>
                  )}
                </div>
              </article>
          ))}
        </div>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mono mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-elevated px-5 py-4 text-[11px] font-medium tracking-[0.12em] text-ink-2 transition-[transform,border-color,color] duration-300 hover:-translate-y-[2px] hover:border-danger/35 hover:text-ink"
          >
            SHOW ALL {evidence.length} RECORDS
            <ChevronDown aria-hidden className="h-3.5 w-3.5" />
          </button>
        )}

        {rows.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-line bg-white/[0.012] px-6 py-12 text-center">
            <FileWarning aria-hidden className="mx-auto h-5 w-5 text-ink-3" />
            <p className="mono mt-3 text-[11px] tracking-[0.12em] text-ink-3">
              NO RECORDS IN THIS CATEGORY
            </p>
          </div>
        )}
      </div>
    </Section>
  )
}
