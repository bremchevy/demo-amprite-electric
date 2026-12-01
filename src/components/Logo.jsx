import { Zap } from 'lucide-react'

export default function Logo({ className = '', light = true }) {
  return (
    <span
      className={`group inline-flex items-center gap-2 font-sans text-[0.95rem] font-bold tracking-[0.22em] ${
        light ? 'text-cream' : 'text-navy'
      } ${className}`}
      aria-label="Amprite Electric"
    >
      AMPRITE
      <span className="relative grid h-7 w-7 place-items-center rounded-full bg-gold text-navy transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110">
        <Zap className="h-4 w-4" fill="currentColor" strokeWidth={1.5} aria-hidden />
      </span>
      ELECTRIC
    </span>
  )
}
