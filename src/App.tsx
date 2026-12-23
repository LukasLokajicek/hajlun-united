import { useState } from 'react'
import type { Inquiry } from './content'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import RegionMap from './components/RegionMap'
import Abroad from './components/Abroad'
import Taxi from './components/Taxi'
import Variants from './components/Variants'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [inquiry, setInquiry] = useState<Inquiry>({ from: '', to: '', what: '', variant: '' })

  /** Předvyplní kontaktní formulář a přesune na něj uživatele. */
  const inquire = (patch: Partial<Inquiry>) => {
    setInquiry((i) => ({ ...i, ...patch }))
    document.getElementById('kontakt')?.scrollIntoView()
    document.getElementById('contact-name')?.focus({ preventScroll: true })
  }

  return (
    <>
      <Header />
      <main>
        <Hero onInquire={inquire} />
        <Stats />
        <RegionMap />
        <Abroad />
        <Taxi onInquire={inquire} />
        <Variants onInquire={inquire} />
        <About />
        <Contact inquiry={inquiry} setInquiry={setInquiry} />
      </main>
      <Footer />
    </>
  )
}
