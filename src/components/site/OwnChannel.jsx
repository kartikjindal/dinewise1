'use client'

import { useState } from 'react'
import { channelRows } from '@/data/products'
import { openPlanner } from '@/lib/plan'

const rupee = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`

// Pepperoni positions on the pizza, as [angle in turns, distance from centre].
const toppings = [[0.06, 58], [0.17, 30], [0.27, 62], [0.38, 36], [0.47, 64], [0.58, 32], [0.67, 62], [0.78, 34], [0.88, 60]]
const point = (turn, r) => [100 + Math.sin(turn * Math.PI * 2) * r, 100 - Math.cos(turn * Math.PI * 2) * r]

/** A pizza whose missing slice is the commission. */
function Pizza({ percent }) {
  const cut = percent / 100
  const wedge = (from, to, r) => {
    const [x1, y1] = point(from, r)
    const [x2, y2] = point(to, r)
    return `M100 100 L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${to - from > 0.5 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
  }
  const [dx, dy] = point(cut / 2, 16)
  const spots = (inSlice) =>
    toppings
      .filter(([t]) => t < cut === inSlice)
      .map(([t, r]) => {
        const [x, y] = point(t, r)
        return <circle key={t} cx={x.toFixed(2)} cy={y.toFixed(2)} r="8" fill="#c8321f" />
      })
  return (
    <svg viewBox="-6 -10 216 214" className="h-full w-full" role="img" aria-label={`A pizza with ${percent}% of it taken as commission`}>
      <path d={wedge(cut, 1, 92)} fill="#c98a3c" />
      <path d={wedge(cut, 1, 80)} fill="#ffd166" />
      {spots(false)}
      <g transform={`translate(${(dx - 100).toFixed(2)} ${(dy - 100).toFixed(2)})`} opacity="0.55">
        <path d={wedge(0, cut, 92)} fill="#c98a3c" />
        <path d={wedge(0, cut, 80)} fill="#ffd166" />
        {spots(true)}
      </g>
    </svg>
  )
}

function Slider({ id, label, shown, ...range }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px]">{label}</label>
        <output htmlFor={id} className="font-display text-xl font-extrabold">{shown}</output>
      </div>
      <input id={id} type="range" aria-valuetext={shown} className="h-9 w-full cursor-grab accent-[#1f4a0d] active:cursor-grabbing" {...range} />
    </div>
  )
}

/** Delivery apps compared with your own channel, and what commission adds up to. */
export default function OwnChannel() {
  const [own, setOwn] = useState(true)
  const [orders, setOrders] = useState(1000)
  const [bill, setBill] = useState(400)
  const [cut, setCut] = useState(20)
  const [move, setMove] = useState(30)

  const commission = (orders * bill * cut) / 100
  const kept = (commission * move) / 100

  return (
    <section id="own" data-bg="#c6efa8" className="overflow-x-clip px-5 py-24 text-[#1f4a0d] sm:py-28" aria-labelledby="own-title">
      <div className="mx-auto max-w-6xl">
        <h2 id="own-title" className="max-w-4xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.02]">
          Let the apps find them. Keep them yourself.
        </h2>
        <p className="mt-4 max-w-2xl text-lg">
          Zomato and Swiggy are great for being discovered. Your regulars can order from you directly.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="inline-grid w-full max-w-md grid-cols-2 rounded-full bg-[#1f4a0d] p-1.5" role="group" aria-label="Compare ordering channels">
              {[[false, 'Delivery apps'], [true, 'Your own app']].map(([v, label]) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={own === v}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setOwn(v)}
                  onClick={() => setOwn(v)}
                  className={`min-h-12 rounded-full px-3 text-base font-bold transition-colors ${own === v ? 'bg-white text-[#1f4a0d]' : 'text-white'}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <dl className="mt-5" aria-live="polite">
              {channelRows.map((r, i) => (
                <div key={r.area} className="flex min-h-[76px] items-center gap-4 border-b border-[#1f4a0d]/20 py-3">
                  <dt className="w-28 flex-none text-[15px] sm:w-36">{r.area}</dt>
                  <dd key={String(own)} className="demo-pop font-display text-lg font-bold leading-tight sm:text-xl" style={{ animationDelay: `${i * 40}ms`, animationFillMode: 'backwards' }}>
                    {own ? r.own : r.apps}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[32px] bg-white p-5 sm:p-7">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="aspect-square w-32 flex-none sm:w-44"><Pizza percent={cut} /></div>
              <p className="min-w-0" aria-live="polite">
                <span className="block text-[15px]">Commission you pay</span>
                <span className="block font-display text-[clamp(1.9rem,4.4vw,3.2rem)] font-extrabold leading-none">{rupee(commission)}</span>
                <span className="mt-1 block text-[15px]">every month</span>
              </p>
            </div>
            <div className="mt-5 grid gap-x-7 gap-y-3 sm:grid-cols-2">
              <Slider id="own-orders" label="App orders a month" shown={orders.toLocaleString('en-IN')} min="100" max="5000" step="100" value={orders} onChange={(e) => setOrders(+e.target.value)} />
              <Slider id="own-bill" label="Average bill" shown={rupee(bill)} min="100" max="1500" step="50" value={bill} onChange={(e) => setBill(+e.target.value)} />
              <Slider id="own-cut" label="Their commission" shown={`${cut}%`} min="5" max="40" step="1" value={cut} onChange={(e) => setCut(+e.target.value)} />
              <Slider id="own-move" label="Moved to your app" shown={`${move}%`} min="0" max="100" step="5" value={move} onChange={(e) => setMove(+e.target.value)} />
            </div>
            <div className="mt-5 rounded-3xl bg-[#1f4a0d] p-5 text-white">
              <p className="text-lg leading-snug" aria-live="polite">
                Move {move}% to your own app and keep <strong className="whitespace-nowrap font-display text-2xl">{rupee(kept)}</strong> of it every month.
              </p>
              <p className="mt-1.5 text-sm">An example using your numbers, before payment, delivery and running costs.</p>
              <button type="button" onClick={() => openPlanner('app')} className="mt-4 rounded-full bg-white px-6 py-3 text-[15px] font-bold text-[#1f4a0d] transition-transform hover:scale-[1.03] active:scale-95">
                Plan my own app
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
