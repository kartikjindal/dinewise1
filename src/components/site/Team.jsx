'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'

const steps = [
  { title: 'Tell us the goal in one line.', text: '“Full house on opening weekend at our new outlet.”' },
  { title: 'Ads, social, influencers and delivery apps work on it together.', text: 'Each one does its part, and they share what they learn.' },
  { title: 'You get one report and one person to call.', text: 'No chasing four agencies for four different spreadsheets.' },
]

const team = [
  { form: 'megaphone', color: '#ff9f1c', x: -120, y: -90 },
  { form: 'phone', color: '#ff5c8a', x: 120, y: -90 },
  { form: 'star', color: '#ffb703', x: -120, y: 100 },
  { form: 'bag', color: '#3fb950', x: 120, y: 100 },
]

export default function Team() {
  const rootRef = useRef(null)
  const [step, setStep] = useState(0)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => setStep(Math.min(2, Math.floor(self.progress * 3))),
        },
      })
      tl.to({}, { duration: 0.6 })
        // Split: the big one shrinks, the team pops out.
        .to('.team-lead', { scale: 0.3, opacity: 0, duration: 0.6 }, 'split')
        .fromTo(
          '.team-member',
          { x: 0, y: 0, scale: 0.3, opacity: 0 },
          {
            x: (i) => team[i].x,
            y: (i) => team[i].y,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: 'back.out(1.6)',
          },
          'split'
        )
        .to({}, { duration: 0.8 })
        // Merge back into one, holding the report.
        .to('.team-member', { x: 0, y: 0, scale: 0.3, opacity: 0, duration: 0.7, stagger: 0.04 }, 'merge')
        .to('.team-report', { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.8)' }, 'merge+=0.4')
        .to({}, { duration: 0.6 })
      return () => setPinned(false)
    })
    return () => mm.revert()
  }, [])

  // The wrapper carries the colour: it stretches for the whole pin, the section doesn't.
  return (
    <div data-bg="#dbeaff">
      <section
        ref={rootRef}
        className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 text-[#0d2f5b]"
        aria-labelledby="team-title"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-8">
            <h2 id="team-title" className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
              Opening a new outlet? We bring the whole team.
            </h2>
            <ol className="flex flex-col gap-6">
              {steps.map((s, i) => {
                const on = !pinned || i === step
                return (
                  <li key={s.title} className="flex gap-4 transition-opacity duration-500" style={{ opacity: on ? 1 : 0.4 }}>
                    <span
                      className="mt-2 h-3.5 w-3.5 flex-none rounded-full transition-colors duration-500"
                      style={{ background: on ? '#1f6feb' : '#8aa4c8' }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-2xl font-bold leading-tight">{s.title}</p>
                      <p className="mt-1 text-[17px]">{s.text}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="flex flex-col items-center gap-6" aria-hidden="true">
            <p className="ask self-end rounded-full bg-[#0d2f5b] px-5 py-3 text-[17px] text-white md:mr-8">
              “Fill my new outlet by Saturday.”
            </p>
            <div className="relative flex h-[400px] w-full items-center justify-center">
            <div className="team-lead absolute" style={pinned ? undefined : { display: 'none' }}>
              <Dumpling size={210} color="#2f80ff" />
            </div>
            {team.map((m) => (
              <div key={m.form} className="team-member absolute" style={pinned ? { opacity: 0 } : { transform: `translate(${m.x * 0.8}px, ${m.y * 0.8}px)` }}>
                <Dumpling size={pinned ? 120 : 96} color={m.color} form={m.form} />
              </div>
            ))}
            <div className="team-report absolute" style={pinned ? { opacity: 0, transform: 'scale(0.3)' } : { display: 'none' }}>
              <Dumpling size={210} color="#2f80ff" form="report" />
            </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
