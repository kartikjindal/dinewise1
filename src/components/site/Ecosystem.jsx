'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import JellyCore from './JellyCore'
import Icon from './Icon'
import { AppDemo, CallsDemo, KitchenDemo, PosDemo, RidersDemo } from './demos/OrderDemos'
import { LoyaltyDemo, MarketingDemo, ReportsDemo, SignageDemo, SiteDemo } from './demos/BrandDemos'
import { hints, scenes } from './demos/ServiceScenes'
import { dishPhotoUrl } from './demos/Screen'
import { dishes, products } from '@/data/products'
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
// The angle of a slot. Slots in between, while the ring is being spun, are blended.
const angleAt = (slot) => {
  const at = (i) => angles[((i % 10) + 10) % 10] + 360 * Math.floor(i / 10)
  const low = Math.floor(slot)
  return at(low) + (at(low + 1) - at(low)) * (slot - low)
}
const placeAll = (turn) => Object.fromEntries(
  products.map((p, i) => {
    const t = (angleAt(i + turn) * Math.PI) / 180
    return [p.id, { x: +(50 + RADIUS * Math.sin(t)).toFixed(2), y: +(MID - RADIUS * Math.cos(t)).toFixed(2) }]
  })
)

// A gentle curve between two pills, bending towards the middle of the ring.
const bend = (a, b) => ({ x: +((a.x + b.x) / 2 * 0.6 + 50 * 0.4).toFixed(2), y: +((a.y + b.y) / 2 * 0.6 + MID * 0.4).toFixed(2) })
const curve = (a, b) => `M${a.x} ${a.y} Q${bend(a, b).x} ${bend(a, b).y} ${b.x} ${b.y}`

