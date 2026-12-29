import { useEffect } from 'react'
import { ArrowRight, Sprout, Stethoscope, Layers, Leaf, MapPin } from 'lucide-react'
import {
  Button,
  CTABand,
  FAQ,
  Layout,
  ProcessSteps,
  ProjectCard,
  ServiceCard,
  StatStrip,
} from '../components/redesign'
import {
  buildWhatsAppUrl,
  getCopy,
  getCtaLabel,
  localePath,
  projectsData,
  toBanglaDigits,
} from '../lib/redesign'
import { trackEvent } from '../lib/analytics'

const WHY_ICONS = [Sprout, Stethoscope, Layers]

export default function RedesignHomePage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const h = c.home
  const isBn = lang === 'bn'
  const contactHref = localePath('/contact', lang)
  const aboutHref = localePath('/about', lang)
  const whatsappHref = buildWhatsAppUrl()
  const latestProjects = projectsData.slice(0, 3)

  useEffect(() => {
    document.title =
      lang === 'en'
        ? 'Dhanshiri Garden | Landscape and Rooftop Gardens'
        : 'ধানসিঁড়ি গার্ডেন | ল্যান্ডস্কেপ ও ছাদবাগান'
  }, [lang])

  const go = (e, href) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <Layout lang={lang} currentPath={localePath('/', lang)} onNavigate={onNavigate}>
      {/* H2 Hero */}
      <section className="dg-hero">
        <div className="dg-container dg-hero-grid">
          <div className="dg-hero-copy">
            <span className="dg-eyebrow dg-eyebrow-pill">
              <span className="dg-dot" aria-hidden="true" />
              <span>{isBn ? 'ঢাকা ও নওগাঁ' : 'Dhaka & Naogaon'}</span>
            </span>
            <h1>{h.hero.title}</h1>
            <p className="dg-hero-lead">{h.hero.text}</p>
            <div className="dg-btn-row">
              <Button href={contactHref} variant="primary" onClick={(e) => go(e, contactHref)}>
                {getCtaLabel(lang)}
              </Button>
              <Button
                href={whatsappHref}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
              >
                {c.nav.whatsapp}
              </Button>
            </div>
          </div>

          <div className="dg-hero-media-wrap">
            <div className="dg-hero-media">
              <img
                src={h.hero.image}
                alt={h.hero.imageAlt}
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
              />
              <span className="dg-hero-caption">
                <MapPin size={15} aria-hidden="true" style={{ color: 'var(--green)' }} />
                <span>{c.brand.tagline}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* H3 Stats */}
      <StatStrip lang={lang} />

      {/* H4 Services — balanced 5-card bento grid */}
      <section id="services" className="dg-section dg-section-tint" aria-labelledby="dg-services-heading">
        <div className="dg-container">
          <div className="dg-section-header">
            <span className="dg-eyebrow">
              <span className="dg-dot" aria-hidden="true" />
              <span>{c.brand.name}</span>
            </span>
            <h2 id="dg-services-heading" className="dg-section-title">
              {h.servicesHeading}
            </h2>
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
                  indexLabel={isBn ? toBanglaDigits(num) : num}
                  ctaLabel={isBn ? 'বিস্তারিত দেখুন' : 'Explore service'}
                  onNavigate={onNavigate}
                />
              )
            })}
          </div>
        </div>
      </section>

      {/* H5 Projects (hidden while empty) */}
      {latestProjects.length > 0 && (
        <section id="works" className="dg-section" aria-labelledby="dg-works-heading">
          <div className="dg-container">
            <div className="dg-section-header">
              <h2 id="dg-works-heading" className="dg-section-title">
                {h.projectsHeading}
              </h2>
            </div>
            <div className="dg-grid">
              {latestProjects.map((project) => (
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

      {/* H6 Process — connected architectural timeline */}
      <div id="process">
        <ProcessSteps lang={lang} />
      </div>

      {/* H7 Why us */}
      <section className="dg-section dg-section-tint" aria-labelledby="dg-why-heading">
        <div className="dg-container">
          <div className="dg-section-header">
            <span className="dg-eyebrow">
              <span className="dg-dot" aria-hidden="true" />
              <span>{c.brand.tagline}</span>
            </span>
            <h2 id="dg-why-heading" className="dg-section-title">
              {h.whyUs.heading}
            </h2>
          </div>
          <div className="dg-why-grid">
            {h.whyUs.items.map((item, idx) => {
              const Icon = WHY_ICONS[idx] || Leaf
              return (
                <div key={item.title} className="dg-why-card">
                  <span className="dg-icon-badge" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3>{item.title}</h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* H8 Founder — editorial offset frame spread */}
      <section id="about" className="dg-section" aria-labelledby="dg-founder-heading">
        <div className="dg-container dg-split">
          <div className="dg-portrait-wrap">
            <div className="dg-portrait">
              <img
                src={h.founder.image}
                alt={h.founder.imageAlt}
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="dg-split-copy">
            <span className="dg-eyebrow">
              <span className="dg-dot" aria-hidden="true" />
              <span>{h.founder.heading}</span>
            </span>
            <h2 id="dg-founder-heading">{h.founder.name}</h2>
            <p className="dg-muted">{h.founder.role}</p>
            <a href={aboutHref} className="dg-inline-link" onClick={(e) => go(e, aboutHref)}>
              <span>{h.founder.linkLabel}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* H10 FAQ — borderless architectural accordion */}
      <section id="faq" className="dg-section dg-section-tint" aria-labelledby="dg-faq-heading">
        <div className="dg-container" style={{ maxWidth: '54rem' }}>
          <div className="dg-section-header">
            <span className="dg-eyebrow">
              <span className="dg-dot" aria-hidden="true" />
              <span>{isBn ? 'প্রশ্নোত্তর' : 'FAQ'}</span>
            </span>
            <h2 id="dg-faq-heading" className="dg-section-title">
              {h.faqHeading}
            </h2>
          </div>
          <FAQ items={h.faqs} />
        </div>
      </section>

      {/* H11 Final CTA */}
      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
