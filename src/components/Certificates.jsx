import { FiAward, FiCheckCircle } from 'react-icons/fi'
import { SiCisco, SiMeta } from 'react-icons/si'
import Reveal from './Reveal'
import { useI18n } from '../i18n'
import { CERTIFICATES } from '../data'

const ICONS = [<SiMeta key="m" />, <SiCisco key="c" />]

export default function Certificates() {
  const { t, lang } = useI18n()
  return (
    <section className="section" id="certificates" style={{ paddingTop: 20 }}>
      <div className="container">
        <Reveal>
          <span className="kicker">{t.certs.kicker}</span>
          <h2 className="section-title">{t.certs.title}</h2>
        </Reveal>
        <div className="certs-grid">
          {CERTIFICATES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12} className="card cert">
              <span className="ic" style={{ background: `linear-gradient(135deg, ${c.color}, #6d5dfc)` }}>
                {ICONS[i] || <FiAward />}
              </span>
              <div>
                <h3>{c.title}</h3>
                <p>
                  {c.issuer} · {c.date[lang]}
                </p>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noreferrer">
                    <FiCheckCircle /> {t.certs.verify}
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
