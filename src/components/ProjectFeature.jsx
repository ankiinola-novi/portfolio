import { ProjectPreview } from './ProjectPreview'

function ProjectLinks({ project }) {
  if (!project.repo && !project.demo) {
    return (
      <p className="link-pending">
        Repository and live demo links will be added when they are published.
      </p>
    )
  }

  return (
    <div className="feature-links">
      {project.repo && (
        <a className="action-link" href={project.repo} target="_blank" rel="noreferrer">
          Repository <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.demo && (
        <a className="action-link" href={project.demo} target="_blank" rel="noreferrer">
          Live demo <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

export function ProjectFeature({ project }) {
  return (
    <article className="featured-project reveal">
      <div className="featured-top">
        <span className="featured-index">{project.index} / Featured</span>
        <span className="featured-rule" aria-hidden="true" />
        <span className="featured-status">
          <i aria-hidden="true" />
          {project.status}
        </span>
      </div>

      <div className="featured-grid">
        <div className="featured-copy">
          <p className="featured-category">{project.category}</p>
          <h3 className="featured-title">
            <span>{project.titleLead}</span>
            <em>{project.titleRest}</em>
          </h3>

          <p className="featured-summary">{project.summary}</p>
          <p className="featured-desc">{project.description}</p>
        </div>

        <div className="featured-visual">
          <ProjectPreview project={project} />
        </div>

        <div className="featured-details">
          <div className="feature-block">
            <p className="feature-block-label">Capabilities</p>
            <ul className="feature-list">
              {project.features.map((feature) => (
                <li key={feature}>
                  <span aria-hidden="true">+</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="feature-block">
            <p className="feature-block-label">Built with</p>
            <ul className="tech-tags">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}
