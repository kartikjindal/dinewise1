'use client'

import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import { contact, nav } from '@/data/site'
import { openPlanner } from '@/lib/plan'
import { scrollToTarget } from '@/components/SmoothScrollProvider'

gsap.registerPlugin(ScrollTrigger)

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

export default function Navbar() {
  const [active, setActive] = useState(null)
  const [hover, setHover] = useState(null)
  const listRef = useRef(null)
  const blobRef = useRef(null)
  const ringRef = useRef(null)
  const menuRef = useRef(null)
  const lit = hover || active

  // Highlight the link of the section in view.
  useEffect(() => {
    const triggers = nav
      .map(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return null
        return ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          refreshPriority: -1,
          onToggle: (self) => {
            if (self.isActive) setActive(id)
            else setActive((cur) => (cur === id ? null : cur))
          },
        })
      })
      .filter(Boolean)
    return () => triggers.forEach((t) => t.kill())
  }, [])

  // The ring around Dumpling fills as you move down the page.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      ringRef.current.style.setProperty('--p', `${max > 0 ? (window.scrollY / max) * 100 : 0}%`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The jelly highlight slides to the link under the mouse, or the current section.
  useEffect(() => {
    const el = lit && listRef.current.querySelector(`[data-nav="${lit}"]`)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el) {
      gsap.to(blobRef.current, { opacity: 0, scale: 0.6, duration: calm ? 0 : 0.25, overwrite: true })
      return
    }
    gsap.to(blobRef.current, { x: el.offsetLeft, width: el.offsetWidth, opacity: 1, scale: 1, duration: calm ? 0 : 0.6, ease: 'elastic.out(1, 0.65)', overwrite: true })
  }, [lit])

  const openMenu = () => {
    window.__lenis?.stop()
    menuRef.current.showModal()
  }
  // Close first so the page can scroll again, then go.
  const go = (e, target) => {
    e.preventDefault()
    menuRef.current.close()
    setTimeout(() => scrollToTarget(target), 40)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav aria-label="Main" className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2">
        <a href="#top" className="group flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[#2b1a14] shadow-[0_8px_24px_rgb(43_26_20/0.12)] sm:pr-5">
          <span ref={ringRef} className="nav-ring grid h-11 w-11 place-items-center rounded-full">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white transition-transform duration-300 group-hover:rotate-[-14deg] group-hover:scale-110">
              <Dumpling size={36} color="#ff5a4e" look />
            </span>
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">DineVibe</span>
        </a>

        <ul ref={listRef} onPointerLeave={() => setHover(null)} className="relative hidden items-center rounded-full bg-[#2b1a14] p-1.5 text-white shadow-[0_8px_24px_rgb(43_26_20/0.2)] ring-1 ring-white/20 md:flex">
          <li ref={blobRef} role="presentation" className="nav-blob absolute left-0 top-1.5 h-11 w-20 rounded-full opacity-0" />
          {nav.map(({ id, label }) => (
            <li key={id} data-nav={id} className="relative">
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                onPointerEnter={() => setHover(id)}
                className={`flex h-11 items-center rounded-full px-4 text-[15px] font-semibold transition-colors duration-200 lg:px-5 ${lit === id ? 'text-[#2b1a14]' : ''}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openPlanner()}
            className="group flex h-14 items-center gap-3 whitespace-nowrap rounded-full bg-white pl-4 pr-2 text-[15px] font-bold text-[#2b1a14] shadow-[0_8px_24px_rgb(43_26_20/0.12)] transition-transform active:scale-95 sm:pl-6"
          >
            <span className="sm:hidden">Plan it</span>
            <span className="hidden sm:inline">Plan your project</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#c8321f] text-white transition-transform duration-300 group-hover:-rotate-45"><Arrow /></span>
          </button>
          <button type="button" onClick={openMenu} aria-label="Open menu" className="grid h-14 w-14 place-items-center rounded-full bg-[#2b1a14] text-white ring-1 ring-white/20 md:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M4 9h16M4 16h10" /></svg>
          </button>
        </div>
      </nav>

      <dialog
        ref={menuRef}
        onClose={() => window.__lenis?.start()}
        aria-label="Menu"
        className="plan-dialog pointer-events-auto m-0 h-dvh max-h-none w-screen max-w-none flex-col justify-between overflow-y-auto bg-[#ff8a7a] p-5 text-[#3d0f09] open:flex"
      >
        <div className="flex items-center justify-between">
          <Dumpling size={64} color="#ff5a4e" look />
          <button type="button" onClick={() => menuRef.current.close()} className="min-h-12 rounded-full bg-[#2b1a14] px-6 font-bold text-white">Close</button>
        </div>
        <ul>
          {[...nav, { id: 'contact', label: 'Contact' }].map(({ id, label }, i) => (
            <li key={id} className="plan-option" style={{ animationDelay: `${i * 60}ms` }}>
              <a href={`#${id}`} onClick={(e) => go(e, `#${id}`)} className="block py-2 font-display text-[clamp(2.4rem,12vw,3.4rem)] font-extrabold leading-tight tracking-tight">{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="py-2 underline underline-offset-4">WhatsApp</a>
          <a href={contact.instagram} target="_blank" rel="noreferrer" className="py-2 underline underline-offset-4">Instagram</a>
        </div>
      </dialog>
    </header>
  )
}
