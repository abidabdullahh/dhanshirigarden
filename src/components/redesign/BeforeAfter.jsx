import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { getCopy } from '../../lib/redesign'

export default function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt = '',
  afterAlt = '',
  lang = 'bn',
}) {
  const [pos, setPos] = useState(50)
  const c = getCopy(lang)

  // Hidden automatically when no real pair is supplied (REDESIGN.md §6)
  if (!beforeSrc || !afterSrc) return null

  return (
    <div className="dg-ba">
      <img
        src={afterSrc}
        alt={afterAlt || c.beforeAfter.afterLabel}
        className="dg-ba-img"
        loading="lazy"
        decoding="async"
      />
      <div
        className="dg-ba-before-wrap"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt || c.beforeAfter.beforeLabel}
          className="dg-ba-img"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="dg-ba-divider" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="dg-ba-handle">
          <MoveHorizontal size={20} />
        </span>
      </div>
      <span className="dg-ba-label dg-ba-label-before" aria-hidden="true">
        {c.beforeAfter.beforeLabel}
      </span>
      <span className="dg-ba-label dg-ba-label-after" aria-hidden="true">
        {c.beforeAfter.afterLabel}
      </span>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={c.beforeAfter.sliderLabel}
        className="dg-ba-range"
      />
    </div>
  )
}
