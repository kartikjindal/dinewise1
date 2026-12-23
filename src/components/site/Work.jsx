'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { caseStudies } from '@/data/caseStudies'
import DashboardPanel from '@/components/dashboard/DashboardPanel'

const summaries = {
  paperandpie: 'Orders 1,250 → 2,850 a month. Monthly revenue ₹1.5L → ₹4.2L.',
  tart: 'Pre-orders 45 → 280 a week. Footfall 320 → 950 a week.',
  vanamo: 'Zomato and Swiggy orders 450 → 1,150. Repeat customers 24% → 48%.',
  bigbean: 'Google local visits 850 → 2,400. Zomato click-through 4.2% → 8.6%.',
  illusion: 'WhatsApp opt-ins 45 → 320. Weekend turnout 120 → 450.',
}

export default function Work() {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const dialogRef = useRef(null)
  const [open, setOpen] = useState(null)
  const [mounted, setMounted] = useState(false)

  // The dialog lives on <body>: the pinned section gets moved around by ScrollTrigger,
  // which would knock a modal dialog out of the top layer.
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current
      // Slide until the last card sits as far from the right edge as the first card
      // starts from the left edge.
      const distance = () => {
        const inset = parseFloat(getComputedStyle(track.parentElement).paddingLeft) || 20
        return Math.max(0, track.scrollWidth + inset * 2 - track.parentElement.clientWidth)
      }
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [])

  const show = (study) => {
    setOpen(study)
    dialogRef.current?.showModal()
    window.__lenis?.stop()
  }
  // The navbar menu opens a dashboard directly.
  useEffect(() => {
    const onCase = (e) => show(caseStudies.find((c) => c.id === e.detail))
    window.addEventListener('dv:case', onCase)
    return () => window.removeEventListener('dv:case', onCase)
  }, [])
  const close = () => {
    dialogRef.current?.close()
  }

  // The wrapper carries the id and colour: it stretches for the whole pin, the section doesn't.
  return (
    <div id="work" data-bg="#ffe1ec">
      <section
        ref={rootRef}
        className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-10 pt-24 text-[#5b0f2e]"
        aria-labelledby="work-title"
      >
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="work-title" className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
              Results our clients can measure.
            </h2>
            <p className="max-w-sm text-[17px]">Outcomes from six-month campaigns. Open a card to see the full growth dashboard.</p>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto px-5 pb-4 lg:overflow-visible lg:pl-[max(1.25rem,calc((100vw-72rem)/2))]">
          <ul ref={trackRef} className="flex w-max gap-6">
            {caseStudies.map((c) => (
              <li key={c.id} className="w-[min(82vw,390px)]">
                <button
                  type="button"
                  onClick={() => show(c)}
                  className="group flex h-full w-full flex-col gap-4 rounded-[32px] bg-white p-4 text-left shadow-[0_20px_50px_rgb(91_15_46/0.08)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-0.6deg]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#f6d5df]">
                    <Image
                      src={c.image}
                      alt={`${c.restaurant}, ${c.category}`}
                      fill
                      sizes="390px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2">
                    <h3 className="text-[26px] font-extrabold leading-tight">{c.restaurant}</h3>
                    <p className="text-sm text-[#8a3a5a]">
                      {c.category} · {c.services.join(', ')}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#2b1a14]">{summaries[c.id]}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 px-2">
                    {c.quickMetrics.map((m) => (
                      <li key={m.label} className="rounded-full bg-[#ffe1ec] px-3.5 py-1.5 text-[13px] font-semibold">
                        {m.label} {m.value}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto px-2 pb-2 text-sm font-bold">Open dashboard →</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {mounted &&
          createPortal(
        <dialog
          ref={dialogRef}
          onClose={() => {
            setOpen(null)
            window.__lenis?.start()
          }}
          onClick={(e) => e.target === dialogRef.current && close()}
          className="m-auto w-[min(96vw,1100px)] max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-0 backdrop:bg-black/40 backdrop:backdrop-blur-sm"
          aria-label={open ? `Growth dashboard for ${open.restaurant}` : 'Growth dashboard'}
        >
          {open && (
            <div className="relative">
              <button
                type="button"
                onClick={close}
                aria-label="Close dashboard"
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-gray-100 hover:bg-gray-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
              <DashboardPanel isOpen data={open} />
            </div>
          )}
        </dialog>,
            document.body
          )}
      </section>
    </div>
  )
}
