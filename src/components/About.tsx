import { cz } from '../content'

export default function About() {
  return (
    <section id="o-nas" className="py-20 lg:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <h2 className="title">{cz('Na českém trhu od roku 2017')}</h2>
        <div className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
          <p className="text-ink">
            {cz('Jsme mladá, dynamicky se rozvíjející firma. Portfolio tradičních služeb posouváme dále pomocí inovativních řešení.')}
          </p>
          <p>
            {cz('Specializujeme se na expresní vnitrostátní a mezinárodní dopravu osob i zboží, především v Česku, Německu, Slovensku, Rakousku a Holandsku. Každou cestu šijeme na míru vašim potřebám.')}
          </p>
        </div>
      </div>
    </section>
  )
}
