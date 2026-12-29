import { StoreInfo } from '@/components/store-info'
import { publicPageMetadata } from '@/lib/seo'

export const metadata = publicPageMetadata('/scan')

const links = [
  { href: '/collections', label: 'Shop TRAUMA clothing', note: 'One-of-one streetwear, pressed by hand' },
  { href: '/#print-shop', label: 'Print Shop', note: 'Pick a design or bring your own art' },
  { href: 'https://payhip.com/b/oB7tZ', label: 'Free: The First 7 Days', note: 'A free recovery journal, yours to keep', external: true },
  { href: 'https://www.tiktok.com/@nateb19841', label: 'Follow on TikTok', note: 'Drops, previews and behind the press', external: true },
]

export default function ScanPage() {
  return <StoreInfo title="You found TRAUMA" label="Thanks for scanning">
    <section className="border-2 border-accent bg-card p-6 text-center sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Your welcome gift</p>
      <p className="mt-2 font-display text-4xl uppercase sm:text-5xl">10% off your first order</p>
      <p className="mt-4 text-lg">Use code <span className="select-all border border-border bg-background px-3 py-1 font-mono font-bold tracking-widest">TRAUMA10</span></p>
      <p className="mt-3 text-sm text-muted-foreground">Add it to your custom quote request or message us with it. One use per customer.</p>
    </section>
    <ul className="grid gap-3">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="flex min-h-16 flex-col justify-center border border-border bg-card px-5 py-4 hover:border-accent">
            <span className="font-display text-2xl uppercase">{l.label}</span>
            <span className="text-sm text-muted-foreground">{l.note}</span>
          </a>
        </li>
      ))}
    </ul>
    <p className="text-center text-sm text-muted-foreground">Built From Trauma. Never Broke. Just Bent.</p>
  </StoreInfo>
}
