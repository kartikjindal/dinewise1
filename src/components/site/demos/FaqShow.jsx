'use client'

import { useState } from 'react'
import Icon from '../Icon'
import { products } from '@/data/products'
import { openPlanner, showCase } from '@/lib/plan'

// What each answer shows under its text. Mouse: react on hover. Touch and keyboard: on click.
const pick = (fn) => ({ onClick: fn, onPointerEnter: (e) => e.pointerType === 'mouse' && fn() })
const box = 'flex h-full flex-col justify-between gap-4 rounded-[22px] bg-white p-4 text-[#2b1a14] sm:p-5'
const cta = 'inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-[#2b1a14] px-5 text-[15px] font-bold text-white transition-transform hover:scale-[1.03] active:scale-95'

/* Vanamo's real numbers: the start and end are orders a month, the middle is its share of the growth. */
const days = [
  { day: 'Day 1', x: 30, y: 122, text: '450 delivery orders a month' },
  { day: 'Day 30', x: 200, y: 76, text: 'About halfway there' },
  { day: 'Day 60', x: 370, y: 24, text: '1,150 delivery orders a month' },
]

export function ResultsShow() {
  const [at, setAt] = useState(2)
  const d = days[at]
  const line = 'M30 122 C95 116 140 98 200 76 S310 34 370 24'
  return (
    <div className={box}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-[15px] text-[#5c4037]">Vanamo, {d.day.toLowerCase()}</p>
        <p key={at} className="demo-pop font-display text-[1.2rem] font-extrabold" aria-live="polite">{d.text}</p>
      </div>
      <svg viewBox="0 0 400 150" className="min-h-0 w-full flex-1" aria-hidden="true">
        <path d="M30 142 H370" stroke="#eadcd2" strokeWidth="2" />
        <path d={`${line} V142 H30 Z`} fill="#ff5a4e" fillOpacity="0.12" className="faq-wipe" style={{ clipPath: `inset(0 ${((370 - d.x) / 340) * 100}% 0 0)` }} />
        <path d={line} fill="none" stroke="#eadcd2" strokeWidth="5" strokeLinecap="round" />
        <path d={line} pathLength="1" fill="none" stroke="#c8321f" strokeWidth="5" strokeLinecap="round" strokeDasharray="1.02" strokeDashoffset={[1.02, 0.52, 0][at]} className="faq-line" />
        {days.map((p, i) => <circle key={p.day} cx={p.x} cy={p.y} r={i === at ? 11 : 7} fill={i <= at ? '#c8321f' : '#d9c6ba'} stroke="#fff" strokeWidth="4" className="play-dot" />)}
      </svg>
      <div className="flex flex-wrap items-center gap-2">
        {days.map((p, i) => (
          <button key={p.day} type="button" aria-pressed={i === at} {...pick(() => setAt(i))} className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors ${i === at ? 'bg-[#c8321f] text-white' : 'bg-[#f6ebe3]'}`}>{p.day}</button>
        ))}
        <button type="button" onClick={() => showCase('vanamo')} className="min-h-11 px-2 text-[15px] font-semibold underline underline-offset-4 hover:no-underline sm:ml-auto">Full results</button>
      </div>
    </div>
  )
}

const route = [
  ['reports', 'Free audit', 'We look at your billing, listings and marketing.'],
  ['crm', 'A short call', 'You tell us your goals. We suggest where to start.'],
  ['check', 'Your plan and price', 'Clear scope and cost before any work begins.'],
]

export function CostShow() {
  const [at, setAt] = useState(0)
  return (
    <div className={box}>
      <ol className="flex flex-1 flex-col justify-evenly gap-1.5">
        {route.map(([icon, name, text], i) => (
          <li key={name}>
            <button type="button" aria-pressed={i === at} {...pick(() => setAt(i))} className={`flex w-full items-center gap-4 rounded-2xl px-3 py-2.5 text-left transition-colors ${i === at ? 'bg-[#ffe6df]' : ''}`}>
              <span className={`grid h-11 w-11 flex-none place-items-center rounded-full transition duration-300 ${i <= at ? 'bg-[#c8321f] text-white' : 'bg-[#f6ebe3] text-[#7a2a1e]'} ${i === at ? 'scale-110' : ''}`}><Icon name={icon} size={20} /></span>
              <span><strong className="block text-[16.5px] leading-tight">{name}</strong><span className="text-[15px] leading-snug text-[#5c4037]">{text}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <button type="button" onClick={() => openPlanner()} className={cta}>Plan your project<Icon name="arrow" size={17} /></button>
    </div>
  )
}

export function StartShow() {
  const [on, setOn] = useState(['pos'])
  const flip = (id) => setOn((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))
  const say = on.length === 0 ? 'Pick one to begin.' : on.length === 1 ? 'One is enough to start.' : `${on.length} services, one team, one system.`
  return (
    <div className={box}>
      <div className="flex flex-1 flex-wrap content-center gap-2" role="group" aria-label="Services">
        {products.map((p) => {
          const is = on.includes(p.id)
          return (
            <button key={p.id} type="button" aria-pressed={is} onClick={() => flip(p.id)} className={`flex min-h-11 items-center gap-2 rounded-full px-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 active:scale-95 ${is ? 'bg-[#c8321f] text-white' : 'bg-[#f6ebe3]'}`}>
              <Icon name={is ? 'check' : p.id} size={17} />{p.name}
            </button>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p key={say} className="demo-pop font-display text-[1.15rem] font-extrabold" aria-live="polite">{say}</p>
        <button type="button" disabled={!on.length} onClick={() => openPlanner(products.find((p) => p.id === on[0]).need)} className={`${cta} disabled:opacity-50`}>Start with this<Icon name="arrow" size={17} /></button>
      </div>
    </div>
  )
}

export function CityShow() {
  const [city, setCity] = useState('')
  const name = city.trim()
  return (
    <div className={`${box} relative isolate items-center justify-center overflow-hidden text-center`}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full" aria-hidden="true">
        {[52, 96, 140, 184].map((r, i) => <circle key={r} cx="200" cy="92" r={r} fill="none" stroke="#c8321f" strokeOpacity="0.28" strokeWidth="2" className="faq-ping" style={{ animationDelay: `${i * 0.45}s` }} />)}
      </svg>
      <span key={name ? 'on' : 'off'} className="demo-pop grid h-16 w-16 flex-none place-items-center rounded-full bg-[#c8321f] text-white shadow-[0_10px_24px_rgb(200_50_31/0.35)]"><Icon name={name ? 'check' : 'riders'} size={30} /></span>
      <p className="w-full break-words font-display text-[1.45rem] font-extrabold leading-tight" aria-live="polite">{name ? `${name}? If it’s in India, yes.` : 'Where is your restaurant?'}</p>
      <input value={city} onChange={(e) => setCity(e.target.value)} maxLength={28} placeholder="Type your city" aria-label="Your city" className="h-12 w-full max-w-[300px] rounded-full border-[1.5px] border-[#2b1a14]/25 bg-white px-5 text-center text-[16px] outline-none placeholder:text-[#6b5a50] focus:border-[#c8321f]" />
    </div>
  )
}

const tools = [
  ['Google Ads', 'Reaches people searching for a place to eat nearby.'],
  ['Meta Ads', 'Puts your food in front of locals on Instagram and Facebook.'],
  ['Zomato', 'Better photos, tags and offers on your listing.'],
  ['Swiggy', 'The same care for your Swiggy menu and ads.'],
  ['WhatsApp', 'Offers and reminders your guests actually read.'],
  ['HubSpot', 'Keeps every guest’s details in one place.'],
  ['Klaviyo', 'Sends the right message at the right time.'],
  ['GA4', 'Shows which campaigns bring in orders.'],
]

export function ToolsShow() {
  const [at, setAt] = useState(0)
  return (
    <div className={box}>
      <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Platforms">
        {tools.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === at} {...pick(() => setAt(i))} className={`min-h-12 rounded-2xl px-2 font-display text-[16px] font-bold transition duration-200 active:scale-95 ${i === at ? '-translate-y-1 bg-[#c8321f] text-white shadow-[0_10px_20px_rgb(200_50_31/0.3)]' : 'bg-[#f6ebe3]'}`}>{name}</button>
        ))}
      </div>
      <p key={at} className="demo-in min-h-[2.8em] text-[17px] leading-snug" aria-live="polite"><strong>{tools[at][0]}.</strong> {tools[at][1]}</p>
    </div>
  )
}
