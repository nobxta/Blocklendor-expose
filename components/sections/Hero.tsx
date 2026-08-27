'use client'

import { ArrowDown, BookOpen } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Cite, CopyChip, StatusDot, cx, useReducedMotion } from '@/components/ui/Primitives'
import { SiteCapture } from '@/components/ui/SiteCapture'
import { scamDomains } from '@/lib/data/site'

/**
 * Counts up once, then stops.
 *
 * These are security scores, so a stalled animation must never leave a wrong
 * number on screen — showing "0 / 100" for a 100/100 threat score would invert
 * the finding. The server renders the true value, the count-down to zero only
 * happens after JS is confirmed running, and a hard timeout snaps to the real
 * figure if the frame loop never completes.
 */
function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const reduced = useReducedMotion()
  const [v, setV] = useState(to)

  useEffect(() => {
    if (reduced) return

    let raf = 0
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setV(to)
    }

    const dur = 1100
    const start = performance.now()
    setV(0)

    const tick = (now: number) => {
      if (done) return
      const p = Math.min(1, (now - start) / dur)
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p) // easeOutExpo
      setV(to * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)

    // Failsafe against a frame loop that never runs (backgrounded or throttled).
    const guard = window.setTimeout(finish, dur + 600)

    return () => {
      done = true
      cancelAnimationFrame(raf)
      clearTimeout(guard)
    }
  }, [to, reduced])

  return <span className="tnum">{v.toFixed(decimals)}</span>
}

const STATS = [
  {
    value: <CountUp to={100} />,
    suffix: '/ 100',
    label: 'PHISHDESTROY THREAT SCORE',
    sub: 'CLASSIFIED A CRYPTO DRAINER',
    tone: 'critical' as const,
    cite: 1,
  },
  {
    value: <CountUp to={6} />,
    suffix: '/ 100',
    label: 'SCAMADVISER TRUST SCORE',
    sub: 'EXTREMELY LOW TRUST',
    tone: 'high' as const,
    cite: 2,
  },
  {
    value: <span className="tnum">$24,000</span>,
    suffix: 'REPORTED',
    label: 'SINGLE VICTIM LOSS',
    sub: 'ONE OF MANY REPORTS',
    tone: 'high' as const,
    cite: 9,
  },
  {
    value: <span className="tnum">MAR 2026</span>,
    suffix: '',
    label: 'DOMAIN REGISTERED',
    sub: 'ANONYMOUS · WEEKS BEFORE LAUNCH',
    tone: 'muted' as const,
    cite: 5,
  },
]

