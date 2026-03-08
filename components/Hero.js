'use client'
import { useEffect, useState } from 'react'

const GAMES = ['GTA V', 'RE8', 'GoT', 'FC24', 'SPIDER-MAN', 'GOW']

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const now = new Date()
    setIsOpen(now.getHours() >= 17)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-[5%] pt-16 pb-16 overflow-hidden"
    >
      {/* Orbs */}
      <div
        className="pointer-events-none absolute rounded-full animate-float1"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(123,47,255,0.22) 0%, transparent 70%)',
          filter: 'blur(80px)',
          top: -100, right: -100,
        }}
      />
      <div
        className="pointer-events-none absolute rounded-full animate-float2"
        style={{
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(0,240,255,0.18) 0%, transparent 70%)',
          filter: 'blur(80px)',
          bottom: 0, left: '10%',
        }}
      />

      {/* Left Content */}
      <div className="relative z-[2] max-w-[680px] w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-[rgba(0,240,255,0.2)] px-4 py-[6px] mb-7 font-mono text-[11px] tracking-[3px] text-accent uppercase">
          <span
            className="w-[6px] h-[6px] rounded-full bg-accent animate-pulse-dot"
            style={{ boxShadow: '0 0 8px var(--accent)' }}
          />
          {isOpen ? 'Now Open · Baranagar, Kolkata' : 'Opens 5 PM · Baranagar, Kolkata'}
        </div>

        {/* Title */}
        <h1 className="font-rajdhani font-bold leading-[0.95] mb-3" style={{ fontSize: 'clamp(58px, 9vw, 104px)' }}>
          <span className="block text-white">Enter</span>
          <span
            className="block relative glitch-text gradient-text"
            data-text="Skyverse"
            style={{ filter: 'drop-shadow(0 0 30px rgba(0,240,255,0.5))' }}
          >
            Skyverse
          </span>
          <span className="block text-gold font-medium tracking-[6px]" style={{ fontSize: '0.42em' }}>
            Gaming Café
          </span>
        </h1>

        <p className="text-[16px] text-muted leading-[1.75] mt-7 mb-10 max-w-[460px]">
          Kolkata&apos;s premier gaming destination. PS5 consoles, high-performance PCs, and an unrivalled library of AAA titles — all in one electrifying space.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 items-center">
          <a
            href="tel:08334923967"
            className="clip-skew inline-flex items-center gap-3 px-8 py-[15px] bg-gradient-to-r from-accent to-violet font-rajdhani font-bold text-[14px] tracking-[2px] uppercase text-bg no-underline hover:-translate-y-[2px] hover:shadow-glow-lg transition-all duration-300"
          >
            <span>📞</span> Call to Book
          </a>
          <a
            href="#games"
            onClick={e => { e.preventDefault(); document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="clip-skew inline-flex items-center gap-3 px-8 py-[15px] border border-[rgba(255,255,255,0.18)] font-rajdhani font-semibold text-[14px] tracking-[2px] uppercase text-[#e8eaf6] no-underline hover:border-accent hover:text-accent transition-all duration-300"
          >
            <span>🎮</span> Explore Games
          </a>
        </div>

        {/* Stats */}
        <div className="flex gap-12 mt-14 pt-10 border-t border-[rgba(0,240,255,0.1)]">
          {[
            { val: '5.0', label: '⭐ Google Rating' },
            { val: 'PS5', label: '+ PC Stations' },
            { val: 'AAA', label: 'Game Library' },
          ].map(({ val, label }) => (
            <div key={val}>
              <span className="block font-rajdhani font-bold text-[38px] leading-tight gradient-text">{val}</span>
              <span className="font-mono text-[10px] tracking-[2px] text-muted uppercase">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Visual */}
      <div className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 z-[2]">
        {/* Floating badge top */}
        <div className="absolute -top-6 right-10 z-10 animate-floatbadge px-3 py-2 bg-[rgba(6,8,16,0.9)] border border-[rgba(0,240,255,0.2)] backdrop-blur-md font-mono text-[10px] tracking-[1px] text-accent whitespace-nowrap">
          ◈ PS5 + PC AVAILABLE
        </div>

        {/* Screen Mockup */}
        <div
          className="corner-bracket relative w-[420px] h-[280px] bg-card border border-[rgba(0,240,255,0.15)] rounded-md overflow-hidden"
          style={{ boxShadow: '0 0 60px rgba(0,240,255,0.12), 0 30px 80px rgba(0,0,0,0.5)' }}
        >
          {/* Scanlines */}
          <div className="screen-lines absolute inset-0 z-[2] pointer-events-none" />

          {/* Content */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] to-[#0d1428] p-4 z-[1]">
            <div className="grid grid-cols-3 gap-2 h-full">
              {GAMES.map((game, i) => (
                <div
                  key={game}
                  className={`
                    rounded flex flex-col items-center justify-center border font-rajdhani font-semibold text-[11px] tracking-wide animate-gamepulse
                    ${i === 4
                      ? 'col-span-2 bg-[rgba(123,47,255,0.1)] border-[rgba(123,47,255,0.3)] text-violet'
                      : 'bg-[rgba(0,240,255,0.05)] border-[rgba(0,240,255,0.12)] text-accent'
                    }
                  `}
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  {game}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating badge bottom */}
        <div className="absolute -bottom-5 -left-3 z-10 animate-floatbadge2 px-3 py-2 bg-[rgba(6,8,16,0.9)] border border-[rgba(255,209,102,0.25)] backdrop-blur-md font-mono text-[10px] tracking-[1px] text-gold whitespace-nowrap">
          ✦ 5.0 RATED · GOOGLE
        </div>
      </div>
    </section>
  )
}
