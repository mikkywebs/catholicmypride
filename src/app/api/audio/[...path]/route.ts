import type { NextRequest } from 'next/server'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL

/**
 * Caching proxy in front of Supabase Storage's "media" bucket, for audio only.
 *
 * Images already go through next/image, which Vercel caches at its own edge — so a popular
 * photo only ever costs Supabase's bandwidth once. Audio has no such thing: every play of
 * every song or prayer streamed straight from Supabase Storage, so it is now the main driver
 * of bandwidth usage. This route fetches a file from Supabase once and tells Vercel's edge to
 * cache the response for a year (these files don't change once uploaded), so every later play
 * worldwide is served from Vercel instead of Supabase.
 *
 * Safari and iOS always play audio via Range requests (not a plain GET), so they need caching
 * too, not just the plain-GET case. A cached 206 can't just be handed back to any Range request
 * though — a different range would get the wrong bytes. `Vary: Range` fixes that: it tells
 * Vercel's edge to keep a separate cached copy per distinct Range value, so the same seek point
 * requested twice (by the same visitor buffering, or two visitors playing the same track) is
 * still served from Vercel instead of Supabase.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  if (!SUPABASE_URL) return new Response('Not configured', { status: 500 })
  const { path } = await params
  const objectPath = path.map(encodeURIComponent).join('/')
  const download = req.nextUrl.searchParams.get('download')
  const upstream = `${SUPABASE_URL}/storage/v1/object/public/media/${objectPath}${download ? `?download=${encodeURIComponent(download)}` : ''}`

  const range = req.headers.get('range')
  const res = await fetch(upstream, range ? { headers: { range } } : undefined)
  if (!res.ok && res.status !== 206) return new Response('Not found', { status: res.status })

  const headers = new Headers()
  for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'content-disposition']) {
    const v = res.headers.get(h)
    if (v) headers.set(h, v)
  }
  // These files never change once uploaded, so both the full file and any given byte range of
  // it can be cached for a long time. Vary: Range keeps each distinct range as its own cache
  // entry, so a cached 206 for one range is never handed back for a different one.
  headers.set('cache-control', 'public, max-age=31536000, immutable')
  headers.set('vary', 'Range')

  return new Response(res.body, { status: res.status, headers })
}
