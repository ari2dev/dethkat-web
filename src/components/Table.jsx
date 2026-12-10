import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { GALLERY } from '../data/worlds.js'
import Img from './Img.jsx'

const N = GALLERY.length
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

// Mesa de fotos: cada foto se arrastra libremente (ratón o dedo). Un toque la abre en grande.
export default function Table() {
  const { t, lang } = useLang()
  const box = useRef(null), seen = useRef(false), zTop = useRef(20), drag = useRef(null)
  const [dim, setDim] = useState({ W: 0, H: 600, size: 200 })
  const [pos, setPos] = useState(() => GALLERY.map(() => ({ x: 0, y: 0, r: 0, tilt: 0 })))
  const [z, setZ] = useState(() => GALLERY.map((_, i) => i))
  const [dragging, setDragging] = useState(null)
  const [open, setOpen] = useState(null)

  const measure = useCallback(() => {
    const W = box.current.clientWidth
    return { W, H: W < 560 ? 620 : W < 980 ? 660 : 720, size: W < 560 ? Math.min(150, W * 0.42) : W < 980 ? 200 : 250 }
  }, [])
  const ph = (d) => d.size * 0.75 + 38

  const scatter = useCallback(() => {
    const d = measure(), rnd = rng(Math.floor(Math.random() * 1e9))
    setDim(d)
    setPos(GALLERY.map(() => ({ x: rnd() * (d.W - d.size), y: rnd() * (d.H - ph(d)), r: (rnd() - 0.5) * 24, tilt: 0 })))
    setZ(GALLERY.map((_, i) => i))
  }, [measure])

  const tidy = () => {
    const d = measure(), gap = 14, h = ph(d)
    const cols = Math.max(2, Math.floor((d.W + gap) / (d.size + gap)))
    const rows = Math.ceil(N / cols), x0 = (d.W - (cols * d.size + (cols - 1) * gap)) / 2
    setDim({ ...d, H: rows * (h + gap) + gap })
    setPos(GALLERY.map((_, i) => ({ x: x0 + (i % cols) * (d.size + gap), y: gap + Math.floor(i / cols) * (h + gap), r: ((i % 3) - 1) * 1.5, tilt: 0 })))
  }

  // Monton inicial en el centro; se reparte al entrar en pantalla.
  useEffect(() => {
    const d = measure(), rnd = rng(7)
    setDim(d)
    setPos(GALLERY.map(() => ({ x: (d.W - d.size) / 2, y: (d.H - ph(d)) / 2, r: (rnd() - 0.5) * 8, tilt: 0 })))
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen.current) { seen.current = true; scatter() } }, { threshold: 0.3 })
    io.observe(box.current)
    let tm
    const onResize = () => { clearTimeout(tm); tm = setTimeout(() => seen.current && scatter(), 250) }
    addEventListener('resize', onResize)
    return () => { io.disconnect(); clearTimeout(tm); removeEventListener('resize', onResize) }
  }, [measure, scatter])

  const down = (e, i) => {
    if (e.button > 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { i, sx: e.clientX, sy: e.clientY, ox: pos[i].x, oy: pos[i].y, moved: 0, lx: e.clientX }
    setDragging(i)
    setZ((zs) => { const n = [...zs]; n[i] = ++zTop.current; return n })
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy
    d.moved = Math.max(d.moved, Math.hypot(dx, dy))
    const vx = e.clientX - d.lx; d.lx = e.clientX
    setPos((p) => p.map((q, k) => k === d.i ? { ...q, x: clamp(d.ox + dx, 0, dim.W - dim.size), y: clamp(d.oy + dy, 0, dim.H - ph(dim)), tilt: clamp(vx * 1.4, -16, 16) } : q))
  }
  const up = () => {
    const d = drag.current
    if (!d) return
    drag.current = null; setDragging(null)
    setPos((p) => p.map((q, k) => k === d.i ? { ...q, tilt: 0 } : q))
    if (d.moved < 6) setOpen(d.i)
  }

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % N)
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + N) % N)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  const cur = open !== null ? GALLERY[open] : null

  return (
    <section id="galeria" className="photos">
      <h2>{t.gallery.title}</h2>
      <p>{t.gallery.hint}</p>
      <div className="row">
        <button className="btn" onClick={scatter}>{t.gallery.shuffle}</button>
        <button className="btn" onClick={tidy}>{t.gallery.sort}</button>
      </div>
      <div className="table" ref={box} style={{ height: dim.H }}>
        {GALLERY.map((it, i) => (
          <figure key={i} className={'photo' + (dragging === i ? ' dragging' : '')} data-cursor="Arrastra" tabIndex={0} role="button"
            aria-label={`${t.games[it.game].name}: ${it[lang]}`}
            style={{ width: dim.size, left: pos[i].x, top: pos[i].y, zIndex: z[i], transform: `rotate(${pos[i].r + pos[i].tilt}deg)` }}
            onPointerDown={(e) => down(e, i)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(i) } }}>
            <Img src={it.src} alt="" />
            <figcaption>{it[lang]}</figcaption>
          </figure>
        ))}
      </div>

      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur[lang]} onClick={() => setOpen(null)}>
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            <img src={cur.src} alt={`${t.games[cur.game].name}: ${cur[lang]}`} />
            <div className="lb-cap">
              <div><b>{t.games[cur.game].name}</b><span>{cur[lang]}</span></div>
              <div className="row">
                <button className="btn" onClick={() => setOpen((i) => (i - 1 + N) % N)}>{t.gallery.prev}</button>
                <button className="btn" onClick={() => setOpen((i) => (i + 1) % N)}>{t.gallery.next}</button>
                <button className="btn solid" autoFocus onClick={() => setOpen(null)}>{t.gallery.close}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
