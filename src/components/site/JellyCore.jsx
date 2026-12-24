'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { accessories } from './Dumpling'

const COUNT = 20 // points around the edge
const R = 60
const TURN = Math.PI * 2
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A smooth closed line through the edge points.
const outline = (pts) => {
  const f = (n) => n.toFixed(2)
  const at = (i) => pts[(i + COUNT) % COUNT]
  let d = `M${f(at(0)[0])} ${f(at(0)[1])}`
  for (let i = 0; i < COUNT; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`
  }
  return `${d}Z`
}
const still = outline(Array.from({ length: COUNT }, (_, i) => [Math.sin((i / COUNT) * TURN) * R, -Math.cos((i / COUNT) * TURN) * R]))

// Bends the edge with a bump of the given strength, centred on an angle (0 is up, clockwise).
const bump = (sim, angle, power, width = 0.7) => {
  for (let i = 0; i < COUNT; i++) {
    const off = Math.abs((((i / COUNT) * TURN - angle + Math.PI * 3) % TURN) - Math.PI)
    sim.v[i] += power * Math.exp(-((off / width) ** 2))
  }
}

/**
 * The jelly in the middle of the services ring. Its edge is a loop of springs, so it gives
 * where it is touched and ripples. It leans and looks towards `toward`, wears `color` and
 * `form`, and hops when `cheer` changes.
 */
export default function JellyCore({ color, form, toward, cheer, className = '' }) {
  const root = useRef(null)
  const body = useRef(null)
  const rim = useRef(null)
  const face = useRef(null)
  const drops = useRef(null)
  const sim = useRef(null)
  const aim = useRef(toward)
  const [joy, setJoy] = useState(0)
  const [smile, setSmile] = useState(false)

  useEffect(() => {
    aim.current = toward
  })

  useEffect(() => {
    if (calm()) return
    const s = { d: Array(COUNT).fill(0), v: Array(COUNT).fill(0), lean: [0, 0], look: [0, 0], mouse: null, seen: 0, t: 0 }
    sim.current = s
    const el = root.current

    const tick = (_, ms) => {
      const k = Math.min(ms / 16.7, 2)
      s.t += ms / 1000
      const next = s.d.slice()
      for (let i = 0; i < COUNT; i++) {
        const near = s.d[(i + 1) % COUNT] + s.d[(i + COUNT - 1) % COUNT] - 2 * s.d[i]
        s.v[i] = (s.v[i] + (-0.035 * s.d[i] + 0.16 * near) * k) * 0.93 ** k
        next[i] = gsap.utils.clamp(-22, 22, s.d[i] + s.v[i] * k)
      }
      // Jelly keeps its volume: what is pushed in on one side comes out on the other.
      const mean = next.reduce((a, b) => a + b, 0) / COUNT
      s.d = next.map((n) => n - mean)

      const to = aim.current
      const far = Math.hypot(to.x, to.y) || 1
      const ease = 1 - 0.9 ** k
      s.lean[0] += ((to.x / far) * 4 - s.lean[0]) * ease
      s.lean[1] += ((to.y / far) * 4 - s.lean[1]) * ease
      const watch = s.mouse && s.t - s.seen < 1.2 ? s.mouse : [to.x / far, to.y / far]
      s.look[0] += (watch[0] * 9 - s.look[0]) * ease
      s.look[1] += (watch[1] * 7 - s.look[1]) * ease

      const pts = s.d.map((d, i) => {
        const a = (i / COUNT) * TURN
        const r = R + d + Math.sin(s.t * 1.7 + a * 2) * 1.5 + Math.sin(s.t * 1.1 - a * 3) * 0.9
        return [Math.sin(a) * r + s.lean[0], -Math.cos(a) * r + s.lean[1]]
      })
      const d = outline(pts)
      body.current.setAttribute('d', d)
      rim.current.setAttribute('d', d)
      face.current.setAttribute('transform', `translate(${(s.lean[0] + s.look[0]).toFixed(2)} ${(s.lean[1] + s.look[1]).toFixed(2)})`)
    }

    // The mouse, in the jelly's own units, with 0,0 at its middle.
    const spot = (e) => {
      const b = el.getBoundingClientRect()
      return [((e.clientX - b.left) / b.width - 0.5) * 200, ((e.clientY - b.top) / b.height - 0.5) * 200]
    }
    let last = null
    const onMove = (e) => {
      const p = spot(e)
      const far = Math.hypot(...p) || 1
      s.mouse = [p[0] / Math.max(far, 60), p[1] / Math.max(far, 60)]
      s.seen = s.t
      // Brushing past the edge drags it along with the mouse.
      if (last && far < R + 16 && far > 20) {
        const out = ((p[0] - last[0]) * p[0] + (p[1] - last[1]) * p[1]) / far
        bump(s, Math.atan2(p[0], -p[1]), gsap.utils.clamp(-7, 7, out * 0.5))
      }
      last = p
    }

    let on = false
    const io = new IntersectionObserver(([x]) => {
      if (x.isIntersecting === on) return
      on = x.isIntersecting
      if (on) {
        gsap.ticker.add(tick)
        window.addEventListener('pointermove', onMove)
      } else {
        gsap.ticker.remove(tick)
        window.removeEventListener('pointermove', onMove)
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      gsap.ticker.remove(tick)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  // A new service: the jelly bulges towards it.
  useEffect(() => {
    if (sim.current) bump(sim.current, Math.atan2(aim.current.x, -aim.current.y), 11, 0.8)
  }, [form, color])

  // A hop with a splash, for a click here or something done on the service's screen.
  const happy = cheer + joy
  useEffect(() => {
    if (!happy) return
    const show = setTimeout(() => setSmile(true), 0)
    const done = setTimeout(() => setSmile(false), 1100)
    let tl
    if (sim.current) {
      bump(sim.current, 0, -11, 0.9)
      bump(sim.current, Math.PI, -9, 0.9)
      tl = gsap.timeline()
      tl.fromTo(root.current.firstChild, { y: 0 }, { y: -16, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 1 })
      ;[...drops.current.children].forEach((c, i) => {
        const a = (i / 8) * TURN + 0.3
        tl.fromTo(c, { x: Math.sin(a) * 50, y: -Math.cos(a) * 50, scale: 1, opacity: 1 }, { x: Math.sin(a) * 92, y: -Math.cos(a) * 92 + 10, scale: 0.2, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0)
      })
    }
    return () => {
      clearTimeout(show)
      clearTimeout(done)
      tl?.progress(1).kill()
    }
  }, [happy])

  const hat = form === 'hat'
  return (
    <button
      ref={root}
      type="button"
      aria-label="Poke the jelly"
      onClick={(e) => {
        if (sim.current && e.detail) {
          const b = e.currentTarget.getBoundingClientRect()
          bump(sim.current, Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)), -18, 0.6)
        }
        setJoy((n) => n + 1)
      }}
      className={`jelly block cursor-pointer rounded-full ${className}`}
      style={{ '--j': color }}
    >
      <svg viewBox="-100 -100 200 200" className="block w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="jelly-fill" cx="0.36" cy="0.26" r="0.86">
            <stop offset="0" className="jelly-a" /><stop offset="0.42" className="jelly-b" /><stop offset="0.8" className="jelly-c" /><stop offset="1" className="jelly-d" />
          </radialGradient>
          <radialGradient id="jelly-light" cx="0.5" cy="0.5" r="0.5"><stop offset="0" className="jelly-l" stopOpacity="0.95" /><stop offset="1" className="jelly-l" stopOpacity="0" /></radialGradient>
          <radialGradient id="jelly-under"><stop offset="0" className="jelly-d" stopOpacity="0.32" /><stop offset="1" className="jelly-d" stopOpacity="0" /></radialGradient>
          <linearGradient id="jelly-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0.08" /></linearGradient>
        </defs>
        <ellipse cx="0" cy="73" rx="50" ry="11" fill="url(#jelly-under)" />
        <g>
          <path ref={body} d={still} fill="url(#jelly-fill)" />
          {/* Light that has passed through the jelly gathers at the bottom right. */}
          <ellipse cx="20" cy="33" rx="34" ry="21" fill="url(#jelly-light)" transform="rotate(-24 20 33)" />
          {[[-26, 24, 3.4], [-12, 38, 2.2], [32, 6, 2.8], [6, 44, 1.8]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} className="jelly-bubble" style={{ animationDelay: `${i * -1.3}s` }} />)}
          <path ref={rim} d={still} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.2" />
          <path d="M-43 -17 C-39 -38 -22 -49 -2 -48 C6 -47 5 -40 -4 -37 C-20 -33 -29 -25 -34 -13 C-37 -7 -44 -9 -43 -17 Z" fill="url(#jelly-gloss)" />
          <circle cx="29" cy="-38" r="4.6" fill="#fff" fillOpacity="0.85" />
          <g ref={face}>
            <ellipse cx="-24" cy="14" rx="7.5" ry="4.4" className="jelly-cheek" /><ellipse cx="24" cy="14" rx="7.5" ry="4.4" className="jelly-cheek" />
            {smile ? (
              <g fill="none" stroke="#2b1a14" strokeWidth="4" strokeLinecap="round"><path d="M-18 5 q5.5 -8 11 0 M7 5 q5.5 -8 11 0" /><path d="M-7 13 q7 9 14 0" fill="#2b1a14" strokeWidth="3" strokeLinejoin="round" /></g>
            ) : (
              <>
                {[-12.5, 12.5].map((x) => <g key={x} className="jelly-eye"><ellipse cx={x} cy="3" rx="5" ry="6.6" fill="#2b1a14" /><circle cx={x + 1.6} cy="0.4" r="1.9" fill="#fff" /></g>)}
                <path d="M-5 14 q5 5 10 0" fill="none" stroke="#2b1a14" strokeWidth="2.8" strokeLinecap="round" />
              </>
            )}
          </g>
          <g key={form} className="jelly-prop">
            <g className="dv-acc jelly-acc" transform={hat ? 'translate(-30 -103) scale(0.6)' : 'translate(27 -80) scale(0.54)'}>{accessories[form]}</g>
          </g>
        </g>
        <g ref={drops}>{Array.from({ length: 8 }, (_, i) => <circle key={i} r={i % 2 ? 4 : 6} className="jelly-drop" opacity="0" />)}</g>
      </svg>
    </button>
  )
}
