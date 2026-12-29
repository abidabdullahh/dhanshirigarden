import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Button, CTABand, Layout } from '../components/redesign'
import { getCopy, localePath, projectsData } from '../lib/redesign'

export default function RedesignGalleryPage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const gp = c.galleryPage
  const [filter, setFilter] = useState('all')
  const [lightboxIdx, setLightboxIdx] = useState(-1)

  const seen = new Set()
  const items = projectsData.flatMap((project) => {
    const imgs = [project.cover, ...(project.images || [])].filter(Boolean)
    return imgs.reduce((acc, src) => {
      if (seen.has(src)) return acc
      seen.add(src)
      acc.push({
        src,
        type: project.type,
        alt: project.title?.[lang] || project.slug,
      })
      return acc
    }, [])
  })

  const availableTypes = [...new Set(items.map((item) => item.type))]
  const visible = filter === 'all' ? items : items.filter((item) => item.type === filter)

  useEffect(() => {
    document.title = gp.title
  }, [gp.title])

  useEffect(() => {
    if (lightboxIdx < 0) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(-1)
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % visible.length)
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + visible.length) % visible.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [lightboxIdx, visible.length])

  const activeItem = lightboxIdx >= 0 ? visible[lightboxIdx] : null

  return (
    <Layout lang={lang} currentPath={localePath('/gallery', lang)} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <h1 className="dg-section-title">{gp.heading}</h1>

          {items.length === 0 ? (
            <div className="dg-box dg-muted">
              <p>{gp.empty}</p>
            </div>
          ) : (
            <>
              <div className="dg-filters">
                <button
                  type="button"
                  className="dg-filter-btn"
                  aria-pressed={filter === 'all'}
                  onClick={() => {
                    setFilter('all')
                    setLightboxIdx(-1)
                  }}
                >
                  {gp.allFilter}
                </button>
                {availableTypes.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className="dg-filter-btn"
                    aria-pressed={filter === key}
                    onClick={() => {
                      setFilter(key)
                      setLightboxIdx(-1)
                    }}
                  >
                    {c.projects.types[key] || key}
                  </button>
                ))}
              </div>

              <div className="dg-gallery-grid">
                {visible.map((item, idx) => (
                  <button
                    key={`${item.src}-${idx}`}
                    type="button"
                    className="dg-gallery-btn"
                    onClick={() => setLightboxIdx(idx)}
                  >
                    <img src={item.src} alt={item.alt} width="800" height="600" loading="lazy" />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {activeItem && (
        <div className="dg-lightbox" role="dialog" aria-modal="true" aria-label={activeItem.alt}>
          <img src={activeItem.src} alt={activeItem.alt} />
          <div className="dg-lightbox-controls">
            {visible.length > 1 && (
              <Button
                variant="secondary"
                aria-label={gp.prevLabel}
                onClick={() => setLightboxIdx((i) => (i - 1 + visible.length) % visible.length)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </Button>
            )}
            <Button variant="primary" onClick={() => setLightboxIdx(-1)}>
              <X size={18} aria-hidden="true" />
              <span>{gp.closeLabel}</span>
            </Button>
            {visible.length > 1 && (
              <Button
                variant="secondary"
                aria-label={gp.nextLabel}
                onClick={() => setLightboxIdx((i) => (i + 1) % visible.length)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      )}

      <CTABand lang={lang} onNavigate={onNavigate} />
    </Layout>
  )
}
