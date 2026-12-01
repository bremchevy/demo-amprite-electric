import { Zap } from 'lucide-react'

const items = ['Panel Upgrades', 'EV Chargers', 'Generators', 'Lighting', 'Emergency Repairs']

function Row({ outline = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden>
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`font-display px-6 text-[clamp(1.8rem,4vw,3.4rem)] font-light uppercase leading-none tracking-tight sm:px-10 ${
              outline ? 'text-outline italic' : i % 2 ? 'italic' : ''
            }`}
          >
            {t}
          </span>
          <Zap className={`h-6 w-6 shrink-0 sm:h-8 sm:w-8 ${outline ? 'text-gold/40' : ''}`} fill="currentColor" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section aria-label="What we do" className="relative z-10 overflow-hidden bg-navy">
      <p className="sr-only">Panel upgrades • EV chargers • Generators • Lighting • Emergency repairs</p>
      <div className="marquee -mx-4 -rotate-[1.2deg] bg-gold py-5 text-navy shadow-[0_20px_50px_-20px_rgba(242,176,30,.6)] sm:py-6">
        <div className="marquee-track flex w-max">
          <Row />
          <Row />
        </div>
      </div>
      <div className="marquee -mx-4 -mt-1 rotate-[0.6deg] bg-navy-950 py-3 text-cream">
        <div className="marquee-track marquee-reverse flex w-max">
          <Row outline />
          <Row outline />
        </div>
      </div>
    </section>
  )
}
