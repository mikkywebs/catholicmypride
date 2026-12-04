import { requireAdmin } from '@/lib/admin'
import { AnalyticsTabs } from '@/components/admin/analytics-tabs'
import { dailySeries, recentViews } from '@/lib/analytics'

export default async function Page() {
  const { db } = await requireAdmin()
  const rows = await recentViews(db, 30)
  const days = dailySeries(rows, 30)
  const max = Math.max(1, ...days.map((d) => d.visitors))

  return (
    <div className="flex flex-col gap-5">
      <h1 className="m-0 font-serif text-[38px] font-semibold">Analytics</h1>
      <AnalyticsTabs active="/admin/analytics/visitors" />

      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
        <h2 className="m-0 text-[20px] font-semibold">Visitors per day, last 30 days</h2>
        <div className="flex items-end gap-1 overflow-x-auto" style={{ height: 160 }}>
          {days.map((d) => (
            <div key={d.date} className="group relative flex flex-1 flex-col items-center justify-end" style={{ minWidth: 8 }}>
              <div className="w-full rounded-t bg-accent" style={{ height: `${(d.visitors / max) * 140}px` }} />
              <div className="pointer-events-none absolute bottom-full mb-1 hidden whitespace-nowrap rounded bg-ink px-2 py-1 text-[12px] text-surface group-hover:block">
                {new Date(d.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}: {d.visitors} visitors, {d.views} views
              </div>
            </div>
          ))}
        </div>
        <p className="m-0 text-[13px] text-muted">Hover a bar for the exact day. Each bar is unique visitors, not page views.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full border-collapse text-[15px]">
          <thead><tr className="border-b border-line text-left text-[13px] uppercase tracking-[0.06em] text-muted"><th className="px-5 py-3">Date</th><th className="px-5 py-3">Visitors</th><th className="px-5 py-3">Views</th></tr></thead>
          <tbody>
            {[...days].reverse().map((d) => (
              <tr key={d.date} className="border-b border-line last:border-0">
                <td className="px-5 py-2.5">{new Date(d.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</td>
                <td className="px-5 py-2.5">{d.visitors.toLocaleString('en-GB')}</td>
                <td className="px-5 py-2.5 text-muted">{d.views.toLocaleString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
