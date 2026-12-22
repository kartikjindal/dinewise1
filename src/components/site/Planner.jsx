'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Dumpling from './Dumpling'
import PlanPreview from './PlanPreview'
import { planQuestions } from '@/data/products'
import { contact } from '@/data/site'
import { scrollToTarget } from '@/components/SmoothScrollProvider'

const REVIEW = planQuestions.length
const letters = 'ABCDEFGH'

const isAnswered = (q, answers) => (q.multi ? (answers[q.id] || []).length > 0 : Boolean(answers[q.id]))
const answerText = (q, answers) =>
  q.options.filter((o) => (q.multi ? (answers[q.id] || []).includes(o.id) : answers[q.id] === o.id)).map((o) => o.name).join(', ')

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Confetti over the finished brief. */
function party(dialog) {
  if (calm()) return
  const colors = ['#ff8a7a', '#ffd166', '#c6efa8', '#a9d4ff', '#e3d3ff']
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('span')
    el.setAttribute('aria-hidden', 'true')
    el.style.cssText = `position:fixed;left:${Math.random() * 100}%;top:-20px;width:10px;height:16px;border-radius:3px;background:${colors[i % 5]};pointer-events:none;z-index:10`
    dialog.append(el)
    gsap.to(el, {
      y: window.innerHeight + 60, x: (Math.random() - 0.5) * 220, rotate: Math.random() * 900 - 450,
      duration: 1.6 + Math.random() * 1.4, delay: Math.random() * 0.5, ease: 'power1.in', onComplete: () => el.remove(),
    })
  }
}

/** The answers after choosing option `o` of question `q` (or un-choosing it). */
function choose(answers, q, o) {
  if (!q.multi) return { ...answers, [q.id]: o.id }
  const cur = answers[q.id] || []
  if (cur.includes(o.id)) return { ...answers, [q.id]: cur.filter((x) => x !== o.id) }
  if (o.alone) return { ...answers, [q.id]: [o.id] }
  const alone = q.options.filter((x) => x.alone).map((x) => x.id)
  return { ...answers, [q.id]: [...cur.filter((x) => !alone.includes(x)), o.id] }
}

