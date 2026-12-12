import { weddingConfig } from '../config/wedding'
import { useLocale } from '../lib/useLocale'
import { useReveal } from '../lib/useReveal'
import { Section } from './Section'

export default function DressCode() {
  const { t } = useLocale()
  const ref = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.1 })

  return (
    <Section className="bg-blush" pad="pb-16 pt-4">
      <div ref={ref}
           className="relative overflow-hidden rounded-[22px] border border-rose-line/55 bg-card/85
                      px-5 pb-6 pt-8 text-center shadow-[0_1px_20px_rgba(170,130,115,.08)]">
        {/* botanicals in opposing corners */}
        <img src="img/branch_r.png" alt="" aria-hidden="true"
             className="pointer-events-none absolute -right-5 -top-4 w-28 opacity-85" />
        <img src="img/branch_r.png" alt="" aria-hidden="true"
             className="pointer-events-none absolute -bottom-5 -left-6 w-28 rotate-180 opacity-85" />

        <p data-reveal className="text-[9px] uppercase tracking-luxe text-ink-soft">
          {t.dressCodeLabel}
        </p>
        <h2 data-reveal className="mt-2 font-serif text-[clamp(1.3rem,6vw,1.7rem)] font-medium text-ink">
          {t.dressCodeTitle}
        </h2>
        <p data-reveal className="mx-auto mt-2.5 max-w-[310px] text-[13px] leading-[1.6] text-ink-soft">
          {t.dressCodeBody}
        </p>

        <ul data-reveal className="mt-5 flex justify-center gap-4" aria-label="Palette">
          {weddingConfig.dressCode.swatches.map((c) => (
            <li key={c} className="size-[34px] rounded-full ring-1 ring-white/70"
                style={{ background: c, boxShadow: '0 2px 6px rgba(150,110,95,.22)' }} title={c} />
          ))}
        </ul>

        <p data-reveal className="mx-auto mt-5 max-w-[300px] text-[12.5px] leading-[1.6] text-ink-soft">
          {t.dressCodeNote}
        </p>

        <img data-reveal src="img/dress_couples.png" alt=""
             className="relative z-[1] mx-auto mt-4 w-[88%] max-w-[330px]" />
      </div>
    </Section>
  )
}
