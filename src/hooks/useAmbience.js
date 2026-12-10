import { useCallback, useEffect, useRef, useState } from 'react'
import { WORLDS, NEUTRAL_TONE } from '../data/worlds.js'

// Zumbido ambiental con Web Audio. Se crea solo al primer clic (los
// navegadores exigen un gesto del usuario) y cambia de tono según el mundo.
export default function useAmbience(world) {
  const [on, setOn] = useState(false)
  const ref = useRef(null)

  const tone = useCallback((w) => {
    const a = ref.current
    if (!a) return
    const [f1, f2] = w ? WORLDS[w].tone : NEUTRAL_TONE
    a.o1.frequency.setTargetAtTime(f1, a.ctx.currentTime, 0.5)
    a.o2.frequency.setTargetAtTime(f2, a.ctx.currentTime, 0.5)
  }, [])

  const toggle = useCallback(() => {
    try {
      if (!ref.current) {
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        const gain = ctx.createGain()
        gain.gain.value = 0
        const filter = ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.frequency.value = 380
        const o1 = ctx.createOscillator(); o1.type = 'sawtooth'
        const o2 = ctx.createOscillator(); o2.type = 'sine'
        o1.connect(filter); o2.connect(filter)
        filter.connect(gain); gain.connect(ctx.destination)
        o1.start(); o2.start()
        ref.current = { ctx, gain, o1, o2 }
        tone(world)
      }
      const { ctx, gain } = ref.current
      if (ctx.state === 'suspended') ctx.resume()
      setOn((prev) => {
        gain.gain.setTargetAtTime(prev ? 0 : 0.09, ctx.currentTime, 0.4)
        return !prev
      })
    } catch { /* sin audio disponible */ }
  }, [tone, world])

  useEffect(() => { tone(world) }, [world, tone])
  useEffect(() => () => ref.current?.ctx.close(), [])

  return { on, toggle }
}
