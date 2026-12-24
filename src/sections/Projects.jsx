import { featuredProject, otherProjects } from '../data/projects'
import { ProjectFeature } from '../components/ProjectFeature'

function ProjectOrbit({ project }) {
  return (
    <article className="orbit-card">
      <div className="orbit-visual" aria-hidden="true">
        <span className="orbit-ring" />
        <span className="orbit-planet" />
      </div>
      <h3 className="orbit-name">{project.title}</h3>
      <p className="orbit-desc">{project.summary}</p>
      {project.tech?.length > 0 && (
        <ul className="orbit-tech">
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      )}
      {(project.repo || project.demo) && (
        <div className="orbit-links">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer">
              Repository ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live demo ↗
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section-title reveal">Projects</h2>

      {featuredProject && <ProjectFeature project={featuredProject} />}

      {otherProjects.length > 0 ? (
        <div className="orbit-grid">
          {otherProjects.map((project) => (
            <ProjectOrbit key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="future-slot reveal">
          <div className="future-visual" aria-hidden="true">
            <span className="future-ring" />
            <span className="future-planet" />
            <span className="future-moon" />
          </div>
          <p className="future-kicker">Next launch</p>
          <p className="future-note">More projects will enter orbit here as they are completed.</p>
        </div>
      )}
    </section>
  )
}
