import Link from 'next/link'

const TABS = [
  { href: '/admin/analytics', label: 'Overview' },
  { href: '/admin/analytics/visitors', label: 'Visitors' },
  { href: '/admin/analytics/pages', label: 'Pages' },
  { href: '/admin/analytics/retention', label: 'Retention' },
] as const

export function AnalyticsTabs({ active }: { active: (typeof TABS)[number]['href'] }) {
  return (
    <div role="tablist" className="flex flex-wrap gap-1.5 self-start rounded-xl border border-line bg-surface p-1">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} role="tab" aria-selected={t.href === active} className={`rounded-lg px-4 py-2 font-semibold no-underline ${t.href === active ? 'bg-navy text-navy-ink' : 'text-ink'}`}>{t.label}</Link>
      ))}
    </div>
  )
}
