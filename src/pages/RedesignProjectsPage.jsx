import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Button, CTABand, Layout, ProjectCard } from '../components/redesign'
import { getCopy, localePath, projectsData, toBanglaDigits } from '../lib/redesign'

const PAGE_SIZE = 12

export default function RedesignProjectsPage({ slug = '', lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const pp = c.projectsPage
  const isBn = lang === 'bn'
  const fmt = (n) => (isBn ? toBanglaDigits(n) : String(n))

  const [typeFilter, setTypeFilter] = useState('all')
  const [cityFilter, setCityFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const activeProject = slug ? projectsData.find((p) => p.slug === slug) : null

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title?.[lang] || activeProject.slug} | ${c.brand.name}`
      : pp.title
  }, [activeProject, lang, c.brand.name, pp.title])

  const typeCounts = useMemo(() => {
    const map = {}
    for (const p of projectsData) map[p.type] = (map[p.type] || 0) + 1
    return map
  }, [])

  const cityCounts = useMemo(() => {
    const map = {}
    for (const p of projectsData) map[p.city] = (map[p.city] || 0) + 1
    return map
  }, [])

  const availableTypes = Object.keys(typeCounts)
  const availableCities = Object.keys(cityCounts)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projectsData.filter((p) => {
      if (typeFilter !== 'all' && p.type !== typeFilter) return false
      if (cityFilter !== 'all' && p.city !== cityFilter) return false
      if (!q) return true
      const hay = [
        p.title?.bn,
        p.title?.en,
        c.projects.types[p.type],
        c.projects.cities[p.city],
        p.city,
        p.area,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [typeFilter, cityFilter, query, c.projects.types, c.projects.cities])

  const shown = filtered.slice(0, visibleCount)
  const remaining = Math.max(0, filtered.length - shown.length)
  const hasFilters = typeFilter !== 'all' || cityFilter !== 'all' || query.trim().length > 0

  const resetAll = () => {
    setTypeFilter('all')
    setCityFilter('all')
    setQuery('')
    setVisibleCount(PAGE_SIZE)
  }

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
            <p className="dg-projects-note">{c.home.projectsNote}</p>
          </div>
        </section>
        <CTABand lang={lang} onNavigate={onNavigate} />
      </Layout>
    )
  }

  return (
    <Layout lang={lang} currentPath={localePath('/projects', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <div className="dg-section-header">
            <span className="dg-eyebrow">
              <span className="dg-dot" aria-hidden="true" />
              <span>
                {isBn
                  ? `${fmt(projectsData.length)}টি প্রকল্প · ঢাকা ও বাংলাদেশ`
                  : `${projectsData.length} projects · Dhaka & Bangladesh`}
              </span>
            </span>
            <h1 className="dg-section-title">{pp.heading}</h1>
          </div>

          {projectsData.length === 0 ? (
            <div className="dg-box dg-muted">
              <p>{pp.empty}</p>
            </div>
          ) : (
            <>
              <div className="dg-filter-panel">
                <div className="dg-search-row">
                  <div className="dg-search-wrap">
                    <Search size={18} aria-hidden="true" className="dg-search-icon" />
                    <input
                      type="search"
                      value={query}
                      aria-label={pp.searchLabel}
                      placeholder={pp.searchPlaceholder}
                      className="dg-input dg-search-input"
                      onChange={(e) => {
                        setQuery(e.target.value)
                        setVisibleCount(PAGE_SIZE)
                      }}
                    />
                  </div>
                  {hasFilters && (
                    <button
                      type="button"
                      className="dg-filter-btn"
                      onClick={resetAll}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <X size={15} aria-hidden="true" />
                      <span>{pp.resetFilters}</span>
                    </button>
                  )}
                </div>

                <div className="dg-filter-group">
                  <span className="dg-filter-label">{pp.typeLabel}</span>
                  <div className="dg-filters" style={{ marginBottom: 0 }}>
                    <button
                      type="button"
                      className="dg-filter-btn"
                      aria-pressed={typeFilter === 'all'}
                      onClick={() => {
                        setTypeFilter('all')
                        setVisibleCount(PAGE_SIZE)
                      }}
                    >
                      {pp.allFilter}
                      <span className="dg-count-pill">({fmt(projectsData.length)})</span>
                    </button>
                    {availableTypes.map((key) => (
                      <button
                        key={key}
                        type="button"
                        className="dg-filter-btn"
                        aria-pressed={typeFilter === key}
                        onClick={() => {
                          setTypeFilter(key)
                          setVisibleCount(PAGE_SIZE)
                        }}
                      >
                        {c.projects.types[key] || key}
                        <span className="dg-count-pill">({fmt(typeCounts[key])})</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="dg-filter-group">
                  <span className="dg-filter-label">{pp.areaLabel}</span>
                  <div className="dg-filters" style={{ marginBottom: 0 }}>
                    <button
                      type="button"
                      className="dg-filter-btn"
                      aria-pressed={cityFilter === 'all'}
                      onClick={() => {
                        setCityFilter('all')
                        setVisibleCount(PAGE_SIZE)
                      }}
                    >
                      {pp.allFilter}
                    </button>
                    {availableCities.map((key) => (
                      <button
                        key={key}
                        type="button"
                        className="dg-filter-btn"
                        aria-pressed={cityFilter === key}
                        onClick={() => {
                          setCityFilter(key)
                          setVisibleCount(PAGE_SIZE)
                        }}
                      >
                        {c.projects.cities[key] || key}
                        <span className="dg-count-pill">({fmt(cityCounts[key])})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="dg-count-meta">
                <span>
                  {isBn
                    ? `দেখানো হচ্ছে ${fmt(shown.length)} / ${fmt(filtered.length)}টি প্রকল্প`
                    : `Showing ${shown.length} of ${filtered.length} projects`}
                </span>
              </div>

              {shown.length === 0 ? (
                <div className="dg-box dg-muted">
                  <p>{pp.noMatches}</p>
                </div>
              ) : (
                <div className="dg-projects-grid">
                  {shown.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      lang={lang}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              )}

              {remaining > 0 && (
                <div className="dg-load-more">
                  <Button
                    variant="secondary"
                    onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                  >
                    {`${pp.showMore} (+${fmt(remaining)})`}
                  </Button>
                </div>
              )}

              <p className="dg-projects-note">{c.home.projectsNote}</p>
            </>
          )}
        </div>
      </section>
      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
