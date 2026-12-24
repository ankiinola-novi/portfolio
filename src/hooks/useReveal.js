import { useEffect } from 'react'

/**
 * The reference sweeps pending `.reveal` elements every frame rather than
 * trusting IntersectionObserver thresholds: a fast scroll can carry an element
 * from below the viewport to above it between two checks. A sweep cannot miss.
 */
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const all = Array.from(document.querySelectorAll('.reveal'))
    if (!all.length) return undefined

    if (reduce) {
      all.forEach((element) => element.classList.add('show'))
      return undefined
    }

    let pending = all
    let raf = 0

    const sweep = () => {
      raf = 0
      const line = window.innerHeight * 0.88
      pending = pending.filter((element) => {
        if (element.getBoundingClientRect().top > line) return true
        element.classList.add('show')
        return false
      })
      if (!pending.length) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      }
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sweep)
    }

    sweep()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
}
