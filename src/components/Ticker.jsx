import { useEffect, useRef } from 'react'
import { useLang } from '../i18n.jsx'

// Banda inclinada cuyo texto corre más rápido (y cambia de sentido) según cómo hagas scroll.
export default function Ticker({ reverse = false }) {
  const { t } = useLang()
  const run = useRef(null)
  useEffect(() => {
    const el = run.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let x = 0, last = scrollY, vel = 0, raf
    const loop = () => {
      const dy = scrollY - last; last = scrollY
      vel += (dy - vel) * 0.1
      const dir = reverse ? 1 : -1
      if (!reduce) x += dir * (0.7 + vel * 0.8)
      const half = el.scrollWidth / 2
      if (x <= -half) x += half
      if (x > 0) x -= half
      el.style.transform = `translate3d(${x}px,0,0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [reverse])

  const row = [...t.ticker, ...t.ticker].map((w, i) => <span key={i}>{w}<b aria-hidden="true">✦</b></span>)
  return (
    <div className={'ticker' + (reverse ? ' rev' : '')} aria-hidden="true">
      <div className="run" ref={run}>{row}{row}</div>
    </div>
  )
}
