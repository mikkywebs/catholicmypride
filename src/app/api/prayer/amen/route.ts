import type { NextRequest } from 'next/server'
import { publicClient } from '@/lib/supabase/public'

// The submitter taps Amen on their own thank-you screen, after sending a prayer request.
export async function POST(req: NextRequest) {
  const db = publicClient()
  let b: { id?: string } = {}
  try { b = await req.json() } catch {}
  if (!db || !b.id || !/^[0-9a-f-]{36}$/i.test(b.id)) return Response.json({ ok: false }, { status: 400 })
  const { error } = await db.rpc('prayer_amen', { p_id: b.id })
  return Response.json({ ok: !error }, { status: error ? 500 : 200 })
}
