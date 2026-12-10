import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Asterisk } from 'lucide-react'
import { profile } from '../data/profile'

export function Philosophy() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const orbY = useTransform(scrollYProgress, [0, 1], ['-12%', '18%'])
  const orbRotate = useTransform(scrollYProgress, [0, 1], [-12, 18])
  const ghostX = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  const p1Opacity = useTransform(scrollYProgress, [0.08, 0.22], [0, 1])
  const p1Y = useTransform(scrollYProgress, [0.08, 0.22], [30, 0])
  const p2Opacity = useTransform(scrollYProgress, [0.24, 0.38], [0, 1])
  const p2Y = useTransform(scrollYProgress, [0.24, 0.38], [30, 0])
  const p3Opacity = useTransform(scrollYProgress, [0.4, 0.55], [0, 1])
  const p3Y = useTransform(scrollYProgress, [0.4, 0.55], [30, 0])

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className={`philosophy ${reduceMotion ? 'is-reduced' : ''}`}
      aria-labelledby="philosophy-title"
    >
      <div className="philosophy__sticky">
        <motion.div
          className="philosophy__orb"
          style={reduceMotion ? undefined : { y: orbY, rotate: orbRotate }}
          aria-hidden="true"
        />
        <motion.span
          className="philosophy__ghost"
          style={reduceMotion ? undefined : { x: ghostX }}
          aria-hidden="true"
        >
          THINK
        </motion.span>

        <div className="philosophy__rail" aria-hidden="true">
          <span>BUILD</span>
          <i />
          <span>EXPERIMENT</span>
          <i />
          <span>INVESTIGATE</span>
        </div>

        <div className="container philosophy__inner">
          <div className="philosophy__meta">
            <span className="eyebrow">
              <span>07</span> PHILOSOPHY / APPROACH
            </span>
            <span>
              <Asterisk size={13} /> THE WORKING METHOD
            </span>
          </div>

          <h2 id="philosophy-title" className="sr-only">
            Development philosophy
          </h2>

          <div className="philosophy__quote">
            <motion.p
              style={reduceMotion ? undefined : { opacity: p1Opacity, y: p1Y }}
            >
              I believe the best way to understand technology is to{' '}
              <span className="serif">build</span> with it, experiment with it, and investigate how
              it works.
            </motion.p>
            <motion.p
              style={reduceMotion ? undefined : { opacity: p2Opacity, y: p2Y }}
            >
              I enjoy exploring unfamiliar tools, solving technical problems, and developing
              practical software.
            </motion.p>
            <motion.p
              style={reduceMotion ? undefined : { opacity: p3Opacity, y: p3Y }}
            >
              My goal is to continuously improve as an engineer while building applications that
              are useful, reliable, and thoughtfully designed.
            </motion.p>
          </div>

          <div className="philosophy__foot">
            <span>HASNAIN ALI / DEVELOPMENT PHILOSOPHY</span>
            <span>OPEN THE TOOL · READ THE ERROR · FOLLOW THE LAYER</span>
            <span>{profile.initials} / 2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}
