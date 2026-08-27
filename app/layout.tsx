import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { site } from '@/lib/data/site'
import { buildStructuredData, seoDescription, seoKeywords, seoTitle } from '@/lib/seo'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: seoTitle,
    template: '%s — Blocklender Evidence Archive',
  },
  description: seoDescription,
  applicationName: 'Blocklender Evidence Archive',
  keywords: seoKeywords,
  authors: [{ name: 'Consumer Protection Archive' }],
  creator: 'Consumer Protection Archive',
  publisher: 'Consumer Protection Archive',
  alternates: { canonical: '/' },
  /*
   * Explicitly opt in to the largest previews every engine allows. Without
   * these, Google caps text snippets and may refuse to show the OG image,
   * which costs real click-through on a warning page.
   */
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'article',
    title: seoTitle,
    description: seoDescription,
    url: site.url,
    siteName: 'Blocklender Evidence Archive',
    locale: 'en_US',
    publishedTime: site.publishedISO,
    modifiedTime: site.lastEvidenceUpdateISO,
    authors: ['Consumer Protection Archive'],
    section: 'Consumer Protection',
    tags: seoKeywords,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blocklender Is A Scam — Do Not Send Them Your XRP',
    description: seoDescription,
  },
  category: 'Consumer Protection',
  formatDetection: { telephone: false, address: false, email: false },
  /*
   * Search Console / Webmaster Tools verification. Fill these in from each
   * provider's dashboard — the empty strings are omitted from the HTML, so
   * leaving them blank is safe.
   */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  other: {
    'apple-mobile-web-app-title': 'Blocklender Warning',
    rating: 'general',
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/*
          Warm up the font origins before the CSS that needs them is parsed.
          Fonts are the largest render-blocking dependency on this page.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="antialiased">
        {/*
          Entrance animations are rendered server-side as inline `opacity:0`,
          so with scripting disabled the entire warning would be invisible.
          This is a consumer-protection page — it has to stay readable when the
          enhancement layer never runs.
        */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                '[style*="opacity:0"]{opacity:1!important;transform:none!important}',
            }}
          />
        </noscript>
        <script
          type="application/ld+json"
          // Static, author-controlled object. No user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData()) }}
        />
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-danger focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
        {/*
          Vercel Analytics. Cookieless, collects no personal data and needs no
          consent banner — and its script is served from this site's own origin
          (/_vercel/insights), so counting visitors does not hand them off to a
          third-party domain. That matters on a page whose stated principle is
          that it does not track its readers.

          Inert outside Vercel: with no analytics endpoint the beacon simply
          never reports, so local development stays clean.
        */}
        <Analytics />
      </body>
    </html>
  )
}
