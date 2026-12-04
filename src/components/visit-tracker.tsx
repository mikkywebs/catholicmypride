'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Fires a tiny, anonymous beacon to /api/track on every page the visitor opens, including
 * client-side navigations. Mounted once in the public site layout (never in /admin, so your own
 * visits never count). keepalive keeps the request going even if the visitor navigates away
 * immediately after.
 */
export function VisitTracker() {
  const pathname = usePathname()
  const search = useSearchParams()

  useEffect(() => {
    const path = search?.toString() ? `${pathname}?${search.toString()}` : pathname
    fetch('/api/track', {
      method: 'POST',
      keepalive: true,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path, referrer: document.referrer || null }),
    }).catch(() => {})
  }, [pathname, search])

  return null
}
