'use client'
import { useEffect, useState } from 'react'

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

export default function Visit() {
  const [today, setToday] = useState(-1)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const now = new Date()
    setToday(now.getDay())
    setIsOpen(now.getHours() >= 17)
  }, [])

  const info = [
    {
      icon: '📍',
      label: 'Address',
      value: '162, Mondal Para Lane, Bidhan Park, Baranagar, Kolkata – 700090',
    },
    {
      icon: '📞',
      label: 'Phone',
      value: '083349 23967',
      href: 'tel:08334923967',
    },
    {
      icon: '🕔',
      label: 'Hours',
      value: 'Opens at 5:00 PM daily',
    },
    {
      icon: '⭐',
      label: 'Rating',
      value: '5.0 / 5.0 on Google Maps',
    },
  ]

  return (
    <section id="visit" className="relative z-[2] py-28 px-[5%] bg-gradient-to-b from-transparent via-[rgba(11,15,26,0.6)] to-transparent">
      {/* Header */}
      <div className="text-center mb-16 reveal">
        <span className="font-mono text-[11px] tracking-[4px] text-accent uppercase block mb-4">// Location</span>
        <h2 className="font-rajdhani font-bold text-white leading-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
          Find <span className="gradient-text">Us</span> Here
        </h2>
        <div className="section-line" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Info Panel */}
        <div className="reveal bg-card border border-[rgba(0,240,255,0.1)] p-10">
          <h3 className="font-rajdhani font-bold text-[26px] text-white mb-8 flex items-center gap-3">
            <span className="w-1 h-7 bg-gradient-to-b from-accent to-violet flex-shrink-0" />
            Café Info
          </h3>

          <div className="flex flex-col divide-y divide-[rgba(0,240,255,0.08)]">
            {info.map((item) => (
              <div key={item.label} className="flex gap-4 py-5">
                <div className="w-10 h-10 flex-shrink-0 bg-[rgba(0,240,255,0.05)] border border-[rgba(0,240,255,0.1)] flex items-center justify-center text-base">
                  {item.icon}
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[2px] text-accent uppercase mb-1">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="font-rajdhani font-semibold text-[16px] text-accent no-underline hover:underline">
                      {item.value}
                    </a>
                  ) : (
                    <div className="font-rajdhani font-semibold text-[16px] text-[#e8eaf6]">{item.value}</div>
                  )}

                  {/* Days grid under Hours */}
                  {item.label === 'Hours' && (
                    <div className="grid grid-cols-7 gap-[3px] mt-3">
                      {DAYS.map((d, i) => (
                        <div
                          key={d}
                          className={`flex flex-col items-center py-2 border text-center transition-all duration-200 ${
                            i === today
                              ? 'bg-[rgba(0,240,255,0.14)] border-accent shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                              : 'bg-[rgba(0,240,255,0.04)] border-[rgba(0,240,255,0.1)]'
                          }`}
                        >
                          <span className={`font-mono text-[8px] tracking-[0.5px] block mb-1 ${i === today ? 'text-accent' : 'text-muted'}`}>
                            {d}
                          </span>
                          <span className={`w-[5px] h-[5px] rounded-full mx-auto ${i === today ? 'bg-accent' : 'bg-[rgba(0,240,255,0.3)]'}`} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Status */}
          <div className={`mt-6 flex items-center gap-3 px-4 py-3 border font-mono text-[11px] tracking-[2px] uppercase ${
            isOpen
              ? 'bg-[rgba(0,255,136,0.06)] border-[rgba(0,255,136,0.2)] text-[#00ff88]'
              : 'bg-[rgba(255,56,96,0.06)] border-[rgba(255,56,96,0.2)] text-[#ff3860]'
          }`}>
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot"
              style={{ background: isOpen ? '#00ff88' : '#ff3860' }}
            />
            {isOpen ? 'Currently Open · Closes Late' : 'Currently Closed · Opens 5 PM'}
          </div>
        </div>

        {/* Map */}
        <div className="reveal relative bg-card border border-[rgba(0,240,255,0.1)] overflow-hidden h-[440px]">
          <iframe
            src="https://maps.google.com/maps?q=162+Mondal+Para+Lane+Baranagar+Kolkata&output=embed&z=16"
            className="w-full h-full border-none"
            style={{ filter: 'invert(90%) hue-rotate(180deg) saturate(0.65) brightness(0.8)', opacity: 0.85 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Skyverse Gaming Café Location"
          />

          {/* Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[rgba(0,240,255,0.04)] to-transparent" />

          {/* Pin info */}
          <div className="absolute bottom-4 right-4 bg-[rgba(6,8,16,0.92)] border border-[rgba(0,240,255,0.15)] px-4 py-3 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-[1px] text-accent mb-1">📍 SKYVERSE GAMING CAFÉ</p>
            <span className="font-rajdhani font-semibold text-[13px] text-[#e8eaf6]">Baranagar, Kolkata</span>
          </div>

          {/* Corner brackets */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-accent pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-accent pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
