import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { PhoneCall, CalendarCheck, HardHat, BadgeCheck } from 'lucide-react'
import { SectionHeading } from './Reveal'
import { steps } from '../lib/data'

const icons = [PhoneCall, CalendarCheck, HardHat, BadgeCheck]

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const [reached, setReached] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setReached(Math.min(steps.length, Math.floor(v * (steps.length - 1) + 1.0001)))
  })

  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden bg-cream-50 py-28 sm:py-36">
      <div className="grid-lines-light mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="How it works"
          title={
            <span id="process-title">
              From first call to <em className="italic text-gold-600">lights on.</em>
            </span>
          }
          copy="No runaround, no mystery invoices. Here is exactly what happens after you reach out."
        />

        <div ref={ref} className="relative mt-20">
          {/* Horizontal line (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-[2px] bg-navy/10 lg:block" aria-hidden>
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-gold-600 via-gold to-gold-300 shadow-[0_0_20px_rgba(242,176,30,.8)]"
              style={{ scaleX: progress }}
            />
          </div>
          {/* Vertical line (mobile) */}
          <div className="absolute bottom-6 left-7 top-7 w-[2px] bg-navy/10 lg:hidden" aria-hidden>
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-gold-600 via-gold to-gold-300"
              style={{ scaleY: progress }}
            />
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => {
              const Icon = icons[i]
              const on = i < reached
              return (
                <motion.li
                  key={s.title}
                  className="relative flex gap-6 lg:flex-col"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 transition-all duration-500 ${
                      on
                        ? 'border-gold bg-navy text-gold shadow-[0_0_0_8px_rgba(242,176,30,.15)]'
                        : 'border-navy/15 bg-cream-50 text-navy/40'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                  </div>
                  <div className="lg:pr-6">
                    <p className="font-display text-sm italic text-gold-600">Step 0{i + 1}</p>
                    <h3 className="font-display mt-2 text-2xl font-normal leading-tight tracking-tight text-navy sm:text-[1.65rem]">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-navy/65">{s.copy}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
