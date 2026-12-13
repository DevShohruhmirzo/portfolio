import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { useI18n } from '../i18n'

const IDS = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Navbar({ theme, toggleTheme }) {
  const { t, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="container">
          <a href="#home" className="logo" aria-label="Home">
            <span className="mark">S</span>
            <span>
              Shohruh<span className="grad-text">mirzo</span>
            </span>
          </a>
          <nav>
            <ul className="nav-links">
              {IDS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={active === id ? 'active' : ''}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <button
              className="icon-btn lang-btn"
              onClick={() => setLang(lang === 'en' ? 'uz' : 'en')}
              aria-label="Change language"
            >
              {lang === 'en' ? 'UZ' : 'EN'}
            </button>
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu card"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            {IDS.map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {t.nav[id]}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
