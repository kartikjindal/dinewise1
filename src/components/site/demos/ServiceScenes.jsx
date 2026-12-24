'use client'

import { useState } from 'react'
import Icon from '../Icon'
import { Handset, Heart, Home, Scooter, Shop } from '../Icons'
import { DishPhoto } from './Screen'
import { dishes } from '@/data/products'

/**
 * One small working picture per service, each with its own look. `done(i)` says whether
 * update i has happened and `tap(i)` makes it happen (or undoes it), which also tells the
 * connected services.
 */

// Mouse: react on hover. Touch and keyboard: on click.
const pick = (fn) => ({ onClick: fn, onPointerEnter: (e) => e.pointerType === 'mouse' && fn() })
const dish = (id) => dishes.find((d) => d.id === id)
const press = 'transition-transform duration-200 hover:scale-[1.04] active:scale-95'

function Pos({ done, tap }) {
  const [way, setWay] = useState('UPI')
  const paid = done(1)
  return (
    <div className="flex h-full items-center justify-center gap-4 bg-[#ff9a88] p-4 sm:gap-7">
      <div className="scene-bill relative w-[178px] flex-none bg-white px-4 pb-6 pt-4 text-[14px] sm:w-[200px]">
        <p className="text-center font-display text-[17px] font-extrabold">Table 6</p>
        <p className="border-b border-dashed border-[#2b1a14]/35 pb-2 text-center text-[13px] text-[#6b4a40]">GST bill</p>
        <ul className="space-y-1.5 py-2.5">
          {[['Paneer pizza', '₹320'], ['Smash burger', '₹240'], ['GST 5%', '₹28']].map(([a, b]) => <li key={a} className="flex justify-between"><span>{a}</span><span>{b}</span></li>)}
        </ul>
        <p className="flex justify-between border-t border-dashed border-[#2b1a14]/35 pt-2 font-display text-[18px] font-extrabold"><span>Total</span><span>₹588</span></p>
        {paid && <span className="demo-stamp absolute left-1/2 top-[44%] -ml-[52px] w-[104px] -rotate-12 rounded-lg border-[3px] border-[#17603c] bg-white/90 text-center font-display text-[24px] font-extrabold text-[#17603c]">PAID</span>}
      </div>
      <div className="flex w-[118px] flex-col gap-2 sm:w-[140px]">
        {['UPI', 'Card', 'Cash'].map((w) => (
          <button key={w} type="button" aria-pressed={w === way} {...pick(() => setWay(w))} className={`min-h-11 rounded-2xl px-4 text-left text-[16px] font-bold transition-colors ${w === way ? 'bg-[#2b1a14] text-white' : 'bg-white/75'}`}>{w}</button>
        ))}
        <button type="button" onClick={() => tap(1)} className={`mt-1 min-h-12 rounded-2xl bg-[#a52614] px-2 text-[15px] font-bold text-white ${press}`}>{paid ? 'New bill' : `Take ${way}`}</button>
      </div>
    </div>
  )
}

const tickets = [
  { no: '#1046', from: 'Counter', wait: '14 min', items: ['Pesto pasta', 'Veg momos', 'Cold coffee'], late: true },
  { no: '#1048', from: 'App', wait: '6 min', items: ['Paneer pizza', 'Tiramisu'] },
  { no: '#1049', from: 'Phone', wait: '2 min', items: ['Smash burger'] },
]

