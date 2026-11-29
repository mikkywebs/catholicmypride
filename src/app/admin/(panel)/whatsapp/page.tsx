import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { novenaDayPost, whatsappBriefing } from '@/lib/briefing'
import { getNovena, getNovenas, getSettings } from '@/lib/data'
import { activeNovenas } from '@/lib/novena-days'
import { addDays, formatLong, todayISO } from '@/lib/liturgical'
import { CopyText } from '@/components/admin/copy-text'

export default async function Page(props: PageProps<'/admin/whatsapp'>) {
  await requireAdmin()
  const sp = await props.searchParams
  const date = typeof sp.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(sp.date) ? sp.date : todayISO()
  const [text, s, novenas] = await Promise.all([whatsappBriefing(date), getSettings(), getNovenas()])
  const running = activeNovenas(novenas, date)
  const novenaPosts = await Promise.all(running.map(async ({ novena, day }) => {
    const full = await getNovena(novena.slug)
    return { key: novena.id, title: novena.title, text: novenaDayPost(full ?? novena, day) }
  }))
  return (
    <div className="flex max-w-[860px] flex-col gap-5">
      <h1 className="m-0 font-serif text-[38px] font-semibold">WhatsApp Briefing</h1>
      <p className="m-0 text-muted">The day&apos;s readings, saint or feast and daily prayer, ready for your WhatsApp Channel, with links back to the website. Edit the readings, saint or prayer in the admin first if you want, and this message updates.</p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href={`/admin/whatsapp?date=${addDays(date, -1)}`} className="rounded-md border border-field bg-surface px-3 py-2 text-sm font-semibold no-underline">← Previous day</Link>
        <strong>{formatLong(date)}</strong>
        <Link href={`/admin/whatsapp?date=${addDays(date, 1)}`} className="rounded-md border border-field bg-surface px-3 py-2 text-sm font-semibold no-underline">Next day →</Link>
        {date !== todayISO() && <Link href="/admin/whatsapp" className="text-sm">Today</Link>}
      </div>
      <CopyText text={text} />
      {!s.whatsapp_channel_url && <p className="m-0 rounded-lg bg-sky px-4 py-3 text-sm">Add your channel link in <Link href="/admin/settings">Settings → Social media</Link> to show a &ldquo;Join our WhatsApp Channel&rdquo; box on the website.</p>}
      {novenaPosts.length > 0 && (
        <div className="flex flex-col gap-4 border-t border-line pt-5">
          <div>
            <h2 className="m-0 font-serif text-[26px] font-semibold">{novenaPosts.length > 1 ? 'Novenas running today' : 'Novena running today'}</h2>
            <p className="m-0 text-muted">One ready-made post per novena, each linking straight to today&apos;s day — good for its own post on Facebook, Instagram or X, with the novena&apos;s photo.</p>
          </div>
          {novenaPosts.map((p) => (
            <div key={p.key} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5">
              <strong>{p.title}</strong>
              <CopyText text={p.text} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
