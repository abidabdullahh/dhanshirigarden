import Button from './Button'
import { trackEvent } from '../../lib/analytics'
import { buildWhatsAppUrl, getCopy, getCtaLabel, localePath } from '../../lib/redesign'

export default function CTABand({ lang = 'bn', heading, onNavigate }) {
  const c = getCopy(lang)
  const contactHref = localePath('/contact', lang)
  const whatsappHref = buildWhatsAppUrl()

  const handlePrimaryClick = (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(contactHref)
    }
  }

  return (
    <section className="dg-cta-band" aria-labelledby="dg-cta-heading">
      <div className="dg-container">
        <div className="dg-cta-inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <span className="dg-eyebrow" style={{ marginBottom: 0 }}>
              <span className="dg-dot" aria-hidden="true" />
              <span>{c.brand.name}</span>
            </span>
            <h2 id="dg-cta-heading">{heading || c.cta.heading}</h2>
          </div>
          <div className="dg-btn-row">
            <Button href={contactHref} variant="primary" onClick={handlePrimaryClick}>
              {getCtaLabel(lang)}
            </Button>
            <Button
              href={whatsappHref}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'cta_band' })}
            >
              {c.cta.secondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
