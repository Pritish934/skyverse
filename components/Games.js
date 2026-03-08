'use client'

const games = [
  { title: 'GTA V', platform: 'PC / PS5', icon: '🕹️', accent: false },
  { title: 'Resident Evil', platform: 'PS5', icon: '🧟', accent: false },
  { title: 'Ghost of Tsushima', platform: 'PS5', icon: '🗡️', accent: false },
  { title: 'Spider-Man', platform: 'PS5', icon: '🕷️', accent: true },
  { title: 'God of War', platform: 'PS5', icon: '⚡', accent: false },
  { title: 'FC 24', platform: 'PS5 / PC', icon: '⚽', accent: false },
  { title: 'Call of Duty', platform: 'PC', icon: '🔫', accent: false },
  { title: 'Gran Turismo 7', platform: 'PS5', icon: '🏎️', accent: true },
  { title: 'Mortal Kombat', platform: 'PS5', icon: '🤺', accent: false },
  { title: 'Horizon FW', platform: 'PS5', icon: '🏹', accent: false },
]

const ps5Games = [
  'GTA V', 'Spider-Man', 'Resident Evil',
  'God of War', 'Ghost of Tsushima', 'FC 24',
  'Gran Turismo 7', '& Many More',
]

export default function Games() {
  const doubled = [...games, ...games]

  return (
    <section id="games" className="relative z-[2] py-28 px-[5%]">
      {/* Header */}
      <div className="text-center mb-16 reveal">
        <span className="font-mono text-[11px] tracking-[4px] text-accent uppercase block mb-4">// Library</span>
        <h2 className="font-rajdhani font-bold text-white leading-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
          Massive <span className="gradient-text">Game</span> Collection
        </h2>
        <div className="section-line" />
      </div>

      {/* Marquee */}
      <div className="reveal overflow-hidden relative mx-[-5%]">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg to-transparent z-[2] pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg to-transparent z-[2] pointer-events-none" />

        <div className="marquee-track py-5">
          {doubled.map((game, i) => (
            <div
              key={i}
              className={`group flex-shrink-0 w-[175px] h-[235px] border flex flex-col items-center justify-end pb-5 relative overflow-hidden cursor-default transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] ${
                game.accent
                  ? 'bg-[rgba(123,47,255,0.07)] border-[rgba(123,47,255,0.2)] hover:border-violet'
                  : 'bg-card border-[rgba(0,240,255,0.1)] hover:border-accent'
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center text-[60px] opacity-[0.12]">
                {game.icon}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-[rgba(14,22,40,0.95)] to-transparent" />
              <span className="relative z-[1] font-rajdhani font-bold text-[13px] tracking-[0.5px] text-white text-center">
                {game.title}
              </span>
              <span className={`relative z-[1] font-mono text-[10px] tracking-[2px] mt-1 ${game.accent ? 'text-[#a78bfa]' : 'text-accent'}`}>
                {game.platform}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* PS5 Showcase */}
      <div className="reveal mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* PS5 Visual */}
        <div
          className="corner-bracket relative bg-card border border-[rgba(0,240,255,0.1)] flex items-center justify-center min-h-[280px] overflow-hidden"
          style={{ boxShadow: '0 0 60px rgba(0,240,255,0.06)' }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.08)_0%,transparent_70%)]" />
          <span
            className="relative z-[1] font-rajdhani font-bold text-[86px] leading-none gradient-text"
            style={{ filter: 'drop-shadow(0 0 40px rgba(0,240,255,0.5))' }}
          >
            PS5
          </span>
          {/* Decorative rings */}
          <div className="absolute inset-6 rounded-full border border-[rgba(0,240,255,0.06)] pointer-events-none" />
          <div className="absolute inset-12 rounded-full border border-[rgba(0,240,255,0.04)] pointer-events-none" />
        </div>

        {/* PS5 Info */}
        <div>
          <h3 className="font-rajdhani font-bold text-[34px] text-white mb-4">
            PlayStation 5 Gaming
          </h3>
          <p className="text-[15px] text-muted leading-[1.75] mb-7">
            Experience next-generation gaming at its finest. Our PS5 stations are fully loaded with the latest titles and DualSense controllers for the most immersive experience possible.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {ps5Games.map((g) => (
              <div
                key={g}
                className="group flex items-center gap-3 px-3 py-[9px] bg-[rgba(0,240,255,0.04)] border border-[rgba(0,240,255,0.1)] font-rajdhani font-semibold text-[14px] tracking-[0.5px] text-[#e8eaf6] transition-all duration-200 hover:border-accent hover:text-accent cursor-default"
              >
                <span className="text-accent text-[10px]">▸</span>
                {g}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
