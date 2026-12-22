'use client'

import { useEffect, useRef, useState } from 'react'
import { dishes } from '@/data/products'

const rupee = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`
const btn =
  'rounded-full bg-[var(--c-ink)] px-5 py-3 text-[15px] font-bold text-white transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100'

function useCart() {
  const [cart, setCart] = useState({})
  const change = (id, by) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + by) }))
  const lines = dishes.filter((d) => cart[d.id]).map((d) => ({ id: d.id, name: d.name, price: d.price, qty: cart[d.id] }))
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0)
  return { cart, change, lines, total, clear: () => setCart({}) }
}

/** Tells the visitor where their order went, and takes them there. */
function Handoff({ text, action, onClick }) {
  return (
    <p role="status" className="demo-pop flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold">
      {text}
      <button type="button" onClick={onClick} className="py-1 underline underline-offset-4 hover:no-underline">
        {action} →
      </button>
    </p>
  )
}

export function PosDemo({ place, goTo }) {
  const { cart, change, lines, total, clear } = useCart()
  const [sent, setSent] = useState(null)
  const send = () => {
    setSent(place(lines, 'Counter'))
    clear()
  }
  return (
    <div className="grid h-full grid-cols-[1.25fr_1fr] gap-3">
      <div className="grid grid-cols-2 content-start gap-2 sm:grid-cols-3">
        {dishes.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setSent(null)
              change(d.id, 1)
            }}
            aria-label={`Add ${d.name}, ${rupee(d.price)}`}
            className={`relative flex min-h-[104px] flex-col items-start justify-between rounded-2xl p-3 text-left text-sm font-semibold leading-tight transition active:scale-95 ${
              cart[d.id] ? 'bg-[var(--c-soft)] ring-2 ring-[var(--c)]' : 'bg-[#f6f0ea] hover:bg-[var(--c-soft)]'
            }`}
          >
            <span className="text-2xl" aria-hidden="true">{d.emoji}</span>
            {d.name}
            <span className="font-normal">{rupee(d.price)}</span>
            {cart[d.id] > 0 && (
              <span key={cart[d.id]} className="demo-pop absolute right-2 top-2 grid h-6 min-w-6 place-items-center rounded-full bg-[var(--c-ink)] px-1 text-xs text-white">
                {cart[d.id]}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="flex min-h-0 flex-col rounded-2xl bg-[#2b1a14] p-4 text-sm text-white">
        <p className="font-bold">Table 12</p>
        <ul className="mt-3 flex-1 space-y-1 overflow-y-auto" data-lenis-prevent>
          {lines.length === 0 && !sent && <li className="text-white/75">Tap a dish to start the bill.</li>}
          {sent && <li><Handoff text={`Order #${sent} sent.`} action="See the kitchen" onClick={() => goTo('kitchen')} /></li>}
          {lines.map((l) => (
            <li key={l.id} className="demo-pop flex items-center justify-between gap-2">
              <button type="button" onClick={() => change(l.id, -1)} aria-label={`Remove one ${l.name}`} className="grid h-8 w-8 flex-none place-items-center rounded-full bg-white/10 hover:bg-white/25">−</button>
              <span className="flex-1">{l.qty} × {l.name}</span>
              <span>{rupee(l.qty * l.price)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-2 border-t border-white/20 pt-2">
          <div className="flex justify-between text-white/75"><dt>GST 5%</dt><dd>{rupee(total * 0.05)}</dd></div>
          <div className="flex justify-between text-lg font-extrabold"><dt>Total</dt><dd aria-live="polite">{rupee(total * 1.05)}</dd></div>
        </dl>
        <button type="button" onClick={send} disabled={!lines.length} className="mt-3 rounded-full bg-white px-3 py-3 font-bold text-[#2b1a14] transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">
          Send to kitchen
        </button>
      </div>
    </div>
  )
}

export function KitchenDemo({ orders, advance, goTo }) {
  const [ticks, setTicks] = useState({})
  const cooking = orders.filter((o) => o.status === 'cooking')
  const ready = orders.filter((o) => o.status === 'ready').length
  return (
    <div className="flex h-full flex-col">
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-2 text-[15px] font-semibold">
        <span>{cooking.length} cooking · {ready} ready</span>
        {ready > 0 && <Handoff text="" action="Hand it to a rider" onClick={() => goTo('riders')} />}
      </div>
      {cooking.length === 0 ? (
        <div className="grid flex-1 place-content-center justify-items-center gap-4 text-center">
          <p className="max-w-xs text-lg">The kitchen is clear. Send it something to cook.</p>
          <button type="button" onClick={() => goTo('pos')} className={btn}>Bill a table</button>
        </div>
      ) : (
        <ul className="mt-2 grid flex-1 auto-rows-max gap-3 overflow-y-auto sm:grid-cols-2" data-lenis-prevent>
          {cooking.map((o) => {
            const done = o.items.every((it) => ticks[`${o.id}-${it.name}`])
            return (
              <li key={o.id} className="demo-pop flex flex-col rounded-2xl bg-[#f6f0ea] p-4">
                <p className="flex justify-between font-bold"><span>#{o.id}</span><span className="font-medium">{o.source}</span></p>
                <ul className="my-2 flex-1">
                  {o.items.map((it) => {
                    const key = `${o.id}-${it.name}`
                    return (
                      <li key={key}>
                        <label className="flex cursor-pointer items-center gap-3 py-1.5 text-[15px]">
                          <input type="checkbox" checked={!!ticks[key]} onChange={() => setTicks((t) => ({ ...t, [key]: !t[key] }))} className="h-5 w-5 accent-[var(--c-ink)]" />
                          <span className={ticks[key] ? 'line-through opacity-60' : ''}>{it.qty} × {it.name}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
                <button type="button" disabled={!done} onClick={() => advance(o.id, 'ready')} className={btn}>
                  {done ? 'Mark ready' : 'Tick the dishes'}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

const track = [
  ['cooking', 'In the kitchen'],
  ['ready', 'Ready, waiting for a rider'],
  ['done', 'Delivered'],
]

export function AppDemo({ orders, place, goTo }) {
  const { cart, change, lines, total, clear } = useCart()
  const [mine, setMine] = useState(null)
  const order = orders.find((o) => o.id === mine)
  const at = order ? track.findIndex(([s]) => s === order.status) : -1
  const count = lines.reduce((s, l) => s + l.qty, 0)
  return (
    <div className="mx-auto flex h-full w-full max-w-[300px] flex-col overflow-hidden rounded-[36px] border-[7px] border-[#2b1a14] bg-white">
      <div className="bg-[var(--c)] px-5 pb-4 pt-5 text-[#2b0713]">
        <p className="text-sm font-semibold">Your Restaurant</p>
        <p className="font-display text-xl font-extrabold leading-tight">{order ? `Order #${order.id}` : 'What are you craving?'}</p>
      </div>
      {order ? (
        <div className="flex flex-1 flex-col p-5">
          <ol className="flex-1 space-y-4" aria-live="polite">
            {track.map(([s, label], i) => (
              <li key={s} className={`flex items-center gap-3 text-[15px] ${i <= at ? 'font-bold' : 'opacity-60'}`}>
                <span className={`h-4 w-4 rounded-full ${i <= at ? 'bg-[var(--c-ink)]' : 'bg-[#e4d9d0]'}`} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ol>
          {order.status === 'cooking' && <button type="button" className={btn} onClick={() => goTo('kitchen')}>Go and cook it</button>}
          {order.status === 'ready' && <button type="button" className={btn} onClick={() => goTo('riders')}>Go and deliver it</button>}
          {order.status === 'done' && <button type="button" className={btn} onClick={() => setMine(null)}>Order again</button>}
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-3" data-lenis-prevent>
            {dishes.map((d) => (
              <li key={d.id} className="flex items-center gap-3 border-b border-[#f0e8e1] py-2 text-sm">
                <span className="text-2xl" aria-hidden="true">{d.emoji}</span>
                <span className="flex-1 font-semibold leading-tight">{d.name}<br /><span className="font-normal">{rupee(d.price)}</span></span>
                <button type="button" onClick={() => change(d.id, 1)} aria-label={`Add ${d.name}`} className="min-h-9 min-w-14 rounded-full bg-[var(--c-soft)] px-3 font-bold transition active:scale-90">
                  {cart[d.id] ? `× ${cart[d.id]}` : 'Add'}
                </button>
              </li>
            ))}
          </ul>
          <div className="p-3">
            <button
              type="button"
              disabled={!count}
              className={`${btn} w-full`}
              onClick={() => {
                setMine(place(lines, 'App'))
                clear()
              }}
            >
              {count ? `Order ${count} · ${rupee(total)}` : 'Add something tasty'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

const calls = [
  {
    label: 'Order for home',
    items: [{ name: 'Paneer pizza', qty: 2 }, { name: 'Cold coffee', qty: 1 }],
    talk: [
      ['guest', 'Hi, two paneer pizzas and one cold coffee, please.'],
      ['ai', 'Got it. Same address as last time?'],
      ['guest', 'Yes, same one.'],
      ['ai', 'Done! It’s going to the kitchen now.'],
    ],
  },
  {
    label: 'Book a table',
    talk: [
      ['guest', 'Do you have a table for six tonight?'],
      ['ai', 'Yes, at 8:30 by the window. Shall I hold it?'],
      ['guest', 'Perfect, please do.'],
      ['ai', 'Booked. I’ll send the details on WhatsApp.'],
    ],
  },
  {
    label: 'Ask a question',
    talk: [
      ['guest', 'Is the pesto pasta nut-free?'],
      ['ai', 'I don’t want to guess on an allergy. I’ll put you through to the chef.'],
      ['guest', 'Thank you, that’s kind.'],
      ['ai', 'Connecting you now.'],
    ],
  },
]

export function CallsDemo({ place, goTo }) {
  const [call, setCall] = useState(null)
  const [shown, setShown] = useState(0)
  const [sent, setSent] = useState(null)
  const timers = useRef([])
  useEffect(() => {
    const list = timers.current
    return () => list.forEach(clearTimeout)
  }, [])

  const start = (c) => {
    timers.current.forEach(clearTimeout)
    timers.current.length = 0
    setCall(c)
    setShown(1)
    setSent(null)
    c.talk.forEach((_, i) => {
      if (i) timers.current.push(setTimeout(() => setShown(i + 1), i * 1300))
    })
    if (c.items) timers.current.push(setTimeout(() => setSent(place(c.items, 'Phone')), c.talk.length * 1300))
  }
  const live = call && shown < call.talk.length
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 rounded-2xl bg-[#2b1a14] px-5 py-3.5 text-white">
        <span className="flex h-6 items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-full w-1 rounded-full bg-[var(--c)] ${live ? 'voice-bar' : 'scale-y-[0.25]'}`} style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </span>
        <p className="font-semibold">{!call ? 'Phone’s ringing. Who is it?' : live ? 'On a call' : 'Call finished'}</p>
      </div>
      <ul className="flex flex-1 flex-col justify-end gap-2 overflow-y-auto py-3" aria-live="polite" data-lenis-prevent>
        {call?.talk.slice(0, shown).map(([who, line]) => (
          <li key={line} className={`demo-pop max-w-[82%] rounded-3xl px-4 py-2.5 text-[15px] leading-snug ${who === 'ai' ? 'self-end bg-[var(--c-ink)] text-white' : 'self-start bg-[#f6f0ea]'}`}>
            <span className="sr-only">{who === 'ai' ? 'AI agent: ' : 'Guest: '}</span>
            {line}
          </li>
        ))}
      </ul>
      <div className="min-h-8">{sent && <Handoff text={`Order #${sent} taken.`} action="See the kitchen" onClick={() => goTo('kitchen')} />}</div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a caller">
        {calls.map((c) => (
          <button key={c.label} type="button" aria-pressed={call === c} onClick={() => start(c)} className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition active:scale-95 ${call === c ? 'bg-[var(--c-ink)] text-white' : 'bg-[var(--c-soft)]'}`}>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// The rider's route, as a cubic curve: P0, P1, P2, P3 on a 400×220 map.
const route = [[45, 175], [150, 20], [240, 250], [355, 50]]
const along = (t, axis) => {
  const [a, b, c, d] = route.map((p) => p[axis])
  const u = 1 - t
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
}

export function RidersDemo({ orders, advance, goTo }) {
  const order = orders.find((o) => o.status === 'ready')
  const [pos, setPos] = useState(0)
  const [last, setLast] = useState(null)
  const t = pos / 100
  const move = (e) => {
    const v = Number(e.target.value)
    if (v >= 100 && order) {
      advance(order.id, 'done')
      setLast(order.id)
      setPos(0)
      return
    }
    if (last) setLast(null)
    setPos(v)
  }
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="min-h-0 flex-1 overflow-hidden rounded-2xl bg-[#e6f4e4]">
        <svg viewBox="0 0 400 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="#cfe8cb">
            <rect x="60" y="20" width="70" height="50" rx="10" /><rect x="170" y="30" width="60" height="40" rx="10" />
            <rect x="110" y="140" width="60" height="55" rx="10" /><rect x="265" y="125" width="90" height="60" rx="10" />
          </g>
          <path d={`M${route[0]} C${route[1]} ${route[2]} ${route[3]}`} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
          <path d={`M${route[0]} C${route[1]} ${route[2]} ${route[3]}`} fill="none" stroke="var(--c-ink)" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray={`${pos} 100`} opacity={pos ? 1 : 0} />
          <text x={route[0][0]} y={route[0][1] + 10} fontSize="28" textAnchor="middle">🏪</text>
          <text x={route[3][0]} y={route[3][1] + 8} fontSize="28" textAnchor="middle">🏠</text>
          <g transform={`translate(${along(t, 0)} ${along(t, 1)})`}>
            <circle r="19" fill="var(--c)" stroke="#fff" strokeWidth="4" />
            <text fontSize="20" textAnchor="middle" y="7">🛵</text>
          </g>
        </svg>
      </div>
      <div className="min-h-8" role="status">
        {last ? (
          <Handoff text={`Order #${last} delivered.`} action="See the loyalty stamp" onClick={() => goTo('loyalty')} />
        ) : order ? (
          <p className="text-[15px] font-semibold">Order #{order.id} is ready. Drag the rider to the door.</p>
        ) : (
          <Handoff text="Test ride: no order is ready yet." action="Check the kitchen" onClick={() => goTo('kitchen')} />
        )}
      </div>
      <input type="range" min="0" max="100" value={pos} onChange={move} aria-label="Move the rider along the route" className="h-11 w-full cursor-grab accent-[var(--c-ink)] active:cursor-grabbing" />
    </div>
  )
}
