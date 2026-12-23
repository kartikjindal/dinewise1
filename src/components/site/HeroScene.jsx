'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import { AppArt, CallsArt, DeviceDefs, KitchenArt, PosArt, ReportsArt, RidersArt, SiteArt } from './HeroDevices'
import { scrollToTarget } from '@/components/SmoothScrollProvider'
import { showService } from '@/lib/plan'

const HUB = [380, 348]
const SIDE = 436
const TOP = HUB[1] - SIDE / 2
const iso = (u, v) => [+(HUB[0] + (u - v) * 0.866).toFixed(1), +(HUB[1] + (u + v) * 0.5).toFixed(1)]

// Square outlines on the platform's grid lines, from Dumpling's base to the edge.
// They light up one after another, so the glow spreads outwards.
const rings = [3, 4, 5, 6, 7, 8, 9, 9.95].map((cells) => cells * (SIDE / 20))

// `at` is where a device stands. Its cable runs along the platform's grid, first one
// way and then the other, to the spot on the platform nearest to it.
const items = [
  { id: 'reports', name: 'Reports', at: [380, 158], hover: 'Clear sales reports, every day.', Art: ReportsArt },
  { id: 'site', name: 'Website', at: [168, 218], hover: 'A website that takes direct orders.', Art: SiteArt },
  { id: 'app', name: 'Ordering app', at: [604, 260], hover: 'Direct orders through your own app.', Art: AppArt },
  { id: 'pos', name: 'Billing', at: [115, 424], hover: 'Faster billing for every table.', Art: PosArt },
  { id: 'riders', name: 'Riders', at: [666, 465], hover: 'Live tracking for every delivery.', Art: RidersArt },
  { id: 'kitchen', name: 'Kitchen', at: [280, 588], hover: 'All orders in one kitchen queue.', Art: KitchenArt },
  { id: 'calls', name: 'AI calls', at: [507, 578], hover: 'Every phone order answered.', Art: CallsArt },
].map((x) => {
  const p = (x.at[0] - HUB[0]) / 0.866
  const q = (x.at[1] - 30 - HUB[1]) / 0.5
  const clamp = (n) => Math.max(-SIDE / 2 + 28, Math.min(SIDE / 2 - 28, n))
  const u = clamp((q + p) / 2)
  const v = clamp((q - p) / 2)
  return { ...x, wire: [HUB, iso(u, 0), iso(u, v)] }
})
const byId = Object.fromEntries(items.map((x) => [x.id, x]))

// Two orders, told one stop at a time.
const story = [
  ['app', 'A guest orders in your app.'],
  ['kitchen', 'The kitchen sees it straight away.'],
  ['riders', 'A rider takes it to the door.'],
  ['reports', 'And it’s in today’s sales.'],
  ['calls', 'The phone rings. AI takes the order.'],
  ['kitchen', 'It goes straight to the kitchen.'],
  ['pos', 'The bill is ready at the counter.'],
  ['reports', 'The sale is added to your report.'],
]

