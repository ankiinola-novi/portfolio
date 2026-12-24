import { reportChannels, reports } from '../data/reports'

/**
 * A stable pseudo-signal. The sequence is windowed to the centre line at both
 * ends, so repeating it is seamless when the SVG slides by half its width.
 */
function tracePoints(seed, amplitude = 1) {
  let state = seed
  const rand = () => {
    state = (state * 9301 + 49297) % 233280
    return state / 233280
  }

  const count = 50
  const raw = Array.from({ length: count }, () => {
    const burst = rand() > 0.86 ? 1 : 0.28
    return 11 + (rand() - 0.5) * 17 * burst * amplitude
  })

  return raw
    .map((y, index) => {
      const t = index / (count - 1)
      const window = Math.sin(t * Math.PI)
      return [index * 2, 11 + (y - 11) * window]
    })
    .concat([[100, 11]])
}

function Wave({ seed = 3, amplitude = 1, className = '' }) {
  const base = tracePoints(seed, amplitude)
  const points = [...base, ...base.slice(1).map(([x, y]) => [x + 100, y])]
    .map(([x, y]) => `${x},${y.toFixed(1)}`)
    .join(' ')

  return (
    <span className={`dsn-wave ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 22" preserveAspectRatio="none">
        <polyline points={points} />
      </svg>
    </span>
  )
}

export function Reports() {
  return (
    <section className="section" id="reports">
      <h2 className="section-title reveal">Reports</h2>

      <div className="dsn reveal" data-delay="1">
        <div className="dsn-head">
          <span className="dsn-tag">Deep Space Network</span>
          <span className="dsn-head-rule" aria-hidden="true" />
          <span className="dsn-status">
            <i className="dsn-led" aria-hidden="true" />
            Signal {reports.length ? 'lock' : 'standby'} ·{' '}
            {String(reports.length).padStart(2, '0')} packets
          </span>
        </div>

        {reports.length === 0 ? (
          <div className="dsn-row dsn-row--empty">
            <span className="dsn-id">TX-000</span>
            <span className="dsn-body">
              <span className="dsn-name">No transmissions yet</span>
              <span className="dsn-empty-desc">
                Technical reports, project documentation, and architecture diagrams will land
                here once they are ready.
              </span>
              <span className="dsn-channels">
                {reportChannels.map((channel) => (
                  <span key={channel}>{channel}</span>
                ))}
              </span>
            </span>
            <Wave seed={11} amplitude={0.35} className="dsn-wave--empty" />
            <span className="dsn-meta">
              <span className="dsn-sig" aria-hidden="true">
                <i style={{ width: '8%' }} />
              </span>
              <span className="dsn-fmt">Standby</span>
            </span>
            <span className="dsn-cta dsn-cta--muted">Awaiting</span>
          </div>
        ) : (
          <div className="dsn-list">
            {reports.map((report) => (
              <a
                className="dsn-row"
                key={report.id}
                href={report.href}
                style={{ '--sig': `${report.signal ?? 70}%` }}
              >
                <span className="dsn-id">{report.id}</span>
                <span className="dsn-body">
                  <span className="dsn-name">{report.title}</span>
                  <span className="dsn-desc">
                    <span>{report.description}</span>
                  </span>
                </span>
                <Wave seed={report.id.length * 7 + report.title.length} />
                <span className="dsn-meta">
                  <span className="dsn-sig" aria-hidden="true">
                    <i />
                  </span>
                  <span className="dsn-fmt">{report.format}</span>
                </span>
                <span className="dsn-cta">
                  Downlink <i aria-hidden="true">→</i>
                </span>
              </a>
            ))}
          </div>
        )}

        <div className="dsn-foot">
          <span>Archive wired for PDF · DOCX · Markdown · diagrams</span>
          <span>{String(reports.length).padStart(2, '0')} downlinks</span>
        </div>
      </div>
    </section>
  )
}
