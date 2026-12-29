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
      <div className="dg-container dg-cta-inner">
        <h2 id="dg-cta-heading">{heading || c.cta.heading}</h2>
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
    </section>
  )
}
