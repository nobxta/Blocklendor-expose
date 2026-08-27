# Blocklender Exposed

A single-page consumer-protection archive documenting **Blocklender**, a cryptocurrency
platform advertising a fixed 12% APR on XRP. Independent security services classify it as a
crypto drainer, and users publicly report deposits that go in and withdrawals that never
come out.

The page exists to do one thing: reach somebody **before** they send XRP.

## Editorial rules

The credibility of a page like this rests entirely on being precise about what is proven and
what is not. Two rules are enforced throughout the codebase:

1. **Every claim carries an evidence label.** `VERIFIED FACT`, `SECURITY VERDICT`,
   `VICTIM REPORT`, `PLATFORM CLAIM`, `ANALYSIS`, `UNVERIFIED` and `ARCHIVED` are distinct
   types with distinct colours, icons and text labels — never colour alone.
2. **Nothing is asserted beyond the evidence.** No published record establishes who operates
   either Blocklender domain, so the page documents that the brand, product and figures are
   identical without claiming proven common ownership. Where a source could not be
   re-confirmed, the record says so on its face.

Corrections to the previous version of this investigation are published in the page itself
rather than quietly edited out.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **lucide-react** for icons
- No animation library — all motion is CSS (see below)
- No backend. Fully static, deploys anywhere.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional for local dev
npm run dev
```

Then open <http://localhost:3000>.

```bash
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

## Configuration

See [`.env.example`](.env.example) for the documented template. Every variable is
`NEXT_PUBLIC_*` and therefore public — this project has no secrets.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for `metadataBase`, the canonical tag, Open Graph, robots and the sitemap. Resolves to Vercel's production URL if unset — so on Vercel this is usually optional. **Required on any other host**, where it otherwise falls through to a placeholder domain you do not control. |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Google Search Console verification (optional) |
| `NEXT_PUBLIC_BING_VERIFICATION` | Bing Webmaster Tools verification (optional) |
| `NEXT_PUBLIC_YANDEX_VERIFICATION` | Yandex Webmaster verification (optional) |

## Updating the evidence

All content is data, not JSX. To update the archive you edit files in `lib/data/` — nothing
in `components/` needs to change.

| File | Contents |
| --- | --- |
| `site.ts` | Domains, their online/offline status, last-updated dates |
| `evidence.ts` | The evidence file — every record, category, severity and source |
| `verdicts.ts` | Third-party security scores, and whether each was confirmed first-hand |
| `victims.ts` | Public first-person reports |
| `accounts.ts` | Reported impersonation accounts and their statuses |
| `method.ts` | How the scam works, and the red flags |
| `faq.ts` | Search-intent FAQ — also generates the `FAQPage` structured data |
| `protect.ts` | Checklists and official reporting resources |
| `sources.ts` | Numbered references and the published corrections log |

Account statuses and security scores go stale. Both carry a capture date, and anything not
re-verified is marked `STATUS REQUIRES RECHECK` or flagged as unconfirmed rather than being
presented as current.

## Two implementation notes

**Motion never gates content.** The hero animates via CSS keyframes rather than JavaScript,
because it carries the actual warning and must paint from the style engine instead of waiting
on `requestAnimationFrame`. Scroll reveals use one shared passive scroll listener, not
`IntersectionObserver` — IO fires an initial non-intersecting callback the moment you observe
an element, which looks identical to a working observer while scroll updates never arrive,
leaving the page blank below the fold. Elements already in view at mount are never hidden, and
a `<noscript>` rule un-hides everything if the bundle never runs.

**Nothing loads from the documented domain.** The blocklender.app screenshot is stored locally
in `public/evidence/`. No scripts, styles, images or iframes are fetched from it, so visitors
cannot be tracked by it and the evidence cannot be altered from their end later. Any link to a
documented domain routes through a warning interstitial first.

## Disclaimer

This is an independent consumer-protection publication. It is not affiliated with Ripple,
Ripple Labs, the XRP Ledger Foundation, Blocklender, or any person shown in the evidence.
Company names, trademarks and screenshots are used for identification, commentary,
documentation and public-interest reporting.

If anything here is inaccurate or out of date, verifiable documentation can be submitted for
review and the record will be corrected in public.
