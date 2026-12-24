import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { experience } from '../data/journey'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * A constellation per experience entry. Star labels are laid out greedily so
 * they stay inside the stage and clear of one another at any width.
 */
export function Experience() {
  const [index, setIndex] = useState(0)
  const [activeStar, setActiveStar] = useState(-1)
  const [fading, setFading] = useState(false)
  const [layout, setLayout] = useState(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const stageRef = useRef(null)
  const labelRefs = useRef([])
  const dragRef = useRef(null)
  const timersRef = useRef([])
  const reduce = useReducedMotion()

  const entry = experience[index]

  const go = useCallback(
    (next) => {
      const target = (next + experience.length) % experience.length
      if (target === index) return
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
      if (reduce) {
        setIndex(target)
        setActiveStar(-1)
        return
      }
      setFading(true)
      timersRef.current.push(
        setTimeout(() => {
          setIndex(target)
          setActiveStar(-1)
          setFading(false)
        }, 240),
      )
    },
    [index, reduce],
  )

  useEffect(() => () => timersRef.current.forEach(clearTimeout), [])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    let cancelled = false

    const measure = () => {
      if (cancelled) return
      const w = stage.clientWidth
      const h = stage.clientHeight
      if (!w || !h) return

      const stars = entry.stars.map((star) => ({ sx: star.x * w, sy: star.y * h }))
      const placed = []
      const offsets = {}
      const order = stars.map((_, i) => i).sort((a, b) => stars[a].sy - stars[b].sy)
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

      for (const i of order) {
        const el = labelRefs.current[i]
        if (!el) continue
        const lw = el.offsetWidth
        const lh = el.offsetHeight
        const { sx, sy } = stars[i]
        const gap = 16
        const sides = sx > w / 2 ? ['left', 'right'] : ['right', 'left']
        const candidates = []

        for (const side of sides) {
          for (const dy of [0, -0.55, 0.55, -1.05, 1.05, -1.6, 1.6, -2.2, 2.2]) {
            candidates.push({
              side,
              lx: side === 'right' ? sx + gap : sx - gap - lw,
              ly: sy - lh / 2 + dy * lh,
            })
          }
        }
        for (const dx of [0, -0.3, 0.3]) {
          candidates.push({ side: 'right', lx: sx - lw / 2 + dx * lw, ly: sy - lh - 20 })
          candidates.push({ side: 'right', lx: sx - lw / 2 + dx * lw, ly: sy + 20 })
        }

        const overlap = (candidate) =>
          placed.reduce((sum, other) => {
            const ox =
              Math.min(candidate.lx + lw, other.x + other.w) - Math.max(candidate.lx, other.x)
            const oy =
              Math.min(candidate.ly + lh, other.y + other.h) - Math.max(candidate.ly, other.y)
            return sum + (ox > 0 && oy > 0 ? ox * oy : 0)
          }, 0)

        let best = null
        let bestScore = Infinity
        for (const candidate of candidates) {
          if (
            candidate.lx < 2 ||
            candidate.lx + lw > w - 2 ||
            candidate.ly < 2 ||
            candidate.ly + lh > h - 2
          ) {
            continue
          }
          const score = overlap(candidate)
          if (score === 0) {
            best = candidate
            break
          }
          if (score < bestScore) {
            bestScore = score
            best = candidate
          }
        }

        if (!best) {
          best = { ...candidates[0] }
          best.lx = clamp(best.lx, 2, w - lw - 2)
          best.ly = clamp(best.ly, 2, h - lh - 2)
        }

        placed.push({ x: best.lx, y: best.ly, w: lw, h: lh })
        const tieX = best.side === 'right' ? best.lx : best.lx + lw
        const tieY = clamp(sy, best.ly, best.ly + lh)
        offsets[i] = {
          dx: best.lx - sx,
          dy: best.ly - sy,
          side: best.side,
          tie: {
            x1: sx,
            y1: sy,
            x2: tieX,
            y2: tieY,
            show: Math.hypot(tieX - sx, tieY - sy) > 13,
          },
        }
      }

      setLayout({
        offsets,
        lines: entry.lines.map(([a, b]) => ({
          x1: stars[a].sx,
          y1: stars[a].sy,
          x2: stars[b].sx,
          y2: stars[b].sy,
        })),
      })
      setSize({ w, h })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    document.fonts?.ready.then(measure)

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [entry, index])

  const onPointerDown = (event) => {
    dragRef.current = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
  const onPointerMove = (event) => {
    if (!dragRef.current) return
    const dx = event.clientX - dragRef.current.x
    const dy = event.clientY - dragRef.current.y
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
      dragRef.current = null
      go(index + (dx < 0 ? 1 : -1))
    }
  }
  const endDrag = () => {
    dragRef.current = null
  }

  return (
    <section className="section" id="experience">
      <h2 className="section-title reveal">Experience</h2>

      <div className="reveal" data-delay="1">
        <div
          className={`const-stage${fading ? ' is-fading' : ''}`}
          ref={stageRef}
          tabIndex={0}
          role="group"
          aria-label="Experience constellations. Use the left and right arrow keys to navigate."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              go(index - 1)
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              go(index + 1)
            }
          }}
        >
          <svg
            className="const-chart"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="47" />
            <circle cx="50" cy="50" r="37" strokeDasharray="0.5 4" />
            <line x1="50" y1="1" x2="50" y2="99" strokeDasharray="0.5 5" />
            <line x1="1" y1="50" x2="99" y2="50" strokeDasharray="0.5 5" />
          </svg>

          <span className="const-watermark" aria-hidden="true">
            {entry.constellation}
          </span>

          <svg className="const-svg" aria-hidden="true">
            {layout?.lines.map((line, i) => (
              <line key={`line-${i}`} className="const-line" {...line} />
            ))}
            {layout &&
              Object.values(layout.offsets).map((offset, i) => (
                <line
                  key={`tie-${i}`}
                  className="const-tie"
                  x1={offset.tie.x1}
                  y1={offset.tie.y1}
                  x2={offset.tie.x2}
                  y2={offset.tie.y2}
                  style={{ opacity: offset.tie.show ? 1 : 0 }}
                />
              ))}
            {layout &&
              entry.companions?.map(([x, y], i) => (
                <circle
                  key={`companion-${i}`}
                  className="const-minor-star"
                  cx={x * size.w}
                  cy={y * size.h}
                  r="2.4"
                />
              ))}
          </svg>

          {entry.stars.map((star, i) => (
            <div
              key={`${entry.id}-${star.label}`}
              className={`star${activeStar === i ? ' on' : ''}`}
              style={{ left: `${star.x * 100}%`, top: `${star.y * 100}%` }}
              data-side={layout?.offsets[i]?.side ?? 'right'}
            >
              <button
                type="button"
                className="star-hit"
                aria-label={`${star.label} — ${star.note}`}
                onPointerEnter={() => setActiveStar(i)}
                onPointerLeave={() => setActiveStar(-1)}
                onFocus={() => setActiveStar(i)}
                onBlur={() => setActiveStar(-1)}
              />
              <span className="star-dot" aria-hidden="true" />
              <span
                className="star-label"
                aria-hidden="true"
                ref={(el) => {
                  labelRefs.current[i] = el
                }}
                style={{
                  '--lx': `${layout?.offsets[i]?.dx ?? 16}px`,
                  '--ly': `${layout?.offsets[i]?.dy ?? -20}px`,
                }}
              >
                <span className="star-org">{star.label}</span>
                <span className="star-role">{star.note}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="const-head">
          <button
            type="button"
            className="const-arrow"
            onClick={() => go(index - 1)}
            aria-label="Previous experience entry"
          >
            ←
          </button>
          <div className="const-title">
            <p className="const-name" aria-live="polite">
              {entry.title}
            </p>
            <p className="const-sub">
              {String(index + 1).padStart(2, '0')} / {String(experience.length).padStart(2, '0')} ·{' '}
              {entry.constellation} · {entry.period}
            </p>
          </div>
          <button
            type="button"
            className="const-arrow"
            onClick={() => go(index + 1)}
            aria-label="Next experience entry"
          >
            →
          </button>
        </div>

        <div className="const-dots">
          {experience.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show ${item.title}`}
              aria-current={i === index ? 'true' : 'false'}
              onClick={() => go(i)}
            />
          ))}
        </div>

        <p className="const-summary">{entry.summary}</p>
      </div>
    </section>
  )
}
