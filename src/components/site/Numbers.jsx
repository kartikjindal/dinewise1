'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stats } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

function format(n, decimals) {
  return decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-IN')
}

export default function Numbers() {
  const rootRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.from('.num-tile', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 70%' },
      })
      rootRef.current.querySelectorAll('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const decimals = Number(el.dataset.decimals || 0)
        const obj = { v: 0 }
        el.textContent = format(0, decimals)
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => (el.textContent = format(obj.v, decimals)),
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} data-bg="#2b1a14" className="px-5 py-28 text-white" aria-labelledby="numbers-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="numbers-title" className="max-w-2xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          We don’t guess. We measure.
        </h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li
              key={s.label}
              className="num-tile group rounded-[28px] bg-white/[0.07] p-7 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <p className="font-display text-6xl font-extrabold" style={{ color: s.color }}>
                <span data-count={s.value} data-decimals={s.decimals || 0}>
                  {format(s.value, s.decimals)}
                </span>
                {s.suffix}
              </p>
              <p className="mt-3 text-lg font-semibold">{s.label}</p>
              <p className="text-[15px] text-[#d7c9c4]">{s.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
