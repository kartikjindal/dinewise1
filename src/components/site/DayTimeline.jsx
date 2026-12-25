'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import { dayBlocks } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const bodyColors = ['#ff7a45', '#3fb950', '#2f80ff', '#ffb703', '#8f5cff']
const last = dayBlocks.length - 1

// The sun's path: a half circle, from 0 (morning) to `last` (night).
const sunAt = (v) => {
  const a = Math.PI * (1 - v / last)
  return [200 + Math.cos(a) * 170, 205 - Math.sin(a) * 170]
}

/** One day with DineVibe. Drag the sun, or point at a time. */
export default function DayTimeline() {
  const rootRef = useRef(null)
  const svgRef = useRef(null)
  const [value, setValue] = useState(0)
  const [held, setHeld] = useState(false)
  const index = Math.round(value)
  const b = dayBlocks[index]
  const [sx, sy] = sunAt(value)
  const night = index === last

  // Tint the page to the time of day.
  useEffect(() => {
    const root = rootRef.current
    root.dataset.bg = b.bg
    const r = root.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.55 && r.bottom > window.innerHeight * 0.55) {
      document.body.style.setProperty('--page', b.bg)
      gsap.to(document.body, { backgroundColor: b.bg, duration: 0.5, overwrite: true })
    }
    return () => {
      // handled below
    }
  }, [b.bg])

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.day-in', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootRef.current, start: 'top 82%' },
      })
    })
    return () => mm.revert()
  }, [])

  const follow = (e) => {
    const r = svgRef.current.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 400 - 200
    const y = 205 - ((e.clientY - r.top) / r.height) * 240
    const a = Math.atan2(Math.max(y, 0), x)
    setValue(gsap.utils.clamp(0, last, (1 - a / Math.PI) * last))
  }
  const release = () => {
    setHeld(false)
    setValue((v) => Math.round(v))
  }

  return (
    <section id="day" ref={rootRef} data-bg={dayBlocks[0].bg} className="overflow-x-clip px-5 py-10 transition-colors duration-500 sm:py-14" style={{ color: b.ink }} aria-labelledby="day-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="day-title" className="day-in max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          It changes with your day.
        </h2>
        <p className="day-in mt-4 max-w-xl text-lg">Say you run a busy café. Drag the sun to see who DineVibe becomes next.</p>

        <div className="day-in mt-8 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <div className="relative">
              <svg ref={svgRef} viewBox="0 0 400 240" className="block w-full overflow-visible" aria-hidden="true">
                <path d="M30 205 A170 170 0 0 1 370 205 Z" fill="#fff" opacity="0.35" />
                <path d="M30 205 A170 170 0 0 1 370 205" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" />
                <path d="M0 206 H400" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                {dayBlocks.map((x, i) => {
                  const [cx, cy] = sunAt(i)
                  return <circle key={x.time} cx={cx.toFixed(2)} cy={cy.toFixed(2)} r="5" fill="currentColor" opacity="0.5" />
                })}
                <g
                  className={`touch-none ${held ? 'cursor-grabbing' : 'cursor-grab transition-transform duration-500 ease-out'}`}
                  style={{ transform: `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px)` }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId)
                    setHeld(true)
                  }}
                  onPointerMove={(e) => held && follow(e)}
                  onPointerUp={release}
                  onPointerCancel={release}
                >
                  <circle r="34" fill="transparent" />
                  <circle r="28" fill={night ? '#5b3aa8' : '#ff9f1c'} opacity="0.3" className="day-halo" />
                  <circle r="20" fill={night ? '#f7f0ff' : '#ff9f1c'} className="transition-colors duration-500" />
                  {night && <circle cx="8" cy="-6" r="16" fill="#8f6bd8" />}
                </g>
              </svg>
              <div className="pointer-events-none absolute bottom-[12%] left-1/2 w-[38%] -translate-x-1/2">
                <Dumpling size={200} color={bodyColors[index]} form={b.form} look className="!aspect-square !h-auto !w-full" />
              </div>
            </div>

            <div className="mt-2 grid grid-cols-5 gap-1.5" role="group" aria-label="Time of day">
              {dayBlocks.map((x, i) => (
                <button
                  key={x.time}
                  type="button"
                  aria-pressed={i === index}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && !held && setValue(i)}
                  onClick={() => setValue(i)}
                  className={`min-h-12 rounded-full font-display text-[15px] font-extrabold transition-colors sm:text-xl ${i === index ? 'text-white' : 'bg-white/50 hover:bg-white'}`}
                  style={i === index ? { background: b.ink } : undefined}
                >
                  {x.time}
                </button>
              ))}
            </div>
          </div>

          <div key={index} className="demo-in flex flex-col items-start gap-4 lg:min-h-[380px]" aria-live="polite">
            <p className="ask max-w-[90%] rounded-[28px] px-6 py-3.5 text-lg text-white" style={{ background: b.ink }}>“{b.ask}”</p>
            <h3 className="text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold leading-[1.05]">{b.title}</h3>
            <p className="text-lg leading-relaxed">{b.body}</p>
            <p className="text-lg"><strong className="font-display font-extrabold">You get</strong> {b.get}</p>
            <p className="rounded-2xl bg-white/70 px-4 py-3 text-[15px]"><strong>Real result.</strong> {b.proof}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
