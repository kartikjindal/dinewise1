'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import { services } from '@/data/site'
import { openPlanner } from '@/lib/plan'

const bodyColors = {
  ads: '#ff9f1c',
  social: '#ff5c8a',
  influencers: '#ffb703',
  crm: '#2f80ff',
  platforms: '#3fb950',
  branding: '#8f5cff',
}

export default function Services() {
  const [index, setIndex] = useState(0)
  const rootRef = useRef(null)
  const wordRef = useRef(null)
  const drag = useRef(null)
  const s = services[index]
  const prev = services[(index - 1 + services.length) % services.length]
  const next = services[(index + 1) % services.length]

  const go = (i) => setIndex((i + services.length) % services.length)

  // Cross-fade the watermark word and tint the page to the service colour.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce && wordRef.current) {
      gsap.fromTo(wordRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
    }
    const root = rootRef.current
    root.dataset.bg = s.bg
    const r = root.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.55 && r.bottom > window.innerHeight * 0.55) {
      gsap.to(document.body, { backgroundColor: s.bg, duration: reduce ? 0 : 0.6, overwrite: true })
    }
  }, [s.bg])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-in', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  // Swipe or drag sideways to change service.
  const onPointerDown = (e) => {
    drag.current = e.clientX
  }
  const onPointerUp = (e) => {
    if (drag.current == null) return
    const dx = e.clientX - drag.current
    drag.current = null
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
  }

  return (
    <section
      id="marketing"
      ref={rootRef}
      data-bg={services[0].bg}
      className="relative overflow-hidden px-5 py-28 text-[#3a2600]"
      aria-roledescription="carousel"
      aria-label="Marketing services"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="svc-in text-[15px] font-semibold">Now fill the tables. Swipe Dumpling sideways to meet your marketing team.</p>
        <h2 className="svc-in mt-3 max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.02]">
          One studio instead of six agencies.
        </h2>

        <div
          className="relative mt-6 flex h-[360px] w-full touch-pan-y select-none items-center justify-between sm:h-[420px]"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current = null)}
        >
          <div
            ref={wordRef}
            className="watermark pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(5.5rem,18vw,15rem)]"
            aria-hidden="true"
          >
            {s.word}
          </div>

          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={`Previous service: ${prev.name}`}
            className="relative z-10 grid h-14 w-14 place-items-center rounded-full bg-[#3a2600] text-white transition-transform hover:scale-105 active:scale-95"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>

          <div className="relative flex items-center gap-4 sm:gap-10">
            <button type="button" onClick={() => go(index - 1)} className="hidden opacity-70 transition hover:opacity-100 sm:block" aria-label={`Show ${prev.name}`}>
              <Dumpling size={96} color={bodyColors[prev.id]} form={prev.form} />
            </button>
            <Dumpling size={240} color={bodyColors[s.id]} form={s.form} look label={`Dumpling as your ${s.role}`} className="max-sm:scale-90" />
            <button type="button" onClick={() => go(index + 1)} className="hidden opacity-70 transition hover:opacity-100 sm:block" aria-label={`Show ${next.name}`}>
              <Dumpling size={96} color={bodyColors[next.id]} form={next.form} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={`Next service: ${next.name}`}
            className="relative z-10 grid h-14 w-14 place-items-center rounded-full bg-[#3a2600] text-white transition-transform hover:scale-105 active:scale-95"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <div aria-live="polite" className="flex min-h-[7.5rem] max-w-xl flex-col items-center gap-3">
          {s.badge && (
            <span className="rounded-full bg-[#3a2600] px-4 py-1.5 text-sm font-semibold text-white">{s.badge}</span>
          )}
          <p className="text-lg leading-relaxed sm:text-xl">
            As your <strong>{s.role}</strong>, it {s.text}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Choose a service">
          {services.map((x, i) => (
            <button
              key={x.id}
              type="button"
              
              aria-pressed={i === index}
              onClick={() => go(i)}
              className={`rounded-full px-5 py-3 text-[15px] font-semibold transition-all duration-300 ${
                i === index ? 'bg-[#3a2600] text-white' : 'glass hover:bg-white/80'
              }`}
            >
              {x.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openPlanner(s.id === 'branding' ? 'brand' : 'marketing')}
          className="mt-7 rounded-full bg-white px-7 py-3.5 text-base font-bold transition-transform hover:scale-[1.03] active:scale-95"
        >
          Add to my plan
        </button>
      </div>
    </section>
  )
}
