import { useEffect, useRef } from 'react'
import { useLang } from '../i18n.jsx'
import { LOGO } from '../data/worlds.js'
import Seal from './Seal.jsx'

const WORD = [...'DETHKAT']

// Hero: palabra gigante cuyas letras se apartan del puntero (o del dedo) y se iluminan,
// con el logo en el centro inclinándose en 3D. Pulsar el logo lanza una explosión de brasas.
export default function Hero({ found, onFind }) {
  const { t } = useLang()
  const root = useRef(null), letters = useRef(null), tilt = useRef(null), logo = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = [...letters.current.children]
    const st = els.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0 }))
    let px = -9999, py = -9999, tx = 0, ty = 0, sx = 0, sy = 0, visible = true, raf
    const rootEl = root.current

    const point = (e) => {
      px = e.clientX; py = e.clientY
      const r = rootEl.getBoundingClientRect()
      tx = ((px - r.left) / r.width - 0.5) * 2
      ty = ((py - r.top) / r.height - 0.5) * 2
    }
    const away = () => { px = -9999; py = -9999 }
    rootEl.addEventListener('pointermove', point)
    rootEl.addEventListener('pointerdown', point)
    rootEl.addEventListener('pointerleave', away)
    rootEl.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && away())
    rootEl.addEventListener('pointercancel', away)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(rootEl)

    const loop = (time) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const idle = px < -9000
      if (idle) { tx = Math.sin(time / 2200) * 0.45; ty = Math.cos(time / 2900) * 0.3 }
      const wr = letters.current.getBoundingClientRect()
      const R = Math.max(120, Math.min(230, innerWidth * 0.17))
      els.forEach((el, i) => {
        const s = st[i]
        const bx = wr.left + el.offsetLeft + el.offsetWidth / 2
        const by = wr.top + el.offsetTop + el.offsetHeight / 2
        const dx = bx - px, dy = by - py, d = Math.hypot(dx, dy) || 1
        let fx = 0, fy = 0, fr = 0
        if (d < R) { const k = (1 - d / R) ** 2; fx = (dx / d) * k * 120; fy = (dy / d) * k * 120; fr = (dx / R) * k * 50 }
        s.vx = (s.vx + (fx - s.x) * 0.12) * 0.78; s.x += s.vx
        s.vy = (s.vy + (fy - s.y) * 0.12) * 0.78; s.y += s.vy
        s.vr = (s.vr + (fr - s.r) * 0.12) * 0.78; s.r += s.vr
        el.style.transform = `translate(${s.x}px,${s.y}px) rotate(${s.r}deg)`
        el.style.setProperty('--d', Math.min(1, Math.hypot(s.x, s.y) / 55).toFixed(2))
      })
      sx += (tx - sx) * 0.08; sy += (ty - sy) * 0.08
      tilt.current.style.transform = `perspective(900px) rotateY(${sx * 18}deg) rotateX(${-sy * 18}deg) translate3d(${sx * 16}px,${sy * 12}px,0)`
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      rootEl.removeEventListener('pointermove', point); rootEl.removeEventListener('pointerdown', point)
      rootEl.removeEventListener('pointerleave', away)
    }
  }, [])

  const boom = () => {
    const r = logo.current.getBoundingClientRect()
    dispatchEvent(new CustomEvent('dk-burst', { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }))
    logo.current.classList.remove('glitch'); void logo.current.offsetWidth; logo.current.classList.add('glitch')
  }

  return (
    <section id="inicio" className="hero" ref={root}>
      <h1 className="wordwrap" aria-label="DethKat Studio">
        <div className="letters" ref={letters}>
          {WORD.map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}
        </div>
        <span className="studio" aria-hidden="true">Studio</span>
      </h1>

      <div className="logo-pos">
        <div className="logo-tilt" ref={tilt}>
          <button className="logo-btn" ref={logo} onClick={boom} data-cursor="Pulsa" aria-label={t.hero.logoBtn}>
            <span className="aura" aria-hidden="true" />
            <img src={LOGO} alt="" onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} />
          </button>
        </div>
      </div>

      <div className="hero-foot">
        <p className="lead">{t.hero.lead}</p>
        <div className="cta">
          <a className="btn solid" href="#juegos">{t.hero.cta1}</a>
          <a className="btn" href="#contacto">{t.hero.cta2}</a>
        </div>
      </div>
      <p className="hint">{t.hero.hint}</p>
      <Seal id={1} found={found} onFind={onFind} style={{ right: '9%', top: '16%' }} />
    </section>
  )
}
