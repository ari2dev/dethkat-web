import { useEffect, useRef } from 'react'

// Brasas que flotan por toda la página, huyen del puntero y estallan al pulsar el logo.
export default function Embers() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, ctx = cv.getContext('2d')
    let w, h, ps = [], px = -999, py = -999, glow = '255,215,150', frame = 0, raf
    const spawn = () => ({ x: Math.random() * w, y: h + 10, vx: (Math.random() - 0.5) * 0.3, vy: -(0.2 + Math.random() * 0.6), r: 0.6 + Math.random() * 1.8, a: 0.2 + Math.random() * 0.6 })
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5)
      w = innerWidth; h = innerHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ps = Array.from({ length: w < 700 ? 34 : 80 }, () => ({ ...spawn(), y: Math.random() * h }))
    }
    const onMove = (e) => { px = e.clientX; py = e.clientY }
    const onLeave = () => { px = -999; py = -999 }
    const onBurst = (e) => {
      for (let i = 0; i < 36; i++) {
        const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 4
        ps.push({ x: e.detail.x, y: e.detail.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 1 + Math.random() * 2.4, a: 0.9, life: 70 })
      }
    }
    const loop = () => {
      frame++
      if (frame % 60 === 1) glow = getComputedStyle(document.body).getPropertyValue('--glow').trim() || glow
      ctx.clearRect(0, 0, w, h)
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]
        const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy)
        if (d < 130 && d > 0) { const k = (1 - d / 130) * 0.7; p.vx += (dx / d) * k; p.vy += (dy / d) * k }
        if (p.life) { p.life--; p.vx *= 0.95; p.vy *= 0.95; p.a *= 0.97; if (p.life <= 0) { ps.splice(i, 1); continue } }
        else { p.vx *= 0.97; p.vy = p.vy * 0.98 - 0.01 }
        p.x += p.vx + Math.sin((frame + p.y) / 80) * 0.15
        p.y += p.vy
        if (p.y < -10 && !p.life) Object.assign(p, spawn())
        ctx.fillStyle = `rgba(${glow},${p.a})`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    resize()
    addEventListener('resize', resize)
    addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    addEventListener('dk-burst', onBurst)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize); removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave); removeEventListener('dk-burst', onBurst)
    }
  }, [])
  return <canvas ref={ref} className="embers" aria-hidden="true" />
}
