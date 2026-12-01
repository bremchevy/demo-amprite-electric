import { motion } from 'framer-motion'
import { ArrowRight, Calculator, ShieldCheck, Zap, ChevronDown } from 'lucide-react'
import Circuit from './Circuit'
import { useCountUp } from './useCountUp'
import { scrollToId, yearsInBusiness, PHONE, PHONE_HREF, ease } from '../lib/utils'

const line = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1.1, ease, delay: 0.15 + i * 0.12 } }),
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
})

function Stat({ value, suffix, label, sub, delay }) {
  return (
    <div className="group relative">
      <div className="font-display whitespace-nowrap text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-none tracking-tight text-cream">
        {value}
        <span className="text-gold">{suffix}</span>
      </div>
      <div className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/80">{label}</div>
      <div className="mt-0.5 text-xs text-cream/45">{sub}</div>
      <span
        className="absolute -left-4 top-1 hidden h-[calc(100%-0.5rem)] w-px bg-gradient-to-b from-gold/60 to-transparent sm:block"
        aria-hidden
        style={{ animationDelay: `${delay}ms` }}
      />
    </div>
  )
}

function Emblem() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[30rem]">
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(242,176,30,.28),transparent_62%)] blur-2xl" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="ring-text" d="M200,200 m-158,0 a158,158 0 1,1 316,0 a158,158 0 1,1 -316,0" />
          <linearGradient id="bolt-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe08a" />
            <stop offset="0.55" stopColor="#f2b01e" />
            <stop offset="1" stopColor="#c98a06" />
          </linearGradient>
          <filter id="bolt-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="spin-slow" style={{ transformOrigin: '200px 200px' }}>
          <text className="fill-cream/50 text-[13px] font-semibold uppercase" letterSpacing="7.2">
            <textPath href="#ring-text">
              Amprite Electric Company · Nashville, Tennessee · Since 1961 ·
            </textPath>
          </text>
        </g>
        <circle cx="200" cy="200" r="182" fill="none" stroke="rgba(255,255,255,.08)" />
        <g className="spin-slower" style={{ transformOrigin: '200px 200px' }}>
          <circle cx="200" cy="200" r="132" fill="none" stroke="rgba(242,176,30,.45)" strokeDasharray="2 10" />
          <circle cx="200" cy="68" r="4" fill="#f2b01e" />
        </g>
        <circle cx="200" cy="200" r="112" fill="rgba(13,33,55,.85)" stroke="rgba(255,255,255,.1)" />
        <circle cx="200" cy="200" r="96" fill="none" stroke="rgba(242,176,30,.18)" />
        <path
          className="bolt-flicker"
          d="M214 120 152 212h44l-12 70 64-96h-44z"
          fill="url(#bolt-g)"
          filter="url(#bolt-glow)"
        />
      </svg>

      <div
        className="float-slow absolute -left-3 -top-4 w-44 rounded-2xl border border-white/10 bg-navy-800/80 p-3 shadow-2xl backdrop-blur-xl sm:-left-10 sm:top-[12%] sm:w-56 sm:p-4"
        style={{ '--r': '-2deg' }}
      >
        <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-emerald-300">
          <span className="live-dot relative h-2 w-2 rounded-full bg-emerald-400" />
          Emergency line open
        </div>
        <a href={PHONE_HREF} className="mt-2 block font-display text-xl text-cream transition hover:text-gold sm:text-2xl">
          {PHONE}
        </a>
        <p className="mt-1 text-xs text-cream/50">Answered 24 hours, 7 days</p>
      </div>

      <div
        className="float-slower absolute -right-3 top-[54%] w-40 rounded-2xl border border-white/10 bg-cream/95 p-3 text-navy shadow-2xl sm:-right-8 sm:top-[46%] sm:w-52 sm:p-4"
        style={{ '--r': '2deg' }}
      >
        <ShieldCheck className="h-6 w-6 text-gold-600" aria-hidden />
        <p className="mt-2 text-sm font-semibold">Licensed &amp; insured</p>
        <p className="text-xs text-navy/60">Permits pulled. Work backed.</p>
      </div>

      <button
        type="button"
        onClick={() => scrollToId('estimator')}
        className="float-slowest group absolute -bottom-6 -left-3 flex sm:bottom-[4%] sm:left-[10%] items-center gap-3 rounded-2xl border border-gold/40 bg-navy-950/80 px-4 py-3 text-left shadow-2xl backdrop-blur-xl transition hover:border-gold"
        style={{ '--r': '-1deg' }}
      >
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-navy">
          <Calculator className="h-5 w-5" aria-hidden />
        </span>
        <span>
          <span className="block text-sm font-semibold text-cream">Instant ballpark</span>
          <span className="block text-xs text-cream/55">Price your job in 20 seconds</span>
        </span>
        <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" aria-hidden />
      </button>
    </div>
  )
}

