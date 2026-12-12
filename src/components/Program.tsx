import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section, SectionTitle } from './Section'

export default function Program() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 })

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref}>
        <SectionTitle>{t.program}</SectionTitle>

        <ol className="mx-auto mt-8 max-w-[380px]">
          {weddingConfig.program.map((p, i, arr) => (
            <li data-reveal key={p.key} className="relative grid grid-cols-[66px_26px_1fr] items-start pb-7 last:pb-0">
              <span className="pt-[3px] text-right font-sans text-[11.5px] tracking-wide-sm text-ink-soft">
                {p.time}
              </span>

              <span className="relative flex h-full justify-center" aria-hidden="true">
                <span className="mt-[7px] size-[7px] shrink-0 rounded-full bg-rose" />
                {i < arr.length - 1 && (
                  <span className="absolute left-1/2 top-[14px] h-[calc(100%+12px)] w-px -translate-x-1/2"
                        style={{ backgroundImage: 'repeating-linear-gradient(to bottom,#E2BDB1 0 3px,transparent 3px 8px)' }} />
                )}
              </span>

              <span className="font-serif text-[1.02rem] leading-snug text-ink">
                {t.programItems[p.key as keyof typeof t.programItems]}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
