import { useState } from 'react'
import { Check } from 'lucide-react'
import { cz } from '../content'

type Region = { id: string; name: string; served: boolean; d: string }

const regions: Region[] = [
  { id: 'kv', name: 'Karlovarský', served: true, d: '234,400 256,420 275,385 312,375 328,381 355,392 364,433 325,460 285,467 258,440' },
  { id: 'ul', name: 'Ústecký', served: true, d: '328,381 357,352 385,332 425,318 476,288 462,268 494,276 500,297 475,325 488,357 478,384 445,387 410,402 364,433 355,392' },
  { id: 'lb', name: 'Liberecký', served: true, d: '500,297 538,290 540,266 568,268 583,300 606,305 612,345 560,350 540,337 515,355 488,357 475,325' },
  { id: 'hk', name: 'Královéhradecký', served: true, d: '606,305 655,326 690,316 700,328 678,355 717,401 685,419 650,404 594,416 590,388 565,378 560,350 612,345' },
  { id: 'pa', name: 'Pardubický', served: true, d: '594,416 650,404 685,419 717,401 735,407 748,392 740,425 755,465 753,490 709,495 690,482 655,480 606,460 594,432' },
  { id: 'st', name: 'Středočeský', served: true, d: '364,433 410,402 445,387 478,384 488,357 515,355 540,337 560,350 565,378 590,388 594,416 594,432 606,460 578,487 547,511 490,520 420,528 412,495 422,460 385,440' },
  { id: 'pr', name: 'Praha', served: true, d: '466,430 490,416 520,428 507,445 484,452' },
  { id: 'pl', name: 'Plzeňský', served: false, d: '285,467 325,460 364,433 385,440 422,460 412,495 420,528 415,575 398,623 360,590 330,562 300,545 270,495' },
  { id: 'jc', name: 'Jihočeský', served: false, d: '420,528 490,520 547,511 548,548 605,572 625,585 625,613 600,608 563,604 560,645 535,675 492,687 460,680 425,645 398,623 415,575' },
  { id: 'vy', name: 'Vysočina', served: false, d: '606,460 655,480 690,482 709,495 705,550 695,585 655,600 625,613 625,585 605,572 548,548 547,511 578,487' },
  { id: 'jm', name: 'Jihomoravský', served: false, d: '709,495 753,490 765,525 775,505 798,540 800,570 835,590 858,607 808,610 783,654 780,640 735,628 720,640 685,640 625,613 655,600 695,585 705,550' },
  { id: 'ol', name: 'Olomoucký', served: false, d: '748,392 767,380 748,348 800,358 812,375 790,400 790,440 845,458 873,490 840,512 798,540 775,505 765,525 753,490 755,465 740,425' },
  { id: 'ms', name: 'Moravskoslezský', served: false, d: '812,375 845,360 840,390 880,405 940,418 950,450 972,458 979,480 937,507 915,492 873,490 845,458 790,440 790,400' },
  { id: 'zl', name: 'Zlínský', served: false, d: '873,490 915,492 937,507 908,530 903,572 882,590 858,607 835,590 800,570 798,540 840,512' },
]
const served = ['pr', 'st', 'ul', 'lb', 'hk', 'pa', 'kv'].map((id) => regions.find((r) => r.id === id)!)

export default function RegionMap() {
  const [active, setActive] = useState<string | null>(null)
  return (
    <section id="cesko" className="py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="title">Vnitrostátní přeprava</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {cz('Ať už potřebujete pomoc v domácnosti, stěhujete, rušíte sklad nebo máme odvézt vaše zboží, jsme tu pro vás. Při přepravě v rámci Česka můžeme cestu začít kdekoli v těchto krajích:')}
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-x-4 min-[420px]:grid-cols-2" onMouseLeave={() => setActive(null)}>
            {served.map((r) => (
              <li
                key={r.id}
                onMouseEnter={() => setActive(r.id)}
                className={`flex items-center gap-2.5 rounded-md px-2 py-2 font-medium transition-colors ${active === r.id ? 'bg-accent' : ''}`}
              >
                <Check size={18} strokeWidth={2.5} aria-hidden /> {r.name}
              </li>
            ))}
          </ul>
        </div>
        <svg
          viewBox="228 258 758 436"
          className="w-full"
          role="img"
          aria-label="Mapa krajů České republiky se zvýrazněnými kraji, kde může přeprava začít"
          onMouseLeave={() => setActive(null)}
        >
          {/* Praha leží uvnitř Středočeského kraje, kreslí se proto až po něm */}
          {regions.map((r) => (
            <polygon
              key={r.id}
              points={r.d}
              strokeLinejoin="round"
              strokeWidth="3"
              onMouseEnter={() => setActive(r.served ? r.id : null)}
              className={`stroke-white transition-colors duration-200 ${
                !r.served ? 'fill-[#dce1e4]' : active === r.id ? 'fill-accent' : 'fill-slate'
              }`}
            />
          ))}
        </svg>
      </div>
    </section>
  )
}
