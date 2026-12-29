import { ChevronDown } from 'lucide-react'

export default function FAQ({ items = [] }) {
  if (!items.length) return null

  return (
    <div className="dg-faq-list">
      {items.map((item) => (
        <details key={item.q} className="dg-faq-item">
          <summary className="dg-faq-summary">
            <span>{item.q}</span>
            <ChevronDown size={20} aria-hidden="true" className="dg-faq-chevron" />
          </summary>
          <div className="dg-faq-body">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
