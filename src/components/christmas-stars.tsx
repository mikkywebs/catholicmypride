// A fixed (not time-seeded) pseudo-random value in [0, 1), so rendering stays pure/repeatable.
const pseudo = (seed: number) => { const x = Math.sin(seed * 12.9898) * 43_758.5453; return x - Math.floor(x) }

/**
 * A few gold stars drifting down the page, for the run-up to Christmas and the Christmas season
 * itself. Purely decorative (aria-hidden, never catches a click or a tap) and separate from the
 * season ribbon/banner above: it doesn't touch that arrangement, just adds a festive touch over it.
 */
export function ChristmasStars() {
  const stars = Array.from({ length: 18 }, (_, i) => {
    const left = Math.round(pseudo(i + 1) * 1000) / 10 // 0.0–100.0%
    const size = 10 + Math.round(pseudo(i + 2) * 12) // 10–22px
    const dur = 16 + Math.round(pseudo(i + 3) * 14) // 16–30s to cross the screen
    const delay = -Math.round(pseudo(i + 4) * dur) // negative, so the sky isn't empty on load
    const drift = Math.round((pseudo(i + 5) - 0.5) * 70) // gentle side-to-side sway
    const twinkle = 1.6 + pseudo(i + 6) * 1.6
    return { key: i, left, size, dur, delay, drift, twinkle }
  })
  return (
    <div aria-hidden="true" className="cmp-stars pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {stars.map((s) => (
        <span
          key={s.key}
          className="cmp-star"
          style={{
            left: `${s.left}%`,
            fontSize: s.size,
            animationDuration: `${s.dur}s, ${s.twinkle}s`,
            animationDelay: `${s.delay}s, ${s.delay}s`,
            ['--drift' as string]: `${s.drift}px`,
          }}
        >★</span>
      ))}
    </div>
  )
}
