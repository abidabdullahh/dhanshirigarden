import { useState } from 'react'
import { Clock, Droplets, Pause, Play } from 'lucide-react'
import { getCopy } from '../../lib/redesign'

export default function DripIrrigationSection({ lang = 'bn' }) {
  const d = getCopy(lang).home.drip
  const [activeZoneId, setActiveZoneId] = useState(d.zones[0].id)
  const [running, setRunning] = useState(true)

  const activeZone = d.zones.find((z) => z.id === activeZoneId) || d.zones[0]

  return (
    <section id="drip-irrigation" className="dg-section" aria-labelledby="dg-drip-heading">
      <div className="dg-container">
        <div className="dg-section-header">
          <span className="dg-eyebrow">
            <span className="dg-dot" aria-hidden="true" />
            <span>{d.eyebrow}</span>
          </span>
          <h2 id="dg-drip-heading" className="dg-section-title">
            {d.heading}
          </h2>
          <p className="dg-muted">{d.intro}</p>
        </div>

        <div className="dg-drip-layout">
          {/* Left: Real garden loop video + macro drip image */}
          <div className="dg-drip-media-stack">
            <div className="dg-drip-video-wrap">
              <video
                src={d.videoSrc}
                poster={d.image}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="dg-drip-video"
                aria-label={d.imageAlt}
              />
            </div>
            <div className="dg-drip-photo-card">
              <img
                src={d.image}
                alt={d.imageAlt}
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Right: Interactive Drip Flow Simulator */}
          <div className="dg-drip-panel">
            <div className="dg-drip-topbar">
              <span className={`dg-drip-status ${running ? 'is-active' : ''}`}>
                <Droplets size={15} aria-hidden="true" />
                <span>{running ? d.flowLabel : d.idleLabel}</span>
              </span>
              <button
                type="button"
                className="dg-drip-toggle"
                onClick={() => setRunning((r) => !r)}
                aria-pressed={running}
              >
                {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                <span>{running ? d.offLabel : d.onLabel}</span>
              </button>
            </div>

            <div className="dg-drip-zones" role="tablist" aria-label={d.heading}>
              {d.zones.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={zone.id === activeZoneId}
                  className="dg-filter-btn"
                  aria-pressed={zone.id === activeZoneId}
                  onClick={() => setActiveZoneId(zone.id)}
                >
                  {zone.label}
                </button>
              ))}
            </div>

            {/* Animated SVG Micro-Drip Circuit Diagram */}
            <div className="dg-drip-diagram" aria-hidden="true">
              <svg viewBox="0 0 520 170" className="dg-drip-svg">
                {/* Main manifold line */}
                <path
                  d="M28 40 H492"
                  fill="none"
                  stroke="#d3ded5"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M28 40 H492"
                  fill="none"
                  stroke={running ? '#16422c' : '#8a9a90'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  className={running ? 'dg-drip-flow-line' : ''}
                />
                {/* 4 Emitter drop lines */}
                {[110, 210, 310, 410].map((x, idx) => (
                  <g key={x}>
                    <line x1={x} y1="40" x2={x} y2="96" stroke="#16422c" strokeWidth="2.5" />
                    <rect x={x - 7} y="92" width="14" height="10" rx="3" fill="#a67c37" />
                    {running && (
                      <circle
                        cx={x}
                        cy="108"
                        r="4.5"
                        fill="#16422c"
                        className="dg-drip-drop"
                        style={{ animationDelay: `${idx * 0.32}s` }}
                      />
                    )}
                    <rect
                      x={x - 28}
                      y="128"
                      width="56"
                      height="24"
                      rx="6"
                      fill="#e3ece5"
                      stroke="#16422c"
                      strokeOpacity="0.22"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="dg-drip-info">
              <h3>{activeZone.label}</h3>
              <p className="dg-muted dg-sm">{activeZone.note}</p>
              <div className="dg-drip-metrics">
                <span className="dg-chip">
                  <Droplets size={14} aria-hidden="true" style={{ marginRight: '0.35rem' }} />
                  {activeZone.saving}
                </span>
                <span className="dg-badge-soil">
                  <Clock size={14} aria-hidden="true" style={{ marginRight: '0.35rem' }} />
                  {activeZone.schedule}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
