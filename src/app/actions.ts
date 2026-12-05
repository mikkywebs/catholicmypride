'use server'

import { publicClient } from '@/lib/supabase/public'
import { LINK_PATTERN } from '@/lib/format'
import { COUNTRIES } from '@/lib/countries'
import { looksLikeSpam } from '@/lib/spam'

export type RequestState = { ok: boolean; message: string; id?: string; name?: string; isPrivate?: boolean } | null

/** Public prayer request form. Links are rejected here and again by the database. */
export async function submitPrayerRequest(_: RequestState, form: FormData): Promise<RequestState> {
  // Honeypot: real people never fill this hidden field.
  if (String(form.get('website') ?? '')) return { ok: true, message: 'Thank you. We will pray for your intention.' }

  const name = String(form.get('name') ?? '').trim().slice(0, 80)
  const email = String(form.get('email') ?? '').trim().slice(0, 120)
  const country = String(form.get('country') ?? '').trim()
  const parishName = String(form.get('parish_name') ?? '').trim().slice(0, 160)
  const body = String(form.get('body') ?? '').trim()
  const isPrivate = form.get('private') === 'on'

  if (body.length < 3) return { ok: false, message: 'Please write your prayer intention.' }
  if (body.length > 2000) return { ok: false, message: 'Please keep your intention under 2,000 characters.' }
  if (LINK_PATTERN.test(body) || LINK_PATTERN.test(name) || LINK_PATTERN.test(parishName)) return { ok: false, message: "Links and web addresses aren't allowed. Please remove them to send your request." }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: 'Please check your email address.' }
  if (country && !COUNTRIES.includes(country)) return { ok: false, message: 'Please choose your country from the list.' }

  const db = publicClient()
  if (!db) return { ok: false, message: 'Prayer requests are not open yet. Please try again soon.' }
  // Generated here, not read back: anon has no SELECT policy on this table (by design, so
  // visitors can't browse each other's private requests), so .select().single() after
  // insert would fail RLS even on a successful insert.
  const id = crypto.randomUUID()
  const { error } = await db.from('prayer_requests').insert({
    id, name: name || null, email: email || null, country: country || null, body, is_private: isPrivate,
    parish_name: parishName || null,
  })
  if (error) { console.error('prayer_requests insert failed:', error.message); return { ok: false, message: 'Something went wrong. Please try again.' } }
  return {
    ok: true,
    id,
    name,
    isPrivate,
    message: isPrivate
      ? 'Thank you. Your private intention has reached our prayer team.'
      : 'Thank you. Your intention will appear on the Prayer Wall once our team approves it.',
  }
}

export type ContactState = { ok: boolean; message: string } | null

export async function sendContactMessage(_: ContactState, form: FormData): Promise<ContactState> {
  if (String(form.get('website') ?? '')) return { ok: true, message: 'Thank you. We will reply soon.' }
  const name = String(form.get('name') ?? '').trim().slice(0, 80)
  const email = String(form.get('email') ?? '').trim().slice(0, 120)
  const subject = String(form.get('subject') ?? '').trim().slice(0, 80)
  const message = String(form.get('message') ?? '').trim()
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: 'Please add your name and a valid email.' }
  if (message.length < 3 || message.length > 4000) return { ok: false, message: 'Please write a message (up to 4,000 characters).' }
  const db = publicClient()
  if (!db) return { ok: false, message: 'Messages are not open yet. Please email us instead.' }
  // Cold-outreach marketing pitches (SEO, "boost your rankings", etc.) are set aside rather than
  // dropped, and the sender sees the same reply either way, so nothing tips them off.
  const spam = looksLikeSpam(`${subject} ${message}`)
  const { error } = await db.from('contact_messages').insert({ name, email, subject: subject || null, message, is_spam: spam, is_read: spam })
  if (error) return { ok: false, message: 'Something went wrong. Please try again or email us.' }
  return { ok: true, message: 'Thank you. We usually reply within 2 working days.' }
}
