'use client'

import { useState } from 'react'
import Image from 'next/image'
import Icon from './Icon'
import { DeviceDefs, serviceArt } from './HeroDevices'
import { scrollToTarget } from '@/components/SmoothScrollProvider'
import { caseStudies } from '@/data/caseStudies'
import { launchSteps, products } from '@/data/products'
import { proof } from '@/data/site'
import { showCase, showService, showStep } from '@/lib/plan'

// One short line each, for scanning.
const shorts = {
  pos: 'Orders, GST bills and payments', kitchen: 'All orders in one queue', app: 'Direct orders under your brand',
  site: 'Your menu with online ordering', calls: 'Automated phone ordering', riders: 'Live delivery tracking',
  signage: 'Menus on every screen', loyalty: 'Points, stamps and rewards', reports: 'Sales by hour, channel and dish', marketing: 'Ads, social media and WhatsApp',
}
const groups = [
  { name: 'Restaurant operations', ids: ['pos', 'kitchen', 'signage', 'reports'] },
  { name: 'Ordering and delivery', ids: ['app', 'site', 'calls', 'riders'] },
  { name: 'Customer growth', ids: ['loyalty', 'marketing'], wide: true },
]
const byId = Object.fromEntries(products.map((p) => [p.id, p]))
const clients = caseStudies.map((c) => ({ ...c, ...proof.find((p) => p.id === c.id) }))

const heading = 'text-[13px] font-semibold text-[#7a5145]'
const row = 'nav-item flex w-full items-center gap-3.5 rounded-2xl p-2 text-left'

function Cta({ children }) {
  return <p className="flex items-center gap-2 text-[15px] font-bold text-[#b02917]">{children}<Icon name="arrow" size={17} /></p>
}

function ServicesMenu({ pick }) {
  const [at, setAt] = useState('pos')
  const Art = serviceArt[at]
  const open = (id) => pick(() => {
    showService(id)
    scrollToTarget('#services')
  })
  return (
    <div className="grid grid-cols-[1fr_320px] gap-5 p-5">
      <div className="grid grid-cols-2 content-start gap-x-4 gap-y-3">
        {groups.map((g) => (
          <section key={g.name} aria-label={g.name} className={g.wide ? 'col-span-2 border-t border-[#2b1a14]/10 pt-3' : ''}>
            <p className={`${heading} px-2 pb-1`}>{g.name}</p>
            <ul className={g.wide ? 'grid grid-cols-2 gap-x-4' : ''}>
              {g.ids.map((id) => (
                <li key={id}>
                  <button type="button" data-on={id === at} onPointerEnter={() => setAt(id)} onFocus={() => setAt(id)} onClick={() => open(id)} className={row}>
                    <span className="nav-tile"><Icon name={id} size={20} /></span>
                    <span>
                      <span className="block text-[15px] font-bold leading-tight">{byId[id].name}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#6b4a40]">{shorts[id]}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Mirrors the service in focus, so it is hidden from screen readers and tabbing. */}
      <div aria-hidden="true" onClick={() => open(at)} className="flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#2b1a14]/10 bg-white">
        <div className="nav-stage relative min-h-[210px] flex-1">
          <svg key={at} viewBox="-160 -200 320 210" className="demo-in absolute inset-0 h-full w-full" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
            <defs><DeviceDefs /></defs>
            <g transform={at === 'app' ? 'translate(0 -4) scale(0.86)' : 'translate(0 -12) scale(1.14)'}><Art /></g>
          </svg>
        </div>
        <div className="p-5">
          <p className="min-h-[2.5em] font-display text-xl font-extrabold leading-tight">{byId[at].title}</p>
          <div className="mt-2.5"><Cta>View this service</Cta></div>
        </div>
      </div>
    </div>
  )
}

function WorkMenu({ pick }) {
  const [at, setAt] = useState(0)
  const c = clients[at]
  return (
    <div className="grid grid-cols-[1fr_320px] gap-5 p-5">
      <div>
        <div className={`${heading} flex justify-between px-2 pb-1`}><span>Client</span><span>Six-month result</span></div>
        <ul className="divide-y divide-[#2b1a14]/10">
          {clients.map((k, i) => (
            <li key={k.id} className="py-1">
              <button type="button" data-on={i === at} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => pick(() => showCase(k.id))} className={row}>
                <Image src={k.image} alt="" width={96} height={96} className="h-12 w-12 flex-none rounded-xl object-cover" />
                <span className="flex-1">
                  <span className="block text-[15px] font-bold leading-tight">{k.restaurant}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-[#6b4a40]">{k.category}</span>
                </span>
                <span className="text-right">
                  <span className="flex items-center justify-end gap-1.5 text-[15px] tabular-nums"><span className="text-[#7a5145]">{k.before}</span><Icon name="arrow" size={14} /><strong>{k.after}</strong></span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-[#6b4a40]">{k.metric}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" onClick={() => pick(() => showCase(c.id))} className="flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#2b1a14]/10 bg-white">
        <div className="relative min-h-[170px] flex-1"><Image key={c.id} src={c.image} alt="" fill sizes="320px" className="demo-in object-cover" /></div>
        <div className="p-5">
          <p className="font-display text-xl font-extrabold leading-tight">{c.restaurant}</p>
          <p className="mt-1.5 min-h-[2.8em] text-[14px] leading-snug text-[#6b4a40]">{c.services.join(', ')}</p>
          <div className="mt-2.5"><Cta>View the results</Cta></div>
        </div>
      </div>
    </div>
  )
}

function StepsMenu({ pick }) {
  const [at, setAt] = useState(0)
  const s = launchSteps[at]
  return (
    <div className="p-5">
      <ol className="grid grid-cols-6">
        {launchSteps.map((k, i) => (
          <li key={k.name} className="relative">
            {i > 0 && <span aria-hidden="true" className={`absolute right-1/2 top-[29px] h-0.5 w-full ${i <= at ? 'bg-[#c8321f]' : 'bg-[#2b1a14]/15'}`} />}
            <button
              type="button"
              data-on={i === at}
              onPointerEnter={() => setAt(i)}
              onFocus={() => setAt(i)}
              onClick={() => pick(() => {
                showStep(i)
                scrollToTarget('#steps')
              })}
              className="nav-step relative flex w-full flex-col items-center rounded-2xl px-2 py-2 text-center"
            >
              <span className={`nav-tile rounded-full font-display text-[16px] font-extrabold ${i < at ? 'is-past' : ''}`}>{i + 1}</span>
              <span className="mt-2.5 block text-[15px] font-bold leading-tight">{k.name}</span>
              <span className="mt-1 block text-[13px] leading-snug text-[#6b4a40]">{k.title.replace('.', '')}</span>
            </button>
          </li>
        ))}
      </ol>
      <dl className="mt-4 grid grid-cols-2 overflow-hidden rounded-3xl border border-[#2b1a14]/10 bg-white">
        {[['What we do', s.we], ['What we need from you', s.you]].map(([term, text], i) => (
          <div key={term} className={`px-6 py-5 ${i ? 'border-l border-[#2b1a14]/10' : ''}`}>
            <dt className={heading}>{term}</dt>
            <dd key={text} className="demo-in mt-1.5 min-h-[2.9em] text-[16px] font-semibold leading-snug">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const menus = { services: ServicesMenu, work: WorkMenu, steps: StepsMenu }

export default function NavMenu({ id, onDone }) {
  const Menu = menus[id]
  return (
    <Menu
      pick={(go) => {
        onDone()
        go()
      }}
    />
  )
}
