'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import { AppDemo, CallsDemo, KitchenDemo, PosDemo, RidersDemo } from './demos/OrderDemos'
import { LoyaltyDemo, MarketingDemo, ReportsDemo, SignageDemo, SiteDemo } from './demos/BrandDemos'
import { products } from '@/data/products'
import { openPlanner } from '@/lib/plan'

gsap.registerPlugin(ScrollTrigger)

const demos = {
  pos: PosDemo, kitchen: KitchenDemo, app: AppDemo, site: SiteDemo, calls: CallsDemo,
  riders: RidersDemo, signage: SignageDemo, loyalty: LoyaltyDemo, reports: ReportsDemo, marketing: MarketingDemo,
}

// Where each service sits on the ring, in % of the square.
const spots = Object.fromEntries(
  products.map((p, i) => {
    const a = (i / products.length) * Math.PI * 2 - Math.PI / 2
    return [p.id, { x: +(50 + Math.cos(a) * 39).toFixed(2), y: +(50 + Math.sin(a) * 45).toFixed(2) }]
  })
)

/**
 * All services as one connected system. The demos share one list of orders, so an
 * order billed at the counter shows up in the kitchen, with the rider and in reports.
 */
export default function Ecosystem() {
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const hoverTimer = useRef(null)
  const [active, setActive] = useState('pos')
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

  // Links inside a demo jump to another service: keep keyboard focus with it.
  const goTo = (id) => {
    setActive(id)
    panelRef.current?.focus({ preventScroll: true })
  }

  // Hovering a pill opens it. The short wait means a mouse that only
  // passes over a pill on its way to the demo doesn't switch it. Touch uses taps.
  const pickProps = (id) => ({
    onPointerEnter: (e) => {
      if (e.pointerType !== 'mouse') return
      clearTimeout(hoverTimer.current)
      hoverTimer.current = setTimeout(() => setActive(id), 130)
    },
    onPointerLeave: () => clearTimeout(hoverTimer.current),
    onClick: () => {
      clearTimeout(hoverTimer.current)
      setActive(id)
    },
  })
  useEffect(() => () => clearTimeout(hoverTimer.current), [])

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

  const vars = {
    '--c': p.color,
    '--c-ink': `color-mix(in srgb, ${p.color}, #1c0a08 55%)`,
    '--c-soft': `color-mix(in srgb, ${p.color}, #fff 78%)`,
  }

  return (
    <section id="services" ref={rootRef} data-bg="#fff1dc" className="overflow-x-clip px-5 py-24 text-[#2b1a14] sm:py-28" aria-labelledby="eco-title">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-x-10 gap-y-4 lg:flex-row lg:items-end">
          <h2 id="eco-title" className="max-w-3xl text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.02]">
            Everything your restaurant runs on, connected.
          </h2>
          <p className="max-w-sm flex-none text-lg">Pick a part and try it. An order you place in one shows up in the others.</p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12" style={vars}>
          {/* Phones and tablets: a row of chips. */}
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:hidden" role="group" aria-label="Choose a service">
            {products.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === active} {...pickProps(x.id)} className={`min-h-11 flex-none rounded-full px-4 text-[15px] font-semibold transition-colors ${x.id === active ? 'bg-[#2b1a14] text-white' : 'bg-white'}`}>
                {x.name}
              </button>
            ))}
          </div>

          {/* Desktop: the ring. */}
          <div className="eco-ring relative hidden aspect-square w-full lg:block" role="group" aria-label="Choose a service">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <ellipse cx="50" cy="50" rx="39" ry="45" fill="none" stroke="#2b1a14" strokeOpacity="0.14" strokeWidth="0.3" />
              {products.map((x) => (
                <line key={x.id} x1="50" y1="50" x2={spots[x.id].x} y2={spots[x.id].y} stroke="#2b1a14" strokeOpacity="0.1" strokeWidth="0.3" />
              ))}
              {p.links.map((id) => (
                <path key={`${active}-${id}`} className="eco-flow" d={`M${spots[active].x} ${spots[active].y} Q50 50 ${spots[id].x} ${spots[id].y}`} fill="none" stroke={p.color} strokeWidth="0.8" strokeLinecap="round" strokeDasharray="0.1 2.4" />
              ))}
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Dumpling size={170} color={p.color} form={p.form} look />
            </div>
            {products.map((x) => {
              const on = x.id === active
              const linked = p.links.includes(x.id)
              return (
                <div key={x.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${spots[x.id].x}%`, top: `${spots[x.id].y}%` }}>
                  <button
                    type="button"
                    aria-pressed={on}
                    {...pickProps(x.id)}
                    className={`eco-node flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold shadow-[0_6px_18px_rgb(43_26_20/0.1)] transition-colors ${on ? 'bg-[#2b1a14] text-white' : 'bg-white hover:bg-[#ffe3bd]'}`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full transition-transform ${linked || on ? 'scale-125' : ''}`} style={{ background: x.color }} aria-hidden="true" />
                    {x.name}
                  </button>
                </div>
              )
            })}
          </div>

          <div ref={panelRef} tabIndex={-1} role="region" aria-label={`${p.name} demo`} className="min-w-0 rounded-[32px] bg-white p-4 outline-none shadow-[0_24px_60px_rgb(43_26_20/0.12)] sm:p-6">
            <div className="min-h-[142px] sm:min-h-[104px]">
              <h3 className="text-[1.7rem] font-extrabold leading-tight sm:text-3xl">{p.title}</h3>
              <p className="mt-1.5 text-[16px] leading-snug">{p.text}</p>
            </div>
            <div key={active} className="demo-in mt-4 h-[430px]">
              <Demo orders={orders} place={place} advance={advance} goTo={goTo} />
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 pt-4">
              <p className="text-sm">Demo with sample data</p>
              <button type="button" onClick={() => openPlanner(p.need)} className="rounded-full bg-[#2b1a14] px-5 py-3 text-[15px] font-bold text-white transition-transform hover:scale-[1.03] active:scale-95">
                Add to my plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
