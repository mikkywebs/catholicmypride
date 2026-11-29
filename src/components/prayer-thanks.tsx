'use client'

import { useEffect, useState } from 'react'
import { shortPrayerFor } from '@/lib/prayer-category'
import { SeasonArt } from './season'
import type { SeasonTheme } from '@/lib/season-theme'

const CONFETTI_COLORS = ['#e0a93b', '#c66a92', '#6b4a9b', '#3c6ea8', '#3f6b45']

/** A brief, once-only confetti burst over the thank-you card. */
function Confetti() {
  const [pieces] = useState(() => Array.from({ length: 24 }, (_, i) => ({
    left: Math.round(Math.random() * 100),
    delay: Math.round(Math.random() * 300),
    duration: 1800 + Math.round(Math.random() * 900),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    rotate: Math.round(Math.random() * 360),
  })))
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      <style>{'@keyframes cmp-confetti-fall{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(220px) rotate(360deg);opacity:0}}'}</style>
      {pieces.map((p, i) => (
        <span key={i} style={{ position: 'absolute', top: 0, left: `${p.left}%`, width: 8, height: 14, background: p.color, borderRadius: 2, animation: `cmp-confetti-fall ${p.duration}ms ease-in ${p.delay}ms forwards`, transform: `rotate(${p.rotate}deg)` }} />
      ))}
    </div>
  )
}

export function PrayerThanks({ name, body, isPrivate, id, message, theme }: { name: string; body: string; isPrivate: boolean; id?: string; message: string; theme: SeasonTheme | null }) {
  const [showConfetti, setShowConfetti] = useState(true)
  const [amen, setAmen] = useState<'hidden' | 'ready' | 'sent'>('hidden')
  const { prayer } = shortPrayerFor(body)
  const first = name.trim().split(/\s+/)[0] || ''

  useEffect(() => {
    const t1 = setTimeout(() => setShowConfetti(false), 2600)
    const t2 = setTimeout(() => setAmen('ready'), 4000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const clickAmen = () => {
    setAmen('sent')
    if (id) fetch('/api/prayer/amen', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) }).catch(() => {})
  }

  const accent = theme?.color ?? '#b9892a'
  const tint = theme?.tint ?? '#fbf3df'
  void isPrivate

  return (
    <div role="status" className="relative flex-1 basis-[460px] overflow-hidden rounded-2xl border-2 p-9 text-lg" style={{ borderColor: accent, background: tint }}>
      {showConfetti && <Confetti />}
      <div className="relative flex flex-col gap-4">
        {theme && <SeasonArt art={theme.art} candles={theme.candles} className="h-14 w-20" />}
        <p className="m-0 font-serif text-[26px] font-semibold text-ink">{first ? `Thank you, ${first}.` : 'Thank you.'}</p>
        <p className="m-0 text-ink">{message}</p>
        <div className="rounded-xl px-5 py-4" style={{ background: 'rgba(255,255,255,0.55)' }}>
          <p className="m-0 font-serif text-[18px] italic leading-relaxed text-ink">&ldquo;{prayer}&rdquo;</p>
        </div>
        <p className="m-0 text-[15px] text-ink">We are praying for you too, in our daily Masses and Rosaries.</p>
        <div className="pt-1">
          {amen === 'sent' ? (
            <span className="inline-flex items-center gap-2 text-[17px] font-semibold text-ink">🙏 Amen.</span>
          ) : (
            <button
              type="button"
              onClick={clickAmen}
              disabled={amen !== 'ready'}
              className={`inline-flex min-h-12 items-center gap-2 rounded-md px-6 font-bold text-[#1f2430] transition-opacity duration-700 ${amen === 'ready' ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
              style={{ background: accent }}
            >
              🙏 Amen
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
