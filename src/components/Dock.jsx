import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { LOGO } from '../data/worlds.js'

const IDS = ['inicio', 'juegos', 'galeria', 'novedades', 'contacto']

// Navegación: raíl vertical a la derecha en escritorio, barra inferior en móvil.
// Los controles (idioma, sonido, luz) flotan arriba a la derecha.
export default function Dock({ sound, onSound, full, onFull }) {
  const { t, lang, setLang } = useLang()
  const [active, setActive] = useState('inicio')
  const labels = [t.nav.home, t.nav.games, t.nav.gallery, t.nav.news, t.nav.contact]

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      document.documentElement.style.setProperty('--p', max > 0 ? scrollY / max : 0)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <>
      <a className={'brand' + (active !== 'inicio' ? ' show' : '')} href="#inicio" aria-label={t.bar.brand}>
        <img src={LOGO} alt="" width="34" height="34" onError={(e) => { e.currentTarget.style.display = 'none' }} />
      </a>

      <div className="ctrl">
        <button className="ic" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={t.bar.lang} title={t.bar.lang}>
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
        <button className="ic" aria-pressed={sound} onClick={onSound} aria-label={sound ? t.bar.soundOn : t.bar.soundOff} title={sound ? t.bar.soundOn : t.bar.soundOff}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor" />
            {sound ? <path d="M16 8.5a5 5 0 010 7M19 5.5a9 9 0 010 13" /> : <path d="M16 9l5 6M21 9l-5 6" />}
          </svg>
        </button>
        <button className="ic" aria-pressed={!full} onClick={onFull} aria-label={full ? t.bar.lightOff : t.bar.lightOn} title={full ? t.bar.lightOff : t.bar.lightOn}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill={full ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" />
          </svg>
        </button>
      </div>

      <nav className="dock" aria-label="Principal">
        {IDS.map((id, i) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined}>
            <span className="lb">{labels[i]}</span>
            <i className="dot" />
          </a>
        ))}
      </nav>
    </>
  )
}
