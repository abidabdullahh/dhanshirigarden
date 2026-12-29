import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { LogoMark } from '../ui/Logo'
import Button from './Button'
import { trackEvent } from '../../lib/analytics'
import {
  alternateLangPath,
  getCopy,
  getCtaLabel,
  localePath,
  projectsData,
  siteConfig,
} from '../../lib/redesign'

export default function Header({ lang = 'bn', currentPath = '/', onNavigate }) {
  const c = getCopy(lang)
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdownRef = useRef(null)

  const hasProjects = projectsData.length > 0
  const showBlog = Boolean(siteConfig.publishBlogDrafts)

  const navItems = [
    ...(hasProjects ? [{ href: localePath('/projects', lang), label: c.nav.projects }] : []),
    ...(hasProjects ? [{ href: localePath('/gallery', lang), label: c.nav.gallery }] : []),
    ...(showBlog ? [{ href: localePath('/blog', lang), label: c.nav.blog }] : []),
    { href: localePath('/about', lang), label: c.nav.about },
    { href: localePath('/contact', lang), label: c.nav.contact },
  ]

  const serviceLinks = c.services
  const langSwitchHref = alternateLangPath(currentPath, lang)
  const contactHref = localePath('/contact', lang)
  const homeHref = localePath('/', lang)
  const servicesHref = localePath('/services', lang)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false)
        setServicesOpen(false)
      }
    }
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const isActive = (href) => {
    const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
    return norm(currentPath) === norm(href)
  }

  const go = (e, href, eventName) => {
    if (eventName) trackEvent(eventName, { from: lang, to: href })
    setDrawerOpen(false)
    setServicesOpen(false)
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <>
      <header className={`dg-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="dg-container dg-header-inner">
          <a href={homeHref} className="dg-logo" onClick={(e) => go(e, homeHref)}>
            <LogoMark className="dg-logo-mark" />
            <span className="dg-logo-text">
              <span>{c.brand.name}</span>
              <span className="dg-logo-sub">{c.brand.tagline}</span>
            </span>
          </a>

          <nav className="dg-nav-desktop" aria-label={c.nav.menuAria}>
            <div className="dg-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="dg-nav-link"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <span>{c.nav.services}</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              {servicesOpen && (
                <div className="dg-dropdown-menu" role="menu" aria-label={c.nav.servicesMenuAria}>
                  <a
                    href={servicesHref}
                    role="menuitem"
                    className="dg-dropdown-item"
                    onClick={(e) => go(e, servicesHref)}
                  >
                    {c.nav.services}
                  </a>
                  {serviceLinks.map((service) => (
                    <a
                      key={service.slug}
                      href={service.href}
                      role="menuitem"
                      className="dg-dropdown-item"
                      onClick={(e) => go(e, service.href)}
                    >
                      {service.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="dg-nav-link"
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={(e) => go(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="dg-header-actions">
            <a
              href={langSwitchHref}
              className="dg-lang-switch"
              aria-label={c.nav.langSwitchLabel}
              onClick={(e) => go(e, langSwitchHref, 'language_switch')}
            >
              {c.nav.langSwitch}
            </a>
            <Button href={contactHref} variant="primary" onClick={(e) => go(e, contactHref)}>
              {getCtaLabel(lang)}
            </Button>
          </div>

          <div className="dg-mobile-controls">
            <a
              href={langSwitchHref}
              className="dg-lang-switch"
              aria-label={c.nav.langSwitchLabel}
              onClick={(e) => go(e, langSwitchHref, 'language_switch')}
            >
              {c.nav.langSwitch}
            </a>
            <button
              type="button"
              className="dg-menu-btn"
              aria-expanded={drawerOpen}
              aria-controls="dg-mobile-drawer"
              aria-label={drawerOpen ? c.nav.closeMenu : c.nav.openMenu}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <>
          <div
            className="dg-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
          />
          <nav
            id="dg-mobile-drawer"
            className="dg-drawer"
            aria-label={c.nav.menuAria}
          >
            <a
              href={servicesHref}
              className="dg-drawer-link"
              aria-current={isActive(servicesHref) ? 'page' : undefined}
              onClick={(e) => go(e, servicesHref)}
            >
              {c.nav.services}
            </a>
            <div className="dg-drawer-sub">
              {serviceLinks.map((service) => (
                <a
                  key={service.slug}
                  href={service.href}
                  className="dg-drawer-link"
                  aria-current={isActive(service.href) ? 'page' : undefined}
                  onClick={(e) => go(e, service.href)}
                >
                  {service.title}
                </a>
              ))}
            </div>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="dg-drawer-link"
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={(e) => go(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <div style={{ marginTop: '0.75rem' }}>
              <Button
                href={contactHref}
                variant="primary"
                style={{ width: '100%' }}
                onClick={(e) => go(e, contactHref)}
              >
                {getCtaLabel(lang)}
              </Button>
            </div>
          </nav>
        </>
      )}
    </>
  )
}
