import { useState } from 'react'
import { CONFIG } from '../config.js'

export default function Lore() {
  const [i, setI] = useState(0)
  const [, , pos, size] = CONFIG.lore[i]
  return (
    <section id="lore">
      <div className="wrap">
        <div className="eyebrow rv">Classified File</div>
        <h2 className="rv">THE <span className="glow">LORE</span></h2>
        <p className="sub rv">Tap each log entry to read the file.</p>
        <div className="lore rv">
          <div className="vis" role="img" aria-label="Lab scene from the CYBERBUNNY story"
            style={{ backgroundPosition: pos, backgroundSize: size, filter: i === 2 ? 'hue-rotate(-20deg) saturate(1.3)' : 'none' }} />
          <div className="chap">
            {CONFIG.lore.map(([title, text], n) => (
              <button key={title} className={n === i ? 'on' : ''} onClick={() => setI(n)}>
                <h3>{title}</h3>
                <p>{text}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
