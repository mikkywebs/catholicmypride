'use client'

import { useEffect, useState, useTransition } from 'react'
import { toggleLike } from '@/app/(site)/churches/actions'

/**
 * A heart visitors can tap to show a parish means something to them. There's no visitor login on
 * this site, so "who liked it" is remembered per browser (in localStorage), not per person — it
 * won't survive clearing site data or a different device, which is a fair trade for not asking
 * anyone to sign in just to like a parish page.
 *
 * The count updates instantly, with a little animation, for whoever clicks. It isn't pushed live
 * to everyone else already looking at the page — that would mean keeping an open connection per
 * visitor just for a like count, which isn't worth the overhead here. Other visitors see the
 * current total the next time they load the page.
 */
export function LikeButton({ churchId, initialLikes }: { churchId: string; initialLikes: number }) {
  const [count, setCount] = useState(initialLikes)
  const [liked, setLiked] = useState(false)
  const [burst, setBurst] = useState(false)
  const [pending, startTransition] = useTransition()
  const key = `cmp-liked-${churchId}`

  useEffect(() => {
    // Reads localStorage once on mount to sync this component with a browser API that doesn't
    // exist during server rendering — there's no way to know this without an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { setLiked(localStorage.getItem(key) === '1') } catch {}
  }, [key])

  function click() {
    if (pending) return
    const next = !liked
    setLiked(next)
    setCount((c) => Math.max(0, c + (next ? 1 : -1)))
    setBurst(true)
    window.setTimeout(() => setBurst(false), 450)
    try { localStorage.setItem(key, next ? '1' : '0') } catch {}
    startTransition(async () => {
      const total = await toggleLike(churchId, next)
      if (typeof total === 'number') setCount(total)
    })
  }

  return (
    <button
      type="button"
      onClick={click}
      aria-pressed={liked}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-semibold text-ink transition-colors hover:border-accent"
    >
      <span aria-hidden className={`inline-block text-[20px] transition-transform duration-300 ${burst ? 'scale-[1.4]' : 'scale-100'}`}>
        {liked ? '❤️' : '🤍'}
      </span>
      <span>{liked ? 'Liked' : 'Like this parish'}</span>
      <span className="text-muted">· {count.toLocaleString('en-GB')}</span>
    </button>
  )
}
