// Vercel Serverless Function: receives the contact form and forwards it to Telegram.
// Required environment variables (set them in Vercel → Project → Settings → Environment Variables):
//   TELEGRAM_BOT_TOKEN – token from @BotFather
//   TELEGRAM_CHAT_ID   – your personal chat id (send /start to @userinfobot to get it)

const hits = new Map() // simple in-memory rate limit per IP (best effort on serverless)

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return res.status(500).json({ ok: false, error: 'Server is not configured' })

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  const name = String(body.name || '').trim().slice(0, 80)
  const contact = String(body.contact || '').trim().slice(0, 120)
  const message = String(body.message || '').trim().slice(0, 2000)

  // honeypot filled → silently accept (bots)
  if (body.website) return res.status(200).json({ ok: true })
  if (!name || !contact || !message) return res.status(400).json({ ok: false, error: 'Missing fields' })

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
  if (recent.length >= 5) return res.status(429).json({ ok: false, error: 'Too many requests' })
  hits.set(ip, [...recent, now])

  const text =
    `📩 <b>New message from portfolio</b>\n\n` +
    `👤 <b>Name:</b> ${esc(name)}\n` +
    `📬 <b>Contact:</b> ${esc(contact)}\n` +
    `🌐 <b>Language:</b> ${body.lang === 'uz' ? 'UZ' : 'EN'}\n\n` +
    `💬 ${esc(message)}`

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
    })
    const data = await tg.json()
    if (!data.ok) return res.status(502).json({ ok: false, error: 'Telegram error' })
    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ ok: false, error: 'Network error' })
  }
}
