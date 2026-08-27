'use client'

import {
  AlertTriangle,
  Check,
  CircleAlert,
  Copy,
  FileText,
  Info,
  ShieldAlert,
  ShieldCheck,
  Archive,
  HelpCircle,
} from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { EvidenceLabel, Severity } from '@/lib/types'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

/**
 * Tracks prefers-reduced-motion.
 *
 * Starts false so server and first client render agree, then corrects on mount.
 * Motion here is only ever an enhancement over already-visible content, so a
 * single frame before correction cannot hide anything.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}

/* ------------------------------------------------------------------ *
 * Section scaffolding
 * ------------------------------------------------------------------ */

export function Section({
  id,
  children,
  className,
  tone = 'base',
}: {
  id?: string
  children: ReactNode
  className?: string
  tone?: 'base' | 'surface'
}) {
  return (
    <section
      id={id}
      className={cx(
        'scroll-anchor relative',
        tone === 'surface' && 'bg-surface',
        'py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      {children}
    </section>
  )
}

export function Eyebrow({ children, tone = 'danger' }: { children: ReactNode; tone?: 'danger' | 'muted' }) {
  return (
    <p
      className={cx(
        'mono mb-4 text-[11px] font-medium tracking-[0.22em] sm:text-xs',
        tone === 'danger' ? 'text-danger' : 'text-ink-3',
      )}
    >
      {children}
    </p>
  )
}

export function SectionTitle({
  children,
  className,
  as: Tag = 'h2',
}: {
  children: ReactNode
  className?: string
  as?: 'h2' | 'h3'
}) {
  return (
    <Tag
      className={cx(
        'text-[30px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[40px] lg:text-[54px]',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('max-w-2xl text-[15px] leading-relaxed text-ink-2 sm:text-[17px]', className)}>
      {children}
    </p>
  )
}

/* ------------------------------------------------------------------ *
 * Motion
 * ------------------------------------------------------------------ */

/*
 * Scroll reveal, built so content is never invisible because an animation or an
 * observer failed to run.
 *
 * Deliberately NOT IntersectionObserver. An earlier version used it with a
 * watchdog, but IO delivers an initial non-intersecting callback the moment you
 * observe an element — which looks identical to a working observer and disarmed
 * the safety net, while scroll-driven updates never arrived. The result was a
 * page that stayed blank below the fold.
 *
 * Instead one shared, passive scroll listener measures the elements that are
 * still hidden. The registry only ever shrinks, and the listener detaches once
 * it empties, so the cost disappears as the reader moves down the page.
 *
 * Elements already inside the viewport at mount are never hidden at all, so
 * above-the-fold content cannot flash, and server-rendered HTML is fully
 * visible if the bundle never executes.
 */
type RevealEntry = { el: HTMLElement; show: () => void }

const pendingReveals = new Set<RevealEntry>()
let revealListening = false

function checkPendingReveals() {
  if (!pendingReveals.size) return
  const limit = window.innerHeight - 80
  for (const entry of Array.from(pendingReveals)) {
    if (entry.el.getBoundingClientRect().top < limit) {
      pendingReveals.delete(entry)
      entry.show()
    }
  }
  if (!pendingReveals.size) {
    window.removeEventListener('scroll', checkPendingReveals)
    window.removeEventListener('resize', checkPendingReveals)
    revealListening = false
  }
}

function startRevealListener() {
  if (revealListening || typeof window === 'undefined') return
  revealListening = true
  window.addEventListener('scroll', checkPendingReveals, { passive: true })
  window.addEventListener('resize', checkPendingReveals)
}

/**
 * Shared scroll-into-view trigger.
 *
 * `hidden` is only true for elements that were off-screen at mount.
 * `playing` is what callers should use to start a choreography: it is true
 * whenever the element is either already visible or has been revealed.
 */
export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [hidden, setHidden] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    if (el.getBoundingClientRect().top < window.innerHeight - 80) return
    setHidden(true)
  }, [reduced])

  useEffect(() => {
    if (!hidden || revealed) return
    const el = ref.current
    if (!el) return

    const entry: RevealEntry = { el, show: () => setRevealed(true) }
    pendingReveals.add(entry)
    startRevealListener()
    // Catch anything already scrolled into view before this effect ran.
    checkPendingReveals()

    return () => {
      pendingReveals.delete(entry)
    }
  }, [hidden, revealed])

  return { ref, hidden, revealed, playing: !hidden || revealed }
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const { ref, hidden, revealed } = useRevealOnce<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cx('min-w-0', hidden && 'reveal', revealed && 'is-revealed', className)}
      style={
        hidden
          ? ({ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Evidence labelling
 *
 * Status is never carried by colour alone — every badge pairs an icon and a
 * text label with its colour so it survives colour-blindness and greyscale.
 * ------------------------------------------------------------------ */

const LABEL_META: Record<
  EvidenceLabel,
  { text: string; className: string; Icon: typeof Info; title: string }
> = {
  verified: {
    text: 'VERIFIED FACT',
    className: 'text-verified border-verified/30 bg-verified/[0.07]',
    Icon: ShieldCheck,
    title: 'A primary record you can check yourself — registry data, on-chain data, or an official statement.',
  },
  security: {
    text: 'SECURITY VERDICT',
    className: 'text-danger border-danger/30 bg-danger/[0.07]',
    Icon: ShieldAlert,
    title: 'A verdict issued by a third-party threat-intelligence provider.',
  },
  claim: {
    text: 'PLATFORM CLAIM',
    className: 'text-warn border-warn/30 bg-warn/[0.07]',
    Icon: CircleAlert,
    title: 'An unverified marketing statement made by Blocklender itself.',
  },
  victim: {
    text: 'VICTIM REPORT',
    className: 'text-danger-2 border-danger-2/30 bg-danger-2/[0.07]',
    Icon: AlertTriangle,
    title: 'A first-person allegation from a public report. Not independently confirmed.',
  },
  analysis: {
    text: 'ANALYSIS',
    className: 'text-info border-info/30 bg-info/[0.07]',
    Icon: Info,
    title: 'Our reasoning over the underlying records. Not a primary fact.',
  },
  unverified: {
    text: 'UNVERIFIED',
    className: 'text-ink-3 border-line-strong bg-white/[0.03]',
    Icon: HelpCircle,
    title: 'Asserted somewhere, but this archive could not confirm it.',
  },
  archived: {
    text: 'ARCHIVED',
    className: 'text-ink-2 border-line-strong bg-white/[0.03]',
    Icon: Archive,
    title: 'Preserved from a source that may no longer be reachable.',
  },
}

export function LabelBadge({
  label,
  className,
  compact = false,
}: {
  label: EvidenceLabel
  className?: string
  compact?: boolean
}) {
  const meta = LABEL_META[label]
  const { Icon } = meta
  return (
    <span
      title={meta.title}
      className={cx(
        'mono inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-[3px] font-medium tracking-[0.1em]',
        compact ? 'text-[9px]' : 'text-[10px]',
        meta.className,
        className,
      )}
    >
      <Icon aria-hidden className={compact ? 'h-2.5 w-2.5' : 'h-3 w-3'} />
      {meta.text}
    </span>
  )
}

const SEVERITY_META: Record<Severity, { className: string; dot: string }> = {
  critical: { className: 'text-danger border-danger/35 bg-danger/[0.08]', dot: 'bg-danger' },
  high: { className: 'text-danger-2 border-danger-2/30 bg-danger-2/[0.07]', dot: 'bg-danger-2' },
  documented: { className: 'text-ink-2 border-line-strong bg-white/[0.03]', dot: 'bg-ink-2' },
  community: { className: 'text-ink-3 border-line bg-white/[0.02]', dot: 'bg-ink-3' },
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  const meta = SEVERITY_META[severity]
  return (
    <span
      className={cx(
        'mono inline-flex shrink-0 items-center gap-1.5 rounded border px-2 py-[3px] text-[10px] font-medium tracking-[0.12em]',
        meta.className,
      )}
    >
      <span aria-hidden className={cx('h-1.5 w-1.5 rounded-full', meta.dot)} />
      {severity.toUpperCase()}
    </span>
  )
}

export function Caveat({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2.5 flex gap-2 rounded-md border border-line bg-white/[0.02] px-3 py-1.5 text-[12px] leading-relaxed text-ink-3">
      <Info aria-hidden className="mt-[3px] h-3.5 w-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  )
}

/* ------------------------------------------------------------------ *
 * Copy affordance
 * ------------------------------------------------------------------ */

export function CopyChip({
  value,
  className,
  tone = 'default',
  children,
}: {
  value: string
  className?: string
  tone?: 'default' | 'danger' | 'muted'
  children?: ReactNode
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  async function copy() {
    let ok = false
    try {
      await navigator.clipboard.writeText(value)
      ok = true
    } catch {
      /*
       * The async Clipboard API is unavailable in insecure contexts and can be
       * refused by permission policy. Fall back to a selection-based copy so
       * the affordance still works rather than failing silently.
       */
      try {
        const ta = document.createElement('textarea')
        ta.value = value
        ta.setAttribute('readonly', '')
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        ok = false
      }
    }
    if (!ok) return
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `Copied ${value}` : `Copy ${value}`}
      className={cx(
        'mono group inline-flex max-w-full items-center gap-2 rounded-md border px-2.5 py-1 text-left transition-colors',
        tone === 'danger'
          ? 'border-danger/30 bg-danger/[0.07] text-danger hover:border-danger/55'
          : tone === 'muted'
            ? 'border-line bg-white/[0.02] text-ink-3 hover:border-line-strong hover:text-ink-2'
            : 'border-line bg-white/[0.02] text-ink hover:border-line-strong',
        className,
      )}
    >
      <span className="truncate">{children ?? value}</span>
      {copied ? (
        <Check aria-hidden className="h-3.5 w-3.5 shrink-0 text-verified" />
      ) : (
        <Copy aria-hidden className="h-3.5 w-3.5 shrink-0 opacity-45 transition-opacity group-hover:opacity-90" />
      )}
      <span className="sr-only" role="status">
        {copied ? `Copied ${value}` : ''}
      </span>
    </button>
  )
}

/* ------------------------------------------------------------------ *
 * Citations
 * ------------------------------------------------------------------ */

export function Cite({ n }: { n: number | number[] }) {
  const list = Array.isArray(n) ? n : [n]
  return (
    <>
      {list.map((num) => (
        <a
          key={num}
          href={`#source-${num}`}
          aria-label={`Jump to source ${num}`}
          className="mono relative -top-[3px] ml-1 inline-flex items-center rounded-[3px] border border-danger/25 bg-danger/[0.08] px-1 text-[9.5px] font-medium text-danger transition-colors hover:border-danger/60 hover:bg-danger/15"
        >
          {String(num).padStart(2, '0')}
        </a>
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ *
 * Shared card shell
 * ------------------------------------------------------------------ */

export function Card({
  children,
  className,
  critical = false,
  interactive = true,
}: {
  children: ReactNode
  className?: string
  critical?: boolean
  interactive?: boolean
}) {
  return (
    <div
      className={cx(
        'rounded-xl border border-line bg-elevated',
        interactive &&
          'transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-[3px] hover:border-line-strong',
        interactive && critical && 'hover:border-danger/40 hover:shadow-[0_18px_50px_-28px_rgba(255,53,53,0.55)]',
        interactive && !critical && 'hover:shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)]',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function StatusDot({ tone = 'danger' }: { tone?: 'danger' | 'verified' | 'muted' }) {
  const color = tone === 'danger' ? 'bg-danger' : tone === 'verified' ? 'bg-verified' : 'bg-ink-3'
  return (
    <span aria-hidden className="relative inline-flex h-2 w-2 shrink-0">
      <span className={cx('ping-ring absolute inset-0 rounded-full', color)} />
      <span className={cx('pulse-dot relative inline-flex h-2 w-2 rounded-full', color)} />
    </span>
  )
}

export function DocIcon() {
  return <FileText aria-hidden className="h-4 w-4" />
}
