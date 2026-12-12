import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

export default function Venue() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 })
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(weddingConfig.venue.mapsQuery)}`

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref} className="text-center">
        <SectionTitle>{t.venue}</SectionTitle>

        {/* watercolour location marker */}
        <div data-reveal className="relative mx-auto mt-5 w-[86px]">
          <div className="absolute inset-0 -z-10 rounded-full blur-xl"
               style={{ background: 'radial-gradient(circle,#F3C9B8 0%,transparent 70%)' }} />
          <svg viewBox="0 0 48 60" className="w-full" fill="none"
               stroke="#D7502B" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true">
            <path d="M24 57C24 57 42 38.5 42 24A18 18 0 0 0 6 24c0 14.5 18 33 18 33Z" />
            <circle cx="24" cy="23.5" r="7.6" />
          </svg>
        </div>

        <h3 data-reveal className="mx-auto mt-4 max-w-[300px] font-serif text-[1.3rem] leading-snug text-ink">
          {weddingConfig.venue.name}
        </h3>
        <p data-reveal className="mt-2 text-[13px] text-ink-soft">{weddingConfig.venue.address}</p>

        <a data-reveal href={maps} target="_blank" rel="noopener noreferrer"
           className="mt-5 inline-block rounded-full bg-terracotta px-7 py-2.5 text-[10.5px]
                      uppercase tracking-wide-sm text-white shadow-[0_4px_12px_rgba(215,80,43,.28)]
                      transition-transform hover:scale-[1.03] active:scale-95">
          {t.openInMaps}
        </a>

        <div data-reveal className="mx-auto mt-7 h-px w-full max-w-[330px] bg-rose-line/60" />

        <p data-reveal className="mx-auto mt-5 max-w-[330px] whitespace-pre-line text-left text-[12.5px]
                                   leading-[1.65] text-ink-soft">
          {t.venueNote}
        </p>
      </div>
    </Section>
  )
}
