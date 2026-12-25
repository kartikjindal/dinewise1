'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shop } from './Icons'
import { stats } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const format = (n, decimals) => (decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-IN'))
const range = (n) => Array.from({ length: n }, (_, i) => i)

// A small thing to play with in each tile, in the same order as `stats`.
const toys = [
  <div key="shops" className="grid grid-cols-5 gap-2" aria-hidden="true">
    {range(15).map((i) => (
      <span key={i} className="num-shop grid aspect-square place-items-center rounded-2xl bg-white/45"><svg viewBox="-20 -32 40 36" className="w-[62%]"><Shop color={['#c8321f', '#2f80ff', '#3fb950', '#8f5cff', '#f08a00'][i % 5]} /></svg></span>
    ))}
  </div>,
  <div key="dots">
    <div className="grid grid-cols-[repeat(20,1fr)] gap-0" aria-hidden="true">
      {range(100).map((i) => <span key={i} className="num-dot"><span /></span>)}
    </div>
    <p className="mt-2 text-[15px]">Each dot is 50 orders. Run your mouse through a month.</p>
  </div>,
  <div key="bars" className="num-bars flex h-32 items-end gap-3" aria-hidden="true">
    <span className="flex h-[55.5%] flex-1 items-start justify-center rounded-t-2xl bg-white/50 pt-2 font-bold">Before</span>
    <span className="num-grow flex h-full flex-1 items-start justify-center rounded-t-2xl bg-[#1f4a0d] pt-2 font-bold text-white">After</span>
  </div>,
  <div key="stars" className="flex justify-between gap-1" aria-hidden="true">
    {range(5).map((i) => (
      <svg key={i} viewBox="0 0 100 100" className="num-star min-w-0 flex-1">
        <defs><linearGradient id={`star-${i}`}><stop offset={i < 4 ? 1 : 0.6} stopColor="#0d2f5b" /><stop offset={i < 4 ? 1 : 0.6} stopColor="#fff" stopOpacity="0.6" /></linearGradient></defs>
        <path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z" fill={`url(#star-${i})`} strokeLinejoin="round" />
      </svg>
    ))}
  </div>,
]

export default function Numbers() {
  const rootRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = rootRef.current
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.from('.num-tile', { y: 60, rotate: (i) => (i % 2 ? 4 : -4), opacity: 0, duration: 0.8, stagger: 0.08, ease: 'back.out(1.4)', clearProps: 'transform,opacity', scrollTrigger: { trigger: root, start: 'top 82%' } })
      gsap.from('.num-grow', { scaleY: 0.555, transformOrigin: '50% 100%', duration: 1.4, ease: 'elastic.out(1, 0.5)', scrollTrigger: { trigger: '.num-bars', start: 'top 80%' } })
      root.querySelectorAll('[data-count]').forEach((el) => {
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
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} data-bg="#dbeaff" className="overflow-x-clip px-5 py-10 text-[#0f2f5f] sm:py-14" aria-labelledby="numbers-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="numbers-title" className="max-w-2xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          We don’t guess. We measure.
        </h2>
        <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-[1fr_1.25fr]">
          {stats.map((s, i) => (
            <li key={s.label} className={`num-tile flex flex-col justify-between gap-6 rounded-[36px] p-6 text-[#2b1a14] sm:p-8 ${i === 2 ? 'lg:order-4' : ''}`} style={{ background: s.color }}>
              <div>
                <p className="font-display text-[clamp(3.6rem,8vw,6rem)] font-extrabold leading-none">
                  <span data-count={s.value} data-decimals={s.decimals || 0}>{format(s.value, s.decimals)}</span>
                  {s.suffix}
                </p>
                <p className="mt-2 text-lg"><strong>{s.label}</strong>, {s.sub.toLowerCase().replace('india', 'India')}</p>
              </div>
              {toys[i]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
