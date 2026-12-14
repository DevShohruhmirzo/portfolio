# Shohruhmirzo Nomonjonov — Portfolio

Personal portfolio of a Full Stack (MERN) Developer and Web Development Mentor.

**Live:** https://shohruhmirzo.vercel.app

![Preview](public/og.png)

## Features
- Animated hero with typewriter roles, morphing photo frame and floating tech chips
- Interactive particle background that reacts to the cursor
- Scroll-reveal animations, animated counters and a scroll progress bar (Framer Motion)
- Filterable project gallery with 3D tilt cards and live demo / source links
- Experience timeline, skills grid and certificates
- **Contact form that delivers messages straight to Telegram** (Vercel serverless function)
- English / Uzbek language switch, dark / light theme
- Fully responsive, SEO and social-preview meta tags

## Tech
React 18 · Vite · Framer Motion · React Icons · Vercel Serverless Functions

## Run locally
```bash
npm install
npm run dev
```

## Telegram contact form
The form posts to `/api/contact`, which forwards the message to Telegram.
Set these environment variables in Vercel (Project → Settings → Environment Variables):

| Name | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | token from [@BotFather](https://t.me/BotFather) |
| `TELEGRAM_CHAT_ID` | your chat id (get it from [@userinfobot](https://t.me/userinfobot)) |

## Contact
- LinkedIn: [shohruhmirzo-nomonjonov](https://www.linkedin.com/in/shohruhmirzo-nomonjonov)
- Telegram: [@Shohruhmirzo03](https://t.me/Shohruhmirzo03)
- Email: shohruhmirzonumonjonov@gmail.com
- GitHub: [DevShohruhmirzo](https://github.com/DevShohruhmirzo)
