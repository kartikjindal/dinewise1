'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Accessories Dumpling holds or wears for each service. Drawn on a 100×100 grid,
// placed at the top-right of the body.
export const accessories = {
  megaphone: (
    <g>
      <path d="M18 44 L70 20 L70 80 L18 56 Z" />
      <rect x="6" y="42" width="14" height="16" rx="4" />
      <path d="M78 36 Q90 50 78 64" fill="none" strokeWidth="5" strokeLinecap="round" />
      <path d="M86 28 Q102 50 86 72" fill="none" strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  phone: (
    <g>
      <rect x="26" y="8" width="48" height="84" rx="10" />
      <rect x="33" y="18" width="34" height="56" rx="4" className="dv-acc-screen" />
      <circle cx="50" cy="83" r="4" />
      <path d="M44 38 L58 46 L44 54 Z" className="dv-acc-ink" />
    </g>
  ),
  star: (
    <path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z" strokeLinejoin="round" />
  ),
  chat: (
    <g>
      <path d="M12 14 H88 a8 8 0 0 1 8 8 V62 a8 8 0 0 1 -8 8 H46 L26 88 L30 70 H12 a8 8 0 0 1 -8 -8 V22 a8 8 0 0 1 8 -8 Z" strokeLinejoin="round" />
      <circle cx="30" cy="42" r="6" className="dv-acc-ink" />
      <circle cx="50" cy="42" r="6" className="dv-acc-ink" />
      <circle cx="70" cy="42" r="6" className="dv-acc-ink" />
    </g>
  ),
  bag: (
    <g>
      <path d="M34 30 Q34 8 50 8 Q66 8 66 30" fill="none" strokeWidth="6" />
      <rect x="12" y="28" width="76" height="64" rx="10" />
      <path d="M12 50 H88" fill="none" strokeWidth="4" />
      <circle cx="50" cy="66" r="9" className="dv-acc-ink" />
    </g>
  ),
  menu: (
    <g>
      <rect x="18" y="6" width="64" height="88" rx="8" />
      <path d="M32 26 H68 M32 42 H62 M32 56 H66 M32 70 H56" fill="none" strokeWidth="5" strokeLinecap="round" className="dv-acc-line" />
    </g>
  ),
  till: (
    <g>
      <rect x="10" y="10" width="80" height="56" rx="9" />
      <rect x="19" y="19" width="62" height="38" rx="4" className="dv-acc-screen" />
      <path d="M50 66 V80 M28 88 H72" fill="none" strokeWidth="8" strokeLinecap="round" />
    </g>
  ),
  hat: (
    <g>
      <path d="M26 58 C2 54 6 22 30 26 C36 4 64 4 70 26 C94 22 98 54 74 58 V84 H26 Z" strokeLinejoin="round" />
      <path d="M26 72 H74" fill="none" strokeWidth="4" />
    </g>
  ),
  screen: (
    <g>
      <rect x="4" y="16" width="92" height="66" rx="9" />
      <path d="M4 34 H96" fill="none" strokeWidth="4" />
      <circle cx="16" cy="25" r="3" className="dv-acc-ink" />
      <path d="M20 50 H56 M20 66 H44" fill="none" strokeWidth="6" strokeLinecap="round" className="dv-acc-line" />
    </g>
  ),
  question: (
    <g>
      <path d="M30 34 Q30 10 52 10 Q74 10 74 30 Q74 44 58 50 Q52 53 52 62 V66" fill="none" strokeWidth="13" strokeLinecap="round" />
      <circle cx="52" cy="86" r="8" />
    </g>
  ),
  report: (
    <g>
      <rect x="18" y="12" width="64" height="82" rx="8" />
      <rect x="36" y="6" width="28" height="14" rx="5" className="dv-acc-ink" />
      <path d="M30 76 V62 M44 76 V50 M58 76 V40 M72 76 V30" fill="none" strokeWidth="7" strokeLinecap="round" className="dv-acc-line" />
    </g>
  ),
  heart: (
    <path d="M50 88 C20 66 6 50 6 32 C6 18 18 8 30 8 C40 8 46 14 50 22 C54 14 60 8 70 8 C82 8 94 18 94 32 C94 50 80 66 50 88 Z" />
  ),
}

/**
 * Dumpling: DineVibe's jelly mascot.
 * size: px. color: body colour. form: accessory key (or none).
 * look: eyes follow the pointer. mood: 'idle' | 'happy' | 'shrug'.
 */
export default function Dumpling({
  size = 200,
  color = '#ff5a4e',
  form = 'none',
  look = false,
  mood = 'idle',
  className = '',
  label,
}) {
  const rootRef = useRef(null)
  const bodyRef = useRef(null)
  const accRef = useRef(null)
  const eyesRef = useRef(null)
  const first = useRef(true)

  // Morph when the form changes: squash the body, pop the accessory in.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tl = gsap.timeline()
    tl.to(bodyRef.current, { scaleX: 1.18, scaleY: 0.82, duration: 0.14, ease: 'power2.in' })
      .to(bodyRef.current, { scaleX: 1, scaleY: 1, duration: 0.7, ease: 'elastic.out(1.1, 0.35)' })
    if (accRef.current) {
      tl.fromTo(
        accRef.current,
        { scale: 0, rotate: -30, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.6, ease: 'back.out(2.2)' },
        0.1
      )
    }
    return () => tl.kill()
  }, [form])

  // Reactions.
  useEffect(() => {
    if (mood === 'idle') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = rootRef.current
    const tl = gsap.timeline()
    if (mood === 'happy') {
      tl.to(el, { y: -size * 0.35, duration: 0.3, ease: 'power2.out' })
        .to(el, { y: 0, duration: 0.6, ease: 'bounce.out' })
        .to(el, { rotate: 360, duration: 0.6, ease: 'power2.inOut' }, 0)
        .set(el, { rotate: 0 })
    } else if (mood === 'shrug') {
      tl.to(el, { rotate: -8, duration: 0.15 })
        .to(el, { rotate: 8, duration: 0.2 })
        .to(el, { rotate: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' })
    }
    return () => tl.kill()
  }, [mood, size])

  // Eyes follow the pointer.
  useEffect(() => {
    if (!look) return
    const eyes = eyesRef.current
    const root = rootRef.current
    if (!eyes || !root) return
    const xTo = gsap.quickTo(eyes, 'x', { duration: 0.4, ease: 'power3' })
    const yTo = gsap.quickTo(eyes, 'y', { duration: 0.4, ease: 'power3' })
    const onMove = (e) => {
      const r = root.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const d = Math.hypot(dx, dy) || 1
      const max = size * 0.06
      xTo((dx / d) * Math.min(max, d / 12))
      yTo((dy / d) * Math.min(max, d / 12))
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [look, size])

  const acc = accessories[form]

  return (
    <div
      ref={rootRef}
      className={`dv-dumpling ${className}`}
      style={{ width: size, height: size, '--c': color }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <div className="dv-shadow" />
      <div ref={bodyRef} className="dv-body-wrap">
        <div className="dv-body">
          <span className="dv-gloss" />
          <span className="dv-gloss-sm" />
          <div ref={eyesRef} className="dv-eyes">
            <span className="dv-eye" />
            <span className="dv-eye" />
          </div>
          <span className="dv-cheek dv-cheek-l" />
          <span className="dv-cheek dv-cheek-r" />
        </div>
      </div>
      {acc && (
        <svg ref={accRef} key={form} className="dv-acc" viewBox="0 0 100 100" aria-hidden="true">
          {acc}
        </svg>
      )}
    </div>
  )
}
