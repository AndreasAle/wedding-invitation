import { useId, useState } from 'react'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

type Choice = 'yes' | 'no' | 'maybe'
type Status = 'idle' | 'loading' | 'ok' | 'error'

const DEMO = weddingConfig.rsvp.endpoint === null

export default function Rsvp() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.08 })
  const uid = useId()

  const [choice, setChoice] = useState<Choice | null>(null)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  const validate = () => {
    const e: Record<string, string> = {}
    if (!choice) e.choice = t.errRequiredChoice
    if (name.trim().length < 2) e.name = t.errName
    const okContact =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.trim()) ||
      /^[+()\d][\d\s()./-]{6,}$/.test(contact.trim())
    if (!okContact) e.contact = t.errContact
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('loading')
    const payload = { attending: choice, name: name.trim(), contact: contact.trim(), message: message.trim() }

    if (DEMO) {
      await new Promise((r) => setTimeout(r, 900))
      setStatus('ok')
      return
    }
    try {
      const res = await fetch(weddingConfig.rsvp.endpoint as string, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      setStatus(res.ok ? 'ok' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-[11px] border border-rose-line/70 bg-white/55 px-3.5 py-2.5 text-[13px] ' +
    'text-ink placeholder:text-ink-soft/60 outline-none transition-colors focus:border-terracotta/60'

  return (
    <Section className="relative bg-blush" pad="pb-20 pt-4">
      <img src="img/magnolia.png" alt="" aria-hidden="true"
           className="pointer-events-none absolute -right-6 bottom-6 w-28 opacity-80" />

      <div ref={ref} className="relative">
        <SectionTitle>{t.rsvp}</SectionTitle>

        <form onSubmit={submit} noValidate className="mt-6 space-y-5">
          <fieldset data-reveal>
            <legend className="mb-2 text-[9px] uppercase tracking-luxe text-ink-soft">{t.attending}</legend>
            <div className="flex gap-2.5">
              {([['yes', t.yes], ['no', t.no], ['maybe', t.maybe]] as const).map(([k, label]) => (
                <button
                  key={k} type="button"
                  aria-pressed={choice === k}
                  onClick={() => { setChoice(k); setErrors((e) => ({ ...e, choice: '' })) }}
                  className={`flex-1 rounded-full border px-2 py-2.5 text-[12px] transition-all duration-300 ${
                    choice === k
                      ? 'border-terracotta bg-terracotta text-white shadow-[0_3px_10px_rgba(215,80,43,.25)]'
                      : 'border-rose-line/80 bg-white/40 text-ink-soft hover:border-rose'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {errors.choice && <p className="mt-1.5 text-[11px] text-terracotta">{errors.choice}</p>}
          </fieldset>

          <div data-reveal>
            <label htmlFor={`${uid}-name`} className="mb-1.5 block text-[9px] uppercase tracking-luxe text-ink-soft">
              {t.fullName}
            </label>
            <input id={`${uid}-name`} className={field} value={name} autoComplete="name"
                   aria-invalid={!!errors.name}
                   onChange={(e) => setName(e.target.value)} />
            {errors.name && <p className="mt-1.5 text-[11px] text-terracotta">{errors.name}</p>}
          </div>

          <div data-reveal>
            <label htmlFor={`${uid}-contact`} className="mb-1.5 block text-[9px] uppercase tracking-luxe text-ink-soft">
              {t.contact}
            </label>
            <input id={`${uid}-contact`} className={field} value={contact}
                   placeholder={t.contactPlaceholder} aria-invalid={!!errors.contact}
                   aria-describedby={`${uid}-help`}
                   onChange={(e) => setContact(e.target.value)} />
            <p id={`${uid}-help`} className="mt-1.5 text-[10.5px] leading-snug text-ink-soft/85">
              {t.contactHelp}
            </p>
            {errors.contact && <p className="mt-1 text-[11px] text-terracotta">{errors.contact}</p>}
          </div>

          <div data-reveal>
            <label htmlFor={`${uid}-msg`} className="mb-1.5 block text-[9px] uppercase tracking-luxe text-ink-soft">
              {t.message}
            </label>
            <textarea id={`${uid}-msg`} rows={3} className={`${field} resize-none`}
                      placeholder={t.messagePlaceholder}
                      value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>

          <button data-reveal type="submit" disabled={status === 'loading'}
                  className="w-full rounded-full bg-[#DD8878] py-3 text-[12px] tracking-wide-sm text-white
                             shadow-[0_4px_14px_rgba(200,120,105,.3)] transition-all
                             hover:bg-[#D57a69] active:scale-[.99] disabled:opacity-70">
            {status === 'loading' ? t.sending : t.send}
          </button>

          <div aria-live="polite" className="min-h-[18px] text-center">
            {status === 'ok' && (
              <p className="text-[12px] text-sage">{DEMO ? t.successDemo : t.successReal}</p>
            )}
            {status === 'error' && <p className="text-[12px] text-terracotta">{t.errSubmit}</p>}
          </div>

          {DEMO && (
            <p className="rounded-[10px] border border-dashed border-rose-line/70 px-3 py-2
                          text-center text-[10.5px] leading-snug text-ink-soft/90">
              {t.demoNotice}
            </p>
          )}
        </form>
      </div>
    </Section>
  )
}
