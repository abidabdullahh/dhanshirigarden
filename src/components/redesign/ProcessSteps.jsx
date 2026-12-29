import { getCopy, toBanglaDigits } from '../../lib/redesign'

export default function ProcessSteps({ lang = 'bn', heading }) {
  const c = getCopy(lang)
  const title = heading || c.process.heading

  return (
    <section className="dg-section" aria-labelledby="dg-process-heading">
      <div className="dg-container">
        <h2 id="dg-process-heading" style={{ marginBottom: 'var(--s3)' }}>
          {title}
        </h2>
        <ol className="dg-steps">
          {c.process.steps.map((step, idx) => (
            <li key={step.title} className="dg-step">
              <span className="dg-step-num" aria-hidden="true">
                {lang === 'bn' ? toBanglaDigits(idx + 1) : idx + 1}
              </span>
              <strong>{step.title}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
