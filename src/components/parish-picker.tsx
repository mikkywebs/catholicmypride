'use client'

import { useMemo, useState } from 'react'
import type { Church, Diocese } from '@/lib/types'

type D = Pick<Diocese, 'id' | 'name' | 'kind' | 'country' | 'province'>
type C = Pick<Church, 'id' | 'name' | 'diocese_id'>

const field = 'min-h-11 w-full rounded-lg border border-field bg-surface px-3 py-2.5 text-ink'
const label = 'flex flex-1 basis-44 flex-col gap-1 text-[13px] font-semibold'

/** Optional "which parish" tag on the prayer request form — also a quiet signal of where our directory has gaps. */
export function ParishPicker({ country, dioceses, churches }: { country: string; dioceses: D[]; churches: C[] }) {
  const inCountry = useMemo(() => dioceses.filter((d) => d.country === country), [dioceses, country])
  const provinces = useMemo(() => [...new Set(inCountry.map((d) => d.province).filter((p): p is string => Boolean(p)))].sort(), [inCountry])
  const [province, setProvince] = useState('')
  const [dioceseId, setDioceseId] = useState('')
  const [churchId, setChurchId] = useState('')
  const dioceseList = useMemo(() => inCountry.filter((d) => !province || d.province === province).sort((a, b) => a.name.localeCompare(b.name)), [inCountry, province])
  const parishList = useMemo(() => churches.filter((c) => c.diocese_id === dioceseId).sort((a, b) => a.name.localeCompare(b.name)), [churches, dioceseId])

  if (!country) return null

  if (inCountry.length === 0) {
    return <p className="m-0 text-[13px] text-muted">We don&apos;t have parishes listed for {country} yet. <a href="/churches/add" target="_blank" className="font-semibold">Add yours</a> and help us start the directory there.</p>
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-sky px-4 py-3.5">
      <p className="m-0 text-[14px] font-semibold">Which parish do you belong to? <span className="font-normal text-muted">(optional — helps us grow the parish directory)</span></p>
      <div className="flex flex-wrap gap-3">
        {provinces.length > 1 && (
          <label className={label}>Province
            <select value={province} onChange={(e) => { setProvince(e.target.value); setDioceseId(''); setChurchId('') }} className={field}>
              <option value="">Any</option>{provinces.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
        )}
        <label className={label}>Archdiocese / diocese
          <select name="diocese_id" value={dioceseId} onChange={(e) => { setDioceseId(e.target.value); setChurchId('') }} className={field}>
            <option value="">Choose…</option>
            {dioceseList.map((d) => <option key={d.id} value={d.id}>{/ordinariate|eparchy/i.test(d.kind) ? d.name : `${d.kind} of ${d.name}`}</option>)}
          </select>
        </label>
        {dioceseId && (
          <label className={label}>Parish
            <select name="church_id" value={churchId} onChange={(e) => setChurchId(e.target.value)} className={field}>
              <option value="">{parishList.length ? 'Choose…' : 'None listed yet'}</option>
              {parishList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
        )}
      </div>
      {dioceseId && !churchId && (
        <p className="m-0 text-[13px] text-muted">Can&apos;t find your parish? <a href="/churches/add" target="_blank" className="font-semibold">Add it to our directory</a> — it only takes a minute.</p>
      )}
    </div>
  )
}
