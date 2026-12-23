'use client'

import { Home, Scooter, Shop } from '../Icons'
import { useEffect, useRef, useState } from 'react'
import Icon from '../Icon'
import { DishPhoto, Screen } from './Screen'
import { dishes } from '@/data/products'

const rupee = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`
const btn =
  'rounded-xl bg-[var(--c-ink)] px-5 py-3 text-[15px] font-bold text-white transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40'

function useCart(initial = {}) {
  const [cart, setCart] = useState(initial)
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

const types = ['All', ...new Set(dishes.map((d) => d.type))]
const stepper = 'grid h-7 w-7 flex-none place-items-center rounded-lg border border-[#2b1a14]/15 bg-white text-base font-bold leading-none transition-colors hover:bg-[var(--c-soft)]'

export function PosDemo({ place, goTo }) {
  // Opens with a bill in progress, the way a till looks during service.
  const { cart, change, lines, total, clear } = useCart({ pizza: 1, coffee: 2 })
  const [sent, setSent] = useState(null)
  const [type, setType] = useState('All')
  const [pay, setPay] = useState('UPI')
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const add = (id) => {
    setSent(null)
    change(id, 1)
  }
  const send = () => {
    setSent(place(lines, 'Counter'))
    clear()
  }
  return (
    <Screen title="Billing" meta="Table 12, 2 guests" className="">
      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-1 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="flex min-h-0 min-w-0 flex-col gap-2.5 p-3">
          <div className="flex flex-none overflow-x-auto [scrollbar-width:none]" role="group" aria-label="Menu category">
            {types.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`h-8 flex-none rounded-lg px-[7px] text-[13px] font-semibold transition-colors ${type === t ? 'bg-[var(--c-ink)] text-white' : 'hover:bg-[var(--c-soft)]'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 gap-2 max-sm:auto-rows-[104px] max-sm:overflow-y-auto sm:grid-cols-2 sm:grid-rows-3" data-lenis-prevent>
            {dishes.filter((d) => type === 'All' || d.type === type).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => add(d.id)}
                aria-label={`Add ${d.name}, ${rupee(d.price)}`}
                className={`relative flex min-h-0 flex-col overflow-hidden rounded-xl border bg-white text-left transition active:scale-[0.97] ${cart[d.id] ? 'border-[var(--c-ink)] shadow-[0_0_0_1px_var(--c-ink)]' : 'border-[#2b1a14]/12 hover:border-[var(--c-ink)]'}`}
              >
                <DishPhoto id={d.photo} className={`min-h-0 w-full flex-1 ${d.id === 'cake' ? 'object-bottom' : ''}`} />
                <span className="block flex-none px-2 py-1.5 text-[13px] leading-tight">
                  <span className="block truncate font-bold">{d.name}</span>
                  <span className="mt-0.5 block tabular-nums text-[#6b4a40]">{rupee(d.price)}</span>
                </span>
                {cart[d.id] > 0 && (
                  <span key={cart[d.id]} className="demo-pop absolute right-1.5 top-1.5 grid h-6 min-w-6 place-items-center rounded-lg bg-[var(--c-ink)] px-1 text-xs font-bold text-white">
                    {cart[d.id]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col border-l border-[#2b1a14]/12 bg-white p-3 text-[13px]">
          <p className="flex items-baseline justify-between border-b border-[#2b1a14]/12 pb-2"><strong className="text-[15px]">Bill</strong><span className="text-[#6b4a40]">{count} {count === 1 ? 'item' : 'items'}</span></p>
          {sent ? (
            <div role="status" className="demo-pop flex flex-1 flex-col items-center justify-center gap-2 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1f7a4d] text-white"><Icon name="check" size={22} /></span>
              <p className="text-[15px] font-bold leading-snug">Order #{sent} sent to the kitchen</p>
              <button type="button" onClick={() => goTo('kitchen')} className="py-1 text-[14px] font-semibold underline underline-offset-4 hover:no-underline">Open the kitchen screen</button>
            </div>
          ) : (
            <ul className="min-h-0 flex-1 divide-y divide-[#2b1a14]/8 overflow-y-auto" data-lenis-prevent>
              {lines.length === 0 && <li className="py-3 text-[#6b4a40]">Select a dish to add it to the bill.</li>}
              {lines.map((l) => (
                <li key={l.id} className="py-2">
                  <p className="flex justify-between gap-2 font-semibold"><span className="truncate">{l.name}</span><span className="tabular-nums">{rupee(l.qty * l.price)}</span></p>
                  <div className="mt-1 flex items-center gap-2">
                    <button type="button" onClick={() => change(l.id, -1)} aria-label={`Remove one ${l.name}`} className={stepper}>−</button>
                    <span className="min-w-4 text-center font-semibold tabular-nums">{l.qty}</span>
                    <button type="button" onClick={() => add(l.id)} aria-label={`Add one ${l.name}`} className={stepper}>+</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <dl className="space-y-0.5 border-t border-[#2b1a14]/12 pt-2 tabular-nums">
            <div className="flex justify-between text-[#6b4a40]"><dt>Subtotal</dt><dd>{rupee(total)}</dd></div>
            <div className="flex justify-between text-[#6b4a40]"><dt>GST 5%</dt><dd>{rupee(total * 0.05)}</dd></div>
            <div className="flex justify-between pt-0.5 text-[17px] font-extrabold"><dt>Total</dt><dd aria-live="polite">{rupee(total * 1.05)}</dd></div>
          </dl>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-[#f3ebe4] p-1" role="group" aria-label="Payment method">
            {['UPI', 'Card', 'Cash'].map((m) => (
              <button key={m} type="button" aria-pressed={pay === m} onClick={() => setPay(m)} className={`h-7 rounded-lg font-semibold transition-colors ${pay === m ? 'bg-white shadow-[0_1px_3px_rgb(43_26_20/0.2)]' : 'text-[#6b4a40]'}`}>{m}</button>
            ))}
          </div>
          <button type="button" onClick={send} disabled={!lines.length} className="mt-2 h-11 flex-none rounded-xl bg-[var(--c-ink)] text-[14px] font-bold text-white transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40">
            Send to kitchen
          </button>
        </div>
      </div>
    </Screen>
  )
}

export function KitchenDemo({ orders, advance, goTo }) {
  const [ticks, setTicks] = useState({})
  const cooking = orders.filter((o) => o.status === 'cooking')
  const ready = orders.filter((o) => o.status === 'ready').length
  return (
    <Screen title="Kitchen display" meta={`${cooking.length} cooking, ${ready} ready`}>
      {ready > 0 && <Handoff text={`${ready} ready for delivery.`} action="Assign a rider" onClick={() => goTo('riders')} />}
      {cooking.length === 0 ? (
        <div className="grid flex-1 place-content-center justify-items-center gap-4 text-center">
          <p className="max-w-xs text-lg">All orders are complete. Send a new one from billing.</p>
          <button type="button" onClick={() => goTo('pos')} className={btn}>Open billing</button>
        </div>
      ) : (
        <ul className="grid min-h-0 flex-1 auto-rows-max gap-3 overflow-y-auto sm:grid-cols-2" data-lenis-prevent>
          {cooking.map((o) => {
            const done = o.items.every((it) => ticks[`${o.id}-${it.name}`])
            return (
              <li key={o.id} className="demo-pop flex flex-col overflow-hidden rounded-2xl border border-[#2b1a14]/12 bg-white">
                <p className="flex justify-between bg-[var(--c-soft)] px-4 py-2.5 text-[15px] font-bold"><span>Order #{o.id}</span><span className="font-medium">{o.source}</span></p>
                <ul className="flex-1 px-4 py-2">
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
                <button type="button" disabled={!done} onClick={() => advance(o.id, 'ready')} className={`${btn} m-3 mt-0`}>
                  Mark ready
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Screen>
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
        <p className="font-display text-xl font-extrabold leading-tight">{order ? `Order #${order.id}` : 'Order from our menu'}</p>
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
          {order.status === 'cooking' && <button type="button" className={btn} onClick={() => goTo('kitchen')}>Open the kitchen screen</button>}
          {order.status === 'ready' && <button type="button" className={btn} onClick={() => goTo('riders')}>Open the rider app</button>}
          {order.status === 'done' && <button type="button" className={btn} onClick={() => setMine(null)}>Order again</button>}
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-3" data-lenis-prevent>
            {dishes.map((d) => (
              <li key={d.id} className="flex items-center gap-3 border-b border-[#f0e8e1] py-2 text-sm">
                <DishPhoto id={d.photo} size={120} className="h-11 w-11 flex-none rounded-xl" />
                <span className="flex-1 font-semibold leading-tight">{d.name}<br /><span className="font-normal">{rupee(d.price)}</span></span>
                <button type="button" onClick={() => change(d.id, 1)} aria-label={`Add ${d.name}`} className="min-h-9 min-w-14 rounded-xl bg-[var(--c-soft)] px-3 font-bold transition active:scale-90">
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
              {count ? `Order ${count} for ${rupee(total)}` : 'Add a dish to order'}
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
      ['ai', 'Thank you. Your order is with the kitchen now.'],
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
    <Screen title="AI phone agent" meta={!call ? 'Ready' : live ? 'On a call' : 'Call ended'}>
      <div className="flex items-center gap-3 rounded-2xl border border-[#2b1a14]/12 bg-white px-4 py-3">
        <span className="flex h-6 items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-full w-1 rounded-full bg-[var(--c)] ${live ? 'voice-bar' : 'scale-y-[0.25]'}`} style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </span>
        <p className="text-[15px] font-semibold">{!call ? 'Choose a caller below to hear a sample call.' : live ? 'The agent is speaking with a guest.' : 'The call is complete.'}</p>
      </div>
      <ul className="flex flex-1 flex-col justify-end gap-2 overflow-y-auto py-3" aria-live="polite" data-lenis-prevent>
        {call?.talk.slice(0, shown).map(([who, line]) => (
          <li key={line} className={`demo-pop max-w-[82%] rounded-3xl px-4 py-2.5 text-[15px] leading-snug ${who === 'ai' ? 'self-end bg-[var(--c-ink)] text-white' : 'self-start border border-[#2b1a14]/12 bg-white'}`}>
            <span className="sr-only">{who === 'ai' ? 'AI agent: ' : 'Guest: '}</span>
            {line}
          </li>
        ))}
      </ul>
      <div className="min-h-8">{sent && <Handoff text={`Order #${sent} taken.`} action="See the kitchen" onClick={() => goTo('kitchen')} />}</div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a caller">
        {calls.map((c) => (
          <button key={c.label} type="button" aria-pressed={call === c} onClick={() => start(c)} className={`min-h-11 rounded-xl px-4 text-[14px] font-semibold transition active:scale-95 ${call === c ? 'bg-[var(--c-ink)] text-white' : 'bg-[var(--c-soft)]'}`}>
            {c.label}
          </button>
        ))}
      </div>
    </Screen>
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
    <Screen title="Rider app" meta={order ? `Order #${order.id}, ${Math.max(1, Math.round(12 * (1 - t)))} min away` : 'No active order'} className="gap-2 p-4">
      <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-[#2b1a14]/12 bg-[#e6f4e4]">
        <svg viewBox="0 0 400 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="#cfe8cb">
            <rect x="60" y="20" width="70" height="50" rx="10" /><rect x="170" y="30" width="60" height="40" rx="10" />
            <rect x="110" y="140" width="60" height="55" rx="10" /><rect x="265" y="125" width="90" height="60" rx="10" />
          </g>
          <path d={`M${route[0]} C${route[1]} ${route[2]} ${route[3]}`} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
          <path d={`M${route[0]} C${route[1]} ${route[2]} ${route[3]}`} fill="none" stroke="var(--c-ink)" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray={`${pos} 100`} opacity={pos ? 1 : 0} />
          <g transform={`translate(${route[0][0]} ${route[0][1] + 12}) scale(1.15)`}><Shop /></g>
          <g transform={`translate(${route[3][0]} ${route[3][1] + 12}) scale(1.15)`}><Home color="#2f80ff" /></g>
          <g transform={`translate(${along(t, 0)} ${along(t, 1)})`}>
            <circle r="19" fill="var(--c)" stroke="#fff" strokeWidth="4" />
            <g transform="translate(1 11) scale(0.4)"><Scooter color="#fff" /></g>
          </g>
        </svg>
      </div>
      <div className="min-h-8" role="status">
        {last ? (
          <Handoff text={`Order #${last} delivered.`} action="See the loyalty stamp" onClick={() => goTo('loyalty')} />
        ) : order ? (
          <p className="text-[15px] font-semibold">Order #{order.id} is ready. Drag the slider to deliver it.</p>
        ) : (
          <Handoff text="No order is ready yet." action="Check the kitchen" onClick={() => goTo('kitchen')} />
        )}
      </div>
      <input type="range" min="0" max="100" value={pos} onChange={move} aria-label="Move the rider along the route" className="h-11 w-full cursor-grab accent-[var(--c-ink)] active:cursor-grabbing" />
    </Screen>
  )
}
