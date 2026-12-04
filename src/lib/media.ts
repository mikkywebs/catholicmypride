const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const STORAGE_PREFIX = SUPABASE_URL ? `${SUPABASE_URL}/storage/v1/object/public/media/` : null

/**
 * Rewrites a direct Supabase Storage URL (the "media" bucket) to our own cached proxy at
 * /api/audio/..., so repeat plays are served from Vercel's edge instead of billing
 * Supabase's bandwidth every time. Anything else — an external URL, or no Supabase URL
 * configured — is returned unchanged.
 */
export function audioSrc(url: string | null | undefined): string {
  if (!url) return ''
  if (!STORAGE_PREFIX || !url.startsWith(STORAGE_PREFIX)) return url
  return `/api/audio/${url.slice(STORAGE_PREFIX.length)}`
}
