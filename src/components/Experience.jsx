import Reveal from './Reveal'
import { useI18n } from '../i18n'
import { EXPERIENCE } from '../data'

export default function Experience() {
  const { t, lang } = useI18n()
  return (
    <section className="section" id="experience">
      <div className="container">
        <Reveal>
          <span className="kicker">{t.experience.kicker}</span>
          <h2 className="section-title">{t.experience.title}</h2>
        </Reveal>
        <div className="timeline">
          {EXPERIENCE.map((job, i) => {
            const tr = t.experience.items[job.key]
            return (
              <Reveal key={job.key} delay={i * 0.08} className={`tl-item ${job.current ? 'current' : ''}`}>
                <span className="tl-dot" />
                <div className="card tl-card">
                  <div className="tl-head">
                    <h3>
                      {tr.role} · <small>{job.org}</small>
                    </h3>
                    <span className="tl-period">
                      {job.period[lang]}
                      {job.current && <span className="tl-now">{t.experience.current}</span>}
                    </span>
                  </div>
                  <ul>
                    {tr.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
