'use client'

export default function Ticker() {
  const items = [
    '🎮 PS5 Gaming',
    'High-End PC Setups',
    'AAA Titles',
    'Memberships Available',
    'Rated 5.0 ⭐',
    'Open from 5 PM',
    'Baranagar · Kolkata',
    '🎄 Now Open',
  ]

  const doubled = [...items, ...items]

  return (
    <div
      className="overflow-hidden border-b border-[rgba(0,240,255,0.1)] bg-[rgba(0,240,255,0.04)] py-[10px] relative z-[3]"
      style={{ marginTop: '72px' }}
    >
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-4 px-8 font-mono text-[11px] tracking-[3px] text-accent uppercase whitespace-nowrap"
          >
            {item}
            <span className="text-violet">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
