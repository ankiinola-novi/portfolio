import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Asterisk, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
import { Magnetic } from '../components/Magnetic'
import { DigitalCore } from '../components/DigitalCore'

// Grouping a few letters together keeps the display font's pair kerning
// intact while still giving the entrance a measured, left-to-right stagger.
const NAME_GROUPS = {
  first: ['HAS', 'NA', 'IN'],
  second: ['A', 'LI'],
}

const FALL_SPRING = {
  type: 'spring',
  stiffness: 70,
  damping: 14.5,
  mass: 1.1,
  restDelta: 0.45,
}

const ticker = [
  'React',
  'Node.js',
  'MongoDB',
  'Linux',
  'TypeScript',
  'Python',
  'C++',
  'Vector Search',
  'Express.js',
  'KDE Plasma',
  'Bash',
  'Git',
]

const easing = [0.22, 1, 0.36, 1]

function FallingWord({ groups, className, baseDelay, fallDistance, reduceMotion }) {
  return (
    <span className={className} aria-hidden="true">
      {groups.map((group, index) => {
        const delay = baseDelay + index * 0.055
        return (
          <motion.span
            key={`${group}-${index}`}
            className="hero__letter-group"
            initial={reduceMotion ? { opacity: 0 } : { y: fallDistance, opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
            transition={
              reduceMotion
                ? { duration: 0.35, delay: 0.05 }
                : {
                    y: { ...FALL_SPRING, delay },
                    opacity: { duration: 0.55, delay, ease: easing },
                  }
            }
          >
            {group}
          </motion.span>
        )
      })}
    </span>
  )
}

function OrbitCore() {
  const orbitRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse' || !orbitRef.current) return
    const rect = orbitRef.current.getBoundingClientRect()
    const x = (event.clientX - (rect.left + rect.width / 2)) / rect.width
    const y = (event.clientY - (rect.top + rect.height / 2)) / rect.height
    orbitRef.current.style.setProperty('--orbit-x', `${x * 18}px`)
    orbitRef.current.style.setProperty('--orbit-y', `${y * 18}px`)
    orbitRef.current.style.setProperty('--core-tilt-x', `${(-y * 12).toFixed(2)}deg`)
    orbitRef.current.style.setProperty('--core-tilt-y', `${(x * 14).toFixed(2)}deg`)
  }

  const reset = () => {
    orbitRef.current?.style.setProperty('--orbit-x', '0px')
    orbitRef.current?.style.setProperty('--orbit-y', '0px')
    orbitRef.current?.style.setProperty('--core-tilt-x', '0deg')
    orbitRef.current?.style.setProperty('--core-tilt-y', '0deg')
  }

  return (
    <div
      className="orbit"
      ref={orbitRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <div className="orbit__glow" />
      <div className="orbit__axis orbit__axis--x" />
      <div className="orbit__axis orbit__axis--y" />

      <svg className="orbit__type" viewBox="0 0 400 400">
        <defs>
          <path
            id="hero-orbit-path"
            d="M200,200 m-154,0 a154,154 0 1,1 308,0 a154,154 0 1,1 -308,0"
          />
        </defs>
        <text>
          <textPath href="#hero-orbit-path">
            BUILD THE SYSTEM · UNDERSTAND THE SYSTEM · BREAK THE SYSTEM ·
          </textPath>
        </text>
      </svg>

      <div className="orbit__ring orbit__ring--outer">
        <span className="orbit__tick orbit__tick--a" />
        <span className="orbit__tick orbit__tick--b" />
        <span className="orbit__tick orbit__tick--c" />
      </div>
      <div className="orbit__ring orbit__ring--middle" />
      <div className="orbit__ring orbit__ring--inner" />

      <div className="orbit__core">
        <DigitalCore />
      </div>

      <span className="orbit__node orbit__node--one">
        <i /> FULL STACK
      </span>
      <span className="orbit__node orbit__node--two">
        <i /> AI / RETRIEVAL
      </span>
      <span className="orbit__node orbit__node--three">
        <i /> LINUX / SYSTEMS
      </span>
      <span className="orbit__node orbit__node--four">
        <i /> DATA / BACKEND
      </span>

      <span className="orbit__coord orbit__coord--tl">NODE / 01</span>
      <span className="orbit__coord orbit__coord--br">SIGNAL / 08</span>
    </div>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()
  const fallDistance = -Math.max(
    (typeof window === 'undefined' ? 900 : window.innerHeight) * 1.02,
    680,
  )
  const entrance = (delay = 0, distance = 24) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: distance },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: easing },
        }

  return (
    <section id="home" className="hero">
      <div className="hero__background" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--purple" />
        <div className="hero__glow hero__glow--blue" />
        <div className="hero__scan" />
      </div>

      <div className="container hero__inner">
        <motion.div className="hero__meta" {...entrance(0.08)}>
          <span className="hero__status">
            <i /> PORTFOLIO / 2026
          </span>
          <span>COMPUTER SCIENCE STUDENT / DEVELOPER / LINUX ENTHUSIAST</span>
          <span className="hero__meta-code">DOC. HA—001</span>
        </motion.div>

        <div className="hero__stage">
          <motion.div className="hero__orbit-wrap" {...entrance(0.35, 16)}>
            <OrbitCore />
          </motion.div>

          <h1 className="hero__name" aria-label="Hasnain Ali">
            <span className="hero__line-mask">
              <FallingWord
                className="hero__name-line"
                groups={NAME_GROUPS.first}
                baseDelay={0.2}
                fallDistance={fallDistance}
                reduceMotion={reduceMotion}
              />
            </span>
            <span className="hero__line-mask hero__line-mask--second">
              <FallingWord
                className="hero__name-line hero__name-line--outline"
                groups={NAME_GROUPS.second}
                baseDelay={0.46}
                fallDistance={fallDistance}
                reduceMotion={reduceMotion}
              />
              <motion.span className="hero__name-aside" aria-hidden="true" {...entrance(0.7, 12)}>
                <span>BUILD</span>
                <span>BREAK</span>
                <span>UNDERSTAND</span>
              </motion.span>
            </span>
          </h1>
        </div>

        <div className="hero__lower">
          <motion.div className="hero__headline-wrap" {...entrance(0.5)}>
            <p className="hero__headline">
              Building things. <span className="serif">Breaking limits.</span> Understanding what
              happens underneath.
            </p>
          </motion.div>

          <motion.div className="hero__intro-wrap" {...entrance(0.6)}>
            <span className="hero__intro-label">
              <Terminal size={13} /> README.txt
            </span>
            <p className="hero__intro">{profile.intro}</p>
            <div className="hero__actions">
              <Magnetic>
                <a className="button button--primary" href="#projects" data-cursor="EXPLORE">
                  <span>Explore my work</span>
                  <ArrowUpRight size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.15}>
                <a className="button button--ghost" href="#about">
                  <span>About me</span>
                  <ArrowDown size={15} />
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <motion.div className="hero__footer" {...entrance(0.82)}>
          <a className="scroll-cue" href="#about">
            <span className="scroll-cue__line" />
            <span>SCROLL TO DECODE</span>
          </a>
          <span className="hero__footer-note">
            <Asterisk size={12} /> Crafted as an interactive index, not a résumé.
          </span>
          <span className="hero__footer-version">INDEX / 2026</span>
        </motion.div>
      </div>

      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker__track">
          {[...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`} className="hero-ticker__item">
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
