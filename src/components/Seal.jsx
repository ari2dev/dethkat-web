// Sello oculto: un símbolo pequeño que solo se ve si lo ilumina la linterna.
export default function Seal({ id, found, onFind, style }) {
  const got = found.includes(id)
  return (
    <button
      className={'seal' + (got ? ' got' : '')}
      style={style}
      onClick={() => onFind(id)}
      aria-label="Sello oculto"
      tabIndex={got ? -1 : 0}
    >
      ✦
    </button>
  )
}
