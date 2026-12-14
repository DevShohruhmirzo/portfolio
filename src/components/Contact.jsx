import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import Reveal from './Reveal'
import { useI18n } from '../i18n'
import { CONTACT } from '../data'

export default function Contact() {
  const { t, lang } = useI18n()
  const [form, setForm] = useState({ name: '', contact: '', message: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | ok | err | required

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setStatus('required')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang }),
      })
      if (!res.ok) throw new Error('bad status')
      setStatus('ok')
      setForm({ name: '', contact: '', message: '', website: '' })
    } catch {
      setStatus('err')
    }
  }

  const items = [
    { icon: <FiSend />, label: 'Telegram', value: CONTACT.telegramHandle, href: CONTACT.telegram },
    { icon: <FiMail />, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: <FiPhone />, label: lang === 'uz' ? 'Telefon' : 'Phone', value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'shohruhmirzo-nomonjonov', href: CONTACT.linkedin },
    { icon: <FiGithub />, label: 'GitHub', value: 'DevShohruhmirzo', href: CONTACT.github },
    { icon: <FiMapPin />, label: lang === 'uz' ? 'Manzil' : 'Location', value: t.about.location },
  ]

  const msg = { ok: t.contact.ok, err: t.contact.err, required: t.contact.required }[status]

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <span className="kicker">{t.contact.kicker}</span>
          <h2 className="section-title">{t.contact.title}</h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-info" delay={0.1}>
            <p>{t.contact.text}</p>
            {items.map((it) => {
              const Inner = (
                <>
                  <span className="ic">{it.icon}</span>
                  <span>
                    <small>{it.label}</small>
                    <b>{it.value}</b>
                  </span>
                </>
              )
              return it.href ? (
                <a key={it.label} href={it.href} target="_blank" rel="noreferrer" className="card c-item">
                  {Inner}
                </a>
              ) : (
                <div key={it.label} className="card c-item">
                  {Inner}
                </div>
              )
            })}
          </Reveal>
          <Reveal delay={0.2}>
            <form className="card form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <input id="name" name="name" placeholder=" " value={form.name} onChange={onChange} maxLength={80} autoComplete="name" />
                <label htmlFor="name">{t.contact.name}</label>
              </div>
              <div className="field">
                <input id="contactf" name="contact" placeholder=" " value={form.contact} onChange={onChange} maxLength={120} autoComplete="email" />
                <label htmlFor="contactf">{t.contact.email}</label>
              </div>
              <div className="field">
                <textarea id="message" name="message" placeholder=" " value={form.message} onChange={onChange} maxLength={2000} />
                <label htmlFor="message">{t.contact.message}</label>
              </div>
              {/* honeypot: real users never see or fill this */}
              <input className="hp" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} aria-hidden="true" />
              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <span className="spinner" /> {t.contact.sending}
                  </>
                ) : (
                  <>
                    <FiSend /> {t.contact.send}
                  </>
                )}
              </button>
              <AnimatePresence>
                {msg && (
                  <motion.div
                    className={`form-status ${status === 'ok' ? 'ok' : 'err'}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                  >
                    {msg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
