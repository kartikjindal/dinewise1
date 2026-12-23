'use client'

import { Heart } from '../Icons'
import { useState } from 'react'
import { DishPhoto, Screen } from './Screen'
import { dishes } from '@/data/products'

const chip = (on) =>
  `min-h-11 rounded-xl px-4 text-[15px] font-semibold transition active:scale-95 ${on ? 'bg-[var(--c-ink)] text-white' : 'bg-[var(--c-soft)]'}`

const photoOf = Object.fromEntries(dishes.map((d) => [d.id, d.photo]))

const themes = [
  { name: 'Tomato', bg: '#c8321f', soft: '#ffe9e3' },
  { name: 'Basil', bg: '#22683a', soft: '#e6f4e4' },
  { name: 'Berry', bg: '#8a1f5c', soft: '#fde6f1' },
  { name: 'Ink', bg: '#23232b', soft: '#ececf2' },
]

export function SiteDemo() {
  const [name, setName] = useState('')
  const [theme, setTheme] = useState(themes[0])
  const shown = name.trim() || 'Your Restaurant'
  const slug = shown.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourrestaurant'
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="demo-site-name" className="sr-only">Your restaurant’s name</label>
        <input
          id="demo-site-name"
          value={name}
          maxLength={24}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your restaurant’s name"
          autoComplete="off"
          className="min-h-12 min-w-0 flex-1 basis-52 rounded-xl border border-[#2b1a14]/15 bg-[#faf6f2] px-4 text-[16px] font-semibold placeholder:font-normal placeholder:text-[#6b5a52]"
        />
        <div className="flex gap-1" role="group" aria-label="Brand colour">
          {themes.map((t) => (
            <button key={t.name} type="button" aria-label={t.name} aria-pressed={theme === t} onClick={() => setTheme(t)} className="grid h-11 w-11 place-items-center rounded-full">
              <span className={`h-8 w-8 rounded-full transition ${theme === t ? 'ring-2 ring-[#2b1a14] ring-offset-2' : ''}`} style={{ background: t.bg }} />
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl ring-1 ring-black/10">
        <p className="truncate bg-[#ece5de] px-4 py-2 text-center text-sm">{slug}.com</p>
        <div className="flex flex-1 flex-col justify-between p-5 transition-colors duration-500 sm:p-7" style={{ background: theme.soft, color: theme.bg }}>
          <p className="break-words font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-none">{shown}</p>
          <div>
            <p className="max-w-[16rem] text-lg text-[#2b1a14]">Freshly prepared. Order directly from our kitchen.</p>
            <span className="mt-4 inline-block rounded-xl px-6 py-3 font-bold text-white transition-colors duration-500" style={{ background: theme.bg }}>Order online</span>
          </div>
          <div className="grid grid-cols-3 gap-3" aria-hidden="true">{['pizza', 'pasta', 'cake'].map((k) => <DishPhoto key={k} id={photoOf[k]} className="h-20 w-full rounded-xl" />)}</div>
        </div>
      </div>
    </div>
  )
}

const boards = {
  Morning: { bg: '#ffd166', ink: '#3a2600', title: 'Breakfast', items: ['Masala omelette', 'Pancake stack', 'Filter coffee', 'Fresh juice'] },
  Lunch: { bg: '#1f4a2c', ink: '#eaffdf', title: 'Lunch', items: ['Paneer pizza', 'Pesto pasta', 'Smash burger', 'Iced tea'] },
  Night: { bg: '#241540', ink: '#f3eaff', title: 'Evening menu', items: ['Veg momos', 'Loaded fries', 'Tiramisu', 'Cold coffee'] },
}

export function SignageDemo() {
  const [slot, setSlot] = useState('Morning')
  const [out, setOut] = useState({})
  const b = boards[slot]
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex min-h-0 flex-1 flex-col rounded-3xl border-[8px] border-[#2b1a14] p-5 transition-colors duration-700 sm:p-6" style={{ background: b.bg, color: b.ink }}>
        <p key={slot} className="demo-pop font-display text-4xl font-extrabold sm:text-5xl">{b.title}</p>
        <ul className="mt-3 flex flex-1 flex-col justify-around">
          {b.items.map((it) => (
            <li key={it} className="demo-pop">
              <button type="button" aria-pressed={!!out[it]} onClick={() => setOut((o) => ({ ...o, [it]: !o[it] }))} className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-lg font-semibold sm:text-xl">
                <span className={out[it] ? 'line-through opacity-60' : ''}>{it}</span>
                <span className="text-sm">{out[it] ? 'Sold out' : 'Mark sold out'}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Time of day">
        {Object.keys(boards).map((k) => (
          <button key={k} type="button" aria-pressed={slot === k} onClick={() => setSlot(k)} className={chip(slot === k)}>{k}</button>
        ))}
      </div>
    </div>
  )
}

export function LoyaltyDemo({ orders }) {
  const [visits, setVisits] = useState(2)
  const [used, setUsed] = useState(0)
  const delivered = orders.filter((o) => o.status === 'done').length
  const stamps = Math.min(6, visits + delivered - used)
  const full = stamps >= 6
  return (
    <Screen title="Loyalty card" meta={`${stamps} of 6 stamps`} className="gap-3 p-4">
      <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[var(--c-ink)] p-6 text-white">
        <p className="font-display text-2xl font-extrabold">{full ? 'Free dessert earned' : `${6 - stamps} more visits for a free dessert`}</p>
        <ul className="my-4 grid grid-cols-6 gap-2 sm:gap-3" aria-label={`${stamps} of 6 stamps`}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <li key={i} className="grid aspect-square place-items-center rounded-full border-2 border-dashed border-white/50 text-xl sm:text-3xl" aria-hidden="true">
              {i < stamps && <span className="demo-stamp"><svg viewBox="-13 -13 26 26" className="w-[1.1em]"><Heart size={24} color={i === 5 ? '#ffd166' : '#ff8a7a'} /></svg></span>}
            </li>
          ))}
        </ul>
        <p className="text-[15px]">{delivered ? `Includes ${delivered} from the order${delivered > 1 ? 's' : ''} you just delivered.` : 'Orders delivered in the rider demo also add a stamp.'}</p>
      </div>
      {full ? (
        <button type="button" onClick={() => setUsed(visits + delivered)} className="rounded-full bg-[var(--c-ink)] px-6 py-3.5 text-base font-bold text-white transition-transform active:scale-95">Redeem the reward</button>
      ) : (
        <button type="button" onClick={() => setVisits((v) => v + 1)} className="rounded-full bg-[var(--c-ink)] px-6 py-3.5 text-base font-bold text-white transition-transform active:scale-95">Add a visit</button>
      )}
    </Screen>
  )
}

const hours = [
  ['11 am', 6], ['12 pm', 14], ['1 pm', 24], ['2 pm', 17], ['3 pm', 7], ['4 pm', 9],
  ['5 pm', 12], ['6 pm', 18], ['7 pm', 27], ['8 pm', 34], ['9 pm', 29], ['10 pm', 13],
]

export function ReportsDemo({ orders }) {
  const [at, setAt] = useState(9)
  const live = orders.length
  const total = hours.reduce((s, [, n]) => s + n, 0) + live
  const [label, n] = hours[at]
  return (
    <Screen title="Daily report" meta="Today">
      <dl className="grid grid-cols-3 gap-2">
        {[['Orders', total], ['Busiest hour', '8 pm'], ['From your demos', live]].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-[#2b1a14]/12 bg-white px-3 py-2"><dt className="text-[13px] text-[#6b4a40]">{k}</dt><dd className="font-display text-xl font-extrabold tabular-nums">{v}</dd></div>
        ))}
      </dl>
      <div className="mt-4 flex min-h-0 flex-1 items-stretch gap-1 sm:gap-2" role="group" aria-label="Orders by hour">
        {hours.map(([h, v], i) => (
          <button key={h} type="button" onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => setAt(i)} aria-label={`${h}: ${v} orders`} className="group flex flex-1 items-end">
            <span className={`demo-bar w-full rounded-t-lg transition-colors ${i === at ? 'bg-[var(--c-ink)]' : 'bg-[var(--c-soft)] group-hover:bg-[var(--c)]'}`} style={{ height: `${(v / 34) * 100}%`, animationDelay: `${i * 35}ms` }} />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-sm" aria-hidden="true"><span>11 am</span><span>10 pm</span></div>
      <p className="mt-2 min-h-12 text-[15px] leading-snug" aria-live="polite">
        <strong>{label}: {n} orders.</strong> {n >= 27 ? 'Peak hour. Plan extra kitchen staff.' : n <= 9 ? 'Quiet hour. A good time for an offer.' : 'Steady demand.'}
      </p>
    </Screen>
  )
}

const posts = {
  Google: (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <p className="text-sm">yourrestaurant.com › menu</p>
      <p className="mt-1 text-xl font-semibold text-[#1a49b8]">Your Restaurant: order online, direct</p>
      <p className="mt-1 text-[15px]">Wood-fired pizza near you. Open till 11 pm. See today’s menu and offers.</p>
    </div>
  ),
  Instagram: (
    <div className="mx-auto w-full max-w-[250px] overflow-hidden rounded-2xl bg-white shadow-sm">
      <p className="px-4 py-2.5 text-sm font-bold">yourrestaurant</p>
      <DishPhoto id={photoOf.pizza} size={500} className="aspect-[4/3] w-full" />
      <p className="px-4 py-3 text-sm">This weekend: wood-fired pizza, fresh from our oven.</p>
    </div>
  ),
  WhatsApp: (
    <div className="max-w-sm rounded-3xl rounded-bl-md bg-[#dcf8c6] p-5 text-[17px] shadow-sm">
      <p>Hi Meera, it’s been a while. Visit us this week and enjoy a complimentary dessert.</p>
      <p className="mt-3 border-t border-black/10 pt-3 text-center font-bold text-[#0b5c4a]">Book a table</p>
    </div>
  ),
}

export function MarketingDemo() {
  const [tab, setTab] = useState('Google')
  return (
    <Screen title="Campaign preview" meta={tab} className="gap-3 p-4">
      <div className="flex min-h-0 flex-1 flex-col justify-center rounded-2xl bg-[#f0e6de] p-4"><div key={tab} className="demo-pop">{posts[tab]}</div></div>
      <div className="flex flex-wrap items-center gap-2">
        {Object.keys(posts).map((k) => (
          <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={chip(tab === k)}>{k}</button>
        ))}
        <a href="#marketing" className="px-2 py-3 text-[15px] font-semibold underline underline-offset-4 hover:no-underline">All marketing services</a>
      </div>
    </Screen>
  )
}
