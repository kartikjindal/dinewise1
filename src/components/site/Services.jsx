'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import Icon from './Icon'
import { AdsPlay, BrandingPlay, CrmPlay, InfluencersPlay, PlatformsPlay, SocialPlay, WarmPhotos } from './demos/MarketingPlay'
import { services } from '@/data/site'
import { openPlanner } from '@/lib/plan'

gsap.registerPlugin(ScrollTrigger)

const play = {
  ads: { color: '#ff9f1c', Play: AdsPlay, title: 'Drag the circle to reach more guests' },
  social: { color: '#ff5c8a', Play: SocialPlay, title: 'Choose a photo, then tap to like it' },
  influencers: { color: '#f0a500', Play: InfluencersPlay, title: 'Find the creators who fit your guests' },
  crm: { color: '#2f80ff', Play: CrmPlay, title: 'Send a message, then reply to it' },
  platforms: { color: '#3fb950', Play: PlatformsPlay, title: 'Slide to compare the same menu' },
  branding: { color: '#8f5cff', Play: BrandingPlay, title: 'Design your own brand' },
}

/** The six marketing services. Point at one to open it, then try it on the right. */
export default function Services() {
  const [index, setIndex] = useState(0)
  const rootRef = useRef(null)
  const s = services[index]
  const { color, Play, title } = play[s.id]

  // Hovering a service opens it straight away. Touch and keyboard use the click.
  const pickProps = (i) => ({
    'aria-pressed': i === index,
    onPointerEnter: (e) => e.pointerType === 'mouse' && setIndex(i),
    onClick: () => setIndex(i),
  })

  // Tint the page to the service's colour.
  useEffect(() => {
    const root = rootRef.current
    root.dataset.bg = s.bg
    const r = root.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.55 && r.bottom > window.innerHeight * 0.55) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.body.style.setProperty('--page', s.bg)
      gsap.to(document.body, { backgroundColor: s.bg, duration: reduce ? 0 : 0.5, overwrite: true })
    }
  }, [s.bg])

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.svc-grid', start: 'top 78%' } })
      tl.from('.svc-row', { x: -50, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' })
        .from('.svc-stage', { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.1)
        .from('.svc-buddy', { y: 90, opacity: 0, duration: 0.9, ease: 'back.out(1.8)', clearProps: 'transform,opacity' }, 0.5)
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      id="marketing"
      ref={rootRef}
      data-bg={services[0].bg}
      className="overflow-x-clip px-5 py-14 text-[#2b1a14] sm:py-16"
      style={{ '--c': color, '--c-ink': `color-mix(in srgb, ${color}, #1c0a08 62%)`, '--c-soft': `color-mix(in srgb, ${color}, #fff 80%)` }}
      aria-labelledby="svc-title"
    >
      <div className="mx-auto max-w-[1360px] xl:px-6">
        <div className="flex flex-col justify-between gap-x-10 gap-y-4 lg:flex-row lg:items-end">
          <h2 id="svc-title" className="max-w-3xl text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.02]">
            One studio instead of six agencies.
          </h2>
          <p className="max-w-sm flex-none text-lg">Six marketing services from one team. Point at one, then try it yourself.</p>
        </div>

        <div className="svc-grid mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[1fr_1.25fr] lg:gap-14 xl:gap-20">
          {/* Phones and tablets: a row of chips. */}
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:hidden" role="group" aria-label="Choose a marketing service">
            {services.map((x, i) => (
              <button key={x.id} type="button" {...pickProps(i)} className={`flex min-h-11 flex-none items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition-colors ${i === index ? 'bg-[#2b1a14] text-white' : 'bg-white/75'}`}>
                <Icon name={x.id} size={17} />{x.name}
              </button>
            ))}
          </div>

          <div className="flex min-w-0 flex-col">
            {/* Desktop: a list, with a highlight that slides to the service in use. */}
            <div className="relative hidden lg:block" role="group" aria-label="Choose a marketing service">
              <span className="svc-blob absolute inset-x-0 top-0 h-[58px] rounded-[20px]" style={{ transform: `translateY(${index * 58}px)` }} aria-hidden="true" />
              {services.map((x, i) => (
                <button key={x.id} type="button" {...pickProps(i)} className={`svc-row relative flex h-[58px] w-full items-center gap-4 rounded-[20px] px-3 text-left ${i === index ? 'is-on text-white' : ''}`}>
                  <span className={`svc-icon grid h-10 w-10 flex-none place-items-center rounded-xl transition-colors ${i === index ? 'bg-white/20' : 'bg-white/70'}`}><Icon name={x.id} size={20} /></span>
                  <span className="svc-name font-display text-[1.35rem] font-extrabold">{x.name}</span>
                  <span className="svc-go ml-auto mr-2"><Icon name="arrow" size={20} /></span>
                </button>
              ))}
            </div>
            <p key={s.id} aria-live="polite" className="demo-in max-w-xl text-[18px] leading-snug max-lg:min-h-[7rem] lg:mt-6 lg:min-h-[5rem]">{s.text}</p>
            <button type="button" onClick={() => openPlanner(s.id === 'branding' ? 'brand' : 'marketing')} className="nav-cta mt-5 inline-flex min-h-12 items-center gap-2.5 self-start rounded-full px-6 font-display text-[16px] font-extrabold text-white">
              Add to my plan<Icon name="arrow" size={18} />
            </button>
          </div>

          <div className="svc-stage relative min-w-0 max-lg:mt-16">
            <div className="svc-buddy pointer-events-none absolute -top-[84px] right-6 sm:right-9">
              <Dumpling size={112} color={color} form={s.form} look />
            </div>
            <div className="relative isolate flex h-[520px] flex-col rounded-[32px] bg-white p-4 shadow-[0_22px_54px_rgb(43_26_20/0.14)] sm:p-6">
              <WarmPhotos />
              <div className="flex items-baseline justify-between gap-4 pb-4">
                <h3 key={s.id} className="demo-in text-[1.25rem] font-extrabold leading-tight sm:text-[1.4rem]">{title}</h3>
                <span className="flex-none text-[14px] text-[#5c4037]">Sample</span>
              </div>
              <div key={s.id} className="play-in flex min-h-0 flex-1 flex-col gap-3.5"><Play /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
