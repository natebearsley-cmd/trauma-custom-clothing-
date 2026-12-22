export const TRAUMA_GOOGLE_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSe0ejg-jJOxheHByAWgQ39_oHSjLUb0pBOYxtxS2H0BGqIC5w/viewform'

// Only responder URLs are accepted, never editor URLs or prefilled query strings.
export function googleQuoteFormUrl(raw: string | undefined): string | null {
  if (!raw) return null
  try {
    const url = new URL(raw.trim())
    if (url.protocol !== 'https:' || url.port || url.username || url.password || url.search || url.hash) return null
    if (url.hostname === 'docs.google.com' && /^\/forms\/d\/e\/[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname)) return url.href
    if (url.hostname === 'forms.gle' && /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) return url.href
  } catch {}
  return null
}

export const QUOTE_PAYMENT_INSTRUCTIONS = "How paying works (simple): 1. Your quote email includes a secure Square link for the $50 deposit. Tap it and pay by card, Apple Pay, Google Pay, or Cash App Pay — takes under a minute, no account needed. 2. The deposit reserves your production slot and comes straight off your total. 3. When your piece is finished, we'll email a photo of it plus a second Square link for the balance. Pay that, and your order ships within 5 business days (tracking emailed to you). We never take card numbers by phone, text, or DM. If a payment link doesn't come from traumacustomclothingofficial@gmail.com or a squareup.com page, it isn't us."
