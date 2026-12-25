'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'

const promises = [
  { title: 'We ask first.', text: 'Anything that spends your money or speaks to your guests waits for your yes.' },
  { title: 'We show the numbers.', text: 'Clear reports in plain words: what we did, and what came back.' },
  { title: 'We own the result.', text: 'If something underperforms, we say so and fix it.' },
]

const confettiColors = ['#ff8a7a', '#ffd166', '#c6efa8', '#a9d4ff', '#fff']

export default function Owner() {
  const rootRef = useRef(null)
  const burstRef = useRef(null)
  const [mood, setMood] = useState('idle')
  const [answer, setAnswer] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.own-card', {
        y: 48,
        rotate: -4,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootRef.current, start: 'top 82%' },
      })
      gsap.from('.own-item', {
        x: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootRef.current, start: 'top 78%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const react = (yes) => {
    setAnswer(yes ? 'yes' : 'no')
    setMood(yes ? 'happy' : 'shrug')
    setTimeout(() => setMood('idle'), 1300)
    if (!yes || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = burstRef.current
    for (let i = 0; i < 26; i++) {
      const dot = document.createElement('span')
      dot.className = 'absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-sm'
      dot.style.background = confettiColors[i % confettiColors.length]
      box.appendChild(dot)
      gsap.to(dot, {
        x: gsap.utils.random(-180, 180),
        y: gsap.utils.random(-200, 40),
        rotate: gsap.utils.random(-360, 360),
        opacity: 0,
        duration: gsap.utils.random(0.8, 1.4),
        ease: 'power2.out',
        onComplete: () => dot.remove(),
      })
    }
  }

  return (
    <section
      ref={rootRef}
      data-bg="#c9b3ff"
      className="overflow-x-clip px-5 py-14 text-[#33155b] sm:py-16"
      aria-labelledby="owner-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative flex flex-col items-center gap-6 md:min-h-[500px] md:justify-end">
          <div className="own-card glass z-10 flex w-full max-w-[340px] flex-col gap-3 rounded-[28px] p-5 text-center shadow-[0_24px_48px_rgb(51_21_91/0.18)] md:absolute md:left-0 md:top-0 md:gap-4 md:p-6">
            <p className="font-display text-lg font-bold leading-snug">
              Your weekend offer is ready for your WhatsApp regulars. Send it?
            </p>
            <div className="flex justify-center gap-2.5">
              <button
                type="button"
                onClick={() => react(true)}
                className="rounded-full bg-[#33155b] px-5 py-3 text-[15px] font-semibold text-white transition-transform hover:scale-105 active:scale-95"
              >
                Yes, send it
              </button>
              <button
                type="button"
                onClick={() => react(false)}
                className="rounded-full bg-[#33155b]/10 px-5 py-3 text-[15px] font-semibold transition-colors hover:bg-[#33155b]/20"
              >
                Not yet
              </button>
            </div>
            <p aria-live="polite" className="min-h-[1.5em] text-sm">
              {answer === 'yes' && 'Sent. You’ll see the results in your report.'}
              {answer === 'no' && 'No problem. It waits until you say so.'}
            </p>
          </div>
          <div className="relative">
            <div ref={burstRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
            <Dumpling size={250} color="#8f5cff" form="phone" mood={mood} />
          </div>
        </div>

        <div className="flex flex-col gap-7">
          <h2 id="owner-title" className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
            You stay the owner.
          </h2>
          {promises.map((p) => (
            <div key={p.title} className="own-item flex gap-4">
              <span className="mt-2.5 h-3 w-3 flex-none rounded-full bg-[#6b3fd1]" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-bold">{p.title}</p>
                <p className="mt-1 text-[17px]">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
