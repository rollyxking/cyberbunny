import { CONFIG } from '../config.js'

export default function Tokenomics() {
  return (
    <section id="tokenomics">
      <div className="wrap">
        <div className="eyebrow rv">Data</div>
        <h2 className="rv">TOKEN<span className="glow">OMICS</span></h2>
        <p className="sub rv">Official figures will be published by the project team. Nothing here is final.</p>
        <div className="grid5">
          {CONFIG.tokenomics.map(([k, v]) => (
            <div className="neon rv" key={k}>
              <small>{k.toUpperCase()}</small>
              <b className={v ? '' : 'tba'}>{v || 'TO BE ANNOUNCED'}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
