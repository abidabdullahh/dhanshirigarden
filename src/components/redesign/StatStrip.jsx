import { formatCount, getCopy, siteConfig } from '../../lib/redesign'

export default function StatStrip({ lang = 'bn' }) {
  if (!siteConfig.stats?.show) return null

  const c = getCopy(lang)
  const items = [
    { value: formatCount(siteConfig.stats.years, lang), label: c.stats.yearsLabel },
    { value: `${formatCount(siteConfig.stats.projects, lang)}+`, label: c.stats.projectsLabel },
    { value: `${formatCount(siteConfig.stats.plants, lang)}+`, label: c.stats.plantsLabel },
  ]

  return (
    <section className="dg-stats-section" aria-label={c.stats.heading}>
      <div className="dg-container">
        <div className="dg-stats-bar">
          {items.map((item) => (
            <div key={item.label} className="dg-stat-item">
              <span className="dg-stat-value">{item.value}</span>
              <span className="dg-stat-rule" aria-hidden="true" />
              <span className="dg-muted dg-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
