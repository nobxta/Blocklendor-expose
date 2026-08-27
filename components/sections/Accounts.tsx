'use client'

import { Quote } from 'lucide-react'
import {
  Cite,
  Eyebrow,
  LabelBadge,
  Lede,
  Reveal,
  Section,
  SectionTitle,
  StatusDot,
  cx,
} from '@/components/ui/Primitives'
import { SafeLink } from '@/components/ui/SafeLink'
import { accounts } from '@/lib/data/accounts'
import type { AccountStatus } from '@/lib/types'

const STATUS_STYLE: Record<AccountStatus, string> = {
  ACTIVE: 'text-danger border-danger/35 bg-danger/[0.08]',
  'STATUS REQUIRES RECHECK': 'text-warn border-warn/30 bg-warn/[0.06]',
  REMOVED: 'text-verified-dim border-verified/25 bg-verified/[0.05]',
  SUSPENDED: 'text-verified-dim border-verified/25 bg-verified/[0.05]',
  'USERNAME CHANGED': 'text-info border-info/25 bg-info/[0.05]',
  HISTORICAL: 'text-ink-3 border-line-strong bg-white/[0.03]',
  'STATUS UNKNOWN': 'text-ink-3 border-line-strong bg-white/[0.03]',
}

export function Accounts() {
  return (
    <Section id="fake-accounts" tone="surface">
      <div className="shell">
        <Reveal>
          <Eyebrow>IDENTITY ABUSE</Eyebrow>
          <SectionTitle>FAKE ACCOUNTS BUILT THE TRUST</SectionTitle>
          <Lede className="mt-6">
            The platform did not persuade people on its own merits. Accounts wearing the identities
            of Ripple&rsquo;s most recognisable figures did that work, and the lending link followed.
            <Cite n={[7, 8]} />
          </Lede>
        </Reveal>

        {/* Schwartz statement */}
        <Reveal delay={0.06} className="mt-10">
          <figure className="relative overflow-hidden rounded-2xl border border-verified/20 bg-verified/[0.03] p-6 sm:p-8">
            <Quote aria-hidden className="absolute right-5 top-5 h-8 w-8 text-verified/10" />
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <LabelBadge label="verified" compact />
              <span className="mono text-[9.5px] tracking-[0.14em] text-ink-3">
                DAVID SCHWARTZ · RIPPLE · ON X
              </span>
            </div>
            <blockquote className="max-w-3xl text-[16px] leading-relaxed text-ink sm:text-[19px]">
              &ldquo;Anyone claiming to be me on Instagram, Telegram, or almost anywhere else is
              likely a scammer.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-[13px] leading-relaxed text-ink-3">
              Posted amid what he described as a sharp escalation in scams targeting XRPL users.
              This is a general impersonation warning — it does not name Blocklender.
              <Cite n={7} />
            </figcaption>
          </figure>
        </Reveal>

        {/* Account records */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {accounts.map((a, i) => (
            <Reveal key={a.handle} delay={Math.min(i * 0.06, 0.24)} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-line bg-elevated p-5 transition-[transform,border-color] duration-300 hover:-translate-y-[3px] hover:border-danger/25 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="mono truncate text-[14px] font-medium text-ink sm:text-[15px]">
                      {a.handle}
                    </p>
                    <p className="mono mt-1 text-[9.5px] tracking-[0.12em] text-ink-3">
                      {a.platform.toUpperCase()}
                    </p>
                  </div>
                  <span
                    className={cx(
                      'mono inline-flex shrink-0 items-center gap-1.5 rounded border px-2 py-[3px] text-[9px] font-medium tracking-[0.1em]',
                      STATUS_STYLE[a.status],
                    )}
                  >
                    {a.status === 'ACTIVE' && <StatusDot />}
                    {a.status}
                  </span>
                </div>

                <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[13px]">
                  <div className="flex gap-3">
                    <dt className="mono w-[92px] shrink-0 text-[9.5px] tracking-[0.1em] text-ink-3">
                      IMPERSONATES
                    </dt>
                    <dd className="min-w-0 flex-1 text-ink-2">{a.claimedIdentity}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="mono w-[92px] shrink-0 text-[9.5px] tracking-[0.1em] text-ink-3">
                      DISPLAYED AS
                    </dt>
                    <dd className="min-w-0 flex-1 text-ink-2">{a.displayedIdentity}</dd>
                  </div>
                  {a.promotedDomain && (
                    <div className="flex gap-3">
                      <dt className="mono w-[92px] shrink-0 text-[9.5px] tracking-[0.1em] text-ink-3">
                        PROMOTED
                      </dt>
                      <dd className="mono min-w-0 flex-1 text-danger">{a.promotedDomain}</dd>
                    </div>
                  )}
                  {a.capturedAt && (
                    <div className="flex gap-3">
                      <dt className="mono w-[92px] shrink-0 text-[9.5px] tracking-[0.1em] text-ink-3">
                        CAPTURED
                      </dt>
                      <dd className="mono min-w-0 flex-1 text-ink-3">{a.capturedAt}</dd>
                    </div>
                  )}
                </dl>

                <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-ink-2">
                  {a.explanation}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                  <LabelBadge label={a.label} compact />
                  <p className="min-w-0 flex-1 text-[11.5px] leading-relaxed text-ink-3">
                    {a.statusNote}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <p className="mt-5 text-[13px] leading-relaxed text-ink-3">
            No account here is called fake because its username looks suspicious. Each entry rests
            on reported captures, and where a status has not been re-checked recently it says so
            rather than presenting a months-old observation as current.
          </p>
        </Reveal>

      </div>
    </Section>
  )
}
