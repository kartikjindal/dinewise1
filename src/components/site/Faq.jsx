'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import { faqs } from '@/data/site'

function Item({ q, a, open, onToggle, id }) {
  const bodyRef = useRef(null)

  useEffect(() => {
    const el = bodyRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.to(el, {
      height: open ? 'auto' : 0,
      opacity: open ? 1 : 0,
      duration: reduce ? 0 : open ? 0.55 : 0.35,
      ease: open ? 'elastic.out(1, 0.75)' : 'power2.in',
    })
  }, [open])

  return (
    <li className="glass rounded-3xl">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-body`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-bold sm:text-xl"
        >
          {q}
          <span
            className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#4a1f00] text-white transition-transform duration-300"
            style={{ transform: open ? 'rotate(45deg)' : 'none' }}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </h3>
      <div id={`${id}-body`} ref={bodyRef} className="overflow-hidden" style={{ height: 0, opacity: 0 }}>
        <p className="px-6 pb-6 text-[16px] leading-relaxed">{a}</p>
      </div>
    </li>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" data-bg="#ffb57a" className="px-5 py-28 text-[#4a1f00]" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-2">
        <div className="md:sticky md:top-32">
          <h2 id="faq-title" className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
            Fair questions.
          </h2>
          <div className="relative mt-6 flex h-[300px] items-center justify-center">
            <div className="watermark absolute left-0 text-[clamp(6rem,11vw,9rem)]" aria-hidden="true">
              Hmm
            </div>
            <div
              className="relative transition-transform duration-500"
              style={{ transform: `rotate(${open === null ? 0 : open % 2 ? 8 : -8}deg)` }}
            >
              <Dumpling size={210} color="#ff7a1a" form="question" look />
            </div>
          </div>
        </div>
        <ul className="flex flex-col gap-3">
          {faqs.map((f, i) => (
            <Item
              key={f.q}
              id={`faq-${i}`}
              q={f.q}
              a={f.a}
              open={open === i}
              onToggle={() => setOpen((cur) => (cur === i ? null : i))}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
