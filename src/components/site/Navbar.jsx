'use client'

import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import NavMenu from './NavMenu'
import { contact, nav } from '@/data/site'
import { openPlanner } from '@/lib/plan'
import { scrollToTarget } from '@/components/SmoothScrollProvider'

gsap.registerPlugin(ScrollTrigger)

const withMenu = ['services', 'work', 'steps']
const calmNow = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Navbar() {
  const [active, setActive] = useState(null)
  const [hover, setHover] = useState(null)
  const [menu, setMenu] = useState(null)
  const barRef = useRef(null)
  const panelRef = useRef(null)
  const listRef = useRef(null)
  const blobRef = useRef(null)
  const ringRef = useRef(null)
  const menuRef = useRef(null)
  const lit = hover || menu || active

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
    const calm = calmNow()
    if (!el) {
      gsap.to(blobRef.current, { opacity: 0, scale: 0.6, duration: calm ? 0 : 0.25, overwrite: true })
      return
    }
    gsap.to(blobRef.current, { x: el.offsetLeft, width: el.offsetWidth, opacity: 1, scale: 1, duration: calm ? 0 : 0.6, ease: 'elastic.out(1, 0.65)', overwrite: true })
  }, [lit])

  // The bar is jelly: it wobbles with fast scrolling and when a menu drops out of it.
  useEffect(() => {
    if (calmNow()) return
    const squash = gsap.quickTo(barRef.current, 'scaleY', { duration: 0.5, ease: 'elastic.out(1.2, 0.4)' })
    const stretch = gsap.quickTo(barRef.current, 'scaleX', { duration: 0.5, ease: 'elastic.out(1.2, 0.4)' })
    const t = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const v = gsap.utils.clamp(0, 1, Math.abs(self.getVelocity()) / 4000)
        squash(1 - v * 0.12)
        stretch(1 + v * 0.012)
      },
    })
    const rest = () => {
      squash(1)
      stretch(1)
    }
    ScrollTrigger.addEventListener('scrollEnd', rest)
    return () => {
      t.kill()
      ScrollTrigger.removeEventListener('scrollEnd', rest)
    }
  }, [])

  const isOpen = Boolean(menu)
  useEffect(() => {
    if (!isOpen || calmNow()) return
    gsap.fromTo(panelRef.current, { scaleY: 0.7, scaleX: 0.96, y: -14, opacity: 0 }, { scaleY: 1, scaleX: 1, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.6)' })
    gsap.to(panelRef.current, { opacity: 1, duration: 0.15 })
  }, [isOpen])

  // Slide the panel's height when moving from one menu to another.
  const heightRef = useRef(0)
  useEffect(() => {
    if (!menu) {
      heightRef.current = 0
      return
    }
    const box = panelRef.current
    const h = box.firstElementChild.offsetHeight
    if (heightRef.current && !calmNow()) gsap.fromTo(box, { height: heightRef.current }, { height: h, duration: 0.45, ease: 'back.out(1.6)', clearProps: 'height' })
    heightRef.current = h
  }, [menu])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenu(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  const closeAll = () => {
    setMenu(null)
    setHover(null)
  }

  const openMobile = () => {
    window.__lenis?.stop()
    menuRef.current.showModal()
  }
  // Close first so the page can scroll again, then go.
  const go = (e, target) => {
    e.preventDefault()
    menuRef.current.close()
    setTimeout(() => scrollToTarget(target), 40)
  }

  const linkClass = (id) => `flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-colors duration-200 ${lit === id ? 'text-white' : ''}`

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className="pointer-events-auto relative mx-auto max-w-5xl text-[#2b1a14]"
        onPointerLeave={(e) => e.pointerType === 'mouse' && closeAll()}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}
      >
        <nav ref={barRef} aria-label="Main" className="nav-jelly relative flex h-[58px] items-center justify-between gap-3 rounded-full px-1.5 lg:h-[52px]">
          <span className="nav-shine" aria-hidden="true" />
          <a href="#top" onClick={closeAll} className="group flex items-center gap-2 rounded-full pr-3">
            <span ref={ringRef} className="nav-ring grid h-10 w-10 flex-none place-items-center rounded-full">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white transition-transform duration-300 group-hover:rotate-[-14deg] group-hover:scale-110">
                <Dumpling size={34} color="#ff5a4e" look />
              </span>
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">DineVibe</span>
          </a>

          <ul ref={listRef} className="relative hidden items-center lg:flex">
            <li ref={blobRef} role="presentation" className="nav-blob absolute left-0 top-0 h-9 w-20 rounded-full opacity-0" />
            {nav.map(({ id, label }) => {
              const drops = withMenu.includes(id)
              return (
                <li
                  key={id}
                  data-nav={id}
                  className="relative"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'mouse') return
                    setHover(id)
                    setMenu(drops ? id : null)
                  }}
                >
                  {drops ? (
                    <button
                      type="button"
                      aria-expanded={menu === id}
                      aria-controls="nav-panel"
                      // A mouse already opened the menu by hovering, so its click goes to the section.
                      onClick={(e) => {
                        if (e.nativeEvent.pointerType === 'mouse') {
                          closeAll()
                          scrollToTarget(`#${id}`)
                        } else setMenu(menu === id ? null : id)
                      }}
                      className={linkClass(id)}
                    >
                      {label}
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${menu === id ? 'rotate-180' : ''}`} aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                    </button>
                  ) : (
                    <a href={`#${id}`} onClick={closeAll} aria-current={active === id ? 'true' : undefined} className={linkClass(id)}>{label}</a>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onPointerEnter={closeAll}
              onClick={() => {
                closeAll()
                openPlanner()
              }}
              className="nav-cta relative h-11 whitespace-nowrap rounded-full px-5 font-display text-[15px] font-extrabold text-white lg:h-10"
            >
              <span className="nav-shine" aria-hidden="true" />
              <span className="sm:hidden">Plan it</span>
              <span className="hidden sm:inline">Plan your project</span>
            </button>
            <button type="button" onClick={openMobile} aria-label="Open menu" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white lg:hidden">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M4 9h16M4 16h10" /></svg>
            </button>
          </div>
        </nav>

        {/* The padding bridges the gap, so the mouse can travel from the bar to the panel. */}
        {menu && (
          <div id="nav-panel" className="absolute inset-x-0 top-full hidden pt-2 lg:block">
            <div ref={panelRef} className="origin-top overflow-hidden nav-panel rounded-[32px] shadow-[0_30px_70px_rgb(43_26_20/0.28)]">
              <div><NavMenu key={menu} id={menu} onDone={closeAll} /></div>
            </div>
          </div>
        )}
      </div>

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
