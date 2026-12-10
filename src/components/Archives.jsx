import { useLang } from '../i18n.jsx'
import Seal from './Seal.jsx'

export default function Archives({ found, onFind }) {
  const { t } = useLang()
  return (
    <section id="archivos" className="archives">
      <h2>{t.archives.title}</h2>
      <p>{t.archives.text}</p>
      <div className="seals">{t.archives.count}: {found.length} {t.archives.of} 3</div>
      <div className="files">
        {t.archives.files.map((name, i) => <span key={name} className={i < found.length ? 'on' : ''}>{name}</span>)}
      </div>
      {found.length === 3 && <p className="reward">{t.archives.reward}</p>}
      <Seal id={3} found={found} onFind={onFind} style={{ right: '14%', top: '22%' }} />
    </section>
  )
}
