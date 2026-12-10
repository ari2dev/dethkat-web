import { useEffect, useRef } from 'react'

export function Kaltor() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M25 185V95a75 75 0 0 1 150 0v90z" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M45 185V100a55 55 0 0 1 110 0v85" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g className="eye">
        <path d="M60 112q40-42 80 0q-40 42-80 0z" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="112" r="13" fill="currentColor" />
      </g>
    </svg>
  )
}

export function Oblatio() {
  const ref = useRef(null)
  // El sol gira al hacer scroll.
  useEffect(() => {
    const onScroll = () => ref.current?.style.setProperty('--rot', scrollY / 6 + 'deg')
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <g className="sun" ref={ref}>
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d="M100 10v28" stroke="currentColor" strokeWidth={i % 2 ? 2 : 4} transform={`rotate(${i * 22.5} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="40" fill="currentColor" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Toxic() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <g className="glitch">
        <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="60 14" />
        <circle cx="100" cy="100" r="22" fill="currentColor" />
        <g fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M100 78a40 40 0 0 1 35 20" />
          <path d="M122 100a40 40 0 0 1-20 35" />
          <path d="M78 100a40 40 0 0 1 20-35" transform="rotate(200 100 100)" />
        </g>
      </g>
    </svg>
  )
}

export const MOTIFS = { kaltor: Kaltor, oblatio: Oblatio, toxic: Toxic }
