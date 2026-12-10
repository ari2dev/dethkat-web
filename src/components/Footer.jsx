import { useLang } from '../i18n.jsx'
import { LOGO } from '../data/worlds.js'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer>
      <img className="foot-logo" src={LOGO} alt="DethKat Studio" onError={(e) => { e.currentTarget.style.display = 'none' }} />
      <p>© 2026 DethKat Studio, Sevilla, España. {t.footer.made}</p>
    </footer>
  )
}
