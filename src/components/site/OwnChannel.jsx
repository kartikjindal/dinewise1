'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Icon from './Icon'
import { channelRows } from '@/data/products'
import { openPlanner } from '@/lib/plan'

gsap.registerPlugin(ScrollTrigger)

const rupee = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`

function Slider({ id, label, shown, min, max, value, ...range }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px] text-[#5c4037]">{label}</label>
        <output htmlFor={id} className="font-display text-[20px] font-extrabold">{shown}</output>
      </div>
      <input
        id={id} type="range" aria-valuetext={shown} min={min} max={max} value={value} {...range}
        className="own-range" style={{ '--fill': `${((value - min) / (max - min)) * 100}%` }}
      />
    </div>
  )
}

/** One order on one channel: the bill, what is left of it, and what else you keep. */
function OrderCard({ own, bill, cut }) {
  const fee = own ? 0 : (bill * cut) / 100
  const line = own ? 'border-white/25' : 'border-[#2b1a14]/12'
  const soft = own ? 'text-white/90' : 'text-[#5c4037]'
  return (
    <article className={`own-card flex flex-col rounded-[28px] p-5 sm:p-6 ${own ? 'own-jelly text-white' : 'bg-white shadow-[0_16px_40px_rgb(43_26_20/0.09)]'}`}>
      <h3 className="flex items-center gap-3 text-[1.3rem] font-extrabold leading-tight">
        <span className={`grid h-11 w-11 flex-none place-items-center rounded-2xl ${own ? 'bg-white/20' : 'bg-[#f6ebe3] text-[#7a2a1e]'}`}><Icon name={own ? 'app' : 'platforms'} size={21} /></span>
        {own ? 'Your own app' : 'Delivery app'}
      </h3>
      <dl className={`mt-5 space-y-2 text-[16px] ${soft}`}>
        <div className="flex justify-between gap-3"><dt>Order value</dt><dd className="font-semibold tabular-nums">{rupee(bill)}</dd></div>
        <div className="flex justify-between gap-3">
          <dt>Commission{own ? '' : `, ${cut}%`}</dt>
          <dd className={`font-semibold tabular-nums ${own ? '' : 'text-[#b3261a]'}`}>{own ? rupee(0) : `−${rupee(fee)}`}</dd>
        </div>
      </dl>
      <div className={`mt-4 border-t pt-4 ${line}`}>
        <p className={`text-[15px] ${soft}`}>You receive</p>
        <p className="font-display text-[clamp(2.5rem,3.6vw,3.2rem)] font-extrabold leading-none tabular-nums">{rupee(bill - fee)}</p>
        <div className={`mt-3.5 h-2.5 overflow-hidden rounded-full ${own ? 'bg-white/25' : 'bg-[#f3c1b6]'}`} aria-hidden="true">
          <div className={`h-full rounded-full transition-[width] duration-300 ${own ? 'bg-white' : 'bg-[#2b1a14]'}`} style={{ width: `${own ? 100 : 100 - cut}%` }} />
        </div>
      </div>
      <dl className="mt-3 text-[15px] leading-snug">
        {channelRows.map((r) => (
          <div key={r.area} className={`flex justify-between gap-4 border-b py-3 last:border-0 last:pb-0 ${line}`}>
            <dt className={soft}>{r.area}</dt>
            <dd className="text-right font-semibold">{own ? r.own : r.apps}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

/** The same order on a delivery app and on your own, worked out with the visitor's numbers. */
export default function OwnChannel() {
  const rootRef = useRef(null)
  const [orders, setOrders] = useState(1000)
  const [bill, setBill] = useState(400)
  const [cut, setCut] = useState(20)
  const [move, setMove] = useState(30)

  const commission = (orders * bill * cut) / 100
  const kept = (commission * move) / 100

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.own-card', {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.own-grid', start: 'top 80%' },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="own" ref={rootRef} data-bg="#ffdccf" className="overflow-x-clip px-5 py-24 text-[#2b1a14] sm:py-28" aria-labelledby="own-title">
      <div className="mx-auto max-w-[1360px] xl:px-6">
        <div className="flex flex-col justify-between gap-x-10 gap-y-4 lg:flex-row lg:items-end">
          <h2 id="own-title" className="max-w-3xl text-[clamp(2.4rem,4.1vw,3.4rem)] font-extrabold leading-[1.02]">
            Keep more from every regular order.
          </h2>
          <p className="max-w-md flex-none text-lg">Zomato and Swiggy help new guests find you. Your own app lets regulars order from you directly.</p>
        </div>

        <div className="own-grid mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 xl:grid-cols-[1fr_1fr_1.15fr]">
          <OrderCard bill={bill} cut={cut} />
          <OrderCard own bill={bill} cut={cut} />

          <div className="own-card flex flex-col rounded-[28px] bg-white p-5 shadow-[0_16px_40px_rgb(43_26_20/0.09)] sm:p-6 md:col-span-2 xl:col-span-1">
            <h3 className="text-[1.3rem] font-extrabold leading-tight">Try it with your numbers</h3>
            <p className="mt-1 text-[15px] text-[#5c4037]">Move a slider and every figure updates.</p>
            <div className="mt-5 grid flex-1 content-between gap-x-10 gap-y-3 md:grid-cols-2 xl:grid-cols-1">
              <Slider id="own-orders" label="Delivery app orders a month" shown={orders.toLocaleString('en-IN')} min={100} max={5000} step={100} value={orders} onChange={(e) => setOrders(+e.target.value)} />
              <Slider id="own-bill" label="Average order value" shown={rupee(bill)} min={100} max={1500} step={50} value={bill} onChange={(e) => setBill(+e.target.value)} />
              <Slider id="own-cut" label="Commission rate" shown={`${cut}%`} min={5} max={40} step={1} value={cut} onChange={(e) => setCut(+e.target.value)} />
              <Slider id="own-move" label="Orders moved to your own app" shown={`${move}%`} min={0} max={100} step={5} value={move} onChange={(e) => setMove(+e.target.value)} />
            </div>
          </div>

          <div className="own-card own-dark grid items-center gap-x-10 gap-y-5 rounded-[28px] p-5 text-white sm:p-6 md:col-span-2 lg:grid-cols-[auto_auto_1fr] lg:px-8 xl:col-span-3">
            <p>
              <span className="block text-[15px] text-white/85">Commission you pay now</span>
              <span className="block font-display text-[1.9rem] font-extrabold leading-tight tabular-nums">{rupee(commission)}</span>
              <span className="block text-[15px] text-white/85">a month</span>
            </p>
            <p className="lg:border-l lg:border-white/20 lg:pl-10" aria-live="polite">
              <span className="block text-[15px] text-white/85">Commission you could save</span>
              <span className="block font-display text-[1.9rem] font-extrabold leading-tight tabular-nums text-[#ffc9ba]">{rupee(kept)}</span>
              <span className="block text-[15px] text-white/85">a month, or {rupee(kept * 12)} a year</span>
            </p>
            <div className="lg:justify-self-end lg:text-right">
              <button type="button" onClick={() => openPlanner('app')} className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[16px] font-bold text-[#2b1a14] transition-transform hover:scale-[1.03] active:scale-95">
                Plan my own app<Icon name="arrow" size={18} />
              </button>
              <p className="mt-2.5 text-[13px] text-white/80">An example, before payment, delivery and running costs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