/** "Plan your project": five questions, a live preview, and a ready-written brief. */
export default function Planner() {
  const dialogRef = useRef(null)
  const titleRef = useRef(null)
  const bodyRef = useRef(null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [name, setName] = useState('')
  // Set while changing one answer from the review, so "Next" returns there.
  const [editing, setEditing] = useState(false)
  // The answer under the mouse, shown in the restaurant before it's chosen.
  const [hovered, setHovered] = useState(null)
  const [dir, setDir] = useState(1)
  const [said, setSaid] = useState(null)
  const [mood, setMood] = useState('idle')
  const sceneRef = useRef(null)
  const percentRef = useRef(null)
  const moodTimer = useRef(null)

  const q = planQuestions[step]
  const answered = planQuestions.filter((x) => isAnswered(x, answers)).length
  const percent = Math.round((answered / REVIEW) * 100)
  const canNext = !q || isAnswered(q, answers)
  const isOn = (o) => (q.multi ? (answers[q.id] || []).includes(o.id) : answers[q.id] === o.id)
  const preview = q && hovered && !isOn(hovered) ? choose(answers, q, hovered) : answers

  // Count the percentage up instead of jumping.
  useEffect(() => {
    const el = percentRef.current
    const n = { v: parseInt(el.textContent, 10) || 0 }
    const tween = gsap.to(n, { v: percent, duration: calm() ? 0 : 0.7, ease: 'power2.out', onUpdate: () => (el.textContent = `${Math.round(n.v)}%`) })
    return () => tween.kill()
  }, [percent])

  useEffect(() => () => clearTimeout(moodTimer.current), [])

  const cheer = () => {
    clearTimeout(moodTimer.current)
    setMood('happy')
    moodTimer.current = setTimeout(() => setMood('idle'), 1200)
  }

  /** The chosen answer's icon flies from its card into the restaurant. */
  const fly = (o) => {
    const from = dialogRef.current.querySelector(`[data-option="${o.id}"] .plan-emoji`)
    if (!from || calm()) return
    const a = from.getBoundingClientRect()
    const b = sceneRef.current.getBoundingClientRect()
    const el = document.createElement('span')
    el.textContent = o.emoji
    el.setAttribute('aria-hidden', 'true')
    el.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;font-size:32px;line-height:1;pointer-events:none;z-index:10`
    dialogRef.current.append(el)
    gsap
      .timeline({ onComplete: () => el.remove() })
      .to(el, { x: b.left + b.width / 2 - a.left - 16, duration: 0.65, ease: 'power1.in' }, 0)
      .to(el, { y: b.top + b.height / 2 - a.top - 90, duration: 0.3, ease: 'power2.out' }, 0)
      .to(el, { y: b.top + b.height * 0.6 - a.top, duration: 0.35, ease: 'power2.in' }, 0.3)
      .to(el, { scale: 0.2, opacity: 0, duration: 0.18 }, 0.52)
      .fromTo(sceneRef.current, { scaleY: 0.96, scaleX: 1.03 }, { scaleY: 1, scaleX: 1, transformOrigin: '50% 100%', duration: 0.6, ease: 'elastic.out(1.1, 0.4)' }, 0.62)
  }

  useEffect(() => {
    const onPlan = (e) => {
      const need = e.detail
      if (need) {
        setAnswers((a) => {
          const cur = (a.needs || []).filter((x) => x !== 'unsure')
          return { ...a, needs: cur.includes(need) ? cur : [...cur, need] }
        })
      }
      setStep(0)
      setHovered(null)
      setEditing(false)
      window.__lenis?.stop()
      if (!dialogRef.current.open) dialogRef.current.showModal()
      titleRef.current?.focus()
    }
    window.addEventListener('dv:plan', onPlan)
    return () => window.removeEventListener('dv:plan', onPlan)
  }, [])

  const show = (n) => {
    setDir(n < step ? -1 : 1)
    setHovered(null)
    setStep(n)
    if (n === REVIEW) {
      setSaid({ say: 'Look at that. I’d eat here!', form: 'heart' })
      cheer()
      party(dialogRef.current)
    }
    requestAnimationFrame(() => {
      bodyRef.current?.scrollTo(0, 0)
      titleRef.current?.focus()
    })
  }
  const next = () => {
    if (!canNext) return
    show(editing ? REVIEW : step + 1)
    setEditing(false)
  }

  const pick = (o) => {
    const adding = !isOn(o)
    setAnswers((a) => choose(a, q, o))
    setHovered(null)
    if (!adding) return
    setSaid(o)
    cheer()
    fly(o)
  }

  const onKeyDown = (e) => {
    if (!q || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT') return
    const i = letters.indexOf(e.key.toUpperCase())
    if (e.key.length === 1 && i >= 0 && q.options[i]) pick(q.options[i])
  }

  const lines = planQuestions.map((x) => `${x.label}: ${answerText(x, answers)}`)
  if (name.trim()) lines.unshift(`Restaurant: ${name.trim()}`)
  const whatsapp = `${contact.whatsapp}?text=${encodeURIComponent(`Hi DineVibe! Here's my project brief.\n\n${lines.join('\n')}\n\nCan we set up a call?`)}`

  const sendByForm = () => {
    dialogRef.current.close()
    // The form already reads "My restaurant needs …" and has its own name field.
    const [needs, ...rest] = planQuestions
    const message = [answerText(needs, answers), ...rest.map((x) => `${x.label}: ${answerText(x, answers)}`)].join(' · ')
    window.dispatchEvent(new CustomEvent('dv:brief', { detail: { message, restaurant: name.trim() } }))
    // Let Lenis restart first.
    setTimeout(() => scrollToTarget('#contact'), 60)
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={() => window.__lenis?.start()}
      onKeyDown={onKeyDown}
      data-lenis-prevent
      aria-labelledby="plan-title"
      className="plan-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#fff4e6] text-[#2b1a14] open:grid max-lg:grid-rows-[auto_1fr] lg:grid-cols-[minmax(320px,0.8fr)_1.2fr]"
    >
      <aside className="relative flex min-h-0 flex-col bg-[#2b1a14] p-4 text-white lg:p-9" aria-label="Your project so far">
        {/* Dumpling comments on each answer. Tap for a jump. */}
        <div className="absolute bottom-4 left-4 flex items-center gap-5 lg:static">
          <button type="button" onClick={cheer} aria-label="Say hello to Dumpling" className="flex-none rounded-full">
            <Dumpling size={92} color="#ff5a4e" form={said?.form} mood={mood} look className="max-lg:!h-14 max-lg:!w-14" />
          </button>
          <p key={said?.say} className="demo-pop hidden max-w-[17rem] rounded-3xl rounded-bl-md bg-white px-5 py-3.5 font-display text-lg font-bold leading-snug text-[#2b1a14] lg:block" aria-hidden="true">
            {said?.say || 'Tell me about your place and I’ll build it.'}
          </p>
        </div>
        <div className="h-[19vh] min-h-0 lg:h-auto lg:flex-1 lg:py-6">
          <div ref={sceneRef} className="h-full"><PlanPreview answers={preview} name={name} /></div>
        </div>
        <div className="hidden lg:block">
          <div className="flex items-end justify-between gap-4">
            <p><span className="font-display text-5xl font-extrabold"><span ref={percentRef}>0%</span></span> of your brief done</p>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/15">
            <div className="h-full origin-left rounded-full bg-[#ff8a7a] transition-transform duration-500" style={{ transform: `scaleX(${percent / 100})` }} />
          </div>
          <p className="mt-4 text-[15px] text-white/80">Next comes a free audit. We agree the scope, timeline and price together on a call.</p>
        </div>
      </aside>

      <div className="flex min-h-0 flex-col">
        <header className="flex items-center justify-between gap-4 px-5 pt-4 lg:px-12 lg:pt-8">
          <ol className="flex flex-1 items-center gap-1.5 sm:max-w-sm" aria-label="Progress">
            {planQuestions.map((x, i) => (
              <li key={x.id} className="flex-1" aria-current={i === step ? 'step' : undefined}>
                <span className="sr-only">{x.label}{isAnswered(x, answers) ? ', answered' : ''}</span>
                <span className={`block h-2 rounded-full transition-colors duration-500 ${i === step ? 'bg-[#c8321f]' : isAnswered(x, answers) ? 'bg-[#2b1a14]' : 'bg-[#2b1a14]/15'}`} />
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => dialogRef.current.close()} className="min-h-11 rounded-full bg-white px-5 text-[15px] font-semibold hover:bg-[#ffe3d3]">Close</button>
        </header>

        <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-5 lg:px-12 lg:py-6">
          <div key={step} className="plan-step max-w-3xl" style={{ '--dir': dir }}>
            <h2 id="plan-title" ref={titleRef} tabIndex={-1} className="text-[clamp(1.8rem,3.2vw,2.75rem)] font-extrabold leading-[1.04] outline-none">
              {q ? q.title : 'Here’s where we’ll start.'}
            </h2>
            {q ? (
              <>
                <p className="mt-2 text-lg">{q.multi ? 'Choose all that apply.' : 'Choose one.'}<span className="hidden lg:inline"> Point at one to see it happen.</span></p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-3" role="group" aria-labelledby="plan-title">
                  {q.options.map((o, i) => {
                    const on = isOn(o)
                    return (
                      <button
                        key={o.id}
                        type="button"
                        aria-pressed={on}
                        data-option={o.id}
                        style={{ animationDelay: `${80 + i * 45}ms` }}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(o)}
                        onPointerLeave={() => setHovered(null)}
                        onClick={() => pick(o)}
                        className={`plan-option flex min-h-16 items-center gap-4 rounded-3xl px-4 py-3.5 text-left transition active:scale-[0.98] ${on ? 'bg-[#ff8a7a]' : 'bg-white hover:bg-[#ffe3d3]'}`}
                      >
                        <span className={`grid h-9 w-9 flex-none place-items-center rounded-full font-bold transition-colors ${on ? 'bg-[#2b1a14] text-white' : 'bg-[#f6ebe0]'}`} aria-hidden="true">{on ? '✓' : letters[i]}</span>
                        <span className="flex-1">
                          <span className="block font-display text-lg font-bold leading-tight sm:text-xl">{o.name}</span>
                          {o.note && <span className="mt-1 block text-[15px] leading-snug">{o.note}</span>}
                        </span>
                        <span className="plan-emoji flex-none text-[28px] leading-none" aria-hidden="true">{o.emoji}</span>
                      </button>
                    )
                  })}
                </div>
              </>
            ) : (
              <>
                <p className="mt-2 max-w-xl text-lg">Check your answers, then send them to us on WhatsApp. The message is already written.</p>
                <label htmlFor="plan-name" className="mt-6 block font-semibold">Restaurant name (optional)</label>
                <input id="plan-name" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} autoComplete="organization" className="mt-2 min-h-12 w-full max-w-md rounded-2xl bg-white px-4 text-lg" />
                <dl className="mt-6">
                  {planQuestions.map((x, i) => (
                    <div key={x.id} className="flex items-start gap-4 border-t border-[#2b1a14]/15 py-3">
                      <div className="flex-1 sm:flex sm:gap-4">
                        <dt className="sm:w-44 sm:flex-none">{x.label}</dt>
                        <dd className="font-semibold">{answerText(x, answers)}</dd>
                      </div>
                      <button
                        type="button"
                        aria-label={`Change: ${x.label}`}
                        onClick={() => {
                          setEditing(true)
                          show(i)
                        }}
                        className="-my-1.5 min-h-10 px-2 font-semibold underline underline-offset-4 hover:no-underline"
                      >
                        Change
                      </button>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2b1a14]/10 px-5 py-4 lg:px-12 lg:py-5">
          {step > 0 ? (
            <button type="button" onClick={() => show(step - 1)} className="min-h-11 px-2 font-semibold hover:underline">← Back</button>
          ) : (
            <p className="hidden text-[15px] sm:block">You can also press A to {letters[q.options.length - 1]}.</p>
          )}
          {q ? (
            <button type="button" onClick={next} disabled={!canNext} className="ml-auto min-h-13 rounded-full bg-[#2b1a14] px-8 py-3.5 text-lg font-bold text-white transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100">
              {editing || step === REVIEW - 1 ? 'Review my brief' : 'Next'}
            </button>
          ) : (
            <div className="ml-auto flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
              <button type="button" onClick={sendByForm} className="min-h-11 px-2 font-semibold underline underline-offset-4 hover:no-underline">Use the contact form</button>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#0f6b46] px-7 py-3.5 text-lg font-bold text-white transition-transform hover:scale-[1.03] active:scale-95">Send on WhatsApp</a>
            </div>
          )}
        </footer>
      </div>
    </dialog>
  )
}
