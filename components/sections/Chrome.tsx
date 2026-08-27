'use client'

import { AlertTriangle, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cx, StatusDot } from '@/components/ui/Primitives'
import { scamDomains } from '@/lib/data/site'

export const NAV = [
  { id: 'top', label: 'EXPOSED' },
  { id: 'their-site', label: 'Their Site' },
  { id: 'proof', label: 'Proof' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'fake-accounts', label: 'Fake Accounts' },
  { id: 'victims', label: 'Victims' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'faq', label: 'FAQ' },
  { id: 'stay-safe', label: 'Stay Safe' },
]

export function WarningBar() {
  return (
    <div className="relative z-[60] border-b border-danger/20 bg-danger/[0.07]">
      <div className="shell flex min-h-9 items-center justify-center gap-2 py-1.5 sm:gap-2.5">
        <StatusDot />
        <p className="mono text-center text-[9.5px] font-medium leading-tight tracking-[0.1em] text-danger sm:text-[11px] sm:tracking-[0.13em]">
          <AlertTriangle aria-hidden className="mr-1.5 inline h-3 w-3 align-[-2px]" />
          <span className="hidden sm:inline">ACTIVE CONSUMER WARNING · </span>
          {scamDomains.current.domain.toUpperCase()} IS CURRENTLY ONLINE
        </p>
      </div>
    </div>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const closeRef = useRef<HTMLButtonElement>(null)

  /*
   * Navbar background + scroll spy, driven from one scroll handler.
   *
   * The spy deliberately does not use IntersectionObserver ratios: sections
   * here vary hugely in height, so "largest visible ratio" picks the short
   * section over the tall one the reader is actually inside. Marking the last
   * section whose top has crossed the header line is deterministic and matches
   * what the reader sees. Browsers already coalesce scroll events to one per
   * frame, so eight rect reads per event needs no further throttling.
   */
  useEffect(() => {
    const measure = () => {
      setScrolled(window.scrollY > 40)

      /*
       * Pick the section whose top is nearest the header line without having
       * passed below it. Chosen by measured position rather than by array
       * order, because the nav is ordered for the reader while the sections
       * are ordered for the narrative — the two do not match.
       */
      const line = 110 // just below the sticky navbar at every breakpoint
      let current = NAV[0].id
      let best = -Infinity
      for (const item of NAV) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= line && top > best) {
          best = top
          current = item.id
        }
      }

      // Once the page is scrolled to the very bottom the final section may
      // never cross the line; treat the end of the document as reaching it.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) current = NAV[NAV.length - 1].id

      setActive(current)
    }

    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])

  /*
   * Sheet behaviour: lock the page behind it, close on Escape, move focus in on
   * open and hand it back to the trigger on close. Without the focus handoff a
   * keyboard user is dropped at the top of the document every time they close.
   */
  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [open])

  return (
    <>
      <header
        className={cx(
          'sticky top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300',
          scrolled
            ? 'border-b border-line bg-[rgba(5,5,5,0.82)] shadow-[0_10px_40px_-24px_rgba(0,0,0,1)] backdrop-blur-[18px]'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav
          aria-label="Section navigation"
          className="shell flex h-[60px] items-center justify-between gap-4 lg:h-[72px]"
        >
          <a href="#top" className="group flex shrink-0 items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink lg:text-base">
              EXPOSED<span className="text-danger">.</span>
            </span>
            <span className="mono hidden text-[9px] tracking-[0.18em] text-ink-3 sm:inline">
              BLOCKLENDER
            </span>
          </a>

          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV.slice(1).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={cx(
                  'relative rounded-md px-2 py-1.5 text-[12px] transition-colors xl:px-2.5 xl:text-[12.5px]',
                  active === item.id ? 'text-ink' : 'text-ink-3 hover:text-ink-2',
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cx(
                    'absolute inset-x-2 -bottom-0.5 h-px origin-left bg-danger transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] xl:inset-x-2.5',
                    active === item.id ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#proof"
              className="mono hidden rounded-lg border border-danger/40 bg-danger/[0.08] px-3.5 py-2 text-[11px] font-medium tracking-[0.1em] text-danger transition-colors hover:bg-danger/[0.16] sm:inline-flex lg:hidden xl:inline-flex"
            >
              SEE THE PROOF
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              className="rounded-lg border border-line p-2 text-ink-2 transition-colors hover:border-line-strong hover:text-ink lg:hidden"
            >
              <Menu aria-hidden className="h-4.5 w-4.5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      {open && (
          <div className="anim-overlay-in fixed inset-0 z-[110] lg:hidden">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              className="anim-sheet-in absolute right-0 top-0 flex h-full w-[min(320px,86vw)] flex-col border-l border-line bg-surface"
            >
              <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-line px-5">
                <span className="mono text-[10px] tracking-[0.18em] text-ink-3">NAVIGATE</span>
                <button
                  type="button"
                  ref={closeRef}
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-md p-1.5 text-ink-2 transition-colors hover:bg-white/5 hover:text-ink"
                >
                  <X aria-hidden className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-3">
                {NAV.map((item, i) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cx(
                      'flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] transition-colors',
                      active === item.id
                        ? 'bg-danger/[0.08] text-ink'
                        : 'text-ink-2 hover:bg-white/[0.03] hover:text-ink',
                    )}
                  >
                    <span className="mono w-5 text-[10px] text-ink-3">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="shrink-0 border-t border-line p-4">
                <a
                  href="#proof"
                  onClick={() => setOpen(false)}
                  className="mono block rounded-lg border border-danger/40 bg-danger/[0.1] py-3 text-center text-[12px] font-medium tracking-[0.1em] text-danger"
                >
                  SEE THE PROOF
                </a>
              </div>
            </div>
          </div>
        )}
    </>
  )
}
