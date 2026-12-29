import Image from 'next/image'
import { ArtPreview } from '@/components/art-preview'
import { InsiderPlacement } from '@/components/insider-placement'

const designs = [
  { id: 'forgive-me', name: 'Forgive Me', note: 'Rage · Overthinker · The Mask · Survivor' },
  { id: 'worrier', name: 'Worrier', note: 'Crown of thorns, wings and all' },
  { id: 'shine-with-the-colors', name: 'Shine With the Colors', note: 'They try to darken' },
  { id: 'me-vs-myself', name: 'Me Vs Myself', note: 'Have seen the darkest of days. Still standing.' },
]

export function PrintShop() {
  return (
    <section id="print-shop" aria-labelledby="print-shop-heading" className="scroll-mt-24 border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="border-l-2 border-accent pl-5">
          <p className="eyebrow">Pressed by hand</p>
          <h2 id="print-shop-heading" className="mt-3 font-display text-5xl uppercase leading-none md:text-7xl">TRAUMA Print Shop</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Pick a TRAUMA design or bring your own art. We press it on a tee, hoodie or crewneck in your size.
            Every piece is quoted individually.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-2 border-accent bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl uppercase">10% off your first order</p>
          <p className="text-sm text-muted-foreground">Use code <span className="font-bold text-foreground">TRAUMA10</span> in your quote request or message. One use per customer.</p>
        </div>

        <h3 className="mt-12 font-display text-3xl uppercase">Pick a design</h3>
        <p className="mt-2 text-sm text-muted-foreground">Next drop designs. Name the one you want in your quote request.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {designs.map((d) => (
            <li key={d.id} className="flex flex-col border border-border bg-card">
              <div className="relative aspect-[4/5] overflow-hidden bg-background">
                <Image src={`/images/print-shop/${d.id}.jpg`} alt={`${d.name} TRAUMA design`} fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Next drop</p>
                <p className="mt-1 font-display text-2xl uppercase">{d.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d.note}</p>
                <a href="/custom-orders" className="mt-4 inline-flex min-h-12 items-center justify-center border border-input px-4 text-sm font-semibold hover:border-accent">
                  Request “{d.name}”
                </a>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-display text-3xl uppercase">Bring your own art</h3>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">See how your design sits on a shirt and check it&apos;s sharp enough to print.</p>
        <ArtPreview />

        <InsiderPlacement placement="home" className="mt-12" />
      </div>
    </section>
  )
}
