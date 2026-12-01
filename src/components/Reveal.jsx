import { motion } from 'framer-motion'
import { ease } from '../lib/utils'

export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

export const rise = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
}

export function SectionHeading({ eyebrow, title, copy, dark = false, align = 'left', className = '' }) {
  return (
    <motion.div
      className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
    >
      <motion.p variants={rise} className={`eyebrow ${dark ? 'text-gold' : 'text-gold-600'}`}>
        <span className={`h-px w-8 ${dark ? 'bg-gold/60' : 'bg-gold-600/60'}`} />
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={rise}
        className={`font-display mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)] font-light leading-[0.98] tracking-tightest ${
          dark ? 'text-cream' : 'text-navy'
        }`}
      >
        {title}
      </motion.h2>
      {copy && (
        <motion.p
          variants={rise}
          className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${align === 'center' ? 'mx-auto' : ''} ${
            dark ? 'text-cream/65' : 'text-navy/65'
          }`}
        >
          {copy}
        </motion.p>
      )}
    </motion.div>
  )
}
