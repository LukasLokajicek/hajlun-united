import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { company, nav } from '../content'
import Logo from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-ink text-white on-dark">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <a href="#top" aria-label="Hajlun united, na začátek stránky" onClick={() => setOpen(false)}>
          <Logo className="h-11 w-auto" />
        </a>
        <nav aria-label="Hlavní" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="font-medium underline-offset-8 hover:underline">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={company.phoneHref} className="btn hidden border border-white/40 px-5 py-3 hover:bg-white hover:text-ink sm:inline-flex">
            <Phone size={18} aria-hidden /> {company.phone}
          </a>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-md hover:bg-slate lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobilní"
          className="absolute inset-x-0 top-full border-t border-white/15 bg-ink pb-6 shadow-lg lg:hidden"
        >
          <div className="wrap flex flex-col">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/15 py-4 font-display text-lg font-medium"
              >
                {n.label}
              </a>
            ))}
            <a href={company.phoneHref} className="btn mt-5 bg-accent text-ink">
              <Phone size={18} aria-hidden /> {company.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
