import { useEffect } from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { EnquiryForm, Layout } from '../components/redesign'
import { trackEvent } from '../lib/analytics'
import { buildWhatsAppUrl, getCopy, localePath, siteConfig } from '../lib/redesign'

export default function RedesignContactPage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const cp = c.contactPage
  const whatsappHref = buildWhatsAppUrl()

  useEffect(() => {
    document.title =
      lang === 'en' ? 'Contact | Dhanshiri Garden' : 'যোগাযোগ | ধানসিঁড়ি গার্ডেন'
  }, [lang])

  return (
    <Layout lang={lang} currentPath={localePath('/contact', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <div style={{ marginBottom: 'var(--s3)' }}>
            <h1>{cp.heading}</h1>
            <p className="dg-muted" style={{ marginTop: '0.75rem' }}>
              {cp.intro}
            </p>
          </div>

          <div className="dg-contact-grid">
            <div className="dg-box">
              <h2 style={{ marginBottom: '1.25rem' }}>{cp.formHeading}</h2>
              <EnquiryForm lang={lang} />
            </div>

            <aside className="dg-box" aria-labelledby="dg-contact-info-heading">
              <h2 id="dg-contact-info-heading" style={{ marginBottom: '1.25rem' }}>
                {cp.infoHeading}
              </h2>

              <div className="dg-contact-list">
                <div className="dg-contact-item">
                  <strong>{cp.phonesLabel}</strong>
                  <a
                    href={`tel:${siteConfig.phonePrimary}`}
                    className="dg-contact-link"
                    onClick={() => trackEvent('call_click', { location: 'contact_page', line: 'primary' })}
                  >
                    <Phone size={18} aria-hidden="true" />
                    <span>{siteConfig.phonePrimary}</span>
                  </a>
                  <a
                    href={`tel:${siteConfig.phoneSecondary}`}
                    className="dg-contact-link"
                    onClick={() => trackEvent('call_click', { location: 'contact_page', line: 'secondary' })}
                  >
                    <Phone size={18} aria-hidden="true" />
                    <span>{siteConfig.phoneSecondary}</span>
                  </a>
                </div>

                <div className="dg-contact-item">
                  <strong>{cp.whatsappLabel}</strong>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dg-contact-link"
                    onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>{siteConfig.phonePrimary}</span>
                  </a>
                </div>

                <div className="dg-contact-item">
                  <strong>{cp.emailLabel}</strong>
                  <a href={`mailto:${siteConfig.email}`} className="dg-contact-link">
                    <Mail size={18} aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </div>

                <div className="dg-contact-item">
                  <strong>{cp.addressesLabel}</strong>
                  <p className="dg-muted dg-sm" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <MapPin size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.2rem', color: 'var(--green)' }} />
                    <span>
                      <strong style={{ color: 'var(--ink)' }}>{c.brand.officeLabel}:</strong>{' '}
                      {c.brand.officeAddress}
                    </span>
                  </p>
                  <p className="dg-muted dg-sm" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <MapPin size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.2rem', color: 'var(--green)' }} />
                    <span>
                      <strong style={{ color: 'var(--ink)' }}>{c.brand.nurseryLabel}:</strong>{' '}
                      {c.brand.nurseryAddress}
                    </span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  )
}
