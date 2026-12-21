'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import { dayBlocks } from '@/data/site'

const bodyColors = ['#ff7a45', '#3fb950', '#2f80ff', '#ffb703', '#8f5cff']

export default function DayTimeline() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.day-block').forEach((block) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: block, start: 'top 75%', end: 'center 50%', scrub: 0.8 },
        })
        tl.from(block.querySelector('.day-time'), { xPercent: block.dataset.side === 'left' ? -30 : 30, opacity: 0 })
          .from(block.querySelector('.day-mascot'), { scale: 0.4, rotate: -20, opacity: 0, ease: 'back.out(2)' }, 0)
          .from(block.querySelectorAll('.day-text > *'), { y: 40, opacity: 0, stagger: 0.1 }, 0.1)
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="day" ref={rootRef} aria-labelledby="day-title">
      <div data-bg={dayBlocks[0].bg} className="px-5 pb-6 pt-28 text-center text-[#5b1a12]">
        <h2 id="day-title" className="mx-auto max-w-3xl text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.02]">
          It changes with your day.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg">
          Say you run a busy café. Here’s how one day with DineVibe could go, with real results from our partners.
        </p>
      </div>

      {dayBlocks.map((b, i) => {
        const left = i % 2 === 0
        return (
          <article
            key={b.time}
            data-bg={b.bg}
            data-side={left ? 'left' : 'right'}
            className="day-block overflow-x-clip px-5 py-20 sm:py-28"
            style={{ color: b.ink }}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={`relative flex h-[300px] items-center justify-center sm:h-[380px] ${left ? '' : 'md:order-2'}`}>
                <div
                  className={`day-time watermark absolute top-0 text-[clamp(5rem,12vw,9.5rem)] text-white/85 ${left ? 'left-0' : 'right-0'}`}
                  aria-hidden="true"
                >
                  {b.time}
                </div>
                <div className="day-mascot relative">
                  <Dumpling size={230} color={bodyColors[i]} form={b.form} />
                </div>
              </div>

              <div className="day-text flex flex-col items-start gap-5">
                <p className="sr-only">{b.time}</p>
                <p className="ask rounded-full px-6 py-3.5 text-lg text-white" style={{ background: b.ink }}>
                  “{b.ask}”
                </p>
                <h3 className="text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold leading-[1.05]">{b.title}</h3>
                <p className="text-lg leading-relaxed">{b.body}</p>
                <p className="text-lg">
                  <strong className="font-display font-extrabold">You get</strong> {b.get}
                </p>
                <p className="glass rounded-2xl px-4 py-3 text-[15px]">
                  <strong>Real result.</strong> {b.proof}
                </p>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
