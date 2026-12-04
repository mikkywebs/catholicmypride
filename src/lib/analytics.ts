import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'

export type ViewRow = { visitor_id: string; path: string; created_at: string }

const DAY = 86400000
const startOfDay = (d: Date) => { const x = new Date(d); x.setUTCHours(0, 0, 0, 0); return x }

/** Raw page-view rows from the last `days` days. Capped at 50,000 rows so a traffic spike can't
 *  make the admin dashboard itself slow to load — fine at this site's scale; if the site outgrows
 *  it, these numbers should move to a database aggregate instead of being summed here in code. */
export async function recentViews(db: SupabaseClient, days: number): Promise<ViewRow[]> {
  const since = new Date(Date.now() - days * DAY).toISOString()
  const { data } = await db.from('visit_events').select('visitor_id, path, created_at').gte('created_at', since).order('created_at', { ascending: false }).limit(50000)
  return (data as ViewRow[]) ?? []
}

export function summarize(rows: ViewRow[]) {
  const today = startOfDay(new Date())
  const weekAgo = new Date(today.getTime() - 7 * DAY)
  const monthAgo = new Date(today.getTime() - 30 * DAY)
  const since = (from: Date) => rows.filter((r) => new Date(r.created_at) >= from)
  const visitors = (list: ViewRow[]) => new Set(list.map((r) => r.visitor_id)).size

  // A visitor counts as "returning" this week if they also have a view from before this week.
  const beforeWeek = new Set(rows.filter((r) => new Date(r.created_at) < weekAgo).map((r) => r.visitor_id))
  const thisWeek = since(weekAgo)
  const thisWeekVisitors = new Set(thisWeek.map((r) => r.visitor_id))
  let returning = 0
  thisWeekVisitors.forEach((id) => { if (beforeWeek.has(id)) returning++ })

  return {
    viewsToday: since(today).length, visitorsToday: visitors(since(today)),
    viewsWeek: thisWeek.length, visitorsWeek: thisWeekVisitors.size,
    viewsMonth: since(monthAgo).length, visitorsMonth: visitors(since(monthAgo)),
    newThisWeek: thisWeekVisitors.size - returning, returningThisWeek: returning,
  }
}

/** Views and unique visitors per UTC day, oldest first. */
export function dailySeries(rows: ViewRow[], days: number) {
  const out: { date: string; views: number; visitors: number }[] = []
  for (let i = days - 1; i >= 0; i--) {
    const from = new Date(startOfDay(new Date()).getTime() - i * DAY)
    const to = new Date(from.getTime() + DAY)
    const dayRows = rows.filter((r) => { const t = new Date(r.created_at); return t >= from && t < to })
    out.push({ date: from.toISOString().slice(0, 10), views: dayRows.length, visitors: new Set(dayRows.map((r) => r.visitor_id)).size })
  }
  return out
}

/** Site areas ranked by views — the first part of the address (/churches, /novenas, /blog…), or
 *  "Home" for the front page. */
export function topAreas(rows: ViewRow[], limit = 15) {
  const area = (p: string) => { const seg = p.split('?')[0].split('/').filter(Boolean)[0]; return seg ? `/${seg}` : 'Home' }
  const counts = new Map<string, number>()
  for (const r of rows) counts.set(area(r.path), (counts.get(area(r.path)) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit)
}

/** Individual pages ranked by views. */
export function topPaths(rows: ViewRow[], limit = 25) {
  const counts = new Map<string, number>()
  for (const r of rows) { const p = r.path.split('?')[0] || '/'; counts.set(p, (counts.get(p) ?? 0) + 1) }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit)
}

/** Week-over-week retention for the last `weeks` full weeks: of the visitors seen in one week,
 *  what share came back the week after. The simplest honest definition of "retention rate" —
 *  not a full cohort table, just "did they come back next week". */
export function weeklyRetention(rows: ViewRow[], weeks = 8) {
  const today = startOfDay(new Date())
  const visitorsInWeek = (weekStart: Date) => {
    const to = new Date(weekStart.getTime() + 7 * DAY)
    return new Set(rows.filter((r) => { const t = new Date(r.created_at); return t >= weekStart && t < to }).map((r) => r.visitor_id))
  }
  // Starts at weeks+1 and stops at 2, not 1, so every row compares against a week that has
  // already fully finished — never the current, still-in-progress week.
  const out: { week: string; visitors: number; returned: number; rate: number | null }[] = []
  for (let i = weeks + 1; i >= 2; i--) {
    const start = new Date(today.getTime() - i * 7 * DAY)
    const nextStart = new Date(today.getTime() - (i - 1) * 7 * DAY)
    const cohort = visitorsInWeek(start)
    const next = visitorsInWeek(nextStart)
    let returned = 0
    cohort.forEach((id) => { if (next.has(id)) returned++ })
    out.push({ week: start.toISOString().slice(0, 10), visitors: cohort.size, returned, rate: cohort.size ? Math.round((returned / cohort.size) * 100) : null })
  }
  return out
}
