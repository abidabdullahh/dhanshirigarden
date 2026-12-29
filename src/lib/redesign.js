import siteConfig from '../../content/site.json'
import projectsData from '../../content/projects.json'
import testimonialsData from '../../content/testimonials.json'
import { copy } from '../../content/copy.js'

export { siteConfig, projectsData, testimonialsData }

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']

/** Returns localized copy dictionary (defaults to Bangla). */
export function getCopy(lang = 'bn') {
  return lang === 'en' ? copy.en : copy.bn
}

/** Converts English digits to Bangla digits for BN UI. */
export function toBanglaDigits(value) {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d)
}

/** Formats numbers using locale-appropriate grouping and digits. */
export function formatCount(num, lang = 'bn') {
  const formatted = new Intl.NumberFormat('en-US').format(num)
  return lang === 'bn' ? toBanglaDigits(formatted) : formatted
}

/** Converts Bangla digits (০-৯) to ASCII digits (0-9). */
export function normalizeDigits(value = '') {
  return String(value).replace(/[০-৯]/g, (ch) => {
    const idx = BN_DIGITS.indexOf(ch)
    return idx >= 0 ? String(idx) : ch
  })
}

/**
 * Validates Bangladeshi mobile numbers with or without +88 / 88 prefix,
 * accepting both Bangla and English digits (e.g. 017XXXXXXXX, +88017XXXXXXXX).
 */
export function isValidBDPhone(raw = '') {
  const cleaned = normalizeDigits(raw).replace(/[\s()-]/g, '')
  return /^(?:\+?88)?01[3-9]\d{8}$/.test(cleaned)
}

/** Prefix a clean path with `/en` when lang === 'en'. */
export function localePath(path = '/', lang = 'bn') {
  const clean = path.startsWith('/') ? path : `/${path}`
  const stripped = clean === '/en' ? '/' : clean.replace(/^\/en(?=\/|$)/, '') || '/'
  if (lang === 'en') {
    return stripped === '/' ? '/en/' : `/en${stripped}`
  }
  return stripped
}

/** Returns the equivalent route in the opposite language. */
export function alternateLangPath(currentPath = '/', currentLang = 'bn') {
  return localePath(currentPath, currentLang === 'en' ? 'bn' : 'en')
}

/** Returns primary consultation CTA label based on siteConfig.freeConsultation. */
export function getCtaLabel(lang = 'bn') {
  const c = getCopy(lang)
  return siteConfig.freeConsultation ? c.nav.ctaFree : c.nav.ctaDefault
}

/** Builds a WhatsApp deep link using configured number. */
export function buildWhatsAppUrl(text = '') {
  const base = `https://wa.me/${siteConfig.whatsapp}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

/** Returns only social links with non-empty URLs. */
export function getActiveSocials() {
  const entries = Object.entries(siteConfig.social || {})
  return entries.filter(([, url]) => typeof url === 'string' && url.trim().length > 0)
}