export function Hero() {
  /*
   * The hero animates via CSS, not JS. This is the screen carrying the actual
   * warning, so it must paint from the style engine rather than wait on
   * requestAnimationFrame — a stalled animation frame here means a blank
   * warning. `rise()` just supplies the stagger delay.
   */
  const rise = (delay: number) =>
    ({ style: { '--rise-delay': `${delay}s` } as React.CSSProperties })

  return (
    <section id="top" className="scroll-anchor relative overflow-hidden">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_20%,transparent_75%)]" />
        <div className="absolute -top-[28rem] left-1/2 h-[52rem] w-[68rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,53,53,0.16),transparent)]" />
        <div className="bg-noise absolute inset-0 opacity-[0.16] mix-blend-overlay" />
      </div>

      <div className="shell relative pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid items-center gap-10 xl:grid-cols-[1.1fr_0.9fr] xl:gap-14">
          {/* ---------------- Copy ---------------- */}
          <div className="hero-copy min-w-0">
            <div
              {...rise(0)}
              className="rise inline-flex items-center gap-2.5 rounded-full border border-danger/30 bg-danger/[0.07] px-3.5 py-1.5"
            >
              <StatusDot />
              <span className="mono text-[10px] font-medium tracking-[0.16em] text-danger sm:text-[11px]">
                ACTIVE SCAM WARNING
              </span>
            </div>

            <h1
              {...rise(0.08)}
              className="hero-title rise mt-6 font-semibold leading-[0.9] tracking-[-0.045em]"
            >
              <span className="text-gradient-ink block">BLOCKLENDER</span>
              <span className="text-gradient-danger block">IS A SCAM.</span>
            </h1>

            <p
              {...rise(0.16)}
              className="hero-kicker rise mt-6 font-semibold leading-[1.06] tracking-[-0.03em] text-danger"
            >
              DON&rsquo;T SEND THEM YOUR XRP.
            </p>

            <p
              {...rise(0.24)}
              className="rise mt-5 max-w-xl text-[15px] leading-relaxed text-ink-2 sm:text-[17px]"
            >
              It promises 12% APR on your XRP. Independent security services classify it as a crypto
              drainer<Cite n={[1, 2, 3]} />. Users report deposits going in and withdrawals never
              coming out<Cite n={9} />. It is live right now at{' '}
              <span className="mono text-danger">{scamDomains.current.domain}</span>.
            </p>

            <div {...rise(0.32)} className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#proof"
                className="mono group inline-flex items-center justify-center gap-2.5 rounded-xl border border-danger/45 bg-danger/[0.12] px-6 py-3.5 text-[12px] font-medium tracking-[0.12em] text-danger transition-all duration-300 hover:-translate-y-[2px] hover:bg-danger/20 hover:shadow-[0_18px_45px_-22px_rgba(255,53,53,0.8)]"
              >
                SEE THE PROOF
                <ArrowDown aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="mono inline-flex items-center justify-center gap-2.5 rounded-xl border border-line-strong px-6 py-3.5 text-[12px] font-medium tracking-[0.12em] text-ink transition-all duration-300 hover:-translate-y-[2px] hover:border-white/25 hover:bg-white/[0.04]"
              >
                <BookOpen aria-hidden className="h-3.5 w-3.5" />
                HOW THE SCAM WORKS
              </a>
            </div>

            <div {...rise(0.4)} className="rise mt-7 flex flex-wrap items-center gap-3">
              <span className="mono text-[10px] tracking-[0.14em] text-ink-3">CURRENTLY ONLINE AT</span>
              <CopyChip value={scamDomains.current.domain} tone="danger" className="text-[13px]" />
            </div>
          </div>

          {/* ---------------- Exhibit ---------------- */}
          <div {...rise(0.46)} className="rise relative min-w-0">
            <div className="mono mb-3 flex items-center gap-2 text-[10px] tracking-[0.14em] text-ink-3">
              <span className="h-px w-6 bg-danger/50" aria-hidden />
              THEIR SITE · CAPTURED 27 AUG 2026
            </div>
            <SiteCapture priority sizes="(max-width: 1279px) 92vw, 560px" />
            <p className="mono mt-3 text-[10px] leading-relaxed tracking-[0.06em] text-ink-3">
              Stored locally. This page loads nothing from their domain.
            </p>
          </div>
        </div>

        {/* ---------------- Stats ---------------- */}
        <div
          {...rise(0.54)}
          className="rise mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4 lg:mt-14"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-elevated px-4 py-5 transition-colors hover:bg-raised sm:px-5 sm:py-6">
              <p
                className={cx(
                  'mono flex flex-wrap items-baseline gap-x-1.5 text-[24px] font-semibold tracking-[-0.02em] sm:text-[30px]',
                  s.tone === 'critical' ? 'text-danger' : s.tone === 'high' ? 'text-danger-2' : 'text-ink',
                )}
              >
                {s.value}
                {s.suffix && (
                  <span className="text-[10px] font-normal tracking-normal text-ink-3">{s.suffix}</span>
                )}
              </p>
              <p className="mono mt-2.5 text-[9.5px] leading-tight tracking-[0.12em] text-ink-2 sm:text-[10px]">
                {s.label}
                <Cite n={s.cite} />
              </p>
              <p className="mono mt-1 text-[8.5px] leading-tight tracking-[0.1em] text-ink-3">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
