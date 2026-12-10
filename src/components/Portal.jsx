import { useEffect, useRef } from 'react'

// Círculo que se expande desde el clic y cubre la pantalla. A mitad de
// camino avisa para cambiar de mundo y luego se desvanece.
export default function Portal({ x, y, color, onMid, onDone }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transform = 'scale(90)' }))
    const a = setTimeout(() => { onMid(); el.style.opacity = 0 }, 750)
    const b = setTimeout(onDone, 1400)
    return () => { clearTimeout(a); clearTimeout(b) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <div ref={ref} className="portal" style={{ left: x, top: y, background: color }} />
}
