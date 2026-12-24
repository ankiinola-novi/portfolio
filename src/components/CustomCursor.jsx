import { useEffect, useRef } from 'react'

/**
 * The reference's reticle cursor: a dot that tracks the pointer exactly and
 * four brackets that chase it, snapping around links and buttons.
 */
export function CustomCursor() {
  const dotRef = useRef(null)
  const reticleRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reduce.matches) return undefined

    const dot = dotRef.current
    const reticle = reticleRef.current
    if (!dot || !reticle) return undefined

    const current = { x: -100, y: -100, w: 26, h: 26 }
    const target = { x: -100, y: -100, w: 26, h: 26 }
    let locked = null
    let raf = 0

    const onMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return
      dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      document.body.classList.add('cursor-on')
      if (!locked) {
        target.x = event.clientX
        target.y = event.clientY
        target.w = 26
        target.h = 26
      }
    }

    const onOver = (event) => {
      if (!(event.target instanceof Element)) return
      const hit = event.target.closest('a, button, [data-cursor]')
      if (!hit) return
      locked = hit
      reticle.classList.add('locked')
    }

    const onOut = (event) => {
      if (!locked) return
      const next = event.relatedTarget instanceof Element ? event.relatedTarget.closest('a, button, [data-cursor]') : null
      if (next === locked) return
      locked = null
      reticle.classList.remove('locked')
    }

    const onLeave = () => {
      document.body.classList.remove('cursor-on')
      locked = null
      reticle.classList.remove('locked')
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const tick = () => {
      if (locked && !locked.isConnected) {
        locked = null
        reticle.classList.remove('locked')
      }
      if (locked) {
        const box = locked.getBoundingClientRect()
        target.x = box.left + box.width / 2
        target.y = box.top + box.height / 2
        target.w = box.width + 16
        target.h = box.height + 16
      }

      current.x = lerp(current.x, target.x, 0.34)
      current.y = lerp(current.y, target.y, 0.34)
      current.w = lerp(current.w, target.w, 0.28)
      current.h = lerp(current.h, target.h, 0.28)

      reticle.style.width = `${current.w}px`
      reticle.style.height = `${current.h}px`
      reticle.style.transform = `translate(${current.x - current.w / 2}px, ${current.y - current.h / 2}px)`

      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerout', onOut)
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.body.classList.remove('cursor-on')
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={reticleRef} className="reticle" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  )
}
