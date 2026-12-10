import { useEffect, useState } from 'react'

/**
 * Tracks the section currently occupying the reading line.
 * Uses layout positions rather than intersection entries so short
 * sections still become active reliably.
 */
export function useActiveSection(ids, offset = 0.38) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * offset
      let current = ids[0] ?? ''
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .sort((a, b) => a.offsetTop - b.offsetTop)

      for (const element of elements) {
        if (element.offsetTop <= marker) current = element.id
      }

      setActive((previous) => (previous === current ? previous : current))
    }

    const requestMeasure = () => {
      if (frame) return
      frame = window.requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', requestMeasure, { passive: true })
    window.addEventListener('resize', requestMeasure)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestMeasure)
      window.removeEventListener('resize', requestMeasure)
    }
  }, [ids, offset])

  return active
}
