'use client'

const features = [
  {
    num: '01',
    icon: '🖥️',
    title: 'High-End PC Stations',
    desc: 'Cutting-edge gaming PCs built for maximum performance. High refresh-rate monitors, premium peripherals, and whisper-quiet builds for total immersion.',
    tag: 'POWERED UP',
    color: 'cyan',
  },
  {
    num: '02',
    icon: '🎮',
    title: 'PlayStation 5 Consoles',
    desc: 'Full PS5 gaming stations with a complete AAA library. DualSense haptic feedback, 4K HDR — the console experience at its absolute best.',
    tag: 'NEXT-GEN',
    color: 'violet',
  },
  {
    num: '03',
    icon: '🏆',
    title: 'Membership Plans',
    desc: 'Affordable membership tiers designed for passionate gamers. Get more hours, better rates, and exclusive access to new releases with our plans.',
    tag: 'SAVE MORE',
    color: 'gold',
  },
  {
    num: '04',
    icon: '🌟',
    title: 'Friendly & Welcoming Staff',
    desc: 'Our team is passionate about gaming. Expect warm hospitality, game recommendations, and a true community feel every time you visit.',
    tag: '5-STAR SERVICE',
    color: 'cyan',
  },
  {
    num: '05',
    icon: '🎯',
    title: 'Curated Game Library',
    desc: 'From blockbuster AAA titles to fan favourites — GTA V, Resident Evil, Ghost of Tsushima, Spider-Man, God of War, FC24 and many more.',
    tag: '50+ TITLES',
    color: 'violet',
  },
  {
    num: '06',
    icon: '⚡',
    title: 'Prime Location',
    desc: 'Conveniently located in Baranagar, Kolkata. Easy access, great ambience, and a space built for long, immersive gaming sessions.',
    tag: 'BARANAGAR, KOL',
    color: 'gold',
  },
]

const tagColors = {
  cyan: 'bg-[rgba(0,240,255,0.07)] border-[rgba(0,240,255,0.2)] text-accent',
  violet: 'bg-[rgba(123,47,255,0.07)] border-[rgba(123,47,255,0.2)] text-[#a78bfa]',
  gold: 'bg-[rgba(255,209,102,0.07)] border-[rgba(255,209,102,0.2)] text-gold',
}
const iconColors = {
  cyan: 'bg-[rgba(0,240,255,0.07)] border-[rgba(0,240,255,0.18)]',
  violet: 'bg-[rgba(123,47,255,0.07)] border-[rgba(123,47,255,0.18)]',
  gold: 'bg-[rgba(255,209,102,0.07)] border-[rgba(255,209,102,0.18)]',
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-[2] py-28 px-[5%] bg-gradient-to-b from-transparent via-[rgba(11,15,26,0.6)] to-transparent">
      {/* Section Header */}
      <div className="text-center mb-16 reveal">
        <span className="font-mono text-[11px] tracking-[4px] text-accent uppercase block mb-4">// The Setup</span>
        <h2 className="font-rajdhani font-bold text-white leading-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
          The <span className="gradient-text">Ultimate</span> Gaming Experience
        </h2>
        <div className="section-line" />
      </div>

      {/* Grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.08)]"
      >
        {features.map((f, i) => (
          <div
            key={f.num}
            className={`reveal reveal-delay-${(i % 3) + 1} group bg-card p-10 relative overflow-hidden transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,240,255,0.08)]`}
          >
            {/* Hover glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,240,255,0.04)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

            <span className="absolute top-6 right-6 font-mono text-[11px] text-[rgba(0,240,255,0.25)] tracking-[1px]">
              {f.num}
            </span>

            <div
              className={`clip-skew-sm w-[52px] h-[52px] ${iconColors[f.color]} border flex items-center justify-center text-2xl mb-6`}
            >
              {f.icon}
            </div>

            <h3 className="font-rajdhani font-bold text-[22px] tracking-[0.5px] text-white mb-3 relative z-[1]">
              {f.title}
            </h3>
            <p className="text-[14px] text-muted leading-[1.75] relative z-[1]">{f.desc}</p>

            <span className={`inline-block mt-5 px-3 py-[3px] border font-mono text-[10px] tracking-[2px] ${tagColors[f.color]} relative z-[1]`}>
              {f.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
