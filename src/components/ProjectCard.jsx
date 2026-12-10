import { ArrowUpRight } from 'lucide-react'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project, isActive, onOpen }) {
  return (
    <article
      className={`project-card ${isActive ? 'is-active' : ''}`}
      style={{ '--project-accent': project.accent, '--project-accent-2': project.accentSecondary }}
      aria-labelledby={`project-card-title-${project.id}`}
    >
      <span className="project-card__watermark" aria-hidden="true">
        {project.number}
      </span>
      <div className="project-card__info">
        <div className="project-card__meta">
          <span className="project-card__number">{project.number}</span>
          <span>{project.category}</span>
        </div>
        <h3 id={`project-card-title-${project.id}`}>{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>
        <div className="project-card__tags">
          {project.tech.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {project.tech.length > 4 && <span>+{project.tech.length - 4}</span>}
        </div>
        <button
          type="button"
          className="project-card__open"
          onClick={() => onOpen(project)}
          data-cursor="OPEN CASE"
          aria-label={`Open ${project.title} case study`}
        >
          <span>Open case study</span>
          <span className="project-card__open-icon">
            <ArrowUpRight size={17} />
          </span>
        </button>
      </div>
      <div className="project-card__preview">
        <ProjectVisual project={project} />
      </div>
      <span className="project-card__motif" aria-hidden="true">
        {project.motif}
      </span>
    </article>
  )
}
