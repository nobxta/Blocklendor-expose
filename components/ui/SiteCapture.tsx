'use client'

import { Lock } from 'lucide-react'
import Image from 'next/image'
import { cx } from './Primitives'

/**
 * The real capture of blocklender.app, framed as an exhibit.
 *
 * This is a locally stored screenshot. Nothing is loaded from the documented
 * domain — no scripts, no styles, no images, no iframe — so the page cannot be
 * tracked by it and the evidence cannot be altered from their end later.
 */
export const CAPTURE = {
  src: '/evidence/blocklender-app/blocklender-app-home-2026-08-27.png',
  width: 1896,
  height: 913,
  alt:
    'Screenshot of the blocklender.app home page advertising "Earn passive income on your XRP", 12% APR with daily compounding, 14,000+ active lenders, 1.13B XRP total lent, and a mock account dashboard showing earnings.',
  domain: 'blocklender.app',
  captured: '27 AUGUST 2026',
}

export function SiteCapture({
  priority = false,
  stamp = 'WARNING',
  className,
  sizes = '(max-width: 1024px) 100vw, 50vw',
  live = false,
}: {
  priority?: boolean
  stamp?: string | null
  className?: string
  sizes?: string
  /** Interactive exhibit: restores full colour on hover/focus. */
  live?: boolean
}) {
  return (
    <figure
      className={cx(
        'overflow-hidden rounded-xl border border-line bg-elevated shadow-[0_30px_90px_-40px_rgba(0,0,0,0.95)]',
        live && 'capture-live',
        className,
      )}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2.5 border-b border-line bg-raised px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
        </div>
        <div className="mono flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line bg-base px-2.5 py-1.5 text-[11px]">
          <Lock aria-hidden className="h-3 w-3 shrink-0 text-ink-3" />
          <span className="truncate text-ink-2">{CAPTURE.domain}</span>
        </div>
      </div>

      <div className="relative">
        <Image
          src={CAPTURE.src}
          alt={CAPTURE.alt}
          width={CAPTURE.width}
          height={CAPTURE.height}
          priority={priority}
          sizes={sizes}
          className="capture-img h-auto w-full"
        />

        {/*
          Dims and desaturates their bright blue landing page so it reads as an
          exhibit under examination rather than an advert sitting in our page.
          Purely visual — the underlying file is untouched, and any capture
          marked `live` returns to full fidelity on hover.
        */}
        <span aria-hidden className="capture-veil pointer-events-none absolute inset-0" />
        <span aria-hidden className="capture-tint pointer-events-none absolute inset-0" />

        {/* Evidence stamp */}
        {stamp && (
          <span
            aria-hidden
            className="mono pointer-events-none absolute right-3 top-3 rotate-[-4deg] rounded border-2 border-danger/60 bg-base/35 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-danger backdrop-blur-[2px] sm:text-[13px]"
          >
            {stamp}
          </span>
        )}
      </div>
    </figure>
  )
}
