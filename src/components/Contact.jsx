import { useState } from 'react'
import { useLang } from '../i18n.jsx'
import { SOCIALS } from '../data/worlds.js'
import { sendMessage } from '../lib/send.js'

const MAX = 2000
const MAIL_SUBJECTS = ['Colaboración', 'Prensa', 'Tienda', 'Soporte', 'Otro'] // el correo te llega siempre en español
const EMPTY = { name: '', email: '', subject: 0, game: 0, message: '', consent: false }
const ERR_KEY = { name: 'errName', email: 'errEmail', message: 'errMessage', consent: 'errConsent' }

const makeRef = () => {
    const d = new Date()
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
    return `DK-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}
const validate = (f) => ({
    name: !f.name.trim(),
    email: !/^\S+@\S+\.\S+$/.test(f.email.trim()),
    message: f.message.trim().length < 10,
    consent: !f.consent,
})

export default function Contact() {
    const { t } = useLang()
    const c = t.contact
    const [f, setF] = useState(EMPTY)
    const [ref, setRef] = useState(makeRef)
    const [touched, setTouched] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [status, setStatus] = useState('idle') // idle | sending | sent | error | noconfig
    const [trap, setTrap] = useState(false)

    const errors = validate(f)
    const showErr = (k) => (submitted || touched[k]) && errors[k]
    const touch = (k) => () => setTouched((p) => ({ ...p, [k]: true }))
    const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

    const submit = async (e) => {
        e.preventDefault()
        if (trap) { setStatus('sent'); return } // trampa antispam
        setSubmitted(true)
        const bad = Object.keys(errors).find((k) => errors[k])
        if (bad) { document.getElementById('c-' + bad)?.focus(); return }
        setStatus('sending')
        const topic = MAIL_SUBJECTS[f.subject]
        const game = f.subject === 3 && f.game > 0 ? `Juego: ${c.games[f.game]}\n` : ''
        const r = await sendMessage({
            name: f.name.trim(),
            email: f.email.trim(),
            subject: `[Web DethKat] ${topic}`,
            message: `Tipo de consulta: ${topic}\n${game}\n${f.message.trim()}`,
        })
        if (r.ok) setStatus('sent')
        else setStatus(r.reason)
    }

    const again = () => {
        setF(EMPTY); setTouched({}); setSubmitted(false); setStatus('idle'); setRef(makeRef())
    }

    const field = (k, label, input) => (
        <div className="field">
            <label htmlFor={'c-' + k}>{label}</label>
            {input}
            {showErr(k) && <p className="err" id={'c-' + k + '-err'}>{c[ERR_KEY[k]]}</p>}
        </div>
    )
    const a11y = (k) => ({ id: 'c-' + k, 'aria-invalid': Boolean(showErr(k)), 'aria-describedby': showErr(k) ? 'c-' + k + '-err' : undefined })

    return (
        <section id="contacto" className="contact">
            <h2>{c.title}</h2>
            <div className="contact-grid">
                <div className="c-info">
                    <p>{c.intro}</p>
                    <dl>
                        <div><dt>{c.location}</dt><dd>{c.city}</dd></div>
                        <div><dt>{c.answer}</dt><dd>{c.answerTxt}</dd></div>
                        <div>
                            <dt>{c.follow}</dt>
                            <dd>
                                <ul className="socials">
                                    {SOCIALS.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}
                                </ul>
                            </dd>
                        </div>
                    </dl>
                </div>

                <div className="dossier">
                    <div className="d-head">
                        <span>{c.formTitle}</span>
                    </div>

                    {status === 'sent' ? (
                        <div className="done" role="status">
                            <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true">
                                <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
                                <path d="M14 25l7 7 13-15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <h3>{c.doneTitle}</h3>
                            <p>{c.ok}</p>
                            <button className="btn" onClick={again}>{c.again}</button>
                        </div>
                    ) : (
                        <form onSubmit={submit} noValidate>
                            <div className="two">
                                {field('name', c.name, <input {...a11y('name')} value={f.name} onChange={set('name')} onBlur={touch('name')} placeholder={c.namePh} autoComplete="name" />)}
                                {field('email', c.email, <input {...a11y('email')} type="email" value={f.email} onChange={set('email')} onBlur={touch('email')} placeholder={c.emailPh} autoComplete="email" />)}
                            </div>

                            <fieldset className="field topics">
                                <legend>{c.subject}</legend>
                                <div className="seg">
                                    {c.subjects.map((s, i) => (
                                        <label key={s}>
                                            <input type="radio" name="subject" checked={f.subject === i} onChange={() => setF({ ...f, subject: i })} />
                                            <span>{s}</span>
                                        </label>
                                    ))}
                                </div>
                                <p className="help" aria-live="polite">{c.help[f.subject]}</p>
                            </fieldset>

                            {f.subject === 3 && (
                                <div className="field">
                                    <label htmlFor="c-game">{c.game}</label>
                                    <select id="c-game" value={f.game} onChange={(e) => setF({ ...f, game: Number(e.target.value) })}>
                                        {c.games.map((g, i) => <option key={g} value={i}>{g}</option>)}
                                    </select>
                                </div>
                            )}

                            {field('message', c.message, (
                                <>
                                    <textarea {...a11y('message')} rows="7" maxLength={MAX} value={f.message} onChange={set('message')} onBlur={touch('message')} placeholder={c.messagePh} />
                                    <span className="count">{f.message.length} / {MAX}</span>
                                </>
                            ))}

                            <input className="hp" type="checkbox" tabIndex="-1" autoComplete="off" aria-hidden="true" checked={trap} onChange={(e) => setTrap(e.target.checked)} />

                            <div className="field consent">
                                <label className="check">
                                    <input id="c-consent" type="checkbox" checked={f.consent} onChange={set('consent')} aria-invalid={Boolean(showErr('consent'))}
                                           aria-describedby={showErr('consent') ? 'c-consent-err' : undefined} />
                                    <span>{c.consent}</span>
                                </label>
                                {showErr('consent') && <p className="err" id="c-consent-err">{c.errConsent}</p>}
                            </div>

                            {(status === 'error' || status === 'noconfig') && <p className="alert" role="alert">{c[status]}</p>}

                            <button className="btn-send" disabled={status === 'sending'}>{status === 'sending' ? c.sending : c.send}</button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    )
}