/** A dot that carries news from one pill to another, once or on repeat. */
function Packet({ from, to, repeat = false, delay = 0, size = 1 }) {
  const dot = useRef(null)
  const ends = useRef({ from, to })
  useEffect(() => {
    ends.current = { from, to }
  })
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const at = { t: 0 }
    const tween = gsap.to(at, {
      t: 1, duration: repeat ? 1.8 : 0.9, delay, ease: 'power1.inOut', repeat: repeat ? -1 : 0, repeatDelay: 0.5,
      onUpdate: () => {
        if (!dot.current) return // just removed from the page
        const { from: a, to: b } = ends.current
        const m = bend(a, b)
        const { t } = at
        const mix = (k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * m[k] + t ** 2 * b[k]
        dot.current.setAttribute('cx', mix('x'))
        dot.current.setAttribute('cy', mix('y'))
        dot.current.setAttribute('opacity', t > 0 && t < 1 ? 1 : 0)
      },
    })
    return () => tween.kill()
  }, [repeat, delay])
  return <circle ref={dot} r={size} fill="#c8321f" stroke="#fff" strokeWidth="0.35" opacity="0" />
}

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
  const [turn, setTurn] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [moved, setMoved] = useState({}) // sample updates that have been made, as { 'pos-0': true }
  const [news, setNews] = useState(null) // the last update, for the message and the dots
  const spin = useRef(null)
  const chips = useRef(null)
  const p = products.find((x) => x.id === active)
  const spots = placeAll(turn)
  const Demo = demos[active]

  useEffect(() => {
    dishes.forEach((d) => {
      const img = new window.Image()
      img.src = dishPhotoUrl(d.photo, 400)
    })
  }, [])

  const place = (items, source) => {
    const id = 101 + orders.length
    setOrders((o) => [...o, { id: 101 + o.length, source, items, status: 'cooking' }])
    return id
  }
  const advance = (id, status) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)))

  const pick = (id) => {
    setTour(false)
    setNews(null)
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
      if (e.pointerType === 'mouse' && !spin.current?.on) pick(id)
    },
    onClick: () => pick(id),
  })

  // Using a service's sample screen tells the services this one works with.
  const moveRow = (i) => {
    const key = `${active}-${i}`
    setTour(false)
    setMoved((m) => ({ ...m, [key]: !m[key] }))
    setNews((n) => ({ row: i, n: (n?.n ?? 0) + 1 }))
  }

  // Phones: keep the chosen service in view in the row of buttons.
  useEffect(() => {
    const row = chips.current
    const on = row?.querySelector('.is-on')
    if (on && row.offsetParent) row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  // Drag the ring with the mouse to spin it. It always settles with the pills evenly placed.
  const angleOf = (e) => {
    const r = rootRef.current.querySelector('.eco-ring').getBoundingClientRect()
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI
  }
  const onSpinStart = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return
    spin.current?.settle?.kill()
    spin.current = { on: false, x: e.clientX, y: e.clientY, last: angleOf(e), turn, speed: 0 }
  }
  const onSpinMove = (e) => {
    const s = spin.current
    if (!s || !e.buttons || s.settle) return
    if (!s.on) {
      if (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6) return
      s.on = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setTour(false)
      setSpinning(true)
    }
    const now = angleOf(e)
    const by = (((now - s.last + 540) % 360) - 180) / 36
    s.last = now
    s.turn += by
    s.speed = s.speed * 0.6 + by * 0.4
    setTurn(s.turn)
  }
  const onSpinEnd = () => {
    const s = spin.current
    if (!s?.on) {
      if (s && !s.settle) spin.current = null
      return
    }
    setSpinning(false)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    s.settle = gsap.to(s, {
      turn: Math.round(s.turn + gsap.utils.clamp(-3, 3, s.speed * 9)), duration: reduce ? 0 : 0.9, ease: 'power3.out',
      onUpdate: () => setTurn(s.turn),
      onComplete: () => {
        setTurn(s.turn)
        spin.current = null
      },
    })
  }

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
        setNews(null)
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
  const Scene = scenes[active]
  const at = spots[active]
  const shared = p.links.map((id) => products.find((x) => x.id === id).name)
  const told = `${shared.slice(0, -1).join(', ')}${shared.length > 1 ? ' and ' : ''}${shared.at(-1)} updated`

  return (
    <section id="services" ref={rootRef} data-bg="#fff1dc" className="overflow-x-clip px-5 py-14 text-[#2b1a14] sm:py-16" aria-labelledby="eco-title">
      <div className="mx-auto max-w-[1360px] xl:px-6">
        <div className="flex flex-col justify-between gap-x-10 gap-y-4 lg:flex-row lg:items-end">
          <h2 id="eco-title" className="max-w-3xl text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.02]">
            Everything your restaurant runs on, connected.
          </h2>
          <p className="max-w-sm flex-none text-lg">Ten services, one system. <span className="lg:hidden">Tap a part to see it working.</span><span className="max-lg:hidden">Point at a part to see it working, or spin the ring.</span></p>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1.12fr_1fr] lg:items-center lg:gap-14 xl:gap-20">
          {/* Phones and tablets: a row of chips. */}
          <div ref={chips} className="relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:hidden" role="group" aria-label="Choose a service">
            {products.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === active} {...pickProps(x.id)} className={`eco-pill min-h-11 flex-none ${x.id === active ? 'is-on' : ''}`}>
                <span className="eco-icon"><Icon name={x.id} size={17} /></span>{x.name}
              </button>
            ))}
          </div>

          {/* Desktop: the ring. */}
          <div className={`eco-ring relative mx-auto hidden aspect-[100/78] w-full select-none lg:block ${spinning ? 'cursor-grabbing' : 'cursor-grab'}`} onPointerDown={onSpinStart} onPointerMove={onSpinMove} onPointerUp={onSpinEnd} onPointerCancel={onSpinEnd} style={{ maxWidth: 'max(480px, calc((100svh - 130px) / 0.78))' }} role="group" aria-label="Choose a service">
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
                  <path className="eco-flow" d={curve(at, spots[id])} strokeOpacity="0.75" strokeWidth="0.45" strokeDasharray="1 1.5" />
                </g>
              ))}
              {p.links.map((id, i) => <Packet key={`${active}-${id}-dot`} from={at} to={spots[id]} repeat delay={0.3 + i * 0.35} />)}
              {news && p.links.map((id) => <Packet key={`${active}-${id}-${news.n}`} from={at} to={spots[id]} size={1.7} />)}
              <path key={active} className="eco-flow" d={`M${at.x} ${at.y} L50 ${MID}`} stroke="#c8321f" strokeWidth="0.75" strokeLinecap="round" strokeDasharray="1.4 1.1" />
            </svg>
            <div className="eco-core absolute left-1/2 top-1/2 aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ '--j': p.color }}>
              <JellyCore color={p.color} form={p.form} toward={{ x: at.x - 50, y: at.y - MID }} cheer={news?.n ?? 0} className="absolute left-1/2 top-1/2 w-[122%] -translate-x-1/2 -translate-y-1/2" />
            </div>
            {products.map((x) => (
              <div key={x.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${spots[x.id].x}%`, top: `${(spots[x.id].y / TALL) * 100}%` }}>
                <button type="button" aria-pressed={x.id === active} {...pickProps(x.id)} className={`eco-node eco-pill ${x.id === active ? 'is-on' : p.links.includes(x.id) ? 'is-linked' : ''} ${news && p.links.includes(x.id) ? (news.n % 2 ? 'is-told-a' : 'is-told-b') : ''}`}>
                  <span className="eco-icon"><Icon name={x.id} size={17} /></span>{x.name}
                </button>
              </div>
            ))}
          </div>

          {/* What the chosen service does. Reading it stops the tour. */}
          <div onPointerEnter={() => setTour(false)} className="min-w-0 lg:min-h-[590px]">
            <div key={active} className="demo-in">
              <p className="text-[15px] font-semibold text-[#a02615]">{p.group}</p>
              <h3 className="mt-2 text-[clamp(2.3rem,3.9vw,3.3rem)] font-extrabold leading-none">{p.name}</h3>
              <p className="mt-4 max-w-[30rem] text-[18px] leading-snug sm:min-h-[3.2rem]">{p.text}</p>
              <div className="mt-5 h-[330px] overflow-hidden rounded-[28px] shadow-[0_18px_44px_rgb(43_26_20/0.16)] sm:h-[300px]">
                <Scene done={(i) => Boolean(moved[`${active}-${i}`])} tap={moveRow} />
              </div>
              <p className="mt-3 flex items-center gap-2.5 text-[15px] font-semibold text-[#6b4a40] sm:min-h-[1.5rem]">
                <span className="h-2 w-2 flex-none rounded-full bg-[#1f8a55]" aria-hidden="true" />
                <span key={news?.n ?? 0} className="demo-pop" aria-live="polite">{news ? told : hints[active]}</span>
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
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
