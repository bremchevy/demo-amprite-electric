import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading, stagger, rise } from './Reveal'
import { services } from '../lib/data'

export default function Services({ onEstimate }) {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden bg-cream py-28 sm:py-36">
      <div className="grid-lines-light mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="font-display pointer-events-none absolute -right-10 top-10 select-none text-[22vw] font-light italic leading-none text-navy/[0.035]"
        aria-hidden
      >
        1961
      </div>

      <div className="container-x relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title={
              <span id="services-title">
                Every wire, switch &amp; <em className="italic text-gold-600">spark</em> covered.
              </span>
            }
            copy="From a single flickering outlet to a full commercial build-out, the same family standard applies: show up, explain it straight, do it right."
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="max-w-xs text-sm text-navy/55 lg:text-right"
          >
            Homes · Rentals · Shops · Restaurants · Offices
          </motion.p>
        </div>

        <motion.ul
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
          variants={stagger(0.09)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -60px 0px' }}
        >
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.li key={s.title} variants={rise}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-navy/10 bg-cream-50 p-7 shadow-card transition-all duration-500 ease-out hover:-translate-y-2 hover:border-gold hover:shadow-glow sm:p-8">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/0 blur-3xl transition-all duration-700 group-hover:bg-gold/25"
                    aria-hidden
                  />
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy text-gold transition-all duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-gold group-hover:text-navy">
                      <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-display text-sm italic text-navy/35">0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-8 text-[1.7rem] font-normal leading-tight tracking-tight text-navy">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-navy/65">{s.copy}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-navy/10 px-3 py-1 text-[0.7rem] font-medium text-navy/70"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onEstimate(s.estimator)}
                    className="mt-7 inline-flex items-center gap-2 self-start text-sm font-semibold text-navy transition-colors hover:text-gold-600"
                  >
                    <span className="relative">
                      Estimate this job
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </button>
                </article>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
