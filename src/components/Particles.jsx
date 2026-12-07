import { useEffect, useRef } from 'react'

export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const cx = cv.getContext('2d')
    let W, H, P = [], raf
    const size = () => {
      W = cv.width = cv.offsetWidth
      H = cv.height = cv.offsetHeight
      P = Array.from({ length: Math.min(70, Math.floor(W / 16)) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 2 + 0.6, v: Math.random() * 0.6 + 0.15, o: Math.random() * 0.6 + 0.2,
      }))
    }
    const draw = () => {
      cx.clearRect(0, 0, W, H)
      for (const p of P) {
        p.y -= p.v
        p.x += Math.sin(p.y / 40) * 0.3
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W }
        cx.beginPath()
        cx.arc(p.x, p.y, p.r, 0, 7)
        cx.fillStyle = `rgba(181,107,255,${p.o})`
        cx.shadowColor = '#8b2cff'
        cx.shadowBlur = 14
        cx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    size(); draw()
    window.addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [])
  return <canvas id="fx" ref={ref} />
}