/** The restaurant's connected tools on one table, with Dumpling running it. */
export default function HeroScene() {
  const rootRef = useRef(null)
  const parcelRef = useRef(null)
  const lastRef = useRef('app')
  const [step, setStep] = useState(0)
  const [hover, setHover] = useState(null)
  const active = hover || story[step][0]

  useEffect(() => {
    if (hover || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setStep((s) => (s + 1) % story.length), 2400)
    return () => clearInterval(id)
  }, [hover])

  // The order travels from the last stop, through Dumpling, to the next one.
  useEffect(() => {
    const from = byId[lastRef.current].wire
    const to = byId[active].wire
    lastRef.current = active
    if (from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tl = gsap.timeline()
    tl.set(parcelRef.current, { x: from[2][0], y: from[2][1], opacity: 1 })
    const stops = [from[1], from[0], to[1], to[2]]
    stops.forEach(([x, y]) => tl.to(parcelRef.current, { x, y, duration: 0.24, ease: 'none' }))
    tl.to(parcelRef.current, { opacity: 0, duration: 0.25 })
    return () => tl.kill()
  }, [active])

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.sc-table', { y: 120, opacity: 0, duration: 0.9, ease: 'power3.out' })
      gsap.from('.sc-drop', { y: 50, opacity: 0, duration: 0.8, stagger: 0.07, delay: 0.3, ease: 'power3.out' })
      const near = gsap.utils.toArray('.sc-near')
      const xs = near.map((el, i) => [gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }), i ? 10 : 7])
      const onMove = (e) => xs.forEach(([to, k]) => to((e.clientX / window.innerWidth - 0.5) * 2 * k))
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    })
    return () => mm.revert()
  }, [])

  const open = (id) => {
    showService(id)
    scrollToTarget('#services')
  }

  return (
    <div ref={rootRef} className="mx-auto w-full lg:w-[94%] 2xl:w-full" style={{ maxWidth: 'max(320px, calc((100svh - 205px) * 1.267))' }}>
      <div className="relative" style={{ aspectRatio: '760 / 600' }} onPointerLeave={() => setHover(null)}>
        <svg viewBox="0 22 760 600" className="absolute inset-0 h-full w-full overflow-visible" role="group" aria-label="DineVibe services. Choose one to try it.">
          <defs>
            <DeviceDefs />
            <pattern id="sc-grid" width="21.8" height="21.8" patternUnits="userSpaceOnUse"><path d="M21.8 0 H0 V21.8" fill="none" stroke="#fff" strokeOpacity="0.07" /></pattern>
            <radialGradient id="sc-floor"><stop offset="0" stopColor="#7a2a1c" /><stop offset="0.55" stopColor="#3a1a13" /><stop offset="1" stopColor="#24120e" /></radialGradient>
            <radialGradient id="sc-core"><stop offset="0.3" stopColor="#ff7d6a" stopOpacity="0.85" /><stop offset="1" stopColor="#ff7d6a" stopOpacity="0" /></radialGradient>
            <linearGradient id="sc-hub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb3a6" /><stop offset="1" stopColor="#d2402c" /></linearGradient>
            <filter id="sc-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
          </defs>
          <g className="sc-table">
            <ellipse cx="380" cy="420" rx="350" ry="170" fill="#7c1f12" opacity="0.35" filter="url(#sc-blur)" />
            {[24, 20, 16, 12, 8, 4].map((d) => <rect key={d} width={SIDE} height={SIDE} rx="46" fill={d > 4 ? '#120907' : '#6b3a2e'} transform={`matrix(.866 .5 -.866 .5 380 ${TOP + d})`} />)}
            <g transform={`matrix(.866 .5 -.866 .5 380 ${TOP})`}>
              <rect width={SIDE} height={SIDE} rx="46" fill="url(#sc-floor)" />
              <rect width={SIDE} height={SIDE} rx="46" fill="url(#sc-grid)" />
              <rect x="1" y="1" width={SIDE - 2} height={SIDE - 2} rx="45" fill="none" stroke="#ff9d8d" strokeOpacity="0.45" strokeWidth="2" />
              <circle className="sc-core" cx={SIDE / 2} cy={SIDE / 2} r="120" fill="url(#sc-core)" />
              {rings.map((r, i) => {
                const box = { x: SIDE / 2 - r, y: SIDE / 2 - r, width: r * 2, height: r * 2, rx: (r / (SIDE / 2)) * 46 }
                return (
                  <g key={r} className="sc-ring" style={{ animationDelay: `${i * 0.2}s` }} fill="none">
                    <rect {...box} stroke="#ff6a55" strokeOpacity="0.22" strokeWidth="13" />
                    <rect {...box} stroke="#ff7d6a" strokeOpacity="0.45" strokeWidth="6" />
                    <rect {...box} stroke="#ffe3dd" strokeWidth="2" />
                  </g>
                )
              })}
            </g>
            {items.map(({ id, wire }) => {
              const d = `M${wire.map((p) => p.join(' ')).join(' L')}`
              return (
                <g key={id} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d={d} stroke="#ff9d8d" strokeOpacity="0.35" strokeWidth="2" />
                  {id === active && <path className="sc-flow" d={d} stroke="#ffc9bf" strokeWidth="3.5" strokeDasharray="8 10" />}
                  <circle cx={wire[2][0]} cy={wire[2][1]} r="4" fill={id === active ? '#fff' : '#ff9d8d'} />
                </g>
              )
            })}
          </g>
          <g ref={parcelRef} opacity="0" aria-hidden="true">
            <circle r="13" fill="#ff8a7a" opacity="0.45" /><circle r="6" fill="#fff" />
          </g>
          {/* Hub */}
          <g className="sc-table" aria-hidden="true">
            {[0, 4, 8, 12, 16].map((d) => <rect key={d} width="104" height="104" rx="24" fill="#8f2a1c" transform={`matrix(.866 .5 -.866 .5 380 ${HUB[1] - 52 - d})`} />)}
            <rect width="104" height="104" rx="24" fill="url(#sc-hub)" transform={`matrix(.866 .5 -.866 .5 380 ${HUB[1] - 70})`} />
            <ellipse cx="380" cy={HUB[1] - 14} rx="38" ry="15" fill="#5b1a12" opacity="0.45" />
          </g>
          <g className="sc-near">
            {items.map(({ id, name, at, Art }) => (
              <g key={id} transform={`translate(${at})`}>
                <g className="sc-drop">
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Try ${name}`}
                    className={`sc-item ${id === active ? 'is-on' : ''}`}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(id)}
                    onFocus={() => setHover(id)}
                    onBlur={() => setHover(null)}
                    onClick={() => open(id)}
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter' && e.key !== ' ') return
                      e.preventDefault()
                      open(id)
                    }}
                  >
                    <g style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}><Art /></g>
                    <g className="hidden sm:inline">
                      <rect x={-(name.length * 4.3 + 12)} y="7" width={name.length * 8.6 + 24} height="25" rx="12.5" fill={id === active ? '#c8321f' : '#fff'} />
                      <text y="24.5" fontSize="15" fontWeight="700" textAnchor="middle" fill={id === active ? '#fff' : '#2b1a14'}>{name}</text>
                    </g>
                  </g>
                </g>
              </g>
            ))}
          </g>
        </svg>
        <div className="sc-near pointer-events-none absolute left-[43.9%] top-[39%] w-[12.2%]">
          <Dumpling size={150} color="#ff5a4e" look className="!aspect-square !h-auto !w-full" />
        </div>
      </div>
      <p key={active + step} className="demo-in mx-auto mt-2 w-fit rounded-full bg-white px-5 py-2.5 text-center text-[15px] font-bold sm:text-base">
        {hover ? byId[hover].hover : story[step][1]}
      </p>
    </div>
  )
}
