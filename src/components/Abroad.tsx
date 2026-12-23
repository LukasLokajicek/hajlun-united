import { countries, cz, images } from '../content'

export default function Abroad() {
  return (
    <section id="evropa" className="on-dark relative isolate overflow-hidden bg-ink text-white">
      <img src={images.highway} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/75 to-ink/20" aria-hidden />
      <div className="wrap py-24 lg:py-36">
        <h2 className="title max-w-2xl">Mezinárodní přeprava</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
          {cz('Díky zázemí v zahraničí a znalostem místních poměrů nabízíme bezkonkurenční služby i po celé Evropě. Nejčastěji jezdíme tady:')}
        </p>
        <ul className="mt-14 flex flex-col lg:flex-row">
          {countries.map((c, i) => (
            <li
              key={c}
              className="relative flex-1 border-l-4 border-accent pb-8 pl-7 last:pb-0 lg:border-t-4 lg:border-l-0 lg:pt-7 lg:pb-0 lg:pl-0"
            >
              <span
                className={`absolute top-1 -left-[0.7rem] size-[1.15rem] rounded-full border-4 border-accent lg:-top-[0.7rem] lg:left-0 ${i === 0 ? 'bg-accent' : 'bg-ink'}`}
                aria-hidden
              />
              <span className="font-display text-xl font-bold xl:text-2xl">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
