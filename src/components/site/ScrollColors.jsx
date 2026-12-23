'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Blends the page background into the colour of whichever section is in the
 * middle of the screen. Sections opt in with data-bg="#hex".
 */
export default function ScrollColors() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sections = gsap.utils.toArray('[data-bg]')
    const triggers = sections.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        refreshPriority: -1,
        onToggle: (self) => {
          if (!self.isActive) return
          document.body.classList.toggle('on-hero', ['top', 'own', 'marketing', 'faq'].includes(el.id))
          document.body.style.setProperty('--page', el.dataset.bg)
          gsap.to(document.body, {
            backgroundColor: el.dataset.bg,
            duration: reduce ? 0 : 0.7,
            ease: 'power2.out',
            overwrite: true,
          })
        },
      })
    )
    // Pinned sections add space above later sections: recompute everything once all
    // triggers exist, and again when fonts and images have loaded.
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      window.removeEventListener('load', onLoad)
      triggers.forEach((t) => t.kill())
    }
  }, [])

  return null
}
