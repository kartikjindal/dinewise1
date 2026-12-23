'use client'

import { useRef, useState } from 'react'
import Icon from '../Icon'
import { DishPhoto } from './Screen'
import { dishes } from '@/data/products'

// One hands-on example per marketing service. All of it is sample data.
// The parent sets --c-ink (dark) and --c-soft (pale) to the service's colour.
const chip = (on) =>
  `min-h-11 rounded-full px-4 text-[15px] font-semibold transition active:scale-95 ${on ? 'bg-[var(--c-ink)] text-white' : 'bg-[var(--c-soft)] hover:-translate-y-0.5'}`
const Heart = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21C5 15.5 2 12 2 8a5.2 5.2 0 0 1 10-2 5.2 5.2 0 0 1 10 2c0 4-3 7.500-10 13z" /></svg>
)
// Mouse: react on hover. Touch and keyboard: react on click.
const pick = (fn) => ({ onClick: fn, onPointerEnter: (e) => e.pointerType === 'mouse' && fn() })

/* ---------- Ads: drag the circle to set how far the ad reaches ---------- */
const guests = Array.from({ length: 34 }, (_, i) => {
  const turn = i * 2.399
  const r = 26 + (i / 33) * 158
  return { x: +(220 + Math.cos(turn) * r * 1.12).toFixed(1), y: +(150 + Math.sin(turn) * r * 0.78).toFixed(1), d: +(r / 38).toFixed(2) }
})

export function AdsPlay() {
  const [km, setKm] = useState(2)
  const svg = useRef(null)
  const inside = guests.filter((g) => g.d <= km).length
  const drag = (e) => {
    if (e.type === 'pointermove' && !e.buttons) return
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
    const r = Math.hypot((p.x - 220) / 1.12, (p.y - 150) / 0.78)
    setKm(Math.min(5, Math.max(1, Math.round((r / 38) * 2) / 2)))
  }
  return (
    <>
      <svg
        ref={svg} viewBox="0 0 440 300" preserveAspectRatio="xMidYMid slice" onPointerDown={drag} onPointerMove={drag}
        className="min-h-0 w-full flex-1 cursor-grab touch-none rounded-2xl bg-[#f6efe6] active:cursor-grabbing" aria-hidden="true"
      >
        <g stroke="#fff" strokeWidth="13" fill="none"><path d="M-10 92 L450 48 M-10 232 L450 206 M112 -10 L152 310 M330 -10 L302 310" /></g>
        <g fill="#cfe6c3"><rect x="22" y="112" width="74" height="86" rx="12" /><rect x="346" y="226" width="74" height="54" rx="12" /></g>
        <ellipse className="play-ease" cx="220" cy="150" rx={km * 38 * 1.12} ry={km * 38 * 0.78} fill="var(--c)" fillOpacity="0.22" stroke="var(--c-ink)" strokeWidth="2.5" strokeDasharray="7 6" />
        {guests.map((g, i) => (
          <circle key={i} className="play-dot" cx={g.x} cy={g.y} r={g.d <= km ? 6.5 : 4.5} fill={g.d <= km ? 'var(--c-ink)' : '#c9b9ab'} style={{ transitionDelay: `${g.d * 25}ms` }} />
        ))}
        <circle cx="220" cy="150" r="19" fill="var(--c-ink)" stroke="#fff" strokeWidth="4" />
        <path d="M212 148 v9 h16 v-9 M210 147 l2.5 -6 h15 l2.5 6 z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="play-km" className="text-[15px]">Show the ad within</label>
          <output htmlFor="play-km" className="font-display text-xl font-extrabold">{km} km</output>
        </div>
        <input id="play-km" type="range" min="1" max="5" step="0.5" value={km} onChange={(e) => setKm(+e.target.value)} aria-valuetext={`${km} kilometres`} className="own-range" style={{ '--fill': `${((km - 1) / 4) * 100}%`, '--track': 'var(--c-ink)' }} />
        <p className="text-[15px]" aria-live="polite"><strong>{inside} of {guests.length}</strong> sample guests would see it.</p>
      </div>
    </>
  )
}

/* ---------- Social: pick the photo, like the post ---------- */
const posts = [
  { id: 'pizza', text: 'Fresh from the oven. Who are you sharing it with?' },
  { id: 'burger', text: 'Smashed, stacked and ready by 7 pm.' },
  { id: 'coffee', text: 'Your afternoon break, sorted.' },
  { id: 'cake', text: 'Save room. This one is worth it.' },
].map((p) => ({ ...p, photo: dishes.find((d) => d.id === p.id).photo, name: dishes.find((d) => d.id === p.id).name }))

