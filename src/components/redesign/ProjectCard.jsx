import { getCopy, localePath } from '../../lib/redesign'

export default function ProjectCard({ project, lang = 'bn', onNavigate }) {
  const c = getCopy(lang)

  if (!project) {
    return (
      <div className="dg-box dg-muted">
        <p>{c.projects.empty}</p>
      </div>
    )
  }

  const href = localePath(`/projects/${project.slug}`, lang)
  const title = project.title?.[lang] || project.title?.bn || project.slug
  const typeLabel = c.projects.types[project.type] || project.type
  const cityLabel = c.projects.cities[project.city] || project.city

  const handleClick = (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <a href={href} onClick={handleClick} className="dg-card-link">
      <div className="dg-card-media">
        {project.cover && (
          <img
            src={project.cover}
            alt={title}
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="dg-card-body">
        <div className="dg-meta-row">
          {typeLabel && <span className="dg-chip">{typeLabel}</span>}
          {cityLabel && <span>{cityLabel}</span>}
          {project.area && <span>{project.area}</span>}
        </div>
        <h3>{title}</h3>
      </div>
    </a>
  )
}
