import 'server-only'
import { SITE_URL } from './text'
import { getDailyPrayer, getNovenas, getPosts, getReading, getSaintsForDate } from './data'
import { activeNovenas, dayLabel } from './novena-days'
import { mysteriesFor } from './rosary'
import { getQuotes, quoteFor } from './quotes'
import { formatLong } from './liturgical'
import type { Novena } from './types'

const SITE = SITE_URL

/** Today's message for the WhatsApp Channel, in WhatsApp formatting (*bold*, _italic_). */
export async function whatsappBriefing(date: string): Promise<string> {
  const [r, saints, prayer, novenas, posts] = await Promise.all([getReading(date), getSaintsForDate(date), getDailyPrayer(date), getNovenas(), getPosts(1)])
  const lines: string[] = [`✝️ *Catholic My Pride · ${formatLong(date)}*`]
  if (r?.title) lines.push(`_${r.title}_${r.vestment ? ` · ${r.vestment}` : ''}`)
  if (r) {
    lines.push('', '📖 *Today’s Mass Readings*')
    if (r.first_ref) lines.push(`• First Reading: ${r.first_ref}`)
    if (r.psalm_ref) lines.push(`• Psalm: ${r.psalm_ref}${r.psalm_response ? `\n  _R. ${r.psalm_response.replace(/ \(or: Alleluia\.\)$/, '')}_` : ''}`)
    if (r.second_ref) lines.push(`• Second Reading: ${r.second_ref}`)
    if (r.gospel_ref) lines.push(`• Gospel: ${r.gospel_ref}`)
    if (r.reflection_title) lines.push(`💭 Reflection: ${r.reflection_title}`)
    lines.push(`👉 ${SITE}/mass-readings/${date}`)
  }
  const main = saints[0]
  if (main) {
    const snippet = (main.life_md ?? '').split('\n\n')[0].replace(/[*_]/g, '').split(/(?<=[.!?])\s+/)[0]
    lines.push('', `${main.kind === 'celebration' ? '⛪ *Feast of the Day*' : '😇 *Saint of the Day*'}: ${main.name}${main.celebration ? ` (${main.celebration})` : ''}`)
    if (snippet) lines.push(snippet)
    if (saints.length > 1) lines.push(`Also remembered: ${saints.slice(1).map((s) => s.name).join('; ')}`)
    lines.push(`👉 ${SITE}/saint-of-the-day/${main.slug}`)
  }
  if (prayer) {
    lines.push('', '🙏 *Daily Prayer*', prayer.title, `👉 ${SITE}/daily-prayers/${prayer.slug}`)
  }
  const quote = quoteFor(await getQuotes(), date)
  if (quote) lines.push('', '💬 *Quote of the Day*', `_“${quote.text}”_`, `— ${quote.author}${quote.source ? ` (${quote.source})` : ''}`)
  const rosary = mysteriesFor(date)
  lines.push('', `📿 *Holy Rosary: the ${rosary.name}*`)
  rosary.mysteries.forEach((m, n) => lines.push(`${n + 1}. ${m.title} (${m.passage})`))
  lines.push(`👉 ${SITE}/rosary`)
  const running = activeNovenas(novenas, date)
  if (running.length) {
    lines.push('', running.length > 1 ? '🕯️ *Novenas in progress*' : '🕯️ *Novena in progress*')
    for (const { novena, day } of running) lines.push(`• ${novena.title}: ${dayLabel(novena, day)}`, `  👉 ${SITE}/novenas/${novena.slug}?day=${day}`)
  }
  const post = posts[0]
  if (post) lines.push('', '📝 *From our blog*', post.title, `👉 ${SITE}/blog/${post.slug}`)
  lines.push('', `🧠 Test your faith in *Quiz Time*: ${SITE}/quiz`)
  lines.push('', 'Please share with family and friends. God bless you! 🕊️')
  return lines.join('\n')
}

/** One stand-alone social post for a single novena's day — its own picture and caption, unlike the all-in-one briefing above. */
export function novenaDayPost(n: Novena, day: number): string {
  const lines: string[] = [`🕯️ *${n.title}*`]
  const when = [n.feast_name, formatLong(n.feast_date)].filter(Boolean).join(' · ')
  if (when) lines.push(`_Feast: ${when}_`)
  lines.push('', `*${dayLabel(n, day)}*`)
  const today = (n.days ?? []).find((d) => d.day === day)
  if (today?.title) lines.push(`_${today.title}_`)
  const snippet = (today?.prayer_md ?? n.intro_md ?? '').replace(/[*_#>`]/g, '').split('\n\n')[0].split(/(?<=[.!?])\s+/).slice(0, 2).join(' ').trim()
  if (snippet) lines.push('', snippet)
  if (n.invitation_md) lines.push('', n.invitation_md.replace(/[*_#>`]/g, '').trim())
  lines.push('', `🙏 Pray with us today:`, `👉 ${SITE}/novenas/${n.slug}?day=${day}`)
  lines.push('', 'Please share with family and friends. God bless you! 🕊️')
  return lines.join('\n')
}
