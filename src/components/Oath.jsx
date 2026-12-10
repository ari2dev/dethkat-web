import { useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { sendMessage } from '../lib/send.js'

const HOLD_MS = 900

// Newsletter como pacto: se firma manteniendo pulsado el sello de cera (o con Enter/Espacio).
export default function Oath() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | ok | invalid | error | noconfig
  const [holding, setHolding] = useState(false)
  const timer = useRef(null)

  const submit = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) { setStatus('invalid'); return }
    setStatus('sending')
    const r = await sendMessage({
      subject: '[Web DethKat] Nueva suscripción a novedades',
      name: 'Suscriptor', email, message: `${email} quiere recibir novedades de DethKat Studio.`,
    })
    setStatus(r.ok ? 'ok' : r.reason)
    if (r.ok) setEmail('')
  }
  const start = () => {
    if (status === 'sending') return
    setHolding(true); setStatus('idle')
    timer.current = setTimeout(() => { setHolding(false); submit() }, HOLD_MS)
  }
  const stop = () => { clearTimeout(timer.current); setHolding(false) }
  const msg = { ok: t.news.ok, invalid: t.news.invalid, error: t.contact.error, noconfig: t.contact.noconfig }[status]

  return (
    <section id="novedades" className="oath">
      <div className="oath-grid">
        <div>
          <h2>{t.news.title}</h2>
          <p>{t.news.text}</p>
          <p className="latest">✦ {t.news.latest}</p>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.news.placeholder}
            aria-label="Email" aria-invalid={status === 'invalid'} autoComplete="email" />
          {msg && <p className={'msg ' + (status === 'ok' ? 'good' : 'bad')} role="status">{msg}</p>}
        </div>

        <div className="seal-zone">
          <button className={'wax' + (holding ? ' holding' : '') + (status === 'ok' ? ' done' : '')}
            data-cursor={t.news.hold}
            onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); submit() } }}
            aria-label={t.news.hold} disabled={status === 'sending'}>
            <svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ring" cx="50" cy="50" r="45" pathLength="100" /></svg>
            <span>{status === 'sending' ? t.news.sending : holding ? t.news.sealing : '✦'}</span>
          </button>
          <p className="holdtxt">{t.news.hold}</p>
        </div>

        <aside className="store">
          <h3>{t.news.storeTitle}</h3>
          <a className="btn" href="#contacto">{t.news.storeBtn}</a>
        </aside>
      </div>
    </section>
  )
}
