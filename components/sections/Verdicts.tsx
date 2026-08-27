'use client'

import { CheckCircle2, HelpCircle } from 'lucide-react'
import {
  Card,
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  cx,
} from '@/components/ui/Primitives'
import { SafeLink } from '@/components/ui/SafeLink'
import { verdicts } from '@/lib/data/verdicts'

const TONE = {
  critical: { text: 'text-danger', border: 'border-danger/35', bg: 'bg-danger/[0.07]', bar: 'bg-danger' },
  high: { text: 'text-danger-2', border: 'border-danger-2/30', bg: 'bg-danger-2/[0.06]', bar: 'bg-danger-2' },
  warning: { text: 'text-warn', border: 'border-warn/30', bg: 'bg-warn/[0.06]', bar: 'bg-warn' },
} as const

export function Verdicts() {
  return (
    <Section id="proof">
      <div className="shell">
        <Reveal>
          <Eyebrow>THE PROOF</Eyebrow>
          <SectionTitle>
            SECURITY FIRMS CALL IT
            <br />
            <span className="text-danger">A CRYPTO DRAINER.</span>
          </SectionTitle>
          <Lede className="mt-6">
            Not our opinion. These are independent threat-intelligence services, and every card
            links straight to its source so you can read the verdict yourself.
          </Lede>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {verdicts.map((v, i) => {
            const tone = TONE[v.tone]
            return (
              <Reveal key={v.id} delay={Math.min(i * 0.07, 0.28)} className="h-full">
                <Card critical={v.tone === 'critical'} className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-medium tracking-[-0.01em]">{v.provider}</h3>
                    <span
                      className={cx(
                        'mono shrink-0 rounded border px-2 py-[3px] text-[9px] font-medium tracking-[0.1em]',
                        tone.text,
                        tone.border,
                        tone.bg,
                      )}
                    >
                      {v.verdict}
                    </span>
                  </div>

                  <p className={cx('mono mt-5 text-[38px] font-semibold leading-none tracking-[-0.03em]', tone.text)}>
                    <span className="tnum">{v.score}</span>
                    <span className="ml-1.5 text-[13px] font-normal tracking-normal text-ink-3">
                      / {v.scoreMax}
                    </span>
                  </p>

                  {/* Risk meter — width encodes risk, not score */}
                  <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={cx('h-full rounded-full', tone.bar)}
                      style={{ width: `${v.meter}%` }}
                      role="img"
                      aria-label={`Risk level ${v.meter} out of 100`}
                    />
                  </div>

                  <p className="mt-5 flex-1 text-[13.5px] leading-relaxed text-ink-2">{v.summary}</p>

                  <ul className="mono mt-4 space-y-1.5 border-t border-line pt-4 text-[10.5px] leading-relaxed text-ink-3">
                    {v.signals.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span aria-hidden className="mt-[6px] h-[3px] w-[3px] shrink-0 rounded-full bg-ink-3" />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 border-t border-line pt-4">
                    <p
                      className={cx(
                        'mono flex items-start gap-1.5 text-[9.5px] leading-relaxed tracking-[0.06em]',
                        v.confirmed ? 'text-verified-dim' : 'text-ink-3',
                      )}
                    >
                      {v.confirmed ? (
                        <CheckCircle2 aria-hidden className="mt-px h-3 w-3 shrink-0" />
                      ) : (
                        <HelpCircle aria-hidden className="mt-px h-3 w-3 shrink-0" />
                      )}
                      {v.asOf.toUpperCase()}
                    </p>
                    {v.priorReading && (
                      <p className="mt-2 text-[11.5px] leading-relaxed text-ink-3">{v.priorReading}</p>
                    )}
                    <SafeLink
                      href={v.sourceUrl}
                      className="mono mt-4 text-[10.5px] tracking-[0.12em] text-ink-2 transition-colors hover:text-ink"
                    >
                      VIEW ORIGINAL SOURCE
                    </SafeLink>
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-line bg-elevated px-5 py-4">
            <LabelBadge label="security" compact />
            <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-ink-3">
              These verdicts were issued against the Blocklender domain that collected the original
              scam reports. The site now running at blocklender.app carries the same name and the
              same offer. Open each source and check the current reading yourself.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
