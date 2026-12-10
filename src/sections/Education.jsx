import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { academicKnowledge } from '../data/journey'
import { Reveal } from '../components/Reveal'

export function Education() {
  const [active, setActive] = useState(academicKnowledge[0])
  const reduceMotion = useReducedMotion()

  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>06</span> EDUCATION / ACADEMIC KNOWLEDGE
          </span>
          <span className="section-topline__note">NINE MODULES · INTERACTIVE INDEX</span>
        </div>

        <div className="education__heading">
          <Reveal>
            <h2>
              The <span className="serif">groundwork</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Computer science fundamentals as a working lattice: languages, systems, data,
              architecture, and networks. Select a module to inspect its shape.
            </p>
          </Reveal>
        </div>

        <div className="knowledge-layout">
          <Reveal className="knowledge-grid-wrap">
            <span className="knowledge-grid__cross knowledge-grid__cross--a" aria-hidden="true" />
            <span className="knowledge-grid__cross knowledge-grid__cross--b" aria-hidden="true" />
            <div className="knowledge-grid" role="group" aria-label="Academic knowledge areas">
              {academicKnowledge.map((course) => (
                <button
                  key={course.title}
                  type="button"
                  className={active.title === course.title ? 'is-active' : ''}
                  onClick={() => setActive(course)}
                  onFocus={() => setActive(course)}
                  aria-pressed={active.title === course.title}
                >
                  <span className="knowledge-grid__index">{course.index}</span>
                  <span className="knowledge-grid__title">{course.title}</span>
                  <span className="knowledge-grid__short">{course.short}</span>
                  <Plus size={14} className="knowledge-grid__icon" />
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="knowledge-detail-wrap">
            <div className="knowledge-detail" aria-live="polite">
              <div className="knowledge-detail__top">
                <span>SELECTED / MODULE</span>
                <span>{active.index} / 09</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <span className="knowledge-detail__short">{active.short}</span>
                  <h3>{active.title}</h3>
                  <p>{active.description}</p>
                  <div className="knowledge-detail__concepts">
                    {active.concepts.map((concept) => (
                      <span key={concept}>{concept}</span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="knowledge-detail__foot">
                <span className="knowledge-detail__glyph">CS</span>
                <span>
                  <ArrowUpRight size={15} /> KNOWLEDGE INDEX
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
