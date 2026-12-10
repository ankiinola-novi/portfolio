import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, profile, socialLabels } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = [
  'home',
  ...navItems.map((item) => item.id),
  'philosophy',
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef(null)
  const active = useActiveSection(SECTION_IDS)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    const inertTargets = [document.getElementById('main'), document.querySelector('footer')].filter(
      Boolean,
    )
    const previousInert = inertTargets.map((element) => element.inert)
    inertTargets.forEach((element) => {
      element.inert = true
    })
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      inertTargets.forEach((element, index) => {
        element.inert = previousInert[index]
      })
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-shell">
          <a className="nav-logo" href="#home" aria-label="Hasnain Ali, back to top">
            <span className="nav-logo__mark">{profile.initials}</span>
            <span className="nav-logo__text">
              HASNAIN<span> / ALI</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`nav-link ${active === item.id ? 'is-active' : ''}`}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-link__pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <a className="nav-cta" href="#contact">
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>

          <button
            ref={menuButtonRef}
            className="nav-menu-button"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0 round 0 0 0 0)' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__inner">
              <p className="mobile-menu__label">INDEX / NAVIGATION</p>
              <nav aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`mobile-menu__link ${active === item.id ? 'is-active' : ''}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.045, duration: 0.45 }}
                  >
                    <span className="mobile-menu__index">0{index + 1}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight size={22} strokeWidth={1.2} />
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-menu__footer">
                <p>ELSEWHERE</p>
                {socialLabels.map((social) => (
                  <span key={social.key} className="mobile-menu__social">
                    {social.label}
                    <em>{profile[social.key] || social.placeholder}</em>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
