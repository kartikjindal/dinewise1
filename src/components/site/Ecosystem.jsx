'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import Icon from './Icon'
import { AppDemo, CallsDemo, KitchenDemo, PosDemo, RidersDemo } from './demos/OrderDemos'
import { LoyaltyDemo, MarketingDemo, ReportsDemo, SignageDemo, SiteDemo } from './demos/BrandDemos'
import { products } from '@/data/products'
import { openPlanner } from '@/lib/plan'
import { scrollToTarget } from '@/components/SmoothScrollProvider'

gsap.registerPlugin(ScrollTrigger)

const demos = {
  pos: PosDemo, kitchen: KitchenDemo, app: AppDemo, site: SiteDemo, calls: CallsDemo,
  riders: RidersDemo, signage: SignageDemo, loyalty: LoyaltyDemo, reports: ReportsDemo, marketing: MarketingDemo,
}

// Where each service sits: on a true circle, in units of 1% of the ring's width. The angles
// are close to even, with the top and bottom pairs set slightly wider so their pills clear.
const TALL = 78
const MID = TALL / 2
const RADIUS = 38
const angles = [23, 57, 90, 123, 157, 203, 237, 270, 303, 337]
const spots = Object.fromEntries(
  products.map((p, i) => {
    const t = (angles[i] * Math.PI) / 180
    return [p.id, { x: +(50 + RADIUS * Math.sin(t)).toFixed(2), y: +(MID - RADIUS * Math.cos(t)).toFixed(2) }]
  })
)

// A gentle curve between two pills, bending towards the middle of the ring.
const curve = (from, to) => {
  const a = spots[from]
  const b = spots[to]
  const bend = (m, mid) => +(m + (mid - m) * 0.4).toFixed(2)
  return `M${a.x} ${a.y} Q${bend((a.x + b.x) / 2, 50)} ${bend((a.y + b.y) / 2, MID)} ${b.x} ${b.y}`
}

const tones = { red: 'bg-[#ffe0d9] text-[#a02615]', green: 'bg-[#dcf1e4] text-[#17603c]', plain: 'bg-[#f1eae4] text-[#5c4037]' }

/**
 * All services as one connected system: point at a part to see what it does and which
 * parts it works with. Each has a live demo in a dialog, and the demos share one list of
 * orders, so an order billed at the counter shows up in the kitchen and with the rider.
 */
