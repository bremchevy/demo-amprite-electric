import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { House, Building2, Siren, CalendarClock, Check, ArrowRight, Info, Clock3 } from 'lucide-react'
import { SectionHeading, Reveal } from './Reveal'
import AnimatedNumber from './AnimatedNumber'
import { estimate, estimatorServices } from '../lib/data'
import { usd } from '../lib/utils'

const MIN = 500
const MAX = 10000

function StepLabel({ n, children, htmlFor, id }) {
  const Tag = htmlFor ? 'label' : 'p'
  return (
    <Tag htmlFor={htmlFor} id={id} className="flex items-center gap-3 text-sm font-medium text-cream/85">
      <span className="font-display text-xs italic text-gold">{n}</span>
      {children}
    </Tag>
  )
}

function Segmented({ name, value, onChange, options, labelledBy }) {
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className="relative grid grid-cols-2 rounded-2xl border border-white/10 bg-navy-950/60 p-1.5">
      {options.map((o) => {
        const Icon = o.icon
        const on = value === o.value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`relative flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-300 ${
              on ? (o.danger ? 'text-white' : 'text-navy') : 'text-cream/60 hover:text-cream'
            }`}
          >
            {on && (
              <motion.span
                layoutId={`seg-${name}`}
                className={`absolute inset-0 rounded-xl ${
                  o.danger ? 'bg-gradient-to-r from-orange-500 to-red-500 shadow-[0_8px_30px_-8px_rgba(239,68,68,.8)]' : 'bg-cream'
                }`}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <Icon className="relative h-4 w-4" aria-hidden />
            <span className="relative">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function Gauge({ low, high }) {
  // Log scale between $100 and $30,000 so every job type lands somewhere readable on the dial.
  const pos = (v) => Math.min(1, Math.max(0, (Math.log10(v) - 2) / (Math.log10(30000) - 2)))
  const mid = pos((low + high) / 2)
  const angle = -90 + mid * 180
  const r = 120
  const arc = (a0, a1) => {
    const p = (a) => [160 + r * Math.cos(((a - 180) * Math.PI) / 180), 150 + r * Math.sin(((a - 180) * Math.PI) / 180)]
    const [x0, y0] = p(a0)
    const [x1, y1] = p(a1)
    return `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`
  }
  return (
    <svg viewBox="0 0 320 170" className="w-full" aria-hidden>
      <defs>
        <linearGradient id="gauge-g" x1="0" x2="1">
          <stop offset="0" stopColor="#5b8bc0" />
          <stop offset="0.55" stopColor="#f2b01e" />
          <stop offset="1" stopColor="#ff7a1a" />
        </linearGradient>
      </defs>
      <path d={arc(0, 180)} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="14" strokeLinecap="round" />
      <motion.path
        d={arc(0, 180)}
        fill="none"
        stroke="url(#gauge-g)"
        strokeWidth="14"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: Math.max(0.02, mid) }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      />
      {Array.from({ length: 19 }).map((_, i) => {
        const a = ((i * 10 - 180) * Math.PI) / 180
        const inner = i % 3 === 0 ? 92 : 98
        return (
          <line
            key={i}
            x1={160 + inner * Math.cos(a)}
            y1={150 + inner * Math.sin(a)}
            x2={160 + 104 * Math.cos(a)}
            y2={150 + 104 * Math.sin(a)}
            stroke="rgba(255,255,255,.25)"
            strokeWidth={i % 3 === 0 ? 2 : 1}
          />
        )
      })}
      <motion.g
        initial={false}
        animate={{ rotate: angle }}
        transition={{ type: 'spring', stiffness: 90, damping: 12 }}
      >
        <circle cx="160" cy="150" r="96" fill="none" stroke="none" />
        <path d="M157 150 L160 58 L163 150 Z" fill="#f8cf63" />
      </motion.g>
      <circle cx="160" cy="150" r="10" fill="#0d2137" stroke="#f2b01e" strokeWidth="3" />
      <text x="34" y="168" className="fill-cream/40 text-[10px] font-semibold uppercase tracking-widest">Small</text>
      <text x="286" y="168" textAnchor="end" className="fill-cream/40 text-[10px] font-semibold uppercase tracking-widest">
        Major
      </text>
    </svg>
  )
}

export default function Estimator({ state, setState, onBook }) {
  const { service, property, size, emergency } = state
  const result = useMemo(() => estimate(state), [state])
  const fill = ((size - MIN) / (MAX - MIN)) * 100
  const set = (patch) => setState((s) => ({ ...s, ...patch }))
  const key = `${result.low}-${result.high}`

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-title"
      className="relative overflow-hidden bg-navy py-28 text-cream sm:py-36"
    >
      <div className="grid-lines-dark mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[140px]" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          dark
          align="center"
          eyebrow="Instant Estimator"
          title={
            <span id="estimator-title">
              Know the ballpark <em className="italic text-gold">before</em> we knock.
            </span>
          }
          copy="Four quick choices, one honest range. Play with the options and watch the number move in real time."
        />

        <Reveal delay={0.15} className="mt-16 sm:mt-20">
          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,.8)] backdrop-blur-xl">
            <div className="grid overflow-hidden rounded-[1.6rem] lg:grid-cols-5">
              {/* Controls */}
              <div className="space-y-10 p-6 sm:p-10 lg:col-span-3">
                <div className="space-y-4">
                  <StepLabel n="01" id="est-service">What do you need?</StepLabel>
                  <div role="radiogroup" aria-labelledby="est-service" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {estimatorServices.map((s) => {
                      const Icon = s.icon
                      const on = s.id === service
                      return (
                        <motion.button
                          key={s.id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => set({ service: s.id })}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.96 }}
                          className={`group relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-colors duration-300 ${
                            on ? 'border-gold text-navy' : 'border-white/10 bg-white/[0.03] text-cream hover:border-white/30'
                          }`}
                        >
                          {on && (
                            <motion.span
                              layoutId="est-service-bg"
                              className="absolute inset-0 bg-gradient-to-br from-gold-300 to-gold shadow-[0_10px_40px_-10px_rgba(242,176,30,.9)]"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            />
                          )}
                          <Icon
                            className={`relative h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${on ? '' : 'text-gold'}`}
                            strokeWidth={1.8}
                            aria-hidden
                          />
                          <span className="relative text-sm font-semibold">{s.label}</span>
                        </motion.button>
                      )
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <StepLabel n="02" id="est-property">Property type</StepLabel>
                  <Segmented
                    name="property"
                    labelledBy="est-property"
                    value={property}
                    onChange={(v) => set({ property: v })}
                    options={[
                      { value: 'home', label: 'Home', icon: House },
                      { value: 'business', label: 'Business', icon: Building2 },
                    ]}
                  />
                </div>

                <div className="space-y-5">
                  <div className="flex items-end justify-between gap-4">
                    <StepLabel n="03" htmlFor="est-size">Approximate size</StepLabel>
                    <p className="font-display whitespace-nowrap text-2xl font-light tabular-nums text-cream sm:text-3xl" aria-hidden>
                      {size.toLocaleString('en-US')}
                      <span className="ml-1.5 font-sans text-xs font-medium uppercase tracking-widest text-cream/50">sq ft</span>
                    </p>
                  </div>
                  <input
                    id="est-size"
                    type="range"
                    min={MIN}
                    max={MAX}
                    step={100}
                    value={size}
                    onChange={(e) => set({ size: Number(e.target.value) })}
                    className="range"
                    style={{ '--fill': `${fill}%` }}
                    aria-valuetext={`${size.toLocaleString('en-US')} square feet`}
                  />
                  <div className="flex justify-between text-[0.7rem] font-medium uppercase tracking-widest text-cream/35">
                    <span>500</span>
                    <span>Typical home ≈ 2,000</span>
                    <span>10,000+</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <StepLabel n="04" id="est-urgency">How soon?</StepLabel>
                  <Segmented
                    name="urgency"
                    labelledBy="est-urgency"
                    value={emergency ? 'emergency' : 'standard'}
                    onChange={(v) => set({ emergency: v === 'emergency' })}
                    options={[
                      { value: 'standard', label: 'Standard', icon: CalendarClock },
                      { value: 'emergency', label: 'Emergency', icon: Siren, danger: true },
                    ]}
                  />
                </div>
              </div>

              {/* Result */}
              <div className="relative flex flex-col overflow-hidden border-t border-white/10 bg-navy-950/70 p-6 sm:p-10 lg:col-span-2 lg:border-l lg:border-t-0">
                <AnimatePresence>
                  <motion.div
                    key={key}
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(242,176,30,.22),transparent_60%)]"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1 }}
                    aria-hidden
                  />
                </AnimatePresence>

                <p className="eyebrow text-cream/50">
                  <span className="relative h-1.5 w-1.5 rounded-full bg-gold live-dot" />
                  Your ballpark range
                </p>

                <div className="relative mx-auto mt-6 w-full max-w-xs">
                  <Gauge low={result.low} high={result.high} />
                </div>

                <div className="relative mt-4 text-center" aria-live="polite" aria-atomic="true">
                  <p className="font-display text-[clamp(2rem,4.2vw,3rem)] font-light leading-none tracking-tight tabular-nums">
                    <AnimatedNumber value={result.low} />
                    <span className="mx-2 text-gold">–</span>
                    <AnimatedNumber value={result.high} />
                  </p>
                  <span className="sr-only">
                    Estimated {usd(result.low)} to {usd(result.high)}
                  </span>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-cream/45">
                    {result.service.label} · {property === 'home' ? 'Home' : 'Business'} · {size.toLocaleString('en-US')} sq ft
                    {emergency && <span className="text-orange-400"> · Emergency</span>}
                  </p>
                </div>

                <div className="relative mt-8 space-y-3 border-t border-white/10 pt-6 text-sm">
                  <p className="flex items-center gap-2 text-cream/70">
                    <Clock3 className="h-4 w-4 text-gold" aria-hidden />
                    Typical time on site: <span className="font-semibold text-cream">{result.service.time}</span>
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={service}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-2"
                    >
                      {result.service.includes.map((i) => (
                        <li key={i} className="flex items-center gap-2 text-cream/70">
                          <Check className="h-4 w-4 text-gold" aria-hidden />
                          {i}
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>

                <div className="relative mt-auto pt-8">
                  <motion.button
                    type="button"
                    onClick={() => onBook(result)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="glow-ring group flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-base font-semibold text-navy"
                  >
                    Book this job
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </motion.button>
                  <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-cream/50">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                    Rough ballpark only — final quote after inspection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
