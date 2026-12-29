import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import MobileActionBar from './MobileActionBar'
import { getCopy } from '../../lib/redesign'

export default function Layout({ lang = 'bn', currentPath = '/', onNavigate, children }) {
  const c = getCopy(lang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="dg-root dg-has-mobile-bar" lang={lang}>
      <a href="#main" className="dg-skip-link">
        {c.nav.skip}
      </a>
      <Header lang={lang} currentPath={currentPath} onNavigate={onNavigate} />
      <main id="main">{children}</main>
      <Footer lang={lang} onNavigate={onNavigate} />
      <MobileActionBar lang={lang} onNavigate={onNavigate} />
    </div>
  )
}