function Kitchen({ done, tap }) {
  return (
    <div className="grid h-full grid-cols-3 gap-2 bg-[#24140f] p-3 sm:gap-3 sm:p-5">
      {tickets.map((t, i) => {
        const ready = done(i)
        return (
          <button key={t.no} type="button" onClick={() => tap(i)} style={{ animationDelay: `${i * 70}ms` }} className="scene-rise flex min-w-0 flex-col overflow-hidden rounded-2xl bg-[#fffaf3] text-left transition-transform duration-200 hover:-translate-y-1.5">
            <span className={`block px-2.5 py-2 text-white transition-colors sm:px-3.5 ${ready ? 'bg-[#17734a]' : t.late ? 'bg-[#b52a17]' : 'bg-[#8a5200]'}`}>
              <strong className="block font-display text-[17px] leading-tight">{t.no}</strong>
              <span className="block text-[13px]">{t.from}, {t.wait}</span>
            </span>
            <span className="flex flex-1 flex-col gap-2 px-2.5 py-3 text-[14px] leading-tight sm:px-3.5 sm:text-[15px]">
              {t.items.map((x) => <span key={x} className={ready ? 'line-through opacity-65' : ''}>{x}</span>)}
            </span>
            <span className={`m-2 rounded-xl py-2.5 text-center text-[14px] font-bold ${ready ? 'bg-[#dcf1e4] text-[#17603c]' : 'bg-[#2b1a14] text-white'}`}>{ready ? 'Ready' : 'Mark ready'}</span>
          </button>
        )
      })}
    </div>
  )
}

function App({ done, tap }) {
  const [at, setAt] = useState('pizza')
  const d = dish(at)
  const sent = done(0)
  return (
    <div className="flex h-full items-end justify-center gap-4 bg-[#ffb9cb] px-4 sm:gap-8">
      <div className="scene-rise h-[290px] w-[178px] flex-none overflow-hidden rounded-t-[30px] border-[7px] border-b-0 border-[#2b1a14] bg-white">
        <div key={at} className="demo-in"><DishPhoto id={d.photo} size={400} className="h-[122px] w-full" /></div>
        <div className="p-3">
          <p className="font-display text-[17px] font-extrabold leading-tight">{d.name}</p>
          <p className="text-[15px] text-[#5c4037]">₹{d.price}</p>
          <button type="button" onClick={() => tap(0)} className={`mt-3 min-h-11 w-full rounded-full text-[15px] font-bold text-white ${sent ? 'bg-[#17734a]' : 'bg-[#c2215a]'} ${press}`}>{sent ? 'Order accepted' : 'Order now'}</button>
          <div className="mt-3 flex gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${sent && i < 2 ? 'bg-[#17734a]' : 'bg-[#eadcd2]'}`} />)}</div>
        </div>
      </div>
      <div className="grid self-center">
        {['pizza', 'burger', 'pasta'].map((id) => (
          <button key={id} type="button" aria-pressed={id === at} {...pick(() => setAt(id))} className={`mb-2.5 flex items-center gap-2.5 rounded-full p-1.5 pr-3 text-left text-[14px] font-bold leading-tight transition duration-200 sm:pr-5 sm:text-[15px] ${id === at ? 'bg-white shadow-[0_8px_18px_rgb(43_26_20/0.16)]' : 'bg-white/45'}`}>
            <DishPhoto id={dish(id).photo} size={100} className="h-11 w-11 flex-none rounded-full" />{dish(id).name}
          </button>
        ))}
      </div>
    </div>
  )
}

