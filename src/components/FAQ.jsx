import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Phone } from 'lucide-react'
import { SectionHeading, stagger, rise } from './Reveal'
import { faqs } from '../lib/data'
import { PHONE, PHONE_HREF, ease } from '../lib/utils'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-cream py-28 sm:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <span id="faq-title">
                  Straight <em className="italic text-gold-600">answers.</em>
                </span>
              }
              copy="The questions Nashville homeowners and business owners ask us most. Something else on your mind?"
            />
            <a
              href={PHONE_HREF}
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-navy/15 py-2 pl-2 pr-5 text-sm font-semibold transition hover:border-gold hover:shadow-glow"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-gold transition group-hover:bg-gold group-hover:text-navy">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              Call {PHONE}
            </a>
          </div>
        </div>

        <motion.ul
          className="divide-y divide-navy/10 border-y border-navy/10 lg:col-span-7"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -60px 0px' }}
        >
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <motion.li key={f.q} variants={rise}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      className={`font-display text-xl font-normal leading-snug tracking-tight transition-colors sm:text-2xl ${
                        isOpen ? 'text-navy' : 'text-navy/80 group-hover:text-navy'
                      }`}
                    >
                      <span className="mr-4 font-display text-sm italic text-gold-600">0{i + 1}</span>
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease }}
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-gold bg-gold text-navy'
                          : 'border-navy/15 text-navy group-hover:border-gold group-hover:text-gold-600'
                      }`}
                    >
                      <Plus className="h-5 w-5" aria-hidden />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pl-9 text-[1rem] leading-relaxed text-navy/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
