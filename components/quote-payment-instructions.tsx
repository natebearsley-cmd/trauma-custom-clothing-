import { QUOTE_PAYMENT_INSTRUCTIONS } from '@/lib/quote-delivery'

export function QuotePaymentInstructions() {
  return (
    <section aria-label="How paying works" className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <p className="max-w-2xl border border-border bg-card p-6 leading-relaxed text-muted-foreground">{QUOTE_PAYMENT_INSTRUCTIONS}</p>
    </section>
  )
}
