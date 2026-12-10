import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 500, damping: 38, mass: 0.25 })
  const springY = useSpring(y, { stiffness: 500, damping: 38, mass: 0.25 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    if (!finePointer.matches || reduceMotion) return undefined

    const move = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)

      const target = event.target.closest?.('a, button, [data-cursor]')
      if (target) {
        setHovering(true)
        setLabel(target.getAttribute('data-cursor') || '')
      } else {
        setHovering(false)
        setLabel('')
      }
    }

    const leave = () => setVisible(false)

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [reduceMotion, x, y])

  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${hovering ? 'is-hovering' : ''} ${
        label ? 'has-label' : ''
      }`}
      style={{ x: springX, y: springY }}
    >
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
      <span className="custom-cursor__label">{label}</span>
    </motion.div>
  )
}
