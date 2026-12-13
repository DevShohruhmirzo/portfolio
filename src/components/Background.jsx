import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Particle network drawn on a canvas, plus soft gradient blobs and a cursor glow.
export default function Background() {
  const ref = useRef(null)
  const mx = useMotionValue(-500)
  const my = useMotionValue(-500)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, raf, pts
    const mouse = { x: -999, y: -999 }

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.width = window.innerWidth * dpr
      h = canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      const count = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 18000))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35 * dpr,
        vy: (Math.random() - 0.5) * 0.35 * dpr,
        r: (Math.random() * 1.4 + 0.6) * dpr,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const light = document.documentElement.dataset.theme === 'light'
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const max = 130 * dpr
      for (const p of pts) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x * dpr
        const dy = p.y - mouse.y * dpr
        const d = Math.hypot(dx, dy)
        if (d < 120 * dpr) {
          p.x += (dx / d) * 0.8
          p.y += (dy / d) * 0.8
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = light ? 'rgba(90,80,220,0.45)' : 'rgba(170,180,255,0.6)'
        ctx.fill()
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i]
          const b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < max) {
            ctx.strokeStyle = light
              ? `rgba(109,93,252,${0.18 * (1 - d / max)})`
              : `rgba(120,130,255,${0.22 * (1 - d / max)})`
            ctx.lineWidth = dpr * 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mx.set(e.clientX)
      my.set(e.clientY)
    }

    init()
    draw()
    window.addEventListener('resize', init)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', init)
      window.removeEventListener('pointermove', onMove)
    }
  }, [mx, my])

  return (
    <>
      <div className="bg-blobs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <canvas ref={ref} className="bg-canvas" aria-hidden="true" />
      <motion.div className="cursor-glow" style={{ left: sx, top: sy }} aria-hidden="true" />
    </>
  )
}
