import { CONFIG } from '../config.js'

export default function Roadmap() {
  return (
    <section id="roadmap">
      <div className="wrap">
        <div className="eyebrow rv">Protocol</div>
        <h2 className="rv">THE <span className="glow">ROADMAP</span></h2>
        <div className="road">
          {CONFIG.roadmap.map(([phase, title, desc, items], n) => (
            <div className="ph rv" key={phase}>
              <i>{String(n + 1).padStart(2, '0')}</i>
              <div className="neon">
                <div className="eyebrow" style={{ margin: '0 0 6px' }}>{phase}</div>
                <h3>{title}</h3>
                <p style={{ margin: '8px 0 0', color: 'var(--silver)' }}>{desc}</p>
                <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
