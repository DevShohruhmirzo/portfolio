import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi'
import Reveal from './Reveal'
import { useI18n } from '../i18n'
import { CONTACT, PROJECTS } from '../data'

const FILTERS = ['all', 'fullstack', 'react', 'html']

function CodeCover() {
  return (
    <div className="code-cover" aria-hidden="true">
      <div className="dots">
        <i />
        <i />
        <i />
      </div>
      <div>
        <span className="c">{'// server.js — Online Exam API'}</span>
      </div>
      <div>
        <span className="k">const</span> app = <span className="f">express</span>()
      </div>
      <div>
        app.<span className="f">get</span>(<span className="s">'/api/questions/:subject'</span>,{' '}
        <span className="k">async</span> (req, res) =&gt; {'{'}
      </div>
      <div>
        &nbsp;&nbsp;<span className="k">const</span> q = <span className="k">await</span> Question.
        <span className="f">find</span>({'{'} subject {'}'})
      </div>
      <div>&nbsp;&nbsp;res.<span className="f">json</span>(q)</div>
      <div>{'})'}</div>
      <div>
        app.<span className="f">post</span>(<span className="s">'/api/results'</span>, saveResult)
      </div>
    </div>
  )
}

function Card({ p, t }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`
  }
  const onLeave = (e) => {
    e.currentTarget.style.transform = ''
  }
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="card project"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="p-media">
        {p.featured && <span className="p-badge">★ {t.projects.featured}</span>}
        {p.image ? <img src={p.image} alt={p.title} loading="lazy" width="800" height="500" /> : <CodeCover />}
      </div>
      <div className="p-body">
        <h3>{p.title}</h3>
        <p>{t.projects.items[p.key]}</p>
        <div className="p-tags">
          {p.tech.map((x) => (
            <span key={x} className="tag">
              {x}
            </span>
          ))}
        </div>
        <div className="p-links">
          <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary">
            <FiExternalLink /> {t.projects.live}
          </a>
          <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <FiGithub /> {t.projects.code}
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { t } = useI18n()
  const [filter, setFilter] = useState('all')
  const list = PROJECTS.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <span className="kicker">{t.projects.kicker}</span>
          <h2 className="section-title">{t.projects.title}</h2>
        </Reveal>
        <Reveal className="filters" delay={0.1}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {filter === f && (
                <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />
              )}
              <span>{t.projects.filters[f]}</span>
            </button>
          ))}
        </Reveal>
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <Card key={p.key} p={p} t={t} />
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="more-link">
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <FiGithub /> {t.projects.more} <FiArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}
