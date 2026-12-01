import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { scrollToId, ease } from '../lib/utils'

const links = [
  { id: 'services', label: 'Services' },
  { id: 'estimator', label: 'Estimator' },
  { id: 'process', label: 'Process' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = [...links.map((l) => l.id), 'quote'].map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className="sticky top-0 z-40">
      <nav
        aria-label="Primary"
        className={`transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-navy/[0.86] shadow-[0_10px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-navy/30 backdrop-blur-md'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between sm:h-[4.5rem]">
          <a href="#top" onClick={go('top')} className="rounded-full">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === l.id ? 'text-navy' : 'text-cream/75 hover:text-cream'
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-cream"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#quote" onClick={go('quote')} className="btn-gold shine group hidden !px-5 !py-2.5 sm:inline-flex">
              Get a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-cream transition hover:border-gold/60 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
            >
              <ul className="container-x flex flex-col py-4">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, ease }}
                  >
                    <a
                      href={`#${l.id}`}
                      onClick={go(l.id)}
                      className="font-display flex items-center justify-between border-b border-white/5 py-3.5 text-3xl font-light text-cream"
                    >
                      {l.label}
                      <ArrowUpRight className="h-5 w-5 text-gold" aria-hidden />
                    </a>
                  </motion.li>
                ))}
                <li className="pt-5">
                  <a href="#quote" onClick={go('quote')} className="btn-gold w-full">
                    Get a Quote
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
