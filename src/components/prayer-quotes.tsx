'use client'

import { useEffect, useState } from 'react'
import type { Quote } from '@/lib/quotes'

type Item = Pick<Quote, 'text' | 'author' | 'source'>

/** Desktop-only panel beside the prayer-request form: a short word on prayer, fading to the next
 *  one every few seconds. Pure text — no image to design, upload or keep fresh. */
export function PrayerQuotes({ quotes }: { quotes: Item[] }) {
  const [i, setI] = useState(0)
  const [shown, setShown] = useState(true)

  useEffect(() => {
    if (quotes.length < 2) return
    const id = setInterval(() => {
      setShown(false)
      setTimeout(() => { setI((n) => (n + 1) % quotes.length); setShown(true) }, 400)
    }, 8000)
    return () => clearInterval(id)
  }, [quotes.length])

  if (!quotes.length) return null
  const q = quotes[i]
  return (
    <figure
      aria-label="A word on prayer, changing every few seconds"
      className="m-0 hidden lg:flex lg:w-[280px] lg:flex-none lg:flex-col lg:items-center lg:justify-center lg:gap-3 lg:rounded-2xl lg:bg-navy lg:px-7 lg:py-9 lg:text-center"
    >
      <p className="m-0 text-xs font-bold uppercase tracking-[0.2em] text-gold">On Prayer</p>
      <blockquote aria-live="polite" className={`m-0 font-serif text-[19px] leading-snug text-navy-ink transition-opacity duration-400 ${shown ? 'opacity-100' : 'opacity-0'}`}>
        &ldquo;{q.text}&rdquo;
      </blockquote>
      <figcaption className={`m-0 text-sm text-navy-muted transition-opacity duration-400 ${shown ? 'opacity-100' : 'opacity-0'}`}>
        <strong className="text-navy-ink">{q.author}</strong>{q.source && <> · {q.source}</>}
      </figcaption>
    </figure>
  )
}
