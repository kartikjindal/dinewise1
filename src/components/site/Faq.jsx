'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import Icon from './Icon'
import { CityShow, CostShow, ResultsShow, StartShow, ToolsShow } from './demos/FaqShow'
import { contact, faqs } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const shows = { results: ResultsShow, cost: CostShow, start: StartShow, city: CityShow, tools: ToolsShow }

/**
 * Questions on the right, the answer on the left with something to try. On phones each
 * answer opens under its question instead.
 */
export default function Faq() {
  const [at, setAt] = useState(0)
  const [ask, setAsk] = useState('')
  const rootRef = useRef(null)
  const active = at ?? 0
  const f = faqs[active]
  const Show = shows[f.id]

  const choose = (i, e) => {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches
    if (!e) {
      setAt(i)
      return
    }
    const closing = !isDesktop && at === i
    setAt(closing ? null : i)
    // On phones the answer above closes, which can carry the tapped question off screen.
    if (!isDesktop && !closing) {
      const el = e.currentTarget
      setTimeout(() => {
        const top = el.getBoundingClientRect().top
        if (top >= 84) return
        if (window.__lenis) window.__lenis.scrollTo(window.scrollY + top - 96, { duration: 0.5 })
        else window.scrollBy(0, top - 96)
      }, 380)
    }
  }

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.faq-grid', start: 'top 78%' } })
      tl.from('.faq-in', { x: 50, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' })
      tl.from('.faq-card', { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' }, 0)
      tl.from('.faq-buddy', { y: 90, opacity: 0, duration: 0.9, ease: 'back.out(1.8)', clearProps: 'transform,opacity' }, 0.4)
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="faq" ref={rootRef} data-bg="#ffd8b5" className="overflow-x-clip px-5 py-14 text-[#2b1a14] sm:py-16" aria-labelledby="faq-title">
      <div className="mx-auto max-w-[1360px] xl:px-6">
        <div className="flex flex-col justify-between gap-x-10 gap-y-4 lg:flex-row lg:items-end">
          <h2 id="faq-title" className="max-w-3xl text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.02]">Questions restaurants ask us.</h2>
          <p className="max-w-sm flex-none text-lg">Choose a question to see the answer, or send us your own.</p>
        </div>

        <div className="faq-grid mt-10 grid gap-6 lg:mt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-16">
          <div className="faq-card relative hidden lg:block">
            <div className="faq-buddy pointer-events-none absolute -top-[84px] left-9"><Dumpling size={112} color="#ff7a1a" form="question" look mood={active % 2 ? 'shrug' : 'idle'} /></div>
            <div className="own-dark relative flex h-[570px] flex-col rounded-[32px] p-7 xl:h-[520px] text-white" aria-live="polite">
              <div key={f.id} className="play-in flex min-h-0 flex-1 flex-col">
                <h3 className="text-[1.7rem] font-extrabold leading-tight">{f.q}</h3>
                <p className="mt-2.5 text-[17px] leading-snug text-white/90">{f.a}</p>
                <div className="mt-5 min-h-0 flex-1"><Show /></div>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-5">
            <ul className="flex flex-col gap-2.5">
              {faqs.map((x, i) => {
                const Inline = shows[x.id]
                const open = i === at
                return (
                  <li key={x.id} className="faq-in">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={(e) => choose(i, e)}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px)').matches && choose(i)}
                      className={`faq-row flex min-h-[62px] w-full items-center gap-4 rounded-[22px] px-5 text-left font-display text-[1.15rem] font-bold leading-tight ${open ? 'own-jelly is-on text-white' : 'bg-white/75'}`}
                    >
                      <span className="flex-1 py-3">{x.q}</span>
                      <span className={`faq-arrow grid h-9 w-9 flex-none place-items-center rounded-full ${open ? 'bg-white/20' : 'bg-[#2b1a14]/8'}`}><Icon name="down" size={19} /></span>
                    </button>
                    <div className={`faq-fold grid lg:hidden ${open ? 'is-open' : ''}`} inert={!open}>
                      <div className="min-h-0 overflow-hidden">
                        <p className="px-2 pt-4 text-[17px] leading-snug">{x.a}</p>
                        <div className="mt-4 grid min-h-[320px] grid-cols-[minmax(0,1fr)] pb-3"><Inline /></div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            <form
              className="faq-in rounded-[26px] bg-white p-4 shadow-[0_14px_34px_rgb(43_26_20/0.1)] sm:p-5"
              onSubmit={(e) => {
                e.preventDefault()
                const q = ask.trim()
                window.open(q ? `${contact.whatsapp}?text=${encodeURIComponent(q)}` : contact.whatsapp, '_blank', 'noopener,noreferrer')
              }}
            >
              <label htmlFor="faq-ask" className="font-display text-[1.15rem] font-extrabold">Something else on your mind?</label>
              <div className="mt-3 flex gap-2.5 max-sm:flex-col lg:max-xl:flex-col">
                <input id="faq-ask" value={ask} onChange={(e) => setAsk(e.target.value)} maxLength={300} placeholder="Type your question" className="h-12 min-w-0 flex-1 rounded-full border-[1.5px] border-[#2b1a14]/25 bg-white px-5 text-[16px] outline-none placeholder:text-[#6b5a50] focus:border-[#c8321f] max-sm:flex-none lg:max-xl:flex-none" />
                <button type="submit" className="nav-cta flex h-12 flex-none items-center justify-center gap-2 rounded-full px-5 font-display text-[16px] font-extrabold text-white">Ask on WhatsApp<Icon name="arrow" size={17} /></button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
