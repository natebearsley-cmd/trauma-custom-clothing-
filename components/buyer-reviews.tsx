import { DEPOP_SHOP_URL } from '@/lib/site'

const reviews = [
  { quote: 'Highly recommend!', piece: "Eyes Don't Lie graphic tee" },
  { quote: 'Awesome seller! Can’t wait to see what’s next!', piece: 'TRAUMA rose V-neck tee' },
  { quote: 'Thanks so much for hooking me up!', piece: 'Suffered in Silence tie-dye tee' },
  { quote: 'Beautiful!', piece: "I've Seen Dark Days zip hoodie" },
  { quote: 'Lovely!', piece: 'TRAUMA PTSD graphic tee' },
  { quote: 'Exactly as described and well packed!', piece: 'Depop order' },
]

export function BuyerReviews() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-12 md:px-8" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="font-display text-4xl uppercase">What buyers are saying</h2>
      <p className="mt-3 text-muted-foreground">Verified 5-star reviews from TRAUMA buyers on Depop.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <li key={review.quote} className="border border-border p-6">
            <p className="text-accent" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote className="mt-3 text-lg leading-snug">“{review.quote}”</blockquote>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">{review.piece}</p>
          </li>
        ))}
      </ul>
      <a href={DEPOP_SHOP_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center underline underline-offset-4">
        Read all reviews on Depop
      </a>
    </section>
  )
}
