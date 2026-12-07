import { useEffect, useState } from 'react'

// Returns the milliseconds left until `iso`, updating every second. 0 means it has launched.
export function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const calc = () => Math.max(0, target - Date.now())
  const [left, setLeft] = useState(calc)
  useEffect(() => {
    if (calc() <= 0) { setLeft(0); return }
    const id = setInterval(() => {
      const t = calc()
      setLeft(t)
      if (t <= 0) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [iso])
  return left
}
