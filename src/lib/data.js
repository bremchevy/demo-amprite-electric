import {
  House,
  Gauge,
  Lightbulb,
  BatteryCharging,
  Siren,
  Building2,
  PlugZap,
  Cable,
  Wrench,
} from 'lucide-react'

export const services = [
  {
    icon: House,
    title: 'Residential Electrical',
    copy: 'Outlets, circuits, ceiling fans, code fixes and whole-home rewiring for Nashville houses old and new.',
    tags: ['Rewiring', 'Outlets & circuits', 'Inspections'],
    estimator: 'rewiring',
  },
  {
    icon: Gauge,
    title: 'Panel Upgrades',
    copy: 'Swap a tired or undersized panel for modern, properly labeled capacity that is ready for an EV, a heat pump or a new addition.',
    tags: ['100A → 200A', 'Breaker swaps', 'Surge protection'],
    estimator: 'panel',
  },
  {
    icon: Lightbulb,
    title: 'Lighting Design',
    copy: 'Layered interior lighting, landscape glow and dimmable LED fixtures planned around how you actually live and work.',
    tags: ['Recessed', 'Landscape', 'Smart dimming'],
    estimator: 'lighting',
  },
  {
    icon: BatteryCharging,
    title: 'Generators',
    copy: 'Standby generators sized to your home, with transfer switches and permits handled so storms don’t turn the lights off.',
    tags: ['Standby', 'Transfer switches', 'Maintenance'],
    estimator: 'generator',
  },
  {
    icon: Siren,
    title: 'Emergency Repairs',
    copy: 'Sparking outlets, dead circuits, storm damage. Call any hour and a real person helps you make it safe, then we fix it right.',
    tags: ['24/7 line', 'Storm damage', 'Fault finding'],
    estimator: 'repair',
  },
  {
    icon: Building2,
    title: 'Commercial',
    copy: 'Tenant build-outs, retail and restaurant lighting, dedicated equipment circuits and planned maintenance for local businesses.',
    tags: ['Build-outs', 'Lighting retrofits', 'Maintenance'],
    estimator: 'lighting',
  },
]

/*
 * Ballpark model. `base` is a typical low/high range for a ~2,000 sq ft home.
 * `scale` controls how strongly the range grows with square footage.
 */
export const estimatorServices = [
  {
    id: 'panel',
    label: 'Panel Upgrade',
    icon: Gauge,
    base: [1800, 4200],
    scale: 0.18,
    time: '1 day on site',
    includes: ['New panel & main breaker', 'Permit & utility coordination', 'Circuit labeling'],
  },
  {
    id: 'ev',
    label: 'EV Charger',
    icon: PlugZap,
    base: [850, 2300],
    scale: 0.08,
    time: 'Half a day',
    includes: ['Dedicated 240V circuit', 'Level 2 charger mounting', 'Load check on your panel'],
  },
  {
    id: 'generator',
    label: 'Generator',
    icon: BatteryCharging,
    base: [7800, 15500],
    scale: 0.32,
    time: '1–3 days',
    includes: ['Load sizing', 'Automatic transfer switch', 'Permits & start-up test'],
  },
  {
    id: 'lighting',
    label: 'Lighting',
    icon: Lightbulb,
    base: [1200, 5200],
    scale: 0.6,
    time: '1–2 days',
    includes: ['Layout & fixture plan', 'LED fixtures & dimmers', 'Clean patch-up'],
  },
  {
    id: 'rewiring',
    label: 'Rewiring',
    icon: Cable,
    base: [7000, 15000],
    scale: 0.85,
    time: '3–7 days',
    includes: ['Replace aging wiring', 'Code-compliant outlets', 'Final inspection'],
  },
  {
    id: 'repair',
    label: 'Repair',
    icon: Wrench,
    base: [180, 650],
    scale: 0.06,
    time: '1–3 hours',
    includes: ['Fault diagnosis', 'Standard parts', 'Safety check of the circuit'],
  },
]

