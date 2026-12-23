/** Veškeré texty a údaje webu na jednom místě. */

/** Fotky se zatím načítají ze stávajícího webu. Před spuštěním je uložte do
 *  public/img a změňte cesty např. na '/img/dodavky.jpg'. */
export const images = {
  vans: 'https://hajlununited.cz/img/AdobeStock_64839067-squashed.jpeg',
  highway: 'https://hajlununited.cz/img/highway.jpg',
}

export const company = {
  name: 'Hajlun united s.r.o.',
  street: 'Korunní 2569/108',
  city: '101 00 Praha Vinohrady',
  ico: '06454593',
  dataBox: 'fyerkw3',
  email: 'info@hajlununited.cz',
  phone: '+420 721 299 770',
  phoneHref: 'tel:+420721299770',
  facebook: 'https://www.facebook.com/hajlununited',
}

export const nav = [
  { href: '#cesko', label: 'Po Česku' },
  { href: '#evropa', label: 'Po Evropě' },
  { href: '#taxi', label: 'Taxi' },
  { href: '#varianty', label: 'Varianty služeb' },
  { href: '#o-nas', label: 'O nás' },
  { href: '#kontakt', label: 'Kontakt' },
]

/** Rok založení; pořadí roku na trhu se počítá samo. */
const founded = 2017

export const stats = [
  { value: '120+', label: 'realizovaných zakázek' },
  { value: `${new Date().getFullYear() - founded + 1}.`, label: 'rok na českém trhu' },
  { value: '5', label: 'zemí, kam jezdíme nejčastěji' },
  { value: '7', label: 'krajů, kde vás naložíme' },
]

export const countries = ['Česko', 'Německo', 'Slovensko', 'Rakousko', 'Holandsko']

export const variants = ['Exklusiv', 'Standard', 'Budget'] as const
export type Variant = (typeof variants)[number]

export const variantInfo: Record<Variant, string> = {
  Exklusiv: 'Kompletní servis na klíč. Stačí říct co, odkud a kam, my zařídíme všechno ostatní.',
  Standard: 'Vše za vás naložíme, odvezeme i vyložíme. Balení je na vás.',
  Budget: 'Vozidlo s řidičem za nejnižší sazbu.',
}

export const variantRows: { label: string; in: Variant[] }[] = [
  { label: 'Vozidlo s řidičem', in: ['Exklusiv', 'Standard', 'Budget'] },
  { label: 'Nakládka a vykládka', in: ['Exklusiv', 'Standard'] },
  { label: 'Balení', in: ['Exklusiv'] },
  { label: 'Zařízení všeho ostatního', in: ['Exklusiv'] },
]

export type Inquiry = { from: string; to: string; what: string; variant: '' | Variant }

/** Pevná mezera za jednopísmennými předložkami a spojkami. */
export const cz = (s: string) => s.replace(/(^|\s)([ksvzouaiKSVZOUAI])\s/g, '$1$2\u00a0')
