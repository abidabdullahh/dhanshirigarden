import { useEffect } from 'react'
import { Button, Layout } from '../components/redesign'
import { getCopy, localePath } from '../lib/redesign'

export default function RedesignNotFoundPage({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const nf = c.notFoundPage
  const homeHref = localePath('/', lang)

  useEffect(() => {
    document.title = nf.title
  }, [nf.title])

  const go = (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(homeHref)
    }
  }

  return (
    <Layout lang={lang} currentPath={homeHref} onNavigate={onNavigate}>
      <section className="dg-section">
        <div className="dg-container">
          <div className="dg-box dg-center-card">
            <h1>{nf.heading}</h1>
            <p className="dg-muted">{nf.message}</p>
            <Button href={homeHref} variant="primary" onClick={go}>
              {nf.homeLabel}
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
