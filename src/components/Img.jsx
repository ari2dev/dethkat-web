import { useState } from 'react'

// Imagen con carga diferida. Si falla, deja un hueco oscuro en vez de un icono roto.
export default function Img({ src, alt = '', ...rest }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className="img-bad" role="img" aria-label={alt} {...rest} />
  return <img src={src} alt={alt} loading="lazy" draggable="false" onError={() => setBad(true)} {...rest} />
}
