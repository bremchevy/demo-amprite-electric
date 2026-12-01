export default function Banner() {
  return (
    <div className="relative z-50 bg-navy-950 text-center text-[11px] font-medium tracking-wide text-cream/80 sm:text-xs">
      <p className="container-x flex items-center justify-center gap-2 py-2">
        <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-gold sm:inline-block" aria-hidden />
        <span>
          <strong className="font-semibold text-gold">CONCEPT PREVIEW</strong> — free demo built for Amprite Electric
          Company. Not the official site.
        </span>
      </p>
    </div>
  )
}
