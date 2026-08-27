import { ChevronDown } from 'lucide-react'
import { Eyebrow, Lede, Reveal, Section, SectionTitle } from '@/components/ui/Primitives'
import { faq } from '@/lib/data/faq'

/**
 * Search-intent FAQ.
 *
 * Native <details>/<summary> rather than a JS accordion, deliberately:
 *
 * - Every answer is in the server-rendered HTML, so crawlers index all of it
 *   whether or not the panel is open. Content revealed only after a JS click
 *   is far weaker for indexing.
 * - It works with no JavaScript at all, and ships keyboard support and correct
 *   expand/collapse semantics for screen readers for free.
 * - Collapsed by default keeps the section short on screen while still
 *   carrying twelve full answers in the document.
 *
 * Headings are real <h3>s inside the summary so the question hierarchy is
 * machine-readable and matches the FAQPage structured data in the layout.
 */
export function Faq() {
  return (
    <Section id="faq">
      <div className="shell">
        <Reveal>
          <Eyebrow>COMMON QUESTIONS</Eyebrow>
          <SectionTitle>
            IS BLOCKLENDER A SCAM?
            <br />
            <span className="text-ink-3">THE SHORT ANSWERS.</span>
          </SectionTitle>
          <Lede className="mt-6">
            The questions people ask before they deposit — and after they cannot withdraw.
          </Lede>
        </Reveal>

        <div className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-elevated">
          {faq.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 flex-1 text-[15px] font-medium leading-snug tracking-[-0.01em] sm:text-[16.5px]">
                  {item.q}
                </h3>
                <ChevronDown
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <p className="max-w-4xl text-[14px] leading-relaxed text-ink-2">{item.a}</p>
              </div>
            </details>
          ))}
        </div>

        <Reveal delay={0.06}>
          <p className="mt-5 text-[13px] leading-relaxed text-ink-3">
            Every answer above is drawn from the evidence and sources listed on this page. Where
            something could not be independently confirmed, the answer says so.
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
