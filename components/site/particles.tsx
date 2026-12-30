'use client'

import { useEffect, useRef } from 'react'

/** Soft drifting lights, plus hero depth and tile tilt that follow the mouse. Off for reduced motion, paused off screen. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    const host = canvas?.parentElement
    if (!canvas || !ctx || !host || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, h = 0, frame = 0, px = -999, py = -999
    let dots: { x: number; y: number; r: number; vx: number; vy: number; a: number; t: number }[] = []
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      w = host.clientWidth; h = host.clientHeight
      canvas.width = w * d; canvas.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      const n = Math.min(64, Math.round(w / 20))
      dots = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h, r: i % 9 ? 1 + Math.random() * 2.4 : 8 + Math.random() * 16,
        vx: (Math.random() - 0.5) * 0.35, vy: -0.12 - Math.random() * 0.4, a: i % 9 ? 0.35 + Math.random() * 0.5 : 0.07, t: Math.random() * 6 }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ctx.strokeStyle = '#CFE3FF'
      for (const p of dots) {
        p.t += 0.02
        const dx = p.x - px, dy = p.y - py, dist = Math.hypot(dx, dy)
        if (dist < 130 && dist > 0) { p.x += (dx / dist) * 1.4; p.y += (dy / dist) * 1.4 }
        p.x += p.vx + Math.sin(p.t) * 0.15; p.y += p.vy
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w }
        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        ctx.globalAlpha = p.a * (0.75 + Math.sin(p.t) * 0.25)
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill()
      }
      ctx.lineWidth = 1
      for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < 96 && a.r < 4 && b.r < 4) {
          ctx.globalAlpha = (1 - d / 96) * 0.28
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        }
      }
      frame = requestAnimationFrame(draw)
    }
    size()
    const resize = new ResizeObserver(size); resize.observe(host)
    const onScreen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting) frame = requestAnimationFrame(draw) })
    onScreen.observe(host)
    const stop = new AbortController()
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      host.addEventListener('pointermove', (e) => {
        const b = host.getBoundingClientRect()
        px = e.clientX - b.left; py = e.clientY - b.top
        host.style.setProperty('--mx', String((px / b.width - 0.5) * 2)); host.style.setProperty('--my', String((py / b.height - 0.5) * 2))
      }, { signal: stop.signal })
      host.addEventListener('pointerleave', () => { px = py = -999; host.style.setProperty('--mx', '0'); host.style.setProperty('--my', '0') }, { signal: stop.signal })
      document.querySelectorAll<HTMLElement>('.tile').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const b = el.getBoundingClientRect()
          el.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 16}deg`); el.style.setProperty('--rx', `${((e.clientY - b.top) / b.height - 0.5) * -12}deg`)
        }, { signal: stop.signal })
        el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry') }, { signal: stop.signal })
      })
    }
    return () => { cancelAnimationFrame(frame); resize.disconnect(); onScreen.disconnect(); stop.abort() }
  }, [])
  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
