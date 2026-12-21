'use client'

import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { nav } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

export default function Navbar() {
  const [active, setActive] = useState(null)
  const [open, setOpen] = useState(false)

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

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 sm:pl-7"
      >
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
          DineVibe
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`block rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors duration-300 ${
                  active === id ? 'bg-white/80 shadow-sm' : 'hover:bg-white/50'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="rounded-full bg-[#2b1a14] whitespace-nowrap px-4 py-3 text-sm font-semibold text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.2)] transition-transform hover:scale-[1.03] active:scale-95 sm:px-6"
          >
            <span className="sm:hidden">Free audit</span>
            <span className="hidden sm:inline">Book a free audit</span>
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-white/70 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="glass mx-auto mt-2 flex max-w-6xl flex-col rounded-3xl p-2 md:hidden">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-5 py-3.5 text-lg font-semibold hover:bg-white/60"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
