import { useId, useState } from 'react'
import Button from './Button'
import { trackEvent } from '../../lib/analytics'
import {
  buildWhatsAppUrl,
  getCopy,
  isValidBDPhone,
  normalizeDigits,
  siteConfig,
} from '../../lib/redesign'

const ALLOWED_PHOTO_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const MAX_PHOTO_BYTES = 5 * 1024 * 1024

export default function EnquiryForm({ lang = 'bn', defaultService = '' }) {
  const c = getCopy(lang)
  const f = c.form
  const idPrefix = useId()

  const [values, setValues] = useState({
    name: '',
    phone: '',
    service: defaultService,
    location: '',
    area: '',
    message: '',
    website: '', // honeypot
  })
  const [photo, setPhoto] = useState(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | whatsapp | error
  const [whatsappHref, setWhatsappHref] = useState('')

  const setField = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0] || null
    if (!file) {
      setPhoto(null)
      setErrors((prev) => ({ ...prev, photo: '' }))
      return
    }
    if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
      setPhoto(null)
      setErrors((prev) => ({ ...prev, photo: f.errors.photoType }))
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhoto(null)
      setErrors((prev) => ({ ...prev, photo: f.errors.photoSize }))
      return
    }
    setPhoto(file)
    setErrors((prev) => ({ ...prev, photo: '' }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = f.errors.name
    if (!isValidBDPhone(values.phone)) next.phone = f.errors.phone
    if (!values.service) next.service = f.errors.service
    if (photo) {
      if (!ALLOWED_PHOTO_TYPES.has(photo.type)) next.photo = f.errors.photoType
      else if (photo.size > MAX_PHOTO_BYTES) next.photo = f.errors.photoSize
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const getServiceLabel = (slug) =>
    c.services.find((s) => s.slug === slug)?.title || slug

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Honeypot check: bots fill the hidden field; silently ignore without claiming delivery.
    if (values.website.trim()) return
    if (!validate()) return

    const endpoint = (siteConfig.formEndpoint || '').trim()
    const normalizedPhone = normalizeDigits(values.phone).replace(/[\s()-]/g, '')

    if (endpoint) {
      setStatus('loading')
      try {
        const body = new FormData()
        body.append('name', values.name.trim())
        body.append('phone', normalizedPhone)
        body.append('service', values.service)
        body.append('location', values.location.trim())
        body.append('area', values.area.trim())
        body.append('message', values.message.trim())
        body.append('lang', lang)
        if (photo) body.append('photo', photo)

        const res = await fetch(endpoint, { method: 'POST', body })
        if (res.ok) {
          trackEvent('form_submit', { service: values.service, mode: 'endpoint' })
          setStatus('success')
          return
        }
        setStatus('error')
      } catch {
        setStatus('error')
      }
      return
    }

    // No formEndpoint configured: open WhatsApp with all filled fields (REDESIGN.md §9)
    const lines = [
      f.whatsappPrefix,
      `${f.name}: ${values.name.trim()}`,
      `${f.phone}: ${normalizedPhone}`,
      `${f.service}: ${getServiceLabel(values.service)}`,
    ]
    if (values.location.trim()) lines.push(`${f.location}: ${values.location.trim()}`)
    if (values.area.trim()) lines.push(`${f.area}: ${values.area.trim()}`)
    if (values.message.trim()) lines.push(`${f.message}: ${values.message.trim()}`)
    if (photo) lines.push(`${f.photo}: (${photo.name})`)

    const url = buildWhatsAppUrl(lines.join('\n'))
    trackEvent('form_submit', { service: values.service, mode: 'whatsapp' })
    setWhatsappHref(url)
    setStatus('whatsapp')
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="dg-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot field */}
      <div className="dg-hp" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setField('website', e.target.value)}
        />
      </div>

      <div className="dg-form-grid">
        <div className="dg-field">
          <label htmlFor={`${idPrefix}-name`} className="dg-label">
            {f.name} *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            className="dg-input"
            value={values.name}
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
            onChange={(e) => setField('name', e.target.value)}
          />
          {errors.name && (
            <span id={`${idPrefix}-name-err`} className="dg-field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="dg-field">
          <label htmlFor={`${idPrefix}-phone`} className="dg-label">
            {f.phone} *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="tel"
            required
            className="dg-input"
            value={values.phone}
            aria-invalid={Boolean(errors.phone) || undefined}
            aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
            onChange={(e) => setField('phone', e.target.value)}
          />
          {errors.phone && (
            <span id={`${idPrefix}-phone-err`} className="dg-field-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className="dg-field">
        <label htmlFor={`${idPrefix}-service`} className="dg-label">
          {f.service} *
        </label>
        <select
          id={`${idPrefix}-service`}
          required
          className="dg-input"
          value={values.service}
          aria-invalid={Boolean(errors.service) || undefined}
          aria-describedby={errors.service ? `${idPrefix}-service-err` : undefined}
          onChange={(e) => setField('service', e.target.value)}
        >
          <option value="">{f.servicePlaceholder}</option>
          {c.services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
        {errors.service && (
          <span id={`${idPrefix}-service-err`} className="dg-field-error" role="alert">
            {errors.service}
          </span>
        )}
      </div>

      <div className="dg-form-grid">
        <div className="dg-field">
          <label htmlFor={`${idPrefix}-location`} className="dg-label">
            {f.location}
          </label>
          <input
            id={`${idPrefix}-location`}
            type="text"
            className="dg-input"
            value={values.location}
            onChange={(e) => setField('location', e.target.value)}
          />
        </div>

        <div className="dg-field">
          <label htmlFor={`${idPrefix}-area`} className="dg-label">
            {f.area}
          </label>
          <input
            id={`${idPrefix}-area`}
            type="text"
            className="dg-input"
            value={values.area}
            onChange={(e) => setField('area', e.target.value)}
          />
        </div>
      </div>

      <div className="dg-field">
        <label htmlFor={`${idPrefix}-message`} className="dg-label">
          {f.message}
        </label>
        <textarea
          id={`${idPrefix}-message`}
          className="dg-input dg-textarea"
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
        />
      </div>

      <div className="dg-field">
        <label htmlFor={`${idPrefix}-photo`} className="dg-label">
          {f.photo}
        </label>
        <input
          id={`${idPrefix}-photo`}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="dg-input"
          aria-invalid={Boolean(errors.photo) || undefined}
          aria-describedby={errors.photo ? `${idPrefix}-photo-err` : `${idPrefix}-photo-hint`}
          onChange={handlePhotoChange}
        />
        <span id={`${idPrefix}-photo-hint`} className="dg-muted dg-sm">
          {f.photoHint}
        </span>
        {errors.photo && (
          <span id={`${idPrefix}-photo-err`} className="dg-field-error" role="alert">
            {errors.photo}
          </span>
        )}
      </div>

      {status === 'success' && (
        <div className="dg-alert dg-alert-success" role="status">
          {f.success}
        </div>
      )}

      {status === 'whatsapp' && (
        <div className="dg-alert dg-alert-success" role="status">
          <p>{f.whatsappNotice}</p>
          {photo && <p style={{ marginTop: '0.25rem' }}>{f.whatsappPhotoNotice}</p>}
          {whatsappHref && (
            <p style={{ marginTop: '0.5rem' }}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--green)', fontWeight: 600 }}
              >
                {f.whatsappFallbackLink}
              </a>
            </p>
          )}
        </div>
      )}

      {status === 'error' && (
        <div className="dg-alert dg-alert-error" role="alert">
          {f.error}
        </div>
      )}

      <div>
        <Button type="submit" variant="primary" loading={status === 'loading'}>
          {status === 'loading' ? f.sending : f.send}
        </Button>
      </div>

      <p className="dg-muted dg-sm">{f.privacy}</p>
    </form>
  )
}
