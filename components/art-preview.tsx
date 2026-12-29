'use client'

import { useEffect, useState } from 'react'

const PLACEMENTS = [
  { id: 'left-chest', label: 'Left chest', inches: 3.5, side: 'Front', width: 0.17, left: 0.56, top: 0.27 },
  { id: 'front', label: 'Full front', inches: 10, side: 'Front', width: 0.48, left: 0.26, top: 0.28 },
  { id: 'back', label: 'Full back', inches: 12, side: 'Back', width: 0.56, left: 0.22, top: 0.24 },
] as const

const COLORS = [
  { id: 'black', label: 'Black', fill: '#151515' },
  { id: 'white', label: 'White', fill: '#efefef' },
  { id: 'red', label: 'Red', fill: '#8f1d24' },
  { id: 'grey', label: 'Grey', fill: '#6b6b6b' },
] as const

type Art = { url: string; name: string; width: number; height: number }

function quality(dpi: number) {
  if (dpi >= 250) return { label: 'Great — prints sharp', tone: 'text-emerald-400' }
  if (dpi >= 150) return { label: 'Good — fine for most prints', tone: 'text-amber-300' }
  return { label: 'Low resolution — may print blurry. Send a bigger file if you have one.', tone: 'text-red-400' }
}

export function ArtPreview() {
  const [art, setArt] = useState<Art | null>(null)
  const [error, setError] = useState('')
  const [placementId, setPlacementId] = useState<(typeof PLACEMENTS)[number]['id']>('front')
  const [colorId, setColorId] = useState<(typeof COLORS)[number]['id']>('black')
  const placement = PLACEMENTS.find((p) => p.id === placementId)!
  const color = COLORS.find((c) => c.id === colorId)!

  useEffect(() => () => { if (art) URL.revokeObjectURL(art.url) }, [art])

  function onFile(file: File | undefined) {
    setError('')
    if (!file) return
    if (!/\.(png|jpe?g|webp|svg)$/i.test(file.name)) { setError('Use a PNG, JPG, WebP or SVG image.'); return }
    if (file.size > 25 * 1024 * 1024) { setError('That file is over 25 MB. Try a smaller copy.'); return }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => setArt({ url, name: file.name, width: img.naturalWidth, height: img.naturalHeight })
    img.onerror = () => { URL.revokeObjectURL(url); setError('That image could not be opened.') }
    img.src = url
  }

  const isSvg = art?.name.toLowerCase().endsWith('.svg')
  const dpi = art ? Math.round(art.width / placement.inches) : 0
  const q = quality(dpi)
  const printH = art ? (placement.inches * art.height / art.width) : 0

  return (
    <div className="grid gap-6 border border-border bg-card p-5 md:grid-cols-2 md:p-8">
      <div>
        <label htmlFor="art-upload" className="text-sm font-semibold uppercase tracking-[0.15em]">1. Upload your art</label>
        <input id="art-upload" type="file" accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={(e) => onFile(e.target.files?.[0])}
          className="mt-3 block w-full text-sm file:mr-4 file:min-h-12 file:border-0 file:bg-primary file:px-4 file:font-semibold file:text-primary-foreground" />
        <p className="mt-2 text-xs text-muted-foreground">Your file stays on your device. Nothing is uploaded until you send it with your quote.</p>
        {error && <p role="alert" className="mt-2 text-sm text-red-400">{error}</p>}

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold uppercase tracking-[0.15em]">2. Placement</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {PLACEMENTS.map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === placementId} onClick={() => setPlacementId(p.id)}
                className="min-h-12 border border-input px-2 text-sm font-semibold aria-pressed:border-accent aria-pressed:bg-background">
                {p.label}<span className="block text-xs font-normal text-muted-foreground">{p.inches}&quot; wide</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold uppercase tracking-[0.15em]">3. Shirt color</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button key={c.id} type="button" aria-pressed={c.id === colorId} onClick={() => setColorId(c.id)}
                className="flex min-h-12 items-center gap-2 border border-input px-3 text-sm aria-pressed:border-accent">
                <span className="size-5 border border-border" style={{ background: c.fill }} aria-hidden="true" />{c.label}
              </button>
            ))}
          </div>
        </fieldset>

        {art && (
          <div className="mt-6 border border-border p-4 text-sm" aria-live="polite">
            <p className="font-semibold">{placement.label}: about {placement.inches}&quot; × {printH.toFixed(1)}&quot;</p>
            {isSvg
              ? <p className="mt-1 text-emerald-400">Vector file — prints sharp at any size</p>
              : <p className={'mt-1 ' + q.tone}>{dpi} DPI at this size · {q.label}</p>}
          </div>
        )}

        <a href="/custom-orders" className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-primary px-5 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground hover:bg-accent">
          Request a quote with my art
        </a>
        <p className="mt-2 text-xs text-muted-foreground">Attach the same file in the quote form and mention the placement and shirt color.</p>
      </div>

      <div className="flex flex-col items-center justify-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Preview · {placement.side}</p>
        <div className="relative w-full max-w-sm">
          <svg viewBox="0 0 400 440" className="block w-full" role="img" aria-label={`${color.label} tee, ${placement.side.toLowerCase()} view`}>
            <path d="M130 20 L90 35 L10 95 L50 170 L95 145 L95 425 L305 425 L305 145 L350 170 L390 95 L310 35 L270 20 C255 50 145 50 130 20 Z"
              fill={color.fill} stroke="#444" strokeWidth="3" strokeLinejoin="round" />
            {placement.side === 'Front'
              ? <path d="M130 20 C150 55 250 55 270 20" fill="none" stroke="#444" strokeWidth="3" />
              : <path d="M130 20 C160 32 240 32 270 20" fill="none" stroke="#444" strokeWidth="3" />}
          </svg>
          {art && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={art.url} alt="Your art on the shirt"
              className="pointer-events-none absolute h-auto object-contain"
              style={{ width: `${placement.width * 100}%`, left: `${placement.left * 100}%`, top: `${placement.top * 100}%` }} />
          )}
          {!art && <p className="absolute inset-x-0 top-[42%] text-center text-sm text-muted-foreground">Your art shows here</p>}
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Preview is a rough guide. Final size and placement are confirmed with your quote.</p>
      </div>
    </div>
  )
}
