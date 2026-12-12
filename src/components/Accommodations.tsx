import { ArrowRight } from 'lucide-react'
import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

export default function Accommodations() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 })

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref}>
        <SectionTitle>{t.accommodations}</SectionTitle>

        <img data-reveal src="img/hotel.jpg" alt=""
             className="mx-auto mt-5 w-[62%] max-w-[240px] rounded-[12px] border border-white/70
                        shadow-[0_3px_14px_rgba(170,130,115,.14)]" />

        <p data-reveal className="mx-auto mt-5 max-w-[340px] text-center font-serif text-[15px]
                                   italic leading-relaxed text-ink-soft">
          {t.accommodationsIntro}
        </p>

        <div className="mt-6 space-y-3.5">
          {weddingConfig.hotels.map((h) => {
            const d = t.hotelItems[h.key as keyof typeof t.hotelItems]
            return (
              <div data-reveal key={h.key}
                   className="rounded-[14px] border border-rose-line/60 bg-card/60 px-4 py-3.5">
                <h3 className="font-sans text-[13.5px] font-medium text-ink">{d.name}</h3>
                <p className="mt-1 text-[12.5px] leading-[1.6] text-ink-soft">{d.desc}</p>
                <a href={h.url} target="_blank" rel="noopener noreferrer"
                   className="mt-2.5 inline-flex items-center gap-1 text-[10px] uppercase
                              tracking-wide-sm text-terracotta hover:underline">
                  {t.viewHotel} <ArrowRight size={11} />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
