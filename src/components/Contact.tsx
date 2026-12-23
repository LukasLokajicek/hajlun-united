import { useState, type FormEvent } from 'react'
import { Mail, Phone, Send } from 'lucide-react'
import { company, cz, variants, type Inquiry } from '../content'

/** Adresa, která formulář zpracuje (viz README). Bez ní se otevře předvyplněný e-mail. */
const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

type Props = { inquiry: Inquiry; setInquiry: (i: Inquiry) => void }

export default function Contact({ inquiry, setInquiry }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')
  const bind = (key: keyof Inquiry) => ({
    name: key,
    value: inquiry[key],
    onChange: (e: { target: { value: string } }) => setInquiry({ ...inquiry, [key]: e.target.value } as Inquiry),
  })

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (!endpoint) {
      const rows: [string, string][] = [
        ['Jméno', 'name'], ['E-mail', 'email'], ['Telefon', 'phone'], ['Odkud', 'from'],
        ['Kam', 'to'], ['Co vezeme', 'what'], ['Varianta', 'variant'], ['Zpráva', 'message'],
      ]
      const body = rows.filter(([, k]) => data.get(k)).map(([l, k]) => `${l}: ${data.get(k)}`).join('\r\n')
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Poptávka přepravy')}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setInquiry({ from: '', to: '', what: '', variant: '' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const label = 'mb-2 block font-medium'
  return (
    <section id="kontakt" className="on-dark bg-ink py-20 text-white lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="title">{cz('Napište nám nebo zavolejte')}</h2>
          <div className="mt-8 space-y-4 font-display text-xl font-bold sm:text-2xl">
            <a href={company.phoneHref} className="flex items-center gap-4 hover:text-accent">
              <Phone className="shrink-0 text-accent" aria-hidden /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-4 hover:text-accent">
              <Mail className="shrink-0 text-accent" aria-hidden /> {company.email}
            </a>
          </div>
          <div className="mt-12 border-t border-white/20 pt-8 leading-relaxed text-white/85">
            <h3 className="mb-3 text-lg font-semibold text-white">Fakturační údaje</h3>
            <address className="not-italic">
              {company.name}
              <br />
              {company.street}
              <br />
              {company.city}
            </address>
            <p className="mt-4">
              IČ: {company.ico}
              <br />
              Datová schránka: {company.dataBox}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="grid gap-5 rounded-lg bg-white p-6 text-ink sm:grid-cols-2 sm:p-9">
          <label>
            <span className={label}>Jméno</span>
            <input id="contact-name" name="name" required autoComplete="name" className="field" />
          </label>
          <label>
            <span className={label}>Telefon</span>
            <input name="phone" type="tel" autoComplete="tel" className="field" />
          </label>
          <label className="sm:col-span-2">
            <span className={label}>E-mail</span>
            <input name="email" type="email" required autoComplete="email" className="field" />
          </label>
          <label>
            <span className={label}>Odkud</span>
            <input {...bind('from')} className="field" />
          </label>
          <label>
            <span className={label}>Kam</span>
            <input {...bind('to')} className="field" />
          </label>
          <label>
            <span className={label}>Co nebo koho vezeme</span>
            <input {...bind('what')} className="field" />
          </label>
          <label>
            <span className={label}>Varianta služby</span>
            <select {...bind('variant')} className="field h-[3.125rem]">
              <option value="">Zatím nevím</option>
              {variants.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className={label}>Zpráva</span>
            <textarea name="message" rows={4} className="field" placeholder="Termín, rozměry, patro, počet osob…" />
          </label>
          {endpoint && (
            <label className="sm:col-span-2">
              <span className={label}>Příloha</span>
              <input name="attachment" type="file" className="field" />
            </label>
          )}
          <div className="sm:col-span-2">
            <button disabled={status === 'sending'} className="btn w-full bg-accent hover:bg-accent-deep disabled:opacity-60 sm:w-auto">
              <Send size={18} aria-hidden /> {status === 'sending' ? 'Odesíláme…' : 'Odeslat poptávku'}
            </button>
            <p role="status" className="mt-4 empty:hidden">
              {status === 'sent' && 'Poptávka je odeslaná. Děkujeme, ozveme se vám.'}
              {status === 'mail' &&
                `Otevřeli jsme vám e-mail s vyplněnou poptávkou, stačí ho odeslat. Pokud se neotevřel, napište na ${company.email}.`}
              {status === 'error' && `Poptávku se nepodařilo odeslat. Zkuste to znovu, nebo zavolejte na ${company.phone}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
