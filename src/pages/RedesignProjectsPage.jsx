import { useEffect, useState } from 'react'
import { CTABand, Layout, ProjectCard } from '../components/redesign'
import { getCopy, localePath, projectsData } from '../lib/redesign'

export default function RedesignProjectsPage({ slug = '', lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const pp = c.projectsPage
  const [typeFilter, setTypeFilter] = useState('all')
  const [cityFilter, setCityFilter] = useState('all')

  const activeProject = slug ? projectsData.find((p) => p.slug === slug) : null

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title?.[lang] || activeProject.slug} | ${c.brand.name}`
      : pp.title
  }, [activeProject, lang, c.brand.name, pp.title])

  const go = (e, href) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  if (slug && activeProject) {
    const projectsHref = localePath('/projects', lang)
    return (
      <Layout
        lang={lang}
        currentPath={localePath(`/projects/${slug}`, lang)}
        onNavigate={onNavigate}
      >
        <section className="dg-section">
          <div className="dg-container" style={{ maxWidth: '56rem' }}>
            <a href={projectsHref} className="dg-inline-link" onClick={(e) => go(e, projectsHref)}>
              ← {pp.backLabel}
            </a>
            <h1 style={{ marginTop: '1rem' }}>
              {activeProject.title?.[lang] || activeProject.slug}
            </h1>
            <div className="dg-meta-row" style={{ marginTop: '0.75rem' }}>
              <span className="dg-chip">
                {c.projects.types[activeProject.type] || activeProject.type}
              </span>
              <span>{c.projects.cities[activeProject.city] || activeProject.city}</span>
              {activeProject.area && <span>{activeProject.area}</span>}
            </div>
            {activeProject.cover && (
              <div className="dg-hero-media" style={{ marginTop: '1.5rem' }}>
                <img
                  src={activeProject.cover}
                  alt={activeProject.title?.[lang] || activeProject.slug}
                  width="1200"
                  height="900"
                />
              </div>
            )}
            <div className="dg-grid" style={{ marginTop: '2rem' }}>
              {activeProject.challenge?.[lang] && (
                <div className="dg-box">
                  <h3>{pp.challengeLabel}</h3>
                  <p className="dg-muted" style={{ marginTop: '0.5rem' }}>
                    {activeProject.challenge[lang]}
                  </p>
                </div>
              )}
              {activeProject.solution?.[lang] && (
                <div className="dg-box">
                  <h3>{pp.solutionLabel}</h3>
                  <p className="dg-muted" style={{ marginTop: '0.5rem' }}>
                    {activeProject.solution[lang]}
                  </p>
                </div>
              )}
              {activeProject.result?.[lang] && (
                <div className="dg-box">
                  <h3>{pp.resultLabel}</h3>
                  <p className="dg-muted" style={{ marginTop: '0.5rem' }}>
                    {activeProject.result[lang]}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
        <CTABand lang={lang} onNavigate={onNavigate} />
      </Layout>
    )
  }

  const availableTypes = [...new Set(projectsData.map((p) => p.type))]
  const availableCities = [...new Set(projectsData.map((p) => p.city))]

  const filtered = projectsData.filter(
    (p) =>
      (typeFilter === 'all' || p.type === typeFilter) &&
      (cityFilter === 'all' || p.city === cityFilter),
  )

  return (
    <Layout lang={lang} currentPath={localePath('/projects', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <h1 className="dg-section-title">{pp.heading}</h1>

          {projectsData.length === 0 ? (
            <div className="dg-box dg-muted">
              <p>{pp.empty}</p>
            </div>
          ) : (
            <>
              <div className="dg-filters">
                <button
                  type="button"
                  className="dg-filter-btn"
                  aria-pressed={typeFilter === 'all'}
                  onClick={() => setTypeFilter('all')}
                >
                  {pp.allFilter}
                </button>
                {availableTypes.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="dg-filter-btn"
                    aria-pressed={typeFilter === key}
                    onClick={() => setTypeFilter(key)}
                  >
                    {c.projects.types[key] || key}
                  </button>
                ))}
              </div>
              <div className="dg-filters">
                <button
                  type="button"
                  className="dg-filter-btn"
                  aria-pressed={cityFilter === 'all'}
                  onClick={() => setCityFilter('all')}
                >
                  {pp.allFilter}
                </button>
                {availableCities.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="dg-filter-btn"
                    aria-pressed={cityFilter === key}
                    onClick={() => setCityFilter(key)}
                  >
                    {c.projects.cities[key] || key}
                  </button>
                ))}
              </div>
              <div className="dg-projects-grid">
                {filtered.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    lang={lang}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
              <p className="dg-projects-note">{c.home.projectsNote}</p>
            </>
          )}
        </div>
      </section>
      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
