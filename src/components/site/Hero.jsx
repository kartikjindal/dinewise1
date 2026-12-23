'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroScene from './HeroScene'
import { openPlanner } from '@/lib/plan'

export default function Hero() {
  const rootRef = useRef(null)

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
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      data-bg="#ff8a7a"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-5 pb-10 pt-[96px] text-[#3d0f09] lg:pb-6 lg:pt-[104px]"
    >
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-6 xl:px-6">
        <div className="min-w-0">
        <p className="hero-in text-[15px] font-bold sm:text-base">Trusted by 15+ restaurant partners across India</p>
        <h1 className="hero-in mt-[1.6vh] text-[clamp(2.7rem,min(4.7vw,11vh),5.2rem)] font-extrabold leading-[0.96] tracking-[-0.035em] max-lg:text-[clamp(2.7rem,9vw,5rem)]">
          What does your restaurant need today?
        </h1>
        <p className="hero-in mt-[2.4vh] max-w-xl text-base leading-relaxed sm:text-lg">
          One team for your restaurant’s billing, ordering app, AI phone calls, ads and social media, all of it connected.
        </p>

        <div className="hero-in mt-[3.5vh] flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openPlanner()}
            className="group flex min-h-14 items-center gap-3 rounded-full bg-[#2b1a14] py-2 pl-7 pr-2 text-[17px] font-bold text-white transition-transform hover:scale-[1.03] active:scale-95"
          >
            Plan your project
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ff8a7a] text-[#2b1a14] transition-transform duration-300 group-hover:-rotate-45" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </button>
          <a href="#services" className="flex min-h-14 items-center rounded-full bg-white px-7 text-[17px] font-bold text-[#2b1a14] transition-transform hover:scale-[1.03] active:scale-95">
            Try the services
          </a>
        </div>

        <ul className="hero-in mt-[4vh] flex gap-x-5 text-[13px] leading-tight sm:gap-x-12 sm:text-[15px]">
          {[
            ['15+', 'restaurant partners'],
            ['5,000+', 'orders a month'],
            ['1.8×', 'average growth'],
          ].map(([n, label]) => (
            <li key={label} className="flex flex-col gap-1">
              <strong className="font-display text-2xl font-extrabold sm:text-[2rem]">{n}</strong>
              {label}
            </li>
          ))}
        </ul>
        </div>
        <HeroScene />
      </div>
    </section>
  )
}
