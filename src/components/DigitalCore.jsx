const CENTER = 110

const point = (radius, angle) => {
  const radians = (angle * Math.PI) / 180
  return [CENTER + radius * Math.cos(radians), CENTER + radius * Math.sin(radians)]
}

const toPoints = (points) => points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')

const OUTER = Array.from({ length: 6 }, (_, index) => point(78, index * 60 - 90))
const MIDDLE = Array.from({ length: 6 }, (_, index) => point(51, index * 60 - 60))
const TICKS = Array.from({ length: 24 }, (_, index) => {
  const inner = point(83, index * 15)
  const outer = point(index % 4 === 0 ? 90 : 87, index * 15)
  return { inner, outer, major: index % 4 === 0 }
})
const SPARKS = [
  [78, 62, 1.2],
  [145, 86, 0.9],
  [158, 132, 1.4],
  [118, 163, 1],
  [63, 132, 0.8],
  [76, 86, 1.1],
]

export function DigitalCore() {
  return (
    <div className="digital-core" aria-hidden="true">
      <span className="digital-core__halo" />
      <span className="digital-core__sweep" />
      <svg className="digital-core__svg" viewBox="0 0 220 220" fill="none">
        <defs>
          <radialGradient id="dc-aura">
            <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.18" />
            <stop offset="48%" stopColor="#6c9eff" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#6c9eff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="dc-nucleus">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="22%" stopColor="#dcf9ff" />
            <stop offset="48%" stopColor="#64d8e8" stopOpacity="0.9" />
            <stop offset="74%" stopColor="#6c9eff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#9b8cff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dc-edge" x1="34" y1="34" x2="186" y2="186" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#64d8e8" stopOpacity="0.85" />
            <stop offset="48%" stopColor="#9b8cff" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#6c9eff" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="dc-face-a" x1="110" y1="70" x2="146" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#64d8e8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#64d8e8" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="dc-face-b" x1="146" y1="110" x2="110" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6c9eff" stopOpacity="0.23" />
            <stop offset="100%" stopColor="#6c9eff" stopOpacity="0.015" />
          </linearGradient>
          <linearGradient id="dc-face-c" x1="110" y1="150" x2="74" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#9b8cff" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="dc-face-d" x1="74" y1="110" x2="110" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9b8cff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#64d8e8" stopOpacity="0.03" />
          </linearGradient>
          <filter id="dc-soft-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx={CENTER} cy={CENTER} r="92" className="dc-aura" fill="url(#dc-aura)" />

        <g className="dc-ticks">
          {TICKS.map(({ inner, outer, major }, index) => (
            <line
              key={index}
              x1={inner[0]}
              y1={inner[1]}
              x2={outer[0]}
              y2={outer[1]}
              className={major ? 'dc-tick dc-tick--major' : 'dc-tick'}
            />
          ))}
        </g>

        <g className="dc-ring dc-ring--outer">
          <polygon points={toPoints(OUTER)} className="dc-wire" />
          {OUTER.map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r={index % 2 === 0 ? 2.1 : 1.4} className="dc-node" />
          ))}
        </g>

        <g className="dc-ring dc-ring--middle">
          <polygon points={toPoints(MIDDLE)} className="dc-wire dc-wire--middle" />
          <circle cx={CENTER} cy={CENTER} r="51" className="dc-dashed" />
          {MIDDLE.map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r="1.25" className="dc-node dc-node--soft" />
          ))}
        </g>

        <g className="dc-links">
          {OUTER.map(([x1, y1], index) => {
            const [x2, y2] = MIDDLE[index]
            return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />
          })}
        </g>

        <g className="dc-scan">
          <circle cx={CENTER} cy={CENTER} r="65" className="dc-scan__arc" />
          <circle cx={CENTER} cy={CENTER} r="70" className="dc-scan__arc dc-scan__arc--thin" />
        </g>

        <g className="dc-crystal">
          <polygon points="110,70 146,110 110,110" className="dc-face dc-face--a" />
          <polygon points="146,110 110,150 110,110" className="dc-face dc-face--b" />
          <polygon points="110,150 74,110 110,110" className="dc-face dc-face--c" />
          <polygon points="74,110 110,70 110,110" className="dc-face dc-face--d" />
          <polygon points="110,70 146,110 110,150 74,110" className="dc-crystal-edge" />
          <line x1="110" y1="70" x2="110" y2="150" className="dc-crystal-spine" />
          <line x1="74" y1="110" x2="146" y2="110" className="dc-crystal-spine" />
          <polygon points="110,88 128,110 110,132 92,110" className="dc-crystal-inner" />
        </g>

        <g className="dc-nucleus">
          <circle cx={CENTER} cy={CENTER} r="18" className="dc-nucleus__glow" fill="url(#dc-nucleus)" />
          <circle cx={CENTER} cy={CENTER} r="8" className="dc-nucleus__ring" />
          <circle cx={CENTER} cy={CENTER} r="3.4" className="dc-nucleus__dot" />
        </g>

        <g className="dc-sparks">
          {SPARKS.map(([x, y, r], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={r}
              style={{ animationDelay: `${index * -0.7}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
