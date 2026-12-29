import { useEffect } from 'react'
import { CTABand, Layout } from '../components/redesign'
import { getCopy, localePath } from '../lib/redesign'

export default function RedesignAboutPage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const ap = c.aboutPage

  useEffect(() => {
    document.title = ap.title
  }, [ap.title])

  return (
    <Layout lang={lang} currentPath={localePath('/about', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container dg-split">
          <div className="dg-portrait-wrap">
            <div className="dg-portrait">
              <img
                src="/amir-ali.jpg"
                alt={c.home.founder.imageAlt}
                width="800"
                height="1000"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
          <div className="dg-split-copy">
            <h1>{ap.heading}</h1>
            <p>{ap.body}</p>
            <div style={{ marginTop: '0.5rem' }}>
              <h3>{ap.founderHeading}</h3>
              <p className="dg-muted dg-sm">{ap.founderRole}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="dg-section dg-section-tint" aria-labelledby="dg-locations-heading">
        <div className="dg-container">
          <h2 id="dg-locations-heading" className="dg-section-title">
            {ap.locationsHeading}
          </h2>
          <div className="dg-grid">
            <div className="dg-box">
              <h3>{c.brand.officeLabel}</h3>
              <p className="dg-muted" style={{ marginTop: '0.5rem' }}>
                {c.brand.officeAddress}
              </p>
            </div>
            <div className="dg-box">
              <h3>{c.brand.nurseryLabel}</h3>
              <p className="dg-muted" style={{ marginTop: '0.5rem' }}>
                {c.brand.nurseryAddress}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
