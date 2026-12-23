'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import Stickers from './Stickers'
import { scrollToTarget } from '@/components/SmoothScrollProvider'

const wishes = ['fully booked', 'trending on Zomato', '5★ rated', 'busy on weekdays', 'full of regulars']

/** Types and deletes the wishes, one after another. */
function useTypewriter(words, enabled) {
  const [text, setText] = useState(words[0])
  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    let n = words[0].length
    let deleting = true
    let timer
    const tick = () => {
      const w = words[i]
      if (deleting) {
        n -= 1
        if (n <= 0) {
          deleting = false
          i = (i + 1) % words.length
        }
      } else {
        n += 1
        if (n >= words[i].length) {
          deleting = true
          setText(words[i])
          timer = setTimeout(tick, 1800)
          return
        }
      }
      setText((deleting ? w : words[i]).slice(0, Math.max(n, 0)))
      timer = setTimeout(tick, deleting ? 35 : 70)
    }
    timer = setTimeout(tick, 2200)
    return () => clearTimeout(timer)
  }, [words, enabled])
  return text
}

export default function Hero() {
  const rootRef = useRef(null)
  const mascotRef = useRef(null)
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [mood, setMood] = useState('idle')
  const placeholder = useTypewriter(wishes, !focused && !value)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-in', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.2,
      })
      // The watermark drifts slower than the page for depth.
      gsap.to('.hero-wm', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, rootRef)

    // Dumpling leans toward the pointer.
    const el = mascotRef.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' })
    const onMove = (e) => {
      xTo((e.clientX / window.innerWidth - 0.5) * 60)
      yTo((e.clientY / window.innerHeight - 0.5) * 30)
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) window.addEventListener('pointermove', onMove)
    return () => {
      ctx.revert()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const wish = value.trim() || placeholder
    window.dispatchEvent(new CustomEvent('dv:wish', { detail: wish }))
    setMood('happy')
    setTimeout(() => setMood('idle'), 1300)
    scrollToTarget('#contact')
  }

  return (
    <section
      id="top"
      ref={rootRef}
      data-bg="#ff8a7a"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-6 pt-[88px] text-[#3d0f09]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="hero-in glass rounded-full px-4 py-1.5 text-sm font-semibold">
          Trusted by 15+ restaurant partners across India
        </span>
        <h1 className="hero-in mt-[2vh] max-w-5xl text-[clamp(2.4rem,min(6.4vw,9vh),5.75rem)] font-extrabold leading-[0.98]">
          What does your restaurant need today?
        </h1>
        <p className="hero-in mt-[2vh] max-w-3xl text-base leading-relaxed sm:text-lg">
          DineVibe becomes whatever your restaurant needs: billing, your own ordering app, AI phone calls, ads and social.
          One team, all of it connected.
        </p>

        <div className="relative flex h-[clamp(150px,24vh,380px)] w-full items-center justify-center sm:h-[clamp(160px,27vh,380px)]">
          <div className="hero-wm watermark absolute text-[clamp(5rem,min(21vw,30vh),18rem)]" aria-hidden="true">
            DineVibe
          </div>
          <Stickers />
          <button
            type="button"
            ref={mascotRef}
            onClick={() => {
              setMood('happy')
              setTimeout(() => setMood('idle'), 1300)
            }}
            className="relative aspect-square h-[clamp(130px,23vh,300px)] cursor-pointer rounded-full"
            aria-label="Say hello to Dumpling, the DineVibe mascot"
          >
            <Dumpling size={260} color="#ff5a4e" look mood={mood} className="!h-full !w-full" />
          </button>
        </div>

        <form
          onSubmit={submit}
          className="hero-in jelly-pill flex w-full max-w-xl flex-wrap items-center gap-2 rounded-[26px] p-2 pl-5 sm:flex-nowrap sm:rounded-full sm:gap-2.5 sm:pl-6"
        >
          <span className="jelly-shine" aria-hidden="true" />
          <span className="jelly-dash" aria-hidden="true" />
          <span className="jelly-glow" aria-hidden="true" />
          <label htmlFor="hero-wish" className="w-full shrink-0 pt-1.5 text-left text-[15px] font-semibold text-white sm:w-auto sm:pt-0 sm:text-base">
            Get my restaurant
          </label>
          <input
            id="hero-wish"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            autoComplete="off"
            className="jelly-input min-w-0 flex-1 bg-transparent text-lg outline-none sm:text-[22px]"
          />
          <button
            type="submit"
            className="jelly-btn shrink-0 rounded-full px-5 py-3 text-[15px] sm:px-6 sm:text-base"
          >
            Show me
          </button>
        </form>

        <ul className="hero-in mt-[3vh] grid w-full max-w-md grid-cols-3 gap-2 text-[13px] leading-tight sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-x-10 sm:text-[15px]">
          {[
            ['15+', 'restaurant partners'],
            ['5,000+', 'orders a month'],
            ['1.8×', 'average growth'],
          ].map(([n, label]) => (
            <li key={label} className="flex flex-col items-center gap-1 sm:flex-row sm:items-baseline sm:gap-2">
              <strong className="font-display text-2xl font-extrabold sm:text-3xl">{n}</strong>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
