import { CONFIG } from '../config.js'
import { useCountdown } from '../hooks/useCountdown.js'
import ContractAddress from './ContractAddress.jsx'

const pad = (n) => String(n).padStart(2, '0')

export default function Launch() {
  const left = useCountdown(CONFIG.launchISO)
  const done = left <= 0
  const units = [
    ['DAYS', Math.floor(left / 864e5)],
    ['HOURS', Math.floor(left / 36e5) % 24],
    ['MINUTES', Math.floor(left / 6e4) % 60],
    ['SECONDS', Math.floor(left / 1e3) % 60],
  ]
  const when = new Date(CONFIG.launchISO).toLocaleString('en-GB', {
    timeZone: CONFIG.displayTimeZone, dateStyle: 'full', timeStyle: 'short',
  })

  return (
    <section id="launch">
      <div className="wrap">
        <div className="eyebrow">Escape Window</div>
        <h2>COUNTDOWN TO <span className="glow">LAUNCH</span></h2>
        {done ? (
          <>
            <div className="live glow">LIVE NOW</div>
            <p className="sub" style={{ margin: 'auto' }}>The containment is gone. CYBERBUNNY is out.</p>
          </>
        ) : (
          <>
            <div className="cd">
              {units.map(([label, v]) => (
                <div className="neon" key={label}><strong>{pad(v)}</strong><small>{label}</small></div>
              ))}
            </div>
            <p className="tz">Target: {when} · {CONFIG.timezoneLabel} · date to be confirmed</p>
          </>
        )}
        <ContractAddress />
      </div>
    </section>
  )
}
