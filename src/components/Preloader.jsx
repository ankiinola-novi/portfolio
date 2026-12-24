import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * The launch screen: a hairline that fills, a status line and a count.
 * It resolves quickly, then fades while the hero name assembles underneath.
 */
export function Preloader({ onDone }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(0)
  const [status, setStatus] = useState('Systems check')
  const [leaving, setLeaving] = useState(false)
  const [hidden, setHidden] = useState(false)
  const timers = useRef([])

  useEffect(() => {
    if (reduce) {
      onDone()
      return undefined
    }

    document.body.classList.add('loading')
    let raf = 0
    const start = performance.now()
    const duration = 1100

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setShown(Math.min(99, Math.round(eased * 100)))
      if (t < 0.42) setStatus('Systems check')
      else if (t < 0.76) setStatus('Charting stars')
      else setStatus('Aligning optics')

      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setShown(100)
        setStatus('In orbit')
        timers.current.push(
          setTimeout(() => {
            setLeaving(true)
            document.body.classList.remove('loading')
            onDone()
          }, 260),
        )
        timers.current.push(setTimeout(() => setHidden(true), 1400))
      }
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      timers.current.forEach(clearTimeout)
      timers.current = []
      document.body.classList.remove('loading')
    }
  }, [onDone, reduce])

  if (hidden) return null
  if (reduce) return null

  return (
    <div className={`preloader${leaving ? ' done' : ''}`} role="status" aria-live="polite">
      <div className="pre-inner">
        <p className="pre-mark">{profile.name}</p>
        <div className="pre-rule">
          <span style={{ right: `${100 - shown}%` }} />
        </div>
        <div className="pre-foot">
          <span className="pre-status">{status}</span>
          <span className="pre-count">{String(shown).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  )
}
