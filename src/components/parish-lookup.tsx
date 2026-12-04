'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { Church, Diocese } from '@/lib/types'
import { dioceseTitle, parishPath } from '@/lib/directory'

type Row = Church & { diocese: Diocese }
const input = 'min-h-11 w-full rounded-lg border border-field bg-surface px-3 py-2.5 text-ink'

/** Lowercases, drops punctuation, and treats "saint"/"st"/"st." as the same word, so a visitor
 *  typing "Saint Mulumba Parish Owerri" still finds "St. Mulumba's Parish" in Owerri. */
function words(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/\bsaint\b/g, 'st')
    .replace(/[.'’,]/g, '')
    .split(/\s+/)
    .filter(Boolean)
}

const haystack = (r: Row) => words([r.name, r.address, r.deanery, r.diocese.name, r.diocese.country].filter(Boolean).join(' ')).join(' ')

/**
 * Shown before the add-parish form. Lets a visitor check whether their parish is already
 * listed, so they aren't asked to fill in a long form for something we already have.
 * Only renders the form (passed as children) once they confirm it's genuinely missing.
 */
export function ParishLookup({ churches, children }: { churches: Church[]; children: React.ReactNode }) {
  const rows = useMemo(() => churches.filter((c): c is Row => Boolean(c.diocese)), [churches])
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState<Row | null>(null)
  const [notListed, setNotListed] = useState(false)

  const query = q.trim()
  const queryWords = useMemo(() => words(query), [query])
  const matches = useMemo(() => {
    if (queryWords.length === 0 || query.trim().length < 2) return []
    return rows.filter((r) => {
      const h = haystack(r)
      return queryWords.every((w) => h.includes(w))
    }).slice(0, 8)
  }, [rows, queryWords, query])

  if (notListed) return <>{children}</>

  if (picked) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-7 text-center">
        <span aria-hidden className="text-[32px]">✅</span>
        <h3 className="m-0 font-serif text-[24px] font-semibold">Good news — it’s already with us</h3>
        <p className="m-0 max-w-md text-[16px] text-muted">
          <strong className="text-ink">{picked.name}</strong> is already in our directory, under the {dioceseTitle(picked.diocese)} ({picked.diocese.country}). Thank you for checking — there’s nothing more for you to do.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link href={parishPath(picked, picked.diocese)} className="rounded-md bg-accent px-6 py-3 font-semibold text-accent-ink no-underline">View the parish page</Link>
          <button type="button" onClick={() => setPicked(null)} className="rounded-md border border-field bg-bg px-6 py-3 font-semibold">Not my parish — keep looking</button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6">
      <label className="flex flex-col gap-1.5 text-[16px] font-semibold">
        First, let’s check it isn’t already listed
        <span className="text-[13px] font-normal text-muted">Type the parish name below.</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. St Leo Catholic Church, Ikeja" className={input} />
      </label>

      {query.length >= 2 && (
        matches.length > 0 ? (
          <div className="flex flex-col gap-2">
            <p className="m-0 text-[14px] text-muted">Is your parish one of these?</p>
            {matches.map((m) => (
              <button key={m.id} type="button" onClick={() => setPicked(m)} className="flex flex-col items-start gap-0.5 rounded-xl border border-line bg-bg px-4 py-3 text-left hover:border-accent">
                <span className="font-semibold">{m.name}</span>
                <span className="text-[13px] text-muted">{dioceseTitle(m.diocese)}, {m.diocese.country}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="m-0 text-[14px] text-muted">No match for “{q}” — it looks like we don’t have it yet.</p>
        )
      )}

      <button type="button" onClick={() => setNotListed(true)} className="self-start text-[15px] font-semibold text-accent underline underline-offset-2">
        My parish isn’t listed — add it now
      </button>
    </div>
  )
}
