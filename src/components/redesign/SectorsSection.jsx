import { getCopy } from '../../lib/redesign'

export default function SectorsSection({ lang = 'bn' }) {
  const s = getCopy(lang).home.sectors

  return (
    <section id="sectors" className="dg-section dg-section-tint" aria-labelledby="dg-sectors-heading">
      <div className="dg-container">
        <div className="dg-section-header">
          <span className="dg-eyebrow">
            <span className="dg-dot" aria-hidden="true" />
            <span>{s.eyebrow}</span>
          </span>
          <h2 id="dg-sectors-heading" className="dg-section-title">
            {s.heading}
          </h2>
          <p className="dg-muted">{s.intro}</p>
        </div>

        <div className="dg-sectors-grid">
          {s.items.map((item) => (
            <article key={item.key} className="dg-sector-card">
              <div className="dg-sector-media">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width="1200"
                  height="900"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="dg-sector-body">
                <h3>{item.title}</h3>
                <p className="dg-muted dg-sm">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
