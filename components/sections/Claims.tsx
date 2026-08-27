'use client'

import { Eyebrow, Lede, Reveal, Section, SectionTitle } from '@/components/ui/Primitives'
import { redFlags } from '@/lib/data/method'

/**
 * The pattern at a glance.
 *
 * The claim-by-claim verification table that used to sit here was cut: the
 * live-site section already sets every published number against what it is
 * actually worth, and repeating it twice only made the page longer.
 */
export function RedFlags() {
  return (
    <Section tone="surface">
      <div className="shell">
        <Reveal>
          <Eyebrow>RISK SIGNALS</Eyebrow>
          <SectionTitle>THE RED FLAGS</SectionTitle>
          <Lede className="mt-6">
            A platform asking for irreversible transfers while making itself impossible to check.
          </Lede>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {redFlags.map((f, i) => (
            <Reveal key={f.n} delay={Math.min(i * 0.04, 0.24)} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-line bg-elevated p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-[3px] hover:border-danger/35 hover:shadow-[0_18px_50px_-30px_rgba(255,53,53,0.55)]">
                <span className="mono text-[11px] tracking-[0.14em] text-danger/60">{f.n}</span>
                <h3 className="mt-3 text-[14.5px] font-medium leading-snug tracking-[-0.01em]">
                  {f.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink-3">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
