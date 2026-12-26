import { ArrowUpRight } from 'lucide-react'
import { InsiderPlacement } from '@/components/insider-placement'
import { DEPOP_SHOP_HANDLE, DEPOP_SHOP_URL, TIKTOK_URL, PAYHIP_SHOP_URL, INSTAGRAM_URL, YOUTUBE_URL } from '@/lib/site'
import { BRAND_DESCRIPTION, BRAND_TAGLINE } from '@/lib/brand'

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 md:px-8">
        <p className="font-display text-5xl uppercase leading-none text-foreground/10 sm:text-8xl md:text-9xl">
          Still Breathing
        </p>
        <div className="max-w-2xl">
          <p className="text-sm leading-relaxed text-muted-foreground">{BRAND_DESCRIPTION}</p>
          <p className="mt-3 font-semibold">{BRAND_TAGLINE}</p>
        </div>
        <InsiderPlacement placement="footer" compact />
        <h2 className="section-title">Contact</h2>
        <div className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            {`© ${new Date().getFullYear()} Trauma Custom Clothing. All rights reserved.`}
          </p>
          <ul className="flex flex-wrap gap-5">
            {[
              ['Shipping', '/shipping'], ['Returns', '/returns'], ['FAQ', '/faq'], ['Contact TRAUMA', '/contact'], ['TRAUMA Gives Back', '/gives-back'],
            ].map(([label, href]) => <li key={href}><a href={href} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{label}</a></li>)}
            <li>
              <a
                href={PAYHIP_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              >
                Shop on Payhip
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
            <li>
              <a
                href="/collections?availability=sold"
                className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              >
                Archive
              </a>
            </li>
            <li>
              <a
                href={DEPOP_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:text-accent"
              >
                Depop · {DEPOP_SHOP_HANDLE}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:text-accent"
              >
                TikTok · @nateb19841
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:text-accent"
              >
                Instagram · @nate.natenate1
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:text-accent"
              >
                YouTube · TRAUMA CC
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
