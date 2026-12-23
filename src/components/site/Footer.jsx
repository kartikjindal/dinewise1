'use client'

import ToyBox from './ToyBox'
import { products } from '@/data/products'
import { contact, nav } from '@/data/site'
import { openPlanner, showService } from '@/lib/plan'

const link = 'inline-block py-1.5 transition-all duration-200 hover:translate-x-1.5 hover:text-[#ffb3a7]'

export default function Footer() {
  return (
    <footer className="relative rounded-t-[40px] bg-[#2b1a14] px-5 pb-8 pt-10 text-white sm:rounded-t-[64px] sm:pt-14">
      <div className="mx-auto max-w-6xl">
        <ToyBox />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.3fr_1fr]">
          <div>
            <p className="max-w-xs font-display text-3xl font-extrabold leading-tight">Hungry for more guests?</p>
            <button type="button" onClick={() => openPlanner()} className="mt-5 rounded-full bg-[#ff8a7a] px-7 py-3.5 text-base font-bold text-[#2b1a14] transition-transform hover:scale-[1.04] active:scale-95">
              Plan your project
            </button>
          </div>
          <nav aria-label="Footer">
            <h2 className="font-display text-xl font-bold">Explore</h2>
            <ul className="mt-3">
              {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className={link}>{n.label}</a></li>)}
              <li><a href="#top" className={link}>Back to top</a></li>
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2 className="font-display text-xl font-bold">Try a service</h2>
            <ul className="mt-3 columns-2 gap-6">
              {products.map((p) => <li key={p.id}><a href="#services" onClick={() => showService(p.id)} className={link}>{p.name}</a></li>)}
            </ul>
          </nav>
          <div>
            <h2 className="font-display text-xl font-bold">Talk to us</h2>
            <ul className="mt-3">
              <li><a href={`mailto:${contact.email}`} className={`${link} break-all`}>{contact.email}</a></li>
              <li><a href={contact.whatsapp} target="_blank" rel="noreferrer" className={link}>WhatsApp {contact.phone}</a></li>
              <li><a href={contact.instagram} target="_blank" rel="noreferrer" className={link}>Instagram</a></li>
              <li><a href={contact.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <p className="mt-12 pb-16 flex flex-wrap justify-between gap-x-8 gap-y-1 text-[15px] text-[#d7c9c4]">
          <span>© {new Date().getFullYear()} DineVibe Studio</span>
          <span>Working with restaurants across India</span>
        </p>
      </div>
    </footer>
  )
}
