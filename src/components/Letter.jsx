import { useState } from 'react'
import { useLang } from '../i18n.jsx'
import { SOCIALS } from '../data/worlds.js'
import { sendMessage } from '../lib/send.js'

const EMPTY = { name: '', email: '', subject: 0, message: '', consent: false }
const w = (v, min) => Math.max(min, v.length + 1) + 'ch'

// Contacto como carta: se rellena una frase y se envía con un sello de cera.
export default function Letter() {
  const { t } = useLang()
  const [f, setF] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | noconfig | required
  const [trap, setTrap] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (trap) { setStatus('sent'); return } // trampa antispam
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 5 || !f.consent) { setStatus('required'); return }
    setStatus('sending')
    const r = await sendMessage({ name: f.name, email: f.email, subject: `[Web DethKat] ${t.contact.subjects[f.subject]}`, message: f.message })
    if (r.ok) { setF(EMPTY); setStatus('sent') } else setStatus(r.reason)
  }
  const msg = { error: t.contact.error, noconfig: t.contact.noconfig, required: t.contact.required }[status]

  return (
    <section id="contacto" className="contact">
      <h2>{t.contact.title}</h2>

      {status === 'sent' ? (
        <div className="letter done" role="status">
          <span className="big-star" aria-hidden="true">✦</span>
          <h3>{t.contact.doneTitle}</h3>
          <p>{t.contact.ok}</p>
          <button className="btn" onClick={() => setStatus('idle')}>{t.contact.again}</button>
        </div>
      ) : (
        <form className="letter" onSubmit={submit} noValidate>
          <p className="sentence">
            {t.contact.hello}{' '}{t.contact.iam}{' '}
            <input className="ink" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder={t.contact.namePh}
              style={{ width: w(f.name || t.contact.namePh, 8) }} aria-label={t.contact.iam} autoComplete="name" />{' '}
            {t.contact.about}
          </p>
          <div className="chips" role="radiogroup" aria-label={t.contact.about}>
            {t.contact.subjects.map((s, i) => (
              <button type="button" key={s} role="radio" aria-checked={f.subject === i} className="chip" onClick={() => setF({ ...f, subject: i })}>{s}</button>
            ))}
          </div>
          <p className="sentence">
            {t.contact.reply}{' '}
            <input className="ink" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder={t.contact.emailPh}
              style={{ width: w(f.email || t.contact.emailPh, 12) }} aria-label={t.contact.reply} autoComplete="email" />.
          </p>
          <p className="sentence">{t.contact.tell}</p>
          <textarea className="paper" rows="7" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} placeholder={t.contact.messagePh} aria-label={t.contact.tell} />
          <input className="hp" type="checkbox" tabIndex="-1" autoComplete="off" aria-hidden="true" checked={trap} onChange={(e) => setTrap(e.target.checked)} />
          <div className="send-row">
            <label className="check">
              <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
              <span>{t.contact.consent}</span>
            </label>
            <button className="stamp" disabled={status === 'sending'} data-cursor="Enviar">
              <span>{status === 'sending' ? t.contact.sending : t.contact.send}</span>
            </button>
          </div>
          {msg && <p className="msg bad" role="status">{msg}</p>}
        </form>
      )}

      <div className="where">
        <p>{t.contact.from} <b>{t.contact.city}</b></p>
        <ul className="socials" aria-label={t.contact.follow}>
          {SOCIALS.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}
        </ul>
      </div>
    </section>
  )
}
