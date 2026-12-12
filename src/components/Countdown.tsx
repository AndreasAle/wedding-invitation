import { useEffect, useState } from 'react'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  }
}

export default function Countdown() {
  const { t } = useLocale()
  const target = new Date(weddingConfig.date).getTime()
  const [v, setV] = useState(() => diff(target))
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]' })

  useEffect(() => {
    const id = setInterval(() => setV(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const cells = [
    { n: v.days, l: t.days },
    { n: v.hours, l: t.hours },
    { n: v.minutes, l: t.minutes },
    { n: v.seconds, l: t.seconds },
  ]

  return (
    <Section className="bg-cream">
      <div ref={ref}>
        <SectionTitle>{t.countdown}</SectionTitle>

        <div data-reveal className="mt-7 grid grid-cols-4 gap-2.5 sm:gap-3">
          {cells.map((c) => (
            <div
              key={c.l}
              className="flex aspect-[0.66] flex-col items-center justify-center rounded-t-full
                         border border-rose-line/80 bg-white/35 px-1 pb-1"
            >
              <span className="font-serif text-[clamp(1.25rem,6.4vw,1.75rem)] leading-none text-terracotta">
                {String(c.n)}
              </span>
              <span className="mt-1.5 text-[7px] uppercase tracking-wide-sm text-ink-soft">
                {c.l}
              </span>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-7 text-center font-serif text-[15px] italic leading-relaxed text-ink-soft">
          {t.countdownNote}
        </p>

        <img data-reveal src="img/sprig.png" alt=""
             className="mx-auto mt-6 w-[46%] max-w-[190px] opacity-90" />
      </div>
    </Section>
  )
}
