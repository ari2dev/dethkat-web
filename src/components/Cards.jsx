import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { WORLDS, ITCH } from '../data/worlds.js'
import { MOTIFS } from './Motifs.jsx'
import Portal from './Portal.jsx'
import Seal from './Seal.jsx'
import Img from './Img.jsx'

const ROMAN = ['I', 'II', 'III']

// Carta de tarot: se inclina con el puntero, brilla y se gira para revelar el juego.
function Card({ k, i, active, onEnter }) {
  const { t } = useLang()
  const w = WORLDS[k], g = t.games[k], Motif = MOTIFS[k]
  const [flip, setFlip] = useState(false)
  const box = useRef(null), front = useRef(null), back = useRef(null)

  useEffect(() => {
    front.current.toggleAttribute('inert', flip)
    back.current.toggleAttribute('inert', !flip)
  }, [flip])

  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = box.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    const s = box.current.style
    s.setProperty('--rx', (0.5 - y) * 14 + 'deg'); s.setProperty('--ry', (x - 0.5) * 18 + 'deg')
    s.setProperty('--mx', x * 100 + '%'); s.setProperty('--my', y * 100 + '%')
  }
  const leave = () => { box.current.style.setProperty('--rx', '0deg'); box.current.style.setProperty('--ry', '0deg') }

  return (
    <div ref={box} className={'tcard' + (flip ? ' flip' : '') + (active ? ' active' : '')}
      style={{ '--c': w.color, '--i': i, '--dx': `${(1 - i) * 105}%` }} onPointerMove={move} onPointerLeave={leave}>
      <div className="tc-in">
        <div className="face front" ref={front}>
          <div className="arch"><Img src={w.cover} alt="" /></div>
          <span className="num">{ROMAN[i]}</span>
          <div className="cap"><b>{g.name}</b><small>{g.tag}</small></div>
          {active && <span className="badge">{t.games.active}</span>}
          <button className="flipbtn" data-cursor={t.games.flip} onClick={() => setFlip(true)} aria-label={`${t.games.flip}: ${g.name}`} />
        </div>
        <div className="face back" ref={back}>
          <div className="motif"><Motif /></div>
          <h3>{g.name}</h3>
          <div className="tag">{g.tag}</div>
          <p>{g.text}</p>
          {g.fact && <p className="fact">{g.fact}</p>}
          <div className="acts">
            <button className="btn solid" onClick={(e) => onEnter(k, e)}>{t.games.enter}</button>
            <a className="btn" href={ITCH} target="_blank" rel="noreferrer">{t.games.itch}</a>
            <button className="btn" onClick={() => setFlip(false)}>{t.games.back}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Cards({ world, onWorld, found, onFind }) {
  const { t } = useLang()
  const [portal, setPortal] = useState(null)
  const [dealt, setDealt] = useState(false)
  const hand = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDealt(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(hand.current)
    return () => io.disconnect()
  }, [])

  const enter = (key, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setPortal({ key, x: r.left + r.width / 2, y: r.top + r.height / 2, color: WORLDS[key].color })
  }

  return (
    <section id="juegos" className="games">
      <h2>{t.games.title}</h2>
      <p>{t.games.intro}</p>
      {world && <button className="btn leave" onClick={() => onWorld(null)}>{t.games.leave}</button>}
      <div className={'hand' + (dealt ? ' dealt' : '')} ref={hand}>
        {Object.keys(WORLDS).map((k, i) => <Card key={k} k={k} i={i} active={world === k} onEnter={enter} />)}
      </div>
      <Seal id={2} found={found} onFind={onFind} style={{ left: '4%', bottom: '4%' }} />
      {portal && <Portal x={portal.x} y={portal.y} color={portal.color} onMid={() => onWorld(portal.key)} onDone={() => setPortal(null)} />}
    </section>
  )
}
