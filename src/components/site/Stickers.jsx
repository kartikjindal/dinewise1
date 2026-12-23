'use client'

import { useRef } from 'react'
import gsap from 'gsap'

const stickers = [
  { icon: '🔔', text: 'New order', bg: '#ffd166', pos: 'left-0 top-[4%] sm:left-[1%]', turn: -8 },
  { icon: '📞', text: 'Call answered', bg: '#c6efa8', pos: 'left-0 top-[62%] sm:left-[9%]', turn: 6 },
  { icon: '🛵', text: 'On the way', bg: '#a9d4ff', pos: 'right-0 top-[8%] sm:right-[2%]', turn: 7 },
  { icon: '❤️', text: 'Back again', bg: '#ffe1ec', pos: 'right-0 top-[64%] sm:right-[10%]', turn: -6 },
]

function Sticker({ icon, text, bg, pos, turn, i }) {
  const ref = useRef(null)
  const from = useRef(null)
  const at = useRef({ x: 0, y: 0 })

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    from.current = [e.clientX - at.current.x, e.clientY - at.current.y]
    gsap.to(ref.current, { scale: 1.15, rotate: 0, duration: 0.2 })
  }
  const move = (e) => {
    if (!from.current) return
    at.current = { x: e.clientX - from.current[0], y: e.clientY - from.current[1] }
    gsap.set(ref.current, at.current)
  }
  const up = () => {
    if (!from.current) return
    from.current = null
    gsap.to(ref.current, { scale: 1, rotate: gsap.utils.random(-14, 14), duration: 0.7, ease: 'elastic.out(1.2, 0.4)' })
  }
  return (
    <div className={`absolute z-10 ${pos}`}>
      <div className="sticker-float" style={{ animationDelay: `${i * -1.1}s` }}>
        <div
          ref={ref}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="flex cursor-grab touch-none select-none items-center gap-2 rounded-2xl border-[3px] border-white px-2.5 py-2 font-display text-[15px] font-extrabold shadow-[0_8px_18px_rgb(61_15_9/0.18)] active:cursor-grabbing sm:px-4 sm:text-base"
          style={{ background: bg, transform: `rotate(${turn}deg)` }}
        >
          <span className="text-xl sm:text-2xl">{icon}</span>
          <span className="hidden md:inline">{text}</span>
        </div>
      </div>
    </div>
  )
}

/** Peel-and-move stickers around the mascot. Purely decorative. */
export default function Stickers() {
  return (
    <div className="contents" aria-hidden="true">
      {stickers.map((s, i) => <Sticker key={s.text} i={i} {...s} />)}
    </div>
  )
}
