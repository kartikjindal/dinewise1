'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import { launchSteps } from '@/data/products'
import { openPlanner } from '@/lib/plan'

gsap.registerPlugin(ScrollTrigger)

/** Six steps from first call to launch. Dumpling walks to the one you point at. */
export default function Steps() {
  const [at, setAt] = useState(0)
  const rootRef = useRef(null)
  const s = launchSteps[at]

  // The navbar menu opens a step directly.
  useEffect(() => {
    const onStep = (e) => setAt(e.detail)
    window.addEventListener('dv:step', onStep)
    return () => window.removeEventListener('dv:step', onStep)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.steps-in', {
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

  const last = at === launchSteps.length - 1
  // Centre of each of the six equal columns.
  const left = ((at + 0.5) / launchSteps.length) * 100

  return (
    <section id="steps" ref={rootRef} data-bg="#a9d4ff" className="overflow-x-clip px-5 py-14 text-[#0d2f5b] sm:py-16" aria-labelledby="steps-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="steps-title" className="steps-in max-w-4xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          Six steps from first call to launch.
        </h2>

        <div className="steps-in relative mt-8 pt-[104px] sm:pt-[150px]">
          <div className="absolute top-0 -translate-x-1/2 transition-[left] duration-500 ease-out motion-reduce:transition-none" style={{ left: `${left}%` }} aria-hidden="true">
            <Dumpling size={130} color="#2f80ff" form={s.form} className="max-sm:!h-[84px] max-sm:!w-[84px]" />
          </div>
          <div className="absolute inset-x-[8.33%] top-[126px] h-1.5 rounded-full bg-white/70 sm:top-[175px]" aria-hidden="true">
            <div className="h-full origin-left rounded-full bg-[#0d2f5b] transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${at / (launchSteps.length - 1)})` }} />
          </div>
          <ol className="relative grid grid-cols-6">
            {launchSteps.map((x, i) => (
              <li key={x.name}>
                <button
                  type="button"
                  aria-pressed={i === at}
                  aria-label={`Step ${i + 1}: ${x.name}`}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)}
                  onClick={() => setAt(i)}
                  className="flex w-full flex-col items-center gap-3 pb-2"
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-full font-display text-xl font-extrabold transition-colors sm:h-14 sm:w-14 ${i <= at ? 'bg-[#0d2f5b] text-white' : 'bg-white'}`}>{i + 1}</span>
                  <span className={`hidden text-lg md:block ${i === at ? 'font-bold' : ''}`}>{x.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="steps-in mt-6 rounded-[32px] bg-white p-6 sm:p-9">
          <div key={at} className="demo-in grid min-h-[330px] content-start gap-6 md:min-h-[125px] md:grid-cols-[1.1fr_1fr_1fr] md:gap-10" aria-live="polite">
            <h3 className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1.05]">{s.title}</h3>
            <div>
              <p className="font-display text-xl font-bold">What we do</p>
              <p className="mt-1.5 text-[17px] leading-relaxed">{s.we}</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold">What you do</p>
              <p className="mt-1.5 text-[17px] leading-relaxed">{s.you}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => (last ? openPlanner() : setAt(at + 1))}
            className="mt-4 rounded-full bg-[#0d2f5b] px-7 py-3.5 text-base font-bold text-white transition-transform hover:scale-[1.03] active:scale-95"
          >
            {last ? 'Plan your project' : `Next: ${launchSteps[at + 1].name}`}
          </button>
        </div>
      </div>
    </section>
  )
}
