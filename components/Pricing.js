'use client'

const plans = [
  {
    name: 'Walk-In',
    tagline: 'Just show up and play, no commitment needed.',
    price: '40',
    unit: '/ hr',
    badge: null,
    features: [
      { text: 'PC Gaming Station', highlight: true },
      { text: 'Any available game', highlight: true },
      { text: 'Headset & peripherals', highlight: false },
      { text: 'No prior booking needed', highlight: false },
    ],
    featured: false,
  },
  {
    name: 'Membership',
    tagline: 'Best value for the regular gamer.',
    price: '30',
    unit: '/ hr',
    badge: 'Most Popular',
    features: [
      { text: 'PC Gaming Station', highlight: true },
      { text: 'All AAA game titles', highlight: true },
      { text: 'Priority seating', highlight: true },
      { text: 'Discounted hourly rates', highlight: true },
      { text: 'Members-only benefits', highlight: false },
    ],
    featured: true,
  },
  {
    name: 'PS5 Session',
    tagline: 'Next-gen console experience.',
    price: '60',
    unit: '/ hr',
    badge: null,
    features: [
      { text: 'Dedicated PS5 Station', highlight: true },
      { text: 'Full PS5 game library', highlight: true },
      { text: 'DualSense controller', highlight: true },
      { text: '4K HDR display', highlight: false },
    ],
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative z-[2] py-28 px-[5%] bg-gradient-to-b from-transparent via-[rgba(11,15,26,0.5)] to-transparent">
      {/* Header */}
      <div className="text-center mb-16 reveal">
        <span className="font-mono text-[11px] tracking-[4px] text-accent uppercase block mb-4">// Rates</span>
        <h2 className="font-rajdhani font-bold text-white leading-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
          Choose Your <span className="gradient-text">Session</span>
        </h2>
        <div className="section-line" />
      </div>

      {/* Cards */}
      <div className="reveal max-w-[880px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.08)]">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative overflow-hidden p-10 transition-all duration-300 ${
              plan.featured
                ? 'featured-card md:-translate-y-2 shadow-[0_0_60px_rgba(0,240,255,0.12)]'
                : 'bg-card'
            }`}
          >
            {plan.badge && (
              <span className="clip-skew-sm inline-block px-3 py-[3px] bg-gradient-to-r from-accent to-violet font-mono text-[10px] tracking-[2px] text-bg font-bold uppercase mb-5">
                {plan.badge}
              </span>
            )}

            <h3 className="font-rajdhani font-bold text-[22px] tracking-[2px] uppercase text-white mb-2 relative z-[1]">
              {plan.name}
            </h3>
            <p className="text-[13px] text-muted relative z-[1]">{plan.tagline}</p>

            {/* Price */}
            <div className="flex items-baseline gap-1 my-6 relative z-[1]">
              <span className="font-rajdhani text-[20px] text-muted">₹</span>
              <span className={`font-rajdhani font-bold text-[52px] leading-none ${plan.featured ? 'gradient-text' : 'text-white'}`}>
                {plan.price}
              </span>
              <span className="font-mono text-[11px] text-muted tracking-[1px]">{plan.unit}</span>
            </div>

            <div className="h-px bg-[rgba(0,240,255,0.1)] my-6 relative z-[1]" />

            <ul className="flex flex-col gap-3 mb-8 relative z-[1]">
              {plan.features.map((f) => (
                <li key={f.text} className={`flex items-center gap-3 text-[14px] ${f.highlight ? 'text-[#e8eaf6]' : 'text-muted'}`}>
                  <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.25)] text-accent text-[11px]">
                    ✓
                  </span>
                  {f.text}
                </li>
              ))}
            </ul>

            <a
              href="tel:08334923967"
              className={`clip-skew-sm block text-center py-[13px] font-rajdhani font-bold text-[13px] tracking-[2px] uppercase no-underline transition-all duration-300 relative z-[1] ${
                plan.featured
                  ? 'bg-gradient-to-r from-accent to-violet text-bg hover:shadow-glow'
                  : 'border border-[rgba(0,240,255,0.2)] text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {plan.name === 'Walk-In' ? 'Walk In Now' : plan.name === 'PS5 Session' ? 'Book PS5' : 'Get Membership'}
            </a>
          </div>
        ))}
      </div>

      <p className="text-center mt-6 font-mono text-[11px] tracking-[2px] text-muted">
        * CALL US FOR CURRENT PRICING &amp; MEMBERSHIP DETAILS · 083349 23967
      </p>
    </section>
  )
}
