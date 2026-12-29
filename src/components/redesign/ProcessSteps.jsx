import { getCopy, toBanglaDigits } from '../../lib/redesign'

export default function ProcessSteps({ lang = 'bn', heading }) {
  const c = getCopy(lang)
  const title = heading || c.process.heading

  return (
    <section className="dg-section" aria-labelledby="dg-process-heading">
      <div className="dg-container">
        <div className="dg-section-header">
          <span className="dg-eyebrow">
            <span className="dg-dot" aria-hidden="true" />
            <span>{lang === 'bn' ? 'প্রক্রিয়া' : 'Process'}</span>
          </span>
          <h2 id="dg-process-heading" className="dg-section-title">
            {title}
          </h2>
        </div>
        <ol className="dg-steps">
          {c.process.steps.map((step, idx) => (
            <li key={step.title} className="dg-step">
              <span className="dg-step-num" aria-hidden="true">
                {lang === 'bn' ? toBanglaDigits(String(idx + 1).padStart(2, '0')) : String(idx + 1).padStart(2, '0')}
              </span>
              <span className="dg-step-title">{step.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
