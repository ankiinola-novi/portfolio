import { useRef } from 'react'
import {
  Boxes,
  Braces,
  Database,
  Layers,
  Network,
  Rocket,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { journey } from '../data/journey'
import { Reveal } from '../components/Reveal'

const icons = { Braces, Layers, Database, Sparkles, Terminal, Boxes, Network, Rocket }

export function Journey() {
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 60%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 })

  return (
    <section id="journey" className="section journey">
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>05</span> JOURNEY / DEVELOPMENT
          </span>
          <span className="section-topline__note">THEMED TRACK · NON-CHRONOLOGICAL</span>
        </div>

        <div className="journey__grid">
          <aside className="journey__intro">
            <Reveal>
              <h2>
                A development
                <br />
                <span className="serif">journey</span>, not a
                <br />
                résumé.
              </h2>
              <p>
                A map of the areas I keep returning to. No employers, job titles, or dates are
                implied; this is a track of exploration, organized by theme.
              </p>
              <div className="journey__compass" aria-hidden="true">
                <span className="journey__compass-ring" />
                <span className="journey__compass-ring journey__compass-ring--inner" />
                <span className="journey__compass-core">HA</span>
                <i className="journey__compass-point journey__compass-point--n">N</i>
                <i className="journey__compass-point journey__compass-point--e">E</i>
                <i className="journey__compass-point journey__compass-point--s">S</i>
                <i className="journey__compass-point journey__compass-point--w">W</i>
              </div>
              <span className="journey__legend">
                <i /> SCROLL TO TRACE THE PATH
              </span>
            </Reveal>
          </aside>

          <div className="journey__track" ref={trackRef}>
            <div className="journey__line" aria-hidden="true" />
            <motion.div
              className="journey__line-fill"
              style={{ scaleY }}
              aria-hidden="true"
            />

            {journey.map((item, index) => {
              const Icon = icons[item.icon] ?? Sparkles
              return (
                <Reveal
                  key={item.title}
                  className={`journey-item ${index % 2 === 1 ? 'journey-item--offset' : ''}`}
                  delay={0.03}
                >
                  <div className="journey-item__node" aria-hidden="true">
                    <Icon size={15} />
                  </div>
                  <div className="journey-item__top">
                    <span>{item.label}</span>
                    <span>{item.index} / 08</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="journey-item__tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </Reveal>
              )
            })}

            <div className="journey__end" aria-hidden="true">
              <span />
              <em>CONTINUES /</em>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
