import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { SectionHeading } from './Reveal'
import { reviews } from '../lib/data'
import { ease } from '../lib/utils'

const DURATION = 6500

export default function Reviews() {
  const reduce = useReducedMotion()
  const [[index, dir], setIndex] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const stopped = paused || userPaused || reduce

  const go = useCallback((d) => setIndex(([i]) => [(i + d + reviews.length) % reviews.length, d]), [])

  useEffect(() => {
    if (stopped) return
    const t = setTimeout(() => go(1), DURATION)
    return () => clearTimeout(t)
  }, [index, stopped, go])

  const r = reviews[index]

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative overflow-hidden bg-navy-950 py-28 text-cream sm:py-36">
      <div className="grid-lines-dark mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[120px]" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="What neighbors say (sample quotes)"
          title={
            <span id="reviews-title">
              Trusted on <em className="italic text-gold">every</em> block.
            </span>
          }
        />

        <div
          className="relative mt-14 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-14 lg:p-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Sample customer quotes"
        >
          <span
            className="font-display pointer-events-none absolute -top-10 left-6 select-none text-[12rem] leading-none text-gold sm:left-12 sm:text-[16rem]"
            aria-hidden
          >
            “
          </span>
          <span
            className="font-display pointer-events-none absolute -top-10 right-6 hidden select-none text-[12rem] leading-none text-gold/15 sm:right-12 sm:block sm:text-[16rem]"
            aria-hidden
          >
            ”
          </span>

          <div className="relative min-h-[17rem] sm:min-h-[15rem]" aria-live={stopped ? 'polite' : 'off'}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: dir * -60, filter: 'blur(8px)' }}
                transition={{ duration: 0.7, ease }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${reviews.length}`}
              >
                <blockquote className="font-display max-w-4xl text-[clamp(1.6rem,3.4vw,2.9rem)] font-light leading-[1.2] tracking-tight">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-10 flex flex-wrap items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold font-display text-lg text-navy">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold">
                      {r.name} — {r.area}
                    </span>
                    <span className="block text-sm text-cream/50">{r.job} · sample quote</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="relative mt-12 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex([i, i > index ? 1 : -1])}
                  aria-label={`Show quote ${i + 1}`}
                  aria-current={i === index}
                  className="group relative h-1.5 w-14 overflow-hidden rounded-full bg-white/15"
                >
                  {i === index && (
                    <motion.span
                      key={`${index}-${stopped}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-gold"
                      initial={{ width: stopped ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: stopped ? 0 : DURATION / 1000, ease: 'linear' }}
                    />
                  )}
                  <span className="absolute inset-0 rounded-full bg-white/0 transition group-hover:bg-white/20" />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-cream/70 transition hover:border-gold hover:text-gold"
              >
                {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous quote"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 transition hover:-translate-x-0.5 hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next quote"
                className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy transition hover:translate-x-0.5 hover:bg-gold-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs text-cream/40">
          Illustrative sample quotes for this concept preview, not reviews from real customers.
        </p>
      </div>
    </section>
  )
}
