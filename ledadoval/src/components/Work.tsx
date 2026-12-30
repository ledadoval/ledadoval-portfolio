import { featuredProjects, moreProjects } from '../data/projects'
import type { FeaturedProject } from '../data/projects'

function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="project">
      <div className="preview">
        {project.image ? (
          <img src={project.image} alt={project.previewLabel} loading="lazy" />
        ) : (
          project.previewLabel
        )}
      </div>
      <div className="project-body">
        <span className="eyebrow">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="section-title">
        <h2 id="work-title">Selected work.</h2>
        <p>Projects across development and data.</p>
      </div>
      <div className="work-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="more-work">
        {moreProjects.map((project) => (
          <div className="more-row" key={project.id}>
            <strong>{project.title}</strong>
            <span>{project.description}</span>
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={project.title + ' repository'}>
                ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
