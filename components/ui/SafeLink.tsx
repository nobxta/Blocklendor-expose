'use client'

import { ArrowUpRight, ShieldAlert, X } from 'lucide-react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { cx } from './Primitives'

/**
 * Domains we refuse to hand a visitor without an interstitial.
 * Matching is on hostname suffix so subdomains are covered too.
 */
const GUARDED = ['blocklender.io', 'blocklender.app']

export function isGuarded(url: string) {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return GUARDED.some((d) => host === d || host.endsWith(`.${d}`))
  } catch {
    return false
  }
}

const Ctx = createContext<{ request: (url: string) => void }>({ request: () => {} })

export function useSafeLink() {
  return useContext(Ctx)
}

export function SafeLinkProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<string | null>(null)

  const request = useCallback((url: string) => setPending(url), [])
  const value = useMemo(() => ({ request }), [request])

  useEffect(() => {
    if (!pending) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPending(null)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [pending])

  return (
    <Ctx.Provider value={value}>
      {children}
      {pending && (
          <div className="anim-overlay-in fixed inset-0 z-[120] flex items-end justify-center p-4 sm:items-center">
            <div
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              onClick={() => setPending(null)}
              aria-hidden
            />
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="safelink-title"
              aria-describedby="safelink-desc"
              className="anim-dialog-in relative w-full max-w-lg overflow-hidden rounded-2xl border border-danger/30 bg-elevated shadow-[0_40px_120px_-40px_rgba(255,53,53,0.5)]"
            >
              <div className="flex items-start gap-4 border-b border-line px-5 py-5 sm:px-6">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-danger/35 bg-danger/10">
                  <ShieldAlert aria-hidden className="h-5 w-5 text-danger" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2
                    id="safelink-title"
                    className="text-[17px] font-semibold leading-snug tracking-[-0.01em]"
                  >
                    You are about to open the website being documented
                  </h2>
                  <p className="mono mt-1.5 truncate text-[12px] text-danger">{pending}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPending(null)}
                  aria-label="Cancel and stay on this page"
                  className="-mr-1 -mt-1 rounded-md p-1.5 text-ink-3 transition-colors hover:bg-white/5 hover:text-ink"
                >
                  <X aria-hidden className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="px-5 py-5 sm:px-6">
                <p id="safelink-desc" className="text-[14.5px] leading-relaxed text-ink-2">
                  Do not connect a wallet, enter credentials, install software or transfer
                  cryptocurrency on this site. Independent security services have classified the
                  original Blocklender domain as a crypto drainer.
                </p>
                <ul className="mono mt-4 space-y-1.5 text-[11.5px] tracking-wide text-ink-3">
                  <li>· Opens in a new tab with no referrer</li>
                  <li>· Nothing from that site is loaded into this page</li>
                  <li>· Prefer the archived captures and source reports on this page</li>
                </ul>
              </div>

              <div className="flex flex-col-reverse gap-2.5 border-t border-line px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                <button
                  type="button"
                  onClick={() => setPending(null)}
                  className="mono rounded-lg border border-line-strong px-4 py-2.5 text-[12px] font-medium tracking-[0.1em] text-ink transition-colors hover:bg-white/5"
                >
                  CANCEL
                </button>
                <a
                  href={pending}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  onClick={() => setPending(null)}
                  className="mono inline-flex items-center justify-center gap-2 rounded-lg border border-danger/40 bg-danger/12 px-4 py-2.5 text-[12px] font-medium tracking-[0.1em] text-danger transition-colors hover:bg-danger/20"
                >
                  OPEN EXTERNAL SITE
                  <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
    </Ctx.Provider>
  )
}

/**
 * External link that routes guarded domains through the interstitial and
 * lets trusted evidence sources open directly.
 */
export function SafeLink({
  href,
  children,
  className,
  showIcon = true,
}: {
  href: string
  children: ReactNode
  className?: string
  showIcon?: boolean
}) {
  const { request } = useSafeLink()
  const guarded = isGuarded(href)

  if (guarded) {
    return (
      <button
        type="button"
        onClick={() => request(href)}
        className={cx('inline-flex items-center gap-1.5 text-left', className)}
      >
        {children}
        {showIcon && <ShieldAlert aria-hidden className="h-3.5 w-3.5 shrink-0 text-danger" />}
      </button>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx('inline-flex items-center gap-1.5', className)}
    >
      {children}
      {showIcon && <ArrowUpRight aria-hidden className="h-3.5 w-3.5 shrink-0 opacity-60" />}
    </a>
  )
}
