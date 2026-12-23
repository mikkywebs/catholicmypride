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
 * This deliberately always returns the whole file as a plain 200, even when the browser sends a
 * Range header (Safari/iOS always do, for audio). An earlier version honoured Range and cached
 * each distinct byte-range separately (via `Vary: Range`), but that fragments the cache into
 * many small entries — two listeners rarely request the exact same byte offsets, so most plays
 * still missed the cache and hit Supabase anyway, which is why usage kept climbing. Caching one
 * single whole-file entry per track, shared by every visitor and every replay, is far more
 * effective: the only Supabase egress is a one-off "first play of this file, ever" per track.
 * The trade-off is losing the ability to jump straight to the middle of a long track before it
 * has finished downloading — an acceptable trade for prayers and hymns people mostly listen to
 * start to finish.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  if (!SUPABASE_URL) return new Response('Not configured', { status: 500 })
  const { path } = await params
  const objectPath = path.map(encodeURIComponent).join('/')
  const download = req.nextUrl.searchParams.get('download')
  const upstream = `${SUPABASE_URL}/storage/v1/object/public/media/${objectPath}${download ? `?download=${encodeURIComponent(download)}` : ''}`

  // No Range header is forwarded, so Supabase always returns the full file as a plain 200.
  const res = await fetch(upstream)
  if (!res.ok) return new Response('Not found', { status: res.status })

  const headers = new Headers()
  for (const h of ['content-type', 'content-length', 'content-disposition']) {
    const v = res.headers.get(h)
    if (v) headers.set(h, v)
  }
  // One cache entry per file, shared by everyone — no Vary header, so it's never fragmented.
  // `s-maxage` is what actually tells Vercel's own edge/CDN to cache this Function's response;
  // `max-age` alone (the earlier version of this route) only governs the visitor's own browser,
  // so every play and every download was still hitting Supabase directly — nothing was cached.
  headers.set('cache-control', 'public, max-age=31536000, s-maxage=31536000, immutable')
  headers.set('accept-ranges', 'none')

  return new Response(res.body, { status: 200, headers })
}
