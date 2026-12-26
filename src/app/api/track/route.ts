import { NextResponse, type NextRequest } from 'next/server'
import { publicClient } from '@/lib/supabase/public'
import { SITE_URL } from '@/lib/text'

const COOKIE = 'cmp_vid'
const YEAR = 60 * 60 * 24 * 365

// Common crawlers, uptime checkers and the automation tools behind headless browsers —
// their visits aren't a "visitor" for this purpose. A scraper that fully renders the page in
// a real browser and copies a normal Chrome UA string slips past this list; the Origin check
// below catches a different, more common class instead (a script hitting this route directly,
// without ever loading the page). Neither one is a complete fix on its own — Vercel's Bot
// Protection, turned on at the edge, is what actually stops the sophisticated case.
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|preview|monitor|pingdom|uptimerobot|headless|puppeteer|playwright|selenium|phantomjs/i

/**
 * Records one page view. No IP address, no third-party script — just a random id in a cookie,
 * so we can tell a returning browser from a new one. Called once per page by VisitTracker.
 */
export async function POST(req: NextRequest) {
  const ua = req.headers.get('user-agent') ?? ''
  if (BOT.test(ua)) return NextResponse.json({ ok: true })

  // A real browser calling this from our own page always sends a matching Origin header on a
  // POST. A script hitting the route directly usually sends none, or the wrong one.
  const origin = req.headers.get('origin')
  if (origin && origin !== SITE_URL) return NextResponse.json({ ok: true })

  const body = (await req.json().catch(() => ({}))) as { path?: string; referrer?: string }
  const path: string = typeof body.path === 'string' ? body.path.slice(0, 300) : '/'
  const referrer: string | null = typeof body.referrer === 'string' ? body.referrer.slice(0, 300) : null

  const existing = req.cookies.get(COOKIE)?.value
  const visitorId = existing && /^[0-9a-f-]{36}$/i.test(existing) ? existing : crypto.randomUUID()

  const db = publicClient()
  if (db) await db.from('visit_events').insert({ visitor_id: visitorId, path, referrer })

  const res = NextResponse.json({ ok: true })
  if (visitorId !== existing) res.cookies.set(COOKIE, visitorId, { maxAge: YEAR, sameSite: 'lax', path: '/' })
  return res
}
