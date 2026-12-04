'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const KEY = 'cmp-parish-nudge-seen'

/** Shown once per visit, the moment a reader scrolls past this point — a quiet nudge to help grow the parish directory. */
export function ParishNudge() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    let already = false
    try { already = sessionStorage.getItem(KEY) === '1' } catch {}
    if (already || !ref.current || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShow(true)
      try { sessionStorage.setItem(KEY, '1') } catch {}
      io.disconnect()
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  if (!show) return <div ref={ref} aria-hidden className="h-px" />

  return (
    <div role="note" className="reveal mx-auto flex w-full max-w-[760px] justify-center">
      <div className="nudge-fade flex max-w-full items-center justify-center gap-3 rounded-full px-6 py-3.5 text-center text-[15px] font-semibold text-ink">
        <Link href="/churches/add" target="_blank" rel="noreferrer" className="text-ink no-underline">
          Is your parish listed yet? <span className="underline underline-offset-2">Add it to our directory →</span>
        </Link>
        <button type="button" onClick={() => setShow(false)} aria-label="Dismiss" className="shrink-0 text-muted">✕</button>
      </div>
    </div>
  )
}
