'use client'

'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { showCase } from '@/lib/plan'
import { proof } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

/** One real result per client, straight after the hero. Each opens its dashboard. */
export default function Proof() {
  const rootRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.proof-item', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootRef.current, start: 'top 88%' },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={rootRef} data-bg="#ff8a7a" className="relative px-5 pb-12 pt-6 text-[#3d0f09] sm:pb-16 sm:pt-10" aria-labelledby="proof-title">
      <div className="mx-auto w-full max-w-[1360px] xl:px-6">
        <h2 id="proof-title" className="text-xl font-extrabold sm:text-2xl">Results from restaurants we work with</h2>
        <ul className="mt-4 grid gap-2.5 lg:grid-cols-5 lg:gap-3">
          {proof.map(({ id, client, metric, before, after }) => (
            <li key={id} className="proof-item">
              <button
                type="button"
                onClick={() => showCase(id)}
                className="proof-jelly flex w-full items-center justify-between gap-4 rounded-[26px] px-5 py-3.5 text-left lg:h-full lg:flex-col lg:items-start lg:justify-between lg:gap-3 lg:py-5"
              >
                <span className="block">
                  <span className="block font-display text-[17px] font-bold leading-tight">{client}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug">{metric}</span>
                </span>
                <span className="block shrink-0 whitespace-nowrap font-display text-xl font-extrabold lg:text-[1.6rem]">
                  <span className="text-[0.7em] font-bold text-[#7a3a30]">{before} → </span>
                  {after}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