const roundTo = (n, step) => Math.round(n / step) * step

export function estimate({ service, property, size, emergency }) {
  const s = estimatorServices.find((x) => x.id === service) ?? estimatorServices[0]
  const sizeFactor = Math.max(0.55, 1 + s.scale * ((size - 2000) / 2000))
  const propertyFactor = property === 'business' ? 1.3 : 1
  const urgencyFactor = emergency ? 1.4 : 1
  const callout = emergency ? 150 : 0
  const step = s.base[1] > 3000 ? 50 : 10
  const low = roundTo(s.base[0] * sizeFactor * propertyFactor * urgencyFactor + callout, step)
  const high = roundTo(s.base[1] * sizeFactor * propertyFactor * urgencyFactor + callout, step)
  return { low, high, service: s }
}

export const quoteServices = [
  { value: 'residential', label: 'Residential electrical' },
  { value: 'panel', label: 'Panel upgrade' },
  { value: 'ev', label: 'EV charger install' },
  { value: 'lighting', label: 'Lighting design' },
  { value: 'generator', label: 'Generator' },
  { value: 'rewiring', label: 'Rewiring' },
  { value: 'repair', label: 'Repair & troubleshooting' },
  { value: 'emergency', label: 'Emergency repair' },
  { value: 'commercial', label: 'Commercial project' },
  { value: 'other', label: 'Something else' },
]

export const steps = [
  {
    title: 'Request',
    copy: 'Call (555) 010-1961 or send the form. Tell us what’s flickering, tripping or on the wish list.',
  },
  {
    title: 'We confirm within one business day',
    copy: 'Someone from the office calls you back, asks the right questions and books a time that suits you.',
  },
  {
    title: 'Licensed electrician arrives',
    copy: 'On time, with the right parts on the truck. We walk you through the work and the price before starting.',
  },
  {
    title: 'Done right, guaranteed',
    copy: 'Everything tested, the site left clean, and the work backed by people who have done this since 1961.',
  },
]

export const reviews = [
  {
    quote:
      'We’d put off our panel upgrade for years. They explained everything in plain English, kept the mess to nothing and had the power back on before dinner.',
    name: 'Sarah M.',
    area: 'East Nashville',
    job: 'Panel upgrade',
  },
  {
    quote:
      'A breaker kept tripping on a Sunday night. Someone actually picked up, talked me through making it safe, and it was fixed properly before I left for work.',
    name: 'Marcus T.',
    area: 'Germantown',
    job: 'Emergency repair',
  },
  {
    quote:
      'They planned the lighting for our little shop and it finally feels finished. People comment on it the minute they walk through the door.',
    name: 'Priya K.',
    area: 'Sylvan Park',
    job: 'Lighting design',
  },
]

export const faqs = [
  {
    q: 'How much will my job cost?',
    a: 'Every building is different, so we never guess blind. The instant estimator above gives you a rough ballpark in seconds. After a quick on-site look, you get a clear written quote with no surprise line items, and nothing starts until you approve it.',
  },
  {
    q: 'Do you handle emergencies at night and on weekends?',
    a: 'Yes. The emergency line at (555) 010-1961 is answered 24/7. If something is sparking, smoking or smells hot, switch off the breaker if it’s safe to do so, step away and call us. We’ll talk you through the next steps while help is on the way.',
  },
  {
    q: 'Are your electricians licensed and insured?',
    a: 'Every electrician we send is licensed in Tennessee and fully insured, and we pull the proper permits for the work. Ask and we’ll share license and insurance details with your quote.',
  },
  {
    q: 'Can you install a standby generator for my home?',
    a: 'We size the generator to the circuits you actually need, install the automatic transfer switch, coordinate permits and gas hookup, and run a full start-up test. We can also set up a maintenance schedule so it’s ready when the next storm rolls through.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve Nashville and the surrounding communities across Middle Tennessee, for homes and businesses alike. If you’re not sure whether you’re in range, call or send the form and we’ll confirm.',
  },
]
