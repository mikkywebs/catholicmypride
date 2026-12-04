'use client'

import { useActionState } from 'react'
import { submitReview, type ReviewState } from '@/app/(site)/churches/actions'
import { ShareBar } from './engage'
import type { Review } from '@/lib/types'

const stars = (n: number | null) => (n ? '⭐'.repeat(n) + '☆'.repeat(5 - n) : null)

/** Published reviews plus a moderated "leave a review" form, reused for a parish, a diocese, and
 *  a province/country entry alike — only the subject changes. Nothing submitted here appears
 *  until an admin checks it; see submitReview. */
export function ReviewsSection({ subjectType, subjectId, reviews, noun, shareTitle }: { subjectType: Review['subject_type']; subjectId: string; reviews: Review[]; noun: string; shareTitle?: string }) {
  const action = submitReview.bind(null, subjectType, subjectId)
  const [state, formAction, pending] = useActionState<ReviewState, FormData>(action, null)
  const rated = reviews.filter((r) => r.rating)
  const avg = rated.length ? rated.reduce((s, r) => s + (r.rating ?? 0), 0) / rated.length : null

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
      <h2 className="m-0 text-[20px] font-semibold">Reviews{avg ? ` · ${avg.toFixed(1)} ⭐ (${rated.length})` : ''}</h2>

      {reviews.length === 0 && <p className="m-0 text-[15px] text-muted">No reviews yet — be the first to share what this {noun} means to you.</p>}

      {reviews.map((r) => (
        <div key={r.id} className="flex flex-col gap-1 border-t border-line pt-3 first:border-t-0 first:pt-0">
          <div className="flex items-center gap-2 text-[14px] text-muted">
            {r.rating && <span aria-hidden>{stars(r.rating)}</span>}
            <span className="font-semibold text-ink">{r.name || 'A visitor'}</span>
          </div>
          <p className="m-0 whitespace-pre-wrap text-[15px]">{r.body}</p>
        </div>
      ))}

      <details className="flex flex-col gap-3">
        <summary className="cursor-pointer text-[15px] font-semibold text-accent">Leave a review</summary>
        {state?.ok ? (
          <div className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-gold bg-accent-soft px-5 py-5 text-center">
            <p className="m-0 text-[28px] leading-none" aria-hidden>🎉🙏✨</p>
            <p className="m-0 text-[17px] font-semibold text-ink">Thank you! {state.message}</p>
            <p className="m-0 text-[14px] text-muted">Know someone else who loves this {noun}? Share it so they can leave a review too.</p>
            <div className="flex justify-center"><ShareBar title={`Reviews for ${shareTitle || noun}`} /></div>
          </div>
        ) : (
          <form action={formAction} className="flex flex-col gap-3 pt-2">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <label className="flex flex-col gap-1 text-[14px] font-semibold">
              Your name (optional)
              <input name="name" maxLength={80} className="min-h-10 rounded-lg border border-field bg-bg px-3 py-2 text-ink" />
            </label>
            <label className="flex flex-col gap-1 text-[14px] font-semibold">
              Rating
              <select name="rating" defaultValue="5" className="min-h-10 w-fit rounded-lg border border-field bg-bg px-3 py-2 text-ink">
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-[14px] font-semibold">
              Your review
              <textarea name="body" required minLength={10} maxLength={1200} rows={4} className="rounded-lg border border-field bg-bg px-3 py-2 text-ink" />
            </label>
            {state && !state.ok && <p className="m-0 text-[14px] text-[#9a3412]">{state.message}</p>}
            <button type="submit" disabled={pending} className="self-start rounded-md bg-accent px-6 py-2.5 font-semibold text-accent-ink">{pending ? 'Sending…' : 'Submit review'}</button>
            <p className="m-0 text-[13px] text-muted">We check every review before it appears.</p>
          </form>
        )}
      </details>
    </section>
  )
}
