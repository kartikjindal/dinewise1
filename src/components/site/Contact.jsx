'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Dumpling from './Dumpling'
import { contact } from '@/data/site'
import { openPlanner } from '@/lib/plan'

gsap.registerPlugin(ScrollTrigger)

const empty = { name: '', email: '', restaurant: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [expanded, setExpanded] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [mood, setMood] = useState('idle')
  const rootRef = useRef(null)
  const extraRef = useRef(null)
  const nameRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia(rootRef)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.contact-in', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootRef.current, start: 'top 82%' },
      })
    })
    return () => mm.revert()
  }, [])

  // The planner hands over a finished brief.
  useEffect(() => {
    const onBrief = (e) => {
      setForm((f) => ({ ...f, message: e.detail.message, restaurant: e.detail.restaurant || f.restaurant }))
      setStatus('idle')
      setExpanded(true)
    }
    window.addEventListener('dv:brief', onBrief)
    return () => {
      window.removeEventListener('dv:brief', onBrief)
    }
  }, [])

  useEffect(() => {
    if (!expanded || !extraRef.current) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.fromTo(
      extraRef.current,
      { height: 0, opacity: 0 },
      { height: 'auto', opacity: 1, duration: reduce ? 0 : 0.6, ease: 'power3.out' }
    )
  }, [expanded])

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!expanded) {
      setExpanded(true)
      setTimeout(() => nameRef.current?.focus(), 50)
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(empty)
      setMood('happy')
      setTimeout(() => setMood('idle'), 1400)
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-2xl bg-white/10 px-4 py-3.5 text-white outline-none ring-1 ring-white/20 placeholder:text-[#ffb8ab] focus:ring-2 focus:ring-white'

  return (
    <section id="contact" ref={rootRef} data-bg="#ff8a7a" className="px-5 py-14 text-[#3d0f09] sm:py-16" aria-labelledby="contact-title">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <h2 id="contact-title" className="contact-in max-w-4xl text-[clamp(2.75rem,6.5vw,5.5rem)] font-extrabold leading-[0.98]">
          Let’s get you fully booked.
        </h2>
        <p className="contact-in mt-5 max-w-lg text-lg">
          Tell us what your restaurant needs. Start with a free audit, and we’ll talk through a plan that fits.
        </p>

        <div className="contact-in relative my-4 flex h-[220px] w-full items-center justify-center sm:h-[240px]">
          <div className="watermark absolute text-[clamp(5.5rem,18vw,15rem)]" aria-hidden="true">
            DineVibe
          </div>
          <Dumpling size={200} color="#ff5a4e" look mood={mood} form={status === 'success' ? 'heart' : 'none'} />
        </div>

        {status === 'success' ? (
          <p role="status" className="rounded-[32px] bg-[#5b1a12] px-8 py-6 text-lg font-semibold text-white">
            Thank you! We’ll get back to you within 24 hours.
          </p>
        ) : (
          <form
            onSubmit={submit}
            className="jelly-pill w-full max-w-3xl rounded-[36px] p-2.5 text-left"
          >
            <span className="jelly-shine" aria-hidden="true" />
            <span className="jelly-dash" aria-hidden="true" />
            <span className="jelly-glow" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2 pl-5 sm:flex-nowrap sm:gap-3 sm:pl-7">
              <label htmlFor="c-message" className="shrink-0 text-base font-semibold text-white sm:text-lg">
                My restaurant needs
              </label>
              <input
                id="c-message"
                name="message"
                required
                value={form.message}
                onChange={set}
                onFocus={() => setExpanded(true)}
                placeholder="more weekday covers"
                className="jelly-input min-w-0 flex-1 bg-transparent py-2 text-xl outline-none sm:text-2xl"
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="jelly-btn w-full shrink-0 rounded-full px-7 py-3.5 text-base disabled:opacity-60 sm:w-auto sm:text-lg"
              >
                {!expanded ? 'Book my audit' : status === 'sending' ? 'Sending…' : 'Send'}
              </button>
            </div>

            {expanded && (
              <div ref={extraRef} className="overflow-hidden">
                <div className="grid gap-3 p-4 pt-5 sm:grid-cols-3 sm:p-5">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-white">Your name *</label>
                    <input ref={nameRef} id="c-name" name="name" required value={form.name} onChange={set} autoComplete="name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-white">Email *</label>
                    <input id="c-email" name="email" type="email" required value={form.email} onChange={set} autoComplete="email" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-restaurant" className="mb-1.5 block text-sm font-semibold text-white">Restaurant</label>
                    <input id="c-restaurant" name="restaurant" value={form.restaurant} onChange={set} autoComplete="organization" className={field} />
                  </div>
                </div>
                {status === 'error' && (
                  <p role="alert" className="px-5 pb-4 text-[15px] text-[#ffd0c8]">
                    That didn’t go through. Please try again, or write to {contact.email}.
                  </p>
                )}
              </div>
            )}
          </form>
        )}

        <button type="button" onClick={() => openPlanner()} className="mt-5 min-h-11 px-3 text-[17px] font-semibold underline underline-offset-4 hover:no-underline">
          Not sure what to write? Plan it in five questions
        </button>
        <p className="mt-2 text-[15px]">We reply within 24 hours · No spam, ever.</p>
        <p className="mt-2 text-[15px]">
          Or write to{' '}
          <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-4">
            {contact.email}
          </a>{' '}
          · WhatsApp{' '}
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
            {contact.phone}
          </a>
        </p>
      </div>
    </section>
  )
}
