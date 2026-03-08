'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#experience', label: 'Experience' },
    { href: '#games', label: 'Games' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#visit', label: 'Visit Us' },
  ]

  const scrollTo = (id) => {
    setMobileOpen(false)
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] transition-all duration-300 ${
        scrolled
          ? 'h-[60px] bg-[rgba(6,8,16,0.97)] backdrop-blur-xl border-b border-[rgba(0,240,255,0.1)]'
          : 'h-[72px] bg-[rgba(6,8,16,0.8)] backdrop-blur-lg border-b border-[rgba(0,240,255,0.07)]'
      }`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 no-underline">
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
      </Link>

      {/* Desktop Nav */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {links.map(({ href, label }) => (
          <li key={href}>
            <button
              onClick={() => scrollTo(href)}
              className="nav-underline font-rajdhani font-semibold text-[13px] tracking-[2px] uppercase text-muted hover:text-accent transition-colors duration-300 cursor-none bg-transparent border-none"
            >
              {label}
            </button>
          </li>
        ))}
        <li>
          <a
            href="tel:08334923967"
            className="clip-skew-sm inline-block px-5 py-[10px] border border-accent font-rajdhani font-bold text-[12px] tracking-[2px] uppercase text-accent hover:bg-accent hover:text-bg hover:shadow-glow transition-all duration-300 no-underline"
          >
            📞 Book Now
          </a>
        </li>
      </ul>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-[1px] bg-accent transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
        <span className={`block w-6 h-[1px] bg-accent transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-[1px] bg-accent transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-[rgba(6,8,16,0.98)] backdrop-blur-xl border-b border-[rgba(0,240,255,0.1)] flex flex-col py-6 px-[5%] gap-4 md:hidden">
          {links.map(({ href, label }) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className="font-rajdhani font-semibold text-[14px] tracking-[2px] uppercase text-muted hover:text-accent transition-colors text-left bg-transparent border-none cursor-pointer py-2 border-b border-[rgba(0,240,255,0.06)]"
            >
              {label}
            </button>
          ))}
          <a
            href="tel:08334923967"
            className="clip-skew-sm inline-block px-5 py-3 bg-gradient-to-r from-accent to-violet font-rajdhani font-bold text-[13px] tracking-[2px] uppercase text-bg text-center no-underline mt-2"
          >
            📞 083349 23967
          </a>
        </div>
      )}
    </nav>
  )
}
