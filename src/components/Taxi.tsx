import { ArrowRight, BusFront, Car, UserRound } from 'lucide-react'
import { cz, type Inquiry } from '../content'

const options = [
  { icon: Car, name: 'Osobní vozidlo', text: 'Individuální expresní přeprava po celé Evropě.' },
  { icon: BusFront, name: 'Mikrobus', text: 'Když vás jede víc najednou.' },
  { icon: UserRound, name: 'Vozidlo s řidičem', text: 'Pronájem například na služební cestu.' },
]

export default function Taxi({ onInquire }: { onInquire: (i: Partial<Inquiry>) => void }) {
  return (
    <section id="taxi" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="title">Taxi</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {cz('Nevozíme jen zboží. Zajišťujeme i individuální expresní přepravu osob po celé Evropě.')}
          </p>
          <button type="button" onClick={() => onInquire({ what: 'Přeprava osob' })} className="btn mt-8 bg-ink text-white hover:bg-slate">
            Poptat jízdu <ArrowRight size={18} aria-hidden />
          </button>
        </div>
        <ul className="border-t border-line">
          {options.map(({ icon: Icon, name, text }) => (
            <li key={name} className="flex items-center gap-5 border-b border-line py-6 sm:gap-7">
              <Icon size={36} strokeWidth={1.6} className="shrink-0" aria-hidden />
              <div>
                <h3 className="text-xl font-bold sm:text-2xl">{name}</h3>
                <p className="mt-1 text-lg text-muted">{cz(text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
