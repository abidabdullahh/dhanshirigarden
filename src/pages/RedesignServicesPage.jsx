import { useEffect } from 'react'
import { CTABand, Layout, ProcessSteps, ServiceCard } from '../components/redesign'
import { getCopy, localePath, toBanglaDigits } from '../lib/redesign'

export default function RedesignServicesPage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const sp = c.servicesPage

  useEffect(() => {
    document.title =
      lang === 'en' ? 'Services | Dhanshiri Garden' : 'সেবাসমূহ | ধানসিঁড়ি গার্ডেন'
  }, [lang])

  return (
    <Layout lang={lang} currentPath={localePath('/services', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <div style={{ marginBottom: 'var(--s3)' }}>
            <h1>{sp.heading}</h1>
            <p className="dg-muted" style={{ marginTop: '0.75rem' }}>
              {sp.intro}
            </p>
          </div>
          <div className="dg-bento-grid">
            {c.services.map((service, idx) => {
              const num = String(idx + 1).padStart(2, '0')
              return (
                <ServiceCard
                  key={service.slug}
                  href={service.href}
                  image={service.image}
                  imageAlt={service.imageAlt}
                  title={service.title}
                  line={service.line}
                  indexLabel={lang === 'bn' ? toBanglaDigits(num) : num}
                  ctaLabel={lang === 'bn' ? 'বিস্তারিত দেখুন' : 'Explore service'}
                  onNavigate={onNavigate}
                />
              )
            })}
          </div>
        </div>
      </section>

      <ProcessSteps lang={lang} />
      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