/** Loads the post photos before anyone opens that service, so the first look is not blank. */
export const WarmPhotos = () => (
  <div className="pointer-events-none absolute inset-0 -z-10 opacity-0" aria-hidden="true">
    {posts.map((p) => <DishPhoto key={p.id} id={p.photo} size={900} className="absolute inset-0 h-full w-full" />)}
    {posts.map((p) => <DishPhoto key={p.id} id={p.photo} size={160} className="absolute h-14 w-14" />)}
  </div>
)

export function SocialPlay() {
  const [at, setAt] = useState(0)
  const [likes, setLikes] = useState(248)
  const [hearts, setHearts] = useState([])
  const p = posts[at]
  const like = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const keys = e.clientX === 0 && e.clientY === 0
    const x = keys ? 50 : ((e.clientX - r.left) / r.width) * 100
    const y = keys ? 60 : ((e.clientY - r.top) / r.height) * 100
    setLikes((n) => n + 1)
    setHearts((h) => [...h.slice(-24), ...[0, 1, 2].map((i) => ({ key: `${likes}-${i}`, x, y, dx: (i - 1) * 46, s: 26 + i * 7 }))])
  }
  return (
    <>
      <button type="button" onClick={like} aria-label={`Like the ${p.name} post`} className="group relative min-h-0 flex-1 cursor-pointer overflow-hidden rounded-2xl bg-[#e9ddd3]">
        <DishPhoto key={p.id} id={p.photo} size={900} className="demo-in absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-4 pt-14 text-left text-[17px] font-semibold leading-snug text-white">{p.text}</span>
        {hearts.map((h) => (
          <span key={h.key} className="play-heart absolute text-[#ff3d63]" style={{ left: `${h.x}%`, top: `${h.y}%`, '--dx': `${h.dx}px` }}><Heart size={h.s} /></span>
        ))}
      </button>
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-2" role="group" aria-label="Choose the photo">
          {posts.map((x, i) => (
            <button key={x.id} type="button" aria-label={x.name} aria-pressed={i === at} {...pick(() => setAt(i))} className={`h-14 w-14 overflow-hidden rounded-xl transition hover:-translate-y-1 ${i === at ? 'ring-[3px] ring-[var(--c-ink)] ring-offset-2' : ''}`}>
              <DishPhoto id={x.photo} size={160} className="h-full w-full" />
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 font-display text-xl font-extrabold" aria-live="polite"><span key={likes} className="demo-pop text-[#e0284f]"><Heart size={24} /></span>{likes}<span className="sr-only">likes</span></p>
      </div>
    </>
  )
}

/* ---------- Influencers: choose the guests, see who fits ---------- */
const creators = [
  { name: 'Street food reels', kind: 'Short videos', fit: { Families: 48, Students: 94, 'Office crowd': 66 } },
  { name: 'Weekend family tables', kind: 'Photos and stories', fit: { Families: 96, Students: 31, 'Office crowd': 52 } },
  { name: 'Café and coffee reviews', kind: 'Reviews', fit: { Families: 57, Students: 72, 'Office crowd': 91 } },
  { name: 'Quick lunch finds', kind: 'Short videos', fit: { Families: 39, Students: 81, 'Office crowd': 84 } },
]

export function InfluencersPlay() {
  const [who, setWho] = useState('Families')
  const rank = [...creators].sort((a, b) => b.fit[who] - a.fit[who])
  return (
    <>
      <p className="text-[15px]">Who do you want at your tables?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose your guests">
        {Object.keys(creators[0].fit).map((k) => <button key={k} type="button" aria-pressed={who === k} {...pick(() => setWho(k))} className={chip(who === k)}>{k}</button>)}
      </div>
      <ul className="relative min-h-0 flex-1">
        {creators.map((c) => {
          const at = rank.indexOf(c)
          return (
            <li key={c.name} className="play-move absolute inset-x-0 h-1/4 pb-2.5" style={{ transform: `translateY(${at * 100}%)` }}>
              <div className={`flex h-full items-center gap-3.5 rounded-2xl px-4 transition-colors duration-500 ${at === 0 ? 'bg-[var(--c-ink)] text-white' : 'bg-[#f6efe8]'}`}>
                <span className={`grid h-10 w-10 flex-none place-items-center rounded-full ${at === 0 ? 'bg-white/20' : 'bg-white'}`}><Icon name="influencers" size={20} /></span>
                <span className="min-w-0 flex-1">
                  <strong className="block truncate text-[16px] leading-tight">{c.name}</strong>
                  <span className="text-[14px]">{at === 0 ? 'Best match' : c.kind}</span>
                </span>
                <span className="w-20 flex-none text-right sm:w-28">
                  <span className="font-display text-lg font-extrabold tabular-nums">{c.fit[who]}%</span>
                  <span className={`mt-1 block h-1.5 overflow-hidden rounded-full ${at === 0 ? 'bg-white/30' : 'bg-[#e4d6ca]'}`}><span className={`play-move block h-full rounded-full ${at === 0 ? 'bg-white' : 'bg-[var(--c-ink)]'}`} style={{ width: `${c.fit[who]}%` }} /></span>
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

/* ---------- WhatsApp: pick the moment, then reply as the guest ---------- */
const moments = {
  Birthday: { text: 'Happy birthday, Meera! Dessert is on us this week. Shall we keep a table for you?', replies: { 'Book a table': 'Done. Table for 4 on Saturday at 8 pm. See you then!', 'Not this week': 'No problem. Your dessert is valid all month.' } },
  'First visit': { text: 'Thank you for visiting us yesterday, Meera. How was your meal?', replies: { 'Loved it': 'So glad to hear it! Here is 10% off your next order from our app.', 'Could be better': 'Thank you for telling us. The manager will call you today.' } },
  'Not seen lately': { text: 'We have missed you, Meera! Your usual paneer pizza is waiting, with free delivery tonight.', replies: { 'Order my usual': 'On its way to the kitchen. We will message you when it leaves.', 'Show the menu': 'Here is today’s menu. The pesto pasta is new this week.' } },
}

export function CrmPlay() {
  const [when, setWhen] = useState('Birthday')
  const [reply, setReply] = useState(null)
  const m = moments[when]
  const choose = (k) => {
    if (k === when) return
    setWhen(k)
    setReply(null)
  }
  const bubble = 'max-w-[86%] rounded-2xl px-4 py-2.5 text-[15.5px] leading-snug shadow-[0_2px_6px_rgb(43_26_20/0.08)]'
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose the moment">
        {Object.keys(moments).map((k) => <button key={k} type="button" aria-pressed={when === k} {...pick(() => choose(k))} className={chip(when === k)}>{k}</button>)}
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden rounded-2xl bg-[#e9f1ec] p-4" aria-live="polite">
        <p key={when} className={`play-msg self-start rounded-tl-md bg-white ${bubble}`}>{m.text}</p>
        {reply && <p key={`${when}${reply}`} className={`play-msg self-end rounded-tr-md bg-[#d3f5c6] ${bubble}`}>{reply}</p>}
        {reply && <p key={`${when}${reply}-a`} className={`play-msg self-start rounded-tl-md bg-white ${bubble}`} style={{ animationDelay: '0.7s' }}>{m.replies[reply]}</p>}
      </div>
      <div>
        <p className="mb-2 text-[15px]">Reply as the guest</p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(m.replies).map((r) => <button key={r} type="button" onClick={() => setReply(r)} aria-pressed={reply === r} className={chip(reply === r)}>{r}</button>)}
        </div>
      </div>
    </>
  )
}

/* ---------- Zomato and Swiggy: slide between before and after ---------- */
const listing = [
  { id: 'pizza', plain: 'PANEER PIZZA', text: 'Stone baked, with fresh paneer and peppers', tag: 'Bestseller' },
  { id: 'momo', plain: 'momos veg', text: 'Steamed to order, with our chilli dip', tag: 'New' },
  { id: 'cake', plain: 'Tiramissu', text: 'Made in house every morning', tag: 'Chef’s pick' },
].map((l) => ({ ...dishes.find((d) => d.id === l.id), ...l }))

export function PlatformsPlay() {
  const [cut, setCut] = useState(28)
  const row = 'flex min-h-0 flex-1 items-center gap-4 rounded-2xl px-3.5'
  return (
    <>
      <div
        className="relative min-h-0 flex-1 cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' && !e.buttons) return
          const r = e.currentTarget.getBoundingClientRect()
          setCut(Math.round(Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100))))
        }}
      >
        <div className="absolute inset-0 flex flex-col gap-2.5 bg-[#e6e1dc] p-3">
          {listing.map((d) => (
            <div key={d.id} className={`${row} bg-[#f3f0ed] text-[#5f5751]`}>
              <span className="grid h-[68px] w-[68px] flex-none place-items-center rounded-xl bg-[#d8d2cc] text-[12px]">No photo</span>
              <span className="text-[16px]">{d.plain}<span className="block">{d.price}</span></span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 flex flex-col gap-2.5 bg-[var(--c-soft)] p-3" style={{ clipPath: `inset(0 0 0 ${cut}%)` }}>
          {listing.map((d) => (
            <div key={d.id} className={`${row} justify-end bg-white text-right`}>
              <span className="min-w-0">
                <span className="rounded-md bg-[var(--c-ink)] px-2 py-0.5 text-[12px] font-semibold text-white">{d.tag}</span>
                <strong className="mt-1 block text-[16px] leading-tight">{d.name}<span className="max-sm:hidden">, </span><span className="max-sm:block">₹{d.price}</span></strong>
                <span className="ml-auto mt-0.5 block max-w-[165px] text-[14px] leading-tight max-sm:hidden">{d.text}</span>
              </span>
              <DishPhoto id={d.photo} size={200} className="h-[68px] w-[68px] flex-none rounded-xl" />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-[var(--c-ink)]" style={{ left: `${cut}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--c-ink)] text-white shadow-lg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg></span>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-[15px] font-semibold"><span>Before</span><span>After</span></div>
        <input type="range" min="4" max="96" value={cut} onChange={(e) => setCut(+e.target.value)} aria-label="Compare the listing before and after" className="own-range" style={{ '--fill': `${((cut - 4) / 92) * 100}%`, '--track': 'var(--c-ink)' }} />
      </div>
    </>
  )
}

/* ---------- Branding: name, colour and style change everything at once ---------- */
const colours = [['Crimson', '#a52614', '#ffe9e3'], ['Forest', '#1f5a3c', '#e6f3ea'], ['Midnight', '#22356f', '#e8ecfa'], ['Aubergine', '#5f2a63', '#f5e8f6']]
const styles = {
  Modern: { fontFamily: 'var(--font-display, inherit)', fontWeight: 800 },
  Classic: { fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700 },
  Minimal: { fontFamily: 'inherit', fontWeight: 400, letterSpacing: '0.08em' },
}

export function BrandingPlay() {
  const [name, setName] = useState('')
  const [c, setC] = useState(0)
  const [style, setStyle] = useState('Modern')
  const [, ink, soft] = colours[c]
  const shown = name.trim() || 'Your Restaurant'
  const fade = 'transition-colors duration-500'
  return (
    <>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-4 overflow-hidden rounded-2xl bg-[#f3ece5] p-4 sm:gap-7">
        <div className={`flex h-full max-h-[270px] w-[56%] max-w-[230px] -rotate-2 flex-col rounded-xl p-4 shadow-[0_14px_30px_rgb(43_26_20/0.18)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.04] ${fade}`} style={{ background: soft, color: ink }}>
          <p key={style} className="demo-pop line-clamp-2 break-words text-center text-[20px] leading-tight" style={styles[style]}>{shown}</p>
          <span className={`mx-auto my-2.5 h-0.5 w-12 flex-none ${fade}`} style={{ background: ink }} />
          <ul className="flex flex-1 flex-col justify-evenly text-[14px]">
            {dishes.slice(0, 4).map((d) => <li key={d.id} className="flex justify-between gap-2"><span className="truncate">{d.name}</span><span>{d.price}</span></li>)}
          </ul>
        </div>
        <div className="flex h-full max-h-[270px] w-[34%] max-w-[150px] flex-col gap-3">
          <div className={`relative mt-5 grid flex-1 rotate-3 place-items-center rounded-b-xl rounded-t-sm p-1.5 text-center text-white shadow-[0_14px_30px_rgb(43_26_20/0.18)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.05] ${fade}`} style={{ background: ink }}>
            <span className={`absolute -top-5 left-1/2 h-6 w-12 -translate-x-1/2 rounded-t-full border-[5px] border-b-0 ${fade}`} style={{ borderColor: ink }} />
            <span className="line-clamp-3 w-full break-words text-[13px] sm:text-[16px] leading-tight" style={styles[style]}>{shown}</span>
          </div>
          <div className={`grid h-16 flex-none -rotate-3 place-items-center rounded-lg bg-white px-2 shadow-[0_8px_18px_rgb(43_26_20/0.14)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.05] ${fade}`} style={{ color: ink }}>
            <span className="line-clamp-2 w-full break-words text-center text-[12.5px] leading-tight" style={styles[style]}>{shown}</span>
          </div>
        </div>
      </div>
      <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder="Type your restaurant’s name" aria-label="Your restaurant’s name" className="h-12 w-full flex-none rounded-xl border-[1.5px] border-[#2b1a14]/25 bg-white px-4 text-[16px] outline-none placeholder:text-[#6b5a50] focus:border-[var(--c-ink)]" />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex gap-1.5" role="group" aria-label="Colour">
          {colours.map(([label, bg], i) => (
            <button key={label} type="button" aria-label={label} aria-pressed={c === i} {...pick(() => setC(i))} className="grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-0.5">
              <span className={`h-8 w-8 rounded-full ${c === i ? 'ring-2 ring-[#2b1a14] ring-offset-2' : ''}`} style={{ background: bg }} />
            </button>
          ))}
        </div>
        <div className="flex gap-1.5" role="group" aria-label="Style">
          {Object.keys(styles).map((k) => <button key={k} type="button" aria-pressed={style === k} {...pick(() => setStyle(k))} className={`${chip(style === k)} max-sm:px-3`}>{k}</button>)}
        </div>
      </div>
    </>
  )
}
