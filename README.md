# Amprite Electric Company — concept site

Concept preview: a one-page marketing site for Amprite Electric Company, a family-run electrical contractor in Nashville, TN (since 1961). It is a free demo, not the official site. No enquiries are collected.

Built with React, Vite, Tailwind CSS, Framer Motion and lucide-react. Everything runs in the browser; there is no backend.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Structure

- `src/components/` — one component per section (Hero, Marquee, Services, Estimator, Process, Reviews, FAQ, QuoteForm, Footer, etc.)
- `src/components/Circuit.jsx` — the hero circuit-board animation (pure SVG + CSS keyframes in `src/index.css`)
- `src/lib/data.js` — copy, services, FAQ, sample quotes and the estimator pricing model
- `public/favicon.svg` — lightning-bolt favicon

## Notes

- Phone number `(555) 010-1961` is a placeholder.
- Testimonials are generic sample quotes, not real reviews.
- Estimator prices are rough illustrative ranges. The final quote comes after an inspection.
- Animations respect `prefers-reduced-motion`.

Concept preview created by Brem Chevy (Zynra Studio).
