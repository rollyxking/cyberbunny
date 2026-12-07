import { CONFIG } from '../config.js'

export default function Community() {
  return (
    <section id="community">
      <div className="wrap">
        <div className="eyebrow rv">Join the Escape</div>
        <h2 className="rv">THE MOVEMENT <span className="glow">NEEDS YOU</span></h2>
        <p className="sub rv" style={{ margin: 'auto' }}>Follow the signal. Every update, every drop and every meme starts with the community.</p>
        <div className="cta rv">
          <a className="btn main" href={CONFIG.x} target="_blank" rel="noopener noreferrer">FOLLOW ON X</a>
          <a className="btn main" href={CONFIG.telegram} target="_blank" rel="noopener noreferrer">JOIN TELEGRAM</a>
        </div>
      </div>
    </section>
  )
}
