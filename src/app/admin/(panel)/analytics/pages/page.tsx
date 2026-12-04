import { requireAdmin } from '@/lib/admin'
import { AnalyticsTabs } from '@/components/admin/analytics-tabs'
import { recentViews, topAreas, topPaths } from '@/lib/analytics'

export default async function Page() {
  const { db } = await requireAdmin()
  const rows = await recentViews(db, 30)
  const areas = topAreas(rows, 15)
  const pages = topPaths(rows, 25)
  const maxArea = Math.max(1, ...areas.map(([, n]) => n))

  return (
    <div className="flex flex-col gap-5">
      <h1 className="m-0 font-serif text-[38px] font-semibold">Analytics</h1>
      <AnalyticsTabs active="/admin/analytics/pages" />
      <p className="m-0 text-[14px] text-muted">Last 30 days, ranked by views.</p>

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
        <h2 className="m-0 text-[20px] font-semibold">Most-visited areas</h2>
        {areas.map(([area, n]) => (
          <div key={area} className="flex items-center gap-3">
            <span className="w-32 shrink-0 truncate text-[15px] font-semibold">{area}</span>
            <div className="h-3 flex-1 rounded-full bg-bg"><div className="h-3 rounded-full bg-accent" style={{ width: `${(n / maxArea) * 100}%` }} /></div>
            <span className="w-16 shrink-0 text-right text-[14px] text-muted">{n.toLocaleString('en-GB')}</span>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full border-collapse text-[15px]">
          <thead><tr className="border-b border-line text-left text-[13px] uppercase tracking-[0.06em] text-muted"><th className="px-5 py-3">Page</th><th className="px-5 py-3">Views</th></tr></thead>
          <tbody>
            {pages.map(([path, n]) => (
              <tr key={path} className="border-b border-line last:border-0">
                <td className="px-5 py-2.5"><a href={path} target="_blank" rel="noopener noreferrer" className="font-mono text-[14px]">{path}</a></td>
                <td className="px-5 py-2.5 text-muted">{n.toLocaleString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
