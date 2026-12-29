import { socialIcons } from '../ui/socialIcons'
import { trackEvent } from '../../lib/analytics'
import { getActiveSocials, getCopy, localePath, siteConfig } from '../../lib/redesign'

export default function Footer({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const socials = getActiveSocials()
  const privacyHref = localePath('/privacy', lang)

  const go = (e, href) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <footer className="dg-footer">
      <div className="dg-container">
        <div className="dg-footer-grid">
          <div>
            <a
              href={localePath('/', lang)}
              className="dg-footer-logo-link"
              onClick={(e) => go(e, localePath('/', lang))}
            >
              <img
                src="/images/brand/logo-vertical-green.svg"
                alt={c.brand.name}
                width="200"
                height="102"
                className="dg-footer-logo-img"
              />
            </a>
            <p className="dg-muted dg-sm">{c.brand.tagline}</p>
            {socials.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <span className="dg-sm" style={{ fontWeight: 600 }}>
                  {c.footer.followHeading}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  {socials.map(([key, url]) => {
                    const Icon = socialIcons[key]
                    if (!Icon) return null
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={key}
                        className="dg-menu-btn"
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          <div>
            <strong className="dg-footer-heading">{c.footer.servicesHeading}</strong>
            <ul className="dg-footer-list">
              {c.services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.href}
                    className="dg-footer-link"
                    onClick={(e) => go(e, service.href)}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong className="dg-footer-heading">{c.footer.contactHeading}</strong>
            <ul className="dg-footer-list">
              <li>
                <a
                  href={`tel:${siteConfig.phonePrimary}`}
                  className="dg-footer-link"
                  onClick={() => trackEvent('call_click', { location: 'footer', line: 'primary' })}
                >
                  {siteConfig.phonePrimary}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneSecondary}`}
                  className="dg-footer-link"
                  onClick={() => trackEvent('call_click', { location: 'footer', line: 'secondary' })}
                >
                  {siteConfig.phoneSecondary}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="dg-footer-link">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <strong>{c.footer.addressesHeading}</strong>
            <ul className="dg-footer-list">
              <li className="dg-muted dg-sm">
                <strong style={{ color: 'var(--ink)' }}>{c.brand.officeLabel}:</strong>{' '}
                {c.brand.officeAddress}
              </li>
              <li className="dg-muted dg-sm">
                <strong style={{ color: 'var(--ink)' }}>{c.brand.nurseryLabel}:</strong>{' '}
                {c.brand.nurseryAddress}
              </li>
            </ul>
          </div>
        </div>

        <div className="dg-footer-bottom">
          <span>{c.footer.rights}</span>
          <a
            href={privacyHref}
            className="dg-footer-link"
            onClick={(e) => go(e, privacyHref)}
          >
            {c.footer.privacyLink}
          </a>
        </div>
      </div>
    </footer>
  )
}
