import { useEffect, useRef } from 'react'
import Logo from './Logo.jsx'
import Particles from './Particles.jsx'

export default function Hero() {
  const bg = useRef(null)
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        if (window.scrollY < window.innerHeight * 1.2 && bg.current) {
          bg.current.style.transform = `translateY(${window.scrollY * 0.3}px)`
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="hero">
      <div className="labbg" ref={bg} />
      <Particles />
      <div className="scan" />
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">Test Subject #0427 · Status: Escaped</div>
          <Logo className="glow" style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)' }} />
          <h1>THE EXPERIMENT <em>HAS ESCAPED.</em></h1>
          <p>They created him. They tested him. They lost control.</p>
          <div className="cta">
            <a className="btn main" href="#lore">EXPLORE THE PROJECT</a>
            <a className="btn ghost" href="#community">JOIN THE COMMUNITY</a>
          </div>
        </div>
        <div className="mascot" role="img" aria-label="CYBERBUNNY mascot: half organic, half robot bunny with glowing purple eyes" />
      </div>
      <div className="scroll">SCROLL</div>
    </header>
  )
}
