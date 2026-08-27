'use client'

import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { SafeLink } from './SafeLink'
import { cx } from './Primitives'

export interface ViewerItem {
  id: string
  title: string
  capturedAt?: string
  source?: string
  sourceUrl?: string
  note?: string
  /** Real capture, once one is dropped into /public/evidence. */
  image?: string
  /** Labelled reconstruction used while no photographic capture exists. */
  render?: ReactNode
}

export function EvidenceViewer({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: ViewerItem[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const [zoom, setZoom] = useState(1)
  const touchStart = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const open = index !== null
  const item = open ? items[index] : null

  const next = useCallback(() => {
    if (index === null) return
    onIndex((index + 1) % items.length)
  }, [index, items.length, onIndex])

  const prev = useCallback(() => {
    if (index === null) return
    onIndex((index - 1 + items.length) % items.length)
  }, [index, items.length, onIndex])

  useEffect(() => setZoom(1), [index])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, next, prev, onClose])

  if (!open || !item) return null

  return (
    <div
          className="anim-overlay-in fixed inset-0 z-[130] flex flex-col bg-black/93 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Evidence viewer: ${item.title}`}
          onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStart.current === null) return
            const dx = e.changedTouches[0].clientX - touchStart.current
            if (dx > 60) prev()
            if (dx < -60) next()
            touchStart.current = null
          }}
        >
          {/* Header */}
          <div className="flex shrink-0 items-start gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="min-w-0 flex-1">
              <div className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.14em] text-ink-3">
                <span className="text-danger">{item.id}</span>
                {item.capturedAt && <span>CAPTURED {item.capturedAt}</span>}
                {item.source && <span className="truncate">SOURCE · {item.source}</span>}
                <span>
                  {(index ?? 0) + 1} / {items.length}
                </span>
              </div>
              <h2 className="mt-1 truncate text-[14px] font-medium text-ink sm:text-[15px]">
                {item.title}
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {item.image && (
                <>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                    aria-label="Zoom out"
                    disabled={zoom <= 1}
                    className="rounded-md p-2 text-ink-2 transition-colors hover:bg-white/8 hover:text-ink disabled:opacity-30"
                  >
                    <Minus aria-hidden className="h-4 w-4" />
                  </button>
                  <span className="mono w-11 text-center text-[11px] text-ink-3">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(3, +(z + 0.25).toFixed(2)))}
                    aria-label="Zoom in"
                    disabled={zoom >= 3}
                    className="rounded-md p-2 text-ink-2 transition-colors hover:bg-white/8 hover:text-ink disabled:opacity-30"
                  >
                    <Plus aria-hidden className="h-4 w-4" />
                  </button>
                </>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close evidence viewer"
                className="ml-1 rounded-md p-2 text-ink-2 transition-colors hover:bg-white/8 hover:text-ink"
              >
                <X aria-hidden className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
            {items.length > 1 && (
              <button
                type="button"
                onClick={prev}
                aria-label="Previous evidence item"
                className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/12 bg-black/70 p-2.5 text-ink-2 transition-colors hover:border-white/30 hover:text-ink sm:block"
              >
                <ChevronLeft aria-hidden className="h-5 w-5" />
              </button>
            )}

            <div
              className="max-w-full origin-center transition-transform duration-200"
              style={{ transform: `scale(${zoom})` }}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1400}
                  height={900}
                  className="h-auto max-h-[70vh] w-auto max-w-full rounded-lg border border-white/10 object-contain"
                  sizes="90vw"
                />
              ) : (
                item.render
              )}
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={next}
                aria-label="Next evidence item"
                className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/12 bg-black/70 p-2.5 text-ink-2 transition-colors hover:border-white/30 hover:text-ink sm:block"
              >
                <ChevronRight aria-hidden className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="shrink-0 border-t border-white/10 px-4 py-3 sm:px-6">
            {item.note && (
              <p className="mb-2 max-w-3xl text-[12.5px] leading-relaxed text-ink-3">{item.note}</p>
            )}
            <div className="flex items-center justify-between gap-3">
              <div className="flex gap-1.5">
                {items.map((it, i) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => onIndex(i)}
                    aria-label={`Show evidence ${i + 1}: ${it.title}`}
                    aria-current={i === index}
                    className={cx(
                      'h-1.5 rounded-full transition-all',
                      i === index ? 'w-6 bg-danger' : 'w-1.5 bg-white/25 hover:bg-white/50',
                    )}
                  />
                ))}
              </div>
              {item.sourceUrl && (
                <SafeLink
                  href={item.sourceUrl}
                  className="mono shrink-0 text-[11px] tracking-[0.1em] text-ink-2 transition-colors hover:text-ink"
                >
                  OPEN SOURCE
                </SafeLink>
              )}
            </div>
            <p className="mono mt-2 text-[10px] tracking-[0.12em] text-ink-3 sm:hidden">
              SWIPE TO NAVIGATE
            </p>
          </div>
    </div>
  )
}
