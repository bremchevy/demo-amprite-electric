import { Phone, ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { services } from '../lib/data'
import { PHONE, PHONE_HREF, scrollToId } from '../lib/utils'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 pt-24 text-cream">
      <div className="grid-lines-dark mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="font-display mt-8 max-w-sm text-3xl font-light leading-tight tracking-tight">
              Keeping Nashville <em className="italic text-gold">switched on</em> since 1961.
            </p>
            <a
              href={PHONE_HREF}
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gold py-2 pl-2 pr-6 font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-gold-300"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              {PHONE}
            </a>
          </div>
          <nav aria-label="Services" className="md:col-span-4">
            <p className="eyebrow text-cream/40">Services</p>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId('services')
                    }}
                    className="group inline-flex items-center gap-2 text-cream/75 transition hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-4" />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="eyebrow text-cream/40">Service area</p>
            <p className="mt-6 text-cream/75">Serving Nashville &amp; surrounding areas</p>
            <p className="eyebrow mt-10 text-cream/40">Hours</p>
            <p className="mt-6 text-cream/75">Emergency line 24/7</p>
            <p className="text-cream/50">Scheduled work by appointment</p>
          </div>
        </div>

        <div
          className="font-display pointer-events-none select-none pb-[5vw] pt-8 text-center text-[19vw] font-light leading-[0.8] tracking-tightest text-outline"
          aria-hidden
        >
          Amprite
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 text-sm text-cream/50 md:flex-row">
          <p className="text-center md:text-left">
            Concept preview created by Brem Chevy (Zynra Studio). Demo only — no real enquiries are collected.
          </p>
          <button
            type="button"
            onClick={() => scrollToId('top')}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-cream/70 transition hover:border-gold hover:text-gold"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
