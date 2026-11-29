'use client'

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
    <div role="note" className="reveal mx-auto flex w-full max-w-[760px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-sky px-5 py-4 text-[15px]">
      <span><strong>Thank you for reading.</strong> Is your parish in our directory yet? Help other Catholics nearby find it, with its Mass times.</span>
      <div className="flex items-center gap-3">
        <a href="/churches/add" target="_blank" rel="noreferrer" className="whitespace-nowrap rounded-md bg-accent px-4 py-2 font-semibold text-accent-ink no-underline">Add your parish</a>
        <button type="button" onClick={() => setShow(false)} aria-label="Dismiss" className="text-muted">✕</button>
      </div>
    </div>
  )
}
