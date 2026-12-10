// Función serverless de Vercel: recibe el formulario y lo manda a tu Gmail con Nodemailer.
// Requiere las variables GMAIL_USER y GMAIL_APP_PASSWORD (contraseña de aplicación de Google).
import nodemailer from 'nodemailer'

const clean = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false })

  const { name, email, subject, message } = req.body || {}
  const n = clean(name, 80)
  const e = clean(email, 120)
  const s = clean(subject, 140)
  const m = String(message ?? '').trim().slice(0, 5000)
  if (!n || !/^\S+@\S+\.\S+$/.test(e) || m.length < 5) {
    return res.status(400).json({ success: false, error: 'invalid' })
  }

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return res.status(500).json({ success: false, error: 'noconfig' })

  try {
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
    await transporter.sendMail({
      from: `"Web DethKat" <${user}>`,
      to: process.env.CONTACT_TO || user,
      replyTo: `"${n}" <${e}>`,
      subject: s || 'Mensaje desde la web',
      text: `De: ${n} <${e}>\n\n${m}`,
    })
    return res.status(200).json({ success: true })
  } catch {
    return res.status(500).json({ success: false, error: 'send' })
  }
}
