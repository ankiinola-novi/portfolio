import { useCallback, useEffect, useRef, useState } from 'react'
import { allSkills, skillCategories } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * A draggable sphere of tags, filtered by category.
 * Fibonacci distribution keeps the points even; projection is done by hand so
 * hit-testing and z-order stay predictable.
 */
export function Skills() {
  const [active, setActive] = useState('all')
  const [flat, setFlat] = useState(false)
  const stageRef = useRef(null)
  const tagRefs = useRef([])
  const flatRef = useRef(false)
  const reduce = useReducedMotion()
  const reduceRef = useRef(reduce)
  reduceRef.current = reduce

  const cloud = useRef({
    rx: 200,
    ry: 200,
    maxHalf: 110,
    angleX: -0.25,
    angleY: 0,
    velX: 0.0012,
    velY: 0.0028,
    dragging: false,
    lastX: 0,
    lastY: 0,
    points: [],
    onScreen: true,
  })

  const size = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    const tags = tagRefs.current.filter(Boolean)
    const isFlat = stage.clientWidth < 560
    flatRef.current = isFlat
    setFlat(isFlat)

    if (isFlat) {
      tags.forEach((tag) => {
        tag.style.left = ''
        tag.style.top = ''
        tag.style.transform = ''
        tag.style.opacity = ''
        tag.style.zIndex = ''
      })
      return
    }

    const rect = stage.getBoundingClientRect()
    const perspective = 1.2
    const oval = 1.18
    const roomX = (rect.width / 2 - (cloud.current.maxHalf || 110) - 8) / (perspective * oval)
    const roomY = (rect.height / 2 - 16) / perspective
    const radius = Math.max(110, Math.min(rect.width * 0.36, roomX, roomY))
    cloud.current.rx = radius * oval
    cloud.current.ry = radius
  }, [])

  const build = useCallback(() => {
    const tags = tagRefs.current.filter(Boolean)
    const n = tags.length
    if (!n) return
    cloud.current.points = tags.map((el, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / n)
      const theta = Math.sqrt(n * Math.PI) * phi
      return {
        el,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      }
    })
    cloud.current.maxHalf = Math.max(...tags.map((tag) => tag.offsetWidth)) / 2
    size()
  }, [size])

  const render = useCallback(() => {
    const stage = stageRef.current
    if (!stage || flatRef.current) return
    const c = cloud.current
    const w = stage.clientWidth
    const h = stage.clientHeight
    const cx = w / 2
    const cy = h / 2
    const fov = c.rx * 1.9
    const clamp01 = (v) => Math.max(0, Math.min(1, v))

    if (!c.dragging && !reduceRef.current) {
      c.angleY += c.velY
      c.angleX += c.velX
      c.velY += (0.0028 - c.velY) * 0.02
      c.velX += (0.0012 - c.velX) * 0.02
    }

    const cosY = Math.cos(c.angleY)
    const sinY = Math.sin(c.angleY)
    const cosX = Math.cos(c.angleX)
    const sinX = Math.sin(c.angleX)

    for (const point of c.points) {
      const x1 = point.x * cosY - point.z * sinY
      const z1 = point.x * sinY + point.z * cosY
      const y2 = point.y * cosX - z1 * sinX
      const z2 = point.y * sinX + z1 * cosX
      const X = x1 * c.rx
      const Y = y2 * c.ry
      const Z = z2 * c.rx
      const scale = fov / (fov + Z)

      point.el.style.left = `${cx + X * scale}px`
      point.el.style.top = `${cy + Y * scale}px`
      point.el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`
      point.el.style.zIndex = String(Math.round(scale * 200))
      if (!point.el.classList.contains('dim')) {
        const depth = clamp01((scale - 0.5) / 0.85)
        point.el.style.opacity = (0.12 + 0.88 * depth * depth).toFixed(3)
      }
    }
  }, [])

  useEffect(() => {
    build()
    size()
    const onResize = () => size()
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(build)

    const stage = stageRef.current
    let observer
    if (stage && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          cloud.current.onScreen = entry.isIntersecting
        },
        { rootMargin: '15% 0px' },
      )
      observer.observe(stage)
    }

    return () => {
      window.removeEventListener('resize', onResize)
      observer?.disconnect()
    }
  }, [build, size])

  useEffect(() => {
    if (reduce) {
      render()
      return undefined
    }
    let raf = 0
    const tick = () => {
      if (cloud.current.onScreen && !document.hidden) render()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce, render])

  const onPointerDown = (event) => {
    if (flatRef.current) return
    const c = cloud.current
    c.dragging = true
    c.lastX = event.clientX
    c.lastY = event.clientY
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const onPointerMove = (event) => {
    const c = cloud.current
    if (!c.dragging) return
    const dx = event.clientX - c.lastX
    const dy = event.clientY - c.lastY
    c.lastX = event.clientX
    c.lastY = event.clientY
    c.angleY += dx * 0.005
    c.angleX -= dy * 0.005
    c.velY = dx * 0.0016
    c.velX = -dy * 0.0016
    if (reduceRef.current) render()
  }

  const stopDrag = () => {
    cloud.current.dragging = false
  }

  return (
    <section className="section" id="skills">
      <h2 className="section-title reveal">Skills</h2>

      <div
        className="skills-filters reveal"
        data-delay="1"
        role="group"
        aria-label="Filter skills by category"
      >
        <button
          type="button"
          className={`skills-filter${active === 'all' ? ' active' : ''}`}
          aria-pressed={active === 'all'}
          onClick={() => setActive('all')}
        >
          All
        </button>
        {skillCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`skills-filter${active === category.id ? ' active' : ''}`}
            aria-pressed={active === category.id}
            onClick={() => setActive(category.id)}
          >
            <span
              className="filter-dot"
              style={{ background: category.color }}
              aria-hidden="true"
            />
            {category.label}
          </button>
        ))}
      </div>

      <div
        className={`cloud-stage reveal${flat ? ' flat' : ''}`}
        data-delay="2"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onPointerLeave={stopDrag}
      >
        <div className="cloud-sphere">
          {allSkills.map((skill, index) => {
            const matches = active === 'all' || skill.category === active
            return (
              <span
                key={skill.name}
                ref={(el) => {
                  tagRefs.current[index] = el
                }}
                className={`cloud-tag${matches ? '' : ' dim'}${matches && active !== 'all' ? ' match' : ''}`}
                style={{ color: skill.color }}
              >
                {skill.name}
              </span>
            )
          })}
        </div>
      </div>
      {!flat && <p className="cloud-hint">Drag to spin</p>}
    </section>
  )
}
