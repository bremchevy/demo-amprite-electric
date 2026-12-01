export const PHONE = '(555) 010-1961'
export const PHONE_HREF = 'tel:+15550101961'
export const FOUNDED = 1961
export const yearsInBusiness = () => new Date().getFullYear() - FOUNDED

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export const usd = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export const ease = [0.16, 1, 0.3, 1]
