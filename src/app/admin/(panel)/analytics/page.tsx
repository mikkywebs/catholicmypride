import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { AnalyticsTabs } from '@/components/admin/analytics-tabs'
import { recentViews, summarize, weeklyRetention } from '@/lib/analytics'

const card = 'flex flex-col gap-1 rounded-2xl border border-line bg-surface p-5'

export default async function Page() {
  const { db } = await requireAdmin()
  const rows = await recentViews(db, 90)
  const s = summarize(rows)
  const retention = weeklyRetention(rows, 8)
  const latestRetention = [...retention].reverse().find((w) => w.rate !== null)

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="m-0 font-serif text-[38px] font-semibold">Analytics</h1>
      </div>
      <AnalyticsTabs active="/admin/analytics" />

      {rows.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface p-8 text-center text-muted">No visits recorded yet — numbers will start appearing once people visit the site after this went live.</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className={card}><span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">Today</span><strong className="text-[32px]">{s.visitorsToday.toLocaleString('en-GB')}</strong><span className="text-[14px] text-muted">visitors · {s.viewsToday.toLocaleString('en-GB')} views</span></div>
            <div className={card}><span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">Last 7 days</span><strong className="text-[32px]">{s.visitorsWeek.toLocaleString('en-GB')}</strong><span className="text-[14px] text-muted">visitors · {s.viewsWeek.toLocaleString('en-GB')} views</span></div>
            <div className={card}><span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">Last 30 days</span><strong className="text-[32px]">{s.visitorsMonth.toLocaleString('en-GB')}</strong><span className="text-[14px] text-muted">visitors · {s.viewsMonth.toLocaleString('en-GB')} views</span></div>
            <div className={card}><span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">Retention (latest full week)</span><strong className="text-[32px]">{latestRetention?.rate ?? '—'}{latestRetention?.rate !== undefined && latestRetention?.rate !== null ? '%' : ''}</strong><span className="text-[14px] text-muted">came back the following week</span></div>
          </div>

          <div className={card}>
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">This week, by first-time vs returning</span>
            <div className="mt-1 flex h-4 overflow-hidden rounded-full bg-bg">
              {s.returningThisWeek + s.newThisWeek > 0 && (
                <>
                  <div className="bg-accent" style={{ width: `${(s.returningThisWeek / (s.returningThisWeek + s.newThisWeek)) * 100}%` }} title="Returning" />
                  <div className="bg-gold" style={{ width: `${(s.newThisWeek / (s.returningThisWeek + s.newThisWeek)) * 100}%` }} title="First-time" />
                </>
              )}
            </div>
            <p className="m-0 mt-1 text-[14px] text-muted"><span className="font-semibold text-ink">{s.returningThisWeek.toLocaleString('en-GB')}</span> returning · <span className="font-semibold text-ink">{s.newThisWeek.toLocaleString('en-GB')}</span> first-time visitors</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Link href="/admin/analytics/visitors" className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-5 no-underline hover:border-accent">
              <span className="font-semibold text-ink">Visitors over time →</span>
              <span className="text-[14px] text-muted">Daily new vs returning, last 30 days</span>
            </Link>
            <Link href="/admin/analytics/pages" className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-5 no-underline hover:border-accent">
              <span className="font-semibold text-ink">Most-visited areas →</span>
              <span className="text-[14px] text-muted">Which sections of the site people spend time on</span>
            </Link>
            <Link href="/admin/analytics/retention" className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-5 no-underline hover:border-accent">
              <span className="font-semibold text-ink">Retention trend →</span>
              <span className="text-[14px] text-muted">The last 8 weeks, week over week</span>
            </Link>
          </div>
        </>
      )}
    </div>
  )
}
