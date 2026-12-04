'use server'

import { publicClient } from '@/lib/supabase/public'
import type { Review } from '@/lib/types'

/** Moves a parish's like count by exactly ±1, through a narrow database function rather than a
 *  direct write, so a visitor can never touch anything else on the row. Returns the new total, or
 *  null if it couldn't be saved (the caller keeps its own optimistic count either way). */
export async function toggleLike(churchId: string, liked: boolean): Promise<number | null> {
  const db = publicClient()
  if (!db) return null
  const { data, error } = await db.rpc('bump_church_likes', { p_church_id: churchId, p_delta: liked ? 1 : -1 })
  if (error) { console.error('bump_church_likes failed:', error.message); return null }
  return typeof data === 'number' ? data : null
}

export type ReviewState = { ok: boolean; message: string } | null

/** Public review form, for a parish, diocese, or province/country entry. Always lands as
 *  "pending" — nothing a visitor submits can publish itself; an admin checks it first. */
export async function submitReview(subjectType: Review['subject_type'], subjectId: string, _: ReviewState, form: FormData): Promise<ReviewState> {
  // Honeypot: real people never fill this hidden field.
  if (String(form.get('website') ?? '')) return { ok: true, message: 'Thank you for your review.' }

  const name = String(form.get('name') ?? '').trim().slice(0, 80)
  const ratingRaw = Number(form.get('rating'))
  const rating = Number.isInteger(ratingRaw) && ratingRaw >= 1 && ratingRaw <= 5 ? ratingRaw : null
  const body = String(form.get('body') ?? '').trim().slice(0, 1200)
  if (body.length < 10) return { ok: false, message: 'Please write a little more — at least a sentence or two.' }

  const db = publicClient()
  if (!db) return { ok: false, message: 'Reviews are not open yet. Please try again soon.' }
  const { error } = await db.from('reviews').insert({ subject_type: subjectType, subject_id: subjectId, name: name || null, rating, body, status: 'pending' })
  if (error) { console.error('reviews insert failed:', error.message); return { ok: false, message: 'Something went wrong. Please try again.' } }
  return { ok: true, message: 'Thank you. Your review will appear here once we check it.' }
}
