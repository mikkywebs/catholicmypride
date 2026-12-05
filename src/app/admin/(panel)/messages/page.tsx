import Link from 'next/link'
import { requireAdmin } from '@/lib/admin'
import { deleteMessage, deleteReadMessages, markMessage, markMessageSpam } from '../../actions'
import { ConfirmButton } from '@/components/admin/confirm-button'

export default async function Page(props: PageProps<'/admin/messages'>) {
  const sp = await props.searchParams
  const tab = sp.tab === 'spam' ? 'spam' : 'inbox'
  const { db } = await requireAdmin()
  const [{ data: rows }, { count: spamCount }] = await Promise.all([
    db.from('contact_messages').select('*').eq('is_spam', tab === 'spam').order('created_at', { ascending: false }).limit(200),
    db.from('contact_messages').select('id', { count: 'exact', head: true }).eq('is_spam', true),
  ])
  const list = rows ?? []

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="m-0 font-serif text-[38px] font-semibold">Messages</h1>
        {tab === 'inbox' && list.some((m) => m.is_read) && (
          <form action={deleteReadMessages}>
            <ConfirmButton message="Delete all messages already marked as read? This cannot be undone." className="rounded-md border border-field bg-surface px-4 py-2 text-sm font-semibold text-[#b42318]">Delete all read messages</ConfirmButton>
          </form>
        )}
      </div>

      <div role="tablist" className="flex flex-wrap gap-1.5 self-start rounded-xl border border-line bg-surface p-1">
        <Link href="/admin/messages?tab=inbox" role="tab" aria-selected={tab === 'inbox'} className={`rounded-lg px-4 py-2 font-semibold no-underline ${tab === 'inbox' ? 'bg-navy text-navy-ink' : 'text-ink'}`}>Inbox</Link>
        <Link href="/admin/messages?tab=spam" role="tab" aria-selected={tab === 'spam'} className={`rounded-lg px-4 py-2 font-semibold no-underline ${tab === 'spam' ? 'bg-navy text-navy-ink' : 'text-ink'}`}>Spam{spamCount ? ` (${spamCount})` : ''}</Link>
      </div>

      {tab === 'spam' && <p className="m-0 text-[14px] text-muted">Messages that matched patterns common in cold-outreach SEO/marketing pitches. Nothing here is deleted automatically — check it occasionally in case something genuine landed here by mistake.</p>}

      {list.length === 0 && <p className="rounded-2xl border border-line bg-surface p-8 text-center text-muted">{tab === 'spam' ? 'No spam right now.' : 'No messages yet.'}</p>}

      {list.map((m) => (
        <article key={m.id} className={`flex flex-col gap-2 rounded-2xl border bg-surface px-6 py-5 ${m.is_read ? 'border-line' : 'border-accent'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><strong>{m.name}</strong> <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.subject ?? 'your message'))}`}>{m.email}</a>{m.subject && <span className="text-muted"> · {m.subject}</span>}</div>
            <span className="text-sm text-muted">{new Date(m.created_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</span>
          </div>
          <p className="m-0 whitespace-pre-line">{m.message}</p>
          <div className="flex flex-wrap gap-3 pt-1 text-sm">
            {tab === 'inbox' ? (
              <>
                <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.subject ?? 'your message'))}`} className="font-semibold">Reply by email</a>
                <form action={markMessage.bind(null, m.id, !m.is_read)}><button className="text-muted">{m.is_read ? 'Mark unread' : 'Mark read'}</button></form>
                <form action={markMessageSpam.bind(null, m.id, true)}><button className="text-muted">Mark as spam</button></form>
              </>
            ) : (
              <form action={markMessageSpam.bind(null, m.id, false)}><button className="font-semibold">Not spam — move to Inbox</button></form>
            )}
            <form action={deleteMessage.bind(null, m.id)}><ConfirmButton message={`Delete the message from ${m.name}? This cannot be undone.`} className="font-semibold text-[#b42318]">Delete</ConfirmButton></form>
          </div>
        </article>
      ))}
    </div>
  )
}
