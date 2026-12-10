import { useEffect } from 'react'

// Mueve la "linterna" escribiendo variables CSS (--mx, --my, --r) en <html>.
// No usa estado de React, así que no provoca renders.
export default function useFlashlight() {
  useEffect(() => {
    const root = document.documentElement
    let tx = innerWidth / 2, ty = innerHeight / 2
    let cx = tx, cy = ty, moved = false, raf

    const move = (x, y) => { tx = x; ty = y; moved = true }
    const onPointer = (e) => move(e.clientX, e.clientY)
    const onTouch = (e) => move(e.touches[0].clientX, e.touches[0].clientY)
    addEventListener('pointermove', onPointer)
    addEventListener('touchmove', onTouch, { passive: true })

    const loop = (t) => {
      if (!moved) {
        // Antes de que la persona interactúe, la luz patrulla sola.
        tx = innerWidth / 2 + Math.sin(t / 1400) * innerWidth * 0.25
        ty = innerHeight / 2 + Math.cos(t / 1900) * innerHeight * 0.2
      }
      cx += (tx - cx) * 0.14
      cy += (ty - cy) * 0.14
      const flicker = Math.sin(t / 90) * 3 + Math.sin(t / 37) * 2
      const base = Math.min(innerWidth, innerHeight) < 600 ? 150 : 210
      root.style.setProperty('--mx', cx + 'px')
      root.style.setProperty('--my', cy + 'px')
      root.style.setProperty('--r', base + flicker + 'px')
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onPointer)
      removeEventListener('touchmove', onTouch)
    }
  }, [])
}
