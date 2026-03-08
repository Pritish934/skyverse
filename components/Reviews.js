'use client'

const reviews = [
  {
    name: 'Thundrox',
    initial: 'T',
    meta: '4 months ago · Google Review',
    text: 'Excellent place for passionate gamers! Best experience! High quality gaming setups! Best games!',
  },
  {
    name: 'Rohan Maji',
    initial: 'R',
    meta: '3 months ago · Local Guide',
    text: 'Behaviour of the owner is really good and you can enjoy many AAA titles in PS5 as well as PC.',
  },
  {
    name: 'Chaitanya Bhakare',
    initial: 'C',
    meta: '3 months ago · Google Review',
    text: 'The staff behaviour is really good 👍 You can play all AAA games like GTA V, Resident Evil, Ghost of Tsushima, Spiderman and many more. Their memberships make it much more affordable!',
  },
]

function StarRow({ size = 'sm' }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-gold ${size === 'lg' ? 'text-xl' : 'text-sm'}`}>★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative z-[2] py-28 px-[5%]">
      {/* Header */}
      <div className="text-center mb-16 reveal">
        <span className="font-mono text-[11px] tracking-[4px] text-accent uppercase block mb-4">// Community</span>
        <h2 className="font-rajdhani font-bold text-white leading-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
          What Gamers <span className="gradient-text">Say</span>
        </h2>
        <div className="section-line" />
      </div>

      {/* Review Cards */}
      <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {reviews.map((r) => (
          <div
            key={r.name}
            className="group relative bg-card border border-[rgba(0,240,255,0.1)] p-8 overflow-hidden transition-all duration-300 hover:border-[rgba(0,240,255,0.28)] hover:shadow-[0_10px_40px_rgba(0,240,255,0.07)]"
          >
            {/* Big quote mark */}
            <span className="absolute -top-2 right-4 font-rajdhani text-[100px] leading-none text-[rgba(0,240,255,0.05)] pointer-events-none select-none">
              "
            </span>

            <StarRow />

            <p className="mt-4 mb-6 text-[14px] text-muted leading-[1.75] relative z-[1]">
              &ldquo;{r.text}&rdquo;
            </p>

            <div className="flex items-center gap-3">
              <div className="clip-hex w-10 h-10 bg-gradient-to-br from-violet to-accent flex items-center justify-center font-rajdhani font-bold text-[14px] text-white flex-shrink-0">
                {r.initial}
              </div>
              <div>
                <div className="font-rajdhani font-bold text-[16px] text-white">{r.name}</div>
                <div className="font-mono text-[10px] text-muted tracking-[0.5px] mt-[2px]">{r.meta}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Rating Showcase */}
      <div className="reveal bg-card border border-[rgba(0,240,255,0.1)] flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 py-12 px-8">
        <div className="text-center">
          <div className="font-rajdhani font-bold text-[88px] leading-none gradient-text-gold"
            style={{ filter: 'drop-shadow(0 0 30px rgba(255,209,102,0.3))' }}>
            5.0
          </div>
          <StarRow size="lg" />
          <div className="font-mono text-[11px] tracking-[2px] text-muted uppercase mt-2">Google Rating</div>
        </div>

        <div className="hidden md:block w-px h-20 bg-[rgba(0,240,255,0.1)]" />
        <div className="block md:hidden w-20 h-px bg-[rgba(0,240,255,0.1)]" />

        <div className="text-center md:text-left max-w-[320px]">
          <h3 className="font-rajdhani font-bold text-[26px] text-white mb-3">Perfect Score on Google</h3>
          <p className="text-[14px] text-muted leading-[1.75]">
            Skyverse Gaming Café holds a flawless 5.0 star rating with 9 reviews — a testament to our quality setups, game library, and the warmth of our team.
          </p>
        </div>
      </div>
    </section>
  )
}
