import { Check, Minus } from 'lucide-react'
import { cz, variantInfo, variantRows, variants, type Inquiry } from '../content'

export default function Variants({ onInquire }: { onInquire: (i: Partial<Inquiry>) => void }) {
  return (
    <section id="varianty" className="bg-mist py-20 lg:py-28">
      <div className="wrap">
        <h2 className="title max-w-3xl">{cz('Kolik práce necháte na nás?')}</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          {cz('Od samotného vozidla s řidičem až po kompletní servis na klíč.')}
        </p>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {variants.map((v) => {
            const top = v === 'Exklusiv'
            return (
              <article key={v} className={`flex flex-col rounded-lg p-7 sm:p-8 ${top ? 'bg-ink text-white on-dark' : 'bg-white'}`}>
                <h3 className="text-2xl font-bold sm:text-3xl">{v}</h3>
                <p className={`mt-3 text-lg leading-relaxed lg:min-h-28 ${top ? 'text-white/85' : 'text-muted'}`}>{cz(variantInfo[v])}</p>
                <ul className={`mt-6 mb-8 border-t ${top ? 'border-white/25' : 'border-line'}`}>
                  {variantRows.map((r) => {
                    const has = r.in.includes(v)
                    return (
                      <li
                        key={r.label}
                        className={`flex items-center gap-3 border-b py-3 ${top ? 'border-white/25' : 'border-line'} ${has ? 'font-medium' : 'text-muted'}`}
                      >
                        {has ? <Check size={20} strokeWidth={2.5} aria-hidden /> : <Minus size={20} aria-hidden />}
                        <span>
                          {r.label}
                          {!has && <span className="sr-only"> – není součástí</span>}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                <button
                  type="button"
                  onClick={() => onInquire({ variant: v })}
                  className={`btn mt-auto ${top ? 'bg-accent text-ink hover:bg-white' : 'border-2 border-ink hover:bg-ink hover:text-white'}`}
                >
                  Poptat {v}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
