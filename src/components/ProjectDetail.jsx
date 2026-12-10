import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Github, Globe2, X } from 'lucide-react'
import { ProjectVisual } from './ProjectVisual'

const focusableSelector =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'

export function ProjectDetail({ project, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!project) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    const inertTargets = [
      document.getElementById('main'),
      document.querySelector('footer'),
      document.querySelector('.nav-wrap'),
    ].filter(Boolean)
    const previousInert = inertTargets.map((element) => element.inert)
    inertTargets.forEach((element) => {
      element.inert = true
    })
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => closeRef.current?.focus(), 30)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = [...panelRef.current.querySelectorAll(focusableSelector)].filter(
        (element) => element.offsetParent !== null,
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      inertTargets.forEach((element, index) => {
        element.inert = previousInert[index]
      })
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [project, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="project-modal__backdrop"
            onClick={onClose}
            aria-hidden="true"
            initial={false}
          />
          <motion.div
            ref={panelRef}
            className="project-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${project.id}`}
            initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="project-modal__scroll">
              <div className="project-modal__topbar">
                <span>
                  CASE STUDY / {project.number} <i /> {project.motif}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  className="project-modal__close"
                  onClick={onClose}
                  aria-label="Close project details"
                  data-cursor="CLOSE"
                >
                  <X size={18} />
                  <span>CLOSE</span>
                </button>
              </div>

              <header className="project-modal__header">
                <div className="project-modal__title-wrap">
                  <span className="project-modal__category">{project.category}</span>
                  <h2 id={`project-title-${project.id}`}>{project.title}</h2>
                  <p>{project.summary}</p>
                  <div className="project-modal__tech">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-modal__visual">
                  <ProjectVisual project={project} />
                </div>
              </header>

              <div className="project-modal__body">
                <div className="project-modal__narrative">
                  <section>
                    <span className="modal-section-label">01 / OVERVIEW</span>
                    <p>{project.overview}</p>
                  </section>
                  <section>
                    <span className="modal-section-label">02 / THE PROBLEM</span>
                    <p>{project.problem}</p>
                  </section>
                  <section>
                    <span className="modal-section-label">03 / TECHNICAL IMPLEMENTATION</span>
                    <p>{project.implementation}</p>
                  </section>

                  <section>
                    <span className="modal-section-label">04 / MAIN FEATURES</span>
                    <ul className="modal-check-list">
                      {project.features.map((feature) => (
                        <li key={feature}>
                          <Check size={13} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <span className="modal-section-label">05 / MY CONTRIBUTIONS</span>
                    <ul className="modal-number-list">
                      {project.contributions.map((contribution, index) => (
                        <li key={contribution}>
                          <span>{String(index + 1).padStart(2, '0')}</span>
                          {contribution}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <aside className="project-modal__aside">
                  <div className="modal-facts">
                    <span className="modal-section-label">PROJECT RECORD</span>
                    <div>
                      <span>STATUS</span>
                      <strong>{project.status}</strong>
                    </div>
                    <div>
                      <span>REPOSITORY</span>
                      {project.repo ? (
                        <a href={project.repo} target="_blank" rel="noreferrer">
                          <Github size={12} /> View repository <ArrowUpRight size={11} />
                        </a>
                      ) : (
                        <strong className="is-muted">Not supplied</strong>
                      )}
                    </div>
                    <div>
                      <span>LIVE DEMO</span>
                      {project.demo ? (
                        <a href={project.demo} target="_blank" rel="noreferrer">
                          <Globe2 size={12} /> Open demo <ArrowUpRight size={11} />
                        </a>
                      ) : (
                        <strong className="is-muted">Not supplied</strong>
                      )}
                    </div>
                    <div>
                      <span>STACK</span>
                      <strong>{project.tech.join(' · ')}</strong>
                    </div>
                  </div>

                  <div className="modal-note">
                    <span>NOTE / VISUALS</span>
                    <p>
                      Interface artwork in this case study is an illustrative concept, not an actual
                      application screenshot. Project status and links are only shown when they have
                      been supplied.
                    </p>
                  </div>

                  <button type="button" className="modal-back-link" onClick={onClose}>
                    <span>←</span> Back to the index
                  </button>
                </aside>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
