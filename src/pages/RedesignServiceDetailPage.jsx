import { useEffect } from 'react'
import { Check } from 'lucide-react'
import {
  EnquiryForm,
  FAQ,
  Layout,
  ProcessSteps,
  ProjectCard,
} from '../components/redesign'
import { getCopy, localePath, projectsData, siteConfig } from '../lib/redesign'

const SLUG_TO_PROJECT_TYPE = {
  'rooftop-garden': 'rooftop',
  'landscape-design': 'landscape',
  'carpet-grass': 'lawn',
  'vertical-garden': 'vertical',
  'garden-care': 'care',
}

export default function RedesignServiceDetailPage({ slug, lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const sp = c.servicesPage
  const detail = sp.details[slug]
  const serviceMeta = c.services.find((s) => s.slug === slug)
  const projectType = SLUG_TO_PROJECT_TYPE[slug]
  const relatedProjects = projectsData.filter((p) => p.type === projectType)
  const showCareTiers = slug === 'garden-care' && Boolean(siteConfig.showCarePlans)

  useEffect(() => {
    if (detail?.title) document.title = detail.title
  }, [detail])

  if (!detail || !serviceMeta) return null

  return (
    <Layout
      lang={lang}
      currentPath={localePath(`/services/${slug}`, lang)}
      onNavigate={onNavigate}
    >
      {/* Hero + Intro */}
      <section className="dg-hero">
        <div className="dg-container dg-hero-grid">
          <div className="dg-hero-copy">
            <h1>{detail.heading}</h1>
            <p className="dg-hero-lead">{detail.intro}</p>
          </div>
          <div className="dg-hero-media">
            <img
              src={serviceMeta.image}
              alt={serviceMeta.imageAlt}
              width="1200"
              height="900"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Three key points */}
      <section className="dg-section dg-section-tint" aria-labelledby="dg-points-heading">
        <div className="dg-container">
          <h2 id="dg-points-heading" className="dg-section-title">
            {sp.pointsHeading}
          </h2>
          <ul className="dg-points-list">
            {detail.points.map((point) => (
              <li key={point} className="dg-point-card">
                <span className="dg-icon-badge" aria-hidden="true">
                  <Check size={20} />
                </span>
                <strong style={{ alignSelf: 'center' }}>{point}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Optional Care Plans (only when siteConfig.showCarePlans is true) */}
      {showCareTiers && (
        <section className="dg-section" aria-labelledby="dg-care-tiers-heading">
          <div className="dg-container">
            <h2 id="dg-care-tiers-heading" className="dg-section-title">
              {sp.careTiersHeading}
            </h2>
            <div className="dg-grid">
              {sp.careTiers.map((tier) => (
                <div key={tier.name} className="dg-box">
                  <h3>{tier.name}</h3>
                  <p className="dg-muted" style={{ marginTop: '0.5rem' }}>
                    {tier.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="dg-muted dg-sm" style={{ marginTop: '1rem' }}>
              {sp.careTiersNote}
            </p>
          </div>
        </section>
      )}

      {/* Process (H6) */}
      <ProcessSteps lang={lang} />

      {/* Related Projects (hidden while empty) */}
      {relatedProjects.length > 0 && (
        <section className="dg-section dg-section-tint" aria-labelledby="dg-rel-projects">
          <div className="dg-container">
            <h2 id="dg-rel-projects" className="dg-section-title">
              {sp.projectsHeading}
            </h2>
            <div className="dg-grid">
              {relatedProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  lang={lang}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="dg-section" aria-labelledby="dg-svc-faq">
        <div className="dg-container" style={{ maxWidth: '52rem' }}>
          <h2 id="dg-svc-faq" className="dg-section-title">
            {sp.faqHeading}
          </h2>
          <FAQ items={detail.faqs} />
        </div>
      </section>

      {/* Enquiry form with service preselected */}
      <section className="dg-section dg-section-tint" aria-labelledby="dg-svc-form">
        <div className="dg-container" style={{ maxWidth: '48rem' }}>
          <div className="dg-box">
            <h2 id="dg-svc-form" style={{ marginBottom: '1.25rem' }}>
              {sp.formHeading}
            </h2>
            <EnquiryForm lang={lang} defaultService={slug} />
          </div>
        </div>
      </section>
    </Layout>
  )
}
