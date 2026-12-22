import assert from 'node:assert/strict'
import test from 'node:test'
import { googleQuoteFormUrl, QUOTE_PAYMENT_INSTRUCTIONS } from '../lib/quote-delivery.ts'

test('direct intake accepts only HTTPS Google responder links', () => {
  const long = 'https://docs.google.com/forms/d/e/Example_123/viewform'
  const short = 'https://forms.gle/Example123'
  assert.equal(googleQuoteFormUrl(long), long)
  assert.equal(googleQuoteFormUrl(short), short)
  for (const invalid of [undefined, 'PENDING', 'http://forms.gle/Example', 'https://docs.google.com/forms/d/editId/edit',
    'https://forms.gle.other.test/Example', 'https://forms.gle/Example?entry.1=private', 'https://user@forms.gle/Example']) {
    assert.equal(googleQuoteFormUrl(invalid), null)
  }
})

test('approved block contains the exact payment safety line and no checkout URL', () => {
  assert.ok(QUOTE_PAYMENT_INSTRUCTIONS.endsWith("We never take card numbers by phone, text, or DM. If a payment link doesn't come from traumacustomclothingofficial@gmail.com or a squareup.com page, it isn't us."))
  assert.doesNotMatch(QUOTE_PAYMENT_INSTRUCTIONS, /https?:\/\//i)
})
