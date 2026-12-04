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
 * A plain request (no Range header) is the cacheable case, and the common one — most browsers
 * just GET the whole file. A Range request (used by some browsers/iOS to seek, or to fetch just
 * enough to start playback) is forwarded straight through to Supabase, uncached, so seeking
 * still works correctly; it simply doesn't get the bandwidth saving.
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
  // Only the un-ranged, full-file response is safe to cache: a cached partial response
  // would get served back for a different range request next time.
  headers.set('cache-control', range ? 'private, no-store' : 'public, max-age=31536000, immutable')

  return new Response(res.body, { status: res.status, headers })
}
