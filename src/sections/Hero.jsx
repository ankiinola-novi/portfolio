import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'

function Satellite() {
  return (
    <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="22" width="30" height="16" rx="1.5" fill="#1e3f8f" stroke="#8fcaff" strokeWidth="1.2" />
      <line x1="12" y1="22" x2="12" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
      <line x1="22" y1="22" x2="22" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
      <rect x="68" y="22" width="30" height="16" rx="1.5" fill="#1e3f8f" stroke="#8fcaff" strokeWidth="1.2" />
      <line x1="78" y1="22" x2="78" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
      <line x1="88" y1="22" x2="88" y2="38" stroke="#8fcaff" strokeWidth="0.8" />
      <line x1="32" y1="30" x2="40" y2="30" stroke="#cddffa" strokeWidth="1.6" />
      <line x1="60" y1="30" x2="68" y2="30" stroke="#cddffa" strokeWidth="1.6" />
      <rect x="40" y="20" width="20" height="20" rx="2.5" fill="#dbe6f7" stroke="#ffffff" strokeWidth="1.2" />
      <rect x="44" y="24" width="12" height="6" rx="1" fill="#3b86ff" />
      <ellipse cx="50" cy="14" rx="8" ry="4" fill="#eef4ff" stroke="#ffffff" strokeWidth="1" />
      <line x1="50" y1="18" x2="50" y2="21" stroke="#ffffff" strokeWidth="1.4" />
    </svg>
  )
}

export function Hero({ ready }) {
  const pinRef = useRef(null)
  const wrapRef = useRef(null)
  const satRef = useRef(null)
  const reduce = useReducedMotion()
  const chars = Array.from(profile.name)

  // The hero recedes toward the camera as the next section arrives.
  useEffect(() => {
    const pin = pinRef.current
    if (!pin) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const box = pin.getBoundingClientRect()
      const span = Math.max(1, box.height - window.innerHeight)
      const out = Math.min(1, Math.max(0, -box.top / span))
      pin.style.setProperty('--hero-out', out.toFixed(4))
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  // A satellite on an ellipse around the name. It passes behind the letters
  // on the far half of the orbit.
  useEffect(() => {
    if (reduce) return undefined
    const wrap = wrapRef.current
    const sat = satRef.current
    if (!wrap || !sat) return undefined
    let raf = 0
    let visible = true
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(wrap)
    const tick = (now) => {
      if (visible && !document.hidden) {
        const width = wrap.offsetWidth
        const height = wrap.offsetHeight
        if (width) {
          const a = now * 0.00042 * 0.5
          const depth = (Math.cos(a) + 1) / 2
          const x = width / 2 + Math.sin(a) * width * 0.56
          const y = height / 2 + Math.cos(a) * height * 0.62
          const scale = 0.65 + depth * 0.5
          sat.style.transform = `translate(${x}px, ${y}px) scale(${scale.toFixed(3)}) rotate(${(Math.sin(a) * 16).toFixed(2)}deg)`
          sat.style.zIndex = depth > 0.5 ? '3' : '1'
          sat.style.filter = `brightness(${(0.55 + depth * 0.45).toFixed(2)})`
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [reduce])

  return (
    <section className="hero-pin" id="hero" ref={pinRef}>
      <div className="hero-stage">
        <div className="hero-inner">
          <div className="hero-tag">
            <i />
            Personal portfolio
          </div>

          <div className="hero-name-wrap" ref={wrapRef}>
            <h1 className={`hero-name${ready ? ' lit' : ''}`} aria-label={profile.name}>
              {chars.map((char, index) =>
                char === ' ' ? (
                  <span key={`sp-${index}`} className="sp" aria-hidden="true">
                    {' '}
                  </span>
                ) : (
                  <span
                    key={`ch-${index}`}
                    className="ch"
                    aria-hidden="true"
                    style={{ transitionDelay: `${(index * 0.045).toFixed(3)}s` }}
                  >
                    {char}
                  </span>
                ),
              )}
            </h1>

            <div className="name-sat" ref={satRef} aria-hidden="true">
              <Satellite />
            </div>
          </div>

          <p className={`hero-lead${ready ? ' lit' : ''}`}>{profile.tagline}</p>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </div>
    </section>
  )
}
