import { siteConfig } from './redesign'

/**
 * Lightweight analytics event emitter (REDESIGN.md §11).
 * Loads nothing and stays a clean no-op when siteConfig.analyticsId is empty.
 * Allowed events: call_click, whatsapp_click, form_submit, language_switch.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return
  if (!siteConfig.analyticsId) return

  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params)
    return
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...params })
}
