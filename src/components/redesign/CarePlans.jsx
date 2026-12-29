import { AlertCircle, Check } from 'lucide-react'
import Button from './Button'
import { buildWhatsAppUrl, getCopy, siteConfig } from '../../lib/redesign'
import { trackEvent } from '../../lib/analytics'

export default function CarePlans({ lang = 'bn', tint = false }) {
  if (!siteConfig.showCarePlans) return null

  const c = getCopy(lang)
  const sp = c.servicesPage

  return (
    <section
      id="care-plans"
      className={`dg-section ${tint ? 'dg-section-tint' : ''}`.trim()}
      aria-labelledby="dg-care-plans-heading"
    >
      <div className="dg-container">
        <div className="dg-section-header">
          <span className="dg-eyebrow">
            <span className="dg-dot" aria-hidden="true" />
            <span>{sp.careTiersEyebrow}</span>
          </span>
          <h2 id="dg-care-plans-heading" className="dg-section-title">
            {sp.careTiersHeading}
          </h2>
          <p className="dg-muted">{sp.careTiersIntro}</p>
        </div>

        <div className="dg-plans-grid">
          {sp.careTiers.map((tier) => {
            const msg =
              lang === 'bn'
                ? `হ্যালো, আমি "${tier.name}" (${tier.price}) বাগান পরিচর্যা প্যাকেজ সম্পর্কে জানতে চাই।`
                : `Hello, I would like to book the "${tier.name}" (${tier.price}) garden care plan.`
            return (
              <article
                key={tier.id}
                className={`dg-plan-card ${tier.featured ? 'is-featured' : ''}`}
              >
                <div className="dg-plan-head">
                  <h3>{tier.name}</h3>
                  {tier.badge && <span className="dg-badge-soil">{tier.badge}</span>}
                </div>

                <div className="dg-plan-price-row">
                  <span className="dg-plan-price">{tier.price}</span>
                  <span className="dg-muted dg-sm">/ {tier.cadence}</span>
                </div>

                <p className="dg-muted dg-sm">{tier.detail}</p>

                <ul className="dg-plan-features">
                  {tier.features.map((feat) => (
                    <li key={feat}>
                      <Check size={17} aria-hidden="true" className="dg-plan-check" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                  <Button
                    href={buildWhatsAppUrl(msg)}
                    variant={tier.featured ? 'primary' : 'secondary'}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: '100%' }}
                    onClick={() => trackEvent('whatsapp_click', { location: 'care_plan', plan: tier.id })}
                  >
                    {sp.careTiersCta}
                  </Button>
                </div>
              </article>
            )
          })}
        </div>

        <div className="dg-plan-disclaimer" role="note">
          <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--soil)' }} />
          <span>{sp.careTiersNote}</span>
        </div>
      </div>
    </section>
  )
}
