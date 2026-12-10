import { skillCategories } from '../data/skills'
import { SkillExplorer } from '../components/SkillExplorer'
import { Reveal } from '../components/Reveal'

export function Skills() {
  const total = skillCategories.reduce((count, category) => count + category.items.length, 0)

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>03</span> SKILLS / TOOLKIT
          </span>
          <span className="section-topline__note">INTERACTIVE CAPABILITY INDEX</span>
        </div>

        <div className="skills__heading">
          <Reveal>
            <h2>
              The tools I <span className="serif">reach for</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="skills__heading-side">
            <p>
              A map of languages, platforms, and environments across {total} entries. Select a
              domain, then hover or focus any technology for context.
            </p>
            <span>NO PERCENTAGES / NO INVENTED LEVELS</span>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <SkillExplorer />
        </Reveal>

        <div className="skills__marquee" aria-hidden="true">
          <div>
            {[...skillCategories, ...skillCategories].map((category, index) => (
              <span key={`${category.id}-${index}`}>
                {category.title}
                <i />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
