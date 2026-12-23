import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { cz, images, type Inquiry } from '../content'

export default function Hero({ onInquire }: { onInquire: (i: Partial<Inquiry>) => void }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    onInquire({ from: String(d.get('from')), to: String(d.get('to')), what: String(d.get('what')) })
  }

  return (
    <section id="top" className="on-dark relative overflow-hidden">
      {/* Tmavá plocha končí v polovině poptávkového panelu */}
      <div className="absolute inset-x-0 top-0 bottom-28 bg-ink sm:bottom-20" aria-hidden />

      <div className="relative grid lg:min-h-[35rem] lg:grid-cols-2">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-5 pt-10 pb-10 text-white sm:px-8 lg:mr-0 lg:max-w-[40rem] lg:py-16 lg:pr-12">
          <h1 className="text-[2.6rem] leading-[1.04] font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
            {cz('Váš spolehlivý partner v přepravě')}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85 sm:text-xl">
            {cz('Expresní vnitrostátní a mezinárodní doprava osob i zboží, individuálně šitá na míru vašim potřebám.')}
          </p>
        </div>

        <div className="relative h-72 sm:h-96 lg:h-auto">
          <img
            src={images.vans}
            alt="Řada bílých dodávek připravených k výjezdu"
            className="absolute inset-0 size-full rounded-bl-[5rem] object-cover object-[40%_60%] sm:rounded-bl-[9rem]"
            fetchPriority="high"
          />
          {/* Oblouk „J“ z loga jako silnice kolem fotky */}
          <svg className="absolute -bottom-5 -left-5 hidden size-60 lg:block" viewBox="0 0 240 240" fill="none" aria-hidden>
            <path className="route-draw" pathLength="1" d="M5 0V70Q5 235 170 235H240" stroke="var(--color-accent)" strokeWidth="8" />
          </svg>
        </div>
      </div>

      <div className="wrap relative pt-8 pb-4 lg:pt-14">
        <form
          onSubmit={submit}
          className="grid gap-4 rounded-lg bg-slate p-5 text-white sm:grid-cols-2 sm:p-7 lg:grid-cols-[1fr_1fr_1.3fr_auto] lg:items-end"
        >
          <label className="block">
            <span className="mb-2 block font-medium">Odkud</span>
            <input name="from" className="field" placeholder="Praha" autoComplete="off" />
          </label>
          <label className="block">
            <span className="mb-2 block font-medium">Kam</span>
            <input name="to" className="field" placeholder="Drážďany" autoComplete="off" />
          </label>
          <label className="block">
            <span className="mb-2 block font-medium">Co nebo koho vezeme</span>
            <input name="what" className="field" placeholder="Vybavení bytu 2+1" autoComplete="off" />
          </label>
          <button className="btn self-end bg-accent text-ink hover:bg-white">
            Poptat přepravu <ArrowRight size={18} aria-hidden />
          </button>
        </form>
      </div>
    </section>
  )
}
