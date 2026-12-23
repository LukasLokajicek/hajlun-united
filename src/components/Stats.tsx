import { stats } from '../content'

export default function Stats() {
  return (
    <section aria-label="Hajlun united v číslech" className="pt-14 lg:pt-20">
      <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end border-l-4 border-accent pl-5">
            <dt className="mt-2 text-base leading-snug text-muted sm:text-lg">{s.label}</dt>
            <dd className="font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
