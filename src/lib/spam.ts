import 'server-only'

// Phrases that show up again and again in unsolicited cold-outreach "we'll boost your SEO /
// rankings / web design" pitches, but almost never in a genuine message from a parishioner,
// priest or visitor. One hit alone can be a coincidence (someone genuinely asking about the
// website), so two or more hits is the bar for flagging a message as spam.
const SIGNALS = [
  /\bseo\b/i,
  /search engine optimi[sz]ation/i,
  /google ranking/i,
  /website.{0,20}(rank|traffic|visibility)/i,
  /digital marketing/i,
  /social media marketing/i,
  /web design (services|agency|company)/i,
  /backlink/i,
  /link building/i,
  /guest post/i,
  /increase (your )?(website )?traffic/i,
  /boost your (sales|traffic|rankings?|visibility)/i,
  /voice[- ]based search/i,
  /\balexa\b.{0,15}\bsiri\b/i,
  /(packages? and )?pricing/i,
  /no[- ]obligation/i,
  /free (consultation|quote|audit|proposal)/i,
  /would you like (me )?to (share|send) (our|you)/i,
  /let me know if (you'?re|you are) interested/i,
  /grow your (business|online presence)/i,
  /unsubscribe/i,
]

/** True once a message matches at least two cold-outreach marketing signals. Deliberately
 *  conservative — a single matching phrase is left alone, since a real visitor can innocently
 *  mention "website" or "pricing". */
export function looksLikeSpam(text: string): boolean {
  let hits = 0
  for (const re of SIGNALS) { if (re.test(text)) { hits++; if (hits >= 2) return true } }
  return false
}
