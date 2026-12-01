import { useCallback, useState } from 'react'
import Banner from './components/Banner'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Estimator from './components/Estimator'
import Process from './components/Process'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import QuoteForm from './components/QuoteForm'
import Footer from './components/Footer'
import { scrollToId, usd } from './lib/utils'

export default function App() {
  const [estimator, setEstimator] = useState({ service: 'panel', property: 'home', size: 2000, emergency: false })
  const [prefill, setPrefill] = useState(null)

  const estimateService = useCallback((service) => {
    setEstimator((s) => ({ ...s, service }))
    scrollToId('estimator')
  }, [])

  const book = useCallback(
    (result) => {
      const { property, size, emergency } = estimator
      const message = [
        `Instant estimate: ${result.service.label} for my ${property === 'home' ? 'home' : 'business'} (about ${size.toLocaleString('en-US')} sq ft), ${emergency ? 'emergency' : 'standard'} timing.`,
        `Ballpark shown: ${usd(result.low)} – ${usd(result.high)}.`,
        'I’d like a firm quote after an inspection.',
      ].join('\n')
      setPrefill({ service: emergency && result.service.id === 'repair' ? 'emergency' : result.service.id, message, at: Date.now() })
      scrollToId('quote')
    },
    [estimator],
  )

  return (
    <>
      <div className="grain" aria-hidden />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <Banner />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Services onEstimate={estimateService} />
        <Estimator state={estimator} setState={setEstimator} onBook={book} />
        <Process />
        <Reviews />
        <FAQ />
        <QuoteForm prefill={prefill} />
      </main>
      <Footer />
    </>
  )
}
