import { useEffect } from 'react'
import { Button, CTABand, Layout } from '../components/redesign'
import { getCopy, localePath, siteConfig } from '../lib/redesign'

export default function RedesignBlogPage({ slug = '', lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const bp = c.blogPage
  const articles = siteConfig.publishBlogDrafts ? bp.articles : []
  const activeArticle = slug ? articles.find((a) => a.slug === slug) : null

  useEffect(() => {
    document.title = activeArticle
      ? `${activeArticle.title} | ${c.brand.name}`
      : bp.title
  }, [activeArticle, c.brand.name, bp.title])

  const go = (e, href) => {
    if (onNavigate && href.startsWith('/')) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  if (slug && activeArticle) {
    const blogHref = localePath('/blog', lang)
    const serviceHref = localePath(`/services/${activeArticle.service}`, lang)
    return (
      <Layout
        lang={lang}
        currentPath={localePath(`/blog/${slug}`, lang)}
        onNavigate={onNavigate}
      >
        <section className="dg-section">
          <div className="dg-container" style={{ maxWidth: '48rem' }}>
            <a href={blogHref} className="dg-inline-link" onClick={(e) => go(e, blogHref)}>
              ← {bp.backLabel}
            </a>
            <article className="dg-article-body" style={{ marginTop: '1.25rem' }}>
              <span className="dg-badge-soil">{bp.draftBadge}</span>
              <h1>{activeArticle.title}</h1>
              <p>{activeArticle.body}</p>
              <div style={{ marginTop: '0.75rem' }}>
                <Button href={serviceHref} variant="primary" onClick={(e) => go(e, serviceHref)}>
                  {bp.relatedServiceLabel}
                </Button>
              </div>
            </article>
          </div>
        </section>
        <CTABand lang={lang} onNavigate={onNavigate} />
      </Layout>
    )
  }

  return (
    <Layout lang={lang} currentPath={localePath('/blog', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <div style={{ marginBottom: 'var(--s3)' }}>
            <h1>{bp.heading}</h1>
            {bp.intro && (
              <p className="dg-muted" style={{ marginTop: '0.75rem' }}>
                {bp.intro}
              </p>
            )}
          </div>
          {articles.length === 0 ? (
            <div className="dg-box dg-muted">
              <p>{bp.empty}</p>
            </div>
          ) : (
            <div className="dg-grid">
              {articles.map((article) => {
                const href = localePath(`/blog/${article.slug}`, lang)
                return (
                  <article key={article.slug} className="dg-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <span className="dg-badge-soil">{bp.draftBadge}</span>
                    <h2 style={{ fontSize: 'var(--fs-h3)' }}>{article.title}</h2>
                    <p className="dg-muted dg-sm">{article.body}</p>
                    <a
                      href={href}
                      className="dg-inline-link"
                      style={{ marginTop: 'auto' }}
                      onClick={(e) => go(e, href)}
                    >
                      {bp.readMore}
                    </a>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>
      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
