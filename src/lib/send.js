// Envío de formularios a tu correo. Dos caminos, el primero que esté configurado:
//  A) Web3Forms  -> variable VITE_WEB3FORMS_KEY (servicio externo gratuito).
//  B) /api/contact -> función propia (carpeta api/) que usa tu Gmail, en Vercel.
export async function sendMessage(fields) {
  const key = import.meta.env.VITE_WEB3FORMS_KEY
  try {
    if (key) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, from_name: 'Web DethKat Studio', ...fields }),
      })
      const data = await res.json()
      return { ok: Boolean(data.success), reason: data.success ? null : 'error' }
    }
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields),
    })
    if (res.status === 404 || res.status === 405) return { ok: false, reason: 'noconfig' }
    const data = await res.json().catch(() => ({}))
    if (data.success) return { ok: true, reason: null }
    return { ok: false, reason: data.error === 'noconfig' ? 'noconfig' : 'error' }
  } catch {
    return { ok: false, reason: 'error' }
  }
}
