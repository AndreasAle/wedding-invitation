import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

export default function Faq() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.08 })
  const [open, setOpen] = useState<number | null>(null)
  const bodies = useRef<(HTMLDivElement | null)[]>([])

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref}>
        <SectionTitle>{t.faq}</SectionTitle>

        <div className="mt-6 space-y-2.5">
          {t.faqItems.map((f, i) => {
            const isOpen = open === i
            return (
              <div data-reveal key={f.q}
                   className="overflow-hidden rounded-[14px] border border-rose-line/60 bg-card/55">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <span className="text-[13px] leading-snug text-ink">{f.q}</span>
                  <ChevronDown
                    size={15}
                    className="shrink-0 text-ink-soft transition-transform duration-400"
                    style={{ transform: `rotate(${isOpen ? 180 : 0}deg)` }}
                  />
                </button>

                <div
                  id={`faq-${i}`}
                  ref={(el) => { bodies.current[i] = el }}
                  className="grid transition-all duration-450 ease-[cubic-bezier(.4,0,.2,1)]"
                  style={{
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-[12.5px] leading-[1.65] text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