export default function Ecosystem() {
  const rootRef = useRef(null)
  const dialogRef = useRef(null)
  const [active, setActive] = useState('pos')
  const [tour, setTour] = useState(true)
  const [demoOpen, setDemoOpen] = useState(false)
  const [orders, setOrders] = useState([
    { id: 101, source: 'App', status: 'cooking', items: [{ name: 'Smash burger', qty: 1 }, { name: 'Cold coffee', qty: 2 }] },
  ])
  const p = products.find((x) => x.id === active)
  const Demo = demos[active]

  const place = (items, source) => {
    const id = 101 + orders.length
    setOrders((o) => [...o, { id: 101 + o.length, source, items, status: 'cooking' }])
    return id
  }
  const advance = (id, status) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)))

  const pick = (id) => {
    setTour(false)
    setActive(id)
  }
  // Links inside a demo jump to another service: keep keyboard focus with it.
  const goTo = (id) => {
    pick(id)
    dialogRef.current?.focus({ preventScroll: true })
  }
  // Hovering a pill opens it straight away. Touch and keyboard use the click.
  const pickProps = (id) => ({
    onPointerEnter: (e) => {
      if (e.pointerType === 'mouse') pick(id)
    },
    onClick: () => pick(id),
  })

  const openDemo = () => {
    setTour(false)
    setDemoOpen(true)
    window.__lenis?.stop()
    dialogRef.current.showModal()
  }
  // Close first so the page can scroll again, then go on.
  const leaveDemo = (next) => {
    dialogRef.current.close()
    setTimeout(next, 60)
  }

  // Until someone points at a part, the section shows each one in turn while on screen.
  // Not on phones, where the services differ in height and the page would jump.
  useEffect(() => {
    if (!tour || !window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return
    let timer
    const watch = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) {
        timer = setInterval(() => setActive((id) => products[(products.findIndex((x) => x.id === id) + 1) % products.length].id), 3600)
      }
    }, { threshold: 0.35 })
    watch.observe(rootRef.current)
    return () => {
      clearInterval(timer)
      watch.disconnect()
    }
  }, [tour])

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.eco-node', {
        scale: 0, opacity: 0, duration: 0.7, stagger: 0.05, ease: 'back.out(1.8)', clearProps: 'scale,opacity',
        scrollTrigger: { trigger: '.eco-ring', start: 'top 75%' },
      })
    })
    return () => mm.revert()
  }, [])

  // The menu, hero and footer open a service directly.
  useEffect(() => {
    const onService = (e) => {
      setTour(false)
      setActive(e.detail)
    }
    window.addEventListener('dv:service', onService)
    return () => window.removeEventListener('dv:service', onService)
  }, [])

  const vars = {
    '--c': p.color,
    '--c-ink': `color-mix(in srgb, ${p.color}, #1c0a08 55%)`,
    '--c-soft': `color-mix(in srgb, ${p.color}, #fff 78%)`,
  }
  const at = spots[active]

  return (
    <section id="services" ref={rootRef} data-bg="#fff1dc" className="overflow-x-clip px-5 py-24 text-[#2b1a14] sm:py-28" aria-labelledby="eco-title">
      <div className="mx-auto max-w-[1360px] xl:px-6">
        <div className="flex flex-col justify-between gap-x-10 gap-y-4 lg:flex-row lg:items-end">
          <h2 id="eco-title" className="max-w-3xl text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.02]">
            Everything your restaurant runs on, connected.
          </h2>
          <p className="max-w-sm flex-none text-lg">Ten services, one system. Point at any part to see what it does and what it works with.</p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1.12fr_1fr] lg:items-center lg:gap-14 xl:gap-20">
          {/* Phones and tablets: a row of chips. */}
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:hidden" role="group" aria-label="Choose a service">
            {products.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === active} {...pickProps(x.id)} className={`eco-pill min-h-11 flex-none ${x.id === active ? 'is-on' : ''}`}>
                <span className="eco-icon"><Icon name={x.id} size={17} /></span>{x.name}
              </button>
            ))}
          </div>

          {/* Desktop: the ring. */}
          <div className="eco-ring relative mx-auto hidden aspect-[100/78] w-full lg:block" style={{ maxWidth: 'max(480px, calc((100svh - 130px) / 0.78))' }} role="group" aria-label="Choose a service">
            <svg viewBox={`0 0 100 ${TALL}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs><radialGradient id="eco-glow"><stop offset="0.2" stopColor="#ff5a4e" stopOpacity="0.28" /><stop offset="1" stopColor="#ff5a4e" stopOpacity="0" /></radialGradient></defs>
              <circle cx="50" cy={MID} r="36" fill="url(#eco-glow)" />
              <g fill="none" stroke="#c8321f" strokeWidth="0.25">
                <circle cx="50" cy={MID} r={RADIUS} strokeOpacity="0.24" />
                <circle cx="50" cy={MID} r="26" strokeOpacity="0.15" />
              </g>
              {p.links.map((id) => (
                <g key={`${active}-${id}`} fill="none" stroke="#c8321f" strokeLinecap="round">
                  <path d={`M50 ${MID} L${spots[id].x} ${spots[id].y}`} strokeOpacity="0.3" strokeWidth="0.35" strokeDasharray="1 1.6" />
                  <path className="eco-flow" d={curve(active, id)} strokeOpacity="0.75" strokeWidth="0.45" strokeDasharray="1 1.5" />
                </g>
              ))}
              <path key={active} className="eco-flow" d={`M${at.x} ${at.y} L50 ${MID}`} stroke="#c8321f" strokeWidth="0.75" strokeLinecap="round" strokeDasharray="1.4 1.1" />
            </svg>
            <div className="eco-core absolute left-1/2 top-1/2 grid aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full">
              <Dumpling size={104} color="#ff5a4e" look />
            </div>
            {products.map((x) => (
              <div key={x.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${spots[x.id].x}%`, top: `${(spots[x.id].y / TALL) * 100}%` }}>
                <button type="button" aria-pressed={x.id === active} {...pickProps(x.id)} className={`eco-node eco-pill ${x.id === active ? 'is-on' : p.links.includes(x.id) ? 'is-linked' : ''}`}>
                  <span className="eco-icon"><Icon name={x.id} size={17} /></span>{x.name}
                </button>
              </div>
            ))}
          </div>

          {/* What the chosen service does. Reading it stops the tour. */}
          <div onPointerEnter={() => setTour(false)} className="min-w-0 lg:min-h-[560px]">
            <div key={active} className="demo-in">
              <p className="text-[15px] font-semibold text-[#a02615]">{p.group}</p>
              <h3 className="mt-2 text-[clamp(2.3rem,3.9vw,3.3rem)] font-extrabold leading-none">{p.name}</h3>
              <p className="mt-4 max-w-[30rem] text-[18px] leading-snug sm:min-h-[3.2rem]">{p.text}</p>
              <ul className="mt-5 space-y-2.5">
                {p.points.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[16px] leading-snug"><Icon name="check" size={19} className="mt-px text-[#c8321f]" />{t}</li>
                ))}
              </ul>
              <div className="mt-6 rounded-[24px] bg-white px-5 pb-2 pt-4 shadow-[0_16px_40px_rgb(43_26_20/0.09)]">
                <p className="flex items-center justify-between pb-2.5 text-[13px] font-semibold text-[#7a5145]">Sample view<span className="h-2 w-2 rounded-full bg-[#1f8a55]" aria-hidden="true" /></p>
                <ul>
                  {p.sample.map(([name, detail, tag, tone]) => (
                    <li key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-t border-[#2b1a14]/10 py-3 text-[15px] sm:grid-cols-[1fr_1.35fr_88px]">
                      <strong>{name}</strong>
                      <span className="text-[#6b4a40] max-sm:row-start-2">{detail}</span>
                      <span className={`justify-self-end whitespace-nowrap rounded-lg px-2.5 py-1 text-[13px] font-semibold max-sm:row-span-2 ${tones[tone]}`}>{tag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={openDemo} className="nav-cta relative flex min-h-12 items-center gap-2.5 rounded-full px-6 font-display text-[16px] font-extrabold text-white">
                Try the live demo<Icon name="arrow" size={18} />
              </button>
              <button type="button" onClick={() => openPlanner(p.need)} className="min-h-12 rounded-full bg-white px-6 text-[16px] font-bold transition-transform hover:scale-[1.03] active:scale-95">Add to my plan</button>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-label={`${p.name} demo`}
        onClose={() => {
          setDemoOpen(false)
          window.__lenis?.start()
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) return dialogRef.current.close()
          const link = e.target.closest('a[href^="#"]')
          if (!link) return
          e.preventDefault()
          leaveDemo(() => scrollToTarget(link.getAttribute('href')))
        }}
        data-lenis-prevent
        style={vars}
        className="plan-dialog m-auto max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-2xl overflow-y-auto rounded-[32px] bg-white text-[#2b1a14] outline-none"
      >
        {demoOpen && (
          <div className="p-4 sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="hidden h-12 w-12 flex-none place-items-center rounded-2xl bg-[var(--c-soft)] text-[var(--c-ink)] sm:grid"><Icon name={p.id} size={24} /></span>
              <div className="flex-1">
                <h3 className="text-[1.5rem] font-extrabold leading-tight sm:text-[1.65rem]">{p.title}</h3>
                <p className="mt-1 text-[15px] leading-snug text-[#5c4037]">An order placed in one demo appears in the others.</p>
              </div>
              <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close the demo" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#f3ebe4] transition-colors hover:bg-[#e8dbd1]"><Icon name="close" size={20} /></button>
            </div>
            <div key={active} className="demo-in mt-4 h-[460px]">
              <Demo orders={orders} place={place} advance={advance} goTo={goTo} />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-sm text-[#5c4037]">Interactive demo with sample data</p>
              <button type="button" onClick={() => leaveDemo(() => openPlanner(p.need))} className="flex flex-none items-center gap-2 rounded-full bg-[#2b1a14] px-5 py-3 text-[15px] font-bold text-white transition-transform hover:scale-[1.03] active:scale-95">
                Add to my plan<Icon name="arrow" size={17} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
