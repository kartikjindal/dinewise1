'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import { reviews } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const looks = [
  { bg: '#ffd9cf', body: '#ff5a4e', form: 'heart' },
  { bg: '#ffe08a', body: '#ff9f1c', form: 'star' },
  { bg: '#cdeeb4', body: '#3fb950', form: 'bag' },
  { bg: '#bcdcff', body: '#2f80ff', form: 'megaphone' },
  { bg: '#e0d0ff', body: '#8f5cff', form: 'chat' },
]
const tilt = [0, 4, -4, 7, -6]
const n = reviews.length

/** Reviews as a deck: flick the top card away, or point at a café's name. */
export default function Reviews() {
  const [top, setTop] = useState(0)
  const [drag, setDrag] = useState(null) // { x, y } while held
  const [leaving, setLeaving] = useState(0) // -1 or 1 while a card flies off
  const rootRef = useRef(null)
  const start = useRef(null)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.rev-in', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootRef.current, start: 'top 82%' },
      })
    })
    return () => mm.revert()
  }, [])

  const select = (i) => {
    clearTimeout(timer.current)
    setLeaving(0)
    setDrag(null)
    setTop(i)
  }
  const flick = (dir) => {
    if (leaving) return
    setDrag(null)
    setLeaving(dir)
    timer.current = setTimeout(() => {
      setLeaving(0)
      setTop((t) => (t + 1) % n)
    }, 260)
  }

  const onDown = (e) => {
    if (leaving) return
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = [e.clientX, e.clientY]
    setDrag({ x: 0, y: 0 })
  }
  const onMove = (e) => {
    if (start.current) setDrag({ x: e.clientX - start.current[0], y: e.clientY - start.current[1] })
  }
  const onUp = () => {
    if (!start.current) return
    start.current = null
    if (drag && Math.abs(drag.x) > 90) flick(drag.x > 0 ? 1 : -1)
    else setDrag(null)
  }

  const place = (i) => {
    const depth = (i - top + n) % n
    if (depth === 0 && leaving) return `translate(${leaving * 130}%, -6%) rotate(${leaving * 24}deg)`
    if (depth === 0 && drag) return `translate(${drag.x}px, ${drag.y * 0.4}px) rotate(${drag.x / 18}deg)`
    return `translateY(${depth * 9}px) rotate(${tilt[depth]}deg) scale(${1 - depth * 0.025})`
  }

  return (
    <section ref={rootRef} data-bg="#fff4e0" className="overflow-x-clip px-5 py-14 text-[#2b1a14] sm:py-16" aria-labelledby="reviews-title">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="rev-in">
          <h2 id="reviews-title" className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
            Don’t take our word for it.
          </h2>
          <p className="mt-4 max-w-md text-lg">Real Google reviews from the restaurants we work with. Pick a café, or flick the cards away.</p>
          <ul className="mt-7 flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-0">
            {reviews.map((r, i) => (
              <li key={r.name}>
                <button
                  type="button"
                  aria-pressed={i === top}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && select(i)}
                  onClick={() => select(i)}
                  className={`min-h-11 rounded-full px-4 font-display text-base font-bold transition-all duration-300 lg:px-0 lg:text-[1.7rem] lg:leading-tight ${
                    i === top ? 'bg-[#2b1a14] text-white lg:translate-x-4 lg:bg-transparent lg:text-[#c8321f]' : 'bg-white lg:bg-transparent lg:hover:translate-x-2'
                  }`}
                >
                  {r.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rev-in">
          <ul className="relative mx-auto h-[430px] w-full max-w-[520px] select-none sm:h-[400px]">
            {reviews.map((r, i) => {
              const depth = (i - top + n) % n
              const isTop = depth === 0
              const look = looks[i % looks.length]
              return (
                <li
                  key={r.name}
                  aria-hidden={!isTop}
                  onPointerDown={isTop ? onDown : undefined}
                  onPointerMove={isTop ? onMove : undefined}
                  onPointerUp={isTop ? onUp : undefined}
                  onPointerCancel={isTop ? onUp : undefined}
                  className={`absolute inset-0 flex touch-pan-y flex-col rounded-[36px] p-6 sm:p-8 ${isTop ? 'cursor-grab shadow-[0_24px_50px_rgb(43_26_20/0.16)] active:cursor-grabbing' : ''}`}
                  style={{
                    background: look.bg,
                    zIndex: n - depth,
                    transform: place(i),
                    transition: isTop && drag ? 'none' : 'transform 0.45s cubic-bezier(0.34, 1.3, 0.64, 1)',
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-2xl tracking-wide text-[#b34700]" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                    <Dumpling size={78} color={look.body} form={look.form} />
                  </div>
                  <blockquote className="mt-3 font-display text-[1.15rem] font-bold leading-snug sm:text-[1.4rem]">“{r.quote}”</blockquote>
                  <p className="mt-auto pt-4 text-[15px]"><strong>{r.name}</strong> on Google, {r.when}</p>
                </li>
              )
            })}
          </ul>
          <div className="mt-14 flex items-center justify-center gap-4">
            <button type="button" onClick={() => select((top - 1 + n) % n)} aria-label="Previous review" className="grid h-12 w-12 place-items-center rounded-full bg-[#2b1a14] text-xl text-white transition-transform hover:scale-110 active:scale-90">←</button>
            <p className="w-14 text-center font-semibold" aria-live="polite">{top + 1} of {n}</p>
            <button type="button" onClick={() => flick(1)} aria-label="Next review" className="grid h-12 w-12 place-items-center rounded-full bg-[#2b1a14] text-xl text-white transition-transform hover:scale-110 active:scale-90">→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
