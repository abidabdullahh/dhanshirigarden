import { useEffect, useState } from 'react'
import { MessageCircle, Phone, Send } from 'lucide-react'
import { trackEvent } from '../../lib/analytics'
import { buildWhatsAppUrl, getCopy, localePath, siteConfig } from '../../lib/redesign'

export default function MobileActionBar({ lang = 'bn', onNavigate }) {
  const c = getCopy(lang)
  const [keyboardOpen, setKeyboardOpen] = useState(false)
  const contactHref = localePath('/contact', lang)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.visualViewport) return undefined
    const vv = window.visualViewport
    const initialHeight = vv.height

    const onResize = () => {
      // Hide bar while an on-screen keyboard shrinks the visual viewport significantly
      setKeyboardOpen(initialHeight - vv.height > 150)
    }

    vv.addEventListener('resize', onResize)
    return () => vv.removeEventListener('resize', onResize)
  }, [])

  if (keyboardOpen) return null

  const handleEnquire = (e) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(contactHref)
    }
  }

  return (
    <div className="dg-mobile-bar" role="region" aria-label={c.nav.contact}>
      <a
        href={`tel:${siteConfig.phonePrimary}`}
        className="dg-mobile-bar-btn"
        onClick={() => trackEvent('call_click', { location: 'mobile_bar' })}
      >
        <Phone size={18} aria-hidden="true" />
        <span>{c.nav.call}</span>
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="dg-mobile-bar-btn"
        onClick={() => trackEvent('whatsapp_click', { location: 'mobile_bar' })}
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href={contactHref}
        onClick={handleEnquire}
        className="dg-mobile-bar-btn dg-mobile-bar-btn-primary"
      >
        <Send size={18} aria-hidden="true" />
        <span>{c.nav.enquire}</span>
      </a>
    </div>
  )
}
