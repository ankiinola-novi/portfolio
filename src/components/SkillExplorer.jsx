import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CornerDownRight } from 'lucide-react'
import { skillCategories } from '../data/skills'

export function SkillExplorer() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0])
  const [activeSkill, setActiveSkill] = useState(skillCategories[0].items[0])
  const reduceMotion = useReducedMotion()
  const total = skillCategories.reduce((count, category) => count + category.items.length, 0)

  const selectCategory = (category) => {
    setActiveCategory(category)
    setActiveSkill(category.items[0])
  }

  return (
    <div className="skill-explorer">
      <div className="skill-explorer__top">
        <span>CAPABILITY INDEX / INTERACTIVE</span>
        <span>
          {total} ENTRIES · {skillCategories.length} DOMAINS
        </span>
      </div>

      <div className="skill-explorer__body">
        <div className="skill-rail" role="group" aria-label="Skill categories">
          {skillCategories.map((category) => {
            const isActive = category.id === activeCategory.id
            return (
              <button
                key={category.id}
                type="button"
                className={`skill-rail__item ${isActive ? 'is-active' : ''}`}
                onClick={() => selectCategory(category)}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.span
                    className="skill-rail__marker"
                    layoutId="skill-rail-marker"
                    transition={{ type: 'spring', stiffness: 430, damping: 36 }}
                  />
                )}
                <span className="skill-rail__index">{category.index}</span>
                <span className="skill-rail__title">{category.title}</span>
                <span className="skill-rail__count">
                  {String(category.items.length).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="skill-panel">
          <span className="skill-panel__ghost" aria-hidden="true">
            {activeCategory.index}
          </span>
          <div className="skill-panel__head">
            <div>
              <span className="skill-panel__label">DOMAIN / {activeCategory.index}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.h3
                  key={activeCategory.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeCategory.title}
                </motion.h3>
              </AnimatePresence>
            </div>
            <div className="skill-panel__meta">
              <span>{String(activeCategory.items.length).padStart(2, '0')} TOOLS</span>
              <i />
              <span>NO LEVEL SCORES</span>
            </div>
          </div>

          <p className="skill-panel__description">{activeCategory.description}</p>

          <div
            className="skill-cloud"
            key={activeCategory.id}
            role="group"
            aria-label={`${activeCategory.title} technologies`}
          >
            {activeCategory.items.map((item, index) => (
              <motion.button
                key={item.name}
                type="button"
                className={`skill-chip ${activeSkill.name === item.name ? 'is-active' : ''}`}
                onClick={() => setActiveSkill(item)}
                onFocus={() => setActiveSkill(item)}
                onMouseEnter={() => setActiveSkill(item)}
                aria-pressed={activeSkill.name === item.name}
                aria-label={`${item.name}. ${item.note}`}
                initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.025, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="skill-chip__dot" />
                {item.name}
                <span className="skill-chip__index">{String(index + 1).padStart(2, '0')}</span>
              </motion.button>
            ))}
          </div>

          <div className="skill-detail" aria-live="off">
            <div className="skill-detail__icon">
              <CornerDownRight size={16} />
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeCategory.id}-${activeSkill.name}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <span>
                  {activeCategory.title} / {activeSkill.name}
                </span>
                <p>{activeSkill.note}</p>
              </motion.div>
            </AnimatePresence>
            <ArrowUpRight size={17} className="skill-detail__arrow" />
          </div>
        </div>
      </div>
    </div>
  )
}
