import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiInstagram, FiLinkedin, FiMail, FiSend } from 'react-icons/fi'
import { SiMongodb, SiNodedotjs, SiReact } from 'react-icons/si'
import { useI18n } from '../i18n'
import { CONTACT } from '../data'
import photo from '../assets/profile.webp'

function useTypewriter(words) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    let delay = del ? 40 : 85
    if (!del && text === word) delay = 1800
    if (del && text === '') delay = 300
    const id = setTimeout(() => {
      if (!del && text === word) setDel(true)
      else if (del && text === '') {
        setDel(false)
        setI((v) => v + 1)
      } else setText(word.slice(0, text.length + (del ? -1 : 1)))
    }, delay)
    return () => clearTimeout(id)
  }, [text, del, i, words])
  return text
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: (d) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Hero() {
  const { t } = useI18n()
  const typed = useTypewriter(t.hero.roles)
  const name = 'Shohruhmirzo'

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <motion.div className="badge" variants={item} initial="hidden" animate="show" custom={0.1}>
            <span className="pulse" /> {t.hero.available}
          </motion.div>
          <h1>
            <motion.span className="hello" variants={item} initial="hidden" animate="show" custom={0.2}>
              {t.hero.hello}
            </motion.span>
            <span aria-label={name}>
              {name.split('').map((ch, idx) => (
                <motion.span
                  key={idx}
                  className="grad-text"
                  style={{ display: 'inline-block' }}
                  initial={{ opacity: 0, y: 60, rotate: 8 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 0.3 + idx * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
            <motion.span
              style={{ display: 'block' }}
              variants={item}
              initial="hidden"
              animate="show"
              custom={0.85}
            >
              Nomonjonov
            </motion.span>
          </h1>
          <motion.div className="typed" variants={item} initial="hidden" animate="show" custom={1}>
            {'> '}
            {typed}
            <span className="caret" />
          </motion.div>
          <motion.p className="intro" variants={item} initial="hidden" animate="show" custom={1.1}>
            {t.hero.intro}
          </motion.p>
          <motion.div className="hero-cta" variants={item} initial="hidden" animate="show" custom={1.2}>
            <a href="#projects" className="btn btn-primary">
              {t.hero.cta} <FiArrowRight />
            </a>
            <a href={CONTACT.cv} download className="btn btn-ghost">
              <FiDownload /> {t.hero.cv}
            </a>
            <a href="#contact" className="btn btn-ghost">
              <FiSend /> {t.hero.talk}
            </a>
          </motion.div>
          <motion.div className="socials" variants={item} initial="hidden" animate="show" custom={1.35}>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={CONTACT.telegram} target="_blank" rel="noreferrer" aria-label="Telegram">
              <FiSend />
            </a>
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href={`mailto:${CONTACT.email}`} aria-label="Email">
              <FiMail />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="photo-wrap">
            <div className="photo-ring" />
            <div className="photo">
              <img src={photo} alt="Shohruhmirzo Nomonjonov" width="420" height="420" />
            </div>
            <motion.div
              className="float-chip chip-1"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <SiReact color="#61dafb" /> React
            </motion.div>
            <motion.div
              className="float-chip chip-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <SiNodedotjs color="#5fa04e" /> Node.js
            </motion.div>
            <motion.div
              className="float-chip chip-3"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <SiMongodb color="#47a248" /> MongoDB
            </motion.div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}
