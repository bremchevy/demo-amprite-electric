import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Phone, Clock3, ShieldCheck, Sparkles, AlertCircle, RotateCcw, ChevronDown } from 'lucide-react'
import { SectionHeading } from './Reveal'
import { quoteServices } from '../lib/data'
import { PHONE, PHONE_HREF, ease, scrollToId } from '../lib/utils'

const empty = { name: '', phone: '', service: '', message: '' }

function formatPhone(raw) {
  const d = raw.replace(/\D/g, '').replace(/^1/, '').slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
  else if (!/^[\p{L}][\p{L} .'-]*$/u.test(v.name.trim())) e.name = 'Use letters only, please.'
  if (v.phone.replace(/\D/g, '').length !== 10) e.phone = 'Enter a 10-digit phone number.'
  if (!v.service) e.service = 'Pick the closest service.'
  if (v.message.trim().length < 10) e.message = 'A sentence or two helps us prepare (10+ characters).'
  return e
}

function Field({ id, label, error, touched, children, hint }) {
  const show = touched && error
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/70">
          {label}
        </label>
        {hint}
      </div>
      <div className="relative mt-2">{children}</div>
      <AnimatePresence>
        {show && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 pt-2 text-xs font-medium text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5" aria-hidden />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (bad) =>
  `peer w-full rounded-2xl border bg-white px-4 py-3.5 text-[0.95rem] text-navy placeholder:text-navy/35 shadow-[0_1px_0_rgba(13,33,55,.04)] outline-none transition-all duration-300 focus:border-gold focus:shadow-[0_0_0_4px_rgba(242,176,30,.25)] ${
    bad ? 'border-red-400 focus:border-red-400 focus:shadow-[0_0_0_4px_rgba(248,113,113,.2)]' : 'border-navy/15 hover:border-navy/30'
  }`

function SuccessCheck() {
  return (
    <svg viewBox="0 0 52 52" className="h-24 w-24" aria-hidden>
      <circle className="check-circle" cx="26" cy="26" r="24" fill="none" stroke="#f2b01e" strokeWidth="2.5" pathLength="1" />
      <path
        className="check-mark"
        d="M15 27l7 7 15-16"
        fill="none"
        stroke="#0d2137"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
      />
    </svg>
  )
}

export default function QuoteForm({ prefill }) {
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(null)
  const [flash, setFlash] = useState(false)
  const nameRef = useRef(null)
  const errors = validate(values)

  useEffect(() => {
    if (!prefill) return
    setSubmitted(null)
    setValues((v) => ({ ...v, service: prefill.service, message: prefill.message }))
    setTouched((t) => ({ ...t, service: true, message: true }))
    setFlash(true)
    const f = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 900)
    const t = setTimeout(() => setFlash(false), 2600)
    return () => {
      clearTimeout(f)
      clearTimeout(t)
    }
  }, [prefill])

  const set = (k) => (e) => {
    const val = k === 'phone' ? formatPhone(e.target.value) : e.target.value
    setValues((v) => ({ ...v, [k]: val }))
  }
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const onSubmit = (e) => {
    e.preventDefault()
    setTouched({ name: true, phone: true, service: true, message: true })
    if (Object.keys(errors).length) {
      const first = ['name', 'phone', 'service', 'message'].find((k) => errors[k])
      document.getElementById(`q-${first}`)?.focus()
      return
    }
    setSubmitted({ ...values, serviceLabel: quoteServices.find((s) => s.value === values.service)?.label })
    requestAnimationFrame(() => scrollToId('quote'))
  }

  const reset = () => {
    setValues(empty)
    setTouched({})
    setSubmitted(null)
  }

  const aria = (k) => ({
    'aria-invalid': Boolean(touched[k] && errors[k]),
    'aria-describedby': touched[k] && errors[k] ? `q-${k}-error` : undefined,
  })

  return (
    <section id="quote" aria-labelledby="quote-title" className="relative overflow-hidden bg-cream-50 py-28 sm:py-36">
      <div className="grid-lines-light mask-fade-y pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Free quote"
            title={
              <span id="quote-title">
                Let’s get your <em className="italic text-gold-600">power</em> right.
              </span>
            }
            copy="Tell us a little about the job. We’ll confirm within one business day and book a time that works for you."
          />
          <ul className="mt-10 space-y-4">
            {[
              { icon: Phone, title: PHONE, sub: 'Emergency line, answered 24/7', href: PHONE_HREF },
              { icon: Clock3, title: 'One business day', sub: 'To confirm your request' },
              { icon: ShieldCheck, title: 'Licensed & insured', sub: 'Every electrician, every job' },
            ].map(({ icon: Icon, title, sub, href }) => {
              const Inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-gold transition group-hover:bg-gold group-hover:text-navy">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy">{title}</span>
                    <span className="block text-sm text-navy/55">{sub}</span>
                  </span>
                </>
              )
              return (
                <li key={title}>
                  {href ? (
                    <a href={href} className="group flex items-center gap-4">
                      {Inner}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4">{Inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="relative rounded-[2rem] border border-navy/10 bg-cream p-6 shadow-[0_40px_100px_-50px_rgba(13,33,55,.5)] sm:p-10">
            <div className="absolute -top-3 right-8 rounded-full bg-navy px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Demo form
            </div>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="py-4 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="mx-auto grid w-fit place-items-center rounded-full bg-gold/15 p-3">
                    <SuccessCheck />
                  </div>
                  <h3 className="font-display mt-6 text-4xl font-light tracking-tight text-navy">
                    Thanks, {submitted.name.trim().split(' ')[0]}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-navy/60">
                    In the live site, the Amprite team would call you back within one business day. Here’s what you sent:
                  </p>
                  <dl className="mx-auto mt-8 max-w-lg divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white text-left text-sm">
                    {[
                      ['Name', submitted.name],
                      ['Phone', submitted.phone],
                      ['Service', submitted.serviceLabel],
                      ['Message', submitted.message],
                    ].map(([k, v], i) => (
                      <motion.div
                        key={k}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + i * 0.1, ease }}
                        className="grid grid-cols-[6rem_1fr] gap-4 px-5 py-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/45">{k}</dt>
                        <dd className="whitespace-pre-line break-words text-navy">{v}</dd>
                      </motion.div>
                    ))}
                  </dl>
                  <p className="mt-6 text-xs text-navy/45">Demo only — nothing was sent or stored.</p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-navy/15 px-5 py-2.5 text-sm font-semibold transition hover:border-gold hover:shadow-glow"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="grid gap-6 sm:grid-cols-2"
                  aria-label="Request a free quote"
                >
                  <Field id="q-name" label="Name" error={errors.name} touched={touched.name}>
                    <input
                      ref={nameRef}
                      id="q-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.name}
                      onChange={set('name')}
                      onBlur={blur('name')}
                      className={inputCls(touched.name && errors.name)}
                      required
                      {...aria('name')}
                    />
                  </Field>
                  <Field id="q-phone" label="Phone" error={errors.phone} touched={touched.phone}>
                    <input
                      id="q-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(555) 010-1961"
                      value={values.phone}
                      onChange={set('phone')}
                      onBlur={blur('phone')}
                      className={inputCls(touched.phone && errors.phone)}
                      required
                      {...aria('phone')}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="q-service" label="Service" error={errors.service} touched={touched.service}>
                      <select
                        id="q-service"
                        name="service"
                        value={values.service}
                        onChange={set('service')}
                        onBlur={blur('service')}
                        className={`${inputCls(touched.service && errors.service)} cursor-pointer appearance-none pr-12 ${
                          values.service ? '' : 'text-navy/40'
                        }`}
                        required
                        {...aria('service')}
                      >
                        <option value="" disabled>
                          Choose a service
                        </option>
                        {quoteServices.map((s) => (
                          <option key={s.value} value={s.value} className="text-navy">
                            {s.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40"
                        aria-hidden
                      />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field
                      id="q-message"
                      label="Message"
                      error={errors.message}
                      touched={touched.message}
                      hint={
                        <AnimatePresence>
                          {flash && (
                            <motion.span
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600"
                            >
                              <Sparkles className="h-3.5 w-3.5" aria-hidden />
                              Estimate added
                            </motion.span>
                          )}
                        </AnimatePresence>
                      }
                    >
                      <textarea
                        id="q-message"
                        name="message"
                        rows={5}
                        placeholder="What’s going on? e.g. “Lights dim when the dryer runs” or “We’d like an EV charger in the garage.”"
                        value={values.message}
                        onChange={set('message')}
                        onBlur={blur('message')}
                        className={`${inputCls(touched.message && errors.message)} resize-y ${
                          flash ? '!border-gold shadow-[0_0_0_6px_rgba(242,176,30,.3)]' : ''
                        }`}
                        required
                        {...aria('message')}
                      />
                    </Field>
                  </div>
                  <div className="flex flex-col-reverse items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-navy/45">Demo only — no real enquiries are collected.</p>
                    <button type="submit" className="btn-gold shine group w-full !px-8 !py-4 text-base sm:w-auto">
                      Request my quote
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