function Site({ done, tap }) {
  const [page, setPage] = useState('Order')
  const book = page === 'Book'
  const row = book ? 2 : 1
  const sent = done(row)
  return (
    <div className="flex h-full flex-col bg-[#bcd6ff] px-4 pt-5 sm:px-8">
      <div className="scene-rise flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_16px_34px_rgb(20_50_110/0.25)]">
        <div className="flex h-9 flex-none items-center gap-1.5 bg-[#e8eefb] px-3">
          {['#e2604f', '#e8b23a', '#4fae6a'].map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
          <span className="ml-2 flex-1 rounded-full bg-white px-3 py-0.5 text-[13px] text-[#3f4a63]">yourrestaurant.in</span>
        </div>
        <div className="flex flex-none items-center justify-between px-4 py-1.5">
          <strong className="font-display text-[16px]">Your café</strong>
          <span className="flex gap-1">
            {['Order', 'Book'].map((x) => <button key={x} type="button" aria-pressed={x === page} {...pick(() => setPage(x))} className={`min-h-9 rounded-full px-3.5 text-[14px] font-bold transition-colors ${x === page ? 'bg-[#1d4fa8] text-white' : 'text-[#1d3a70]'}`}>{x}</button>)}
          </span>
        </div>
        <div className="relative flex-1">
          <div key={page} className="demo-in absolute inset-0"><DishPhoto id={dish(book ? 'coffee' : 'pasta').photo} size={800} className="h-full w-full" /></div>
          <div className="absolute inset-0 flex flex-col justify-end gap-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 text-white">
            <p className="font-display text-[21px] font-extrabold leading-tight">{book ? 'A table for tonight?' : 'Fresh pasta, made today.'}</p>
            <button type="button" onClick={() => tap(row)} className={`min-h-11 self-start rounded-full px-5 text-[15px] font-bold ${sent ? 'bg-[#17734a]' : 'bg-[#1d4fa8]'} ${press}`}>
              {book ? (sent ? 'Booked for 8:30 pm' : 'Book for 8:30 pm') : sent ? 'Order sent to the kitchen' : 'Order now, ₹290'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Calls({ done, tap }) {
  const live = done(0)
  return (
    <div className="flex h-full flex-col bg-[#0c5a51] p-4 text-white sm:p-5">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => tap(0)} aria-label={live ? 'End the call' : 'Answer the call'} className={`relative grid flex-none place-items-center rounded-full transition-all duration-300 hover:scale-105 ${live ? 'h-12 w-12 bg-[#b52a17]' : 'h-20 w-20 bg-[#15946b]'}`}>
          {!live && <span className="scene-ping absolute inset-0 rounded-full bg-[#5fe0b4]" aria-hidden="true" />}
          <svg viewBox="-14 -14 28 28" className={`relative w-1/2 ${live ? 'rotate-[135deg]' : 'scene-ring'}`} aria-hidden="true"><Handset size={24} /></svg>
        </button>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[19px] font-extrabold leading-tight">{live ? 'AI agent is on the call' : 'Incoming call'}</p>
          <p className="text-[15px] text-white/85">{live ? 'Taking the order' : 'Tap to let the AI answer'}</p>
        </div>
        <svg viewBox="0 0 74 40" className="w-[74px] flex-none" aria-hidden="true">
          {[14, 26, 36, 20, 32, 24, 12].map((h, i) => <rect key={i} x={i * 11} y={20 - h / 2} width="6" height={h} rx="3" fill="#8df0cf" opacity={live ? 1 : 0.35} className={live ? 'voice-bar' : ''} style={{ transformOrigin: `${i * 11 + 3}px 20px`, animation: live ? `voice-bar 0.5s ${i * 0.09}s ease-in-out infinite alternate` : 'none' }} />)}
        </svg>
      </div>
      {live ? (
        <div className="play-in mt-4 flex flex-1 flex-col justify-end gap-2.5 text-[15px] leading-snug">
          <p className="max-w-[84%] self-start rounded-2xl rounded-bl-md bg-white/15 px-4 py-2.5">Two paneer pizzas for delivery, please.</p>
          <p className="max-w-[84%] self-end rounded-2xl rounded-br-md bg-[#8df0cf] px-4 py-2.5 text-[#063b34]">Of course. That is ₹640. Same address as last time?</p>
          <p className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 font-bold text-[#2b1a14]">Order #1052, 2 × Paneer pizza<Icon name="check" size={20} className="flex-none text-[#17734a]" /></p>
        </div>
      ) : (
        <ul className="mt-4 grid flex-1 content-end gap-2 text-[15px] font-semibold">
          {['Takes orders, dish by dish', 'Books tables', 'Passes the call to your team'].map((t) => <li key={t} className="flex items-center gap-2.5 rounded-xl bg-white/12 px-4 py-2.5"><Icon name="check" size={18} className="text-[#8df0cf]" />{t}</li>)}
        </ul>
      )}
    </div>
  )
}

const road = 'M70 184 H190 Q210 184 210 164 V128 Q210 108 230 108 H338 Q350 108 350 98 V96'

function Riders({ done, tap }) {
  const there = done(0)
  return (
    <div className="relative h-full overflow-hidden bg-[#d3ebcd]">
      <svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-60 184 H480 M210 -20 V320 M-60 108 H480 M350 -20 V320 M70 -20 V320" stroke="#fff" strokeWidth="22" />
        <rect x="92" y="126" width="98" height="40" rx="12" fill="#a9d6a1" /><rect x="232" y="126" width="98" height="40" rx="12" fill="#bfe0ee" /><rect x="92" y="14" width="98" height="74" rx="12" fill="#ecdcc6" /><rect x="232" y="14" width="98" height="74" rx="12" fill="#ecdcc6" />
        <path d={road} fill="none" stroke="#17734a" strokeWidth="7" strokeLinecap="round" strokeDasharray="2 14" />
        <g transform="translate(70 176) scale(1.6)"><Shop /></g>
        <g transform="translate(350 97) scale(1.5)"><Home /></g>
        <g className="scene-rider" style={{ offsetPath: `path('${road}')`, offsetDistance: there ? '96%' : '45%', offsetRotate: '0deg' }}><g transform="translate(0 8) scale(0.72)"><Scooter /></g></g>
      </svg>
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-white p-2.5 pl-4 shadow-[0_10px_24px_rgb(20_60_30/0.2)]">
        <p className="min-w-0 flex-1 leading-tight"><strong key={there} className="demo-pop block font-display text-[17px]">{there ? 'Delivered to Meera' : '12 minutes away'}</strong><span className="text-[14px] text-[#5c4037]">Arjun, order #1048</span></p>
        <button type="button" onClick={() => tap(0)} className={`min-h-11 flex-none rounded-full bg-[#17603c] px-4 text-[15px] font-bold text-white ${press}`}>{there ? 'Start again' : 'Deliver it'}</button>
      </div>
    </div>
  )
}

const boards = { Breakfast: ['coffee', 'cake', 'momo'], Lunch: ['burger', 'pasta', 'cake'], Dinner: ['pizza', 'momo', 'cake'] }

function Signage({ done, tap }) {
  const [time, setTime] = useState('Lunch')
  const back = done(2)
  return (
    <div className="flex h-full flex-col items-center bg-[#34245e] p-4 text-white">
      <div className="scene-rise flex min-h-0 w-full max-w-[470px] flex-1 flex-col rounded-2xl border-[6px] border-[#120b25] bg-[#1d1338] p-3 shadow-[0_0_44px_rgb(170_130_255/0.4)]">
        <p className="flex items-baseline justify-between"><strong key={time} className="demo-pop font-display text-[20px]">{time} menu</strong><span className="text-[13px] text-white/80">Every screen</span></p>
        <div key={time} className="demo-in mt-2 grid min-h-0 flex-1 grid-cols-3 gap-2.5">
          {boards[time].map((id) => {
            const d = dish(id)
            const out = id === 'cake' && !back
            return (
              <div key={id} className="flex min-h-0 flex-col text-[14px] leading-tight">
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl">
                  <DishPhoto id={d.photo} size={300} className={`absolute inset-0 h-full w-full transition ${out ? 'opacity-35 grayscale' : ''}`} />
                  {out && <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-[#b52a17] py-1 text-center text-[13px] font-bold">Sold out</span>}
                </div>
                <p className="mt-1.5 truncate font-semibold">{d.name}</p><p className="text-[#ffd98a]">₹{d.price}</p>
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-3 flex w-full max-w-[470px] flex-wrap items-center justify-between gap-2">
        <span className="flex gap-1">{Object.keys(boards).map((x) => <button key={x} type="button" aria-pressed={x === time} {...pick(() => setTime(x))} className={`min-h-10 rounded-full px-3 text-[14px] font-bold transition-colors ${x === time ? 'bg-white text-[#34245e]' : 'bg-white/12'}`}>{x}</button>)}</span>
        <button type="button" onClick={() => tap(2)} className={`min-h-10 rounded-full bg-[#ffd98a] px-3.5 text-[14px] font-bold text-[#2b1a14] max-sm:w-full ${press}`}>{back ? 'Tiramisu sold out' : 'Tiramisu is back'}</button>
      </div>
    </div>
  )
}

function Loyalty({ done, tap }) {
  const claimed = done(1)
  const stamps = claimed ? 6 : done(0) ? 5 : 4
  const next = () => {
    if (!done(0)) tap(0)
    else if (!claimed) tap(1)
    else {
      tap(0)
      tap(1)
    }
  }
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#8c1a3b] p-4">
      <div className="scene-tilt w-full max-w-[370px] rounded-3xl bg-[#ffe9ee] p-5 shadow-[0_20px_40px_rgb(0_0_0/0.3)]">
        <p className="flex items-baseline justify-between"><strong className="font-display text-[21px]">Meera’s card</strong><span className="text-[15px] font-semibold text-[#8c1a3b]">{stamps} of 6</span></p>
        <div className="mt-3 grid grid-cols-6 gap-1.5 sm:gap-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n} className={`grid aspect-square place-items-center rounded-full ${n <= stamps ? 'bg-[#8c1a3b]' : 'border-2 border-dashed border-[#8c1a3b]/45'}`}>
              {n <= stamps ? <svg key="on" viewBox="-14 -14 28 28" className="demo-pop w-[62%]" aria-hidden="true"><Heart size={22} color="#ffb3c4" /></svg> : <span className="text-[14px] font-bold text-[#8c1a3b]">{n}</span>}
            </span>
          ))}
        </div>
        <p key={stamps} className="demo-pop mt-3.5 text-[16px] font-semibold">{['Two more visits to a free dessert.', 'One more visit to go.', 'Free dessert unlocked!'][stamps - 4]}</p>
      </div>
      <button type="button" onClick={next} className={`min-h-12 rounded-full bg-white px-6 text-[16px] font-bold text-[#8c1a3b] ${press}`}>{claimed ? 'Start again' : 'Add a visit'}</button>
    </div>
  )
}

// Orders per hour on a sample day; they add up to 112.
const hours = [['12 pm', 9], ['1 pm', 16], ['2 pm', 11], ['5 pm', 8], ['6 pm', 10], ['7 pm', 17], ['8 pm', 26], ['9 pm', 15]]

function Reports({ done, tap }) {
  const [at, setAt] = useState(6)
  const more = done(0)
  const sales = hours.map(([h, n], i) => [h, i === 6 && more ? n + 1 : n])
  return (
    <div className="flex h-full flex-col bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="leading-tight"><span className="text-[14px] text-[#4b4a68]">Sales today</span><strong key={more} className="demo-pop block font-display text-[30px] font-extrabold text-[#2d2f86]">{more ? '₹48,810' : '₹48,250'}</strong></p>
        <button type="button" onClick={() => tap(0)} className={`min-h-11 rounded-full bg-[#2d2f86] px-4 text-[14px] font-bold text-white ${press}`}>{more ? 'Undo the sale' : 'Add a ₹560 sale'}</button>
      </div>
      <div className="mt-2 flex min-h-0 flex-1 items-stretch gap-1.5 sm:gap-2.5" role="group" aria-label="Orders by hour">
        {sales.map(([h, n], i) => (
          <button key={h} type="button" aria-pressed={i === at} aria-label={`${h}, ${n} orders`} {...pick(() => setAt(i))} className="flex min-w-0 flex-1 flex-col justify-end">
            <span className={`text-center text-[14px] font-bold text-[#2d2f86] ${i === at ? '' : 'opacity-0'}`}>{n}</span>
            <span className="demo-bar block rounded-t-lg transition-colors" style={{ height: `${n * 2.9 + 8}%`, background: i === at ? '#5b6cff' : '#d5d9ff', transformOrigin: 'bottom', animationDelay: `${i * 35}ms` }} />
            <span className="border-t-2 border-[#2d2f86]/20 pt-1 text-center text-[13px] text-[#4b4a68]">{h.split(' ')[0]}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-[15px]"><strong>{sales[at][0]}:</strong> {sales[at][1]} orders{at === 6 ? ', the busiest hour.' : '.'}</p>
    </div>
  )
}

function Marketing({ done, tap }) {
  const [at, setAt] = useState(1)
  const live = [!done(0), done(1), done(2)][at]
  const go = [['Pause the ad', 'Turn it on'], ['Unpublish', 'Post it now'], ['Undo', 'Send to regulars']][at][live ? 0 : 1]
  return (
    <div className="flex h-full flex-col bg-[#ffc869] p-4">
      <div className="flex justify-center gap-1.5">
        {['Google', 'Instagram', 'WhatsApp'].map((x, i) => <button key={x} type="button" aria-pressed={i === at} {...pick(() => setAt(i))} className={`min-h-10 rounded-full px-3.5 text-[14.5px] font-bold transition-colors ${i === at ? 'bg-[#2b1a14] text-white' : 'bg-white/55'}`}>{x}</button>)}
      </div>
      <div key={at} className="demo-in grid min-h-0 flex-1 place-items-center py-2.5">
        {at === 0 && (
          <div className="w-full max-w-[380px] rounded-2xl bg-white p-4 text-[15px] leading-snug shadow-[0_12px_26px_rgb(90_50_0/0.2)]">
            <p className="rounded-full border border-[#2b1a14]/20 px-4 py-2 text-[#4a3a33]">pizza near me</p>
            <p className="mt-3 text-[13px] font-bold text-[#5c4037]">Sponsored</p>
            <p className="text-[18px] font-semibold text-[#1a4fb0]">Your café: weekend pizza offer</p>
            <p className="text-[#4a3a33]">Order direct or book a table for tonight.</p>
          </div>
        )}
        {at === 1 && (
          <div className="flex h-full max-h-[170px] w-full max-w-[350px] overflow-hidden rounded-2xl bg-white shadow-[0_12px_26px_rgb(90_50_0/0.2)]">
            <DishPhoto id={dish('burger').photo} size={400} className="h-full w-[48%] flex-none" />
            <div className="flex flex-col justify-center gap-1.5 p-4 text-[15px] leading-snug"><strong>yourcafe</strong><span>The new menu is here. Come hungry.</span><svg viewBox="-14 -14 28 28" width="26" aria-hidden="true"><Heart size={24} color={live ? '#e0245e' : '#d9c6ba'} /></svg></div>
          </div>
        )}
        {at === 2 && (
          <div className="w-full max-w-[350px] rounded-2xl bg-[#e9dfd3] p-4 text-[15px] leading-snug shadow-[0_12px_26px_rgb(90_50_0/0.2)]">
            <p className="ml-auto max-w-[92%] rounded-2xl rounded-br-md bg-[#d8f7c6] px-4 py-3">Hi Kabir, we miss you! Your next coffee is on us this week.</p>
            {live && <p className="demo-in mt-2 w-fit rounded-2xl rounded-bl-md bg-white px-4 py-2.5">See you on Friday!</p>}
          </div>
        )}
      </div>
      <button type="button" onClick={() => tap(at)} className={`min-h-11 self-center rounded-full px-6 text-[15px] font-bold text-white ${live ? 'bg-[#17603c]' : 'bg-[#a52614]'} ${press}`}>{go}</button>
    </div>
  )
}

export const scenes = { pos: Pos, kitchen: Kitchen, app: App, site: Site, calls: Calls, riders: Riders, signage: Signage, loyalty: Loyalty, reports: Reports, marketing: Marketing }

// What to try in each one.
export const hints = {
  pos: 'Pick a way to pay, then take the payment.',
  kitchen: 'Tap an order when it is ready.',
  app: 'Choose a dish and order it.',
  site: 'Order a dish or book a table.',
  calls: 'Answer the call to hear it take an order.',
  riders: 'Send the rider to the guest’s door.',
  signage: 'Change the menu on every screen at once.',
  loyalty: 'Add visits to earn a free dessert.',
  reports: 'Point at an hour to see its orders.',
  marketing: 'See a campaign on each channel.',
}
