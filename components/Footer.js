'use client'

const navLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#games', label: 'Games' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit Us' },
]

const platforms = ['PlayStation 5', 'PC Gaming', 'AAA Titles', 'Multiplayer']

const socials = [
  { label: 'f', title: 'Facebook', href: '#' },
  { label: '◎', title: 'Instagram', href: '#' },
  { label: '▶', title: 'YouTube', href: '#' },
  { label: '☎', title: 'Phone', href: 'tel:08334923967' },
]

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative z-[2] px-[5%] pt-20 pb-10 border-t border-[rgba(0,240,255,0.1)]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="relative w-9 h-9">
              <div className="clip-hex w-full h-full bg-gradient-to-br from-accent to-violet flex items-center justify-center">
                <div className="clip-hex absolute inset-[2px] bg-bg flex items-center justify-center">
                  <span className="font-rajdhani font-bold text-[11px] gradient-text">SV</span>
                </div>
              </div>
            </div>
            <div>
              <div className="font-rajdhani font-bold text-[19px] tracking-[2px] uppercase gradient-text leading-tight">
                Skyverse
              </div>
              <div className="font-mono text-[8px] tracking-[3px] text-muted uppercase leading-tight">
                Gaming Café
              </div>
            </div>
          </div>

          <p className="text-[14px] text-muted leading-[1.75] mb-7 max-w-[280px]">
            Kolkata&apos;s ultimate gaming destination. Premium setups, AAA titles, and a passionate community — all under one roof in Baranagar.
          </p>

          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.title}
                href={s.href}
                title={s.title}
                className="clip-skew-sm w-9 h-9 bg-[rgba(0,240,255,0.05)] border border-[rgba(0,240,255,0.12)] flex items-center justify-center text-muted text-[13px] no-underline hover:bg-[rgba(0,240,255,0.12)] hover:border-accent hover:text-accent transition-all duration-300"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Nav Links */}
        <div>
          <h4 className="font-rajdhani font-bold text-[15px] tracking-[2px] uppercase text-white mb-5">Navigate</h4>
          <ul className="flex flex-col gap-3 list-none">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <button
                  onClick={() => scrollTo(href)}
                  className="flex items-center gap-2 text-[13px] text-muted hover:text-accent transition-colors duration-200 bg-transparent border-none cursor-pointer font-exo"
                >
                  <span className="text-accent text-[9px]">▸</span>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 className="font-rajdhani font-bold text-[15px] tracking-[2px] uppercase text-white mb-5">Quick Info</h4>
          <ul className="flex flex-col gap-3 list-none">
            {[
              { text: '083349 23967', href: 'tel:08334923967' },
              { text: 'Baranagar, Kolkata' },
              { text: 'Opens at 5 PM Daily' },
              { text: '5.0 ⭐ on Google' },
            ].map((item) => (
              <li key={item.text} className="flex items-center gap-2 text-[13px] text-muted">
                <span className="text-accent text-[9px]">▸</span>
                {item.href ? (
                  <a href={item.href} className="text-accent no-underline hover:underline">{item.text}</a>
                ) : item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-[rgba(0,240,255,0.08)]">
        <p className="font-mono text-[11px] text-muted tracking-[1px]">
          © 2025 <span className="text-accent">Skyverse Gaming Café</span>. All rights reserved. Baranagar, Kolkata.
        </p>
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted tracking-[1px]">
          <span className="w-2 h-2 rounded-full bg-[#ff3860] animate-pulse-dot" />
          Closed · Opens 5 PM
        </div>
      </div>
    </footer>
  )
}
