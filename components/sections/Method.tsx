'use client'

import { ArrowDown, Wallet } from 'lucide-react'
import {
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  cx,
} from '@/components/ui/Primitives'
import { methodSteps } from '@/lib/data/method'

/** Generic deposit flow. No real addresses, no victim data. */
function DepositFlow() {
  const nodes = [
    { label: 'YOUR WALLET', sub: 'You control it', tone: 'neutral' as const },
    { label: 'BLOCKLENDER', sub: 'They control it', tone: 'warn' as const },
    { label: 'GONE', sub: 'Destination undisclosed', tone: 'danger' as const },
  ]
  return (
    <div className="mt-5 rounded-xl border border-line bg-base/60 p-4">
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
        {nodes.map((n, i) => (
          <div
            key={n.label}
            className="flex flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3"
          >
            <div
              className={cx(
                'flex-1 rounded-lg border px-3 py-3 text-center',
                n.tone === 'danger'
                  ? 'border-danger/30 bg-danger/[0.06]'
                  : n.tone === 'warn'
                    ? 'border-warn/25 bg-warn/[0.05]'
                    : 'border-line bg-elevated',
              )}
            >
              <Wallet
                aria-hidden
                className={cx(
                  'mx-auto mb-2 h-3.5 w-3.5',
                  n.tone === 'danger' ? 'text-danger' : n.tone === 'warn' ? 'text-warn' : 'text-ink-3',
                )}
              />
              <p
                className={cx(
                  'mono text-[9.5px] font-medium tracking-[0.1em]',
                  n.tone === 'danger' ? 'text-danger' : n.tone === 'warn' ? 'text-warn' : 'text-ink-2',
                )}
              >
                {n.label}
              </p>
              <p className="mono mt-1 text-[8.5px] tracking-[0.08em] text-ink-3">{n.sub}</p>
            </div>
            {i < nodes.length - 1 && (
              <ArrowDown aria-hidden className="mx-auto h-3.5 w-3.5 shrink-0 text-ink-3 sm:-rotate-90" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Method() {
  return (
    <Section id="how-it-works" tone="surface">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,34fr)_minmax(0,66fr)] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Eyebrow>THE METHOD</Eyebrow>
              <SectionTitle>HOW THE SCAM WORKS</SectionTitle>
              <Lede className="mt-6">
                Five stages. The pattern is not unique to Blocklender, which is exactly why it is
                worth being able to recognise it.
              </Lede>
            </Reveal>
          </div>

          <ol className="relative space-y-3 border-l border-line pl-6 sm:pl-8 lg:border-l-0 lg:pl-0">
            {methodSteps.map((step, i) => (
              <Reveal key={step.n} delay={Math.min(i * 0.05, 0.2)}>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[31px] top-7 h-2.5 w-2.5 rounded-full bg-danger/70 ring-4 ring-surface sm:-left-[39px] lg:hidden"
                  />
                  <div className="rounded-xl border border-line bg-elevated p-5 transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-danger/25 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="mono text-[24px] font-semibold leading-none tracking-[-0.03em] text-danger/25 sm:text-[28px]">
                        {step.n}
                      </span>
                      <h3 className="mono flex-1 text-[11.5px] font-medium tracking-[0.14em] text-ink sm:text-[12.5px]">
                        {step.title}
                      </h3>
                      <LabelBadge label={step.label} compact />
                    </div>

                    <p className="mt-3.5 text-[14px] leading-relaxed text-ink-2 sm:text-[14.5px]">
                      {step.body}
                    </p>

                    {step.n === '03' && (
                      <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-3 rounded-xl border border-danger/20 bg-danger/[0.04] p-5">
                        <p className="mono text-[38px] font-semibold leading-none tracking-[-0.04em] text-danger sm:text-[46px]">
                          12%
                        </p>
                        <div className="mono space-y-1 text-[9.5px] tracking-[0.12em] text-ink-3">
                          <p className="text-danger">FIXED RETURN</p>
                          <p>DAILY COMPOUNDING</p>
                          <p>WITHDRAW ANYTIME</p>
                        </div>
                      </div>
                    )}

                    {step.n === '04' && <DepositFlow />}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
