'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'

const toys = [
  { color: '#ff5a4e', size: 128 }, { icon: '🍕', bg: '#ffd166', size: 92 }, { color: '#3fb950', size: 96 },
  { icon: '🍔', bg: '#c6efa8', size: 84 }, { icon: '☕', bg: '#ffe1ec', size: 74 }, { color: '#2f80ff', size: 112 },
  { icon: '🛵', bg: '#a9d4ff', size: 88 }, { icon: '🍰', bg: '#e3d3ff', size: 78 }, { color: '#ffb703', size: 84 },
  { icon: '📱', bg: '#fff4e0', size: 72 }, { icon: '🥟', bg: '#ffcfb8', size: 86 }, { color: '#8f5cff', size: 100 },
]

/** Dumplings and snacks that fall in, bump into each other and can be thrown. */
export default function ToyBox() {
  const boxRef = useRef(null)
  const shakeRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current
    const els = [...box.querySelectorAll('[data-toy]')]
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = box.clientWidth
    let h = box.clientHeight
    const scaleFor = () => gsap.utils.clamp(0.55, 1, w / 1000)
    let k = scaleFor()

    const bodies = els.map((el, i) => {
      const r = (toys[i].size / 2) * k
      return { el, size: toys[i].size, r, x: ((i + 0.5) / els.length) * w, y: -80 - ((i * 7) % 12) * 60, vx: ((i * 37) % 9) * 30 - 120, vy: 0, a: 0, held: false }
    })
    const draw = () => bodies.forEach((b) => (b.el.style.transform = `translate(${b.x - b.size / 2}px, ${b.y - b.size / 2}px) rotate(${b.a}rad) scale(${k})`))

    // One physics step: gravity, walls, then push overlapping circles apart.
    const step = (dt) => {
      for (const b of bodies) {
        if (!b.held) {
          b.vy += 2200 * dt
          b.vx *= 0.996
          b.x += b.vx * dt
          b.y += b.vy * dt
        }
        b.a += (b.vx / b.r) * dt
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.6 }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * 0.6 }
        if (b.y > h - b.r) {
          b.y = h - b.r
          b.vy = b.vy > 90 ? -b.vy * 0.5 : 0
          b.vx *= 0.985
        }
      }
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const p = bodies[i]
          const q = bodies[j]
          const dx = q.x - p.x
          const dy = q.y - p.y
          const min = p.r + q.r
          const d = Math.hypot(dx, dy) || 0.01
          if (d >= min) continue
          const nx = dx / d
          const ny = dy / d
          const mp = p.held ? 0 : 1 / (p.r * p.r)
          const mq = q.held ? 0 : 1 / (q.r * q.r)
          const m = mp + mq
          if (!m) continue
          const push = (min - d) / m
          p.x -= nx * push * mp
          p.y -= ny * push * mp
          q.x += nx * push * mq
          q.y += ny * push * mq
          const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
          if (rel > 0) continue
          const hit = (-(rel < -60 ? 1.45 : 1) * rel) / m
          p.vx -= nx * hit * mp
          p.vy -= ny * hit * mp
          q.vx += nx * hit * mq
          q.vy += ny * hit * mq
        }
      }
    }

    let running = false
    let still = 0
    const tick = (_, ms) => {
      const dt = Math.min(ms, 32) / 1000
      for (let i = 0; i < 4; i++) step(dt / 4)
      draw()
      // Rest once everything has settled.
      still = bodies.every((b) => !b.held && Math.hypot(b.vx, b.vy) < 24) ? still + dt : 0
      if (still > 1) stop()
    }
    const stop = () => {
      running = false
      gsap.ticker.remove(tick)
    }
    const wake = () => {
      still = 0
      if (running) return
      running = true
      gsap.ticker.add(tick)
    }

    // Reduced motion: settle everything at once, off screen.
    if (calm) for (let i = 0; i < 2400; i++) step(1 / 240)
    draw()

    const seen = new IntersectionObserver(([e]) => (e.isIntersecting && !calm ? wake() : stop()), { threshold: 0.15 })
    seen.observe(box)

    const offs = bodies.map((b) => {
      let lx = 0
      let ly = 0
      let lt = 0
      const spot = (e) => {
        const r = box.getBoundingClientRect()
        return [e.clientX - r.left, e.clientY - r.top]
      }
      const down = (e) => {
        b.el.setPointerCapture(e.pointerId)
        b.held = true
        b.vx = b.vy = 0
        ;[lx, ly] = spot(e)
        lt = e.timeStamp
        wake()
      }
      const move = (e) => {
        if (!b.held) return
        const [x, y] = spot(e)
        const dt = Math.max(e.timeStamp - lt, 8) / 1000
        b.vx = gsap.utils.clamp(-2200, 2200, (x - lx) / dt)
        b.vy = gsap.utils.clamp(-2200, 2200, (y - ly) / dt)
        b.x += x - lx
        b.y += y - ly
        lx = x
        ly = y
        lt = e.timeStamp
        if (calm) draw()
      }
      const up = (e) => {
        if (!b.held) return
        b.held = false
        // A hand that stopped before letting go shouldn't throw.
        if (e.timeStamp - lt > 90) b.vx = b.vy = 0
      }
      b.el.addEventListener('pointerdown', down)
      b.el.addEventListener('pointermove', move)
      b.el.addEventListener('pointerup', up)
      b.el.addEventListener('pointercancel', up)
      return () => {
        b.el.removeEventListener('pointerdown', down)
        b.el.removeEventListener('pointermove', move)
        b.el.removeEventListener('pointerup', up)
        b.el.removeEventListener('pointercancel', up)
      }
    })

    const resize = new ResizeObserver(() => {
      if (box.clientWidth === w && box.clientHeight === h) return
      w = box.clientWidth
      h = box.clientHeight
      k = scaleFor()
      bodies.forEach((b) => (b.r = (b.size / 2) * k))
      if (!calm) wake()
    })
    resize.observe(box)

    shakeRef.current = () => {
      bodies.forEach((b) => {
        b.vy = -gsap.utils.random(700, 1300)
        b.vx = gsap.utils.random(-500, 500)
      })
      if (calm) {
        for (let i = 0; i < 2400; i++) step(1 / 240)
        draw()
      } else wake()
    }

    return () => {
      stop()
      seen.disconnect()
      resize.disconnect()
      offs.forEach((off) => off())
    }
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-lg">Go on, play with your food.</p>
        <button type="button" onClick={() => shakeRef.current?.()} className="min-h-12 flex-none rounded-full bg-white/10 px-6 font-bold transition hover:bg-white/20 active:scale-95">Shake it</button>
      </div>
      <div ref={boxRef} className="toybox relative h-[300px] overflow-hidden sm:h-[380px]" aria-hidden="true">
        <p className="absolute inset-x-0 bottom-0 text-center font-display text-[min(calc((100vw_-_2.5rem)/4.15),16.8rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-[#ff8a7a]">DineVibe</p>
        {toys.map((t, i) => (
          <div key={i} data-toy className="absolute left-0 top-0 cursor-grab touch-none select-none active:cursor-grabbing" style={{ width: t.size, height: t.size, transform: 'translateY(-300px)' }}>
            {t.icon ? (
              <span className="grid h-full w-full place-items-center rounded-full" style={{ background: t.bg, fontSize: t.size * 0.55 }}>{t.icon}</span>
            ) : (
              <Dumpling size={t.size} color={t.color} className="toy-dumpling" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
