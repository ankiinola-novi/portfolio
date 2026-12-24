import { useRef } from 'react'
import { profile } from '../data/profile'

const specks = [
  [18, 26, 1.4],
  [72, 17, 1],
  [34, 66, 0.8],
  [82, 58, 1.2],
  [58, 39, 0.7],
  [24, 84, 1],
  [66, 80, 0.9],
  [46, 12, 0.8],
]

/**
 * The about "viewport". No portrait was supplied, so this is a deliberate
 * signal/monogram plate rather than a stand-in photograph.
 */
export function Porthole() {
  const wrapRef = useRef(null)
  const portRef = useRef(null)

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !wrapRef.current || !portRef.current) return
    const box = wrapRef.current.getBoundingClientRect()
    const px = (event.clientX - box.left) / box.width - 0.5
    const py = (event.clientY - box.top) / box.height - 0.5
    portRef.current.style.transform = `rotateX(${(-py * 13).toFixed(2)}deg) rotateY(${(px * 13).toFixed(2)}deg)`
  }

  const reset = () => {
    if (portRef.current) portRef.current.style.transform = ''
  }

  return (
    <div className="porthole-wrap" ref={wrapRef} onPointerMove={onPointerMove} onPointerLeave={reset}>
      <svg className="porthole-arc" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" />
      </svg>
      <div className="porthole" ref={portRef}>
        <div className="porthole-glass">
          {profile.photo ? (
            <img className="porthole-photo" src={profile.photo} alt={`Portrait of ${profile.name}`} />
          ) : (
            <>
              <div className="porthole-field" aria-hidden="true">
                {specks.map(([x, y, s], index) => (
                  <i
                    key={`${x}-${y}`}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      '--s': s,
                      animationDelay: `${index * 0.7}s`,
                    }}
                  />
                ))}
                <svg className="porthole-orbit" viewBox="0 0 100 100">
                  <ellipse cx="50" cy="50" rx="43" ry="15" transform="rotate(-26 50 50)" />
                  <ellipse cx="50" cy="50" rx="33" ry="33" strokeDasharray="0.6 5" />
                  <circle cx="88" cy="36" r="1.4" />
                </svg>
              </div>
              <span className="porthole-monogram" aria-hidden="true">
                N
              </span>
              <span className="porthole-caption">Novisor / CS</span>
            </>
          )}
        </div>
        <span className="porthole-sweep" aria-hidden="true" />
      </div>
    </div>
  )
}
