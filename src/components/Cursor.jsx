import { useEffect, useRef } from 'react'

// Anillo que sigue al ratón (solo en dispositivos con puntero preciso).
// Crece sobre lo pulsable y muestra una etiqueta si el elemento tiene data-cursor.
export default function Cursor() {
  const ring = useRef(null), label = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const el = ring.current
    let x = -100, y = -100, cx = -100, cy = -100, raf
    const onMove = (e) => {
      x = e.clientX; y = e.clientY
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea, select, [role=button]')
      const txt = t?.dataset?.cursor || ''
      el.classList.toggle('hot', Boolean(t))
      el.classList.toggle('lbl', Boolean(txt))
      if (label.current.textContent !== txt) label.current.textContent = txt
    }
    const loop = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove) }
  }, [])
  return <div className="cursor" ref={ring} aria-hidden="true"><span ref={label} /></div>
}
