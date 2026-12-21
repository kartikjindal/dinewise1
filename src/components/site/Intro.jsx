'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'

const orbit = [
  { form: 'megaphone', color: '#ffb100' },
  { form: 'phone', color: '#ff6f9c' },
  { form: 'star', color: '#ffc845' },
  { form: 'chat', color: '#3d8bff' },
  { form: 'bag', color: '#4fc25a' },
  { form: 'menu', color: '#9b6bff' },
]

/**
 * Opening animation, about 2.5 s, once per browser session.
 * Dumpling drops in, blinks, shows its service forms, then wipes into the hero.
 */
export default function Intro() {
  const [show, setShow] = useState(true)
  const rootRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || sessionStorage.getItem('dv-intro')) {
      const id = requestAnimationFrame(() => setShow(false))
      return () => cancelAnimationFrame(id)
    }
    sessionStorage.setItem('dv-intro', '1')
    document.documentElement.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = ''
          setShow(false)
        },
      })
      tl.from('.intro-hero', { y: -320, duration: 0.7, ease: 'bounce.out' })
        .from('.intro-mini', {
          scale: 0,
          x: 0,
          y: 0,
          duration: 0.55,
          ease: 'back.out(2)',
          stagger: 0.07,
        }, '+=0.25')
        .to('.intro-mini', {
          scale: 0,
          duration: 0.35,
          ease: 'back.in(2)',
          stagger: 0.04,
        }, '+=0.45')
        .to(rootRef.current, {
          clipPath: 'circle(0% at 50% 50%)',
          duration: 0.6,
          ease: 'power3.inOut',
        })
    }, rootRef)

    // Any scroll or key skips it.
    const skip = () => {
      ctx.revert()
      document.documentElement.style.overflow = ''
      setShow(false)
    }
    window.addEventListener('wheel', skip, { once: true })
    window.addEventListener('touchmove', skip, { once: true })
    window.addEventListener('keydown', skip, { once: true })
    return () => {
      ctx.revert()
      document.documentElement.style.overflow = ''
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchmove', skip)
      window.removeEventListener('keydown', skip)
    }
  }, [])

  if (!show) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] grid place-items-center bg-[#fdf1ee]"
      style={{ clipPath: 'circle(150% at 50% 50%)' }}
      aria-hidden="true"
    >
      <div className="relative grid place-items-center">
        {orbit.map((o, i) => {
          const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2
          return (
            <div
              key={o.form}
              className="intro-mini absolute"
              style={{ transform: `translate(${Math.cos(a) * 190}px, ${Math.sin(a) * 150}px)` }}
            >
              <Dumpling size={78} color={o.color} form={o.form} />
            </div>
          )
        })}
        <div className="intro-hero">
          <Dumpling size={170} color="#ff5a4e" />
        </div>
      </div>
    </div>
  )
}
