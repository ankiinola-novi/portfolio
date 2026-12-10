import { ArrowDownRight } from 'lucide-react'
import { projects } from '../data/projects'
import { ProjectCarousel } from '../components/ProjectCarousel'
import { Reveal } from '../components/Reveal'

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-topline">
          <span className="eyebrow">
            <span>02</span> PROJECTS / SELECTED WORK
          </span>
          <span className="section-topline__note">HORIZONTAL INDEX · 08 ENTRIES</span>
        </div>

        <div className="projects__heading">
          <Reveal>
            <h2>
              Selected <span className="serif">work</span>
              <sup>{String(projects.length).padStart(2, '0')}</sup>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="projects__heading-side">
            <p>
              Applications, experiments, and systems work. Each entry opens into the thinking,
              implementation, and the parts I actually touched.
            </p>
            <span>
              <ArrowDownRight size={15} /> OPEN A CASE STUDY
            </span>
          </Reveal>
        </div>

        <ProjectCarousel />

        <div className="projects__footnote">
          <span>NOTE / VISUALS</span>
          <p>
            All project previews are custom illustrative interfaces built for this portfolio. They
            are not presented as product screenshots, and no project metrics or user counts are
            invented.
          </p>
          <span className="projects__footnote-mark">PROJECT INDEX / 2026</span>
        </div>
      </div>
    </section>
  )
}
