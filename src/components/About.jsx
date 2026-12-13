import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiUsers } from 'react-icons/fi'
import Reveal from './Reveal'
import { useI18n } from '../i18n'
import { CERTIFICATES, PROJECTS } from '../data'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <b ref={ref} className="grad-text">
      {val}
      {suffix}
    </b>
  )
}

export default function About() {
  const { t } = useI18n()
  const stats = [
    { n: 3, s: '+' },
    { n: 100, s: '+' },
    { n: PROJECTS.length, s: '' },
    { n: CERTIFICATES.length, s: '' },
  ]
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <span className="kicker">{t.about.kicker}</span>
          <h2 className="section-title">{t.about.title}</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-text" delay={0.1}>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <div className="about-meta">
              <span>
                <FiMapPin /> {t.about.location}
              </span>
              <span>
                <FiBriefcase /> Full Stack · MERN
              </span>
              <span>
                <FiUsers /> Mentor
              </span>
            </div>
          </Reveal>
          <div className="stats">
            {stats.map((s, i) => (
              <Reveal key={i} delay={0.15 + i * 0.1} className="card stat">
                <Counter to={s.n} suffix={s.s} />
                <span>{t.about.stats[i]}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