export default function Hero() {
  const years = useCountUp(yearsInBusiness(), { duration: 2200, delay: 700 })
  const hours = useCountUp(24, { duration: 1800, delay: 850 })
  const pct = useCountUp(100, { duration: 2000, delay: 1000 })

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden bg-navy pb-20 pt-32 text-cream sm:-mt-[4.5rem] lg:pb-16 lg:pt-28"
    >
      <div className="grid-lines-dark mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <Circuit className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute -right-40 top-1/3 h-[40rem] w-[40rem] rounded-full bg-gold/10 blur-[120px]"
        aria-hidden
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p {...fadeUp(0.05)} className="eyebrow text-gold">
            <Zap className="h-3.5 w-3.5" fill="currentColor" aria-hidden />
            Family-run · Nashville, Tennessee
          </motion.p>

          <h1
            id="hero-title"
            className="font-display mt-6 text-[clamp(3.1rem,7.8vw,7rem)] font-light leading-[0.9] tracking-tightest"
          >
            {["Nashville's", 'Electricians'].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" variants={line} initial="hidden" animate="show" custom={i}>
                  {w}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span className="block" variants={line} initial="hidden" animate="show" custom={2}>
                Since{' '}
                <em className="relative font-normal italic text-gold [font-variation-settings:'opsz'_144,'SOFT'_100]">
                  1961
                  <svg
                    className="absolute -bottom-[0.08em] left-0 h-[0.18em] w-full"
                    viewBox="0 0 300 20"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <motion.path
                      d="M4 14 C 80 2, 180 2, 296 10"
                      fill="none"
                      stroke="#f2b01e"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease, delay: 1.1 }}
                    />
                  </svg>
                </em>
              </motion.span>
            </span>
          </h1>

          <motion.p {...fadeUp(0.6)} className="mt-7 max-w-xl text-lg leading-relaxed text-cream/70 sm:text-xl">
            A family-run Nashville electrical contractor since 1961. Honest pricing, tidy work and licensed
            electricians who treat your home or business like their own, day or night.
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => scrollToId('quote')} className="btn-gold shine group !px-7 !py-4 text-base">
              Get a Free Quote
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollToId('estimator')}
              className="btn-ghost-light group !px-7 !py-4 text-base"
            >
              <Calculator className="h-4 w-4 text-gold" aria-hidden />
              Try the Instant Estimator
            </button>
          </motion.div>

          <motion.dl
            {...fadeUp(0.9)}
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-7 sm:gap-10"
          >
            <div>
              <dt className="sr-only">Years in business</dt>
              <dd>
                <Stat value={years} suffix="+" label="Years" sub="Since 1961" delay={0} />
              </dd>
            </div>
            <div>
              <dt className="sr-only">Emergency availability</dt>
              <dd>
                <Stat value={hours} suffix="/7" label="Emergency" sub="Always answered" delay={150} />
              </dd>
            </div>
            <div>
              <dt className="sr-only">Licensing</dt>
              <dd>
                <Stat value={pct} suffix="%" label="Licensed" sub="& insured" delay={300} />
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          className="relative lg:col-span-5"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.4 }}
        >
          <Emblem />
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId('services')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-cream/50 transition hover:text-gold md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label="Scroll to services"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
          <ChevronDown className="h-4 w-4" aria-hidden />
        </motion.span>
      </motion.button>
    </section>
  )
}
