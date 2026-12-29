import { useEffect } from 'react'
import { Layout } from '../components/redesign'
import { getCopy, localePath, siteConfig } from '../lib/redesign'

export default function RedesignPrivacyPage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const pp = c.privacyPage

  useEffect(() => {
    document.title = pp.title
  }, [pp.title])

  return (
    <Layout lang={lang} currentPath={localePath('/privacy', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container" style={{ maxWidth: '48rem' }}>
          <h1 className="dg-section-title">{pp.heading}</h1>
          <p className="dg-muted" style={{ marginBottom: '2rem' }}>
            {pp.summary}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {pp.sections.map((section, idx) => (
              <div key={section.heading} className="dg-box">
                <h2>{section.heading}</h2>
                <p className="dg-muted" style={{ marginTop: '0.625rem' }}>
                  {section.body}
                </p>
                {idx === pp.sections.length - 1 && (
                  <p style={{ marginTop: '0.625rem' }}>
                    <a href={`mailto:${siteConfig.email}`} className="dg-inline-link">
                      {siteConfig.email}
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
