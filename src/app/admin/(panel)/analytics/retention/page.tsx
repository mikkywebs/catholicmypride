import { requireAdmin } from '@/lib/admin'
import { AnalyticsTabs } from '@/components/admin/analytics-tabs'
import { recentViews, weeklyRetention } from '@/lib/analytics'

export default async function Page() {
  const { db } = await requireAdmin()
  const rows = await recentViews(db, 70)
  const weeks = weeklyRetention(rows, 8)

  return (
    <div className="flex flex-col gap-5">
      <h1 className="m-0 font-serif text-[38px] font-semibold">Analytics</h1>
      <AnalyticsTabs active="/admin/analytics/retention" />

      <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5">
        <h2 className="m-0 text-[20px] font-semibold">What this means</h2>
        <p className="m-0 text-[15px] text-muted">For each week, this is the share of that week&apos;s visitors who came back the following week. It&apos;s the simplest honest measure of whether people are returning to the site, not just finding it once.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full border-collapse text-[15px]">
          <thead><tr className="border-b border-line text-left text-[13px] uppercase tracking-[0.06em] text-muted"><th className="px-5 py-3">Week starting</th><th className="px-5 py-3">Visitors that week</th><th className="px-5 py-3">Returned the week after</th><th className="px-5 py-3">Retention</th></tr></thead>
          <tbody>
            {weeks.map((w) => (
              <tr key={w.week} className="border-b border-line last:border-0">
                <td className="px-5 py-2.5">{new Date(w.week).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
                <td className="px-5 py-2.5">{w.visitors.toLocaleString('en-GB')}</td>
                <td className="px-5 py-2.5 text-muted">{w.returned.toLocaleString('en-GB')}</td>
                <td className="px-5 py-2.5 font-semibold">{w.rate === null ? '—' : `${w.rate}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="m-0 text-[13px] text-muted">The most recent week is left out until the following week has fully passed, since there&apos;s no way yet to know who came back.</p>
    </div>
  )
}
