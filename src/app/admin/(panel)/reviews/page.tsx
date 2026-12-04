import { requireAdmin } from '@/lib/admin'
import { deleteReview, moderateReview } from '../../actions'
import Link from 'next/link'

const TABS = [
  { key: 'pending', label: 'Pending' },
  { key: 'published', label: 'Published' },
  { key: 'rejected', label: 'Rejected' },
] as const

type Row = { id: string; subject_type: 'church' | 'diocese' | 'region'; subject_id: string; name: string | null; rating: number | null; body: string; status: string; created_at: string }

const NOUN = { church: 'Parish', diocese: 'Archdiocese/diocese', region: 'Province/country' } as const

export default async function Page(props: PageProps<'/admin/reviews'>) {
  const sp = await props.searchParams
  const tab = TABS.some((t) => t.key === sp.tab) ? (sp.tab as string) : 'pending'
  const { db } = await requireAdmin()

  const { data: rows } = await db.from('reviews').select('*').eq('status', tab).order('created_at', { ascending: false }).limit(200) as { data: Row[] | null }
  const list = rows ?? []

  const churchIds = list.filter((r) => r.subject_type === 'church').map((r) => r.subject_id)
  const dioceseIds = list.filter((r) => r.subject_type === 'diocese').map((r) => r.subject_id)
  const regionIds = list.filter((r) => r.subject_type === 'region').map((r) => r.subject_id)
  const [{ data: cs }, { data: ds }, { data: rs }] = await Promise.all([
    churchIds.length ? db.from('churches').select('id, name').in('id', churchIds) : Promise.resolve({ data: [] as { id: string; name: string }[] }),
    dioceseIds.length ? db.from('dioceses').select('id, name').in('id', dioceseIds) : Promise.resolve({ data: [] as { id: string; name: string }[] }),
    regionIds.length ? db.from('directory_regions').select('id, country, province').in('id', regionIds) : Promise.resolve({ data: [] as { id: string; country: string; province: string | null }[] }),
  ])

  const subjectOf = (r: Row) => {
    if (r.subject_type === 'church') return cs?.find((c) => c.id === r.subject_id)?.name ?? 'Unknown parish'
    if (r.subject_type === 'diocese') return ds?.find((d) => d.id === r.subject_id)?.name ?? 'Unknown archdiocese/diocese'
    const reg = rs?.find((x) => x.id === r.subject_id)
    return reg ? (reg.province ? `Province of ${reg.province}` : reg.country) : 'Unknown place'
  }

  const btn = 'min-h-[42px] rounded-md px-4 font-semibold'
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="m-0 font-serif text-[38px] font-semibold">Reviews</h1>
        <Link href="/churches" target="_blank" className="font-semibold">View the Parish Directory ↗</Link>
      </div>
      <div role="tablist" className="flex flex-wrap gap-1.5 self-start rounded-xl border border-line bg-surface p-1">
        {TABS.map((t) => <Link key={t.key} href={`/admin/reviews?tab=${t.key}`} role="tab" aria-selected={t.key === tab} className={`rounded-lg px-4 py-2 font-semibold no-underline ${t.key === tab ? 'bg-navy text-navy-ink' : 'text-ink'}`}>{t.label}</Link>)}
      </div>

      {list.length === 0 && <p className="rounded-2xl border border-line bg-surface p-8 text-center text-muted">Nothing here right now.</p>}

      {list.map((r) => (
        <article key={r.id} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <strong>{r.name || 'A visitor'}</strong>
              <span className="text-muted">· {NOUN[r.subject_type]}: {subjectOf(r)}</span>
              {r.rating && <span aria-hidden>{'⭐'.repeat(r.rating)}</span>}
            </div>
            <span className="text-sm text-muted">{new Date(r.created_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</span>
          </div>
          <p className="m-0 whitespace-pre-line text-[17px] leading-relaxed">{r.body}</p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {r.status !== 'published' && <form action={moderateReview.bind(null, r.id, 'published')}><button className={`${btn} bg-[#2e7d4f] text-white`}>Publish</button></form>}
            {r.status !== 'rejected' && <form action={moderateReview.bind(null, r.id, 'rejected')}><button className={`${btn} border border-[#e9c3b0] bg-surface text-[#9a3412]`}>Reject</button></form>}
            {r.status === 'published' && <form action={moderateReview.bind(null, r.id, 'pending')}><button className={`${btn} border border-field bg-surface`}>Unpublish</button></form>}
            {r.status === 'rejected' && <form action={deleteReview.bind(null, r.id)}><button className={`${btn} border border-field bg-surface`}>Delete</button></form>}
          </div>
        </article>
      ))}
    </div>
  )
}
