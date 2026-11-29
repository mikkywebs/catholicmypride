// A short, gentle prayer to match what someone just asked us to pray for.
// Matched by keyword, not by anything a machine "understands" — simple and honest about that.

type Category = { key: string; test: RegExp; prayer: string }

const CATEGORIES: Category[] = [
  {
    key: 'healing',
    test: /\b(heal|healing|sick|sickness|illness|ill\b|cancer|surgery|operation|hospital|recovery|pain|disease|diagnos)/i,
    prayer: 'Lord Jesus, you went about healing every sickness and disease. Lay your gentle hand on this illness, ease the pain, and restore strength in your own good time. Mary, Health of the Sick, pray for them.',
  },
  {
    key: 'bereavement',
    test: /\b(death|died|passed away|funeral|rip\b|rest in peace|deceased|late (?:father|mother|husband|wife|son|daughter|brother|sister)|grief|mourn)/i,
    prayer: 'Eternal rest grant unto them, O Lord, and let perpetual light shine upon them. May their soul, and the souls of all the faithful departed, through the mercy of God, rest in peace. Amen.',
  },
  {
    key: 'thanksgiving',
    test: /\b(thank|thanksgiving|grateful|gratitude|blessed me|answered|testimony|graduat)/i,
    prayer: 'We praise you, Lord, for your goodness, which endures forever. Thank you for this blessing. Keep this grateful heart close to you always.',
  },
  {
    key: 'family',
    test: /\b(marriage|husband|wife|spouse|divorce|reconcil|family|children|child|son|daughter|parent|mother|father)\b/i,
    prayer: 'Holy Family of Nazareth, watch over this family. Where there is division, bring peace; where there is distance, bring love; where there is worry, bring your quiet trust.',
  },
  {
    key: 'work',
    test: /\b(job|work|career|business|interview|promotion|finance|money|debt|poverty|unemploy|visa|travel document)/i,
    prayer: 'Lord, provider of every good gift, open a door where there seems to be none. Give wisdom for the next step, and peace while you wait on it.',
  },
  {
    key: 'exams',
    test: /\b(exam|exams|school|university|study|studies|result|wass?ce|jamb|graduat|admission)/i,
    prayer: 'Holy Spirit, Spirit of wisdom and understanding, steady this mind and calm this heart. Whatever the result, may it lead to what is truly good.',
  },
  {
    key: 'vocation',
    test: /\b(vocation|priesthood|seminary|religious life|sister(?:hood)?|convent|discern)/i,
    prayer: 'Lord of the harvest, you call whom you choose. Make this calling clear, and give the courage to answer it, whatever it turns out to be.',
  },
  {
    key: 'conversion',
    test: /\b(faith|conversion|convert|return to (?:the )?church|back(?:slid|slide)|prodigal|addiction|habit|sin\b|temptation)/i,
    prayer: 'Good Shepherd, you leave the ninety-nine for the one. Go out and find what is lost here, and bring it home to you.',
  },
  {
    key: 'travel',
    test: /\b(travel|journey|flight|relocat|immigra|abroad|safe trip)/i,
    prayer: 'Lord, you walked every road with your disciples. Go before this journey, keep watch along the way, and bring it to a safe and peaceful end.',
  },
]

const DEFAULT = 'Lord, you already know what is in this heart before it is even spoken. Hold this intention close, in your own time and in your own way.'

export function shortPrayerFor(body: string): { category: string; prayer: string } {
  const hit = CATEGORIES.find((c) => c.test.test(body))
  return hit ? { category: hit.key, prayer: hit.prayer } : { category: 'general', prayer: DEFAULT }
}
