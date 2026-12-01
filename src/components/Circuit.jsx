// Pure SVG + CSS circuit-board animation. Traces draw in, then light pulses run along them.
const traces = [
  { d: 'M0 140 H220 L280 200 H520', end: [520, 200], delay: 0.1, t: 4.2 },
  { d: 'M0 262 H140 L200 322 V520 L240 560 H380', end: [380, 560], delay: 0.35, t: 5.4 },
  { d: 'M0 620 H180 L240 680 H460 L500 720 V900', end: [180, 620], delay: 0.55, t: 6 },
  { d: 'M0 790 H90 L150 730 H300', end: [300, 730], delay: 0.8, t: 3.6 },
  { d: 'M120 0 V80 L180 140 H360 L420 80 H640 V0', end: [360, 140], delay: 0.2, t: 5 },
  { d: 'M0 440 H60 L100 400 H150', end: [150, 400], delay: 0.95, t: 3 },
  { d: 'M260 900 V840 L320 780 H560', end: [560, 780], delay: 1.1, t: 4.4 },
  { d: 'M1440 120 H1240 L1180 180 H960', end: [960, 180], delay: 0.15, t: 4.6 },
  { d: 'M1440 300 H1300 L1240 360 V560 L1200 600 H1060', end: [1060, 600], delay: 0.4, t: 5.8 },
  { d: 'M1440 680 H1260 L1200 740 H980 L940 780 V900', end: [980, 740], delay: 0.6, t: 6.2 },
  { d: 'M1320 0 V60 L1260 120 H1100 L1040 60 H820 V0', end: [1100, 120], delay: 0.25, t: 5.2 },
  { d: 'M700 900 V830 L760 770 H880 L940 710 H1120', end: [1120, 710], delay: 0.9, t: 4.8 },
  { d: 'M1440 840 H1340 L1300 800 H1180', end: [1180, 800], delay: 1.05, t: 3.4 },
  { d: 'M1440 470 H1380 L1340 510 H1300', end: [1300, 510], delay: 1.2, t: 2.8 },
  { d: 'M600 0 V30 L560 70 H470', end: [470, 70], delay: 1.3, t: 3.2 },
]

const chips = [
  { x: 380, y: 528, w: 64, h: 64, delay: 1.4 },
  { x: 1000, y: 568, w: 60, h: 60, delay: 1.5 },
  { x: 900, y: 150, w: 56, h: 56, delay: 1.6 },
]

export default function Circuit({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="hero-vignette" cx="38%" cy="48%" r="60%">
          <stop offset="0" stopColor="#0d2137" stopOpacity="0.92" />
          <stop offset="0.55" stopColor="#0d2137" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0d2137" stopOpacity="0" />
        </radialGradient>
      </defs>

      {traces.map((tr, i) => (
        <g key={i} style={{ '--d': `${tr.delay}s`, '--t': `${tr.t}s` }}>
          <path className="trace" d={tr.d} pathLength="1" />
          <path className="trace-pulse" d={tr.d} pathLength="1" />
          <circle className="pad" cx={tr.end[0]} cy={tr.end[1]} r="6" />
          <circle className="pad-core" cx={tr.end[0]} cy={tr.end[1]} r="2.5" />
        </g>
      ))}

      {chips.map((c, i) => (
        <g key={`c${i}`} style={{ '--d': `${c.delay}s` }}>
          <rect className="chip" x={c.x} y={c.y} width={c.w} height={c.h} rx="6" pathLength="1" />
          {Array.from({ length: 4 }).map((_, p) => {
            const off = ((p + 1) * c.w) / 5
            return (
              <g key={p}>
                <line className="trace" x1={c.x + off} y1={c.y - 9} x2={c.x + off} y2={c.y} pathLength="1" />
                <line
                  className="trace"
                  x1={c.x + off}
                  y1={c.y + c.h}
                  x2={c.x + off}
                  y2={c.y + c.h + 9}
                  pathLength="1"
                />
              </g>
            )
          })}
          <circle className="pad-core" cx={c.x + c.w / 2} cy={c.y + c.h / 2} r="3.5" />
        </g>
      ))}

      <rect width="1440" height="900" fill="url(#hero-vignette)" />
    </svg>
  )
}
