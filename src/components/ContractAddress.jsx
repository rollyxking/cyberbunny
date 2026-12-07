import { useState } from 'react'
import { CONFIG } from '../config.js'

export default function ContractAddress() {
  const ca = CONFIG.contractAddress.trim()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ca)
    } catch {
      const t = document.createElement('textarea')
      t.value = ca
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="ca neon rv">
      <div className="eyebrow">Contract Address</div>
      <span className="net">NETWORK: {CONFIG.network.toUpperCase()}</span>
      {ca ? (
        <>
          <code>{ca}</code>
          <div className="cta" style={{ justifyContent: 'center' }}>
            <button className="btn main" onClick={copy}>{copied ? 'COPIED ✓' : 'COPY ADDRESS'}</button>
            <a className="btn ghost" target="_blank" rel="noopener noreferrer" href={`https://solscan.io/token/${encodeURIComponent(ca)}`}>VIEW ON SOLSCAN</a>
          </div>
        </>
      ) : (
        <>
          <p className="soon glow">CONTRACT ADDRESS COMING SOON.</p>
          <p className="tz">Do not trust any address until it appears here and on the official X and Telegram.</p>
        </>
      )}
    </div>
  )
}
